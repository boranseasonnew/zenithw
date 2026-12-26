#!/usr/bin/env python3
"""Bounded end-to-end synthetic check for ZenithW's media pipeline."""
from __future__ import annotations

import argparse
import importlib.metadata
import json
import os
import signal
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid
from pathlib import Path

try:  # flock on Linux, msvcrt on Windows for safe local development runs.
    import fcntl
except ImportError:  # pragma: no cover - exercised on Windows only
    fcntl = None
    import msvcrt

BACKEND_ROOT = Path(__file__).resolve().parents[1]
FIXTURE_URL = "https://zenithw.space/monitoring/zenithw-synthetic/fixture.mpd"
MAX_BYTES = 16 * 1024 * 1024
HTTP_TIMEOUT = 20
CHECK_BUDGET_SECONDS = 390
WORKER_TIMEOUT_SECONDS = 420
STAGE = "configuration"
HEARTBEATS = {
    "download": "BETTERSTACK_DOWNLOAD_HEARTBEAT_URL",
    "delivery": "BETTERSTACK_DELIVERY_HEARTBEAT_URL",
    "cleanup": "BETTERSTACK_CLEANUP_HEARTBEAT_URL",
}


class MonitorFailure(RuntimeError):
    def __init__(self, stage: str, code: str):
        super().__init__(code)
        self.stage, self.code = stage, code


class WorkerBudget:
    """One deadline shared by every network and subprocess operation."""
    def __init__(self, seconds=CHECK_BUDGET_SECONDS):
        self.deadline = time.monotonic() + seconds

    def remaining(self, stage):
        remaining = self.deadline - time.monotonic()
        if remaining <= 0:
            raise MonitorFailure(stage, "total_runtime_limit_exceeded")
        return remaining

    def timeout(self, cap, stage):
        return max(0.1, min(float(cap), self.remaining(stage)))


def lock_run(path: Path):
    path.parent.mkdir(parents=True, exist_ok=True)
    handle = path.open("a+b")
    try:
        if fcntl is not None:
            fcntl.flock(handle.fileno(), fcntl.LOCK_EX | fcntl.LOCK_NB)
        else:  # Lock one byte; Windows advisory lock is automatically released on exit.
            handle.seek(0, os.SEEK_END)
            if handle.tell() == 0:
                handle.write(b"0")
                handle.flush()
            handle.seek(0)
            msvcrt.locking(handle.fileno(), msvcrt.LK_NBLCK, 1)
    except (BlockingIOError, OSError):
        handle.close()
        return None
    return handle


def unlock_run(handle):
    if fcntl is not None:
        fcntl.flock(handle.fileno(), fcntl.LOCK_UN)
    else:  # pragma: no cover - exercised on Windows only
        handle.seek(0)
        msvcrt.locking(handle.fileno(), msvcrt.LK_UNLCK, 1)
    handle.close()


def api_base(value: str) -> str:
    parsed = urllib.parse.urlsplit(value)
    if (parsed.scheme != "http" or parsed.hostname not in {"127.0.0.1", "::1"}
            or parsed.username or parsed.password or parsed.query or parsed.fragment
            or parsed.path not in {"", "/"}):
        raise MonitorFailure("configuration", "api_must_be_loopback")
    host = f"[{parsed.hostname}]" if parsed.hostname == "::1" else parsed.hostname
    return f"http://{host}:{parsed.port or 80}"


class NoMonitorRedirect(urllib.request.HTTPRedirectHandler):
    """Only contact the validated loopback service or configured heartbeat."""
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def http(url, *, method="GET", payload=None, headers=None, timeout=HTTP_TIMEOUT,
         budget=None, stage="api"):
    if budget is not None:
        timeout = budget.timeout(timeout, stage)
    data = json.dumps(payload).encode() if payload is not None else None
    request_headers = {"User-Agent": "ZenithW-Synthetic-Monitor/1.0"}
    if headers:
        request_headers.update(headers)
    if data is not None:
        request_headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, headers=request_headers, method=method)
    return urllib.request.build_opener(NoMonitorRedirect()).open(req, timeout=timeout)


