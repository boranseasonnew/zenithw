# Controlled synthetic media fixture

This first-party DASH clip is a deterministic 6-second 160x90 test source with separate H.264 video and AAC audio streams. It was generated locally using FFmpeg's synthetic `testsrc2` and `sine` sources; it contains no third-party or user-provided media.

Publish this directory under `/monitoring/zenithw-synthetic/` on `zenithw.space` before enabling the backend synthetic worker. The worker pins the exact manifest URL and refuses URL overrides.
