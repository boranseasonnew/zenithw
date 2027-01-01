const UPDATE_V17_2 = {
  "ver": "v17.2",
  "latest": false,
  "dateTr": "24 kasım 2026",
  "dateEn": "November 24, 2026",
  "cover": null,
  "titleTr": "Vimeo, daha açık indirme durumu ve güncel altyapı",
  "titleEn": "Vimeo guidance, clearer download status and updated tooling",
  "introTr": [
    "Vimeo bağlantıları için web sürümü artık indirme denemesi başlatmadan önce durumu açıkça anlatıyor. Bu sürüm ayrıca yt-dlp bağımlılığını güncel stable sürüme taşıyor ve son kullanıcı geri bildirimlerinden gelen arayüz iyileştirmelerini bir araya getiriyor.",
    "Bu web sürümü yeniliğidir. Vimeo erişiminin değişeceği veya her bağlantının indirilebileceği anlamına gelmez. Windows ve Android uygulamalarındaki gömülü tarayıcıda Vimeo oturumu açma yöntemi denenmemiştir; çalışacağı garanti edilmez. Oturum çerezleri cihazda kalır ve Vimeo’ya kimlik doğrulaması için gönderilir."
  ],
  "introEn": [
    "For Vimeo links, the web app now explains the current limitation before starting a download attempt. This release also updates the yt-dlp dependency to its latest stable version and brings together interface refinements based on recent user feedback.",
    "This is a web release update. It does not mean Vimeo access has changed or that every link can be downloaded. Signing in to Vimeo in the built-in browser in the Windows or Android app has not been tested and is not guaranteed to work. Session cookies remain on the device and are sent to Vimeo for authentication."
  ],
  "sections": [
    {
      "hTr": "Vimeo durumunu baştan öğren",
      "hEn": "Know the Vimeo limitation upfront",
      "pTr": "Geçerli bir Vimeo adresinde Continue düğmesine basıldığında indirme penceresi yerine açıklama açılır; web servisine analiz isteği gönderilmez. Açıklama, Windows ve Android uygulama bağlantılarını da içerir. Ekip, yt-dlp stable güncellemelerini takip edip Vimeo desteğini yeniden değerlendirecek.",
      "pEn": "After Continue is pressed for a valid Vimeo URL, an explanation opens instead of the download dialog, and no analysis request is sent to the web service. The notice also links to the Windows and Android apps. We will follow stable yt-dlp updates and review Vimeo support again as it changes."
    },
    {
      "hTr": "yt-dlp stable sürüme güncellendi",
      "hEn": "yt-dlp updated to the latest stable release",
      "pTr": "Backend bağımlılık kilidi yt-dlp 2026.11.23 sürümüne yükseltildi. Bu, bağımlılık güncellemesidir; Vimeo bağlantılarının artık çalıştığı iddiası değildir. Yeni sürüm, backend paketleri güncellendiğinde etkinleşir.",
      "pEn": "The backend dependency lock now pins yt-dlp 2026.11.23. This is a dependency update, not a claim that Vimeo links now work. The new version takes effect when the backend packages are updated."
    },
    {
      "hTr": "Ana sayfa geri bildirimleri",
      "hEn": "Homepage refinements from feedback",
      "pTr": "Ana sayfada kendiliğinden açılan uygulama tanıtım penceresi kaldırıldı. Vimeo açıklaması yalnızca kullanıcı bağlantıyı göndermeyi seçtiğinde görünür. İngilizce ana sayfanın paylaşım başlığı ve önizleme bilgileri de İngilizce varsayılanlarla eşitlendi.",
      "pEn": "The app promotion that opened automatically on the homepage has been removed. The Vimeo notice appears only after the user chooses to submit a link. English title and preview metadata are also aligned with the English homepage."
    }
  ],
  "outroTr": "Geri bildiriminiz için teşekkürler. Bu sürüm, desteklenen platform adlarını ve arayüz ipuçlarını daha tutarlı hale getirmeye yönelik diğer düzeltmeleri de içeriyor.",
  "outroEn": "Thanks for the feedback. This release also includes related refinements to keep supported-platform names and interface guidance consistent."
};
const LATEST_UPDATE = {
  "ver": "v18.5",
  "latest": true,
  "dateTr": "1 Ocak 2027",
  "dateEn": "January 1, 2027",
  "cover": null,
  "titleTr": "Bağlantıyı telefonunda aç",
  "titleEn": "Open a link on your phone",
  "introTr": [
    "Bilgisayarda video bağlantısını yapıştır, “Telefona aktar”ı aç ve kodu tara. TikTok bağlantısı da telefonunda ZenithW’nin giriş kutusuna gelir. İndirmeyi sen başlatırsın. İndirme penceresinde kapak, seçilen kalite ve aktarım ilerlemesi aynı yerde. QR koduna buradan da ulaşabilirsin."
  ],
  "introEn": [
    "Paste a video link on your computer, choose “Send to phone” and scan the code. Even a TikTok link opens in the ZenithW input field on your phone. You decide when to download. The download window keeps the cover, selected quality and progress together. You can also open the QR code there."
  ],
  "sections": [
    {
      "hTr": "QR kodunda ne var?",
      "hEn": "What does the QR code contain?",
      "pTr": "Tarayıcın kodu cihazında üretir. Bağlantı bir QR servisine gönderilmez. Kodu gören herkes bağlantıyı okuyabilir. Özel bağlantıların ekran görüntüsünü paylaşma.",
      "pEn": "Your browser creates the code locally without sending the link to a QR service. Anyone who sees the code can read the link. Keep screenshots of private links to yourself."
    },
    {
      "hTr": "Ses ayırıcıda daha az veri",
      "hEn": "Less data for the audio separator",
      "pTr": "Sayfa artık yalnızca kendi arayüzü ve menüleri için gereken çevirileri indiriyor. İlk ses ayrımında model dosyalarını yine indirmen gerekebilir. Dosya seçici yalnızca dosya seçme düğmesine bastığında açılır.",
      "pEn": "The page now downloads only the translations needed for its controls and menus. You may still need to download model files the first time you separate audio. The file picker opens only when you press the file selection button.",
      "tool": "/audio-separator"
    },
    {
      "hTr": "Daha küçük yazı tipleri ve simge",
      "hEn": "Smaller fonts and site icon",
      "pTr": "Türkçe ana sayfadaki üç yazı tipi dosyasının toplamı yaklaşık 248 KB’tan 100 KB’a, site simgesi 51 KB’tan 8 KB’a indi.",
      "pEn": "The three font files on the Turkish home page went from about 248 KB in total to 100 KB. The site icon went from 51 KB to 8 KB."
    }
  ],
  "outroTr": "Bunlar dosya boyutları. Açılış süresi bağlantına ve önbelleğe göre değişir. Bu güncelleme web sürümü içindir.",
  "outroEn": "These figures measure file sizes. Load time depends on your connection and cache. This update applies to the web version."
};
const UPDATE_V18_4 = {
  "ver": "v18.4",
  "latest": false,
  "dateTr": "26 Aralık 2026",
  "dateEn": "December 26, 2026",
  "cover": null,
  "titleTr": "Daha hafif sayfalar ve Desktop 5.1.3",
  "titleEn": "Lighter pages and Desktop 5.1.3",
  "introTr": [
    "İndirme ilerlemesi değiştikçe tarayıcı artık sayfadaki bütün bağlantıları yeniden taramıyor. Dil ayarı açılışta bir kez uygulanıyor."
  ],
  "introEn": [
    "The browser no longer scans every link on the page when download progress changes. The site applies your language once at startup."
  ],
  "sections": [
    {
      "hTr": "Stüdyo’da MP4 dışa aktarma",
      "hEn": "Export MP4 files in Studio",
      "pTr": "MP4 dosyasının tamamını görüntüyü değiştirmeden kaydettiğinde Stüdyo video akışını doğrudan kopyalıyor. Yalnızca ses düzeyini değiştirirsen sadece ses işleniyor. Kesim, kadraj ve hız değişikliklerinde görüntü yeniden kodlanıyor.",
      "pEn": "When you save an entire MP4 without visual changes, Studio copies the video stream directly. Adjusting volume processes only the audio. Trimming, cropping or changing speed still re-encodes the video."
    },
    {
      "hTr": "Cihazına uygun paketi seç",
      "hEn": "Choose your package",
      "pTr": "Windows ve Linux paketlerinin yanında macOS 12 ve üzeri için Intel ve Apple Silicon önizlemeleri var. İndirme sayfasında kurulum komutunu ve Apple imzasıyla ilgili uyarıyı bulabilirsin.",
      "pEn": "Alongside Windows and Linux packages, macOS 12 and later gets separate previews for Intel and Apple Silicon. See Downloads for the setup command and Apple notarization warning.",
      "tool": "/downloads"
    },
    {
      "hTr": "İndirme altyapısı",
      "hEn": "Download engine",
      "pTr": "Sunucu kodundaki bağımlılıkları yt-dlp 2026.12.12 ve EJS 0.9.0 sürümlerine güncelledik.",
      "pEn": "We updated the backend dependencies in the source code to yt-dlp 2026.12.12 and EJS 0.9.0."
    }
  ],
  "outroTr": "Paket bağlantıları, GitHub sürümündeki SHA-256 değerleri doğrulandıktan sonra 13 dilde birlikte güncelleniyor.",
  "outroEn": "Package links update together in 13 languages once the SHA-256 values in the GitHub release have been verified."
};
const UPDATE_V18_3 = {
  "ver": "v18.3",
  "latest": false,
  "dateTr": "20 Aralık 2026",
  "dateEn": "December 20, 2026",
  "cover": null,
  "titleTr": "CV hazırlama ve görsel düzenleme",
  "titleEn": "CV builder and image editing",
  "introTr": [
    "Araçlar menüsünden CV Hazırla’yı aç. 15 şablon arasında geçiş yaparken yazdıkların ve bölüm sıralaman korunur."
  ],
  "introEn": [
    "Open Create a CV in Tools. Switch between 15 templates without losing your text or section order."
  ],
  "sections": [
    {
      "hTr": "CV’ni hazırla",
      "hEn": "Build your CV",
      "pTr": "E-posta, telefon ve bağlantılarını ayrı alanlara yaz. Telefonda düzenleme ile önizleme arasında geçiş yapabilir, tarayıcının yazdırma penceresinden CV’ni A4 PDF olarak kaydedebilirsin.",
      "pEn": "Enter your email, phone number and links separately. On mobile, switch between editing and preview. Save an A4 PDF from the browser print dialog.",
      "tool": "/cv"
    },
    {
      "hTr": "Görseli düzenle",
      "hEn": "Edit an image",
      "pTr": "Düz renkli arka planı kaldır, renk toleransını ayarla ve sonucu orijinalle karşılaştır. Şeffaf PNG hazır olduğunda İndir düğmesi alt çubukta görünür.",
      "pEn": "Remove a solid background, adjust color tolerance and compare the result with the original. Download appears in the bottom bar when the transparent PNG is ready.",
      "tool": "/image-convert"
    },
    {
      "hTr": "Çoklu indirme ve menüler",
      "hEn": "Batch downloads and menus",
      "pTr": "Yeni satır eklerken seçili bağlantı korunur. İşlem başlayınca İndir düğmesi İptal’e dönüşür. Menü ve bağlantılardaki çapraz okları kaldırdık.",
      "pEn": "Adding a line keeps the selected link. Download changes to Cancel when the batch starts. We removed diagonal arrows from menus and links."
    }
  ],
  "outroTr": "Taslağı bu cihazda saklamayı seçersen dönüşünde adını maskeli görürsün. Onayladığında alanlar dolar. Fotoğrafın taslağa kaydedilmez.",
  "outroEn": "If you save a draft on this device, your name appears masked when you return. Confirm to fill in the fields. Photos stay out of drafts."
};
const UPDATE_V18_2 = {
  "ver": "v18.2",
  "latest": false,
  "dateTr": "17 Aralık 2026",
  "dateEn": "December 17, 2026",
  "cover": null,
  "titleTr": "Re:Zero temaları ZenithW’de",
  "titleEn": "Re:Zero themes come to ZenithW",
  "introTr": [
    "Subaru, Rem ve Echidna artık indirme ekranında. Ana sayfada bir bağlantı yazmaya başladığında seçtiğin karakter, metin imlecini piksel adımlarla takip ediyor.",
    "Ayarlar → Görünüm → Özel temalar bölümünü aç ve bir karakterin kapağını seç. Üç tema burada ayrı duruyor. Eski görünümüne dönmek için normal renklerden birini seçmen yeterli."
  ],
  "introEn": [
    "Subaru, Rem and Echidna have joined the download screen. Start typing a link on the home page and your pixel companion walks along with the cursor.",
    "Open Settings → Appearance → Special themes and pick a character cover. These three themes have their own section. Select a regular accent color to switch back."
  ],
  "sections": [
    {
      "hTr": "Subaru ve Return by Death",
      "hEn": "Subaru and Return by Death",
      "pTr": "Siyah ve turuncu tonlar Subaru’nun eşofmanından geliyor. Adresi temizlediğinde Return by Death sesiyle birlikte Subaru başlangıç noktasına dönüyor. İndirme tamamlandığında elini kaldırıyor ve küçük bir Victory! balonu beliriyor.",
      "pEn": "Subaru’s tracksuit inspired the black and orange palette. Clear the link to send him back to the start with the Return by Death sound. When a download finishes, he raises his hand and a small Victory! bubble appears."
    },
    {
      "hTr": "Rem ve Echidna’nın bekleme sahneleri",
      "hEn": "Rem and Echidna take a break",
      "pTr": "Adres kutusunu boş bırakıp bekle. Mavi tonlu Rem temasında 9 saniye sonra Rem süpürgesini alıyor. Echidna’nın siyah ve gümüş tonlu temasında 20 saniye sonra masa, sandalye ve şemsiye beliriyor. Adresi silersen Echidna kısa bir sesle tepki veriyor.",
      "pEn": "Leave the link field empty and wait. In the blue theme, Rem gets her broom after 9 seconds. In Echidna’s black and silver theme, a table, chair and parasol appear after 20 seconds. Clear a link to hear her surprised reaction."
    },
    {
      "hTr": "Hareketleri nasıl kapatabilirsin?",
      "hEn": "Motion controls",
      "pTr": "Karakterleri gizleyip temanın renklerini kullanmaya devam etmek için Ayarlar → Erişilebilirlik bölümünde Hareketleri azalt seçeneğini aç. Adresi art arda temizlediğinde karakterin yüzü ve gövdesi artık birlikte hareket ediyor.",
      "pEn": "Turn on Reduce motion under Settings → Accessibility to hide the characters while keeping the colors. The face and body now move together even when you clear several links in quick succession."
    },
    {
      "hTr": "İndirme ve ayarlar",
      "hEn": "Downloads and settings",
      "pTr": "İndirme penceresine hareketli piksel çizimleri ekledik ve toplu indirmede seçim sorununu düzelttik. Telefonda ayarları kategoriye göre gezebilir, bir sekmenin bağlantısını kopyalayıp doğrudan o bölüme dönebilirsin.",
      "pEn": "We added animated pixel art to the download panel and fixed selection in batch downloads. On mobile, browse settings by category and copy a tab link to return directly to it."
    },
    {
      "hTr": "Yeni dil ve uygulama bağlantıları",
      "hEn": "Language and app links",
      "pTr": "Endonezce ile birlikte site 13 dilde kullanılabiliyor. TikTok ve Instagram rehberlerini yeniledik. İndirmeler sayfasında Android için Obtainium ve ZenithW deposunu, Windows ve Linux için de 5.1.1 sürümünü bulabilirsin.",
      "pEn": "Indonesian brings the site to 13 languages. We updated the TikTok and Instagram guides. Downloads now lists Obtainium and the ZenithW repository for Android, plus version 5.1.1 for Windows and Linux."
    }
  ],
  "outroTr": "Küçük bir ipucu daha. Ana sayfadaki adres kutusuna huss huss huss yazmayı dene.",
  "outroEn": "One more hint. Try typing huss huss huss in the link field on the home page.",
  "themeTr": "Temaları aç",
  "themeEn": "Explore themes"
};
const UPDATE_V18_1 = {
  "ver": "v18.1",
  "latest": false,
  "dateTr": "16 Aralık 2026",
  "dateEn": "December 16, 2026",
  "cover": null,
  "titleTr": "ZenithW’nin yeni görünümü",
  "titleEn": "A new look for ZenithW",
  "introTr": [
    "Özür dileriz. Tasarımı son dönemde çok sık değiştirdik. Alıştığınız bir düğmeyi her güncellemede yeniden aramanın yorucu olduğunu biliyoruz. Umarız bu, uzun süre kullanacağımız kararlı tasarım olur."
  ],
  "introEn": [
    "We’re sorry. We’ve changed the design too often lately. We know it’s frustrating to have to find a familiar button again after each update. We hope this is a design we can settle on for a long time."
  ],
  "sections": [
    {
      "hTr": "Menü nerede?",
      "hEn": "Where’s the menu?",
      "pTr": "Bilgisayarda menü üstte, telefonda altta. Geçmiş ve ayarlar tek dokunuş uzağınızda. Telefonda destek ve güncellemeleri Diğer menüsünde bulabilirsiniz.",
      "pEn": "The menu is at the top on desktop and at the bottom on phones. History and settings are one tap away. On phones, open More for support and updates."
    },
    {
      "hTr": "Dosyalarınız için yenilenen araçlar",
      "hEn": "Updated tools for your files",
      "pTr": "Araçlar menüsünden yapay zekâyla vokal ayırabilir, görsel, video ve ses dosyalarını dönüştürebilirsiniz. Remux’ta dosya ve çıktı ayarları geniş ekranlarda yan yana.",
      "pEn": "Open Tools to separate vocals with AI or convert images, video and audio. Remux puts the file and output settings side by side on wide screens."
    },
    {
      "hTr": "Bir hata mı gördünüz?",
      "hEn": "Found a bug?",
      "pTr": "Lütfen bize yazmaktan çekinmeyin. E-postalarınızı okuyoruz. Hangi sayfada, hangi cihazda ve ne yaparken sorun yaşadığınızı yazmanız hatayı bulmamıza yardımcı olur.",
      "pEn": "Please let us know. We read your emails. Tell us which page and device you were using and what you did just before the problem appeared."
    }
  ],
  "outroTr": "Sabrınız ve geri bildirimleriniz için teşekkür ederiz.",
  "outroEn": "Thank you for your patience and feedback."
};
const UPDATE_V18_0 = {
  "ver": "v18.0",
  "latest": false,
  "dateTr": "16 Aralık 2026",
  "dateEn": "December 16, 2026",
  "cover": null,
  "titleTr": "Toplu dönüşüm ve video sıkıştırma",
  "titleEn": "Batch conversion and video compression",
  "introTr": [
    "ZenithW Web 18.0 ile dosyalarını sıraya alabilir, videolar için bir hedef boyut belirleyebilir ve işlemden önce medya bilgilerini görebilirsin."
  ],
  "introEn": [
    "ZenithW Web 18.0 lets you queue files, set a target size for videos and inspect media before processing."
  ],
  "sections": [
    {
      "hTr": "Dönüştürmeden önce dosyanı incele",
      "hEn": "Inspect files before converting",
      "pTr": "Dönüştür ve Remux ekranlarında codec, çözünürlük, kare hızı, bit hızı ve ses kanallarını gör. Desteklenen dosyaları yeniden seçmeden araçlar arasında aç. Çıktı boyutu tahmini, biçime ve içeriğe göre değişebilir.",
      "pEn": "Check codecs, resolution, frame rate, bitrate and audio channels in Convert and Remux. Open supported files in another tool without selecting them again. Output size estimates vary by format and content."
    },
    {
      "hTr": "Tek seferde 20 dosyaya kadar",
      "hEn": "Up to 20 files in a queue",
      "pTr": "Dönüştür ekranındaki toplu işlem bölümünde WebM, MP4 veya WAV seç. Dosyalar sırayla cihazında işlenir. Video hedefi aşılırsa daha düşük bit hızıyla bir kez daha denenir. Başarılı çıktıları ayrı ayrı indirebilirsin.",
      "pEn": "Choose WebM, MP4 or WAV in the batch section of Convert. Files run one at a time on your device. If a video exceeds its target size, ZenithW retries once at a lower bitrate. Download each successful result separately."
    },
    {
      "hTr": "Ses ve geçmiş üzerinde daha fazla kontrol",
      "hEn": "More control over audio and history",
      "pTr": "Ses ayırıcıda vokal ve müziğin sesini ayrı ayarla, dalga formunu 2× veya 4× büyüt. Geçmişte tarihe göre gruplanan kayıtları ara, favorilere ekle veya tek tek sil. Amber renklerini yumuşattık, Hakkında sayfasını sadeleştirdik ve telif bildirimine bölüm bağlantıları ekledik.",
      "pEn": "Adjust voice and music levels independently and zoom into waveforms at 2× or 4×. Search your date-grouped history, mark favorites or delete individual entries. Amber has softer colors, About is simpler and copyright notices have section links."
    }
  ],
  "outroTr": "Yerel toplu işlem dosya başına masaüstünde 64 MiB, mobil veya düşük bellekli cihazlarda 24 MiB ve 30 dakika ile sınırlı. Codec desteği tarayıcıya bağlı. Başarısız toplu işlemlerde dosyalar sunucuya gönderilmez.",
  "outroEn": "Local batches allow 64 MiB per file on desktop or 24 MiB on mobile and low-memory devices, up to 30 minutes each. Codec support depends on your browser. Failed batch jobs never upload files to a server."
};
const UPDATE_V17_4 = {
  "ver": "v17.4",
  "latest": false,
  "dateTr": "15 Aralık 2026",
  "dateEn": "December 15, 2026",
  "cover": null,
  "titleTr": "Amber ve Linux desteği",
  "titleEn": "Amber and Linux support",
  "introTr": [
    "ZenithW artık Linux’ta da çalışıyor. Web’de ilk fark edeceğin değişiklik ise Güncellemeler sayfasından tanıdığın sıcak siyah zemin ve krem renkli başlıklar."
  ],
  "introEn": [
    "ZenithW now runs on Linux. On the web, you’ll recognize the warm black background and cream headings from the updates page."
  ],
  "sections": [
    {
      "hTr": "Web’de neler değişti?",
      "hEn": "What changed on the web?",
      "pTr": "Amber artık varsayılan tema. Ayarlar, Video sekmesine atlamadan açılıyor. Hakkında, telif bildirimi ve geçmiş sayfalarını sadeleştirdik. Dönüştürme, Remux ve görsel araçlarında dosya seçimi öne çıkıyor. Ses ayırıcıda vokali ve müziği ayrı renklerle takip edebilirsin. Geçmişten yeniden indirmeyi de düzelttik. İspanyolca, Azerbaycanca, Hintçe ve Brezilya Portekizcesiyle dil sayısı 12’ye çıktı.",
      "pEn": "Amber is the new default. Settings opens without jumping to Video. We simplified About, copyright notices and history, fixed repeat downloads and put file selection first in Convert, Remux and the image tool. The audio player uses distinct colors for vocals and music. Spanish, Azerbaijani, Hindi and Brazilian Portuguese bring the total to 12 languages."
    },
    {
      "hTr": "Android 3.1.2",
      "hEn": "Android 3.1.2",
      "pTr": "Dosya türü, biçim ve kalite indirme ekranında bir arada. Hazır önizlemeler yeniden kullanılıyor. Kaydetme başarısız olursa yerel dosya korunuyor. Remux ve Dönüştür ayrı panellere taşındı. Görselleri telefonda boyutlandırıp PNG, JPEG veya WebP olarak kaydedebilirsin.",
      "pEn": "The download sheet groups media type, format and quality. Downloads reuse previews and keep the local file if saving fails. Remux and Convert have separate panels. Resize images on your phone and save them as PNG, JPEG or WebP.",
      "platform": "android"
    },
    {
      "hTr": "Windows 5.1.0",
      "hEn": "Windows 5.1.0",
      "pTr": "İndirme penceresinde önizleme ve kaliteyi birlikte görüyorsun. İndirmeler ve geçmiş yenilendi. Mist, Aurora, Ocean, Sakura ve Sunset ile birlikte çizimli Pumpkin, Christmas, Witcher, Cat ve Dog temaları geldi. Remux, Dönüştür ve Image Separator ile 3000 × 3000 kapak hazırlama gibi işler artık uygulamada. x64 ve ARM64 için MSI paketleri hazır.",
      "pEn": "Preview media and choose quality in one dialog. Downloads and History have new layouts. Ten themes include Mist, Aurora, Ocean, Sakura, Sunset and the illustrated Pumpkin, Christmas, Witcher, Cat and Dog. Remux, Convert and Image Separator are built in, including custom sizes such as 3000 × 3000. MSI installers support x64 and ARM64.",
      "platform": "windows"
    },
    {
      "hTr": "Linux 5.1.0",
      "hEn": "Linux 5.1.0",
      "pTr": "İlk Linux sürümünü yayınladık. x86_64 için Ubuntu ve Debian’da DEB, Fedora’da RPM paketini seç. İndirmeler sayfasında dağıtım bilgilerini ve her platformun kurulum dosyalarını bulabilirsin.",
      "pEn": "Our first Linux release is here. For x86_64, choose DEB on Ubuntu or Debian and RPM on Fedora. The downloads page lists supported distributions and installers for each platform.",
      "platform": "linux"
    }
  ],
  "outroTr": "Web, Android ve masaüstü sürümlerini ayrı numaralandırıyoruz.",
  "outroEn": "Web, Android and desktop releases have separate version numbers."
};
const UPDATE_V17_3 = {
  "ver": "v17.3",
  "latest": false,
  "dateTr": "3 aralık 2026",
  "dateEn": "December 3, 2026",
  "cover": null,
  "titleTr": "Vimeo web desteği geri döndü",
  "titleEn": "Vimeo web support returns",
  "introTr": [
    "Vimeo bağlantıları web sürümünde yeniden indirme akışına gönderiliyor ve yt-dlp ile işleniyor. Kimlik doğrulaması isteyen veya başka erişim kısıtları bulunan videolar indirilemeyebilir; bu nedenle her Vimeo bağlantısının bugün ya da gelecekte sürekli çalışacağını garanti etmiyoruz. Bu sürüm ayrıca eski çeviri dosyalarını arayan dil değiştirme akışını düzeltiyor ve Amazon EC2 sunucusuna güvenlik güncellemeleri uyguluyor."
  ],
  "introEn": [
    "Vimeo links are once again sent through the web download flow and processed with yt-dlp. Videos that require authentication or have other access restrictions may still fail, so we cannot guarantee that every Vimeo link will work now or continuously in the future. This release also fixes language switching that searched for outdated translation files and applies security updates to the Amazon EC2 server."
  ],
  "sections": [
    {
      "hTr": "Vimeo web akışı yeniden etkin",
      "hEn": "Vimeo web downloads re-enabled",
      "pTr": "Vimeo bağlantıları artık diğer desteklenen platformlar gibi backend'e gönderiliyor ve yt-dlp üzerinden deneniyor. Bazı videolar kimlik doğrulaması gerektirebilir veya Vimeo tarafından kısıtlanabilir. Bu yüzden desteğin her video için ya da kesintisiz biçimde çalışacağını garanti etmiyoruz.",
      "pEn": "Vimeo links are now sent to the backend like links from other supported platforms and handled through yt-dlp. Some videos may require authentication or be restricted by Vimeo, so availability is not guaranteed for every video or without interruption."
    },
    {
      "hTr": "Dil değiştirme sorunu giderildi",
      "hEn": "Language switching fixed",
      "pTr": "Dil değiştirme akışı artık mevcut diller için eski çeviri dosyası yollarını aramıyor. Dosya referansları güncellendi; dil seçimi mevcut çeviri kaynaklarıyla çalışıyor.",
      "pEn": "Language switching no longer looks for outdated translation-file paths for the available languages. The file references have been updated so language selection uses the current translation resources."
    },
    {
      "hTr": "Sunucu ve güvenlik güncellemeleri",
      "hEn": "Server and security updates",
      "pTr": "Amazon EC2 üzerindeki sunucu güncellendi ve güvenlik güncellemeleri uygulandı.",
      "pEn": "The server on Amazon EC2 was updated and security updates were applied."
    }
  ],
  "outroTr": "Bu sürümde Vimeo akışı, dil değiştirme ve sunucu güvenliğiyle ilgili bu üç güncelleme yer alıyor.",
  "outroEn": "This release contains these three updates to Vimeo downloads, language switching and server security."
};
const UPDATE_V17_1 = {
  "ver": "v17.1",
  "latest": false,
  "dateTr": "20 kasım 2026",
  "dateEn": "November 20, 2026",
  "cover": null,
  "titleTr": "Yeni araçlar, daha iyi medya kontrolü",
  "titleEn": "New tools, better media control",
  "introTr": [
    "Web 17.1, ZenithW’ye yeni bir görsel çalışma alanı ekliyor. Image Converter ile görselleri farklı biçimlere dönüştürebilir, kendi ölçülerini belirleyebilir ve sonucu dışa aktarmadan önce önizleyebilirsin. Audio Separator da yenilenen stüdyo arayüzüyle daha anlaşılır bir deneyim sunuyor.",
    "Bu sürüm web uygulamasına aittir. Görseller tarayıcında yerel olarak işlenir; dosyaların ZenithW sunucusuna yüklenmez. Windows ve Android uygulamalarının sürüm numaraları bundan bağımsızdır."
  ],
  "introEn": [
    "Web 17.1 adds a dedicated image workspace to ZenithW. Image Converter converts images between formats, supports custom dimensions and previews results before export. Audio Separator also gets a refreshed studio interface for a clearer workflow.",
    "This release applies to the web app. Images are processed locally in your browser and are not uploaded to ZenithW servers. Windows and Android apps keep independent version numbers."
  ],
  "sections": [
    {
      "hTr": "Yeni Image Converter",
      "hEn": "A new Image Converter",
      "pTr": "Image Converter artık Araçlar menüsünde. JPEG, PNG, WebP, AVIF, TIFF, BMP, TGA ve QOI gibi yaygın biçimleri açabilir. Çıkış biçimleri tarayıcının kodlayıcı desteğine göre belirlenir; birden çok görsel aynı kuyruğa eklenebilir.",
      "pEn": "Image Converter is now in the Tools menu. It opens common formats such as JPEG, PNG, WebP, AVIF, TIFF, BMP, TGA and QOI. Output formats are detected from browser encoder support, and multiple images can share one queue."
    },
    {
      "hTr": "Özel boyutlar ve canlı önizleme",
      "hEn": "Custom dimensions and live preview",
      "pTr": "Görseli açtığında ayrı bir düzenleme penceresinde önizleme, çıktı biçimi ve boyutlandırma kontrolleri bulunur. Genişlik ve yüksekliği kendin girebilir, en-boy oranını kilitleyebilir veya orijinal ölçülere dönebilirsin. Boyutlar bellek ayrılmadan önce doğrulanır; kenar başına 12.000 piksel ve toplam 28 megapiksel sınırı uygulanır. Görsel değiştirirken özel ölçülerin korunması ve orijinal ölçülere dönüldüğünde önizlemenin yenilenmesi de düzeltildi.",
      "pEn": "Opening an image brings up a dedicated dialog with preview, output-format choices and resize controls. Enter custom width and height, lock the aspect ratio or restore original dimensions. Values are validated before canvas memory allocation, with limits of 12,000 pixels per side and 28 megapixels overall. Custom sizes now persist when switching previews, and the preview refreshes when original dimensions are restored."
    },
    {
      "hTr": "Görsel codec desteği iyileştirildi",
      "hEn": "Improved image codec support",
      "pTr": "Görsel biçimi tanıma ve kodlayıcı kayıtları iyileştirildi. TIFF kaydı ve kodlayıcı sözdizimi düzeltildi; codec MIME türleri, tarayıcının uygun yedek çözme yolunu seçmesine yardımcı oluyor. Desteklenen biçimlerin algılanması böylece daha tutarlı hale geliyor.",
      "pEn": "Image format detection and encoder registration have been improved. TIFF registration and encoder syntax were corrected, while codec MIME-type detection helps the browser choose an appropriate decoder fallback. Supported formats are now identified more consistently."
    },
    {
      "hTr": "Audio Separator tasarımı yenilendi",
      "hEn": "Audio Separator gets a new design",
      "pTr": "Audio Separator’ın stüdyo arayüzü yeniden tasarlandı. Yerel dosya seçme alanı daha açık hale getirildi; vokal ve enstrümantal kanallarla çalışma akışı daha tutarlı bir görünüme kavuştu. Düzen, sitenin sekiz dilinde birleştirildi ve dosya seçimi açıklamaları netleştirildi.",
      "pEn": "The Audio Separator studio interface has been redesigned. The local file picker is clearer, and the workflow for vocal and instrumental stems has a more consistent visual structure. The design is unified across all eight website languages, with clearer local-file guidance."
    },
    {
      "hTr": "Araçlar menüsü ve sayfa düzeni sadeleşti",
      "hEn": "A simpler Tools menu and page layout",
      "pTr": "Image Converter Araçlar menüsüne eklendi ve medya araçları tek bir yerden erişilebilir hale getirildi. Oluşturulan sayfalardaki kalabalık sosyal bağlantı altbilgisi kaldırıldı. Böylece yeni araca ulaşmak kolaylaşırken içerik alanı daha sade kaldı.",
      "pEn": "Image Converter has been added to the Tools menu, bringing media tools together in one place. The cluttered social-link footer was removed from generated pages, making the new tool easier to find and keeping the content area cleaner."
    },
    {
      "hTr": "Sekiz dilde tamamlanan arayüz",
      "hEn": "Interface completed in eight languages",
      "pTr": "Image Converter’ın sayfa metinleri, durum mesajları, gizlilik açıklamaları ve erişilebilirlik etiketleri sekiz dilde tamamlandı. Dil değişimi arayüz metinlerini sayfa yenilenmeden güncelleyebilir. Audio Separator’ın stüdyo tasarımı da aynı sekiz dilde tutarlı hale getirildi.",
      "pEn": "The Image Converter’s page copy, status messages, privacy wording and accessibility labels are complete in all eight languages. Language changes can update interface copy without a page reload. Audio Separator’s studio design is also consistent across the same eight languages."
    }
  ],
  "outroTr": "",
  "outroEn": ""
};
const UPDATE_V17_0 = {
  "ver": "v17.0",
  "latest": false,
  "dateTr": "2 kasım 2026",
  "dateEn": "November 2, 2026",
  "cover": null,
  "titleTr": "Daha akıcı medya araçları, daha sağlam bir ZenithW",
  "titleEn": "Smoother media tools, a stronger ZenithW",
  "introTr": [
    "v17.0 ile ZenithW’nin günlük kullanımda en çok dokunulan yerlerini elden geçirdik: ses ayırma sonuçları, dosya indirme, remux seçenekleri ve farklı dillerde sayfalar arasında gezinme. Amacımız yeni düğmelerle ekranı doldurmak değil; dosyanla çalışırken daha az bekleten, ne yaptığını daha açık anlatan ve kontrolü sende tutan bir deneyim sunmak.",
    "Bu sürüm, görünür iyileştirmelerin yanında kaynak kodu ve bağımlılık incelemesini de bir araya getiriyor. Aşağıdaki yenilikler web 17.0’a aittir; Windows ve Android kendi sürüm numaralarını korur. Güvenlik ve altyapı değişikliklerinin ilgili sunucuya veya uygulama paketine ayrıca dağıtılması gerekir."
  ],
  "introEn": [
    "For v17.0, we revisited the parts of ZenithW you use every day: separation results, file exports, remux choices and navigation across languages. The aim is to make working with your files feel more responsive and understandable, with controls that stay useful while a task is running. The familiar media workspace remains at the centre of this release.",
    "This release also brings together a source and dependency review. The web version is now 17.0; Windows and Android keep their own version numbers. Security and infrastructure changes reach their respective services or installed apps through separate deployments and releases."
  ],
  "sections": [
    {
      "hTr": "Ses ayırma sonuçlarında daha rahat gezin",
      "hEn": "More responsive separation results",
      "pTr": "Vokal ve enstrümantal hazır olduğunda dalga biçimlerini hazırlama ve ekranı güncelleme işlerini daha küçük parçalara ayırdık. Dinleme için gereken ek ses belleği, gerçekten oynatmaya veya zaman çizgisinde ilerlemeye başladığında hazırlanıyor. Böylece sonuç ekranı gereksiz işi daha geç yapıyor ve uzun bölümlerde arayüze daha sık çalışma fırsatı kalıyor. Modelin ayırma kalitesi değişmedi; işlem süresi hâlâ cihazına ve seçtiğin bölüme bağlı.",
      "pEn": "Once vocals and instrumental audio are ready, waveform preparation and screen updates are split into smaller pieces of work. Additional playback memory is prepared when you actually play or seek. This reduces eager work on the result screen and gives the interface more opportunities to respond during longer sections. Separation quality is unchanged, and processing time still depends on your device and selected audio."
    },
    {
      "hTr": "WAV ve ZIP indirirken kontrol sende",
      "hEn": "Stay in control during WAV and ZIP export",
      "pTr": "Tek bir sesi WAV olarak indirmek veya iki sesi ZIP içinde almak artık uzun bir işi tek seferde arayüze yüklemiyor. Hazırlık sırasında ilerleme ve iptal kontrolleri kullanılabiliyor; ZIP oluştururken gereksiz tam dosya kopyaları azaltıldı. MP3 ve FLAC seçenekleri de yerinde. Dosyanın hazırlanması cihazında gerçekleşmeye devam ediyor; büyük sesler yine bellek ve zaman gerektirebilir, özellikle düşük güçlü telefonlarda.",
      "pEn": "Downloading one stem as WAV or both in a ZIP no longer puts all of the export work into one uninterrupted interface task. Progress and cancellation remain available while the files are prepared, and ZIP creation avoids an unnecessary full-file copy. MP3 and FLAC choices remain available. Preparation stays on your device; large audio can still take time and memory, particularly on less powerful phones."
    },
    {
      "hTr": "Remux: dosyanı seç, hedef biçimi belirle",
      "hEn": "Remux: choose your file and target container",
      "pTr": "Dosya seçer seçmez işlemi başlatmak yerine hedef biçimi seçip ardından başlatabiliyorsun. MKV’den MP4’e, MP4’ten MKV’ye ve uygun diğer kapsayıcılara geçiş daha anlaşılır; çıktı dosyasının adı da seçiminle uyumlu. Remux görüntüyü yeniden kodlamaz: içindeki ses ve video hedef biçime uyumluysa kalite korunur, uyumsuzsa açık hata alırsın. Ses biçimi seçersen yalnızca ses saklanır. <a href=\"/remux\">Remux’u aç</a>.",
      "pEn": "Choosing a file now lets you select the destination before starting. MKV to MP4, MP4 to MKV and other compatible containers have a clearer workflow, with an output filename that follows your selection. Remuxing does not re-encode video: compatible audio and video retain their quality, while incompatible combinations return an error. Audio-only targets keep just the audio. <a href=\"/remux\">Open remux</a>."
    },
    {
      "hTr": "Sekiz dilde daha açıklayıcı sayfalar",
      "hEn": "Clearer pages across eight languages",
      "pTr": "Ses ayırıcının ne yaptığı, hangi dosyalarla çalıştığı ve ilk kullanımda neden model indirdiği artık sayfada daha açık anlatılıyor. Bu bilgiler mevcut sekiz dile uyarlandı; arama motorlarının okuyabildiği sayfa açıklamaları, dil bağlantıları ve site haritası da güncellendi. Farklı dilde ana sayfadan ayarlara giderken oluşan bozuk bağlantıları düzelttik. Böylece araçlara ulaşmak ve sınırlarını önceden anlamak daha kolay; arama sıralaması için garanti vermiyoruz.",
      "pEn": "The separator now explains its purpose, supported input and first-use model download more clearly on the page. The guidance is available in all eight existing languages, alongside refreshed search descriptions, language links and sitemap content. We also fixed broken settings links on localized homepages. It is easier to reach the tools and understand their limits before starting; these changes do not guarantee a search ranking."
    },
    {
      "hTr": "Güvenilirlik ve gizlilik üzerinde çalıştık",
      "hEn": "Reliability and privacy refinements",
      "pTr": "Kod incelemesinde kapak indirmelerinin toplam bekleme sınırını netleştirdik ve Type profil fotoğrafı isteklerinin aynı anda geldiğinde birbirinin sonucunu bozmasını önleyen değişiklikleri hazırladık. Web istemcisi ile sunucu ve masaüstü bağımlılıklarında güvenlik güncellemeleri yapıldı. Bu çalışma bütün açıkların bittiği anlamına gelmiyor: bazı geliştirme araçlarında orta önem dereceli kayıtlar takibimizde. Ses ayırma dosyaları cihazında kalıyor; reklam veya yeni bir veri toplama sistemi eklenmedi.",
      "pEn": "The code review tightened the total time budget for thumbnail downloads and prepared protection against overlapping Type avatar changes. Security updates cover the browser client and server/desktop dependencies. This does not mean every vulnerability is eliminated: some development-tool findings remain open at moderate severity. Separation audio stays on your device, and this release introduces no advertising or new data-collection system."
    },
    {
      "hTr": "Kontrol edildi, sınırları açık bırakıldı",
      "hEn": "Checked, with clear limits",
      "pTr": "Sayfa üretimini, dil bağlantılarını, ses dışa aktarmayı, yerel remux’u ve hata senaryolarını yeniden kontrol ettik. Otomatik kontroller ve tarayıcı denemeleri geçti; masaüstünün kuyruk ve geçmiş testleri de güncellendi. Bu sonuçlar her telefonda aynı hız veya her kaynaktan sorunsuz indirme sözü değil. Gerçek AI modeliyle tüm cihazları ve yeni Windows kurulum paketini bu yayında test etmedik. <a href=\"/audio-separator\">Ses ayırıcıyı dene</a> veya <a href=\"/typing\">Zenith Type’a geç</a>.",
      "pEn": "We rechecked page generation, language links, audio exports, local remux and failure scenarios. Automated checks and browser regressions passed, and desktop queue/history tests were refreshed. These results do not promise the same speed on every phone or successful downloads from every source. The real AI model across physical devices and a new Windows installer were not tested for this release. <a href=\"/audio-separator\">Try the separator</a> or <a href=\"/typing\">visit Zenith Type</a>."
    }
  ],
  "outroTr": "",
  "outroEn": ""
};
const UPDATE_V16_1 = {
  "ver": "v16.1",
  "latest": false,
  "dateTr": "27 ekim 2026",
  "dateEn": "October 27, 2026",
  "cover": null,
  "titleTr": "Zenith Type: ritmini bul",
  "titleEn": "Zenith Type: find your rhythm",
  "introTr": [
    "ZenithW'ye kısa bir yazma molası: Zenith Type ile hızını ve doğruluğunu ölç, antrenman yap veya arkadaşınla yarış."
  ],
  "introEn": [
    "Take a typing break with ZenithW: measure your speed and accuracy, practice or race a friend in Zenith Type."
  ],
  "sections": [
    {
      "hTr": "Sana göre bir yazma ekranı",
      "hEn": "A typing screen that fits you",
      "pTr": "Süreyi, zorluğu ve Türkçe/İngilizce metin dilini seç. Sekiz tema, eşlikçiler ve akıcı imleçle yazarken arayüz geri çekilir. Yerel test ve antrenman internetsiz de çalışır. <a href=\"/typing\">Zenith Type'ı aç</a>.",
      "pEn": "Choose a duration, difficulty and Turkish or English text. Eight themes, companions and a smooth caret keep typing focused while the interface fades away. Local tests and practice also work offline. <a href=\"/typing\">Open Zenith Type</a>."
    },
    {
      "hTr": "Profil, sıralama ve düellolar",
      "hEn": "Profiles, leaderboards and duels",
      "pTr": "E-posta veya telefon vermeden hesap oluştur; benzersiz hesap kodunla giriş yap. Herkese açık profilini paylaş, doğrulanmış sonuçlarla dünya sıralamasına katıl. Dereceli düellolarda Elo için yarış veya oda kodu/bağlantısı üzerinden arkadaşını özel maça çağır. Özel maçlar dünya sıralamasını ve genel Elo puanını etkilemez.",
      "pEn": "Create an account without an email or phone number and sign in with your unique account ID. Share your public profile and join the world leaderboard with verified results. Compete for Elo in ranked duels or invite a friend through a private room code or link. Private matches do not affect the world leaderboard or overall Elo."
    }
  ],
  "outroTr": "",
  "outroEn": ""
};
const UPDATE_V16_0 = {
  "ver": "v16.0",
  "latest": false,
  "dateTr": "14 ekim 2026",
  "dateEn": "October 14, 2026",
  "cover": null,
  "titleTr": "Sesini ayır. ZenithW ile devam et.",
  "titleEn": "Separate your sound. Keep going with ZenithW.",
  "introTr": [
    "v16.0 ile ZenithW, indirdiğin medyayla çalışabileceğin bir araç ekosistemine dönüşüyor. Yeni AI vokal ayırıcı; şarkının vokalini ve enstrümantalini cihazında hazırlıyor. Dinle, karıştır ve ihtiyacın olan sesi indir."
  ],
  "introEn": [
    "With v16.0, ZenithW grows into a tool ecosystem for working with your media. The new AI vocal separator prepares vocals and instrumental music on your device. Listen, mix and download the sound you need."
  ],
  "sections": [
    {
      "hTr": "Dosyanı seç; vokal ve müzik birlikte ayrılsın",
      "hEn": "Choose a file; get vocals and music together",
      "pTr": "Ne yapmak istediğini soran seçim ekranını kaldırdık. Dosya seçildiğinde doğrulanmış UVR-MDX modeli otomatik kullanılıyor ve tek AI işlemiyle iki ses hazırlanıyor. Bu, basit bir ses filtresi değil; gerçek model tabanlı kaynak ayırma. Sonuç kalitesi kayda göre değişebilir.",
      "pEn": "We removed the action selection screen. Choosing a file automatically uses the verified UVR-MDX model to prepare both stems in one AI operation. This is genuine model-based source separation. Results vary with the recording."
    },
    {
      "hTr": "İki ses, aynı zaman çizgisi",
      "hEn": "Two stems, one timeline",
      "pTr": "Vokali ve müziği ayrı ayrı veya birlikte dinleyebilirsin. Dalga biçimleri gerçek sesten üretilir; oynatma konumu, ses düzeyi ve sessize alma kontrolü elinde. Oynatma düğmesinin yanından MP3, FLAC veya WAV seç; iki WAV dosyasını birlikte ZIP olarak da indirebilirsin.",
      "pEn": "Listen to vocals and music separately or together. Waveforms come from the actual audio, with playback position, volume and mute controls. Choose MP3, FLAC or WAV beside each play button, or download both WAV stems in a ZIP."
    },
    {
      "hTr": "Dosyan cihazında kalır",
      "hEn": "Your file stays on your device",
      "pTr": "Ses ayırma ve dışa aktarma tarayıcıda çalışır; ses dosyan ZenithW sunucusuna yüklenmez. İlk kullanımda yaklaşık 67 MB model ve işlem altyapısı indirilir. Model önbelleği tarayıcında tutulur; depolama izni, özel gezinme veya alan yetersizliği kalıcı önbelleği engelleyebilir.",
      "pEn": "Separation and export run in your browser; your audio is not uploaded to ZenithW servers. The first run downloads a roughly 67 MB model and runtime assets. Your browser keeps the model cache; storage restrictions, private browsing or low space can prevent persistence."
    },
    {
      "hTr": "Sonraki şarkıda daha az hazırlık",
      "hEn": "Less preparation for the next song",
      "pTr": "Aynı sekmede arka arkaya ayırırken model ve AI oturumu yeniden kullanılır. İki dakika boşta kalınca bellek bırakılır. Önbellekten okuma, AI hazırlığı ve şarkıyı işleme artık ayrı durumlar gösterir: her şarkı yeniden analiz edilir, modelin yeniden indirilmesi gerekmez. WebGPU uygunsa kullanılır; işlemciyle çalışma daha yavaş olabilir.",
      "pEn": "Consecutive jobs in the same tab reuse the model and AI session. Memory is released after two idle minutes. Cache loading, AI preparation and track processing have distinct states: every song needs fresh analysis, but the model need not be downloaded again. WebGPU is used when available; CPU processing can be slower."
    },
    {
      "hTr": "Birbirini tamamlayan araçlar",
      "hEn": "Tools that work together",
      "pTr": "Web indirme, dönüştürme ve remux araçları; Android ve Windows uygulamaları; açık kaynak Lilith Audio Engine. Hepsi ZenithW ekosisteminin parçaları. Vokal ayırıcı şimdilik yalnızca webde: mono veya stereo, 96 MiB dosya ve en fazla dört dakikalık bölüm. Uzun şarkılarda işleyeceğin bölümü seçebilirsin. Android ve Windows için bu özelliğin geleceği garanti değil.",
      "pEn": "Web downloads, conversion and remux tools; Android and Windows apps; the open-source Lilith Audio Engine. All belong to the ZenithW ecosystem. Vocal separation is currently web-only: mono or stereo, files up to 96 MiB and sections up to four minutes. Select a section for longer tracks. Future Android and Windows support for this feature is not guaranteed."
    },
    {
      "hTr": "Bulk indirmelerde daha kontrollü akış",
      "hEn": "More control over bulk downloads",
      "pTr": "Tekrarlanan bağlantılar ayıklanır, seçtiğin ayarlar işlem boyunca korunur ve başarısız bağlantılar tekrar denemek için listede kalır. Sunucu beklemeni istediğinde sınırlı yeniden deneme uygulanır. Küçük dosya aktarımında ilerleme alınan baytlara göre gösterilir; hazırlama ve gerçek indirme birbirinden ayrılır.",
      "pEn": "Duplicate links are removed, selected settings stay fixed during the batch and failed links remain for retry. Limited retries respect server wait instructions. Small-file transfer progress reflects received bytes, keeping preparation distinct from the actual download."
    }
  ],
  "outroTr": "",
  "outroEn": ""
};
const UPDATE_V15_9 = {
  "ver": "v15.9",
  "latest": false,
  "dateTr": "12 ekim 2026",
  "dateEn": "October 12, 2026",
  "cover": null,
  "titleTr": "Yeni indirmeler. Daha net bir ZenithW.",
  "titleEn": "New downloads. A clearer ZenithW.",
  "introTr": [
    "v15.9; yenilenen Downloads tasarımını, Android eğitim videosunu ve sade sürüm arşivini bir araya getiriyor. Son destek ve mobil performans çalışmalarını da v15.3–v15.8 notlarında bulabilirsin."
  ],
  "introEn": [
    "v15.9 brings together the redesigned Downloads page, Android tutorial and minimal release archive. Recent support and mobile performance work is also documented in the v15.3–v15.8 notes."
  ],
  "sections": [
    {
      "hTr": "Downloads, yeniden tasarlandı",
      "hEn": "Downloads, redesigned",
      "pTr": "Mat siyah ve gri yüzeyler, gerçek ve renkli platform logoları, dengeli kartlar ve kısa etkileşim animasyonları. Mobilde Windows ve Android sekmeleri, masaüstünde karşılaştırması kolay bir düzen var. Güncel Windows 4.1.0 ve Android 2.1.3 indirme seçenekleri aynı merkezde.",
      "pEn": "Matte black and grey surfaces, authentic colour platform logos, balanced cards and short interaction animations. Mobile gets Windows and Android tabs; desktop gets an easy-to-compare layout. Current Windows 4.1.0 and Android 2.1.3 downloads share one hub."
    },
    {
      "hTr": "Android rehberi, siteden ayrılmadan",
      "hEn": "Android tutorial, without leaving the site",
      "pTr": "Downloads içindeki eğitim kartı, videoyu 16:9 bir pencerede açıyor. YouTube oynatıcısı yalnızca tıkladığında youtube-nocookie.com üzerinden oluşturuluyor; pencere kapatılınca tamamen kaldırılıyor. ESC, dışarıya tıklama ve kapatma butonu destekleniyor, klavye odağı geri dönüyor.",
      "pEn": "The tutorial card opens a 16:9 video dialog. The YouTube player is created through youtube-nocookie.com only after a click and removed entirely on close. Escape, backdrop clicks and the close button work, with keyboard focus restored."
    },
    {
      "hTr": "Sürüm notları, daha rahat okunuyor",
      "hEn": "Release notes, easier to read",
      "pTr": "Updates sayfası güçlü tipografi, ince ayraçlar ve daha rahat satır aralıklarıyla baştan düzenlendi. v15.3–v15.9 hızlı arşivi ve tüm geçmiş sürümler için seçim menüsü var. İçerik JavaScript olmadan da okunabiliyor; sekiz dil ve mobil yerleşim korunuyor.",
      "pEn": "Updates was rebuilt around clear typography, fine dividers and comfortable spacing. A quick v15.3–v15.9 archive sits alongside a picker for all older releases. Notes remain readable without JavaScript, with eight languages and a responsive layout."
    }
  ],
  "outroTr": "",
  "outroEn": ""
};
const UPDATE_V15_8 = {
  "ver": "v15.8",
  "latest": false,
  "dateTr": "12 ekim 2026",
  "dateEn": "October 12, 2026",
  "cover": null,
  "titleTr": "İndirmeler tek bir yerde",
  "titleEn": "Downloads in one place",
  "introTr": [
    "Windows ve Android için yeni Downloads merkezi hazırlandı."
  ],
  "introEn": [
    "A new Downloads hub was prepared for Windows and Android."
  ],
  "sections": [
    {
      "hTr": "Neler değişti?",
      "hEn": "What changed?",
      "pTr": "Platforma uygun kurulum seçenekleri, sürüm bilgileri ve mağaza bağlantıları aynı sayfada toplandı. Eski uygulama sayfaları ilgili platform bölümüne yönleniyor; dil değiştirildiğinde seçilen platform korunuyor.",
      "pEn": "Install options, version details and store links for each platform were brought together. Older app pages lead to the appropriate platform section, and switching languages keeps the selected platform."
    }
  ],
  "outroTr": "",
  "outroEn": ""
};
const UPDATE_V15_7 = {
  "ver": "v15.7",
  "latest": false,
  "dateTr": "11 ekim 2026",
  "dateEn": "October 11, 2026",
  "cover": null,
  "titleTr": "Daha anlaşılır uyarılar",
  "titleEn": "Clearer notices",
  "introTr": [
    "Uygulama önerisi ve YouTube uyarısı pencerelerini yeniledik."
  ],
  "introEn": [
    "We refreshed the app recommendation and YouTube notice dialogs."
  ],
  "sections": [
    {
      "hTr": "Neler değişti?",
      "hEn": "What changed?",
      "pTr": "Kompakt yerleşim, daha net eylemler ve klavye erişilebilirliğiyle pencereler iyileştirildi. Cloudflare güvenlik ve analiz betikleri için içerik güvenliği kuralları düzenlendi; gerekli kaynaklar daha dar izinlerle tanımlandı.",
      "pEn": "Compact layouts, clearer actions and keyboard accessibility improve the dialogs. Content security rules were aligned with Cloudflare security and analytics scripts, using narrower permissions for the required sources."
    }
  ],
  "outroTr": "",
  "outroEn": ""
};
const UPDATE_V15_6 = {
  "ver": "v15.6",
  "latest": false,
  "dateTr": "11 ekim 2026",
  "dateEn": "October 11, 2026",
  "cover": null,
  "titleTr": "Mobilde daha hafif bir arayüz",
  "titleEn": "A lighter interface on mobile",
  "introTr": [
    "Mobil cihazlarda kaydırmayı zorlayan görsel efektlerin maliyetini azalttık."
  ],
  "introEn": [
    "We reduced the cost of visual effects that can make mobile scrolling sluggish."
  ],
  "sections": [
    {
      "hTr": "Neler değişti?",
      "hEn": "What changed?",
      "pTr": "Bulanıklık, filtre ve animasyon kullanımı küçük ekranlarda sınırlandı; bilgi ve karşılaştırma kartları da bu düzenlemeye dahil edildi. Paylaşılan stiller içerik tabanlı önbellek adresleriyle sunuluyor. Amaç, Android Firefox dahil mobil tarayıcılardaki çizim yükünü azaltmak.",
      "pEn": "Blur, filters and animation were limited on small screens, including information and comparison cards. Shared styles now use content-based cache addresses. The goal is to reduce rendering work in mobile browsers, including Firefox on Android."
    }
  ],
  "outroTr": "",
  "outroEn": ""
};
const UPDATE_V15_5 = {
  "ver": "v15.5",
  "latest": false,
  "dateTr": "11 ekim 2026",
  "dateEn": "October 11, 2026",
  "cover": null,
  "titleTr": "Topluluğa daha yakın",
  "titleEn": "Closer to the community",
  "introTr": [
    "Telegram bağlantıları ve daha doğal çevirilerle iletişimi kolaylaştırdık."
  ],
  "introEn": [
    "Telegram links and more natural translations make it easier to stay in touch."
  ],
  "sections": [
    {
      "hTr": "Neler değişti?",
      "hEn": "What changed?",
      "pTr": "Telegram, Support iletişim kanallarına ve Community bölümüne eklendi. “Lütfen bana bir kedi al” butonu ve gönüllü destek metni sekiz dilde yerelleştirildi; dil seçimi sayfalar arasında korunuyor.",
      "pEn": "Telegram was added to Support’s contact channels and the Community section. The “Please buy me a cat” button and optional support message were localized in eight languages, with the language choice kept across pages."
    }
  ],
  "outroTr": "",
  "outroEn": ""
};
const UPDATE_V15_4 = {
  "ver": "v15.4",
  "latest": false,
  "dateTr": "11 ekim 2026",
  "dateEn": "October 11, 2026",
  "cover": null,
  "titleTr": "Daha kişisel bir destek sayfası",
  "titleEn": "A more personal Support page",
  "introTr": [
    "Sunucu giderlerine katkıda bulunma fikrini daha açık, daha sıcak bir dille anlattık."
  ],
  "introEn": [
    "We explain contributions to server costs in a clearer, warmer way."
  ],
  "sections": [
    {
      "hTr": "Neler değişti?",
      "hEn": "What changed?",
      "pTr": "Kompakt destek alanı, imleci takip eden karakterler ve dokunma ya da hover sırasında yükselen kalpler eklendi. Mesajımız aynı: ZenithW’yi kullanmak için ödeme veya zorunlu üyelik gerekmiyor.",
      "pEn": "The compact support area adds characters that follow the pointer and hearts that float up on touch or hover. Our message remains: using ZenithW requires neither payment nor mandatory registration."
    }
  ],
  "outroTr": "",
  "outroEn": ""
};
const UPDATE_V15_3 = {
  "ver": "v15.3",
  "latest": false,
  "dateTr": "11 ekim 2026",
  "dateEn": "October 11, 2026",
  "cover": null,
  "titleTr": "Destek için yeni bir yol",
  "titleEn": "A new way to support ZenithW",
  "introTr": [
    "GitHub Sponsors, ZenithW’nin destek seçeneklerine eklendi."
  ],
  "introEn": [
    "GitHub Sponsors joins ZenithW’s support options."
  ],
  "sections": [
    {
      "hTr": "Neler değişti?",
      "hEn": "What changed?",
      "pTr": "Web ve Android depolarına finansman bağlantısı eklendi. Destek sayfasındaki kedi butonu doğrudan boranseasonnew GitHub Sponsors profiline açılıyor; katkıda bulunmak tamamen isteğe bağlı.",
      "pEn": "Funding links were added to the web and Android repositories. The cat button on Support opens boranseasonnew’s GitHub Sponsors profile directly; contributions are entirely optional."
    }
  ],
  "outroTr": "",
  "outroEn": ""
};
const UPDATE_V15_2 = {
  "ver": "v15.2",
  "latest": false,
  "dateTr": "8 ekim 2026",
  "dateEn": "October 8, 2026",
  "cover": null,
  "titleTr": "Yeni uygulamalar, yeni sayfalar ve daha fazla dil",
  "titleEn": "Updated apps, refreshed pages and more languages",
  "introTr": [
    "v15.2 ile Windows ve Android uygulamalarının indirme sayfaları yenilendi. Web sürümündeki güvenlik önlemleri güçlendirildi; güncel uygulamalara aşağıdaki bağlantılardan ulaşabilirsin.",
    "Rusça, Vietnamca, sadeleştirilmiş Çince ve Japonca eklendi. Dil seçimi artık güncellemeler, rehberler ve bilgi sayfalarında da geçerli."
  ],
  "introEn": [
    "v15.2 refreshes the Windows and Android app download pages and strengthens web security measures. Follow the links below to get the updated apps.",
    "Russian, Vietnamese, Simplified Chinese and Japanese are now available. Your language choice also carries through Updates, guides and information pages."
  ],
  "sections": [
    {
      "hTr": "Yenilenen uygulama sayfaları",
      "hEn": "Refreshed app pages",
      "pTr": "Windows ve Android tanıtım sayfalarının tasarımı yenilendi. Özellikleri ve cihazına uygun indirme seçeneklerini daha rahat inceleyebilirsin. <a href=\"/pc-app.html\">Windows uygulama sayfası</a> · <a href=\"/app.html\">Android uygulama sayfası</a>.",
      "pEn": "The Windows and Android app pages have refreshed designs, making it easier to explore features and downloads for your device. <a href=\"/pc-app.html\">Windows app page</a> · <a href=\"/app.html\">Android app page</a>."
    },
    {
      "hTr": "Web güvenliği",
      "hEn": "Web security",
      "pTr": "Web sürümünde güvenlik önlemleri güçlendirildi. Bağlantı, içerik ve dosya işleme kontrolleriyle indirme akışı daha kontrollü hale getirildi.",
      "pEn": "Security measures have been strengthened in the web version. Link, content and file-processing checks keep the download flow under tighter control."
    },
    {
      "hTr": "Güncel Windows ve Android uygulamaları",
      "hEn": "Updated Windows and Android apps",
      "pTr": "Zenith Windows 4.0 ve Android 2.1 yayımlandı. Android 2.1; Nightly motor güncellemesi düzeltmesini, kaydedilen tercihleri ve sade indirme ekranını içeriyor. Kurulum dosyalarına <a href=\"/pc-app.html\">Windows</a> ve <a href=\"/app.html\">Android</a> sayfalarından ulaşabilirsin.",
      "pEn": "Zenith Windows 4.0 and Android 2.1 are available. Android 2.1 includes the Nightly engine update fix, saved preferences and a minimal download screen. Get the installers from the <a href=\"/pc-app.html\">Windows</a> and <a href=\"/app.html\">Android</a> pages."
    },
    {
      "hTr": "Sekiz dil, tüm sayfalarda",
      "hEn": "Eight languages across the site",
      "pTr": "Türkçe, İngilizce, Fransızca ve Almancanın yanına Rusça, Vietnamca, sadeleştirilmiş Çince ve Japonca eklendi. Menülerin yanında güncelleme notları, rehberler, tanıtım ve bilgi sayfaları da çevrildi. Seçtiğin dil sayfalar arasında korunur.",
      "pEn": "Russian, Vietnamese, Simplified Chinese and Japanese join Turkish, English, French and German. Release notes, guides, app pages and information pages are translated alongside the menus. Your selected language is kept as you move between pages."
    }
  ],
  "outroTr": "Güncel uygulamaları indirmek için Windows veya Android sayfasını açabilirsin.",
  "outroEn": "Open the Windows or Android page to download the updated app."
};
const UPDATE_V15_1 = {
  "ver": "v15.1",
  "latest": false,
  "dateTr": "5 ekim 2026",
  "dateEn": "October 5, 2026",
  "cover": null,
  "titleTr": "Daha hafif, daha özenli bir ZenithW",
  "titleEn": "A lighter, more polished ZenithW",
  "introTr": [
    "v15.1, ZenithW'ye daha sakin bir görünüm ve daha rahat bir okuma deneyimi getiriyor. Mat siyah ve gri yüzeyler, hafif şeffaf kartlar ve küçük hareketler yeni güncellemeler sayfasında bir araya geliyor.",
    "Bakım ekranı yenilendi, site dosyalarının tekrar yüklenmesi iyileştirildi ve marka bilgileri daha tutarlı hale geldi. Bu sürümdeki dokunuşları aşağıda kısa kısa anlattık."
  ],
  "introEn": [
    "v15.1 brings a calmer look and a more comfortable reading experience to ZenithW. Matte black and grey surfaces, subtly transparent cards and gentle motion come together on the new Updates page.",
    "The maintenance screen has been refreshed, repeat loading of site files has been improved, and brand details are more consistent. Here is a short look at what changed."
  ],
  "sections": [
    {
      "hTr": "Güncellemeler, yeni bir görünümde",
      "hEn": "A fresh look for Updates",
      "pTr": "Sürüm notları artık daha okunaklı yazılar, ferah aralıklar ve hafif şeffaf kartlarla sunuluyor. Aşağı kaydırdıkça bölümler yumuşak bir geçişle beliriyor. Eski sürümlere dil seçimi ve sürüm menüsü üzerinden ulaşmaya devam edebilirsiniz.",
      "pEn": "Release notes now use clearer typography, generous spacing and subtly transparent cards. Sections appear with a gentle transition as you scroll. Language controls and the version menu keep earlier releases within reach."
    },
    {
      "hTr": "Tekrar ziyaretlerde daha az yük",
      "hEn": "Less loading on repeat visits",
      "pTr": "Değişmeyen site dosyaları daha verimli tekrar kullanılacak şekilde düzenlendi. Görünmeyen yazı bölümlerinin çizimi de ihtiyaç duyulana kadar erteleniyor. Amaç, hem sayfayı açarken hem uzun notları okurken cihazı daha az yormak.",
      "pEn": "Unchanged site files are set up to be reused more efficiently. Offscreen text sections defer rendering until they are needed. The aim is to keep both page loading and longer reading sessions lighter on your device."
    },
    {
      "hTr": "Bakım sırasında daha net bilgi",
      "hEn": "Clearer information during maintenance",
      "pTr": "Bakım ekranına gerçek ZenithW logosu, ayrı bir bakım nedeni kartı ve daha belirgin kontrol düğmeleri eklendi. Tahmini dönüş süresi varsa ekranda gösteriliyor. Sayfa hizmet durumunu otomatik kontrol etmeye devam ediyor; mobil düzen de daha rahat okunuyor.",
      "pEn": "The maintenance screen now features the ZenithW logo, a dedicated reason card and clearer controls. An estimated return time is shown when available. Automatic status checks continue, and the mobile layout is easier to read."
    },
    {
      "hTr": "Logo ve marka görünümü toparlandı",
      "hEn": "More consistent branding",
      "pTr": "Site simgesi ve marka bilgileri yeni logoyla uyumlu hale getirildi. Ana sayfa ile Windows uygulaması sayfasının başlıkları ve paylaşım bilgileri de elden geçirildi. Arama sonuçlarındaki görünüm, arama motorlarının yeniden ziyaretinden sonra güncellenebilir.",
      "pEn": "The site icon and brand details have been aligned with the updated logo. Page titles and sharing information for the home page and Windows app page have also been refined. Search results may update after search engines revisit the pages."
    },
    {
      "hTr": "İhtiyacınız olan sayfalara daha kolay ulaşın",
      "hEn": "Useful pages are easier to find",
      "pTr": "Destek, dönüştürme, remux ve uygulama sayfalarının bağlantıları daha görünür hale getirildi. Site haritası da mevcut sayfalarla güncellendi. Yeni gezinme düzeni, sürüm notlarını okurken ilgili bölüme geçmeyi kolaylaştırıyor.",
      "pEn": "Links to support, conversion, remux and app pages are easier to discover. The sitemap has been updated to reflect the available pages. The new release navigation also makes it easier to jump to the section you need."
    },
    {
      "hTr": "Web, Android ve Windows aynı hikâyede",
      "hEn": "Web, Android and Windows in one story",
      "pTr": "ZenithW'nin web deneyimini, Android uygulamasını ve Windows uygulamasını bir araya getiren kısa bir İngilizce tanıtım videosu hazırlandı. Bu, uygulamalara yeni bir sürüm numarası getirmiyor; ZenithW'yi daha açık ve bütünlüklü anlatan bir tanıtım.",
      "pEn": "A short English promo video now brings together the ZenithW website, Android app and Windows app. It introduces the existing experiences together; their individual app version numbers remain the same."
    }
  ],
  "outroTr": "v15.1 ile daha rahat okunabilen, daha hafif ve daha tutarlı bir ZenithW. Bir sonraki dokunuşta görüşürüz.",
  "outroEn": "v15.1 makes ZenithW easier to read, lighter to use and more consistent. See you in the next update."
};

