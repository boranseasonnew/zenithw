<p align="center">
  <img src="assets/zenithw-christmas-blink.png" width="64" height="64" alt="Логотип ZenithW">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW — приложение с открытым исходным кодом для скачивания видео и аудио.<br>
  Меняйте контейнер без перекодирования или отделяйте вокал от музыки. Без рекламы, подписки и обязательной регистрации.
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web.svg" width="116" height="24" alt="ZenithW Web"></a>
  <a href="https://zenithw.space/ru/downloads#windows"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Windows&amp;labelColor=29252f&amp;color=87cefa" height="24" alt="ZenithW Windows"></a>
  <a href="https://zenithw.space/ru/downloads#linux"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Linux&amp;labelColor=29252f&amp;color=facc65" height="24" alt="ZenithW Linux"></a>
  <a href="https://zenithw.space/ru/downloads#macos"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=macOS%20Preview&amp;labelColor=29252f&amp;color=c4b5fd" height="24" alt="ZenithW macOS Preview"></a>
  <a href="https://zenithw.space/ru/downloads#android"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw-android?label=Android&amp;labelColor=29252f&amp;color=85dfab" height="24" alt="ZenithW Android"></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?label=Stars&amp;logo=github&amp;color=eac994" alt="Поставьте звезду ZenithW на GitHub"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/ru/downloads">Windows / Linux / macOS / Android</a> · <a href="https://zenithw.space/ru/downloads#windows">WinGet</a> · <a href="https://zenithw.space/ru/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Почему ZenithW? История проекта (на английском)</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

**[Web 18.4 · Более лёгкие страницы и Desktop 5.1.3](https://zenithw.space/ru/updates)**

Браузер больше не проверяет все ссылки при каждом изменении хода загрузки. Язык применяется один раз при запуске. При сохранении всего MP4 без изменений изображения Studio напрямую копирует видеопоток. Регулировка громкости затрагивает только звук. Обрезка, кадрирование и смена скорости требуют повторного кодирования видео.

## Быстрый старт

- **[Web](https://zenithw.space)** — Откройте сайт, вставьте ссылку и выберите формат. Установка не нужна.
- **[Windows](https://zenithw.space/ru/downloads#windows)** — Скачайте или установите через WinGet, откройте приложение и вставьте ссылку.
- **[Linux](https://zenithw.space/ru/downloads#linux)** — Установите пакет для своего дистрибутива и откройте приложение.
- **[macOS 12+ · Preview](https://zenithw.space/ru/downloads#macos)** — Intel (x64) / Apple Silicon (arm64). Homebrew · `brew install ffmpeg aria2 deno`. Подпись ad hoc без нотариального заверения Apple. Gatekeeper может заблокировать запуск.
- **[Android](https://zenithw.space/ru/downloads#android)** — Установите APK или используйте Obtainium либо репозиторий F-Droid.

### Docker

Клонируйте репозиторий и перейдите в каталог проекта:

```bash
git clone https://github.com/boranseasonnew/zenithw.git
cd zenithw
cp .env.example .env
```

Скопируйте `.env.example` в `.env` и задайте для `SECRET_KEY` надёжное случайное значение.

```bash
docker compose up -d --build
```

Откройте `http://localhost:8080` в браузере.

[Self-hosting guide](docs/SELF_HOSTING.md)


## Скачивание видео и аудио

[ZenithW Web](https://zenithw.space/ru/) — Вставьте поддерживаемую ссылку, выберите формат и скачайте файл. Доступные форматы зависят от источника. Для пакетной загрузки вставляйте по одной ссылке в строку.

Загрузка с YouTube отключена в публичном веб-сервисе. Windows, Linux, macOS, Android и самостоятельно размещённые установки используют собственное соединение; ограничения источников по-прежнему действуют.

## Инструменты для работы с медиа

- **[Remux](https://zenithw.space/ru/remux)** — Меняйте контейнер с MKV на MP4 и обратно без перекодирования совместимых дорожек.
- **[Разделение аудио](https://zenithw.space/ru/audio-separator)** — Разделите песню на вокальную и инструментальную дорожки.
- **[Конвертация](https://zenithw.space/ru/convert)** — Извлеките звук из видео или измените формат аудио- и видеофайлов.

[★ Поставьте звезду ZenithW на GitHub](https://github.com/boranseasonnew/zenithw)

<details>
<summary>ZenithW 18.2 · Темы Re:Zero в ZenithW</summary>

<p align="center">
  <a href="https://zenithw.space/ru/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/ru.gif" width="800" alt="ZenithW 18.2 · Темы Re:Zero в ZenithW"></a>
</p>

</details>

## Проект

- [Веб-интерфейс](frontend/) и [API](backend/)
- [Приложение Windows / Linux / macOS](desktop/) · [Исходный код Android](https://github.com/boranseasonnew/zenithw-android)

## Документация

- [Использование и ограничения — английский](docs/USAGE.md)
- [Самостоятельное размещение и разработка — английский](docs/SELF_HOSTING.md)
- [Обработка медиа на устройстве — английский](docs/LOCAL_MEDIA.md)
- [Состояние сервиса](https://zenithw.space/status) · [Обновления](https://zenithw.space/ru/updates)
- [Zenith Type](docs/TYPING.md)

## Дополнительные локальные инструменты в браузере

- **[Изменить изображение](https://zenithw.space/ru/image-convert)** — Измените размер или формат изображения, удалите однотонный фон и сохраните PNG с прозрачностью.
- **[Составить резюме](https://zenithw.space/ru/cv)** — Выберите один из 15 шаблонов и сохраните резюме в PDF формата A4. В локальных черновиках фотографии не сохраняются.

[Примечания к веб-версии](https://zenithw.space/ru/updates)

## Ответственное использование

Загружайте только свой контент или материалы, которые вам разрешено использовать. Соблюдайте условия платформ и авторские права. ZenithW не связан с поддерживаемыми платформами.

История веб-загрузок хранится в браузере; подготовленные файлы на сервере удаляются по истечении срока хранения. ZenithW не является постоянным облачным хранилищем.

## Участие

Приветствуются сообщения об ошибках, переводы и pull request. Прочитайте [руководство для участников](CONTRIBUTING.md) или создайте [issue](https://github.com/boranseasonnew/zenithw/issues).

## 💜 Поддержать ZenithW

Помогите ZenithW оставаться бесплатным и независимым.

[SPONSOR.md (English)](SPONSOR.md) · [GitHub Sponsors](https://github.com/sponsors/boranseasonnew)

## Благодарности

Проект использует yt-dlp, FFmpeg, Mediabunny и другие открытые компоненты. Спасибо их разработчикам и всем участникам ZenithW.

## Лицензия

[AGPL-3.0-only](LICENSE). Сторонние компоненты сохраняют собственные лицензии; см. [уведомления](THIRD_PARTY_NOTICES.md).
