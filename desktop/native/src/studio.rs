use crate::{
    arguments::Tools,
    process::{self, Cancel, Options},
    settings::{Result, move_without_replace},
};
use base64::{Engine as _, engine::general_purpose::STANDARD};
use serde_json::Value;
use std::{fs, path::Path, time::Duration};
use uuid::Uuid;

pub fn preset(mode: &str, format: &str) -> Result<Vec<String>> {
    let profiles: Value =
        serde_json::from_str(include_str!("../studio.json")).map_err(|e| e.to_string())?;
    serde_json::from_value(profiles[mode][format].clone()).map_err(|_| "Unsupported format.".into())
}

// Only publish a complete file. A destination created while encoding wins the race.
pub async fn export(
    tools: &Tools,
    source: Option<&Path>,
    target: &Path,
    format: &str,
    profile: Vec<String>,
    image: Option<&str>,
) -> Result<()> {
    if target.extension().and_then(|v| v.to_str()) != Some(format) || target.exists() {
        return Err(format!("Choose a new .{format} file."));
    }
    let temp = target.with_file_name(format!(".zenith-{}.{format}", Uuid::new_v4()));
    let result = async {
        if let Some(input) = source {
            let mut args = vec![
                "-nostdin",
                "-v",
                "error",
                "-n",
                "-protocol_whitelist",
                "file",
                "-format_whitelist",
                "mov,matroska,webm,avi,flac,wav,mp3,aac,ogg,mpeg,mpegts,flv,asf",
                "-i",
            ]
            .into_iter()
            .map(str::to_owned)
            .collect::<Vec<_>>();
            args.push(input.to_str().ok_or("Invalid input path.")?.to_owned());
            args.extend(profile);
            args.push(temp.to_str().ok_or("Invalid output path.")?.to_owned());
            process::run(
                &tools.get("ffmpeg.exe")?,
                &args,
                &Cancel::new(),
                Options {
                    timeout: Duration::from_secs(4 * 3600),
                    max_output: 65536,
                    ..Default::default()
                },
            )
            .await?
            .success()?;
        } else {
            let encoded = image
                .filter(|s| s.len() <= 96 * 1024 * 1024)
                .ok_or("Invalid image size.")?;
            let bytes = STANDARD.decode(encoded).map_err(|e| e.to_string())?;
            let valid = match format {
                "png" => bytes.starts_with(b"\x89PNG\r\n\x1a\n"),
                "jpg" => bytes.starts_with(&[255, 216, 255]),
                "webp" => bytes.starts_with(b"RIFF") && bytes.get(8..12) == Some(&b"WEBP"[..]),
                _ => false,
            };
            if !valid {
                return Err("Invalid image.".into());
            }
            fs::write(&temp, bytes).map_err(|e| e.to_string())?;
        }
        move_without_replace(&temp, target).map_err(|e| e.to_string())
    }
    .await;
    if result.is_err() {
        let _ = fs::remove_file(temp);
    }
    result
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn only_known_profiles_are_accepted() {
        assert!(preset("remux", "mp3").is_err());
        assert!(preset("convert", "../file").is_err());
        assert!(preset("remux", "mkv").unwrap().contains(&"copy".into()));
        assert!(!preset("convert", "mp4").unwrap().contains(&"copy".into()));
    }

    #[tokio::test]
    async fn image_export_validates_type_and_preserves_existing_files() {
        let dir = tempfile::tempdir().unwrap();
        let tools = Tools {
            root: dir.path().into(),
            data: dir.path().into(),
        };
        let target = dir.path().join("test.png");
        let png = include_bytes!("../../src/brand.png");
        let encoded = STANDARD.encode(png);
        assert!(
            export(&tools, None, &target, "png", vec![], Some("abcd"))
                .await
                .is_err()
        );
        assert!(!target.exists());
        export(&tools, None, &target, "png", vec![], Some(&encoded))
            .await
            .unwrap();
        assert_eq!(fs::read(&target).unwrap(), png);
        assert!(
            export(&tools, None, &target, "png", vec![], Some(&encoded))
                .await
                .is_err()
        );
        assert_eq!(fs::read_dir(dir.path()).unwrap().count(), 1);
    }

    #[tokio::test]
    async fn local_video_pipeline() {
        let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("../resources");
        let dir = tempfile::tempdir().unwrap();
        let tools = Tools {
            root,
            data: dir.path().into(),
        };
        let Ok(ffmpeg) = tools.get("ffmpeg.exe") else {
            return;
        };
        let source = dir.path().join("test source.mp4");
        process::run(
            &ffmpeg,
            &[
                "-v",
                "error",
                "-f",
                "lavfi",
                "-i",
                "color=blue:size=160x90:duration=0.3",
                "-c:v",
                "libx264",
                source.to_str().unwrap(),
            ]
            .map(String::from),
            &Cancel::new(),
            Options {
                timeout: Duration::from_secs(30),
                max_output: 65536,
                ..Default::default()
            },
        )
        .await
        .unwrap()
        .success()
        .unwrap();
        for (mode, ext) in [("remux", "mkv"), ("convert", "mp4")] {
            let target = dir.path().join(format!("çıktı.{ext}"));
            export(
                &tools,
                Some(&source),
                &target,
                ext,
                preset(mode, ext).unwrap(),
                None,
            )
            .await
            .unwrap();
            assert!(target.metadata().unwrap().len() > 0);
        }
        assert!(source.exists());
    }
}
