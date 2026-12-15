<p align="center">
  <img src="frontend/zenithw.png" width="96" height="96" alt="ZenithW logo">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  Medyayı kaydet. Sade tut.<br>
  <a href="https://zenithw.space">Web uygulaması</a> · <a href="https://zenithw.space/downloads#windows">Windows</a> · <a href="https://github.com/boranseasonnew/zenithw/releases/tag/v5.1.0">Linux</a> · <a href="https://github.com/boranseasonnew/zenithw-android/releases/latest">Android</a>
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web-v17.3.svg" width="116" height="24" alt="ZenithW Web v17.3"></a>
  <a href="https://zenithw.space/downloads#windows"><img src="assets/windows-v5.1.0.svg" width="142" height="24" alt="ZenithW Windows v5.1.0"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases/tag/v5.1.0"><img src="assets/linux-v5.1.0.svg" width="120" height="24" alt="ZenithW Linux v5.1.0"></a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ ZenithW neden var? Hikâyemizi oku</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md)

[Zenith Type](https://zenithw.space/typing), yazma pratiği ve düellolar sunar. Dereceli oyunda 50.000 Elo sınırı, karşılıklı onayla tekrar maç ve ikili galibiyet kayıtlarını içeren maç geçmişi bulunur. Çevrimiçi oyun için hesap gerekir. Kurallar ve yayın durumu için [Zenith Type belgesine](docs/TYPING.md) bak. WPM sıralaması ve dereceli düello Elo’su 30 günde bir yenilenir; sezonun kalan süresi canlı sayaçta gösterilir. Özel oda sahibi maç öncesinde ayarları değiştirebilir; sana özel doğru tuş yardımı oyun sırasında açılıp kapatılabilir. Özel odalarda yalnızca profilde görünen, sezonla sıfırlanmayan ayrı bir Elo vardır; sıralamayı etkilemez.

ZenithW; video ve ses indirme, ses ayıklama, dönüştürme ve remux için açık kaynaklı bir medya aracıdır. Reklam, abonelik veya zorunlu hesap yok.

Desteklenen bağlantıyı yapıştır, formatı seç ve dosyayı indir. Kullanılabilir formatlar kaynağa bağlıdır.

## ZenithW neden var?

Zorunlu hesap, abonelik veya reklam olmadan medya indirmek ve işlemek için açık kaynaklı bir medya çalışma alanı.

## Özellikler

- Desteklenen kaynaklardan basit bağlantı akışıyla medya indir.
- Medyalardan ses ayıkla ve sesi işle.
- Medya biçimlerini dönüştür; uyumlu MKV/MP4 akışlarını yeniden kodlamadan remux et.
- Görselleri tarayıcında yerel olarak dönüştür ve boyutlandır.
- Ses Ayırıcı ile vokalleri ve enstrümantalleri ayır.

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

## Web 17.3 ile neler değişti?
- **Vimeo desteği yeniden etkin:** bağlantılar normal web indirme akışı ve yt-dlp üzerinden işleniyor. Kimlik doğrulaması veya başka erişim kısıtları olan videolar indirilemeyebilir; kesintisiz çalışma garantisi yoktur.
- **Dil değiştirme sorunu giderildi:** web uygulaması artık eski çeviri dosyalarını aramıyor.
- **Sunucu güvenliği güncellendi:** Amazon EC2 sunucusu güncellendi ve güvenlik güncellemeleri uygulandı.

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
