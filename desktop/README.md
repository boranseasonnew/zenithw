# ZenithW Desktop 5.1.3

[Windows, Linux ve macOS paketleri](https://zenithw.space/downloads) · [Yayımlanmış sürümler](https://github.com/boranseasonnew/zenithw/releases)

ZenithW’nin yerel medya uygulaması. Windows x64 ve ARM64, Linux x64 ve macOS Intel ve Apple Silicon için paketleme hedefleri bulunur. Video ve ses indirme, playlist seçimi, format/kalite tercihleri ve kalıcı geçmiş tek çalışma alanında toplanır. İndirmeler bilgisayarının bağlantısını kullanır; kaynak sitelerin erişim, oturum ve codec kısıtlamaları geçerlidir.

Web 18.4 ve masaüstü 5.1.3 ayrı yayın sürümleridir.

## macOS önizlemesi

Intel için x64, Apple Silicon için arm64 DMG paketini seç. Uygulamayı Applications klasörüne taşı. Medya araçları için Homebrew ile `brew install ffmpeg aria2 deno` çalıştır. Bu sürümde Apple noter onayı yoktur. Gatekeeper açılışı engelleyebilir.

[Windows, Linux ve macOS yayınları](https://github.com/boranseasonnew/zenithw/releases) · [Ana proje](../README.tr.md) · [Hata bildir](https://github.com/boranseasonnew/zenithw/issues)

## Özellikler

- Video/ses, çözünürlük, kapsayıcı ve codec tercihleri; MP4, MKV, WebM ve desteklenen ses biçimleri.
- Playlist seçim aralığı, sıralama ve klasör seçenekleri; eşzamanlı indirme kuyruğu.
- Kırpma, altyazı, metadata, kapak ve SponsorBlock seçenekleri; kaynağın desteklediği ölçüde.
- Cookie dosyası, desteklenen tarayıcı oturumu, proxy ve yt-dlp motor kanalı ayarları.
- Kategorili ve aranabilir ayarlar; Beyaz, Siyah, Mor neon, Sistem, Lavanta grisi, Pumpkin, Christmas, Kuzey ışıkları, Gece okyanusu, Sakura, Witcher, Kedi, Köpek ve Gün batımı temaları; vurgu renkleri, bildirimler ve sistem tepsisi.
- Hakkında bölümünde amaç, gizlilik ve kullanılan teknolojiler; Yenilikler bölümünde 5.0 geçişi ve sürüm değişiklikleri.
- Yerel profiller ve hassas alanları dışarıda bırakan ayar aktarımı; Türkçe, İngilizce, Almanca, Rusça, Fransızca, Japonca, Vietnamca, basitleştirilmiş Çince, İspanyolca, Azerbaycanca, Hintçe ve Brezilya Portekizcesi arayüz.
- Yeniden açılışta korunan, en fazla 300 kayıtlık geçmiş. Tamamlanmamış işler kesilmiş gösterilir; otomatik devam garanti değildir.

Remux uyumlu akışları yeniden kodlamadan taşır; dönüştürme ayrı bir işlemdir. Her site bütün seçenekleri desteklemez. Gömülemeyen kapaklar uygun durumda ayrı dosya olarak saklanır.

## Stüdyo ve indirme

Bağlantıyı ana ekrana gir veya Yapıştır düğmesini kullan. Sessiz mod, indirme tamamlanırken ses akışını yerel olarak kaldırır. Geçmişten Düzenle düğmesiyle ya da Stüdyo → Dosya aç üzerinden tek bir video açabilirsin. İndirme penceresindeki Stüdyo seçeneği yalnızca ilgili videoyu otomatik açar.

Seçili aralığı, kadrajı, hızı ve ses düzeyini ayarla. Ortadaki bir bölümü çıkarmak için iki tutamacı içeri sürükle ve **Seçimi sil** düğmesine bas. Seçim tüm videoya döner ve taralı aralık oynatmada ve dışa aktarmada atlanır. En fazla 32 ayrı aralığı çıkarabilirsin. Ctrl+Z ile düzenlemeyi geri al, Ctrl+Y ile yinele. Başından veya sonundan kırpmak için tutamaçları ayarlayıp doğrudan dışa aktar.

1080p üzerindeki videolarda zaman çizelgesinin kareleri oynattıkça veya ileri geri sardıkça dolar. Ses dalgası isteğe bağlı bir önizlemedir. Ses bulunmazsa, işlem 30 saniyeyi veya ses süresi iki saati aşarsa gösterilmez.

 Kadrajı önizlemede sürükleyebilirsin. Dışa aktar yeni bir MP4 oluşturur. Desteklenen önizleme biçimleri sistemin medya kodeklerine bağlıdır. Gerekirse Medya araçları → Dönüştür ile MP4 oluştur.

## Medya araçları

Ayarlar → Genel → Tema bölümünde on yeni paletin renk örnekleri bulunur. Özel temalar kendi vurgu rengini kullanır. Diğer temalarda mevcut vurgu tercihi korunur. Azaltılmış hareket seçeneği kapak geçişini ve hazırlık animasyonunu kapatır. Witcher, Kedi, Köpek, Christmas ve Pumpkin temalarının özel çizimleri indirme penceresinde ve boş kitaplıkta görünür.

Üst menüdeki veya Stüdyo içindeki **Medya araçları** düğmesinden yerel dosyaları işle. Yeni dosya adı seç. Araçlar mevcut dosyanın üzerine yazmaz.

- **Remux** video ve ses akışlarını MKV, MP4, MOV veya WebM içine kopyalar. Gömülü altyazılar ve ekler taşınmaz. Hedef kapsayıcı kaynak codec bileşenlerini desteklemiyorsa işlem başarısız olabilir.
- **Dönüştür** MP4 (H.264 ve AAC), WebM (VP9 ve Opus), MP3, M4A, FLAC ve WAV üretir. İlk video ve ses akışları kullanılır.
- **Görsel** PNG, JPEG ve WebP olarak tek kare dışa aktarır. Genişlik ve yükseklik 1–8192 piksel, toplam en fazla 24 megapikseldir. 3000 × 3000 düğmesi kare tuvali seçer. Sığdır oranı korur, kırp tuvali doldurur, esnet oranı değiştirir. JPEG boş alanları beyazla doldurur.

### Görsel arka planı

Medya araçları → Görsel üzerinden bir dosya aç. Arka planı kaldır düğmesi kenarlara bağlı benzer renkleri şeffaflaştırır. Toleransı değiştirirsen düğmeye yeniden bas. Karmaşık alanları Silgi ve Geri boya ile düzelt. Ctrl+Z ve Ctrl+Y ile fırça işlemlerini geri al ve yinele. Sıfırla orijinal görsele döner. PNG ve WebP şeffaflığı korur. JPEG şeffaf alanları beyazla doldurur. İşlem yereldir.

## Kurulum paketleri

Arch Linux x86_64 için [ZenithW kurulum tarifi](packaging/arch/) GitHub'da bulunur. Tarif, resmi DEB dosyasını doğrular ve `makepkg` ile kurulabilir bir paket hazırlar.

ZenithW’nin Linux paket deposu [Cloudsmith](https://cloudsmith.com/) tarafından ücretsiz barındırılır.

[Desktop installers](../.github/workflows/desktop-installers.yml) iş akışı elle veya sürüm etiketiyle çalışır. Çıktıları ve SHA-256 özetlerini GitHub Actions içinde saklar. Otomatik yayın yapmaz.

| Platform | Hedef | Gereksinimler |
| --- | --- | --- |
| Windows x64 | MSI ve NSIS EXE | WebView2 |
| Windows ARM64 | NSIS EXE | ARM64 uygulama, x64 medya araçları için emülasyon |
| macOS 12+ | Intel ve Apple Silicon DMG | Önizleme. FFmpeg, aria2 ve Deno gerekir. |
| Linux x64 | DEB, RPM ve Arch Linux | WebKitGTK 4.1, FFmpeg ve aria2. Deno ve yt-dlp birlikte gelir. İsteğe bağlı PowerShell betikleri için /usr/bin/pwsh gerekir. |

Linux için temiz bir çalışma dizininde `bash desktop/scripts/stage-linux.sh` ve `pwsh -File desktop/scripts/prepare-rust.ps1 -UiOnly` çalıştır. Ardından `desktop/native` içinde `npx --yes @tauri-apps/cli@2.13.1 build --bundles deb,rpm -- --locked` kullan. Windows ve Linux medya araçlarını aynı paketleme klasöründe karıştırma.

## Windows x64 geliştirme ve paketleme

Windows x64, Rust MSVC araç zinciri, Windows SDK ve Microsoft Edge WebView2 gerekir. Yerel uygulama Rust/Tauri kullanır. HTML, CSS ve JavaScript arayüzü WebView2 içinde açılır. İndirme, pencere ve dosya işlemleri Rust tarafından yürütülür.

```powershell
pwsh -File desktop/scripts/prepare-rust.ps1
cargo test --locked --manifest-path desktop/rust-core/Cargo.toml
cargo test --locked --manifest-path desktop/native/Cargo.toml
cargo build --release --locked --manifest-path desktop/native/Cargo.toml
pwsh -File desktop/scripts/package-rust.ps1 -ExePath desktop/native/target/release/zenithw-desktop.exe
```

Hazırlama betiği yt-dlp, FFmpeg, FFprobe, aria2 ve Deno dosyalarını paketleme dizinine kopyalar. Yerel araç kaynağını `ZENITHW_TOOL_SOURCE` ile belirleyebilirsin. Portable ZIP'i çalıştırmadan önce tamamını çıkar. Microsoft Store paketi için [Store rehberine](store/README.md) bak.

Gerçek WebView2, Rust komutları ve paketli medya araçlarıyla uçtan uca test için `node desktop/tests/native-smoke.mjs <Zenith.exe> <bin klasörü>` komutunu kullan. Test, kendi geçici profilini ve yerel örnek videoyu oluşturur.

## Veriler ve isteğe bağlı scriptler

Stable kimliği `space.zenithw.desktop.stable`, veri klasörü `%APPDATA%/Zenith Stable`’dır. Yükseltme mevcut ayarları, profilleri, geçmişi ve dışa aktarılmış oturum çerezlerini bu klasörden okur. Oturum penceresi WebView2 profiline geçtiği için yeniden giriş gerekebilir.

PowerShell scriptleri varsayılan olarak kapalıdır. Kullanıcının seçtiği `.ps1` kendi yetkileriyle çalışır; yürütme politikası değiştirilmez. Olay bilgileri komut metnine eklenmez; `ZENITHW_EVENT`, `ZENITHW_URL`, `ZENITHW_OUTPUT_DIR`, `ZENITHW_FILES_JSON` ortam değişkenlerinden verilir. Ön işlem hatası indirmeyi durdurabilir; son işlem hatası indirilen dosyayı silmez.

## Kaynak ve lisans

İlk kaynak kurtarması ZenithW’nin kendi `resources/app.asar` dosyasından yapılmıştır; tarihsel SHA-256: `1745f5a2bb387bb4ca6737d12fd4bf2d228e006207fd5830b568819d0541d079`. Stacher’ın düzeni incelenmiş, kodu ve görsel varlıkları kullanılmamıştır.

[AGPL-3.0-only](LICENSE). Bileşenlerin lisansları [üçüncü taraf bildirimlerinde](THIRD_PARTY_NOTICES.md) korunur. Yalnızca indirmeye yetkili olduğun içerikleri kullan.
