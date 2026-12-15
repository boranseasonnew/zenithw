<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="Logotipo de ZenithW">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW es una herramienta de código abierto para descargar vídeo y audio, extraer sonido, convertir archivos y cambiar de contenedor sin recodificar. Sin anuncios, suscripciones ni registro obligatorio.
</p>

<p align="center">
  <a href="https://zenithw.space/es/"><img src="assets/web-v18.1.svg" width="116" height="24" alt="ZenithW Web v18.1"></a>
  <a href="https://zenithw.space/es/downloads#windows"><img src="assets/windows-v5.1.0.svg" width="142" height="24" alt="ZenithW Windows v5.1.0"></a>
  <a href="https://zenithw.space/es/downloads#linux"><img src="assets/linux-v5.1.0.svg" width="120" height="24" alt="ZenithW Linux v5.1.0"></a>
  <a href="https://zenithw.space/es/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.2-eac994" height="24" alt="Android v3.1.2"></a>
</p>

<p align="center">
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?color=eac994" alt="Estrellas en GitHub"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Versiones&amp;color=eac994" alt="Versiones"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/es/"><img src="assets/tour/readme-18.1/es.gif" width="900" alt="ZenithW · Web, Windows, Linux, Android"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/es/">ZenithW Web</a> · <a href="https://zenithw.space/es/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/es/downloads#windows">WinGet</a> · <a href="https://zenithw.space/es/downloads#linux">Cloudsmith</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ ¿Por qué ZenithW? Conoce nuestra historia</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md)

Pega un enlace compatible, elige el formato y descarga el archivo. Los formatos disponibles dependen de la fuente.

[Si ZenithW te resulta útil, puedes darle una estrella en GitHub. Así ayudas a que más personas descubran el proyecto.](https://github.com/boranseasonnew/zenithw)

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

## Novedades de la versión web 18.1

En el ordenador está arriba y en el móvil, abajo. El historial y los ajustes están a un toque. En el móvil, abre Más para ver el soporte y las novedades. En Herramientas puedes separar voces con IA y convertir imágenes, vídeo y audio. En pantallas grandes, Remux muestra el archivo y los ajustes de salida en paralelo.

[Una nueva imagen para ZenithW · 18.1](https://zenithw.space/es/updates)

## Novedades de la versión web 18.0

ZenithW Web 18.0 permite poner archivos en cola, fijar un tamaño objetivo para los vídeos y consultar sus datos antes de procesarlos.

Elige WebM, MP4 o WAV en la sección de lotes de Convert. Los archivos se procesan uno a uno en tu dispositivo. Si un vídeo supera el objetivo, ZenithW vuelve a intentarlo una vez con una tasa de bits menor. Descarga cada resultado por separado.

- **[Android 3.1.2](https://zenithw.space/es/downloads#android)** El panel de descarga agrupa el tipo de contenido, el formato y la calidad. Las descargas reutilizan las vistas previas y conservan el archivo local si falla el guardado. Remux y Convert tienen paneles independientes. Puedes cambiar el tamaño de las imágenes en el móvil y guardarlas como PNG, JPEG o WebP.
- **[Windows 5.1.0](https://zenithw.space/es/downloads#windows)** Previsualiza el contenido y elige la calidad en una misma ventana. Rediseñamos Descargas e Historial. Hay diez temas disponibles, entre ellos Mist, Aurora, Ocean, Sakura y Sunset, además de los temas ilustrados Pumpkin, Christmas, Witcher, Cat y Dog. La aplicación incluye Remux, Convert e Image Separator y admite tamaños personalizados como 3000 × 3000. Los instaladores MSI son compatibles con x64 y ARM64.
- **[Linux 5.1.0](https://zenithw.space/es/downloads#linux)** Ya está disponible nuestra primera versión para Linux. En sistemas x86_64, elige DEB para Ubuntu o Debian y RPM para Fedora. La página de descargas indica las distribuciones compatibles y los instaladores de cada plataforma.

[Conversión por lotes y compresión de vídeo · 18.0](https://zenithw.space/es/updates)

Windows y Linux comparten la versión de escritorio 5.1.0. Las aplicaciones web y Android tienen su propia numeración.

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
