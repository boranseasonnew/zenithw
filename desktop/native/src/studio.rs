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

pub fn profile_for_input(input: &Path, options: &Value) -> Result<Vec<String>> {
    // Validate every selection first, including gaps outside the allowed range.
    let encoded = edit_profile(options)?;
    let full_video = input
        .extension()
        .is_some_and(|ext| ext.eq_ignore_ascii_case("mp4"))
        && options["start"].as_f64() == Some(0.)
        && options["end"].as_f64() == options["sourceEnd"].as_f64()
        && options["speed"].as_f64() == Some(1.)
        && options["ratio"] == "original"
        && options["cuts"].as_array().is_some_and(Vec::is_empty);
    if !full_video {
        return Ok(encoded);
    }
    // Never seek or apply a time limit here. The UI rounds duration down to 10 ms.
    let mut args = vec!["-map", "0:V:0", "-c:v", "copy", "-movflags", "+faststart"]
        .into_iter()
        .map(String::from)
        .collect::<Vec<_>>();
    match options["volume"].as_f64().unwrap() {
        0. => args.push("-an".into()),
        1. => args.extend(["-map", "0:a:0?", "-c:a", "copy"].map(String::from)),
        gain => {
            args.extend(["-map", "0:a:0?", "-c:a", "aac", "-af"].map(String::from));
            args.push(format!("volume={gain}"));
        }
    }
    Ok(args)
}