const UPDATE_V15_0=
{ver:'v15.0',latest:false,dateTr:'26 eylül 2026',dateEn:'September 26, 2026',cover:null,
titleTr:'Daha net sınırlar, daha temiz bir ZenithW',
titleEn:'clearer boundaries, a cleaner ZenithW',
introTr:[
'v15.0, ZenithW web deneyiminde hangi kaynakların kullanılabildiğini daha açık gösteriyor. YouTube bağlantıları için web erişimi devre dışı; bu değişiklik yalnızca web hizmetiyle ilgilidir. Masaüstü uygulaması ayrı bir üründür.',
'Hakkında ve Güncellemeler sayfaları daha okunabilir bir düzene kavuştu. Projenin güncel GitHub hesabı ve kaynak bağlantıları da yeni adreslere taşındı.'
],
introEn:[
'v15.0 makes the boundaries of the ZenithW web experience clearer. YouTube access is disabled in the web service; this change concerns the website only. The Desktop app is a separate product.',
'The About and Updates pages now have a more readable layout. Project links have also moved to the current GitHub account and repositories.'
],
sections:[
{hTr:'YouTube web erişimi kapalı',hEn:'YouTube access is disabled on the web',pTr:'Web arayüzü üzerinden YouTube bağlantıları işlenmiyor. Diğer desteklenen kaynakların durumu ve masaüstü uygulamasının davranışı bu nottan ayrı değerlendirilmelidir.',pEn:'YouTube links are not processed through the web interface. Other supported sources and the Desktop app have separate behavior.'},
{hTr:'GitHub bağlantıları güncellendi',hEn:'GitHub links now point to the current account',pTr:'Ana proje deposu <a href="https://github.com/boranseasonnew/zenithw" target="_blank" rel="noopener noreferrer">boranseasonnew/zenithw</a>; Android uygulamasının deposu <a href="https://github.com/boranseasonnew/zenithw-android" target="_blank" rel="noopener noreferrer">boranseasonnew/zenithw-android</a>. Kaynak kodu ve sürüm dosyaları için bu adresleri kullanın.',pEn:'The main project repository is <a href="https://github.com/boranseasonnew/zenithw" target="_blank" rel="noopener noreferrer">boranseasonnew/zenithw</a>; the Android app lives at <a href="https://github.com/boranseasonnew/zenithw-android" target="_blank" rel="noopener noreferrer">boranseasonnew/zenithw-android</a>. Use these addresses for source code and releases.'},
{hTr:'Bilgi sayfaları yeniden düzenlendi',hEn:'information pages have been refined',pTr:'Hakkında bölümünde daha okunabilir metinler ve daha belirgin gezinme var. Emeği Geçenler sayfası katkı sunan insanları, açık kaynak araçlarını ve lisansları ayrı alanlarda anlatıyor. Güncellemeler sayfası ise daha sade bir siyah-gri sürüm günlüğüne dönüştü.',pEn:'The About section has more readable text and clearer navigation. Credits now separates people, open-source tools, and licenses. Updates has become a simpler black-and-gray release journal.'},
{hTr:'Güvenlik sınırları güçlendirildi',hEn:'security boundaries are stronger',pTr:'Bağlantı doğrulaması, istek sınırları ve medya işleme akışındaki korumalar gözden geçirildi. Güvenlik yaklaşımının ayrıntıları kaynak kodda ve Hakkında bölümünde incelenebilir.',pEn:'Link validation, request limits, and safeguards around media processing have been reviewed. The security approach can be inspected in the source and About section.'}
],
outroTr:'v15.0, neyin çalıştığını ve nereye bakılması gerektiğini daha açık anlatan bir sürüm. Güncel kaynak ve sürüm bağlantıları yeni GitHub depolarında.',
outroEn:'v15.0 makes supported behavior and project ownership easier to understand. Current source and release links are available in the new GitHub repositories.'
};

