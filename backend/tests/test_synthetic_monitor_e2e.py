"""Run the full monitor against a local API and the checked-in DASH fixture."""
import os
from pathlib import Path
import subprocess
import sys
import unittest


class SyntheticMonitorEndToEndTests(unittest.TestCase):
    def test_real_ytdlp_download_delivery_ffmpeg_and_cleanup(self):
        scenario = Path(__file__).with_name("synthetic_monitor_e2e_scenario.py")
        result = subprocess.run(
            [sys.executable, str(scenario)], cwd=scenario.parents[1],
            env={**os.environ, "PYTHONUTF8": "1"}, capture_output=True, text=True,
            timeout=180,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)


if __name__ == "__main__":
    unittest.main()
