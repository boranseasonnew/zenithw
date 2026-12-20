<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="ZenithW loqosu">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW video və audio yükləmək, media fayllarından səsi çıxarmaq, formatı və konteyneri dəyişmək üçün açıq mənbəli vasitədir. Reklam yoxdur, abunəlik və hesab tələb olunmur.
</p>

<p align="center">
  <a href="https://zenithw.space/az/"><img src="assets/web-v18.3.svg" width="116" height="24" alt="ZenithW Web v18.3"></a>
  <a href="https://zenithw.space/az/downloads#windows"><img src="assets/windows-v5.1.1.svg" width="142" height="24" alt="ZenithW Windows v5.1.1"></a>
  <a href="https://zenithw.space/az/downloads#linux"><img src="assets/linux-v5.1.1.svg" width="120" height="24" alt="ZenithW Linux v5.1.1"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/az/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.3-eac994" height="24" alt="Android v3.1.3"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Buraxılışlar&amp;color=eac994" alt="Buraxılışlar"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/az/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/az.gif" width="800" alt="ZenithW 18.2 · ZenithW-də Re:Zero mövzuları"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/az/">ZenithW Web</a> · <a href="https://zenithw.space/az/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/az/downloads#windows">WinGet</a> · <a href="https://zenithw.space/az/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Niyə ZenithW? Hekayəmizi oxu</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

Dəstəklənən keçidi yapışdır, formatı seç və faylı yüklə. Mövcud formatlar mənbədən asılıdır.

[ZenithW işinə yarayırsa, GitHub-da layihəyə ulduz verə bilərsən. Bu, daha çox insanın layihəni kəşf etməsinə kömək edir.](https://github.com/boranseasonnew/zenithw)

## Veb versiyası 18.3-də nə yenidir?

Alətlər menyusunda CV hazırla seçimini aç. 15 şablon arasında keçid edərkən mətn və bölmələrin sırası qorunur.

- **[CV-ni hazırla](https://zenithw.space/az/cv)** — E-poçt, telefon və keçidləri ayrı xanalara yaz. Telefonda redaktə ilə önizləmə arasında keçid et. Brauzerin çap pəncərəsindən A4 ölçülü PDF saxla.
- **[Şəkli redaktə et](https://zenithw.space/az/image-convert)** — Birrəngli fonu sil, rəng həssaslığını tənzimlə və nəticəni orijinalla müqayisə et. Şəffaf PNG hazır olanda endirmə düyməsi aşağı paneldə görünür.
- **Toplu endirmə və menyular** — Yeni sətir əlavə edəndə seçilmiş keçid qorunur. Endirmə başlayanda düymə Ləğv et olaraq dəyişir. Menyu və keçidlərdən diaqonal oxları götürdük.

Qaralamanı cihazda saxlasan, qayıdanda adın qismən gizlədilir. Təsdiqdən sonra xanalar doldurulur. Foto qaralamada saxlanmır.

[CV hazırlama və şəkil redaktəsi · 18.3](https://zenithw.space/az/updates)

## İmkanlar

- Dəstəklənən mənbələrdən keçid vasitəsilə media faylları yüklə.
- Media fayllarından səsi çıxar və emal et.
- Media formatlarını çevir və uyğun MKV/MP4 axınlarını yenidən kodlaşdırmadan başqa konteynerə köçür.
- Şəkillərin formatını və ölçüsünü birbaşa brauzerində dəyiş.
- Audio Separator ilə vokalı instrumental musiqidən ayır.

## Sürətli başlanğıc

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

## Layihə

- [Veb interfeysi](frontend/) və [API](backend/)
- [Windows / Linux tətbiqi](desktop/) · [Android mənbə kodu](https://github.com/boranseasonnew/zenithw-android)

## Sənədlər

- [İstifadə və məhdudiyyətlər](docs/USAGE.md)
- [Öz serverində quraşdırma və proqramlaşdırma](docs/SELF_HOSTING.md)
- [Cihazda media emalı](docs/LOCAL_MEDIA.md)
- [Xidmətin vəziyyəti](https://zenithw.space/status) · [Yeniliklər](https://zenithw.space/az/updates)

İctimai veb xidmətində YouTube-dan yükləmə deaktiv edilib. Masaüstü və Android tətbiqləri, eləcə də öz serverində quraşdırdığın versiya öz bağlantılarından istifadə edir. Mənbənin məhdudiyyətləri qüvvədə qalır.

## Məsuliyyətli istifadə

Yalnız sənə məxsus olan və ya istifadəsinə icazən olan məzmunu yüklə. Platformaların şərtlərinə və müəllif hüquqlarına hörmət et. ZenithW-nin dəstəklənən platformalarla rəsmi əlaqəsi yoxdur.

Vebdə yükləmə tarixçəsi brauzerində qalır. Hazırlanmış fayllar müəyyən müddətdən sonra serverdən silinir. ZenithW daimi bulud yaddaşı deyil.

## Töhfə vermək

Xəta hesabatlarını, tərcümələri və kod dəyişiklikləri üçün sorğuları məmnuniyyətlə qəbul edirik. [Töhfə təlimatını](CONTRIBUTING.md) oxu və ya [yeni məsələ aç](https://github.com/boranseasonnew/zenithw/issues).

## Təşəkkürlər

ZenithW yt-dlp, FFmpeg, Mediabunny və digər açıq mənbəli layihələrdən istifadə edir. Bu layihələri dəstəkləyənlərə və ZenithW-yə töhfə verən hər kəsə təşəkkür edirik.

## Lisenziya

[AGPL-3.0-only](LICENSE). Üçüncü tərəf komponentləri öz lisenziyalarını saxlayır. [Üçüncü tərəflərə dair bildirişlərə](THIRD_PARTY_NOTICES.md) bax.
