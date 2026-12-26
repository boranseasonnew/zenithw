<p align="center">
  <img src="assets/zenithw-christmas-blink.png" width="64" height="64" alt="ZenithW loqosu">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW video və audio yükləmək üçün açıq mənbəli tətbiqdir.<br>
  Videoların konteynerini yenidən kodlamadan dəyiş və vokalı musiqidən ayır. Reklam yoxdur, abunəlik və qeydiyyat tələb olunmur.
</p>

<p align="center">
  <a href="https://zenithw.space/az/"><img src="assets/web.svg" width="116" height="24" alt="ZenithW Web"></a>
  <a href="https://zenithw.space/az/downloads#windows"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Windows&amp;labelColor=29252f&amp;color=87cefa" height="24" alt="ZenithW Windows"></a>
  <a href="https://zenithw.space/az/downloads#linux"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Linux&amp;labelColor=29252f&amp;color=facc65" height="24" alt="ZenithW Linux"></a>
  <a href="https://zenithw.space/az/downloads#macos"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=macOS%20Preview&amp;labelColor=29252f&amp;color=c4b5fd" height="24" alt="ZenithW macOS Preview"></a>
  <a href="https://zenithw.space/az/downloads#android"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw-android?label=Android&amp;labelColor=29252f&amp;color=85dfab" height="24" alt="ZenithW Android"></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Buraxılışlar&amp;color=eac994" alt="Buraxılışlar"></a>
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?label=Stars&amp;logo=github&amp;color=eac994" alt="GitHub-da ZenithW-yə ulduz ver"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/az/">ZenithW Web</a> · <a href="https://zenithw.space/az/downloads">Windows / Linux / macOS / Android</a> · <a href="https://zenithw.space/az/downloads#windows">WinGet</a> · <a href="https://zenithw.space/az/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Niyə ZenithW? Hekayəmizi oxu</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

