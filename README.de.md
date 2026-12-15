<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="ZenithW logo">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW ist ein quelloffenes Medienwerkzeug zum Herunterladen von Videos und Audio sowie zum Extrahieren, Konvertieren und Remuxen. Ohne Werbung, Abonnement oder verpflichtendes Konto.
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web-v17.4.svg" width="116" height="24" alt="ZenithW Web v17.4"></a>
  <a href="https://zenithw.space/de/downloads#windows"><img src="assets/windows-v5.1.0.svg" width="142" height="24" alt="ZenithW Windows v5.1.0"></a>
  <a href="https://zenithw.space/de/downloads#linux"><img src="assets/linux-v5.1.0.svg" width="120" height="24" alt="ZenithW Linux v5.1.0"></a>
  <a href="https://zenithw.space/de/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.2-eac994" height="24" alt="Android v3.1.2"></a>
</p>

<p align="center">
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?color=eac994" alt="GitHub Stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/tour.gif" width="900" alt="ZenithW · Web, Windows, Linux, Android"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/de/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/de/downloads#windows">WinGet</a> · <a href="https://zenithw.space/de/downloads#linux">Cloudsmith</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Warum ZenithW? Die Geschichte lesen (Englisch)</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md)

Unterstützten Link einfügen, Format wählen und Datei herunterladen. Verfügbare Formate hängen von der Quelle ab.

[Wenn dir ZenithW hilft, kannst du dem Projekt auf GitHub einen Stern geben. So entdecken es mehr Menschen.](https://github.com/boranseasonnew/zenithw)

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

Öffne `http://localhost:8080` im Browser:

## Neu in Web 17.4

ZenithW läuft jetzt auch unter Linux. Im Web übernehmen wir den warmen Schwarzton und die cremefarbenen Überschriften der Update-Seite.

Amber ist jetzt Standard. Die Einstellungen springen nicht mehr zu Video. Wir haben die Infoseiten, Urheberrechtshinweise und den Verlauf vereinfacht und erneute Downloads korrigiert. Die Dateiauswahl steht bei Konvertierung, Remux und Bildern im Mittelpunkt. Der Player trennt Gesang und Musik farblich. Spanisch, Aserbaidschanisch, Hindi und brasilianisches Portugiesisch erweitern die Auswahl auf zwölf Sprachen.

- **[Android 3.1.2](https://zenithw.space/de/downloads#android)** Medientyp, Format und Qualität stehen zusammen. Vorhandene Vorschauen werden wiederverwendet. Bei Speicherfehlern bleibt die lokale Datei erhalten. Remux und Konvertierung haben eigene Ansichten. Bilder lassen sich skalieren und als PNG, JPEG oder WebP speichern.
- **[Windows 5.1.0](https://zenithw.space/de/downloads#windows)** Vorschau und Qualität teilen sich einen Dialog. Downloads und Verlauf wurden überarbeitet. Zehn Designs umfassen Mist, Aurora, Ocean, Sakura, Sunset, Pumpkin, Christmas, Witcher, Cat und Dog. Remux, Convert und Image Separator unterstützen auch eigene Bildgrößen wie 3000 × 3000. MSI für x64 und ARM64 ist verfügbar.
- **[Linux 5.1.0](https://zenithw.space/de/downloads#linux)** Die erste Linux-Version ist da. Für x86_64 gibt es DEB für Ubuntu und Debian sowie RPM für Fedora. Die Downloadseite enthält Details zu den Distributionen.

[Amber und Linux-Unterstützung · 17.4](https://zenithw.space/de/updates)

Für Windows und Linux gilt die Desktop-Version 5.1.0. Web und Android haben eigene Versionsnummern.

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