def json_call(url, *, method="GET", payload=None, headers=None, timeout=HTTP_TIMEOUT,
              budget=None, stage="api"):
    try:
        with http(url, method=method, payload=payload, headers=headers, timeout=timeout,
                  budget=budget, stage=stage) as res:
            raw = res.read(256 * 1024 + 1)
            if len(raw) > 256 * 1024:
                raise MonitorFailure("api", "response_too_large")
            try:
                return res.status, json.loads(raw)
            except (UnicodeDecodeError, json.JSONDecodeError):
                raise MonitorFailure("api", "invalid_json") from None
    except urllib.error.HTTPError as exc:
        raise MonitorFailure("api", f"http_{exc.code}") from None
    except (OSError, TimeoutError, urllib.error.URLError):
        raise MonitorFailure("api", "request_failed") from None


def run_tool(args, *, stage, timeout=30, limit=128 * 1024, budget=None):
    if budget is not None:
        timeout = budget.timeout(timeout, stage)
    try:
        proc = subprocess.run(args, stdin=subprocess.DEVNULL, capture_output=True,
                              text=True, timeout=timeout, check=False)
    except (OSError, subprocess.TimeoutExpired):
        raise MonitorFailure(stage, "tool_missing_or_timeout") from None
    if proc.returncode:
        raise MonitorFailure(stage, f"exit_{proc.returncode}")
    if len(proc.stdout.encode("utf-8", "replace")) > limit:
        raise MonitorFailure(stage, "output_too_large")
    return proc.stdout


def probe(ffprobe, path, stage, *, budget=None):
    text = run_tool(
        [ffprobe, "-v", "error", "-show_entries", "format=duration,size:stream=codec_type",
         "-of", "json", str(path)], stage=stage, budget=budget)
    try:
        result = json.loads(text)
        streams = {s.get("codec_type") for s in result["streams"]}
        duration = float(result["format"]["duration"])
        size = int(result["format"]["size"])
    except (KeyError, TypeError, ValueError, json.JSONDecodeError):
        raise MonitorFailure(stage, "invalid_probe_result") from None
    if not {"video", "audio"} <= streams or duration <= 0 or size <= 0:
        raise MonitorFailure(stage, "invalid_media")
    return duration, size


def heartbeat_url(kind):
    name = HEARTBEATS[kind]
    url = os.environ.get(name, "")
    parsed = urllib.parse.urlsplit(url)
    if (parsed.scheme != "https" or parsed.hostname != "uptime.betterstack.com"
            or parsed.username is not None or parsed.password is not None or parsed.port not in (None, 443)
            or not parsed.path.startswith("/api/v1/heartbeat/") or parsed.query or parsed.fragment):
        raise MonitorFailure("configuration", f"{kind}_heartbeat_url_invalid")
    return url


def send_heartbeat(kind, *, failure=False, budget=None):
    url = heartbeat_url(kind)
    target = url.rstrip("/") + ("/fail" if failure else "")
    try:
        with http(target, timeout=HTTP_TIMEOUT, budget=budget, stage=f"heartbeat_{kind}") as res:
            if not 200 <= res.status < 300:
                raise MonitorFailure("heartbeat", f"{kind}_http_{res.status}")
    except urllib.error.HTTPError as exc:
        raise MonitorFailure("heartbeat", f"{kind}_http_{exc.code}") from None
    except (OSError, TimeoutError, urllib.error.URLError):
        raise MonitorFailure("heartbeat", f"{kind}_delivery_failed") from None


