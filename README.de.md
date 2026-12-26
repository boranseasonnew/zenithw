<p align="center">
  <img src="assets/zenithw-christmas-blink.png" width="64" height="64" alt="ZenithW logo">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW ist ein Open-Source-Downloader für Video und Audio.<br>
  Wechsle den Videocontainer ohne Neukodierung oder trenne Gesang und Begleitung. Ohne Werbung, Abo oder Anmeldepflicht.
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web.svg" width="116" height="24" alt="ZenithW Web"></a>
  <a href="https://zenithw.space/de/downloads#windows"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Windows&amp;labelColor=29252f&amp;color=87cefa" height="24" alt="ZenithW Windows"></a>
  <a href="https://zenithw.space/de/downloads#linux"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Linux&amp;labelColor=29252f&amp;color=facc65" height="24" alt="ZenithW Linux"></a>
  <a href="https://zenithw.space/de/downloads#macos"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=macOS%20Preview&amp;labelColor=29252f&amp;color=c4b5fd" height="24" alt="ZenithW macOS Preview"></a>
  <a href="https://zenithw.space/de/downloads#android"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw-android?label=Android&amp;labelColor=29252f&amp;color=85dfab" height="24" alt="ZenithW Android"></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?label=Stars&amp;logo=github&amp;color=eac994" alt="Gib ZenithW einen Stern auf GitHub"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/de/downloads">Windows / Linux / macOS / Android</a> · <a href="https://zenithw.space/de/downloads#windows">WinGet</a> · <a href="https://zenithw.space/de/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Warum ZenithW? Die Geschichte lesen (Englisch)</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

**[Web 18.4 · Schlankere Seiten und Desktop 5.1.3](https://zenithw.space/de/updates)**

Bei jeder Fortschrittsmeldung prüft der Browser nicht mehr alle Links. Die Sprache wird beim Start nur einmal eingestellt. Beim Speichern einer vollständigen MP4 ohne Bildänderungen kopiert Studio die Videospur direkt. Bei einer Lautstärkeänderung wird nur der Ton verarbeitet. Schnitt, Bildausschnitt und Tempo erfordern eine neue Videokodierung.

## Schnellstart

- **[Web](https://zenithw.space)** — Im Browser öffnen, Link einfügen und Format wählen. Keine Installation nötig.
- **[Windows](https://zenithw.space/de/downloads#windows)** — Herunterladen oder per WinGet installieren, App öffnen und Link einfügen.
- **[Linux](https://zenithw.space/de/downloads#linux)** — Passendes Paket für deine Distribution installieren und App öffnen.
- **[macOS 12+ · Preview](https://zenithw.space/de/downloads#macos)** — Intel (x64) / Apple Silicon (arm64). Homebrew · `brew install ffmpeg aria2 deno`. Ad-hoc signiert, ohne Apple-Notarisierung. Gatekeeper kann den Start blockieren.
- **[Android](https://zenithw.space/de/downloads#android)** — APK installieren oder Obtainium bzw. das F-Droid-Repository nutzen.

### Docker

Repository klonen und in das Projektverzeichnis wechseln:

```bash
git clone https://github.com/boranseasonnew/zenithw.git
cd zenithw
cp .env.example .env
```

`.env.example` nach `.env` kopieren und `SECRET_KEY` durch einen starken, zufälligen Wert ersetzen.

```bash
docker compose up -d --build
```

Öffne `http://localhost:8080` im Browser.

[Self-hosting guide](docs/SELF_HOSTING.md)


## Video und Audio herunterladen

[ZenithW Web](https://zenithw.space/de/) — Unterstützten Link einfügen, Format wählen und Datei herunterladen. Verfügbare Formate hängen von der Quelle ab. Für mehrere Downloads füge pro Zeile einen Link ein.

YouTube-Downloads sind im öffentlichen Webdienst deaktiviert. Windows, Linux, macOS, Android und selbst gehostete Installationen verwenden ihre eigene Verbindung; Einschränkungen der Quellen gelten weiterhin.

## Medienwerkzeuge

- **[Remux](https://zenithw.space/de/remux)** — Wechsle zwischen MKV und MP4, ohne kompatible Spuren neu zu kodieren.
- **[Audiospuren trennen](https://zenithw.space/de/audio-separator)** — Trenne den Gesang eines Songs von der Instrumentalspur.
- **[Konvertieren](https://zenithw.space/de/convert)** — Extrahiere die Tonspur eines Videos oder ändere das Format von Audio- und Videodateien.

[★ Gib ZenithW einen Stern auf GitHub](https://github.com/boranseasonnew/zenithw)

<details>
<summary>ZenithW 18.2 · Re:Zero-Designs für ZenithW</summary>

<p align="center">
  <a href="https://zenithw.space/de/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/de.gif" width="800" alt="ZenithW 18.2 · Re:Zero-Designs für ZenithW"></a>
</p>

</details>

## Projekt

- [Weboberfläche](frontend/) und [API](backend/)
- [Windows / Linux / macOS-App](desktop/) · [Android-Quellcode](https://github.com/boranseasonnew/zenithw-android)

## Dokumentation

- [Nutzung und Grenzen — auf Englisch](docs/USAGE.md)
- [Selbst hosten und entwickeln — auf Englisch](docs/SELF_HOSTING.md)
- [Medienverarbeitung auf dem Gerät — auf Englisch](docs/LOCAL_MEDIA.md)
- [Dienststatus](https://zenithw.space/status) · [Updates](https://zenithw.space/updates)
- [Zenith Type](docs/TYPING.md)

## Zusätzliche lokale Werkzeuge im Browser

- **[Bild bearbeiten](https://zenithw.space/de/image-convert)** — Ändere Bildgröße und Format, entferne einfarbige Hintergründe und speichere das Ergebnis als transparentes PNG.
- **[Lebenslauf gestalten](https://zenithw.space/de/cv)** — Wähle aus 15 Vorlagen und speichere deinen Lebenslauf als PDF im A4-Format. Lokale Entwürfe enthalten keine Fotos.

[Versionshinweise zu Web](https://zenithw.space/de/updates)

## Verantwortungsvolle Nutzung

Laden Sie nur Inhalte herunter, die Ihnen gehören oder die Sie verwenden dürfen. Beachten Sie Plattformbedingungen und Urheberrechte. ZenithW ist nicht mit den unterstützten Plattformen verbunden.

Der Web-Downloadverlauf bleibt im Browser; vorbereitete Dateien auf dem Server laufen ab. ZenithW ist kein dauerhafter Cloudspeicher.

## Mitmachen

Fehlerberichte, Übersetzungen und Pull Requests sind willkommen. Lesen Sie den [Beitragsleitfaden](CONTRIBUTING.md) oder öffnen Sie ein [Issue](https://github.com/boranseasonnew/zenithw/issues).

## 💜 ZenithW unterstützen

Hilf dabei, ZenithW kostenlos und unabhängig zu halten.

[SPONSOR.md (English)](SPONSOR.md) · [GitHub Sponsors](https://github.com/sponsors/boranseasonnew)

## Danke

Entwickelt mit yt-dlp, FFmpeg, Mediabunny und weiteren Open-Source-Projekten. Danke an deren Entwickler und alle, die zu ZenithW beitragen.

## Lizenz

[AGPL-3.0-only](LICENSE). Drittanbieterkomponenten behalten ihre eigenen Lizenzen; siehe [Drittanbieterhinweise](THIRD_PARTY_NOTICES.md).
