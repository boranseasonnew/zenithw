<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="Логотип ZenithW">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW — открытый инструмент для загрузки видео и аудио, извлечения звука, конвертации и смены контейнера без перекодирования. Без рекламы, подписки и обязательной регистрации для медиаинструментов.
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web-v18.3.svg" width="116" height="24" alt="ZenithW Web v18.3"></a>
  <a href="https://zenithw.space/ru/downloads#windows"><img src="assets/windows-v5.1.1.svg" width="142" height="24" alt="ZenithW Windows v5.1.1"></a>
  <a href="https://zenithw.space/ru/downloads#linux"><img src="assets/linux-v5.1.1.svg" width="120" height="24" alt="ZenithW Linux v5.1.1"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/ru/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.3-eac994" height="24" alt="Android v3.1.3"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/ru/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/ru.gif" width="800" alt="ZenithW 18.2 · Темы Re:Zero в ZenithW"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/ru/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/ru/downloads#windows">WinGet</a> · <a href="https://zenithw.space/ru/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Почему ZenithW? История проекта (на английском)</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

Вставьте поддерживаемую ссылку, выберите формат и скачайте файл. Доступные форматы зависят от источника.

[Если ZenithW вам полезен, поставьте звезду на GitHub. Так о проекте узнает больше людей.](https://github.com/boranseasonnew/zenithw)

## Что нового в веб-версии 18.3

Откройте «Создать резюме» в меню инструментов. При смене любого из 15 шаблонов текст и порядок разделов сохраняются.

- **[Составить резюме](https://zenithw.space/ru/cv)** — Для почты, телефона и ссылок есть отдельные поля. На телефоне переключайтесь между вводом и просмотром. Сохраните PDF формата A4 через окно печати браузера.
- **[Изменить изображение](https://zenithw.space/ru/image-convert)** — Уберите однотонный фон, настройте допуск цвета и сравните результат с оригиналом. Когда прозрачный PNG будет готов, внизу появится кнопка скачивания.
- **Пакетная загрузка и меню** — При добавлении строки выделенная ссылка сохраняется. После запуска кнопка скачивания меняется на «Отмена». Убрали диагональные стрелки из меню и ссылок.

Если сохранить черновик на устройстве, при следующем входе имя будет частично скрыто. Подтвердите заполнение полей. Фото в черновике не хранится.

[Создание резюме и обработка изображений · 18.3](https://zenithw.space/ru/updates)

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

Откройте `http://localhost:8080` в браузере.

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