const UPDATE_V14_4=
{ver:'v14.4',latest:false,dateTr:'8 eylül 2026',dateEn:'September 8, 2026',cover:null,
titleTr:'YouTube daha akıllı, ilerleme daha net',
titleEn:'smarter YouTube handling, clearer progress',
introTr:[
'v14.4, YouTube işlerini sunucunun gerçek yüküne göre planlıyor ve gereksiz tekrarların aynı AWS adresinden platforma istek yağdırmasını engelliyor. Kalite sınırı artık yalnızca arayüzde görünen bir tercih değil; format seçiminde uygulanıyor ve seçilen görüntü akışının gerçek çözünürlüğü kontrol ediliyor.',
'İndirme penceresi de daha küçük ve sakin bir çalışma alanına dönüştü. Yüzde, hız, kalan süre, aktarılan boyut ve doğrulanan çözünürlük aynı kompakt ilerleme düzeninde gösteriliyor.'
],
introEn:[
'v14.4 plans YouTube work around the server’s actual load and prevents repeated actions from flooding the platform through the same AWS address. The quality ceiling is no longer just a visible preference: it is enforced during format selection and checked against the dimensions of the selected video stream.',
'The download dialog is now a smaller, calmer workspace. Percentage, speed, remaining time, transferred size, and verified resolution share one compact progress layout.'
],
sections:[
{hTr:'720p gerçekten 720p sınırında',hEn:'720p now means a real 720p ceiling',pTr:'Sunucu yoğunken YouTube görüntüsü en fazla 720p, boşken en fazla 1080p seçiliyor. Filtresiz “best” kaçışı kaldırıldı; kaynak istenen kaliteyi sunmuyorsa daha düşük güvenli akış seçiliyor, daha yüksek bir akışa sessizce çıkılmıyor.',pEn:'YouTube video is capped at 720p while the server is busy and at 1080p while idle. The unfiltered “best” escape path is gone: if the source does not offer the target, ZenithW may choose a lower safe stream but will not silently exceed the ceiling.'},
{hTr:'Gerçek akış çözünürlüğü doğrulanıyor',hEn:'the selected stream is verified',pTr:'İndirme sırasında seçilen görüntü akışının genişlik ve yüksekliği yt-dlp sonucundan okunuyor. Sonuç sunucu sınırını aşarsa dosya başarı sayılmıyor; doğrulanan ölçüler ilerleme penceresinde kullanıcıya gösteriliyor.',pEn:'During download, ZenithW reads the selected video stream’s width and height from the yt-dlp result. A result above the server ceiling is not accepted as success, and verified dimensions are shown in the progress dialog.'},
{hTr:'Tekrarlanan istekler AWS adresini yormuyor',hEn:'repeat requests no longer hammer the AWS address',pTr:'Aynı bağlantının eşzamanlı metadata sorguları tek upstream işinde birleşiyor; yakın zamanda alınan başarılı sonuç kısa süreli önbellekten geliyor. YouTube için ziyaretçi ve sunucu geneli ayrı kotalar, aynı indirme için kısa tekrar beklemesi ve gerçek 429 yanıtından sonra beş dakikalık ortak soğuma süresi eklendi.',pEn:'Simultaneous metadata lookups for the same link share one upstream job, while recent successful results come from a short-lived cache. YouTube now has separate visitor and host-wide budgets, a short duplicate-download delay, and a five-minute host cooldown after a real HTTP 429 response.'},
{hTr:'Daha küçük, daha bilgi dolu ilerleme',hEn:'smaller progress, better information',pTr:'İndirme penceresi masaüstünde 468 piksele çekildi. İnce mor ilerleme çizgisi; yüzdeyi, hızı, kalan süreyi, indirilen/toplam boyutu ve kalite rozetini gösteriyor. Mobilde önizleme küçülüyor ve içerik taşmadan aynı bilgiyi koruyor.',pEn:'The desktop download dialog is now 468 pixels wide. Its thin violet progress line accompanies percentage, speed, remaining time, transferred and total size, and a quality badge. On mobile, the preview becomes compact while preserving the same information without overflow.'},
{hTr:'Ağ ve medya sınırları güçlendirildi',hEn:'network and media boundaries are tighter',pTr:'yt-dlp is Python socket güvenlik sınırlarını atlayabilen yerel libcurl işleyicilerini artık seçmiyor. Özel ve global olmayan hedef adresler daha sıkı reddediliyor, FFmpeg yerel protokol listesi korunuyor ve hatalı JSON gövdeleri güvenli biçimde sonlandırılıyor.',pEn:'yt-dlp no longer selects native libcurl handlers that could bypass the guarded Python socket path. Private and non-global target addresses are rejected more strictly, FFmpeg keeps its local protocol allowlist, and malformed JSON bodies fail safely.'}
],
outroTr:'v14.4, YouTube engellerini sihirli biçimde kaldırdığını iddia etmiyor. Yaptığı şey daha dürüst ve kullanışlı: daha az gereksiz istek, uygulanabilir kalite sınırı, doğrulanabilir sonuç ve ne olduğunu açıkça gösteren bir indirme akışı.',
outroEn:'v14.4 does not pretend it can magically remove YouTube’s upstream restrictions. It does something more useful: fewer unnecessary requests, an enforceable quality ceiling, verifiable output, and a download flow that clearly shows what is happening.'
};