def direct_python_metadata(media_url, workspace, *, budget=None):
    """Use the app's Python SafeYoutubeDL wrapper with SSRF policy and no cookies."""
    for key in ("YOUTUBE_COOKIES", "COOKIES", "YOUTUBE_COOKIE"):
        os.environ.pop(key, None)
    sys.path.insert(0, str(BACKEND_ROOT))
    from zenith.factory import create_app
    from zenith.security.network import bind_request_policy, release_request_policy
    from safe_ytdlp import SafeYoutubeDL

    app = create_app(start_background=False, download_dir=str(workspace / "runtime"))
    runtime = app.extensions["zenith"]
    version = importlib.metadata.version("yt-dlp")
    try:
        with app.test_request_context("/"):
            bind_request_policy(runtime.network)
            try:
                if not runtime.network.is_safe_url(media_url):
                    raise MonitorFailure("python_ytdlp_metadata", "fixture_url_rejected")
                opts = runtime.engine.get_base_opts(media_url, use_cookies=False)
                opts.update({
                    "noplaylist": True,
                    "no_warnings": True,
                    "ignore_no_formats_error": True,
                    "socket_timeout": budget.timeout(15, "python_ytdlp_metadata") if budget else 15,
                    "retries": 0,
                    "fragment_retries": 1,
                    "extractor_retries": 1,
                    "cachedir": False,
                })
                try:
                    with SafeYoutubeDL(opts) as ydl:
                        info = ydl.extract_info(media_url, download=False)
                except Exception:
                    raise MonitorFailure("python_ytdlp_metadata", "extract_failed") from None
                if not isinstance(info, dict) or info.get("_type") == "playlist":
                    raise MonitorFailure("python_ytdlp_metadata", "not_single_media")
                formats = info.get("formats") or []
                video = any(f.get("vcodec") not in (None, "none") for f in formats)
                audio = any(f.get("acodec") not in (None, "none") for f in formats)
                split_video = any(f.get("vcodec") not in (None, "none") and f.get("acodec") in (None, "none") for f in formats)
                split_audio = any(f.get("acodec") not in (None, "none") and f.get("vcodec") in (None, "none") for f in formats)
                if not (video and audio and split_video and split_audio):
                    raise MonitorFailure("python_ytdlp_metadata", "fixture_missing_separate_streams")
            finally:
                release_request_policy()
    finally:
        runtime.close()
    return version


def transfer_route(base, value):
    if not isinstance(value, str):
        raise MonitorFailure("download_prepare", "transfer_route_missing")
    parsed = urllib.parse.urlsplit(value)
    if parsed.scheme or parsed.netloc or parsed.query or parsed.fragment or not parsed.path.startswith("/files/"):
        raise MonitorFailure("download_prepare", "invalid_transfer_route")
    return base + parsed.path


