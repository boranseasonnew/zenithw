use crate::settings::Result;
use std::{path::Path, process::Stdio, time::Duration};
use tokio::{io::AsyncReadExt, process::Command, sync::oneshot};

const RATE: usize = 8000;
const MAX_SAMPLES: usize = RATE * 2 * 3600;
const POINTS: usize = 1024;

// Preserve peaks as the timeline grows, without keeping the decoded PCM.
#[derive(Default)]
struct Peaks {
    bins: Vec<u8>,
    samples: usize,
    shift: u32,
}

impl Peaks {
    fn push(&mut self, pcm: &[u8]) {
        for &sample in pcm {
            if self.samples >> self.shift == POINTS * 4 {
                for i in 0..POINTS * 2 {
                    self.bins[i] = self.bins[2 * i].max(self.bins[2 * i + 1]);
                }
                self.bins.truncate(POINTS * 2);
                self.shift += 1;
            }
            let i = self.samples >> self.shift;
            if i == self.bins.len() {
                self.bins.push(0);
            }
            self.bins[i] = self.bins[i].max(sample.abs_diff(128));
            self.samples += 1;
        }
    }

    fn finish(self) -> Vec<f32> {
        let n = self.bins.len();
        let count = n.min(POINTS);
        (0..count)
            .map(|i| {
                let range = i * n / count..(i + 1) * n / count;
                f32::from(*self.bins[range].iter().max().unwrap()) / 128.0
            })
            .collect()
    }
}

pub async fn read(
    ffmpeg: &Path,
    file: &Path,
    cancelled: oneshot::Receiver<()>,
) -> Result<Vec<f32>> {
    #[cfg(windows)]
    if matches!(file.components().next(), Some(std::path::Component::Prefix(p))
        if !matches!(p.kind(), std::path::Prefix::Disk(_) | std::path::Prefix::VerbatimDisk(_)))
    {
        return Err("Select a local file.".into());
    }
    let mut command = Command::new(ffmpeg);
    #[cfg(windows)]
    command.creation_flags(windows::Win32::System::Threading::CREATE_NO_WINDOW.0);
    let mut child = command
        .args([
            "-nostdin",
            "-v",
            "error",
            "-protocol_whitelist",
            "file",
            "-threads",
            "1",
            "-i",
        ])
        .arg(file)
        .args([
            "-map", "0:a:0", "-ac", "1", "-ar", "8000", "-f", "u8", "pipe:1",
        ])
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::null())
        .kill_on_drop(true)
        .spawn()
        .map_err(|e| e.to_string())?;
    let mut stdout = child.stdout.take().ok_or("Missing waveform output.")?;
    let decode = async {
        let mut buf = vec![0; 16384];
        let mut peaks = Peaks::default();
        loop {
            let n = stdout.read(&mut buf).await.map_err(|e| e.to_string())?;
            if n == 0 {
                break;
            }
            // Never stretch a truncated waveform over the entire video.
            if peaks.samples + n > MAX_SAMPLES {
                return Ok(Vec::new());
            }
            peaks.push(&buf[..n]);
        }
        if !child.wait().await.map_err(|e| e.to_string())?.success() {
            return Ok(Vec::new());
        }
        Ok(peaks.finish())
    };
    tokio::select! {
        biased;
        _ = cancelled => Ok(Vec::new()),
        _ = tokio::time::sleep(Duration::from_secs(30)) => Ok(Vec::new()),
        result = decode => result,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn preserves_peak_positions_across_compactions() {
        let mut peaks = Peaks::default();
        peaks.push(&[0]);
        peaks.push(&vec![128; 32766]);
        peaks.push(&[192]);
        assert!(peaks.bins.len() <= POINTS * 4);
        let values = peaks.finish();
        assert_eq!(values.len(), POINTS);
        assert_eq!(values[0], 1.0);
        assert_eq!(values[POINTS - 1], 0.5);
        assert!(values[1..POINTS - 1].iter().all(|&x| x == 0.0));
    }
}
