# ZenithW synthetic monitoring preparation

The worker and systemd unit files are prepared in this worktree only. They are not installed or enabled on EC2.

## Better Stack heartbeats

The Better Stack connector created these three heartbeats under **zenithw → Your team**. They are all **paused** until the server worker is installed, so they will not open incidents while there is no worker.

| Name | ID | Description/purpose | Period | Grace | Alerting | Worker success point |
| --- | ---: | --- | ---: | ---: | --- | --- |
| ZenithW Download Pipeline | 559935 | Python yt-dlp metadata and backend download processing, followed by FFmpeg remux and output validation. | 15 minutes | 5 minutes | E-mail on; call/SMS/push/critical alert off | After API download processing and FFmpeg output validation pass. |
| ZenithW File Delivery | 559932 | One-use backend transfer returns a complete, correctly sized MP4. | 15 minutes | 5 minutes | E-mail on; call/SMS/push/critical alert off | After `/files/{token}` has been fully read and transfer status reports matching completed byte counts. |
| ZenithW Cleanup | 559933 | Backend removes the delivered temporary file, and the transfer token cannot be reused. | 15 minutes | 5 minutes | E-mail on; call/SMS/push/critical alert off | After `cleanup_complete` is true, replay returns HTTP 410, and local temporary outputs are absent. |

Better Stack's heartbeat form and API do not expose a description field. The descriptions above document each monitor's purpose. The connector created these in the Free team's included allowance: its active pricing record lists 10 included heartbeats; before creation there were none, after creation there are three paused records, and the account's November 11–December 10 usage view reports $0 for heartbeats. The form showed a “Billable” label and an upgrade link, but creation succeeded without a plan change or charge. The [official pricing page](https://betterstack.com/pricing) lists the Free plan allowance; the [heartbeat docs](https://betterstack.com/docs/uptime/cron-and-heartbeat-monitor/) document the period-plus-grace timeout and the `/fail` endpoint.

Three independent heartbeats are appropriate within the allowance because they isolate pipeline, delivery, and cleanup incidents. These checks share one fixture/download operation. If a prerequisite fails, later dependent checks do not send a success ping. On failure, the worker sends `/fail` only to the heartbeat associated with the failing stage. On the next successful request, Better Stack moves the heartbeat into recovery and resolves the incident after its recovery period; there is no separate recovery-notification switch on the heartbeat form.

**Do not unpause the heartbeats until all production prerequisites below are met.** When installed, copy each heartbeat URL from its Better Stack details page directly into the protected server environment file. Do not paste it into chat, a shell command, source control, or logs. Use an editor such as `sudoedit /etc/zenithw-monitoring.env`; then make the file readable only by root and the `ubuntu` group (for example, owner `root`, group `ubuntu`, mode `0640`). The systemd manager reads it and passes the variables to the worker. No URL or token is stored in this repository.

## Environment

Required on the backend host:

- `ORIGIN_SECRET`: existing backend origin secret, provided by the protected environment file.
- `ZENITHW_API_BASE_URL`: loopback Gunicorn URL. The repository's current deployment template binds it to `http://127.0.0.1:8000`; the worker refuses non-loopback addresses.
- `BETTERSTACK_DOWNLOAD_HEARTBEAT_URL`: URL for the pipeline check-in.
- `BETTERSTACK_DELIVERY_HEARTBEAT_URL`: URL for the successful file-delivery check-in.
- `BETTERSTACK_CLEANUP_HEARTBEAT_URL`: URL for successful cleanup/token-replay verification.
- `ZENITHW_MONITOR_LOCK_PATH`: optional lock file path; default is `/run/zenithw-monitoring/lock` on Linux.

`ZENITHW_SYNTHETIC_MEDIA_URL` is optional but may only equal the project's fixed first-party fixture URL. The worker rejects any other URL.

## Fixture and production prerequisites

1. Publish `frontend/monitoring/zenithw-synthetic/` as the first-party static path `https://zenithw.space/monitoring/zenithw-synthetic/`. The fixture is a 6-second, 160x90 H.264 + AAC DASH test clip generated locally for this project; it contains no user media or third-party footage.
2. Verify the deployed manifest and segments can be fetched from outside the host. Do not run the worker until the static path is published.
3. Deploy the backend `cleanup_complete` response field. The worker requires it to verify physical deletion by the existing file-delivery cleanup callback.
4. Use the backend's own virtualenv and Python yt-dlp dependency. The worker calls the Python `SafeYoutubeDL` wrapper, applies the backend SSRF policy, and disables cookies; it does not invoke yt-dlp CLI.
5. Set the actual loopback API URL and the existing origin secret in the protected environment file.
6. Install/reload the prepared worker service and timer only after all of these prerequisites are met, then unpause the three heartbeats and run one monitored check.

## Status page components

The current page already has `Website` and `ZenithW API` resources. Its Structure was not changed. The owner should manually add these heartbeat resources to that structure after the real worker first reports healthy:

- ZenithW Download Pipeline
- ZenithW File Delivery
- ZenithW Cleanup

Do not show these components as operational until the worker is installed and Better Stack records real successful check-ins.

## Local development and verification

`--no-heartbeat` prevents all Better Stack pings. Do not run the worker's normal mode on a production host until the three heartbeat URLs, origin secret, published fixture, and loopback URL are provisioned. The repository E2E test ran the real worker against the checked-in fixture and an isolated local backend, including Python yt-dlp metadata/download, FFmpeg remux, file delivery, byte counts, cleanup callback, and token replay. It does not verify the deployed fixture, production venv, production backend, Better Stack check-ins, or systemd installation.