def run_checks(no_heartbeat=False, *, budget=None):
    global STAGE
    budget = budget or WorkerBudget()
    base = api_base(os.environ.get("ZENITHW_API_BASE_URL", "http://127.0.0.1:8000"))
    media_url = os.environ.get("ZENITHW_SYNTHETIC_MEDIA_URL", FIXTURE_URL)
    if media_url != FIXTURE_URL:
        raise MonitorFailure("configuration", "fixture_url_must_be_first_party")
    origin = os.environ.get("ORIGIN_SECRET", "")
    if not origin or origin.startswith("replace-with-"):
        raise MonitorFailure("configuration", "origin_secret_missing")
    if not no_heartbeat:
        for kind in HEARTBEATS:
            heartbeat_url(kind)
    headers = {"X-Origin-Verify": origin}
    completed = set()

    def passed(kind):
        if not no_heartbeat:
            try:
                send_heartbeat(kind, budget=budget)
            except MonitorFailure as exc:
                raise MonitorFailure(f"heartbeat_{kind}", exc.code) from None
        completed.add(kind)

    workspace = None
    with tempfile.TemporaryDirectory(prefix="zenithw-synthetic-") as temp:
        workspace = Path(temp)
        STAGE = "python_ytdlp_metadata"
        version = direct_python_metadata(media_url, workspace, budget=budget)
        sys.path.insert(0, str(BACKEND_ROOT))
        from zenith.factory import create_app
        runtime_app = create_app(start_background=False, download_dir=str(workspace / "api-runtime"))
        runtime = runtime_app.extensions["zenith"]
        try:
            ffmpeg, ffprobe = runtime.engine.FFMPEG_PATH, runtime.engine.FFPROBE_PATH
            if not ffmpeg or not ffprobe:
                raise MonitorFailure("ffmpeg", "binary_missing")
            run_tool([ffmpeg, "-version"], stage="ffmpeg", timeout=10, budget=budget)
            run_tool([ffprobe, "-version"], stage="ffmpeg", timeout=10, budget=budget)

            STAGE = "api_health"
            with http(base + "/health", headers=headers, budget=budget, stage=STAGE) as response:
                if response.status != 204:
                    raise MonitorFailure(STAGE, "unexpected_status")
            STAGE = "api_readiness"
            with http(base + "/ready", headers=headers, budget=budget, stage=STAGE) as response:
                if response.status != 200:
                    raise MonitorFailure(STAGE, "not_ready")

            STAGE = "api_metadata"
            code, metadata = json_call(
                base + "/info", method="POST", payload={"url": media_url},
                headers=headers, timeout=60, budget=budget, stage=STAGE)
            if code != 200 or not isinstance(metadata, dict) or metadata.get("is_playlist") or not metadata.get("title"):
                raise MonitorFailure(STAGE, "metadata_unavailable")

            STAGE = "download_prepare"
            job_id = "synthetic-" + uuid.uuid4().hex
            code, prepared = json_call(
                base + "/download", method="POST",
                payload={"url": media_url, "quality": "9999", "format": "mp4", "codec": "h264",
                         "download_id": job_id, "download_name": "zenithw-synthetic.mp4",
                         "youtube_adaptive_quality": False},
                headers=headers, timeout=240, budget=budget, stage=STAGE)
            if code != 200 or not isinstance(prepared, dict):
                raise MonitorFailure(STAGE, "download_not_prepared")
            file_url = transfer_route(base, prepared.get("download_url"))
            status_url = transfer_route(base, prepared.get("transfer_status_url"))

            STAGE = "file_delivery"
            output = workspace / "delivered.mp4"
            total = 0
            try:
                with http(file_url, headers=headers, timeout=120, budget=budget, stage=STAGE) as response:
                    if response.status != 200:
                        raise MonitorFailure(STAGE, "delivery_http_error")
                    with output.open("wb") as dest:
                        while True:
                            chunk = response.read(64 * 1024)
                            if not chunk:
                                break
                            total += len(chunk)
                            if total > MAX_BYTES:
                                raise MonitorFailure(STAGE, "fixture_exceeds_size_limit")
                            dest.write(chunk)
            except urllib.error.HTTPError as exc:
                raise MonitorFailure(STAGE, f"delivery_http_{exc.code}") from None
            if total == 0 or not output.is_file():
                raise MonitorFailure(STAGE, "empty_delivery")

            STAGE = "transfer_complete"
            deadline = time.monotonic() + 45
            transfer = {}
            while time.monotonic() < deadline:
                budget.remaining(STAGE)
                code, transfer = json_call(status_url, headers=headers, timeout=10, budget=budget, stage=STAGE)
                if code == 200 and transfer.get("state") in {"completed", "failed", "interrupted"}:
                    break
                time.sleep(1)
            if transfer.get("state") != "completed":
                raise MonitorFailure(STAGE, "transfer_incomplete")
            if int(transfer.get("expected_bytes") or 0) != total or int(transfer.get("transferred_bytes") or 0) != total:
                raise MonitorFailure(STAGE, "transfer_size_mismatch")
            passed("delivery")

            STAGE = "ffmpeg_remux"
            duration, size = probe(ffprobe, output, STAGE, budget=budget)
            if size != total or duration > 20:
                raise MonitorFailure(STAGE, "media_size_or_duration_invalid")
            remux = workspace / "remuxed.mp4"
            run_tool(
                [ffmpeg, "-nostdin", "-hide_banner", "-loglevel", "error", "-y",
                 "-i", str(output), "-map", "0:v:0", "-map", "0:a:0", "-c", "copy",
                 "-movflags", "+faststart", "-f", "mp4", str(remux)],
                stage=STAGE, timeout=30, budget=budget)
            remux_duration, remux_size = probe(ffprobe, remux, STAGE, budget=budget)
            if remux_size <= 0 or abs(duration - remux_duration) > 0.25:
                raise MonitorFailure(STAGE, "remux_validation_failed")
            passed("download")

            STAGE = "transfer_cleanup"
            deadline = time.monotonic() + 45
            transfer = {}
            while time.monotonic() < deadline:
                budget.remaining(STAGE)
                code, transfer = json_call(status_url, headers=headers, timeout=10, budget=budget, stage=STAGE)
                if code == 200 and transfer.get("cleanup_complete") is True:
                    break
                time.sleep(1)
            if transfer.get("cleanup_complete") is not True:
                raise MonitorFailure(STAGE, "server_temp_file_not_removed")
            try:
                with http(file_url, headers=headers, timeout=HTTP_TIMEOUT,
                          budget=budget, stage="one_time_token"):
                    raise MonitorFailure("one_time_token", "token_reuse_allowed")
            except urllib.error.HTTPError as exc:
                if exc.code != 410:
                    raise MonitorFailure("one_time_token", f"replay_http_{exc.code}") from None
        finally:
            runtime.close()
    if workspace is None or workspace.exists():
        raise MonitorFailure("local_cleanup", "temporary_workspace_remains")
    passed("cleanup")
    return version, completed


