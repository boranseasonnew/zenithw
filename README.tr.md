<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="ZenithW logo">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW, video ve ses indirme, ses ayıklama, dönüştürme ve remux için açık kaynaklı bir medya aracıdır. Reklam, abonelik veya zorunlu hesap yok.
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web-v18.1.svg" width="116" height="24" alt="ZenithW Web v18.1"></a>
  <a href="https://zenithw.space/downloads#windows"><img src="assets/windows-v5.1.0.svg" width="142" height="24" alt="ZenithW Windows v5.1.0"></a>
  <a href="https://zenithw.space/downloads#linux"><img src="assets/linux-v5.1.0.svg" width="120" height="24" alt="ZenithW Linux v5.1.0"></a>
  <a href="https://zenithw.space/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.2-eac994" height="24" alt="Android v3.1.2"></a>
</p>

<p align="center">
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?color=eac994" alt="GitHub Stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/tour/readme-18.1/tr.gif" width="900" alt="ZenithW · Web, Windows, Linux, Android"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/downloads#windows">WinGet</a> · <a href="https://zenithw.space/downloads#linux">Cloudsmith</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ ZenithW neden var? Hikâyemizi oku</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md)

Desteklenen bağlantıyı yapıştır, formatı seç ve dosyayı indir. Kullanılabilir formatlar kaynağa bağlıdır.

