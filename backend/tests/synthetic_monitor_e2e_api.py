"""Local WSGI API for the real synthetic monitor E2E subprocess test."""
from gevent import monkey
monkey.patch_all()

import os
from pathlib import Path
import sys
from urllib.parse import urlsplit

BACKEND = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BACKEND))

fixture_port, api_port = map(int, sys.argv[1:3])
print("e2e-api: importing application", flush=True)

from werkzeug.serving import make_server
from zenith.factory import create_app
from zenith.security.network import NetworkPolicy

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
app = create_app(start_background=False, download_dir=os.environ["ZENITHW_E2E_DOWNLOAD_DIR"])
print("e2e-api: application created", flush=True)
app.add_url_rule("/__test_ready", "__test_ready", lambda: ("", 204))
server = make_server("127.0.0.1", api_port, app, threaded=False)
print("e2e-api: serving", flush=True)
try:
    server.serve_forever()
finally:
    server.server_close()
    app.extensions["zenith"].close()