const UPDATE_V14_3=
{ver:'v14.3',latest:false,dateTr:'7 eylül 2026',dateEn:'September 7, 2026',cover:null,
titleTr:'Yerelde dönüştür, biçimi bilinçli seç',
titleEn:'convert locally, choose formats with confidence',
introTr:[
'v14.3, yerel FFmpeg dönüştürücüsünü daha geniş bir dosya kataloğuyla güncelliyor. Yeni seçenekler yalnızca eklenmiş isimler değil: her biri açık bir codec yolu, dosya sınırı ve hazırlanan dosyanın güvenli teslim akışıyla çalışıyor.',
'Remux aracı da ne yaptığını daha görünür anlatıyor. Kaynak konteyner, kayıpsız akış ve çıktı arasındaki fark artık işlem başlamadan okunabiliyor; uyumsuz bir konteynerde sessizce kalite düşürmek yerine açıkça hata veriyor.'
],
introEn:[
'v14.3 expands the local FFmpeg converter with a broader media catalogue. These are not decorative labels: every option has an explicit codec path, existing size guardrails, and the same secure prepared-file delivery flow.',
'The remux tool now makes its work easier to read. The source container, lossless stream path, and output state are visible before processing; an incompatible container reports that limitation instead of silently reducing quality.'
],
sections:[
{hTr:'19 yerel çıkış formatı',hEn:'19 local output formats',pTr:'Video için MP4, WebM, MKV, MOV, AVI, M4V, 3GP, TS ve WMV; ses için MP3, M4A, AAC, Opus, OGG, FLAC, WAV, AIFF ve WMA artık tek dönüştürücüde. Tüm dönüşümler aynı sunucudaki FFmpeg ile yapılıyor; dosya harici bir dönüştürme servisine gönderilmiyor.',pEn:'MP4, WebM, MKV, MOV, AVI, M4V, 3GP, TS, and WMV are available for video; MP3, M4A, AAC, Opus, OGG, FLAC, WAV, AIFF, and WMA are available for audio. Every conversion stays on the same FFmpeg host—files are not sent to a third-party conversion service.'},
{hTr:'Kayıpsız olan önce denenir',hEn:'lossless comes first',pTr:'Otomatik dönüşüm, seçilen konteyner mevcut görüntü ve ses akışlarını kabul ediyorsa önce yeniden kodlamadan taşımayı dener. Bu mümkün değilse güvenli bir codec profiliyle dönüştürür. Böylece uyumlu dosyalar gereksiz kalite kaybetmez; uyumsuz dosyalar ise çalışır bir hedef format alır.',pEn:'Automatic conversion first tries to copy existing video and audio streams when the selected container accepts them. If that is not possible, it uses a safe codec profile. Compatible files avoid needless quality loss; incompatible ones still receive a playable target format.'},
{hTr:'Remux artık kendini açıklıyor',hEn:'remux now explains itself',pTr:'Remux alanı, dosyanın kendi konteynerine kayıpsız işlem yapılacağını ilk bakışta gösteriyor. Bu mod yalnızca akışları yeniden paketler; codec değişmez. Seçilen konteyner akışları kabul etmiyorsa işlem açık bir uyumluluk hatasıyla durur.',pEn:'The remux workspace now shows at a glance that the file will be processed losslessly in its own container. This mode only repackages streams; codecs do not change. If the container cannot accept the streams, processing stops with a clear compatibility error.'},
{hTr:'Güvenlik sınırları daha sıkı',hEn:'tighter security boundaries',pTr:'Origin doğrulaması secret tanımlı değilse artık sessizce açık kalmıyor; üretimde eksik yapılandırma istekleri reddediyor. Hazırlanan dosyalar, Socket.IO ilerlemesi ve IP temelli sınırlar da ilgili ziyaretçiyle daha sıkı bağlandı.',pEn:'Origin verification no longer silently stays open when its secret is missing; production requests are rejected on incomplete configuration. Prepared files, Socket.IO progress, and IP-based limits are also bound more tightly to the originating visitor.'},
{hTr:'Aynı sınırlar, daha net seçenekler',hEn:'the same guardrails, clearer choices',pTr:'95 MB yükleme sınırı, süre denetimleri, çıktı boyutu sınırı ve geçici dosya temizliği korunuyor. v14.3’ün amacı daha çok düğme eklemek değil; desteklenen her seçeneğin ne yaptığı belli olan, yerel ve öngörülebilir bir medya aracı sunmak.',pEn:'The 95 MB upload cap, duration checks, output-size limit, and temporary-file cleanup remain in place. v14.3 is not about adding buttons for their own sake; it is a local, predictable media tool where every supported option has a clear purpose.'}
],
outroTr:'v14.3’ün hedefi basit: dosyanın nereye gittiğini, hangi biçime dönüştüğünü ve kaliteye ne olduğunu gizlemeden anlatmak. Sihir değil; görünür, yerel ve ölçülü bir medya akışı.',
outroEn:'The goal of v14.3 is simple: make it clear where a file goes, what it becomes, and what happens to its quality. No magic—just a visible, local, measured media workflow.'
};

