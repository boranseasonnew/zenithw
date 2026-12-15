<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="ZenithW loqosu">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW video və audio yükləmək, media fayllarından səsi çıxarmaq, formatı və konteyneri dəyişmək üçün açıq mənbəli vasitədir. Reklam yoxdur, abunəlik və hesab tələb olunmur.
</p>

<p align="center">
  <a href="https://zenithw.space/az/"><img src="assets/web-v18.1.svg" width="116" height="24" alt="ZenithW Web v18.1"></a>
  <a href="https://zenithw.space/az/downloads#windows"><img src="assets/windows-v5.1.0.svg" width="142" height="24" alt="ZenithW Windows v5.1.0"></a>
  <a href="https://zenithw.space/az/downloads#linux"><img src="assets/linux-v5.1.0.svg" width="120" height="24" alt="ZenithW Linux v5.1.0"></a>
  <a href="https://zenithw.space/az/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.2-eac994" height="24" alt="Android v3.1.2"></a>
</p>

<p align="center">
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?color=eac994" alt="GitHub ulduzları"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Buraxılışlar&amp;color=eac994" alt="Buraxılışlar"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/az/"><img src="assets/tour/readme-18.1/az.gif" width="900" alt="ZenithW · Web, Windows, Linux, Android"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/az/">ZenithW Web</a> · <a href="https://zenithw.space/az/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/az/downloads#windows">WinGet</a> · <a href="https://zenithw.space/az/downloads#linux">Cloudsmith</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Niyə ZenithW? Hekayəmizi oxu</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md)

Dəstəklənən keçidi yapışdır, formatı seç və faylı yüklə. Mövcud formatlar mənbədən asılıdır.

[ZenithW işinə yarayırsa, GitHub-da layihəyə ulduz verə bilərsən. Bu, daha çox insanın layihəni kəşf etməsinə kömək edir.](https://github.com/boranseasonnew/zenithw)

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

## Veb versiyası 18.1-də nə yenidir?

Menyu kompüterdə yuxarıda, telefonda aşağıdadır. Tarixçə və ayarlar bir toxunuş uzaqdadır. Telefonda dəstək və yeniliklər üçün Digər menyusunu açın. Alətlər menyusunda süni intellektlə vokalı ayıra, şəkil, video və səs fayllarını çevirə bilərsiniz. Geniş ekranda Remux faylı və çıxış ayarlarını yanaşı göstərir.

[ZenithW-nin yeni görünüşü · 18.1](https://zenithw.space/az/updates)

## Veb versiyası 18.0-də nə yenidir?

ZenithW Web 18.0 ilə faylları növbəyə əlavə edə, videolar üçün hədəf ölçü seçə və emaldan əvvəl media məlumatlarına baxa bilərsən.

Convert bölməsində toplu emal üçün WebM, MP4 və ya WAV seç. Fayllar cihazında növbə ilə emal edilir. Video hədəf ölçünü keçərsə, ZenithW daha aşağı bit sürəti ilə bir dəfə də cəhd edir. Hər nəticəni ayrıca yüklə.

- **[Android 3.1.2](https://zenithw.space/az/downloads#android)** Yükləmə panelində media növü, format və keyfiyyət bir yerdədir. Yükləmələrdə əvvəlki önizləmələrdən istifadə olunur. Saxlama alınmasa, yerli fayl qorunur. Remux və Convert üçün ayrı panellər var. Telefonunda şəkillərin ölçüsünü dəyişib onları PNG, JPEG və ya WebP formatında saxla.
- **[Windows 5.1.0](https://zenithw.space/az/downloads#windows)** Eyni pəncərədə mediaya əvvəlcədən bax və keyfiyyəti seç. Yükləmələr və Tarixçə bölmələrinin görünüşü yeniləndi. On mövzu var — Mist, Aurora, Ocean, Sakura, Sunset və illüstrasiyalı Pumpkin, Christmas, Witcher, Cat və Dog. Remux, Convert və Image Separator tətbiqə daxildir. 3000 × 3000 kimi fərdi ölçülər seçmək mümkündür. MSI quraşdırıcıları x64 və ARM64 arxitekturalarını dəstəkləyir.
- **[Linux 5.1.0](https://zenithw.space/az/downloads#linux)** Linux üçün ilk buraxılışımız hazırdır. x86_64 sistemlərində Ubuntu və Debian üçün DEB, Fedora üçün RPM seç. Dəstəklənən distributivlər və hər platforma üçün quraşdırıcılar yükləmələr səhifəsində göstərilir.

[Toplu çevirmə və video sıxma · 18.0](https://zenithw.space/az/updates)

Windows və Linux üçün masaüstü versiyası eynidir — 5.1.0. Veb və Android tətbiqlərinin versiya nömrələri ayrıdır.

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
