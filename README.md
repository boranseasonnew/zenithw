<p align="center">
  <img src="assets/zenithw-christmas-blink.png" width="64" height="64" alt="ZenithW logo">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW is an open-source video and audio downloader.<br>
  Remux videos without re-encoding or separate vocals from music. No ads, subscriptions or sign-up required.
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web.svg" width="116" height="24" alt="ZenithW Web"></a>
  <a href="https://zenithw.space/en/downloads#windows"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Windows&amp;labelColor=29252f&amp;color=87cefa" height="24" alt="ZenithW Windows"></a>
  <a href="https://zenithw.space/en/downloads#linux"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Linux&amp;labelColor=29252f&amp;color=facc65" height="24" alt="ZenithW Linux"></a>
  <a href="https://zenithw.space/en/downloads#macos"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=macOS%20Preview&amp;labelColor=29252f&amp;color=c4b5fd" height="24" alt="ZenithW macOS Preview"></a>
  <a href="https://zenithw.space/en/downloads#android"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw-android?label=Android&amp;labelColor=29252f&amp;color=85dfab" height="24" alt="ZenithW Android"></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?label=Stars&amp;logo=github&amp;color=eac994" alt="Star ZenithW on GitHub"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/en/downloads">Windows / Linux / macOS / Android</a> · <a href="https://zenithw.space/en/downloads#windows">WinGet</a> · <a href="https://zenithw.space/en/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Why ZenithW? Read our story</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

**[Web 18.4 · Lighter pages and Desktop 5.1.3](https://zenithw.space/en/updates)**

The browser no longer scans every link on the page when download progress changes. The site applies your language once at startup. When you save an entire MP4 without visual changes, Studio copies the video stream directly. Adjusting volume processes only the audio. Trimming, cropping or changing speed still re-encodes the video.

## Quick start

- **[Web](https://zenithw.space)** — Open in your browser, paste a link and choose a format. No installation required.
- **[Windows](https://zenithw.space/en/downloads#windows)** — Download or install via WinGet, then open the app and paste a link.
- **[Linux](https://zenithw.space/en/downloads#linux)** — Choose the package for your distribution, install and open the app.
- **[macOS 12+ · Preview](https://zenithw.space/en/downloads#macos)** — Intel (x64) / Apple Silicon (arm64). Homebrew · `brew install ffmpeg aria2 deno`. Ad-hoc signed without Apple notarization. Gatekeeper may block launch.
- **[Android](https://zenithw.space/en/downloads#android)** — Install the APK or use Obtainium or the F-Droid repository, then open the app.

### Docker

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

[Self-hosting guide](docs/SELF_HOSTING.md)


## Download video and audio

[Open the downloader](https://zenithw.space), paste a supported link and choose a format. Available formats depend on the source. For batch downloads, add one link per line.

YouTube downloads are disabled on the public web service. Desktop, Android and self-hosted installations use their own connections. Source restrictions still apply.

## Media tools

- **[Remux](https://zenithw.space/en/remux)** — Switch between MKV and MP4 without re-encoding compatible streams.
- **[Audio Separator](https://zenithw.space/en/audio-separator)** — Split a song into vocal and instrumental tracks.
- **[Convert](https://zenithw.space/en/convert)** — Extract audio from a video or convert audio and video files to another format.

If ZenithW saved you time, [★ star it on GitHub](https://github.com/boranseasonnew/zenithw).

<details>
<summary>Preview the Re:Zero themes in ZenithW 18.2</summary>

<p align="center">
  <a href="https://zenithw.space/en/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/en.gif" width="800" alt="ZenithW 18.2 · Re:Zero themes come to ZenithW"></a>
</p>

</details>

## Project

- [Web interface](frontend/) and [API](backend/)
- [Windows / Linux / macOS app](desktop/) · [Android source](https://github.com/boranseasonnew/zenithw-android)

## Documentation

- [Usage and limitations](docs/USAGE.md)
- [Self-hosting and development](docs/SELF_HOSTING.md)
- [On-device media processing](docs/LOCAL_MEDIA.md)
- [Service status](https://zenithw.space/status) · [Updates](https://zenithw.space/updates)
- [Zenith Type](docs/TYPING.md)

## Bonus local tools

These tools run in your browser.

- **[Image Convert](https://zenithw.space/en/image-convert)** — Resize or convert images, remove a solid background and save a transparent PNG.
- **[CV Builder](https://zenithw.space/en/cv)** — Choose from 15 templates and export an A4 PDF. Local drafts exclude photos.

[Web release notes](https://zenithw.space/en/updates)

## Responsible use

Download only content you own or have permission to use. Respect platform terms and copyright. ZenithW is not affiliated with the supported platforms.

Web download history stays in your browser; prepared files expire on the server. ZenithW is not permanent cloud storage.

## Contributing

Bug reports, translations and pull requests are welcome. Read the [contributing guide](CONTRIBUTING.md), or open an [issue](https://github.com/boranseasonnew/zenithw/issues).

## 💜 Support ZenithW

Help keep ZenithW free and independent.

[SPONSOR.md (English)](SPONSOR.md) · [GitHub Sponsors](https://github.com/sponsors/boranseasonnew)

## Thanks

Built with yt-dlp, FFmpeg, Mediabunny and other open-source projects. Thanks to their maintainers and everyone contributing to ZenithW.

## License

[AGPL-3.0-only](LICENSE). Third-party components retain their own licenses; see [third-party notices](THIRD_PARTY_NOTICES.md).