const UPDATE_V14_2=
{ver:'v14.2',latest:false,dateTr:'5 eylül 2026',dateEn:'September 5, 2026',cover:null,
titleTr:'Daha sakin, daha net, daha ZenithW',
titleEn:'calmer, clearer, unmistakably ZenithW',
introTr:[
'v14.2, ZenithW’nin arayüzünü yalnızca boyamadı; ana ekranı, bilgi sayfalarını ve sürüm notlarını aynı görsel dilde yeniden düzenledi. Daha az gürültü, daha belirgin eylemler ve ihtiyaç duyulan bilginin doğru yerde görünmesi bu sürümün ana fikri.',
'Değişiklikler masaüstü ve mobil navigasyonu korurken arayüzü hafifletti. Gösterişli ama işlevsiz parçalar yerine gerçek durumu, geçmiş işlemleri ve anlaşılır seçimleri öne çıkardık.'
],
introEn:[
'v14.2 did more than repaint ZenithW. It brought the home screen, information pages, and release notes into one visual system. Less noise, clearer actions, and useful information in the right place define this release.',
'The update keeps desktop and mobile navigation familiar while making the interface lighter. Decorative clutter gives way to real service state, local activity, and choices that explain themselves.'
],
sections:[
{hTr:'Ana ekran artık bir komuta merkezi',hEn:'the home screen is now a command center',pTr:'Bağlantı alanı daha güçlü bir odak noktası oldu; yapıştırma ve devam etme eylemleri netleşti. Otomatik, ses, sessiz ve çoklu indirme seçenekleri tek bir kompakt kontrol grubunda toplandı. Gereksiz video seçeneği kaldırıldı; otomatik mod zaten video için doğru varsayılanı kullanıyor.',pEn:'The URL field is now a stronger focal point with clearer paste and continue actions. Automatic, audio, muted, and multiple-download modes live in one compact control group. The redundant video mode is gone because automatic mode already provides the right video default.'},
{hTr:'Hafif atmosfer, ağır efekt yok',hEn:'atmosphere without heavy effects',pTr:'Koyu zemin; ince ızgara, ölçülü mor ışık ve düşük maliyetli hareketlerle derinlik kazandı. Animasyonlar yalnızca dönüşüm ve saydamlık üzerinden çalışıyor, azaltılmış hareket tercihini izliyor ve düşük güçlü cihazlarda gereksiz yük oluşturmuyor.',pEn:'The dark canvas gains depth through a fine grid, restrained violet light, and inexpensive motion. Animations use only transforms and opacity, respect reduced-motion preferences, and avoid unnecessary work on lower-powered devices.'},
{hTr:'Hakkında bölümü gerçekten bir bütün',hEn:'About is now a complete suite',pTr:'ZenithW, topluluk, gizlilik, kullanım koşulları ve emeği geçenler sayfaları /about altında ortak bir yapıya taşındı. Seçili durumda kaybolmayan özgün SVG ikonlar, daha sakin tipografi, okunabilir metin genişliği ve masaüstü ile mobilde kalıcı gezinme eklendi.',pEn:'The project, community, privacy, terms, and credits pages now share one structure under /about. Custom SVG icons stay legible when selected, while calmer typography, readable line lengths, and persistent desktop and mobile navigation make the suite coherent.'},
{hTr:'Gizlilik ve koşullar yeniden görünür',hEn:'privacy and terms are visible again',pTr:'İç içe /about rotalarında sayfa metnini yükleyen dosyanın yanlış adresten istenmesine yol açan yol çözümleme hatası giderildi. Böylece başlık görünüp içeriğin boş kaldığı durum düzeltildi ve önbellek anahtarları yenilendi.',pEn:'A path-resolution bug that requested the content script from the wrong location on nested /about routes has been fixed. Privacy and terms no longer show a heading with an empty body, and their cache keys have been refreshed.'},
{hTr:'Ayarlar artık seçimlerin sonucunu söylüyor',hEn:'settings now explain the trade-offs',pTr:'Bitrate alanı, yüksek bir değerin düşük kaliteli kaynağı sihirli biçimde iyileştirmediğini açıkça belirtiyor. MP4 ve WebM seçenekleri de kalite ve uyumluluk farkını kısa açıklamalarla anlatıyor.',pEn:'The bitrate control now makes it clear that a higher number cannot magically improve a low-quality source. MP4 and WebM choices also explain their quality and compatibility trade-offs in plain language.'},
{hTr:'Sürüm notları baştan düzenlendi',hEn:'release notes, rebuilt',pTr:'Updates sayfası büyük manşetler ve uzun dekoratif çizgiler yerine kompakt bir sürüm başlığı, okunabilir özet ve taranabilir değişiklik kartları kullanıyor. Eski sürümler erişilebilir kalıyor; v14.1’in AWS geçiş notları aynen korunuyor.',pEn:'The Updates page replaces oversized headlines and long decorative rails with a compact release header, readable summary, and scannable change cards. Older releases remain available, including the complete v14.1 AWS migration notes.'}
],
outroTr:'v14.2’nin hedefi basit: kullanıcı arayüzü fark etmeden ne yapacağını anlasın; fark ettiğinde de “bu özenli yapılmış” desin.',
outroEn:'The goal of v14.2 is simple: make the interface obvious when it needs to disappear—and polished enough to reward a closer look.'
};

