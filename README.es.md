<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="Logotipo de ZenithW">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW es una herramienta de código abierto para descargar vídeo y audio, extraer sonido, convertir archivos y cambiar de contenedor sin recodificar. Sin anuncios, suscripciones ni registro obligatorio.
</p>

<p align="center">
  <a href="https://zenithw.space/es/"><img src="assets/web-v18.2.svg" width="116" height="24" alt="ZenithW Web v18.2"></a>
  <a href="https://zenithw.space/es/downloads#windows"><img src="assets/windows-v5.1.1.svg" width="142" height="24" alt="ZenithW Windows v5.1.1"></a>
  <a href="https://zenithw.space/es/downloads#linux"><img src="assets/linux-v5.1.1.svg" width="120" height="24" alt="ZenithW Linux v5.1.1"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/es/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.3-eac994" height="24" alt="Android v3.1.3"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Versiones&amp;color=eac994" alt="Versiones"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/es/updates#releaseArticle"><img src="assets/tour/readme-18.2/es.gif" width="800" alt="ZenithW 18.2 · Los temas de Re:Zero llegan a ZenithW"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/es/">ZenithW Web</a> · <a href="https://zenithw.space/es/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/es/downloads#windows">WinGet</a> · <a href="https://zenithw.space/es/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ ¿Por qué ZenithW? Conoce nuestra historia</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

Pega un enlace compatible, elige el formato y descarga el archivo. Los formatos disponibles dependen de la fuente.

[Si ZenithW te resulta útil, puedes darle una estrella en GitHub. Así ayudas a que más personas descubran el proyecto.](https://github.com/boranseasonnew/zenithw)

## Novedades de la versión web 18.2

Subaru, Rem y Echidna te acompañan en las descargas. Al escribir un enlace en el inicio, tu personaje pixelado sigue al cursor.

En Ajustes → Apariencia → Temas especiales, elige una portada. Para volver, selecciona un color normal.

- **Descargas y ajustes** — El panel incluye animaciones pixeladas. Corregimos la selección de descargas por lotes. En el móvil puedes explorar categorías y copiar el enlace de cada pestaña.
- **Idiomas y aplicaciones** — Con el indonesio ya son 13 idiomas. Actualizamos las guías de TikTok e Instagram. En Descargas encontrarás Obtainium y el repositorio ZenithW para Android, además de la versión 5.1.1 para Windows y Linux.

[▶ Ver el vídeo · 0:19](https://zenithw.space/es/updates#releaseArticle) · [Ver temas](https://zenithw.space/settings#appearance) · [Los temas de Re:Zero llegan a ZenithW · 18.2](https://zenithw.space/es/updates)

## Funciones

- Descarga contenido multimedia de fuentes compatibles con solo pegar un enlace.
- Extrae y procesa el audio de tus archivos.
- Convierte formatos multimedia y cambia de contenedor los flujos MKV/MP4 compatibles sin volver a codificarlos.
- Convierte imágenes y cambia su tamaño directamente en el navegador.
- Separa las voces del acompañamiento instrumental con Audio Separator.

## Inicio rápido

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

## Proyecto

- [Interfaz web](frontend/) y [API](backend/)
- [Aplicación para Windows y Linux](desktop/) · [Código fuente de Android](https://github.com/boranseasonnew/zenithw-android)

## Documentación

- [Uso y limitaciones](docs/USAGE.md)
- [Alojamiento en tu propio servidor y desarrollo](docs/SELF_HOSTING.md)
- [Procesamiento multimedia en el dispositivo](docs/LOCAL_MEDIA.md)
- [Estado del servicio](https://zenithw.space/status) · [Novedades](https://zenithw.space/es/updates)

Las descargas de YouTube están desactivadas en el servicio web público. Las aplicaciones de escritorio y Android y las instalaciones en servidores propios utilizan sus propias conexiones. Se siguen aplicando las restricciones de la fuente.

## Uso responsable

Descarga únicamente contenido que te pertenezca o que tengas permiso para utilizar. Respeta las condiciones de cada plataforma y los derechos de autor. ZenithW no está afiliado a las plataformas compatibles.

El historial de descargas de la web se guarda en tu navegador. Los archivos preparados caducan en el servidor. ZenithW no ofrece almacenamiento permanente en la nube.

## Cómo contribuir

Agradecemos los informes de errores, las traducciones y las solicitudes de incorporación de cambios. Consulta la [guía de contribución](CONTRIBUTING.md) o [abre una incidencia](https://github.com/boranseasonnew/zenithw/issues).

## Agradecimientos

ZenithW utiliza yt-dlp, FFmpeg, Mediabunny y otros proyectos de código abierto. Gracias a quienes los mantienen y a todas las personas que contribuyen a ZenithW.

## Licencia

[AGPL-3.0-only](LICENSE). Los componentes de terceros conservan sus propias licencias. Consulta los [avisos de terceros](THIRD_PARTY_NOTICES.md).
