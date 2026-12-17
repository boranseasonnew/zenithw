#!/usr/bin/env bash
# Build from the same DEB that ships alongside this package, before a tag exists.
set -euo pipefail
cd "$(dirname "$0")/.."
version=$(node -p "require('./native/tauri.conf.json').version")
[[ $version =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]
deb="Zenith-$version-Linux-x64.deb"
digest=$(sha256sum "dist/$deb" | cut -d' ' -f1)
work=$(mktemp -d)
cp "dist/$deb" "$work/"
sed -e "s/^pkgver=.*/pkgver=$version/" -e "s/^sha256sums=.*/sha256sums=('$digest')/" \
  packaging/arch/PKGBUILD > "$work/PKGBUILD"
docker run --rm -e "HOST_OWNER=$(id -u):$(id -g)" -v "$work:/build" -w /build archlinux:base-devel bash -euc '
  useradd -m builder
  restore_owner() { chown -R "$HOST_OWNER" /build; }
  trap restore_owner EXIT
  chown -R builder:builder /build
  runuser -u builder -- makepkg --nodeps --noconfirm
  runuser -u builder -- makepkg --printsrcinfo > .SRCINFO
  pacman -Syu --noconfirm
  pacman -U --noconfirm ./zenithw-bin-*.pkg.tar.zst
  pacman -Qk zenithw-bin
  test -x /usr/bin/zenithw-desktop
  test -f /usr/share/applications/Zenith.desktop
  ldd /usr/bin/zenithw-desktop > /tmp/linked
  if grep "not found" /tmp/linked; then exit 1; fi
'
pkg="zenithw-bin-$version-1-x86_64.pkg.tar.zst"
cp "$work/$pkg" dist/
mkdir -p dist/arch
cp "$work/PKGBUILD" "$work/.SRCINFO" dist/arch/
(cd dist && sha256sum "$pkg" >> SHA256SUMS.txt)