[ZenithW işine yarıyorsa GitHub’da bir yıldız vermeyi düşünebilirsin. Böylece daha fazla kişi projeyi keşfedebilir.](https://github.com/boranseasonnew/zenithw)

## Özellikler

- Desteklenen kaynaklardan basit bağlantı akışıyla medya indir.
- Medyalardan ses ayıkla ve sesi işle.
- Medya biçimlerini dönüştür; uyumlu MKV/MP4 akışlarını yeniden kodlamadan remux et.
- Görselleri tarayıcında yerel olarak dönüştür ve boyutlandır.
- Ses Ayırıcı ile vokalleri ve enstrümantalleri ayır.

[Zenith Type](https://zenithw.space/typing), yazma pratiği ve düellolar sunar. Dereceli oyunda 50.000 Elo sınırı, karşılıklı onayla tekrar maç ve ikili galibiyet kayıtlarını içeren maç geçmişi bulunur. Çevrimiçi oyun için hesap gerekir. Kurallar ve yayın durumu için [Zenith Type belgesine](docs/TYPING.md) bak. WPM sıralaması ve dereceli düello Elo’su 30 günde bir yenilenir; sezonun kalan süresi canlı sayaçta gösterilir. Özel oda sahibi maç öncesinde ayarları değiştirebilir; sana özel doğru tuş yardımı oyun sırasında açılıp kapatılabilir. Özel odalarda yalnızca profilde görünen, sezonla sıfırlanmayan ayrı bir Elo vardır; sıralamayı etkilemez.

## Hızlı başlangıç

Depoyu klonla ve proje klasörüne gir:

```bash
git clone https://github.com/boranseasonnew/zenithw.git
cd zenithw
cp .env.example .env
```

`.env.example` dosyasını `.env` olarak kopyala ve `SECRET_KEY` değerini güçlü, rastgele bir değerle değiştir.

```bash
docker compose up -d --build
```

Tarayıcında `http://localhost:8080` adresini aç:

## Web 18.1 ile neler değişti?

Bilgisayarda menü üstte, telefonda altta. Geçmiş ve ayarlar tek dokunuş uzağınızda. Telefonda destek ve güncellemeleri Diğer menüsünde bulabilirsiniz. Araçlar menüsünden yapay zekâyla vokal ayırabilir, görsel, video ve ses dosyalarını dönüştürebilirsiniz. Remux’ta dosya ve çıktı ayarları geniş ekranlarda yan yana.

[ZenithW’nin yeni görünümü · 18.1](https://zenithw.space/updates)

## Web 18.0 ile neler değişti?

ZenithW Web 18.0 ile dosyalarını sıraya alabilir, videolar için bir hedef boyut belirleyebilir ve işlemden önce medya bilgilerini görebilirsin.

Dönüştür ekranındaki toplu işlem bölümünde WebM, MP4 veya WAV seç. Dosyalar sırayla cihazında işlenir. Video hedefi aşılırsa daha düşük bit hızıyla bir kez daha denenir. Başarılı çıktıları ayrı ayrı indirebilirsin.

- **[Android 3.1.2](https://zenithw.space/downloads#android)** Dosya türü, biçim ve kalite indirme ekranında bir arada. Hazır önizlemeler yeniden kullanılıyor. Kaydetme başarısız olursa yerel dosya korunuyor. Remux ve Dönüştür ayrı panellere taşındı. Görselleri telefonda boyutlandırıp PNG, JPEG veya WebP olarak kaydedebilirsin.
- **[Windows 5.1.0](https://zenithw.space/downloads#windows)** İndirme penceresinde önizleme ve kaliteyi birlikte görüyorsun. İndirmeler ve geçmiş yenilendi. Mist, Aurora, Ocean, Sakura ve Sunset ile birlikte çizimli Pumpkin, Christmas, Witcher, Cat ve Dog temaları geldi. Remux, Dönüştür ve Image Separator ile 3000 × 3000 kapak hazırlama gibi işler artık uygulamada. x64 ve ARM64 için MSI paketleri hazır.
- **[Linux 5.1.0](https://zenithw.space/downloads#linux)** İlk Linux sürümünü yayınladık. x86_64 için Ubuntu ve Debian’da DEB, Fedora’da RPM paketini seç. İndirmeler sayfasında dağıtım bilgilerini ve her platformun kurulum dosyalarını bulabilirsin.

[Toplu dönüşüm ve video sıkıştırma · 18.0](https://zenithw.space/updates)

Windows ve Linux aynı masaüstü sürümünü kullanıyor (5.1.0). Web ve Android sürümleri ayrı numaralandırılıyor.

## Proje

- [Web arayüzü](frontend/) ve [API](backend/)
- [Windows / Linux uygulaması](desktop/) · [Android kaynak kodu](https://github.com/boranseasonnew/zenithw-android)

## Belgeler

- [Kullanım ve sınırlar — İngilizce](docs/USAGE.md)
- [Kendi sunucunda çalıştırma ve geliştirme — İngilizce](docs/SELF_HOSTING.md)
- [Cihaz üzerinde medya işleme — İngilizce](docs/LOCAL_MEDIA.md)
- [Servis durumu](https://zenithw.space/status) · [Güncellemeler](https://zenithw.space/updates)

Genel web servisinde YouTube indirmeleri kapalıdır. Windows, Linux, Android ve kendi sunucundaki kurulumlar kendi bağlantılarını kullanır; kaynak kısıtlamaları yine geçerlidir.

## Sorumlu kullanım

Yalnızca sana ait veya kullanma iznin olan içerikleri indir. Platform koşullarına ve telif haklarına uy. ZenithW, desteklenen platformlarla bağlantılı değildir.

Web indirme geçmişi tarayıcında tutulur; sunucudaki hazırlanmış dosyalar süreleri dolunca silinir. ZenithW kalıcı bulut depolama hizmeti değildir.

## Katkı

Hata bildirimleri, çeviriler ve kod katkıları bekliyoruz. [Katkı rehberine](CONTRIBUTING.md) bakabilir veya bir [issue açabilirsin](https://github.com/boranseasonnew/zenithw/issues).

## Teşekkürler

yt-dlp, FFmpeg, Mediabunny ve diğer açık kaynak projelerle geliştirildi. Bu araçların geliştiricilerine ve ZenithW’ye katkı veren herkese teşekkürler.

## Lisans

[AGPL-3.0-only](LICENSE). Üçüncü taraf bileşenler kendi lisanslarını korur; ayrıntılar [lisans bildirimlerinde](THIRD_PARTY_NOTICES.md).