const UPDATE_V14_1=
{ver:'v14.1',latest:false,dateTr:'2 eylül 2026',dateEn:'September 2, 2026',cover:'zenithw.png',coverAltTr:'ZenithW v14.1 kapak görseli',coverAltEn:'ZenithW v14.1 cover image',
titleTr:'Railway’den AWS’ye: ZenithW artık kendi sunucusunda',
titleEn:'from Railway to AWS: ZenithW now runs on its own server',
introTr:[
'v14.1 ile ZenithW’nin backend’i Railway’den Amazon Web Services üzerindeki kendi EC2 sunucusuna taşındı. Alan adı ve arayüz yine Cloudflare’ın hızlı uç ağından geliyor; indirme, dönüştürme ve canlı ilerleme işlemleri ise artık bize ayrılmış Ubuntu sunucusunda çalışıyor.',
'Bu yalnızca “sunucunun adını değiştirdik” güncellemesi değil. Çalışma biçimi, ağ sınırı, servis yönetimi ve sorunları gözlemleme araçları yeniden kuruldu. Railway’in kolaylığını geride bırakırken AWS’nin kontrolünü kazandık; bunun getirdiği sorumlulukları da saklamıyoruz.'
],
introEn:[
'With v14.1, the ZenithW backend moved from Railway to its own EC2 server on Amazon Web Services. The domain and interface still arrive through Cloudflare’s fast edge, while downloads, conversions, and live progress now run on a dedicated Ubuntu host.',
'This is more than changing the name of the hosting provider. The runtime, network boundary, service supervision, and observability layer were rebuilt. We gained the control of AWS while leaving behind some of Railway’s convenience—and we are honest about the new responsibilities that come with it.'
],
sections:[
{hTr:'Railway’de eskiden nasıldı?',hEn:'what was Railway like before?',pTr:'Railway, uygulamayı GitHub’dan alıp çalıştırma, servis sürecini yönetme ve altyapının büyük bölümünü gizleme konusunda çok rahattı. Küçük bir ekip için hızlı başlangıç ve az bakım büyük artıydı. Buna karşılık sunucu işletim sistemi, ağ katmanı, kalıcı servisler ve kaynak kullanımı üzerinde daha az doğrudan kontrolümüz vardı; sorun araştırırken çoğunlukla platformun sunduğu görünümle sınırlıydık.',pEn:'Railway made it very convenient to deploy from GitHub, supervise the app process, and hide most infrastructure work. Fast setup and low maintenance were real advantages for a small team. The trade-off was less direct control over the operating system, networking, persistent services, and resource usage; investigations were largely limited to the view exposed by the platform.'},
{hTr:'AWS’de şimdi ne çalışıyor?',hEn:'what runs on AWS now?',pTr:'Backend artık Amazon EC2 üzerindeki t3.small Ubuntu sunucusunda çalışıyor. Gunicorn ve gevent tek çalışanlı güvenli mimariyi koruyor; systemd servisi uygulamayı gözetiyor, Nginx HTTPS ve WebSocket trafiğini uygulamaya aktarıyor. FFmpeg ve diğer yardımcı servisler aynı makinede, açıkça sınırlandırılmış kaynak ayarlarıyla çalışıyor.',pEn:'The backend now runs on a t3.small Ubuntu server in Amazon EC2. Gunicorn and gevent preserve the safe single-worker architecture, systemd supervises the app, and Nginx forwards HTTPS and WebSocket traffic. FFmpeg and supporting services run on the same host with explicit resource limits.'},
{hTr:'Cloudflare kapıda, AWS motor odasında',hEn:'Cloudflare at the door, AWS in the engine room',pTr:'Cloudflare Pages arayüzü sunmaya devam ediyor; DNS, proxy ve dış HTTPS bağlantısı da Cloudflare üzerinden geçiyor. Cloudflare ile EC2 arasındaki bağlantı Full (strict) TLS ile doğrulanıyor. Nginx yalnızca güvenilen proxy zincirinden gelen gerçek ziyaretçi IP’sini kabul ediyor; hız sınırları başlık taklidi yapan bir istemciye göre değil gerçek kullanıcıya göre uygulanıyor.',pEn:'Cloudflare Pages continues to serve the interface, while DNS, proxying, and public HTTPS stay at the Cloudflare edge. The connection from Cloudflare to EC2 is verified with Full (strict) TLS. Nginx accepts the real visitor IP only through the trusted proxy chain, so rate limits follow the actual user rather than spoofable headers.'},
{hTr:'AWS’nin bize kazandırdıkları',hEn:'what AWS gives us',pTr:'Sunucu süreçleri, disk, bellek, ağ ve servis günlükları artık doğrudan görülebiliyor. Nginx, systemd, güvenlik duvarı, yardımcı servisler ve çalışma sınırları ihtiyaca göre ayarlanabiliyor. Ayrılmış sanal makine, platformun soyut container yaşam döngüsüne daha az bağımlı; hata ayıklama ve performans ayarı daha ölçülebilir.',pEn:'Server processes, disk, memory, networking, and service logs are now directly visible. Nginx, systemd, firewall rules, supporting services, and runtime limits can be tuned for the workload. A dedicated virtual machine is less dependent on an abstract container lifecycle, making diagnostics and performance tuning more measurable.'},
{hTr:'dürüst tarafı: AWS’nin eksileri',hEn:'the honest part: AWS drawbacks',pTr:'Bu kontrol bedelsiz değil. İşletim sistemi güncellemeleri, güvenlik yamaları, disk takibi, servislerin yeniden başlatılması, sertifika ve ağ yapılandırması artık bizim sorumluluğumuzda. Tek EC2 örneği yüksek erişilebilirlik sağlamıyor; makine veya bölge sorunu yaşanırsa otomatik ikinci sunucu henüz yok. Ayrıca trafik az olsa bile sunucu açık kaldığı sürece sabit maliyet oluşuyor ve kapasite artırımı Railway’e göre daha fazla planlama istiyor.',pEn:'That control is not free. Operating-system updates, security patches, disk monitoring, service restarts, certificates, and network configuration are now our responsibility. A single EC2 instance is not high availability; there is no automatic second server yet if the host or region has a problem. The server also has a fixed running cost even during quiet periods, and scaling requires more planning than it did on Railway.'},
{hTr:'neden yine de geçtik?',hEn:'why move anyway?',pTr:'ZenithW’nin medya işleme yapısı uzun süren bağlantılar, FFmpeg, WebSocket ve kontrollü geçici depolama kullanıyor. Bu iş yükünde kendi Linux sunucumuzu görmek ve sınırlarını doğrudan yönetmek bizim için daha değerli hale geldi. Railway kötü olduğu için değil; ZenithW artık daha fazla altyapı kontrolüne ihtiyaç duyduğu için AWS’yi seçtik.',pEn:'ZenithW’s media workload relies on long-lived connections, FFmpeg, WebSockets, and controlled temporary storage. For this workload, seeing our Linux host and managing its limits directly became more valuable. We did not move because Railway is bad; we moved because ZenithW now benefits from deeper infrastructure control.'}
],
outroTr:'Kısacası v14.1, yönetilen bir platformun rahatlığından kendi sunucumuzun kontrolüne geçiş sürümü. Daha fazla görünürlük ve özgürlük kazandık; karşılığında bakım, maliyet ve erişilebilirlik sorumluluğunu da üstlendik.',
outroEn:'In short, v14.1 moves ZenithW from the convenience of a managed platform to the control of its own server. We gained visibility and freedom while taking on maintenance, cost, and availability responsibilities.'
};
const UPDATE_VERSIONS=['v18.5', 'v18.4', 'v18.3', 'v18.2', 'v18.1', 'v18.0', 'v17.4', 'v17.3', 'v17.2', 'v17.1', 'v17.0', 'v16.1', 'v16.0', 'v15.9', 'v15.8', 'v15.7', 'v15.6', 'v15.5', 'v15.4', 'v15.3', 'v15.2', 'v15.1', 'v15.0', 'v14.4', 'v14.3', 'v14.2', 'v14.1', 'v14.0', 'v13.8', 'v13.7', 'v13.6', 'v13.5', 'v13.4', 'v13.3', 'v13.2', 'v13.1', 'v13.0', 'v12.9', 'v12.8', 'v12.7', 'v12.6', 'v12.5', 'v12.4', 'v12.3', 'v12.2', 'v12.1', 'v12.0', 'v11.7', 'v11.6', 'v11.5', 'v11.4', 'v11.3', 'v11.2', 'v11.1', 'v11.0', 'v10.9', 'v10.8', 'v10.7', 'v10.6', 'v10.5', 'v10.4', 'v10.3', 'v10.2', 'v10.1', 'v10.0', 'v9.0', 'v8.1', 'v8.0', 'v7.3', 'v7.2', 'v7.1', 'v7.0', 'v6.1', 'v6.0', 'v5.6', 'v5.5', 'v5.4', 'v5.3', 'v5.2', 'v5.1', 'v5.0', 'v4.0'];
const CURRENT_RELEASES=[LATEST_UPDATE,UPDATE_V18_4,UPDATE_V18_3,UPDATE_V18_2,UPDATE_V18_1,UPDATE_V18_0,UPDATE_V17_4,UPDATE_V17_3,UPDATE_V17_2,UPDATE_V17_1,UPDATE_V17_0,UPDATE_V16_1,UPDATE_V16_0,UPDATE_V15_9,UPDATE_V15_8,UPDATE_V15_7,UPDATE_V15_6,UPDATE_V15_5,UPDATE_V15_4,UPDATE_V15_3,UPDATE_V15_2,UPDATE_V15_1,UPDATE_V15_0,UPDATE_V14_4,UPDATE_V14_3,UPDATE_V14_2,UPDATE_V14_1];
let UPDATES=[...CURRENT_RELEASES];
let archivePromise=null;
let archiveLoaded=false;

