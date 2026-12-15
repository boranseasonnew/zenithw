<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="ZenithW logo">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW is an open-source media downloader with tools for audio extraction, conversion and remuxing. No ads, subscription or mandatory account.
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web-v18.1.svg" width="116" height="24" alt="ZenithW Web v18.1"></a>
  <a href="https://zenithw.space/en/downloads#windows"><img src="assets/windows-v5.1.0.svg" width="142" height="24" alt="ZenithW Windows v5.1.0"></a>
  <a href="https://zenithw.space/en/downloads#linux"><img src="assets/linux-v5.1.0.svg" width="120" height="24" alt="ZenithW Linux v5.1.0"></a>
  <a href="https://zenithw.space/en/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.2-eac994" height="24" alt="Android v3.1.2"></a>
</p>

<p align="center">
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?color=eac994" alt="GitHub Stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/tour/readme-18.1/en.gif" width="900" alt="ZenithW · Web, Windows, Linux, Android"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/en/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/en/downloads#windows">WinGet</a> · <a href="https://zenithw.space/en/downloads#linux">Cloudsmith</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Why ZenithW? Read our story</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md)

Paste a supported link, choose a format and download the file. Available formats depend on the source.

[If ZenithW is useful to you, consider giving it a star on GitHub. It helps more people discover the project.](https://github.com/boranseasonnew/zenithw)

## Features

- Download media from supported sources with a simple link-based workflow.
- Extract and process audio from media.
- Convert media formats and remux compatible MKV/MP4 streams without re-encoding.
- Convert and resize images locally in your browser.
- Separate vocals and instrumentals with the Audio Separator.

## Quick start

Clone the repository and enter the project directory:

```bash
git clone https://github.com/boranseasonnew/zenithw.git
cd zenithw
cp .env.example .env
```

Copy `.env.example` to `.env`, then set `SECRET_KEY` to a strong random value.

```bash
docker compose up -d --build
```

Open `http://localhost:8080` in your browser:

## What’s new in web 18.1

The menu is at the top on desktop and at the bottom on phones. History and settings are one tap away. On phones, open More for support and updates. Open Tools to separate vocals with AI or convert images, video and audio. Remux puts the file and output settings side by side on wide screens.

[A new look for ZenithW · 18.1](https://zenithw.space/en/updates)

## What’s new in web 18.0

ZenithW Web 18.0 lets you queue files, set a target size for videos and inspect media before processing.

Choose WebM, MP4 or WAV in the batch section of Convert. Files run one at a time on your device. If a video exceeds its target size, ZenithW retries once at a lower bitrate. Download each successful result separately.

- **[Android 3.1.2](https://zenithw.space/en/downloads#android)** The download sheet groups media type, format and quality. Downloads reuse previews and keep the local file if saving fails. Remux and Convert have separate panels. Resize images on your phone and save them as PNG, JPEG or WebP.
- **[Windows 5.1.0](https://zenithw.space/en/downloads#windows)** Preview media and choose quality in one dialog. Downloads and History have new layouts. Ten themes include Mist, Aurora, Ocean, Sakura, Sunset and the illustrated Pumpkin, Christmas, Witcher, Cat and Dog. Remux, Convert and Image Separator are built in, including custom sizes such as 3000 × 3000. MSI installers support x64 and ARM64.
- **[Linux 5.1.0](https://zenithw.space/en/downloads#linux)** Our first Linux release is here. For x86_64, choose DEB on Ubuntu or Debian and RPM on Fedora. The downloads page lists supported distributions and installers for each platform.

[Batch conversion and video compression · 18.0](https://zenithw.space/en/updates)

Windows and Linux share desktop version 5.1.0. The web and Android apps have separate release numbers.

## Project

- [Web interface](frontend/) and [API](backend/)
- [Windows / Linux app](desktop/) · [Android source](https://github.com/boranseasonnew/zenithw-android)

## Documentation

- [Usage and limitations](docs/USAGE.md)
- [Self-hosting and development](docs/SELF_HOSTING.md)
- [On-device media processing](docs/LOCAL_MEDIA.md)
- [Service status](https://zenithw.space/status) · [Updates](https://zenithw.space/updates)

YouTube downloads are disabled on the public web service. Desktop, Android and self-hosted installations use their own connections; source restrictions still apply.

## Responsible use

Download only content you own or have permission to use. Respect platform terms and copyright. ZenithW is not affiliated with the supported platforms.

Web download history stays in your browser; prepared files expire on the server. ZenithW is not permanent cloud storage.

## Contributing

Bug reports, translations and pull requests are welcome. Read the [contributing guide](CONTRIBUTING.md), or open an [issue](https://github.com/boranseasonnew/zenithw/issues).

## Thanks

Built with yt-dlp, FFmpeg, Mediabunny and other open-source projects. Thanks to their maintainers and everyone contributing to ZenithW.

## License

[AGPL-3.0-only](LICENSE). Third-party components retain their own licenses; see [third-party notices](THIRD_PARTY_NOTICES.md).

