<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="ZenithW logo">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW est un outil multimédia open source pour télécharger des vidéos et des fichiers audio, extraire le son, convertir et remuxer. Sans publicité, abonnement ni compte obligatoire.
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web-v18.3.svg" width="116" height="24" alt="ZenithW Web v18.3"></a>
  <a href="https://zenithw.space/fr/downloads#windows"><img src="assets/windows-v5.1.1.svg" width="142" height="24" alt="ZenithW Windows v5.1.1"></a>
  <a href="https://zenithw.space/fr/downloads#linux"><img src="assets/linux-v5.1.1.svg" width="120" height="24" alt="ZenithW Linux v5.1.1"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/fr/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.3-eac994" height="24" alt="Android v3.1.3"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/fr/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/fr.gif" width="800" alt="ZenithW 18.2 · Les thèmes Re:Zero arrivent sur ZenithW"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/fr/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/fr/downloads#windows">WinGet</a> · <a href="https://zenithw.space/fr/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Pourquoi ZenithW ? Découvrir son histoire (anglais)</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

Collez un lien pris en charge, choisissez un format et téléchargez le fichier. Les formats disponibles dépendent de la source.

[Si ZenithW vous est utile, pensez à lui donner une étoile sur GitHub. Cela aide davantage de personnes à découvrir le projet.](https://github.com/boranseasonnew/zenithw)

## Nouveautés du Web 18.3

Ouvrez « Créer un CV » dans les outils. Passez d’un modèle à l’autre parmi les 15 proposés sans perdre vos textes ni l’ordre des rubriques.

- **[Préparer votre CV](https://zenithw.space/fr/cv)** — Saisissez séparément e-mail, téléphone et liens. Sur mobile, alternez entre édition et aperçu. Enregistrez un PDF A4 via la fenêtre d’impression du navigateur.
- **[Modifier une image](https://zenithw.space/fr/image-convert)** — Supprimez un fond uni, réglez la tolérance de couleur et comparez avec l’original. Le bouton de téléchargement apparaît en bas dès que le PNG transparent est prêt.
- **Téléchargements groupés et menus** — Le lien sélectionné reste intact à l’ajout d’une ligne. Le bouton de téléchargement devient « Annuler » au démarrage. Les flèches diagonales ont disparu des menus et des liens.

Si vous gardez un brouillon sur cet appareil, votre nom apparaît masqué à votre retour. Confirmez pour remplir les champs. La photo est exclue du brouillon.

[Création de CV et retouche d’images · 18.3](https://zenithw.space/fr/updates)

## Fonctionnalités

- Téléchargez des médias depuis les sources prises en charge avec un simple lien.
- Extrayez et traitez l’audio de vos médias.
- Convertissez les formats et remuxez les flux MKV/MP4 compatibles sans réencodage.
- Convertissez et redimensionnez des images localement dans votre navigateur.
- Séparez les voix et les instrumentaux avec le séparateur audio.

[Zenith Type](https://zenithw.space/typing) propose des exercices de frappe et des duels. Le mode classé comprend une limite de 50 000 Elo, des revanches acceptées par les deux joueurs et un historique avec le bilan de leurs rencontres. Un compte est nécessaire pour jouer en ligne. Consultez les règles et le statut de publication dans la [documentation](docs/TYPING.md). Le classement WPM et les points Elo des duels classés sont réinitialisés tous les 30 jours, avec un compte à rebours de saison. L’hôte peut modifier les paramètres d’une salle privée avant le match. L’aide à la frappe réservée au propriétaire peut être activée en jeu. Les salles privées ont un Elo distinct et permanent, visible sur le profil et sans effet sur le classement.

## Démarrage rapide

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

## Projet

- [Interface web](frontend/) et [API](backend/)
- [Application Windows / Linux](desktop/) · [Code source Android](https://github.com/boranseasonnew/zenithw-android)

## Documentation

- [Utilisation et limites — en anglais](docs/USAGE.md)
- [Auto-hébergement et développement — en anglais](docs/SELF_HOSTING.md)
- [Traitement multimédia sur l’appareil — en anglais](docs/LOCAL_MEDIA.md)
- [État du service](https://zenithw.space/status) · [Mises à jour](https://zenithw.space/updates)

Le téléchargement depuis YouTube est désactivé sur le service web public. Les applications Windows, Linux, Android et les installations auto-hébergées utilisent leur propre connexion ; les restrictions des sources restent applicables.

## Utilisation responsable

Téléchargez uniquement les contenus qui vous appartiennent ou que vous êtes autorisé à utiliser. Respectez les conditions des plateformes et les droits d’auteur. ZenithW n’est pas affilié aux plateformes prises en charge.

L’historique web reste dans votre navigateur ; les fichiers préparés expirent sur le serveur. ZenithW n’est pas un service de stockage cloud permanent.

## Contribuer

Les signalements de bugs, traductions et pull requests sont les bienvenus. Consultez le [guide de contribution](CONTRIBUTING.md) ou ouvrez une [issue](https://github.com/boranseasonnew/zenithw/issues).

## Merci

Créé avec yt-dlp, FFmpeg, Mediabunny et d’autres projets open source. Merci à leurs équipes et à toutes les personnes qui contribuent à ZenithW.

## Licence

[AGPL-3.0-only](LICENSE). Les composants tiers conservent leurs propres licences ; consultez les [mentions tierces](THIRD_PARTY_NOTICES.md).