pub fn edit_profile(options: &Value) -> Result<Vec<String>> {
    let number = |key: &str, low: f64, high: f64| {
        options[key]
            .as_f64()
            .filter(|n| (low..=high).contains(n))
            .ok_or_else(|| format!("Invalid {key}"))
    };
    let start = number("start", 0., 604800.)?;
    let end = number("end", start + 0.01, 604800.)?;
    let speed = number("speed", 0.5, 2.)?;
    let volume = number("volume", 0., 1.)?;
    let x = number("x", 0., 1.)?;
    let y = number("y", 0., 1.)?;
    let ratio = match options["ratio"].as_str() {
        Some("16:9") => "16/9",
        Some("9:16") => "9/16",
        Some("1:1") => "1",
        Some("4:5") => "4/5",
        Some("original") => "",
        _ => return Err("Invalid ratio".into()),
    };
    let mut profile = preset("convert", "mp4")?;
    let vf = profile
        .iter()
        .position(|s| s == "-vf")
        .ok_or("Missing video preset")?
        + 1;
    let mut video = Vec::new();
    let mut audio = Vec::new();
    if let Some(cuts) = options.get("cuts") {
        let cuts = cuts
            .as_array()
            .filter(|v| v.len() <= 32)
            .ok_or("Invalid cuts")?;
        let mut previous = start;
        let mut remove = Vec::new();
        let mut shift = Vec::new();
        for cut in cuts {
            let pair = cut
                .as_array()
                .filter(|v| v.len() == 2)
                .ok_or("Invalid cut")?;
            let a = pair[0].as_f64().ok_or("Invalid cut start")?;
            let b = pair[1].as_f64().ok_or("Invalid cut end")?;
            if !(start < a && previous <= a && a < b && b < end) {
                return Err("Invalid cut range".into());
            }
            previous = b;
            // Input seeking already offsets timestamps by the clip start.
            let (from, to) = (a - start, b - start);
            remove.push(format!("gte(t,{from:.9})*lt(t,{to:.9})"));
            shift.push(format!("gte(T,{to:.9})*{:.9}", b - a));
        }
        if !remove.is_empty() {
            let keep = format!("'not({})'", remove.join("+"));
            // Preserve variable frame timing without buffering split/concat branches.
            video.push(format!(
                "select={keep},setpts='PTS-({})/TB'",
                shift.join("+")
            ));
            // Bound audio cut rounding to one small block instead of a full AAC frame.
            audio.push(format!(
                "asetnsamples=n=64:p=0,aselect={keep},asetpts=N/SR/TB"
            ));
        }
    }
    if !ratio.is_empty() {
        // HTML video dimensions include pixel aspect ratio. Crop in encoded pixels.
        video.push(format!("crop=w='min(iw,ih*({ratio})/sar)':h='min(ih,iw*sar/({ratio}))':x=(iw-ow)*{x}:y=(ih-oh)*{y}"));
    }
    if speed != 1. {
        video.push(format!("setpts=(PTS-STARTPTS)/{speed}"));
    }
    video.push(profile[vf].clone());
    profile[vf] = video.join(",");
    profile.extend(
        [
            "-threads:v",
            "4",
            "-preset",
            "veryfast",
            "-x264-params",
            "rc-lookahead=0:sync-lookahead=0:bframes=0:ref=1",
        ]
        .map(String::from),
    );
    if volume == 0. {
        profile.push("-an".into());
    } else {
        if volume != 1. {
            audio.push(format!("volume={volume}"));
        }
        if speed != 1. {
            audio.push(format!("atempo={speed}"));
        }
        if !audio.is_empty() {
            profile.extend(["-af".into(), audio.join(",")]);
        }
    }
    profile.splice(
        0..0,
        [
            "-ss".into(),
            start.to_string(),
            "-t".into(),
            (end - start).to_string(),
        ],
    );
    Ok(profile)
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
    if !target
        .extension()
        .is_some_and(|ext| ext.eq_ignore_ascii_case(format))
        || target.exists()
    {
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
            // Place input trim before -i for accurate seeking without decoding the entire prefix.
            let mut profile = profile;
            if profile.first().is_some_and(|v| v == "-ss") {
                args.pop();
                args.extend(profile.drain(..4));
                args.extend([
                    "-threads:v".into(),
                    "2".into(),
                    "-filter_threads".into(),
                    "2".into(),
                ]);
                args.push("-i".into());
            }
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
    fn full_mp4_only_encodes_changed_streams() {
        use serde_json::json;
        let original = json!({"start":0,"end":5,"sourceEnd":5,"speed":1,"volume":1,"x":0,"y":0,"ratio":"original","cuts":[]});
        let profile = |v: &Value| profile_for_input(Path::new("clip.MP4"), v).unwrap();
        assert_eq!(
            profile(&original).iter().filter(|s| *s == "copy").count(),
            2
        );
        for (key, val) in [
            ("start", json!(1)),
            ("end", json!(4)),
            ("speed", json!(2)),
            ("ratio", json!("4:5")),
            ("cuts", json!([[1, 2]])),
        ] {
            let mut v = original.clone();
            v[key] = val;
            assert!(profile(&v).contains(&"libx264".into()));
        }
        let mut v = original;
        v["volume"] = json!(0.5);
        assert!(profile(&v).contains(&"volume=0.5".into()));
        assert!(profile(&v).contains(&"copy".into()));
        v["volume"] = json!(0);
        assert!(profile(&v).contains(&"-an".into()));
        assert!(
            profile_for_input(Path::new("test.webm"), &v)
                .unwrap()
                .contains(&"libx264".into())
        );
    }

    #[test]
    fn cuts_are_ordered_internal_and_relative_to_input_seek() {
        use serde_json::json;
        let mut options = json!({"start":1,"end":5,"speed":2,"volume":1,"ratio":"original","x":0,"y":0,"cuts":[[1.5,2],[3,3.5]]});
        let args = edit_profile(&options).unwrap();
        assert!(
            args.iter()
                .any(|s| s.starts_with("select='not(gte(t,0.500000000)")
                    && s.contains("gte(T,2.500000000)")
                    && s.contains("setpts=(PTS-STARTPTS)/2"))
        );
        assert!(
            args.iter()
                .any(|s| s.contains("aselect=") && s.ends_with("atempo=2"))
        );
        options["volume"] = json!(0);
        let args = edit_profile(&options).unwrap();
        assert!(args.contains(&"-an".into()) && !args.contains(&"-af".into()));
        for cuts in [
            json!(null),
            json!([[1, 2]]),
            json!([[4, 5]]),
            json!([[2, 2]]),
            json!([[3, 2]]),
            json!([[2, 3], [2.5, 4]]),
            json!([[3, 4], [1.5, 2]]),
            json!([[2, 3, 4]]),
            json!([["2", 3]]),
        ] {
            options["cuts"] = cuts;
            assert!(edit_profile(&options).is_err());
        }
        let mut cuts: Vec<_> = (0..33)
            .map(|i| json!([1.1 + i as f64 / 10., 1.15 + i as f64 / 10.]))
            .collect();
        options["cuts"] = json!(cuts);
        assert!(edit_profile(&options).is_err());
        cuts.pop();
        options["cuts"] = json!(cuts);
        assert!(edit_profile(&options).is_ok());
    }

    #[test]
    fn edits_validate_bounds_and_only_apply_requested_filters() {
        let mut options = serde_json::json!({"start":1.5,"end":4,"speed":1,"volume":1,"x":0.5,"y":0.5,"ratio":"original"});
        let args = edit_profile(&options).unwrap();
        assert_eq!(args[..4], ["-ss", "1.5", "-t", "2.5"]);
        assert_eq!(args[4..args.len() - 6], preset("convert", "mp4").unwrap());
        assert_eq!(
            args[args.len() - 6..],
            [
                "-threads:v",
                "4",
                "-preset",
                "veryfast",
                "-x264-params",
                "rc-lookahead=0:sync-lookahead=0:bframes=0:ref=1"
            ]
        );
        options["ratio"] = "9:16".into();
        options["speed"] = 1.5.into();
        options["volume"] = 0.25.into();
        let args = edit_profile(&options).unwrap();
        assert!(
            args.iter()
                .any(|v| v.starts_with("crop=") && v.contains("setpts=(PTS-STARTPTS)/1.5"))
        );
        assert!(args.iter().any(|v| v == "volume=0.25,atempo=1.5"));
        options["volume"] = 0.into();
        let args = edit_profile(&options).unwrap();
        assert!(args.contains(&"-an".into()) && !args.contains(&"-af".into()));
        for (key, value) in [
            ("end", 1.5),
            ("start", -1.),
            ("speed", 3.),
            ("volume", 2.),
            ("x", -0.1),
            ("y", 1.1),
        ] {
            let mut invalid = options.clone();
            invalid[key] = value.into();
            assert!(edit_profile(&invalid).is_err());
        }
        options["ratio"] = "16:9,scale=1:1".into();
        assert!(edit_profile(&options).is_err());
    }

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
        let target = dir.path().join("test.PNG");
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
                "-f",
                "lavfi",
                "-i",
                "sine=duration=0.3",
                "-c:a",
                "aac",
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
        for gain in [0., 0.5, 1.] {
            let config = serde_json::json!({"start":0,"end":0.3,"sourceEnd":0.3,"speed":1,"volume":gain,"x":0,"y":0,"ratio":"original","cuts":[]});
            let target = dir.path().join(format!("copy-{gain}.mp4"));
            export(
                &tools,
                Some(&source),
                &target,
                "mp4",
                profile_for_input(&source, &config).unwrap(),
                None,
            )
            .await
            .unwrap();
            assert!(target.metadata().unwrap().len() > 0);
        }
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
        let options = serde_json::json!({"start":0.04,"end":0.24,"speed":0.5,"volume":1,"ratio":"9:16","x":1,"y":0});
        let target = dir.path().join("edit.mp4");
        export(
            &tools,
            Some(&source),
            &target,
            "mp4",
            edit_profile(&options).unwrap(),
            None,
        )
        .await
        .unwrap();
        assert!(target.metadata().unwrap().len() > 0);
        assert!(source.exists());
        let cancel = Cancel::new();
        let has_audio = |data: &Value| {
            data["streams"]
                .as_array()
                .unwrap()
                .iter()
                .any(|s| s["codec_type"] == "audio")
        };
        assert!(has_audio(
            &crate::media::probe(&tools, &target, &cancel).await.unwrap()
        ));
        crate::media::remove_audio(&tools, &target, &cancel)
            .await
            .unwrap();
        assert!(!has_audio(
            &crate::media::probe(&tools, &target, &cancel).await.unwrap()
        ));
        assert!(has_audio(
            &crate::media::probe(&tools, &source, &cancel).await.unwrap()
        ));
    }
}
