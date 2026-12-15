#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
[[ $(uname -sm) == "Linux x86_64" ]] || exit 1
mkdir -p resources/bin
tmp=$(mktemp -d)
trap 'rm -f "$tmp/deno.zip" "$tmp/yt-dlp" "$tmp/deno"; rmdir "$tmp"' EXIT
curl --retry 3 -fsSL https://github.com/yt-dlp/yt-dlp/releases/download/2026.10.26/yt-dlp_linux -o "$tmp/yt-dlp"
curl --retry 3 -fsSL https://github.com/denoland/deno/releases/download/v2.9.7/deno-x86_64-unknown-linux-gnu.zip -o "$tmp/deno.zip"
(cd "$tmp" && sha256sum -c <<'SUMS'
767ba9dce7052aa196f8b12652f433d76de128ba168966fa84b6394d5e6c6795  yt-dlp
c6527f24f4b16031d3ae4fa9f658d5f11534c8d84ce7dc8502420280919c3490  deno.zip
SUMS
)
unzip -q "$tmp/deno.zip" deno -d "$tmp"
install -m 755 "$tmp/yt-dlp" "$tmp/deno" resources/bin/
for url in https://raw.githubusercontent.com/yt-dlp/yt-dlp/2026.10.26/{LICENSE,THIRD_PARTY_LICENSES.txt} https://raw.githubusercontent.com/denoland/deno/v2.9.7/{LICENSE.md,ext/webgpu/LICENSE.md,cli/tsc/dts/node/LICENSE,cli/tsc/dts/node/undici/LICENSE}; do
  printf '\n%s\n' "$url"
  curl --retry 3 -fsSL "$url"
done > resources/bin/THIRD_PARTY_MEDIA.txt