function loadUpdateArchive(){
  if(archiveLoaded)return Promise.resolve(UPDATES);
  if(Array.isArray(window.ZW_UPDATE_ARCHIVE)){UPDATES=[...CURRENT_RELEASES,...window.ZW_UPDATE_ARCHIVE];archiveLoaded=true;return Promise.resolve(UPDATES);}
  if(archivePromise)return archivePromise;
  archivePromise=new Promise((resolve,reject)=>{
    const s=document.createElement('script');
    s.src='/cache-assets/updates-archive.834ee93b2c57.js';
    s.async=true;
    s.onload=()=>{
      if(Array.isArray(window.ZW_UPDATE_ARCHIVE)){UPDATES=[...CURRENT_RELEASES,...window.ZW_UPDATE_ARCHIVE];archiveLoaded=true;resolve(UPDATES);}
      else reject(new Error('update archive payload missing'));
    };
    s.onerror=()=>reject(new Error('update archive failed to load'));
    document.head.appendChild(s);
  }).catch(err=>{archivePromise=null;throw err;});
  return archivePromise;
}

function findIndex(ver){return UPDATES.findIndex(u=>u.ver===ver);}
async function ensureRelease(ver){
  if(!ver||ver===LATEST_UPDATE.ver||findIndex(ver)!==-1)return;
  if(UPDATE_VERSIONS.includes(ver))await loadUpdateArchive();
}

