import os
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import zenithw_synthetic_monitor as monitor


class Response:
    status = 200

    def __enter__(self):
        return self

    def __exit__(self, *_args):
        return False


class SyntheticMonitorTests(unittest.TestCase):
    def test_monitor_refuses_redirects(self):
        handler = monitor.NoMonitorRedirect()
        for code in (301, 302, 303, 307, 308):
            self.assertIsNone(handler.redirect_request(None, None, code, "", {}, "https://example.org/"))


    def test_dash_fixture_relative_segment_paths_exist_and_stay_small(self):
        fixture_dir = Path(__file__).resolve().parents[2] / "frontend" / "monitoring" / "zenithw-synthetic"
        manifest = ET.parse(fixture_dir / "fixture.mpd").getroot()
        ns = {"mpd": "urn:mpeg:dash:schema:mpd:2011"}
        for adaptation in manifest.findall(".//mpd:AdaptationSet", ns):
            representation = adaptation.find("mpd:Representation", ns)
            template = representation.find("mpd:SegmentTemplate", ns) if representation is not None else None
            self.assertIsNotNone(representation)
            self.assertIsNotNone(template)
            rep_id = representation.get("id")
            init = template.get("initialization").replace("$RepresentationID$", rep_id)
            self.assertTrue((fixture_dir / init).is_file(), init)
            media_template = template.get("media")
            start = int(template.get("startNumber", "1"))
            number = start
            for segment in template.findall("mpd:SegmentTimeline/mpd:S", ns):
                repeat = int(segment.get("r", "0"))
                for _ in range(repeat + 1):
                    name = media_template.replace("$RepresentationID$", rep_id)
                    name = name.replace("$Number%05d$", f"{number:05d}")
                    self.assertTrue((fixture_dir / name).is_file(), name)
                    number += 1
        total_bytes = sum(path.stat().st_size for path in fixture_dir.iterdir() if path.is_file())
        self.assertLess(total_bytes, 200_000, "synthetic fixture should remain small")

    def test_worker_budget_bounds_operations_and_fails_closed_when_elapsed(self):
        budget = monitor.WorkerBudget(seconds=5)
        self.assertLessEqual(budget.timeout(240, "download"), 5)
        with patch.object(monitor.time, "monotonic", return_value=budget.deadline + 0.01):
            with self.assertRaises(monitor.MonitorFailure) as caught:
                budget.timeout(10, "download")
        self.assertEqual(caught.exception.code, "total_runtime_limit_exceeded")

    def test_api_base_only_accepts_loopback_http(self):
        self.assertEqual(monitor.api_base("http://127.0.0.1:8000/"), "http://127.0.0.1:8000")
        for address in ("https://127.0.0.1:8000", "http://example.com:8000", "http://127.0.0.1:8000/path"):
            with self.subTest(address=address), self.assertRaises(monitor.MonitorFailure):
                monitor.api_base(address)

    def test_only_backend_file_routes_are_accepted(self):
        self.assertEqual(monitor.transfer_route("http://127.0.0.1:8000", "/files/test-token"),
                         "http://127.0.0.1:8000/files/test-token")
        for route in ("https://attacker.example/files/token", "//attacker.example/files/token",
                      "/files/token?redirect=https://attacker.example"):
            with self.subTest(route=route), self.assertRaises(monitor.MonitorFailure):
                monitor.transfer_route("http://127.0.0.1:8000", route)

    def test_heartbeat_uses_success_and_failure_paths_without_logging_url(self):
        url = "https://heartbeat.example.invalid/endpoint"
        with patch.object(monitor, "heartbeat_url", return_value=url), patch.object(
                monitor, "http", return_value=Response()) as request:
            monitor.send_heartbeat("delivery")
            monitor.send_heartbeat("delivery", failure=True)
        self.assertEqual(request.call_args_list[0].args[0], url)
        self.assertTrue(request.call_args_list[1].args[0].endswith("/fail"))

    def test_heartbeat_url_rejects_query_and_wrong_host(self):
        for url in ("https://example.invalid/path?secret=1",
                    "https://example.invalid/path"):
            with patch.dict(os.environ, {"BETTERSTACK_CLEANUP_HEARTBEAT_URL": url}):
                with self.subTest(url=url), self.assertRaises(monitor.MonitorFailure):
                    monitor.heartbeat_url("cleanup")

    def test_failure_routes_only_to_its_stage_heartbeat(self):
        self.assertEqual(monitor.heartbeat_for_failure("file_delivery"), "delivery")
        self.assertEqual(monitor.heartbeat_for_failure("transfer_cleanup"), "cleanup")
        self.assertEqual(monitor.heartbeat_for_failure("ffmpeg_remux"), "download")

    def test_non_overlapping_lock(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "worker.lock"
            first = monitor.lock_run(path)
            self.assertIsNotNone(first)
            try:
                self.assertIsNone(monitor.lock_run(path))
            finally:
                monitor.unlock_run(first)
            second = monitor.lock_run(path)
            self.assertIsNotNone(second)
            monitor.unlock_run(second)


if __name__ == "__main__":
    unittest.main()
