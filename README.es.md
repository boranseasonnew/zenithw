<p align="center">
  <img src="assets/zenithw-christmas-blink.png" width="64" height="64" alt="Logotipo de ZenithW">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW es una aplicación de código abierto para descargar vídeo y audio.<br>
  Cambia de contenedor sin recodificar o separa la voz de la música. Sin anuncios, suscripciones ni registro obligatorio.
</p>

<p align="center">
  <a href="https://zenithw.space/es/"><img src="assets/web.svg" width="116" height="24" alt="ZenithW Web"></a>
  <a href="https://zenithw.space/es/downloads#windows"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Windows&amp;labelColor=29252f&amp;color=87cefa" height="24" alt="ZenithW Windows"></a>
  <a href="https://zenithw.space/es/downloads#linux"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Linux&amp;labelColor=29252f&amp;color=facc65" height="24" alt="ZenithW Linux"></a>
  <a href="https://zenithw.space/es/downloads#macos"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=macOS%20Preview&amp;labelColor=29252f&amp;color=c4b5fd" height="24" alt="ZenithW macOS Preview"></a>
  <a href="https://zenithw.space/es/downloads#android"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw-android?label=Android&amp;labelColor=29252f&amp;color=85dfab" height="24" alt="ZenithW Android"></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Versiones&amp;color=eac994" alt="Versiones"></a>
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?label=Stars&amp;logo=github&amp;color=eac994" alt="Dale una estrella a ZenithW en GitHub"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/es/">ZenithW Web</a> · <a href="https://zenithw.space/es/downloads">Windows / Linux / macOS / Android</a> · <a href="https://zenithw.space/es/downloads#windows">WinGet</a> · <a href="https://zenithw.space/es/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ ¿Por qué ZenithW? Conoce nuestra historia</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

**[Web 18.4 · Páginas más ligeras y Desktop 5.1.3](https://zenithw.space/es/updates)**

El navegador ya no revisa todos los enlaces cada vez que avanza una descarga. El idioma se aplica una sola vez al iniciar. Al guardar un MP4 completo sin cambios visuales, Studio copia el vídeo directamente. Ajustar el volumen solo procesa el audio. Cortar, recortar el encuadre o cambiar la velocidad requiere volver a codificar el vídeo.

## Inicio rápido

- **[Web](https://zenithw.space/es/)** — Abre la web, pega un enlace y elige un formato. No requiere instalación.
- **[Windows](https://zenithw.space/es/downloads#windows)** — Descarga o instala mediante WinGet, abre la aplicación y pega un enlace.
- **[Linux](https://zenithw.space/es/downloads#linux)** — Instala el paquete de tu distribución y abre la aplicación.
- **[macOS 12+ · Preview](https://zenithw.space/es/downloads#macos)** — Intel (x64) / Apple Silicon (arm64). Homebrew · `brew install ffmpeg aria2 deno`. Firma ad hoc sin certificación de Apple. Gatekeeper puede bloquear el inicio.
- **[Android](https://zenithw.space/es/downloads#android)** — Instala el APK o usa Obtainium o el repositorio F-Droid.

### Docker

Clona el repositorio y entra en la carpeta del proyecto.

```bash
git clone https://github.com/boranseasonnew/zenithw.git
cd zenithw
cp .env.example .env
```

Tras copiar `.env.example` a `.env`, asigna a `SECRET_KEY` un valor aleatorio seguro.

```bash
docker compose up -d --build
```

Abre `http://localhost:8080` en el navegador.

[Guía de autoalojamiento](docs/SELF_HOSTING.md)


## Descargar vídeo y audio

[ZenithW Web](https://zenithw.space/es/) — Pega un enlace compatible, elige el formato y descarga el archivo. Los formatos disponibles dependen de la fuente. Para descargar varios archivos, añade un enlace por línea.

Las descargas de YouTube están desactivadas en el servicio web público. Las aplicaciones de escritorio y Android y las instalaciones en servidores propios utilizan sus propias conexiones. Se siguen aplicando las restricciones de la fuente.

## Herramientas multimedia

- **[Remux](https://zenithw.space/es/remux)** — Pasa de MKV a MP4 o viceversa sin recodificar las pistas compatibles.
- **[Separador de audio](https://zenithw.space/es/audio-separator)** — Separa la voz del acompañamiento instrumental de una canción.
- **[Convertir](https://zenithw.space/es/convert)** — Extrae el audio de un vídeo o cambia el formato de archivos de audio y vídeo.

[★ Dale una estrella a ZenithW en GitHub](https://github.com/boranseasonnew/zenithw)

<details>
<summary>ZenithW 18.2 · Los temas de Re:Zero llegan a ZenithW</summary>

<p align="center">
  <a href="https://zenithw.space/es/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/es.gif" width="800" alt="ZenithW 18.2 · Los temas de Re:Zero llegan a ZenithW"></a>
</p>

</details>

## Proyecto

- [Interfaz web](frontend/) y [API](backend/)
- [Aplicación para Windows, Linux y macOS](desktop/) · [Código fuente de Android](https://github.com/boranseasonnew/zenithw-android)

## Documentación

- [Uso y limitaciones](docs/USAGE.md)
- [Alojamiento en tu propio servidor y desarrollo](docs/SELF_HOSTING.md)
- [Procesamiento multimedia en el dispositivo](docs/LOCAL_MEDIA.md)
- [Estado del servicio](https://zenithw.space/status) · [Novedades](https://zenithw.space/es/updates)
- [Zenith Type](docs/TYPING.md)

## Herramientas adicionales que funcionan en tu navegador

- **[Editar una imagen](https://zenithw.space/es/image-convert)** — Cambia el tamaño o el formato de una imagen, elimina un fondo de color uniforme y guarda un PNG transparente.
- **[Preparar el CV](https://zenithw.space/es/cv)** — Elige entre 15 plantillas y exporta tu CV como PDF en tamaño A4. Los borradores locales no incluyen fotos.

[Notas de la versión web](https://zenithw.space/es/updates)

## Uso responsable

Descarga únicamente contenido que te pertenezca o que tengas permiso para utilizar. Respeta las condiciones de cada plataforma y los derechos de autor. ZenithW no está afiliado a las plataformas compatibles.

El historial de descargas de la web se guarda en tu navegador. Los archivos preparados caducan en el servidor. ZenithW no ofrece almacenamiento permanente en la nube.

## Cómo contribuir

Agradecemos los informes de errores, las traducciones y las solicitudes de incorporación de cambios. Consulta la [guía de contribución](CONTRIBUTING.md) o [abre una incidencia](https://github.com/boranseasonnew/zenithw/issues).

## 💜 Apoya ZenithW

Ayuda a mantener ZenithW gratuito e independiente.

[SPONSOR.md (English)](SPONSOR.md) · [GitHub Sponsors](https://github.com/sponsors/boranseasonnew)

## Agradecimientos

ZenithW utiliza yt-dlp, FFmpeg, Mediabunny y otros proyectos de código abierto. Gracias a quienes los mantienen y a todas las personas que contribuyen a ZenithW.

## Licencia

[AGPL-3.0-only](LICENSE). Los componentes de terceros conservan sus propias licencias. Consulta los [avisos de terceros](THIRD_PARTY_NOTICES.md).