**[Web 18.4 · Daha yüngül səhifələr və Desktop 5.1.3](https://zenithw.space/az/updates)**

Endirmə irəlilədikcə brauzer artıq bütün keçidləri yenidən yoxlamır. Dil açılışda bir dəfə tətbiq olunur. MP4 faylını görüntünü dəyişmədən bütöv saxlayanda Studio video axınını birbaşa köçürür. Səs səviyyəsini dəyişəndə yalnız səs işlənir. Kəsim, kadr və sürət dəyişiklikləri videonu yenidən kodlayır.

## Sürətli başlanğıc

- **[Web](https://zenithw.space)** — Brauzerdə aç, keçidi yapışdır və formatı seç. Quraşdırma tələb olunmur.
- **[Windows](https://zenithw.space/az/downloads#windows)** — Endir və ya WinGet ilə quraşdır, tətbiqi aç və keçidi yapışdır.
- **[Linux](https://zenithw.space/az/downloads#linux)** — Distributivinə uyğun paketi quraşdır və tətbiqi aç.
- **[macOS 12+ · Preview](https://zenithw.space/az/downloads#macos)** — Intel (x64) / Apple Silicon (arm64). Homebrew · `brew install ffmpeg aria2 deno`. Müvəqqəti imzalıdır (ad hoc). Apple notarial təsdiqi yoxdur. Gatekeeper açılışa mane ola bilər.
- **[Android](https://zenithw.space/az/downloads#android)** — APK quraşdır və ya Obtainium yaxud F-Droid deposundan istifadə et.

### Docker

Reponu klonla və layihə qovluğuna keç.

```bash
git clone https://github.com/boranseasonnew/zenithw.git
cd zenithw
cp .env.example .env
```

`.env.example` faylını `.env` adı ilə kopyaladıqdan sonra `SECRET_KEY` üçün güclü, təsadüfi dəyər təyin et.

```bash
docker compose up -d --build
```

Brauzerində `http://localhost:8080` ünvanını aç.

[Self-hosting guide](docs/SELF_HOSTING.md)


## Video və audio yüklə

[ZenithW Web](https://zenithw.space/az/) — Dəstəklənən keçidi yapışdır, formatı seç və faylı yüklə. Mövcud formatlar mənbədən asılıdır. Toplu yükləmə üçün hər sətrə bir keçid əlavə et.

İctimai veb xidmətində YouTube-dan yükləmə deaktiv edilib. Masaüstü və Android tətbiqləri, eləcə də öz serverində quraşdırdığın versiya öz bağlantılarından istifadə edir. Mənbənin məhdudiyyətləri qüvvədə qalır.

## Media alətləri

- **[Remux](https://zenithw.space/az/remux)** — Uyğun axınları yenidən kodlamadan MKV və MP4 arasında keçid et.
- **[Səs ayırıcı](https://zenithw.space/az/audio-separator)** — Mahnının vokalını və instrumental hissəsini ayır.
- **[Çevir](https://zenithw.space/az/convert)** — Videodan səsi çıxar və ya audio və video fayllarının formatını dəyiş.

[★ GitHub-da ZenithW-yə ulduz ver](https://github.com/boranseasonnew/zenithw)

<details>
<summary>ZenithW 18.2 · ZenithW-də Re:Zero mövzuları</summary>

<p align="center">
  <a href="https://zenithw.space/az/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/az.gif" width="800" alt="ZenithW 18.2 · ZenithW-də Re:Zero mövzuları"></a>
</p>

</details>

## Layihə

- [Veb interfeysi](frontend/) və [API](backend/)
- [Windows / Linux / macOS tətbiqi](desktop/) · [Android mənbə kodu](https://github.com/boranseasonnew/zenithw-android)

## Sənədlər

- [İstifadə və məhdudiyyətlər](docs/USAGE.md)
- [Öz serverində quraşdırma və proqramlaşdırma](docs/SELF_HOSTING.md)
- [Cihazda media emalı](docs/LOCAL_MEDIA.md)
- [Xidmətin vəziyyəti](https://zenithw.space/status) · [Yeniliklər](https://zenithw.space/az/updates)
- [Zenith Type](docs/TYPING.md)

## Brauzerdə işləyən əlavə alətlər

- **[Şəkli redaktə et](https://zenithw.space/az/image-convert)** — Şəklin ölçüsünü və formatını dəyiş, tək rəngli fonu sil və şəffaf PNG kimi saxla.
- **[CV-ni hazırla](https://zenithw.space/az/cv)** — 15 şablondan birini seç və CV-ni A4 ölçülü PDF kimi saxla. Şəkillər yerli qaralamalara daxil edilmir.

[Veb versiyası üzrə buraxılış qeydləri](https://zenithw.space/az/updates)

## Məsuliyyətli istifadə

Yalnız sənə məxsus olan və ya istifadəsinə icazən olan məzmunu yüklə. Platformaların şərtlərinə və müəllif hüquqlarına hörmət et. ZenithW-nin dəstəklənən platformalarla rəsmi əlaqəsi yoxdur.

Vebdə yükləmə tarixçəsi brauzerində qalır. Hazırlanmış fayllar müəyyən müddətdən sonra serverdən silinir. ZenithW daimi bulud yaddaşı deyil.

## Töhfə vermək

Xəta hesabatlarını, tərcümələri və kod dəyişiklikləri üçün sorğuları məmnuniyyətlə qəbul edirik. [Töhfə təlimatını](CONTRIBUTING.md) oxu və ya [yeni məsələ aç](https://github.com/boranseasonnew/zenithw/issues).

## 💜 ZenithW-yə dəstək

ZenithW-nin pulsuz və müstəqil qalmasına kömək et.

[SPONSOR.md (English)](SPONSOR.md) · [GitHub Sponsors](https://github.com/sponsors/boranseasonnew)

## Təşəkkürlər

ZenithW yt-dlp, FFmpeg, Mediabunny və digər açıq mənbəli layihələrdən istifadə edir. Bu layihələri dəstəkləyənlərə və ZenithW-yə töhfə verən hər kəsə təşəkkür edirik.

## Lisenziya

[AGPL-3.0-only](LICENSE). Üçüncü tərəf komponentləri öz lisenziyalarını saxlayır. [Üçüncü tərəflərə dair bildirişlərə](THIRD_PARTY_NOTICES.md) bax.
