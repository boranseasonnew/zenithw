# Repackage the official Linux release. Keep the original RPM package name
# so users with the upstream RPM receive an in-place update.
%global debug_package %{nil}
%global __strip /usr/bin/true

Name:           zenith
Version:        5.1.0
Release:        2%{?dist}
Summary:        ZenithW desktop media downloader and converter
License:        AGPL-3.0-only
URL:            https://zenithw.space
Source0:        https://github.com/boranseasonnew/zenithw/releases/download/v%{version}/Zenith-%{version}-Linux-x64.deb
ExclusiveArch:  x86_64
BuildRequires:  binutils
BuildRequires:  coreutils
BuildRequires:  gzip
BuildRequires:  tar
BuildRequires:  desktop-file-utils
Requires:       /usr/bin/ffmpeg
Requires:       /usr/bin/ffprobe
Requires:       /usr/bin/aria2c
Requires:       gtk3
Requires:       libayatana-appindicator-gtk3
Requires:       webkit2gtk4.1

%description
ZenithW downloads video and audio from supported sites, converts media,
remuxes compatible streams and resizes images. This package uses the
official x86_64 Linux release built by the ZenithW project.

%prep
%setup -q -c -T
printf '%s  %s\n' '59f03e63cbd653570cfa64392ab8df52a241258a47b55e91c2f5c15c9294c026' '%{SOURCE0}' | sha256sum -c -
ar x "%{SOURCE0}" data.tar.gz
mkdir payload
tar --no-same-owner -xzf data.tar.gz -C payload
sed -i -e 's/^Categories=$/Categories=AudioVideo;Video;/' \
       -e 's/^Name=Zenith$/Name=ZenithW/' payload/usr/share/applications/Zenith.desktop

%build

%install
mkdir -p "%{buildroot}"
cp -a payload/usr "%{buildroot}/"
desktop-file-validate "%{buildroot}%{_datadir}/applications/Zenith.desktop"

%files
%{_bindir}/zenithw-desktop
%dir %{_prefix}/lib/Zenith
%license %{_prefix}/lib/Zenith/LICENSE
%license %{_prefix}/lib/Zenith/THIRD_PARTY_NOTICES.md
%dir %{_prefix}/lib/Zenith/bin
%license %{_prefix}/lib/Zenith/bin/THIRD_PARTY_MEDIA.txt
%{_prefix}/lib/Zenith/bin/deno
%{_prefix}/lib/Zenith/bin/yt-dlp
%dir %{_prefix}/lib/Zenith/gstreamer-1.0
%{_prefix}/lib/Zenith/gstreamer-1.0/libgsttauriasset.so
%{_datadir}/applications/Zenith.desktop
%{_datadir}/icons/hicolor/512x512/apps/zenithw-desktop.png
