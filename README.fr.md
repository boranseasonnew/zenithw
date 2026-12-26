<p align="center">
  <img src="assets/zenithw-christmas-blink.png" width="64" height="64" alt="ZenithW logo">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW est un outil open source de téléchargement vidéo et audio.<br>
  Changez de conteneur sans réencodage ou isolez la voix d’un morceau. Sans publicité, abonnement ni inscription obligatoire.
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web.svg" width="116" height="24" alt="ZenithW Web"></a>
  <a href="https://zenithw.space/fr/downloads#windows"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Windows&amp;labelColor=29252f&amp;color=87cefa" height="24" alt="ZenithW Windows"></a>
  <a href="https://zenithw.space/fr/downloads#linux"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Linux&amp;labelColor=29252f&amp;color=facc65" height="24" alt="ZenithW Linux"></a>
  <a href="https://zenithw.space/fr/downloads#macos"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=macOS%20Preview&amp;labelColor=29252f&amp;color=c4b5fd" height="24" alt="ZenithW macOS Preview"></a>
  <a href="https://zenithw.space/fr/downloads#android"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw-android?label=Android&amp;labelColor=29252f&amp;color=85dfab" height="24" alt="ZenithW Android"></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?label=Stars&amp;logo=github&amp;color=eac994" alt="Donnez une étoile à ZenithW sur GitHub"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/fr/downloads">Windows / Linux / macOS / Android</a> · <a href="https://zenithw.space/fr/downloads#windows">WinGet</a> · <a href="https://zenithw.space/fr/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Pourquoi ZenithW ? Découvrir son histoire (anglais)</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

**[Web 18.4 · Des pages plus légères et Desktop 5.1.3](https://zenithw.space/fr/updates)**

Le navigateur ne parcourt plus tous les liens à chaque progression du téléchargement. La langue est appliquée une seule fois au démarrage. Si vous enregistrez tout le MP4 sans modifier l’image, Studio copie directement le flux vidéo. Un réglage du volume ne traite que le son. Le découpage, le recadrage et les changements de vitesse nécessitent un réencodage vidéo.

## Démarrage rapide

- **[Web](https://zenithw.space)** — Ouvrez le site, collez un lien et choisissez un format. Aucune installation.
- **[Windows](https://zenithw.space/fr/downloads#windows)** — Téléchargez ou installez via WinGet, ouvrez l’application et collez un lien.
- **[Linux](https://zenithw.space/fr/downloads#linux)** — Installez le paquet adapté à votre distribution et ouvrez l’application.
- **[macOS 12+ · Preview](https://zenithw.space/fr/downloads#macos)** — Intel (x64) / Apple Silicon (arm64). Homebrew · `brew install ffmpeg aria2 deno`. Signature ad hoc, sans notarisation Apple. Gatekeeper peut bloquer le lancement.
- **[Android](https://zenithw.space/fr/downloads#android)** — Installez l’APK ou utilisez Obtainium ou le dépôt F-Droid.

### Docker

Clonez le dépôt et ouvrez le dossier du projet :

```bash
git clone https://github.com/boranseasonnew/zenithw.git
cd zenithw
cp .env.example .env
```

Copiez `.env.example` vers `.env`, puis définissez `SECRET_KEY` avec une valeur aléatoire robuste.

```bash
docker compose up -d --build
```

Ouvrez `http://localhost:8080` dans votre navigateur .

[Self-hosting guide](docs/SELF_HOSTING.md)


## Télécharger des vidéos et des fichiers audio

[ZenithW Web](https://zenithw.space/fr/) — Collez un lien pris en charge, choisissez un format et téléchargez le fichier. Les formats disponibles dépendent de la source. Pour un téléchargement par lot, ajoutez un lien par ligne.

Le téléchargement depuis YouTube est désactivé sur le service web public. Les applications Windows, Linux, macOS, Android et les installations auto-hébergées utilisent leur propre connexion ; les restrictions des sources restent applicables.

## Outils multimédias

- **[Remux](https://zenithw.space/fr/remux)** — Passez du MKV au MP4 ou inversement sans réencoder les pistes compatibles.
- **[Séparation audio](https://zenithw.space/fr/audio-separator)** — Séparez la voix de l’accompagnement instrumental.
- **[Conversion](https://zenithw.space/fr/convert)** — Extrayez la piste audio d’une vidéo ou changez le format de vos fichiers audio et vidéo.

[★ Donnez une étoile à ZenithW sur GitHub](https://github.com/boranseasonnew/zenithw)

<details>
<summary>ZenithW 18.2 · Les thèmes Re:Zero arrivent sur ZenithW</summary>

<p align="center">
  <a href="https://zenithw.space/fr/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/fr.gif" width="800" alt="ZenithW 18.2 · Les thèmes Re:Zero arrivent sur ZenithW"></a>
</p>

</details>

## Projet

- [Interface web](frontend/) et [API](backend/)
- [Application Windows / Linux / macOS](desktop/) · [Code source Android](https://github.com/boranseasonnew/zenithw-android)

## Documentation

- [Utilisation et limites — en anglais](docs/USAGE.md)
- [Auto-hébergement et développement — en anglais](docs/SELF_HOSTING.md)
- [Traitement multimédia sur l’appareil — en anglais](docs/LOCAL_MEDIA.md)
- [État du service](https://zenithw.space/status) · [Mises à jour](https://zenithw.space/updates)
- [Zenith Type](docs/TYPING.md)

## Outils supplémentaires en local dans le navigateur

- **[Modifier une image](https://zenithw.space/fr/image-convert)** — Redimensionnez ou convertissez une image, supprimez un fond uni et enregistrez un PNG transparent.
- **[Préparer votre CV](https://zenithw.space/fr/cv)** — Choisissez parmi 15 modèles et exportez votre CV en PDF au format A4. Les brouillons locaux ne contiennent pas de photos.

[Notes de version de ZenithW Web](https://zenithw.space/fr/updates)

## Utilisation responsable

Téléchargez uniquement les contenus qui vous appartiennent ou que vous êtes autorisé à utiliser. Respectez les conditions des plateformes et les droits d’auteur. ZenithW n’est pas affilié aux plateformes prises en charge.

L’historique web reste dans votre navigateur ; les fichiers préparés expirent sur le serveur. ZenithW n’est pas un service de stockage cloud permanent.

## Contribuer

Les signalements de bugs, traductions et pull requests sont les bienvenus. Consultez le [guide de contribution](CONTRIBUTING.md) ou ouvrez une [issue](https://github.com/boranseasonnew/zenithw/issues).

## 💜 Soutenir ZenithW

Aidez ZenithW à rester gratuit et indépendant.

[SPONSOR.md (English)](SPONSOR.md) · [GitHub Sponsors](https://github.com/sponsors/boranseasonnew)

## Merci

Créé avec yt-dlp, FFmpeg, Mediabunny et d’autres projets open source. Merci à leurs équipes et à toutes les personnes qui contribuent à ZenithW.

## Licence

[AGPL-3.0-only](LICENSE). Les composants tiers conservent leurs propres licences ; consultez les [mentions tierces](THIRD_PARTY_NOTICES.md).
