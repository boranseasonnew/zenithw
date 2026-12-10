"""Run the real worker against subprocess-isolated local API and DASH fixture servers."""
from gevent import monkey
monkey.patch_all()

import os
from pathlib import Path
import secrets
import socket
import subprocess
import sys
import tempfile
import time

BACKEND = Path(__file__).resolve().parents[1]
ROOT = BACKEND.parent
sys.path.insert(0, str(BACKEND / "scripts"))
sys.path.insert(0, str(BACKEND))


def free_port():
    with socket.socket() as candidate:
        candidate.bind(("127.0.0.1", 0))
        return candidate.getsockname()[1]


def wait_for_api(process, port, log_path):
    deadline = time.monotonic() + 15
    last_socket_error = "not attempted"
    while time.monotonic() < deadline:
        if process.poll() is not None:
            output = Path(log_path).read_text(errors="replace") if Path(log_path).exists() else ""
            raise RuntimeError("local E2E API process exited before readiness: " + output[-4000:])
        try:
            with socket.create_connection(("127.0.0.1", port), timeout=0.25):
                return
        except OSError as exc:
            last_socket_error = f"{type(exc).__name__}: {exc}"
            time.sleep(0.1)
    output = Path(log_path).read_text(errors="replace") if Path(log_path).exists() else ""
    raise TimeoutError(f"local E2E API did not become ready on port {port} ({last_socket_error}): " + output[-4000:])


def main():
    fixture_port, api_port = free_port(), free_port()
    fixture_root = ROOT / "frontend" / "monitoring" / "zenithw-synthetic"
    fixture_url = f"http://127.0.0.1:{fixture_port}/fixture.mpd"
    fixture_server = api_server = api_log = None
    with tempfile.TemporaryDirectory(prefix="zenithw-monitor-e2e-") as temp:
        env = os.environ.copy()
        for name in (
            "YOUTUBE_COOKIES", "COOKIES", "YOUTUBE_COOKIE", "YOUTUBE_POT_PROVIDER_URL",
            "ZENITHW_SYNTHETIC_MEDIA_URL", "BETTERSTACK_DOWNLOAD_HEARTBEAT_URL",
            "BETTERSTACK_DELIVERY_HEARTBEAT_URL", "BETTERSTACK_CLEANUP_HEARTBEAT_URL",
        ):
            env.pop(name, None)
        env.update(
            SECRET_KEY=secrets.token_urlsafe(32),
            ORIGIN_SECRET=secrets.token_urlsafe(32),
            ENABLE_ORIGIN_LOCK="0",
            FLASK_ENV="development",
            MAINTENANCE_MODE="0",
            TRUST_PROXY="0",
            HTTP_PROXY="",
            HTTPS_PROXY="",
            ALL_PROXY="",
            NO_PROXY="127.0.0.1,localhost",
            ZENITHW_E2E_DOWNLOAD_DIR=str(Path(temp) / "backend-downloads"),
        )
        os.environ.update({
            "SECRET_KEY": env["SECRET_KEY"],
            "ORIGIN_SECRET": env["ORIGIN_SECRET"],
            "ENABLE_ORIGIN_LOCK": env["ENABLE_ORIGIN_LOCK"],
            "FLASK_ENV": env["FLASK_ENV"],
            "MAINTENANCE_MODE": env["MAINTENANCE_MODE"],
            "TRUST_PROXY": env["TRUST_PROXY"],
            "HTTP_PROXY": "",
            "HTTPS_PROXY": "",
            "ALL_PROXY": "",
            "NO_PROXY": env["NO_PROXY"],
        })
        Path(env["ZENITHW_E2E_DOWNLOAD_DIR"]).mkdir()

        fixture_server = subprocess.Popen(
            [sys.executable, "-m", "http.server", str(fixture_port), "--bind", "127.0.0.1",
             "--directory", str(fixture_root)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        api_script = Path(__file__).with_name("synthetic_monitor_e2e_api.py")
        api_log = open(Path(temp) / "api.log", "w", encoding="utf-8")
        api_server = subprocess.Popen(
            [sys.executable, str(api_script), str(fixture_port), str(api_port)],
            cwd=BACKEND, env=env, stdout=api_log, stderr=subprocess.STDOUT,
        )
        try:
            wait_for_api(api_server, api_port, api_log.name)
            from zenithw_synthetic_monitor import run_checks
            from zenithw_synthetic_monitor import FIXTURE_URL as PRODUCTION_FIXTURE_URL
            import zenithw_synthetic_monitor as monitor
            from zenith.security.network import NetworkPolicy
            from urllib.parse import urlsplit

            old_safe_url = NetworkPolicy.is_safe_url
            old_trusted = NetworkPolicy._trusted_private_ip

            def test_safe_url(policy, url):
                parsed = urlsplit(url) if isinstance(url, str) else None
                if (parsed and parsed.scheme == "http" and parsed.hostname == "127.0.0.1"
                        and parsed.port == fixture_port and parsed.path.startswith("/")):
                    return True
                return old_safe_url(policy, url)

            def test_trusted_private_ip(policy, ip, port):
                if ip == "127.0.0.1" and port in {fixture_port, api_port}:
                    return True
                return old_trusted(policy, ip, port)

            NetworkPolicy.is_safe_url = test_safe_url
            NetworkPolicy._trusted_private_ip = test_trusted_private_ip
            monitor.FIXTURE_URL = fixture_url
            os.environ["ORIGIN_SECRET"] = env["ORIGIN_SECRET"]
            os.environ["ZENITHW_API_BASE_URL"] = f"http://127.0.0.1:{api_port}"
            os.environ.pop("ZENITHW_SYNTHETIC_MEDIA_URL", None)
            version, completed = run_checks(no_heartbeat=True)
            if completed != {"download", "delivery", "cleanup"}:
                raise AssertionError("not all monitor stages completed")
            if monitor.FIXTURE_URL == PRODUCTION_FIXTURE_URL:
                raise AssertionError("local fixture override was not isolated")
            print(f"e2e=passed stages={','.join(sorted(completed))} yt_dlp_version={version}")
        finally:
            if api_server is not None:
                api_server.terminate()
                api_server.wait(timeout=10)
            if fixture_server is not None:
                fixture_server.terminate()
                fixture_server.wait(timeout=10)
            if api_log is not None:
                api_log.close()


if __name__ == "__main__":
    main()