def heartbeat_for_failure(stage):
    if stage.startswith("heartbeat_delivery"):
        return "delivery"
    if stage.startswith("heartbeat_cleanup"):
        return "cleanup"
    if stage.startswith("heartbeat_download"):
        return "download"
    if stage.startswith(("python_ytdlp", "api_", "download_", "ffmpeg")):
        return "download"
    if stage.startswith(("file_delivery", "transfer_complete")):
        return "delivery"
    if stage.startswith(("transfer_cleanup", "one_time_token", "local_cleanup")):
        return "cleanup"
    return "download"


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--no-heartbeat", action="store_true",
                        help="run checks without sending any Better Stack heartbeat")
    args = parser.parse_args()
    lock_path = os.environ.get("ZENITHW_MONITOR_LOCK_PATH", "/run/zenithw-monitoring/lock")
    lock = lock_run(Path(lock_path))
    if lock is None:
        print("result=skipped reason=already_running")
        return 0
    try:
        if hasattr(signal, "SIGALRM"):
            def total_runtime_expired(_signum, _frame):
                raise MonitorFailure(STAGE, "total_runtime_limit_exceeded")
            signal.signal(signal.SIGALRM, total_runtime_expired)
            signal.alarm(WORKER_TIMEOUT_SECONDS)
        version, completed = run_checks(no_heartbeat=args.no_heartbeat)
        print("result=ok stages=" + ",".join(sorted(completed)) + f" yt_dlp_version={version} heartbeat={'skipped' if args.no_heartbeat else 'sent'}")
        return 0
    except MonitorFailure as exc:
        print(f"result=failed stage={exc.stage} code={exc.code}", file=sys.stderr)
        if not args.no_heartbeat:
            kind = heartbeat_for_failure(exc.stage)
            try:
                send_heartbeat(kind, failure=True)
            except MonitorFailure:
                print(f"heartbeat={kind}_failure_delivery_failed", file=sys.stderr)
        return 1
    except Exception:
        print(f"result=failed stage={STAGE} code=unexpected_error", file=sys.stderr)
        if not args.no_heartbeat:
            kind = heartbeat_for_failure(STAGE)
            try:
                send_heartbeat(kind, failure=True)
            except MonitorFailure:
                print(f"heartbeat={kind}_failure_delivery_failed", file=sys.stderr)
        return 1
    finally:
        if hasattr(signal, "SIGALRM"):
            signal.alarm(0)
        unlock_run(lock)


if __name__ == "__main__":
    raise SystemExit(main())
