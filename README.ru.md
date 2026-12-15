<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="Логотип ZenithW">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW — открытый инструмент для загрузки видео и аудио, извлечения звука, конвертации и смены контейнера без перекодирования. Без рекламы, подписки и обязательной регистрации для медиаинструментов.
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web-v18.1.svg" width="116" height="24" alt="ZenithW Web v18.1"></a>
  <a href="https://zenithw.space/ru/downloads#windows"><img src="assets/windows-v5.1.0.svg" width="142" height="24" alt="ZenithW Windows v5.1.0"></a>
  <a href="https://zenithw.space/ru/downloads#linux"><img src="assets/linux-v5.1.0.svg" width="120" height="24" alt="ZenithW Linux v5.1.0"></a>
  <a href="https://zenithw.space/ru/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.2-eac994" height="24" alt="Android v3.1.2"></a>
</p>

<p align="center">
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?color=eac994" alt="GitHub Stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/tour/readme-18.1/ru.gif" width="900" alt="ZenithW · Web, Windows, Linux, Android"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/ru/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/ru/downloads#windows">WinGet</a> · <a href="https://zenithw.space/ru/downloads#linux">Cloudsmith</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Почему ZenithW? История проекта (на английском)</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md)

Вставьте поддерживаемую ссылку, выберите формат и скачайте файл. Доступные форматы зависят от источника.

[Если ZenithW вам полезен, поставьте звезду на GitHub. Так о проекте узнает больше людей.](https://github.com/boranseasonnew/zenithw)

## Возможности

- Скачивание медиа из поддерживаемых источников по простой ссылке.
- Извлечение и обработка аудио из медиафайлов.
- Преобразование форматов и remux совместимых потоков MKV/MP4 без перекодирования.
- Локальное преобразование и изменение размера изображений в браузере.
- Разделение вокала и инструментала с помощью Audio Separator.

[Zenith Type](https://zenithw.space/typing) предлагает тренировку печати на турецком/английском, профили, проверенные рейтинги, рейтинговые дуэли и приватные комнаты. Для онлайн-функций нужна учётная запись; для локальной тренировки — нет. Рейтинги WPM и Elo рейтинговых дуэлей сбрасываются каждые 30 дней. Приватный Elo хранится отдельно и не сбрасывается. Правила, настройки комнат и статус развёртывания описаны в [документации Type](docs/TYPING.md).

## Быстрый старт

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

Откройте `http://localhost:8080` в браузере:

## Что нового в веб-версии 18.1

На компьютере меню сверху, на телефоне — снизу. История и настройки доступны сразу. Поддержка и обновления на телефоне находятся в меню «Ещё». В меню инструментов можно отделить вокал с помощью ИИ и конвертировать изображения, видео и аудио. На широких экранах Remux показывает файл и настройки вывода рядом.

[Новый облик ZenithW · 18.1](https://zenithw.space/ru/updates)

## Что нового в веб-версии 18.0

В ZenithW Web 18.0 можно добавить файлы в очередь, задать размер видео и проверить параметры медиа до обработки.

В разделе пакетной обработки Convert выберите WebM, MP4 или WAV. Файлы обрабатываются по очереди на устройстве. Если видео превышает заданный размер, ZenithW повторяет попытку один раз с меньшим битрейтом. Каждый результат можно скачать отдельно.

- **[Android 3.1.2](https://zenithw.space/ru/downloads#android)** Тип, формат и качество собраны вместе. Предпросмотр используется повторно. При ошибке сохранения локальный файл остаётся на устройстве. У Remux и конвертации отдельные панели. Меняйте размер изображений и сохраняйте в PNG, JPEG или WebP.
- **[Windows 5.1.0](https://zenithw.space/ru/downloads#windows)** Предпросмотр и выбор качества теперь в одном окне. Обновлены загрузки и история. Добавлены десять тем, включая иллюстрированные Pumpkin, Christmas, Witcher, Cat и Dog. Встроены Remux, Convert и Image Separator с размерами до нужных вам значений, например 3000 × 3000. Доступны MSI для x64 и ARM64.
- **[Linux 5.1.0](https://zenithw.space/ru/downloads#linux)** Вышла первая версия для Linux x86_64. Для Ubuntu и Debian выберите DEB, для Fedora — RPM. Подробности на странице загрузок.

[Пакетная конвертация и сжатие видео · 18.0](https://zenithw.space/ru/updates)

Для Windows и Linux доступна версия 5.1.0 настольного приложения. Веб-приложение и Android используют отдельную нумерацию версий.

## Проект

- [Веб-интерфейс](frontend/) и [API](backend/)
- [Приложение Windows / Linux](desktop/) · [Исходный код Android](https://github.com/boranseasonnew/zenithw-android)

## Документация

- [Использование и ограничения — английский](docs/USAGE.md)
- [Самостоятельное размещение и разработка — английский](docs/SELF_HOSTING.md)
- [Обработка медиа на устройстве — английский](docs/LOCAL_MEDIA.md)
- [Состояние сервиса](https://zenithw.space/status) · [Обновления](https://zenithw.space/ru/updates)

Загрузка с YouTube отключена в публичном веб-сервисе. Windows, Linux, Android и самостоятельно размещённые установки используют собственное соединение; ограничения источников по-прежнему действуют.

## Ответственное использование

Загружайте только свой контент или материалы, которые вам разрешено использовать. Соблюдайте условия платформ и авторские права. ZenithW не связан с поддерживаемыми платформами.

История веб-загрузок хранится в браузере; подготовленные файлы на сервере удаляются по истечении срока хранения. ZenithW не является постоянным облачным хранилищем.

## Участие

Приветствуются сообщения об ошибках, переводы и pull request. Прочитайте [руководство для участников](CONTRIBUTING.md) или создайте [issue](https://github.com/boranseasonnew/zenithw/issues).

## Благодарности

Проект использует yt-dlp, FFmpeg, Mediabunny и другие открытые компоненты. Спасибо их разработчикам и всем участникам ZenithW.

## Лицензия

[AGPL-3.0-only](LICENSE). Сторонние компоненты сохраняют собственные лицензии; см. [уведомления](THIRD_PARTY_NOTICES.md).