const TX={
  tr:{title:'Güncellemeler — ZenithW',desc:'ZenithW sürüm geçmişi ve güncelleme notları — yeni özellikler, hata düzeltmeleri ve iyileştirmeler.',
    back:'ana sayfa',latestLabel:'güncel',signoff:'ZenithW · sürüm notları',selectLabel:'sürüm seç',newer:'yeni sürüm',older:'eski sürüm',navLabel:'Sürüm gezinmesi',contents:'Bu sürümde',contentsNav:'Güncelleme bölümleri',readHint:'Kaydır, yenilikleri keşfet',skip:'Güncelleme notlarına geç'},
  en:{title:'Updates — ZenithW',desc:'ZenithW release history and changelog — new features, bug fixes, and improvements.',
    back:'home',latestLabel:'latest',signoff:'ZenithW · release notes',selectLabel:'choose a release',newer:'newer',older:'older',navLabel:'Release navigation',contents:'In this release',contentsNav:'Release sections',readHint:'Scroll to explore what changed',skip:'Skip to release notes'}
}

let CUR_LANG='tr';
const PAGE_COPY={tr:{title:'Güncellemeler'},en:{title:'Updates'}};

async function jumpTo(ver){
  if(!UPDATE_VERSIONS.includes(ver))return;
  const destination=ver===LATEST_UPDATE.ver?'/updates':'/updates/'+ver+'/';
  location.assign(window.ZWLanguage?ZWLanguage.path(destination):destination);
}

async function render(){
  const t=window.ZWLanguage?ZWLanguage.copy(TX,CUR_LANG):TX[CUR_LANG];
  const hashCandidate=decodeURIComponent((location.hash||'').replace('#',''));
  const hash=UPDATE_VERSIONS.includes(hashCandidate)?hashCandidate:(location.pathname.replace(/^\/(en|de|fr|ru|vi|zh|ja|es|az|hi|id|pt-BR)(?=\/)/,'').match(/^\/updates\/(v[0-9.]+)\/?$/)?.[1]||'');
  if(hash&&hash!==LATEST_UPDATE.ver&&UPDATE_VERSIONS.includes(hash)&&findIndex(hash)===-1){
    try{await loadUpdateArchive();}catch(e){console.error('update archive load failed',e);}
  }
  let idx=findIndex(hash);
  if(idx===-1)idx=0;
  const u=UPDATES[idx];

  document.getElementById('updBadge').textContent=u.ver;
  document.getElementById('updBadge').classList.toggle('is-latest',!!u.latest);
  document.getElementById('updDate').textContent=releaseText(u.dateTr,u.dateEn);
  document.getElementById('updPostTitle').textContent=releaseText(u.titleTr,u.titleEn);
  const cover=document.getElementById('updCover'),coverImg=document.getElementById('updCoverImg');
  if(u.cover){cover.hidden=false;coverImg.src='/'+u.cover.replace(/^\//,'');coverImg.alt=releaseText(u.coverAltTr||'Güncelleme kapak görseli',u.coverAltEn||'Release cover image');}
  else{cover.hidden=true;coverImg.removeAttribute('src');coverImg.alt='';}
  document.getElementById('updAnma').innerHTML='';

  const intro=releaseText(u.introTr,u.introEn);
  document.getElementById('updIntro').innerHTML=intro.map(p=>`<p>${p}</p>`).join('');
  const film=document.querySelector('.upd-film');
  if(film){
    film.hidden=!u.themeTr;
    if(film.hidden)film.pause();
    else document.getElementById('updIntro').insertAdjacentHTML('beforeend',`<p><a href="/settings#appearance">${releaseText(u.themeTr,u.themeEn)}</a></p>`);
  }
  document.getElementById('updSections').innerHTML=u.sections.map((s,index)=>`
    <section class="upd-section" id="release-section-${index+1}">
      <h3>${s.tool ? `<a href="${window.ZWLanguage?.path(s.tool) || s.tool}">${releaseText(s.hTr,s.hEn)}</a>` : releaseText(s.hTr,s.hEn)}</h3>
      <p>${releaseText(s.pTr,s.pEn)}</p>
      ${s.platform ? `<a class="release-download" href="${window.ZWLanguage?.path("/downloads") || "/downloads"}#${s.platform}">${releaseText("İndirmeler","Downloads")} · ${s.hEn}</a>` : ""}
    </section>`).join('');
  document.getElementById('updContents').innerHTML=u.sections.map((s,index)=>`<a href="#release-section-${index+1}"><span aria-hidden="true">${String(index+1).padStart(2,'0')}</span>${releaseText(s.hTr,s.hEn)}</a>`).join('');

  document.getElementById('updOutro').textContent=releaseText(u.outroTr,u.outroEn);
  document.getElementById('updSignoff').textContent=t.signoff;

  const picker=document.getElementById('verPicker');
  picker.innerHTML=UPDATE_VERSIONS.map(ver=>`<option value="${ver}"${ver===u.ver?' selected':''}>${ver}${ver===LATEST_UPDATE.ver?' · '+t.latestLabel:''}</option>`).join('');

  const archive=document.getElementById('updRecent');
  archive.innerHTML=CURRENT_RELEASES.slice(0,8).map(r=>`<a href="${window.ZWLanguage?ZWLanguage.path(r.ver===LATEST_UPDATE.ver?'/updates':'/updates/'+r.ver+'/'):r.ver===LATEST_UPDATE.ver?'/updates':'/updates/'+r.ver+'/'}"${r.ver===u.ver?' aria-current="page"':''}><span>${r.ver}</span><span class="upd-archive-title">${releaseText(r.titleTr,r.titleEn)}</span></a>`).join('');
  const order=UPDATE_VERSIONS.indexOf(u.ver);
  const newer=order>0?UPDATE_VERSIONS[order-1]:null;
  const older=order>=0&&order<UPDATE_VERSIONS.length-1?UPDATE_VERSIONS[order+1]:null;
  const updatePath=version=>{
    const path=version===LATEST_UPDATE.ver?'/updates':'/updates/'+version+'/';
    return window.ZWLanguage?ZWLanguage.path(path):path;
  };
  let nav='';
  if(newer)nav+=`<a class="upd-nav-link" href="${updatePath(newer)}"><span class="upd-nav-label">${t.newer}</span>← ${newer}</a>`;
  else nav+=`<span aria-hidden="true"></span>`;
  if(older)nav+=`<a class="upd-nav-link next" href="${updatePath(older)}"><span class="upd-nav-label">${t.older}</span>${older} →</a>`;
  else nav+=`<span aria-hidden="true"></span>`;
  document.getElementById('updNavRow').innerHTML=nav;
  document.title=`${u.ver} — ${releaseText(u.titleTr,u.titleEn)} — ZenithW`;
}

function setLegalLang(l){
  if(window.ZWLanguage&&ZWLanguage.current!==l){ZWLanguage.use(l);return;}
  CUR_LANG=window.ZWLanguage?l:(TX[l]?l:'en');
  const t=window.ZWLanguage?ZWLanguage.copy(TX,l):(TX[l]||TX.en);
  const header=window.ZWLanguage?ZWLanguage.copy(PAGE_COPY,l):PAGE_COPY[CUR_LANG];
  document.documentElement.lang=CUR_LANG==='zh'?'zh-CN':CUR_LANG;
  document.getElementById('pgTitle').textContent=t.title;
  document.getElementById('pgDesc').setAttribute('content',t.desc);
  document.getElementById('pgBack').textContent=t.back;
  document.querySelector('.upd-home-link').setAttribute('aria-label',t.back);
  document.getElementById('updPageTitle').textContent=header.title;
  document.getElementById('updArchiveHeading').textContent=releaseText('Son sürümler','Recent releases');
  document.getElementById('updRecent').setAttribute('aria-label',releaseText('Son sürümler','Recent releases'));
  document.getElementById('updContentsHeading').textContent=t.contents;
  document.getElementById('updContents').setAttribute('aria-label',t.contentsNav);
  document.getElementById('updSkip').textContent=t.skip;
  document.getElementById('verPicker').setAttribute('aria-label',t.selectLabel);
  document.getElementById('updNavRow').setAttribute('aria-label',t.navLabel);
  render();
}

window.addEventListener('popstate',render);
window.addEventListener('hashchange',()=>{
  const version=decodeURIComponent((location.hash||'').slice(1));
  if(UPDATE_VERSIONS.includes(version))render();
});

(function(){
  let saved='tr';
  try{saved=localStorage.getItem('zw_lang')||'tr';}catch(e){}
  if(window.ZWLanguage)saved=ZWLanguage.current;else if(saved!=='tr')saved='en';
  setLegalLang(saved);
})();

function releaseText(tr,en){return window.ZWLanguage?ZWLanguage.copy({tr,en},CUR_LANG):(CUR_LANG==='tr'?tr:en);}
if(window.ZWLanguage)ZWLanguage.onChange(setLegalLang);
