<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="ZenithW logo">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW ist ein quelloffenes Medienwerkzeug zum Herunterladen von Videos und Audio sowie zum Extrahieren, Konvertieren und Remuxen. Ohne Werbung, Abonnement oder verpflichtendes Konto.
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web-v18.3.svg" width="116" height="24" alt="ZenithW Web v18.3"></a>
  <a href="https://zenithw.space/de/downloads#windows"><img src="assets/windows-v5.1.1.svg" width="142" height="24" alt="ZenithW Windows v5.1.1"></a>
  <a href="https://zenithw.space/de/downloads#linux"><img src="assets/linux-v5.1.1.svg" width="120" height="24" alt="ZenithW Linux v5.1.1"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/de/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.3-eac994" height="24" alt="Android v3.1.3"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/de/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/de.gif" width="800" alt="ZenithW 18.2 · Re:Zero-Designs für ZenithW"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/de/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/de/downloads#windows">WinGet</a> · <a href="https://zenithw.space/de/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Warum ZenithW? Die Geschichte lesen (Englisch)</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

Unterstützten Link einfügen, Format wählen und Datei herunterladen. Verfügbare Formate hängen von der Quelle ab.

[Wenn dir ZenithW hilft, kannst du dem Projekt auf GitHub einen Stern geben. So entdecken es mehr Menschen.](https://github.com/boranseasonnew/zenithw)

## Neu in Web 18.3

Öffne „Lebenslauf erstellen“ unter „Werkzeuge“. Beim Wechsel zwischen 15 Vorlagen bleiben Texte und Reihenfolge erhalten.

- **[Lebenslauf gestalten](https://zenithw.space/de/cv)** — Gib E-Mail, Telefon und Links getrennt ein. Wechsle am Handy zwischen Bearbeitung und Vorschau und speichere ein A4-PDF über den Druckdialog.
- **[Bild bearbeiten](https://zenithw.space/de/image-convert)** — Entferne einen einfarbigen Hintergrund, passe die Farbtoleranz an und vergleiche das Ergebnis mit dem Original. Sobald die transparente PNG-Datei fertig ist, erscheint unten der Download.
- **Mehrfachdownloads und Menüs** — Beim Einfügen einer Zeile bleibt der markierte Link erhalten. Nach dem Start wird aus „Herunterladen“ die Option „Abbrechen“. Die diagonalen Pfeile in Menüs und Links entfallen.

Bei lokal gespeicherten Entwürfen erscheint dein Name bei der Rückkehr maskiert. Bestätige, um die Felder auszufüllen. Fotos werden im Entwurf nicht gespeichert.

[Lebenslauf und Bildbearbeitung · 18.3](https://zenithw.space/de/updates)

## Funktionen

- Medien aus unterstützten Quellen über einen einfachen Link-Workflow herunterladen.
- Audio aus Medien extrahieren und bearbeiten.
- Medienformate konvertieren und kompatible MKV/MP4-Streams ohne erneute Codierung remuxen.
- Bilder direkt im Browser lokal konvertieren und skalieren.
- Mit dem Audio Separator Gesang und Instrumente trennen.

[Zenith Type](https://zenithw.space/typing) bietet Tipptraining und Duelle. Ranglistenspiele unterstützen bis zu 50.000 Elo, beidseitig bestätigte Rückspiele und einen Spielverlauf mit direkten Vergleichswerten. Für das Online-Spiel ist ein Konto erforderlich. Regeln und Veröffentlichungsstatus stehen in der [Dokumentation](docs/TYPING.md). Die WPM-Rangliste und Elo der Ranglistenduelle werden alle 30 Tage zurückgesetzt; ein Countdown zeigt die verbleibende Saisonzeit. Gastgeber können private Räume vor dem Spiel konfigurieren. Die nur für den Besitzer verfügbare Tastenhilfe lässt sich während des Spiels umschalten. Private Räume haben einen separaten, dauerhaften Elo-Wert im Profil, ohne Einfluss auf die Rangliste.

## Schnellstart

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

## Projekt

- [Weboberfläche](frontend/) und [API](backend/)
- [Windows / Linux-App](desktop/) · [Android-Quellcode](https://github.com/boranseasonnew/zenithw-android)

## Dokumentation

- [Nutzung und Grenzen — auf Englisch](docs/USAGE.md)
- [Selbst hosten und entwickeln — auf Englisch](docs/SELF_HOSTING.md)
- [Medienverarbeitung auf dem Gerät — auf Englisch](docs/LOCAL_MEDIA.md)
- [Dienststatus](https://zenithw.space/status) · [Updates](https://zenithw.space/updates)

YouTube-Downloads sind im öffentlichen Webdienst deaktiviert. Windows, Linux, Android und selbst gehostete Installationen verwenden ihre eigene Verbindung; Einschränkungen der Quellen gelten weiterhin.

## Verantwortungsvolle Nutzung

Laden Sie nur Inhalte herunter, die Ihnen gehören oder die Sie verwenden dürfen. Beachten Sie Plattformbedingungen und Urheberrechte. ZenithW ist nicht mit den unterstützten Plattformen verbunden.

Der Web-Downloadverlauf bleibt im Browser; vorbereitete Dateien auf dem Server laufen ab. ZenithW ist kein dauerhafter Cloudspeicher.

## Mitmachen

Fehlerberichte, Übersetzungen und Pull Requests sind willkommen. Lesen Sie den [Beitragsleitfaden](CONTRIBUTING.md) oder öffnen Sie ein [Issue](https://github.com/boranseasonnew/zenithw/issues).

## Danke

Entwickelt mit yt-dlp, FFmpeg, Mediabunny und weiteren Open-Source-Projekten. Danke an deren Entwickler und alle, die zu ZenithW beitragen.

## Lizenz

[AGPL-3.0-only](LICENSE). Drittanbieterkomponenten behalten ihre eigenen Lizenzen; siehe [Drittanbieterhinweise](THIRD_PARTY_NOTICES.md).
