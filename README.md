<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="ZenithW logo">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW is an open-source media downloader with tools for audio extraction, conversion and remuxing. No ads, subscription or mandatory account.
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web-v18.2.svg" width="116" height="24" alt="ZenithW Web v18.2"></a>
  <a href="https://zenithw.space/en/downloads#windows"><img src="assets/windows-v5.1.1.svg" width="142" height="24" alt="ZenithW Windows v5.1.1"></a>
  <a href="https://zenithw.space/en/downloads#linux"><img src="assets/linux-v5.1.1.svg" width="120" height="24" alt="ZenithW Linux v5.1.1"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/en/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.3-eac994" height="24" alt="Android v3.1.3"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/en/updates#releaseArticle"><img src="assets/tour/readme-18.2/en.gif" width="800" alt="ZenithW 18.2 · Re:Zero themes come to ZenithW"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/en/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/en/downloads#windows">WinGet</a> · <a href="https://zenithw.space/en/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Why ZenithW? Read our story</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

Paste a supported link, choose a format and download the file. Available formats depend on the source.

[If ZenithW is useful to you, consider giving it a star on GitHub. It helps more people discover the project.](https://github.com/boranseasonnew/zenithw)

## What’s new in web 18.2

Subaru, Rem and Echidna have joined the download screen. Start typing a link on the home page and your pixel companion walks along with the cursor.

Open Settings → Appearance → Special themes and pick a character cover. These three themes have their own section. Select a regular accent color to switch back.

- **Downloads and settings** — We added animated pixel art to the download panel and fixed selection in batch downloads. On mobile, browse settings by category and copy a tab link to return directly to it.
- **Language and app links** — Indonesian brings the site to 13 languages. We updated the TikTok and Instagram guides. Downloads now lists Obtainium and the ZenithW repository for Android, plus version 5.1.1 for Windows and Linux.

[▶ Watch the edit · 0:19](https://zenithw.space/en/updates#releaseArticle) · [Explore themes](https://zenithw.space/settings#appearance) · [Re:Zero themes come to ZenithW · 18.2](https://zenithw.space/en/updates)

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

Open `http://localhost:8080` in your browser.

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

