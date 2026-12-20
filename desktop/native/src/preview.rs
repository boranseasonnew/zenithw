use std::io::{Read, Seek, SeekFrom};
use tauri::http::{Method, Request, Response};

fn reply(status: u16) -> Response<Vec<u8>> {
    Response::builder().status(status).body(Vec::new()).unwrap()
}

// The URI is an opaque, short-lived token. Never interpret it as a filesystem path.
pub fn respond(req: Request<Vec<u8>>) -> Response<Vec<u8>> {
    if !matches!(*req.method(), Method::GET | Method::HEAD) {
        return reply(405);
    }
    let token = req.uri().path().trim_start_matches('/');
    let Some(path) = crate::shell::preview_path(token) else {
        return reply(404);
    };
    let Ok(mut file) = std::fs::File::open(&path) else {
        return reply(404);
    };
    let Ok(meta) = file.metadata() else {
        return reply(404);
    };
    let size = meta.len();
    if size == 0 || !meta.is_file() {
        return reply(404);
    }
    let mime = match path
        .extension()
        .and_then(|v| v.to_str())
        .unwrap_or("")
        .to_lowercase()
        .as_str()
    {
        "webm" => "video/webm",
        "mkv" => "video/x-matroska",
        "mov" => "video/quicktime",
        "avi" => "video/x-msvideo",
        "mp4" => "video/mp4",
        _ => return reply(415),
    };
    let mut builder = Response::builder()
        .header(
            "Access-Control-Allow-Origin",
            if cfg!(windows) {
                "http://tauri.localhost"
            } else {
                "tauri://localhost"
            },
        )
        .header("Access-Control-Expose-Headers", "content-range")
        .header("Cache-Control", "no-store")
        .header("Content-Type", mime)
        .header("Accept-Ranges", "bytes");
    let range = req.headers().get("range");
    let (start, len) = if let Some(requested) = range {
        let parsed = http_range::HttpRange::parse(requested.to_str().unwrap_or(""), size);
        let Ok(ranges) = parsed else {
            return reply(416);
        };
        if ranges.len() != 1 || ranges[0].length == 0 {
            return reply(416);
        }
        (ranges[0].start, ranges[0].length)
    } else {
        (0, size)
    };
    let head = req.method() == Method::HEAD;
    let length = if head { len } else { len.min(2 * 1024 * 1024) };
    if range.is_some() || length < size {
        builder = builder.status(206).header(
            "Content-Range",
            format!("bytes {start}-{}/{size}", start + length - 1),
        );
    }
    let mut bytes = Vec::new();
    if !head {
        bytes.resize(length as usize, 0);
        if file
            .seek(SeekFrom::Start(start))
            .and_then(|_| file.read_exact(&mut bytes))
            .is_err()
            || crate::shell::preview_path(token).is_none()
        {
            return reply(404);
        }
    }
    builder
        .header("Content-Length", length)
        .body(bytes)
        .unwrap()
}
