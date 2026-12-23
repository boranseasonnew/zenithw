<p align="center">
  <img src="assets/zenithw-christmas-blink.png" width="64" height="64" alt="ZenithW logo">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW, açık kaynaklı bir video ve ses indiricisidir.<br>
  Videoları yeniden kodlamadan remux yapabilir, şarkılarda vokali müzikten ayırabilirsin. Reklam yok, abonelik veya kayıt gerekmiyor.
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web.svg" width="116" height="24" alt="ZenithW Web"></a>
  <a href="https://zenithw.space/downloads#windows"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Windows&amp;labelColor=29252f&amp;color=87cefa" height="24" alt="ZenithW Windows"></a>
  <a href="https://zenithw.space/downloads#linux"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Linux&amp;labelColor=29252f&amp;color=facc65" height="24" alt="ZenithW Linux"></a>
  <a href="https://zenithw.space/downloads#android"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw-android?label=Android&amp;labelColor=29252f&amp;color=85dfab" height="24" alt="ZenithW Android"></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?label=Stars&amp;logo=github&amp;color=eac994" alt="GitHub’da ZenithW’ye yıldız ver"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/downloads#windows">WinGet</a> · <a href="https://zenithw.space/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ ZenithW neden var? Hikâyemizi oku</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

## Video ve ses indir

[ZenithW Web](https://zenithw.space/) — Desteklenen bağlantıyı yapıştır, formatı seç ve dosyayı indir. Kullanılabilir formatlar kaynağa bağlıdır. Toplu indirmek için her satıra bir bağlantı ekle.

Genel web servisinde YouTube indirmeleri kapalıdır. Windows, Linux, Android ve kendi sunucundaki kurulumlar kendi bağlantılarını kullanır; kaynak kısıtlamaları yine geçerlidir.

## Medya araçları

- **[Remux](https://zenithw.space/remux)** — Uyumlu ses ve video akışlarını yeniden kodlamadan MKV ile MP4 arasında geçiş yap.
- **[Ses Ayırıcı](https://zenithw.space/audio-separator)** — Bir şarkının vokalini ve enstrümantal kısmını ayrı dosyalara kaydet.
- **[Dönüştür](https://zenithw.space/convert)** — Videodan ses çıkar veya ses ve video dosyalarının formatını değiştir.

[★ GitHub’da ZenithW’ye yıldız ver](https://github.com/boranseasonnew/zenithw)

<details>
<summary>ZenithW 18.2 · Re:Zero temaları ZenithW’de</summary>

<p align="center">
  <a href="https://zenithw.space/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/tr.gif" width="800" alt="ZenithW 18.2 · Re:Zero temaları ZenithW’de"></a>
</p>

</details>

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

Tarayıcında `http://localhost:8080` adresini aç.

## Proje

- [Web arayüzü](frontend/) ve [API](backend/)
- [Windows / Linux uygulaması](desktop/) · [Android kaynak kodu](https://github.com/boranseasonnew/zenithw-android)

## Belgeler

- [Kullanım ve sınırlar — İngilizce](docs/USAGE.md)
- [Kendi sunucunda çalıştırma ve geliştirme — İngilizce](docs/SELF_HOSTING.md)
- [Cihaz üzerinde medya işleme — İngilizce](docs/LOCAL_MEDIA.md)
- [Servis durumu](https://zenithw.space/status) · [Güncellemeler](https://zenithw.space/updates)
- [Zenith Type](docs/TYPING.md)

## Tarayıcıda çalışan ek araçlar

- **[Görseli düzenle](https://zenithw.space/image-convert)** — Görselleri boyutlandır, formatını değiştir veya düz renkli arka planı kaldırıp şeffaf PNG olarak kaydet.
- **[CV’ni hazırla](https://zenithw.space/cv)** — 15 şablon arasından seçim yap ve CV’ni A4 PDF olarak kaydet. Yerel taslaklara fotoğraf eklenmez.

[Web sürüm notları](https://zenithw.space/updates)

## Sorumlu kullanım

Yalnızca sana ait veya kullanma iznin olan içerikleri indir. Platform koşullarına ve telif haklarına uy. ZenithW, desteklenen platformlarla bağlantılı değildir.

Web indirme geçmişi tarayıcında tutulur; sunucudaki hazırlanmış dosyalar süreleri dolunca silinir. ZenithW kalıcı bulut depolama hizmeti değildir.

## Katkı

Hata bildirimleri, çeviriler ve kod katkıları bekliyoruz. [Katkı rehberine](CONTRIBUTING.md) bakabilir veya bir [issue açabilirsin](https://github.com/boranseasonnew/zenithw/issues).

## 💜 ZenithW'yi Destekle

ZenithW; web, Windows, Linux ve Android için geliştirilen, bağımsız ve açık kaynaklı bir proje. Reklam yok, abonelik yok, zorunlu hesap yok. Sadece işe yarayan araçlar.

ZenithW'yi daha hafif ve hızlı hale getirmek için sürekli çalışıyoruz. Web 18.1 [performans testlerimiz](benchmark.md), kontrollü test koşullarında ilk açılışta %37,4 daha az veri aktarımı ve mobilde ilk içeriğin görünme süresinde %24,3 iyileşme gösterdi.

Sponsorluğun bize şu konularda yardımcı oluyor:

- Sunucu ve altyapı maliyetlerini karşılamak.
- Sürüm testlerine ve gerileme testlerine daha fazla zaman ayırmak.
- Platformlar ve kullanılan araçlar değiştikçe uyumluluk sorunlarını çözmek.
- Masaüstü, Android ve kendi sunucunda çalıştırabileceğin sürümleri geliştirmeye devam etmek.
- ZenithW'yi ücretsiz, bağımsız ve reklamsız tutmak.

Küçük ya da büyük, her katkı değerli. Sponsor olamıyorsan GitHub'da yıldız vermen, hata bildirmen veya çevirilere katkıda bulunman da bize yardımcı oluyor.

[💜 GitHub üzerinden ZenithW'ye sponsor ol](https://github.com/sponsors/boranseasonnew)

Bu projenin bir parçası olduğun için teşekkürler.

## Teşekkürler

yt-dlp, FFmpeg, Mediabunny ve diğer açık kaynak projelerle geliştirildi. Bu araçların geliştiricilerine ve ZenithW’ye katkı veren herkese teşekkürler.

## Lisans

[AGPL-3.0-only](LICENSE). Üçüncü taraf bileşenler kendi lisanslarını korur; ayrıntılar [lisans bildirimlerinde](THIRD_PARTY_NOTICES.md).
