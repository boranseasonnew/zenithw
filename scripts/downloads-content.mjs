// Human-edited copy, shared by static Downloads HTML and the existing language catalogs.
const keys = ['Download ZenithW','Your downloader. Your platform. Your choice.','Downloads','Available','Coming Soon','Under Review','Store publication is pending. Download the current release from GitHub.','View release','Download installer','Portable EXE','Copy','Command copied.','Select the command and copy it manually.','This command will be available after the WinGet package is approved.','Direct APK download','Most modern Android phones','Older 32-bit Android devices','Android x64 devices and emulators','Features and requirements','Choose format and quality, queue downloads, and select subtitles before saving.','Manage browser sessions, SponsorBlock, proxies and playlist preferences in separate settings categories.','Downloads use your device’s connection. Source availability and access conditions still apply.','The F-Droid edition will receive engine updates through app releases, instead of downloading stable or nightly engines separately.','Checksums','Windows interface','Android 7.0 or newer. Select the APK matching your device architecture.','Windows 10/11, 64-bit. The Store package requires Windows 10 version 2004 or newer.','Stay Updated','Get the latest ZenithW releases, announcements and development updates.','Join Telegram','Follow updates on Telegram'];
const values = {
 en: keys,
 tr: ['ZenithW’yi indir','İndiricin. Platformun. Seçimin.','İndirmeler','Kullanılabilir','Yakında','İncelemede','Mağaza yayını bekleniyor. Güncel sürümü GitHub’dan indirebilirsin.','Sürümü aç','Kurulum dosyasını indir','Taşınabilir EXE','Kopyala','Komut kopyalandı.','Komutu seçip elle kopyalayabilirsin.','Bu komut, WinGet paketi onaylandıktan sonra kullanılabilecek.','Doğrudan APK indir','Çoğu güncel Android telefon','Eski 32 bit Android cihazlar','Android x64 cihazlar ve emülatörler','Özellikler ve gereksinimler','Formatı ve kaliteyi seç, indirmeleri sıraya al ve kaydetmeden önce altyazıları belirle.','Tarayıcı oturumlarını, SponsorBlock’u, proxy ve oynatma listesi tercihlerini ayrı ayar kategorilerinde yönet.','İndirmeler cihazının bağlantısını kullanır. Kaynağın erişilebilirliği ve erişim koşulları geçerlidir.','F-Droid sürümünde motor güncellemeleri, kararlı veya nightly motorları ayrıca indirmek yerine uygulama sürümleriyle gelecek.','Sağlama toplamları','Windows arayüzü','Android 7.0 veya üzeri. Cihazının mimarisine uygun APK’yı seç.','Windows 10/11, 64 bit. Store paketi için Windows 10 sürüm 2004 veya üzeri gerekir.','Güncel kal','Yeni ZenithW sürümlerini, duyuruları ve geliştirme haberlerini takip et.','Telegram’a katıl','Güncellemeleri Telegram’da takip et'],
 de: ['ZenithW herunterladen','Dein Downloader. Deine Plattform. Deine Wahl.','Downloads','Verfügbar','Demnächst','Wird geprüft','Die Veröffentlichung im Store steht aus. Lade die aktuelle Version von GitHub herunter.','Version ansehen','Installer herunterladen','Portable EXE','Kopieren','Befehl kopiert.','Wähle den Befehl aus und kopiere ihn manuell.','Dieser Befehl ist verfügbar, sobald das WinGet-Paket genehmigt wurde.','APK direkt herunterladen','Die meisten aktuellen Android-Smartphones','Ältere Android-Geräte mit 32 Bit','Android-Geräte mit x64 und Emulatoren','Funktionen und Voraussetzungen','Wähle Format, Qualität und Untertitel und verwalte deine Download-Warteschlange.','Verwalte Browsersitzungen, SponsorBlock, Proxys und Wiedergabelisten in eigenen Einstellungskategorien.','Downloads nutzen die Verbindung deines Geräts. Verfügbarkeit und Zugangsbedingungen der Quelle gelten weiterhin.','Die F-Droid-Ausgabe erhält Engine-Updates mit App-Versionen, statt Stable- oder Nightly-Engines separat herunterzuladen.','Prüfsummen','Windows-Oberfläche','Android 7.0 oder neuer. Wähle die APK für die Architektur deines Geräts.','Windows 10/11, 64 Bit. Das Store-Paket benötigt Windows 10 Version 2004 oder neuer.','Auf dem Laufenden bleiben','Erhalte neue ZenithW-Versionen, Ankündigungen und Neuigkeiten zur Entwicklung.','Telegram beitreten','Updates auf Telegram verfolgen'],
 fr: ['Télécharger ZenithW','Votre outil. Votre plateforme. Votre choix.','Téléchargements','Disponible','Bientôt disponible','En cours de vérification','La publication sur la boutique est en attente. Téléchargez la version actuelle sur GitHub.','Voir la version','Télécharger le programme d’installation','EXE portable','Copier','Commande copiée.','Sélectionnez la commande et copiez-la manuellement.','Cette commande sera disponible après l’approbation du paquet WinGet.','Télécharger l’APK directement','La plupart des téléphones Android récents','Appareils Android 32 bits plus anciens','Appareils Android x64 et émulateurs','Fonctions et configuration requise','Choisissez le format, la qualité et les sous-titres, puis gérez la file des téléchargements.','Gérez les sessions du navigateur, SponsorBlock, les proxys et les listes de lecture dans leurs catégories de paramètres.','Les téléchargements utilisent la connexion de votre appareil. La disponibilité et les conditions d’accès de la source restent applicables.','L’édition F-Droid recevra les mises à jour du moteur avec celles de l’application, sans télécharger séparément un moteur stable ou nightly.','Sommes de contrôle','Interface Windows','Android 7.0 ou version ultérieure. Choisissez l’APK correspondant à l’architecture de votre appareil.','Windows 10/11, 64 bits. Le paquet Store nécessite Windows 10 version 2004 ou ultérieure.','Restez informé','Retrouvez les nouvelles versions de ZenithW, les annonces et les actualités du développement.','Rejoindre Telegram','Suivre les mises à jour sur Telegram'],
 ru: ['Скачать ZenithW','Ваш загрузчик. Ваша платформа. Ваш выбор.','Загрузки','Доступно','Скоро','На проверке','Публикация в магазине ожидается. Скачайте текущую версию с GitHub.','Открыть выпуск','Скачать установщик','Портативный EXE','Копировать','Команда скопирована.','Выделите команду и скопируйте её вручную.','Эта команда станет доступна после одобрения пакета WinGet.','Скачать APK напрямую','Большинство современных телефонов Android','Старые 32-битные устройства Android','Устройства Android x64 и эмуляторы','Возможности и требования','Выберите формат, качество и субтитры, затем управляйте очередью загрузок.','Управляйте сеансами браузера, SponsorBlock, прокси и плейлистами в отдельных разделах настроек.','Загрузки используют подключение вашего устройства. Доступность источника и его условия доступа остаются в силе.','Версия F-Droid будет получать обновления движка вместе с обновлениями приложения, без отдельной загрузки stable или nightly.','Контрольные суммы','Интерфейс Windows','Android 7.0 или новее. Выберите APK для архитектуры вашего устройства.','Windows 10/11, 64 бит. Пакет Store требует Windows 10 версии 2004 или новее.','Будьте в курсе','Новые версии ZenithW, объявления и новости разработки.','Присоединиться к Telegram','Следить за обновлениями в Telegram'],
 vi: ['Tải ZenithW','Trình tải của bạn. Nền tảng của bạn. Lựa chọn của bạn.','Tải xuống','Có sẵn','Sắp ra mắt','Đang xét duyệt','Ứng dụng đang chờ được phát hành trên cửa hàng. Hãy tải phiên bản hiện tại từ GitHub.','Xem bản phát hành','Tải trình cài đặt','EXE di động','Sao chép','Đã sao chép lệnh.','Chọn lệnh và sao chép thủ công.','Lệnh này sẽ dùng được sau khi gói WinGet được phê duyệt.','Tải APK trực tiếp','Hầu hết điện thoại Android hiện đại','Thiết bị Android 32 bit cũ','Thiết bị Android x64 và trình giả lập','Tính năng và yêu cầu','Chọn định dạng, chất lượng và phụ đề, rồi quản lý hàng đợi tải xuống.','Quản lý phiên trình duyệt, SponsorBlock, proxy và danh sách phát trong từng nhóm cài đặt.','Quá trình tải sử dụng kết nối của thiết bị. Khả năng truy cập và điều kiện của nguồn vẫn được áp dụng.','Bản F-Droid sẽ cập nhật công cụ tải cùng với ứng dụng, thay vì tải riêng công cụ stable hoặc nightly.','Mã kiểm tra','Giao diện Windows','Android 7.0 trở lên. Chọn APK phù hợp với kiến trúc thiết bị.','Windows 10/11, 64 bit. Gói Store yêu cầu Windows 10 phiên bản 2004 trở lên.','Theo dõi tin mới','Nhận bản phát hành ZenithW mới nhất, thông báo và tin tức phát triển.','Tham gia Telegram','Theo dõi cập nhật trên Telegram'],
 zh: ['下载 ZenithW','你的下载工具。你的平台。你的选择。','下载','可用','即将推出','审核中','商店版本尚未发布。请从 GitHub 下载当前版本。','查看发行版本','下载安装程序','便携版 EXE','复制','命令已复制。','请选择命令并手动复制。','WinGet 软件包获批后才能使用此命令。','直接下载 APK','大多数现代 Android 手机','较旧的 32 位 Android 设备','Android x64 设备和模拟器','功能和系统要求','选择格式、画质和字幕，然后管理下载队列。','在各自的设置分类中管理浏览器会话、SponsorBlock、代理和播放列表。','下载使用设备的网络连接，仍受源站可用性和访问条件限制。','F-Droid 版本将通过应用更新来更新下载引擎，不会单独下载 stable 或 nightly 引擎。','校验和','Windows 界面','Android 7.0 或更高版本。请选择适合设备架构的 APK。','64 位 Windows 10/11。Store 软件包要求 Windows 10 版本 2004 或更高版本。','关注最新动态','获取最新的 ZenithW 版本、公告和开发动态。','加入 Telegram','在 Telegram 上关注更新'],
 ja: ['ZenithW をダウンロード','あなたのダウンローダー。あなたの環境。あなたの選択。','ダウンロード','利用可能','近日公開','審査中','ストアでの公開を待っています。現在のバージョンは GitHub からダウンロードできます。','リリースを見る','インストーラーをダウンロード','ポータブル EXE','コピー','コマンドをコピーしました。','コマンドを選択して手動でコピーしてください。','このコマンドは WinGet パッケージの承認後に利用できます。','APK を直接ダウンロード','多くの最新 Android スマートフォン','古い 32 ビット Android 端末','Android x64 端末とエミュレーター','機能と動作環境','形式、画質、字幕を選択し、ダウンロードキューを管理できます。','ブラウザーのセッション、SponsorBlock、プロキシ、プレイリストを専用の設定項目で管理できます。','ダウンロードには端末の接続を使用します。配信元の利用可能性とアクセス条件が適用されます。','F-Droid 版のエンジンはアプリの更新とともに更新され、stable や nightly を別途ダウンロードしません。','チェックサム','Windows の画面','Android 7.0 以降。端末のアーキテクチャに合った APK を選択してください。','64 ビット Windows 10/11。Store パッケージには Windows 10 バージョン 2004 以降が必要です。','最新情報をチェック','ZenithW の最新リリース、お知らせ、開発情報を受け取れます。','Telegram に参加','Telegram で更新情報をフォロー']
};
export const downloadCopy = Object.fromEntries(Object.entries(values).map(([lang, list]) => {
  if (list.length !== keys.length) throw new Error(`Downloads copy mismatch: ${lang}`);
  return [lang,Object.fromEntries(keys.map((key,index)=>[key,list[index]]))];
}));

const submissionLabels={tr:'Başvuruyu görüntüle',en:'View submission',de:'Antrag ansehen',fr:'Voir la demande',ru:'Посмотреть заявку',vi:'Xem hồ sơ gửi duyệt',zh:'查看提交申请',ja:'申請内容を見る'};
for(const [lang,label] of Object.entries(submissionLabels))downloadCopy[lang]['View submission']=label;

// Tutorial strings feed the same Downloads catalogs and static translations.
const tutorialKeys = ["Watch Android Tutorial", "Learn how to use the Android app, step by step.", "Android tutorial", "Close tutorial", "ZenithW Android tutorial video", "YouTube loads only when you open the tutorial.", "Watch Tutorial"];
const tutorialCopy = {
  "en": [
    "Watch Android Tutorial",
    "Learn how to use the Android app, step by step.",
    "Android tutorial",
    "Close tutorial",
    "ZenithW Android tutorial video",
    "YouTube loads only when you open the tutorial.",
    "Watch Tutorial"
  ],
  "tr": [
    "Android eğitimini izle",
    "Android uygulamasını adım adım kullanmayı öğren.",
    "Android eğitimi",
    "Eğitimi kapat",
    "ZenithW Android eğitim videosu",
    "YouTube yalnızca eğitimi açtığında yüklenir.",
    "Eğitimi izle"
  ],
  "de": [
    "Android-Anleitung ansehen",
    "Lerne Schritt für Schritt, wie du die Android-App benutzt.",
    "Android-Anleitung",
    "Anleitung schließen",
    "ZenithW Android-Anleitungsvideo",
    "YouTube wird erst geladen, wenn du die Anleitung öffnest.",
    "Anleitung ansehen"
  ],
  "fr": [
    "Voir le tutoriel Android",
    "Apprenez à utiliser l’application Android, étape par étape.",
    "Tutoriel Android",
    "Fermer le tutoriel",
    "Vidéo du tutoriel Android de ZenithW",
    "YouTube se charge uniquement lorsque vous ouvrez le tutoriel.",
    "Voir le tutoriel"
  ],
  "ru": [
    "Смотреть инструкцию для Android",
    "Узнайте, как пользоваться приложением Android, шаг за шагом.",
    "Инструкция для Android",
    "Закрыть инструкцию",
    "Видеоинструкция ZenithW для Android",
    "YouTube загружается только при открытии инструкции.",
    "Смотреть инструкцию"
  ],
  "vi": [
    "Xem hướng dẫn Android",
    "Tìm hiểu cách sử dụng ứng dụng Android từng bước.",
    "Hướng dẫn Android",
    "Đóng hướng dẫn",
    "Video hướng dẫn ZenithW trên Android",
    "YouTube chỉ được tải khi bạn mở hướng dẫn.",
    "Xem hướng dẫn"
  ],
  "zh": [
    "观看 Android 教程",
    "逐步了解如何使用 Android 应用。",
    "Android 教程",
    "关闭教程",
    "ZenithW Android 教程视频",
    "只有打开教程时才会加载 YouTube。",
    "观看教程"
  ],
  "ja": [
    "Android チュートリアルを見る",
    "Android アプリの使い方を順を追って学べます。",
    "Android チュートリアル",
    "チュートリアルを閉じる",
    "ZenithW Android チュートリアル動画",
    "チュートリアルを開いたときだけ YouTube が読み込まれます。",
    "チュートリアルを見る"
  ]
};
for (const [lang, labels] of Object.entries(tutorialCopy)) {
  if (labels.length !== tutorialKeys.length) throw new Error(`Tutorial copy mismatch: ${lang}`);
  tutorialKeys.forEach((key, index) => { downloadCopy[lang][key] = labels[index]; });
}

const hubKeys = ["Your device. Your ZenithW.", "Windows or Android. Free, open source and ad-free.", "Download for Windows", "Download for Android", "Other device options", "Alternative download sources", "New releases, in the loop.", "Follow development and be the first to hear about releases.", "Free. Open source. In your control.", "Choose your platform", "Installation file", "Portable version"];
const hubCopy = {
  "en": [
    "Your device. Your ZenithW.",
    "Windows or Android. Free, open source and ad-free.",
    "Download for Windows",
    "Download for Android",
    "Other device options",
    "Alternative download sources",
    "New releases, in the loop.",
    "Follow development and be the first to hear about releases.",
    "Free. Open source. In your control.",
    "Choose your platform",
    "Installation file",
    "Portable version"
  ],
  "tr": [
    "Senin cihazın. Senin ZenithW’n.",
    "Windows veya Android. Ücretsiz, açık kaynak ve reklamsız.",
    "Windows için indir",
    "Android için indir",
    "Diğer cihaz seçenekleri",
    "Alternatif indirme kaynakları",
    "Yeni sürümlerden haberdar ol.",
    "Geliştirme sürecini takip et, duyuruları ilk sen öğren.",
    "Ücretsiz. Açık kaynak. Senin kontrolünde.",
    "Platformunu seç",
    "Kurulum dosyası",
    "Taşınabilir sürüm"
  ],
  "de": [
    "Dein Gerät. Dein ZenithW.",
    "Windows oder Android. Kostenlos, quelloffen und werbefrei.",
    "Für Windows herunterladen",
    "Für Android herunterladen",
    "Weitere Geräteoptionen",
    "Alternative Downloadquellen",
    "Neue Versionen im Blick.",
    "Verfolge die Entwicklung und erfahre zuerst von neuen Versionen.",
    "Kostenlos. Quelloffen. Unter deiner Kontrolle.",
    "Plattform wählen",
    "Installationsdatei",
    "Portable Version"
  ],
  "fr": [
    "Votre appareil. Votre ZenithW.",
    "Windows ou Android. Gratuit, open source et sans publicité.",
    "Télécharger pour Windows",
    "Télécharger pour Android",
    "Autres options pour votre appareil",
    "Autres sources de téléchargement",
    "Restez au courant des nouvelles versions.",
    "Suivez le développement et découvrez les nouvelles versions en premier.",
    "Gratuit. Open source. Sous votre contrôle.",
    "Choisir votre plateforme",
    "Fichier d’installation",
    "Version portable"
  ],
  "ru": [
    "Ваше устройство. Ваш ZenithW.",
    "Windows или Android. Бесплатно, с открытым кодом и без рекламы.",
    "Скачать для Windows",
    "Скачать для Android",
    "Другие варианты устройств",
    "Другие источники загрузки",
    "Не пропускайте новые версии.",
    "Следите за разработкой и узнавайте о выпусках первыми.",
    "Бесплатно. Открытый код. Под вашим контролем.",
    "Выберите платформу",
    "Установочный файл",
    "Портативная версия"
  ],
  "vi": [
    "Thiết bị của bạn. ZenithW của bạn.",
    "Windows hoặc Android. Miễn phí, mã nguồn mở và không quảng cáo.",
    "Tải cho Windows",
    "Tải cho Android",
    "Tùy chọn thiết bị khác",
    "Nguồn tải thay thế",
    "Theo dõi các phiên bản mới.",
    "Theo dõi quá trình phát triển và nhận tin phiên bản mới đầu tiên.",
    "Miễn phí. Mã nguồn mở. Bạn nắm quyền kiểm soát.",
    "Chọn nền tảng",
    "Tệp cài đặt",
    "Phiên bản di động"
  ],
  "zh": [
    "你的设备。你的 ZenithW。",
    "Windows 或 Android。免费、开源、无广告。",
    "下载 Windows 版",
    "下载 Android 版",
    "其他设备选项",
    "其他下载来源",
    "关注新版本。",
    "关注开发动态，第一时间了解新版本。",
    "免费。开源。由你掌控。",
    "选择平台",
    "安装文件",
    "便携版"
  ],
  "ja": [
    "あなたの端末。あなたの ZenithW。",
    "Windows または Android。無料、オープンソース、広告なし。",
    "Windows 版をダウンロード",
    "Android 版をダウンロード",
    "その他の端末向けオプション",
    "その他のダウンロード元",
    "新しいリリースをチェック。",
    "開発の進捗を追い、新しいリリースをいち早く知ることができます。",
    "無料。オープンソース。あなたがコントロール。",
    "プラットフォームを選択",
    "インストールファイル",
    "ポータブル版"
  ]
};
for (const [lang, labels] of Object.entries(hubCopy)) {
  if (labels.length !== hubKeys.length) throw new Error(`Hub copy mismatch: ${lang}`);
  hubKeys.forEach((key,index) => { downloadCopy[lang][key] = labels[index]; });
}

const hubAuxiliaryCopy = {"tr": ["Marka künyeleri", "Gezinme menüsünü aç"], "en": ["Brand credits", "Open navigation"], "de": ["Markenhinweise", "Navigation öffnen"], "fr": ["Crédits des marques", "Ouvrir la navigation"], "ru": ["Сведения о брендах", "Открыть меню навигации"], "vi": ["Thông tin thương hiệu", "Mở menu điều hướng"], "zh": ["品牌说明", "打开导航菜单"], "ja": ["ブランド表記", "ナビゲーションを開く"]};
for (const [lang,labels] of Object.entries(hubAuxiliaryCopy)) { downloadCopy[lang]['Brand credits']=labels[0]; downloadCopy[lang]['Open navigation']=labels[1]; }

const releaseFeatureKeys = [
  "Windows 10/11, 64-bit. The Microsoft Store package requires Windows 10 version 2004 (build 19041) or newer.",
  "Android 7.0+ (API 24). Select arm64-v8a, armeabi-v7a or x86_64 to match your device.",
  "Queue links and playlists, and prepare new downloads while transfers continue.",
  "Track progress, speed and estimated time, and manage concurrent downloads.",
  "Choose video, audio and subtitle formats, cover art and metadata before saving.",
  "Batch downloads have their own screen. Add up to 50 link rows with the + button.",
  "Select playlist items and adjust quality and formats with dropdown menus.",
  "Use expandable settings for language, browser sessions, SponsorBlock, network and engine updates.",
  "Internet access and enough free storage for your media files are required."
];
const releaseFeatureCopy = {
  "en": [
    "Windows 10/11, 64-bit. The Microsoft Store package requires Windows 10 version 2004 (build 19041) or newer.",
    "Android 7.0+ (API 24). Select arm64-v8a, armeabi-v7a or x86_64 to match your device.",
    "Queue links and playlists, and prepare new downloads while transfers continue.",
    "Track progress, speed and estimated time, and manage concurrent downloads.",
    "Choose video, audio and subtitle formats, cover art and metadata before saving.",
    "Batch downloads have their own screen. Add up to 50 link rows with the + button.",
    "Select playlist items and adjust quality and formats with dropdown menus.",
    "Use expandable settings for language, browser sessions, SponsorBlock, network and engine updates.",
    "Internet access and enough free storage for your media files are required."
  ],
  "tr": [
    "Windows 10/11, 64 bit. Microsoft Store paketi için Windows 10 sürüm 2004 (derleme 19041) veya üzeri gerekir.",
    "Android 7.0+ (API 24). Cihazına uygun arm64-v8a, armeabi-v7a veya x86_64 APK’sını seç.",
    "Bağlantıları ve oynatma listelerini sıraya al; aktarım sürerken yeni indirmeler hazırla.",
    "İlerlemeyi, hızı ve tahmini süreyi takip et; eşzamanlı indirmeleri yönet.",
    "Kaydetmeden önce video, ses ve altyazı biçimlerini, kapak görselini ve medya bilgilerini seç.",
    "Toplu indirme ayrı bir ekranda. + düğmesiyle en fazla 50 bağlantı satırı ekle.",
    "Oynatma listesi öğelerini seç; kaliteyi ve biçimleri açılır menülerden ayarla.",
    "Dil, tarayıcı oturumları, SponsorBlock, bağlantı ve motor güncellemelerini açılır ayarlardan yönet.",
    "İnternet bağlantısı ve medya dosyaların için yeterli boş depolama alanı gerekir."
  ],
  "de": [
    "Windows 10/11, 64 Bit. Das Microsoft-Store-Paket benötigt Windows 10 Version 2004 (Build 19041) oder neuer.",
    "Android 7.0+ (API 24). Wähle die passende APK: arm64-v8a, armeabi-v7a oder x86_64.",
    "Stelle Links und Playlists in die Warteschlange und bereite während laufender Downloads neue vor.",
    "Verfolge Fortschritt, Geschwindigkeit und Restzeit und verwalte gleichzeitige Downloads.",
    "Wähle vor dem Speichern Video-, Audio- und Untertitelformate, Cover und Metadaten.",
    "Mehrfachdownloads haben einen eigenen Bildschirm. Füge mit + bis zu 50 Linkzeilen hinzu.",
    "Wähle Playlist-Einträge sowie Qualität und Formate über Dropdown-Menüs.",
    "Verwalte Sprache, Browsersitzungen, SponsorBlock, Netzwerk und Engine-Updates in aufklappbaren Einstellungen.",
    "Internetzugang und ausreichend freier Speicher für deine Mediendateien sind erforderlich."
  ],
  "fr": [
    "Windows 10/11, 64 bits. Le paquet Microsoft Store nécessite Windows 10 version 2004 (build 19041) ou ultérieure.",
    "Android 7.0+ (API 24). Choisissez l’APK adaptée : arm64-v8a, armeabi-v7a ou x86_64.",
    "Mettez les liens et les playlists en file et préparez de nouveaux téléchargements pendant les transferts.",
    "Suivez la progression, la vitesse et le temps estimé et gérez les téléchargements simultanés.",
    "Choisissez les formats vidéo, audio et de sous-titres, les pochettes et les métadonnées avant l’enregistrement.",
    "Le téléchargement multiple dispose de son propre écran. Ajoutez jusqu’à 50 liens avec le bouton +.",
    "Sélectionnez les éléments de playlist et réglez la qualité et les formats avec les menus déroulants.",
    "Gérez la langue, les sessions du navigateur, SponsorBlock, le réseau et les mises à jour du moteur dans les paramètres dépliables.",
    "Une connexion Internet et suffisamment d’espace libre pour vos fichiers multimédias sont nécessaires."
  ],
  "ru": [
    "Windows 10/11, 64 бит. Для Microsoft Store требуется Windows 10 версии 2004 (сборка 19041) или новее.",
    "Android 7.0+ (API 24). Выберите APK для устройства: arm64-v8a, armeabi-v7a или x86_64.",
    "Добавляйте ссылки и плейлисты в очередь и готовьте новые загрузки во время передачи файлов.",
    "Следите за прогрессом, скоростью и оставшимся временем и управляйте одновременными загрузками.",
    "Перед сохранением выбирайте форматы видео, аудио и субтитров, обложки и метаданные.",
    "Для пакетных загрузок есть отдельный экран. Добавляйте до 50 ссылок кнопкой +.",
    "Выбирайте элементы плейлиста, качество и форматы в раскрывающихся меню.",
    "Управляйте языком, сеансами браузера, SponsorBlock, сетью и обновлениями движка в раскрывающихся настройках.",
    "Необходимы Интернет и достаточно свободного места для медиафайлов."
  ],
  "vi": [
    "Windows 10/11, 64 bit. Gói Microsoft Store yêu cầu Windows 10 phiên bản 2004 (bản dựng 19041) trở lên.",
    "Android 7.0+ (API 24). Chọn APK phù hợp: arm64-v8a, armeabi-v7a hoặc x86_64.",
    "Xếp liên kết và danh sách phát vào hàng đợi, chuẩn bị lượt tải mới khi quá trình truyền vẫn tiếp tục.",
    "Theo dõi tiến độ, tốc độ, thời gian dự kiến và quản lý các lượt tải đồng thời.",
    "Chọn định dạng video, âm thanh, phụ đề, ảnh bìa và siêu dữ liệu trước khi lưu.",
    "Tải hàng loạt có màn hình riêng. Thêm tối đa 50 dòng liên kết bằng nút +.",
    "Chọn mục danh sách phát, chất lượng và định dạng bằng menu thả xuống.",
    "Quản lý ngôn ngữ, phiên trình duyệt, SponsorBlock, mạng và cập nhật công cụ trong cài đặt có thể mở rộng.",
    "Cần kết nối Internet và đủ dung lượng trống cho các tệp đa phương tiện."
  ],
  "zh": [
    "64 位 Windows 10/11。Microsoft Store 软件包要求 Windows 10 版本 2004（内部版本 19041）或更高版本。",
    "Android 7.0+（API 24）。请选择适合设备的 arm64-v8a、armeabi-v7a 或 x86_64 APK。",
    "将链接和播放列表加入队列，并在传输期间准备新的下载。",
    "查看进度、速度和预计时间，并管理并发下载。",
    "保存前选择视频、音频和字幕格式、封面及元数据。",
    "批量下载有独立页面。使用 + 按钮添加最多 50 行链接。",
    "选择播放列表项目，并通过下拉菜单设置画质和格式。",
    "通过可展开设置管理语言、浏览器会话、SponsorBlock、网络和引擎更新。",
    "需要互联网连接，以及足够存放媒体文件的可用空间。"
  ],
  "ja": [
    "64 ビット Windows 10/11。Microsoft Store 版には Windows 10 バージョン 2004（ビルド 19041）以降が必要です。",
    "Android 7.0+（API 24）。端末に合う arm64-v8a、armeabi-v7a、x86_64 の APK を選んでください。",
    "リンクやプレイリストをキューに追加し、転送中も次のダウンロードを準備できます。",
    "進捗、速度、推定残り時間を確認し、同時ダウンロードを管理できます。",
    "保存前に動画・音声・字幕の形式、カバー画像、メタデータを選択できます。",
    "一括ダウンロードは専用画面にあります。+ ボタンで最大 50 行のリンクを追加できます。",
    "プレイリストの項目を選択し、ドロップダウンメニューで画質や形式を設定できます。",
    "展開できる設定で言語、ブラウザーのセッション、SponsorBlock、ネットワーク、エンジン更新を管理できます。",
    "インターネット接続とメディアファイル用の十分な空き容量が必要です。"
  ]
};
for (const [lang, labels] of Object.entries(releaseFeatureCopy)) {
  if (labels.length !== releaseFeatureKeys.length) throw new Error(`Feature copy mismatch: ${lang}`);
  releaseFeatureKeys.forEach((key, index) => { downloadCopy[lang][key] = labels[index]; });
}

// Android 2.3.1 download flow.
const android231Copy = {
  "en": [
    "Track downloads on the home screen with cover art, duration, file size and live progress.",
    "Select playlist items without slowing individual downloads, and return to your previous position in settings."
  ],
  "tr": [
    "İndirmeleri ana ekranda kapak, süre, dosya boyutu ve canlı ilerlemeyle takip et.",
    "Tekli indirmeleri yavaşlatmadan oynatma listesi öğelerini seç; ayarlara döndüğünde kaldığın yerden devam et."
  ],
  "de": [
    "Verfolge Downloads auf dem Startbildschirm mit Titelbild, Dauer, Dateigröße und Live-Fortschritt.",
    "Wähle Playlist-Einträge ohne langsamere Einzeldownloads und kehre zur vorherigen Position in den Einstellungen zurück."
  ],
  "fr": [
    "Suivez les téléchargements sur l’accueil avec miniature, durée, taille du fichier et progression en direct.",
    "Sélectionnez les éléments des listes sans ralentir les téléchargements individuels et retrouvez votre position dans les paramètres."
  ],
  "ru": [
    "Следите за загрузками на главном экране: обложка, длительность, размер файла и текущий прогресс.",
    "Выбирайте элементы плейлиста без замедления отдельных загрузок и возвращайтесь к прежней позиции в настройках."
  ],
  "vi": [
    "Theo dõi tải xuống trên màn hình chính với ảnh bìa, thời lượng, dung lượng và tiến trình trực tiếp.",
    "Chọn mục danh sách phát mà không làm chậm tải đơn lẻ và trở lại vị trí trước đó trong cài đặt."
  ],
  "zh": [
    "在主屏幕查看下载封面、时长、文件大小和实时进度。",
    "选择播放列表项目，不拖慢单个视频下载；返回设置时保留原来的滚动位置。"
  ],
  "ja": [
    "ホーム画面でカバー画像、再生時間、ファイルサイズ、進捗を確認できます。",
    "単体ダウンロードを遅くせずプレイリストの項目を選べます。設定に戻ると前の位置が保持されます。"
  ]
};
const android231Keys = ["Track downloads on the home screen with cover art, duration, file size and live progress.", "Select playlist items without slowing individual downloads, and return to your previous position in settings."];
for (const [lang, labels] of Object.entries(android231Copy)) {
  android231Keys.forEach((key, index) => { downloadCopy[lang][key] = labels[index]; });
}

const android240Copy = {"en": "Open download configuration immediately and see real metadata progressively, with a reusable analysis runtime.", "tr": "İndirme panelini hemen aç; yeniden kullanılan analiz ortamıyla gerçek medya bilgilerini aşamalı gör.", "de": "Die Download-Konfiguration öffnet sofort und zeigt echte Metadaten schrittweise mit wiederverwendbarer Analyseumgebung.", "fr": "Ouvrez immédiatement les options et affichez progressivement les métadonnées réelles grâce au moteur réutilisable.", "ru": "Панель открывается сразу, реальные метаданные появляются постепенно; среда анализа используется повторно.", "vi": "Mở bảng tải xuống ngay và hiển thị dần siêu dữ liệu thực bằng môi trường phân tích tái sử dụng.", "zh": "立即打开下载设置，通过可复用的分析环境逐步显示真实元数据。", "ja": "設定画面をすぐに開き、解析環境を再利用して実際のメタデータを段階的に表示します。"};
for (const [lang, value] of Object.entries(android240Copy)) downloadCopy[lang]["Open download configuration immediately and see real metadata progressively, with a reusable analysis runtime."] = value;


// Uptodown review outcome, shown transparently on the Android download card.
const uptodownStatusKeys = [
  "Uptodown submission rejected",
  "Rejected",
  "Uptodown declined to list ZenithW, citing concerns that the app may be used to download copyrighted or other third-party-protected content.",
  "That description does not reflect what ZenithW is. ZenithW is an open-source media workspace, not a piracy service. Downloading is one part of the project, alongside media conversion, remuxing, audio separation, GIF creation and other media tools. ZenithW does not distribute copyrighted media.",
  "We disagree with this characterization, but we respect Uptodown’s decision and will not appeal it. The Android release remains available directly from GitHub.",
  "Download Android from GitHub Releases"
];
const uptodownStatusCopy = {
  "en": [
    "Uptodown submission rejected",
    "Rejected",
    "Uptodown declined to list ZenithW, citing concerns that the app may be used to download copyrighted or other third-party-protected content.",
    "That description does not reflect what ZenithW is. ZenithW is an open-source media workspace, not a piracy service. Downloading is one part of the project, alongside media conversion, remuxing, audio separation, GIF creation and other media tools. ZenithW does not distribute copyrighted media.",
    "We disagree with this characterization, but we respect Uptodown’s decision and will not appeal it. The Android release remains available directly from GitHub.",
    "Download Android from GitHub Releases"
  ],
  "tr": [
    "Uptodown başvurusu reddedildi",
    "Reddedildi",
    "Uptodown, uygulamanın telif hakkıyla korunan veya üçüncü taraf haklarına tabi içerikleri indirmek için kullanılabileceği endişesiyle ZenithW’yi mağazasında yayımlamayı reddetti.",
    "Bu tanım ZenithW’nin ne olduğunu yansıtmıyor. ZenithW bir korsanlık hizmeti değil, açık kaynaklı bir medya çalışma alanı. İndirme, medya dönüştürme, remux, ses ayırma, GIF oluşturma ve diğer medya araçlarının yanında sunduğumuz özelliklerden yalnızca biri. ZenithW telifli medya dağıtmaz.",
    "Bu nitelendirmeye katılmıyoruz; ancak Uptodown’un kararına saygı duyuyor ve itiraz etmiyoruz. Android sürümü doğrudan GitHub üzerinden indirilebilir.",
    "Android sürümünü GitHub Releases üzerinden indir"
  ],
  "de": [
    "Uptodown-Einreichung abgelehnt",
    "Abgelehnt",
    "Uptodown hat die Veröffentlichung von ZenithW abgelehnt. Als Grund wurden Bedenken genannt, dass die App zum Herunterladen urheberrechtlich geschützter oder anderweitig durch Drittrechte geschützter Inhalte verwendet werden könnte.",
    "Diese Beschreibung entspricht nicht dem Zweck von ZenithW. ZenithW ist kein Pirateriedienst, sondern ein quelloffener Medienarbeitsbereich. Downloads sind nur eine von mehreren Funktionen neben Medienkonvertierung, Remuxing, Audiotrennung, GIF-Erstellung und weiteren Medientools. ZenithW verbreitet keine urheberrechtlich geschützten Medien.",
    "Wir teilen diese Einordnung nicht, respektieren aber die Entscheidung von Uptodown und werden keinen Einspruch einlegen. Die Android-Version bleibt direkt über GitHub verfügbar.",
    "Android-Version über GitHub Releases herunterladen"
  ],
  "fr": [
    "Candidature Uptodown refusée",
    "Refusée",
    "Uptodown a refusé de publier ZenithW, invoquant le risque que l’application puisse servir à télécharger des contenus protégés par le droit d’auteur ou par les droits de tiers.",
    "Cette description ne reflète pas la nature de ZenithW. ZenithW n’est pas un service de piratage, mais un espace de travail multimédia open source. Le téléchargement n’est qu’une fonction parmi d’autres, aux côtés de la conversion, du remux, de la séparation audio, de la création de GIF et d’autres outils multimédias. ZenithW ne distribue pas de médias protégés par le droit d’auteur.",
    "Nous ne partageons pas cette caractérisation, mais respectons la décision d’Uptodown et ne ferons pas appel. La version Android reste disponible directement sur GitHub.",
    "Télécharger Android depuis GitHub Releases"
  ],
  "ru": [
    "Заявка в Uptodown отклонена",
    "Отклонено",
    "Uptodown отказал в публикации ZenithW, сославшись на опасения, что приложение может использоваться для загрузки материалов, защищённых авторским правом или правами третьих лиц.",
    "Это описание не отражает назначение ZenithW. ZenithW — не пиратский сервис, а медиаплатформа с открытым исходным кодом. Загрузка — лишь одна из функций наряду с конвертацией медиа, remux, разделением аудио, созданием GIF и другими инструментами. ZenithW не распространяет материалы, защищённые авторским правом.",
    "Мы не согласны с такой характеристикой, но уважаем решение Uptodown и не будем его обжаловать. Версия для Android по-прежнему доступна напрямую на GitHub.",
    "Скачать Android-версию в GitHub Releases"
  ],
  "vi": [
    "Hồ sơ Uptodown bị từ chối",
    "Bị từ chối",
    "Uptodown đã từ chối phát hành ZenithW, với lý do lo ngại ứng dụng có thể được dùng để tải nội dung có bản quyền hoặc thuộc quyền của bên thứ ba.",
    "Mô tả đó không phản ánh đúng bản chất của ZenithW. ZenithW không phải dịch vụ vi phạm bản quyền mà là một không gian làm việc đa phương tiện mã nguồn mở. Tải xuống chỉ là một trong nhiều tính năng, bên cạnh chuyển đổi phương tiện, remux, tách âm thanh, tạo GIF và các công cụ khác. ZenithW không phân phối nội dung có bản quyền.",
    "Chúng tôi không đồng tình với cách mô tả này, nhưng tôn trọng quyết định của Uptodown và sẽ không kháng nghị. Bản Android vẫn có thể tải trực tiếp từ GitHub.",
    "Tải Android từ GitHub Releases"
  ],
  "zh": [
    "Uptodown 上架申请被拒",
    "已拒绝",
    "Uptodown 拒绝上架 ZenithW，理由是担心该应用可能被用于下载受版权或第三方权利保护的内容。",
    "这一描述并不能代表 ZenithW 的实际定位。ZenithW 不是盗版服务，而是一个开源媒体工作空间。下载只是其中一项功能，此外还提供媒体转换、Remux、音频分离、GIF 制作及其他媒体工具。ZenithW 不分发受版权保护的媒体内容。",
    "我们不同意这一描述，但尊重 Uptodown 的决定，并不会提出申诉。Android 版本仍可直接通过 GitHub 获取。",
    "从 GitHub Releases 下载 Android 版"
  ],
  "ja": [
    "Uptodownへの申請は却下されました",
    "却下",
    "Uptodownは、アプリが著作権または第三者の権利で保護されたコンテンツのダウンロードに使われる可能性への懸念を理由に、ZenithWの掲載を拒否しました。",
    "この説明はZenithWの実態を表していません。ZenithWは海賊版サービスではなく、オープンソースのメディアワークスペースです。ダウンロードは機能の一つにすぎず、メディア変換、リマックス、音声分離、GIF作成などのツールも備えています。ZenithWは著作権で保護されたメディアを配布しません。",
    "この評価には同意しませんが、Uptodownの判断を尊重し、異議申し立ては行いません。Android版は引き続きGitHubから直接入手できます。",
    "GitHub ReleasesからAndroid版をダウンロード"
  ]
};
for (const [lang, labels] of Object.entries(uptodownStatusCopy)) {
  if (labels.length !== uptodownStatusKeys.length) throw new Error(`Uptodown status copy mismatch: ${lang}`);
  uptodownStatusKeys.forEach((key, index) => { downloadCopy[lang][key] = labels[index]; });
}

const linuxCopy510={
'Windows ARM64 installer':['Windows ARM64 kurulum dosyası','Windows ARM64 installer','Windows ARM64-Installationsdatei','Installateur Windows ARM64','Установщик Windows ARM64','Bộ cài Windows ARM64','Windows ARM64 安装程序','Windows ARM64 インストーラー'],
'Linux distros introduction':['ZenithW Linux kurulum paketleri Linux x86_64 sistemleri içindir.','ZenithW Linux installation packages are for x86_64 systems.','Die ZenithW-Installationspakete für Linux sind für x86_64-Systeme.','Les paquets d’installation ZenithW pour Linux sont destinés aux systèmes x86_64.','Установочные пакеты ZenithW для Linux предназначены для систем x86_64.','Gói cài đặt ZenithW Linux dành cho hệ thống x86_64.','ZenithW Linux 安装包适用于 x86_64 系统。','ZenithW Linux インストールパッケージは x86_64 システム向けです。'],
'Supported Linux distributions':['Ubuntu 22.04+, Debian 12+, Fedora 39+ ve Arch/Manjaro rolling','Ubuntu 22.04+, Debian 12+, Fedora 39+, and rolling Arch/Manjaro','Ubuntu 22.04+, Debian 12+, Fedora 39+ sowie Arch/Manjaro Rolling','Ubuntu 22.04+, Debian 12+, Fedora 39+ et Arch/Manjaro en publication continue','Ubuntu 22.04+, Debian 12+, Fedora 39+, а также актуальные Arch/Manjaro','Ubuntu 22.04+, Debian 12+, Fedora 39+ và Arch/Manjaro cập nhật liên tục','Ubuntu 22.04+、Debian 12+、Fedora 39+ 及滚动更新的 Arch/Manjaro','Ubuntu 22.04+、Debian 12+、Fedora 39+、ローリング更新の Arch/Manjaro'],
'Linux runtime requirements':['GTK3 ve WebKitGTK 4.1 çalışma zamanı, FFmpeg ve aria2 gerekir.','GTK3 and WebKitGTK 4.1 runtime dependencies, FFmpeg and aria2 are required.','GTK3- und WebKitGTK-4.1-Laufzeitabhängigkeiten, FFmpeg und aria2 sind erforderlich.','Les dépendances d’exécution GTK3 et WebKitGTK 4.1, FFmpeg et aria2 sont requis.','Требуются зависимости среды GTK3 и WebKitGTK 4.1, FFmpeg и aria2.','Cần các thư viện GTK3 và WebKitGTK 4.1, FFmpeg và aria2.','需要 GTK3 与 WebKitGTK 4.1 运行时依赖、FFmpeg 和 aria2。','GTK3 と WebKitGTK 4.1 の実行時依存関係、FFmpeg、aria2 が必要です。']};
const langs=['tr','en','de','fr','ru','vi','zh','ja'];
for(const [key,labels] of Object.entries(linuxCopy510)) langs.forEach((lang,i)=>downloadCopy[lang][key]=labels[i]);

const linuxChannelLocales = ['tr', 'en', 'de', 'fr', 'ru', 'vi', 'zh', 'ja', 'es', 'az', 'hi', 'pt-BR'];
const linuxChannelCopy = {
  "Cloudsmith packages": [
    "Cloudsmith paket deposu",
    "Cloudsmith package repository",
    "Cloudsmith-Paketrepository",
    "Dépôt de paquets Cloudsmith",
    "Репозиторий пакетов Cloudsmith",
    "Kho gói Cloudsmith",
    "Cloudsmith 软件包仓库",
    "Cloudsmith パッケージリポジトリ",
    "Repositorio de paquetes de Cloudsmith",
    "Cloudsmith paket deposu",
    "Cloudsmith पैकेज रिपॉज़िटरी",
    "Repositório de pacotes do Cloudsmith"
  ],
  "Cloudsmith targets": [
    "Cloudsmith deposunda Debian 13 (DEB) ve Fedora 43 (RPM) için x86_64 paketleri var.",
    "The Cloudsmith repository hosts x86_64 packages for Debian 13 (DEB) and Fedora 43 (RPM).",
    "Das Cloudsmith-Repository enthält x86_64-Pakete für Debian 13 (DEB) und Fedora 43 (RPM).",
    "Le dépôt Cloudsmith propose les paquets x86_64 pour Debian 13 (DEB) et Fedora 43 (RPM).",
    "В репозитории Cloudsmith доступны пакеты x86_64 для Debian 13 (DEB) и Fedora 43 (RPM).",
    "Kho Cloudsmith cung cấp gói x86_64 cho Debian 13 (DEB) và Fedora 43 (RPM).",
    "Cloudsmith 仓库提供适用于 Debian 13（DEB）和 Fedora 43（RPM）的 x86_64 软件包。",
    "Cloudsmith リポジトリでは Debian 13（DEB）と Fedora 43（RPM）用の x86_64 パッケージを配布しています。",
    "El repositorio de Cloudsmith ofrece los paquetes x86_64 para Debian 13 (DEB) y Fedora 43 (RPM).",
    "Cloudsmith deposunda Debian 13 (DEB) və Fedora 43 (RPM) üçün x86_64 paketləri var.",
    "Cloudsmith रिपॉज़िटरी में Debian 13 (DEB) और Fedora 43 (RPM) के लिए x86_64 पैकेज उपलब्ध हैं।",
    "O repositório do Cloudsmith oferece os pacotes x86_64 para Debian 13 (DEB) e Fedora 43 (RPM)."
  ],
  "Linux 510 compatibility": [
    "DEB paketi glibc 2.39 veya üstünü gerektirir ve Debian 12’de çalışmaz. Fedora 43’te RPM’i kurmadan önce FFmpeg için RPM Fusion Free deposunu etkinleştir.",
    "The DEB requires glibc 2.39 or later and does not run on Debian 12. On Fedora 43, enable RPM Fusion Free for FFmpeg before installing the RPM.",
    "Das DEB benötigt glibc 2.39 oder neuer und läuft nicht unter Debian 12. Aktiviere unter Fedora 43 vor der RPM-Installation RPM Fusion Free für FFmpeg.",
    "Le DEB nécessite glibc 2.39 ou une version ultérieure et ne fonctionne pas sous Debian 12. Sur Fedora 43, activez RPM Fusion Free pour FFmpeg avant d’installer le RPM.",
    "Для DEB нужна glibc 2.39 или новее. В Debian 12 приложение не запускается. В Fedora 43 перед установкой RPM подключите RPM Fusion Free для FFmpeg.",
    "Gói DEB cần glibc 2.39 trở lên và không chạy trên Debian 12. Trên Fedora 43, hãy bật kho RPM Fusion Free để có FFmpeg trước khi cài RPM.",
    "DEB 需要 glibc 2.39 或更高版本，无法在 Debian 12 上运行。在 Fedora 43 上安装 RPM 前，请启用 RPM Fusion Free 以获取 FFmpeg。",
    "DEB には glibc 2.39 以降が必要で、Debian 12 では動作しません。Fedora 43 では RPM のインストール前に FFmpeg 用の RPM Fusion Free を有効にしてください。",
    "El DEB requiere glibc 2.39 o posterior y no funciona en Debian 12. En Fedora 43, habilita RPM Fusion Free para FFmpeg antes de instalar el RPM.",
    "DEB paketi glibc 2.39 və ya daha yeni versiya tələb edir və Debian 12-də işləmir. Fedora 43-də RPM-i quraşdırmazdan əvvəl FFmpeg üçün RPM Fusion Free deposunu aktiv et.",
    "DEB पैकेज को glibc 2.39 या बाद का संस्करण चाहिए और यह Debian 12 पर नहीं चलता। Fedora 43 पर RPM इंस्टॉल करने से पहले FFmpeg के लिए RPM Fusion Free चालू करें।",
    "O DEB exige glibc 2.39 ou posterior e não funciona no Debian 12. No Fedora 43, habilite o RPM Fusion Free para o FFmpeg antes de instalar o RPM."
  ],
  "Enable RPM Fusion Free": [
    "RPM Fusion Free kurulum rehberi",
    "RPM Fusion Free setup guide",
    "RPM Fusion Free einrichten",
    "Guide de configuration de RPM Fusion Free",
    "Настройка RPM Fusion Free",
    "Hướng dẫn cài RPM Fusion Free",
    "RPM Fusion Free 配置指南",
    "RPM Fusion Free の設定ガイド",
    "Guía de configuración de RPM Fusion Free",
    "RPM Fusion Free quraşdırma bələdçisi",
    "RPM Fusion Free सेटअप गाइड",
    "Guia de configuração do RPM Fusion Free"
  ],
  "Open Cloudsmith repository": [
    "Cloudsmith deposunu aç",
    "Open Cloudsmith repository",
    "Cloudsmith-Repository öffnen",
    "Ouvrir le dépôt Cloudsmith",
    "Открыть репозиторий Cloudsmith",
    "Mở kho Cloudsmith",
    "打开 Cloudsmith 仓库",
    "Cloudsmith リポジトリを開く",
    "Abrir el repositorio de Cloudsmith",
    "Cloudsmith deposunu aç",
    "Cloudsmith रिपॉज़िटरी खोलें",
    "Abrir o repositório no Cloudsmith"
  ],
  "Install on Arch Linux": [
    "Arch Linux’ta kurulum",
    "Install on Arch Linux",
    "Installation unter Arch Linux",
    "Installer sur Arch Linux",
    "Установка в Arch Linux",
    "Cài đặt trên Arch Linux",
    "在 Arch Linux 上安装",
    "Arch Linux にインストール",
    "Instalar en Arch Linux",
    "Arch Linux-da quraşdırma",
    "Arch Linux पर इंस्टॉल करें",
    "Instalar no Arch Linux"
  ],
  "Arch recipe instructions": [
    "Git ve base-devel kuruluysa komutları normal kullanıcı hesabıyla çalıştır. Tarif, resmî DEB’in özetini doğrular ve zenithw-bin paketini hazırlar.",
    "With Git and base-devel installed, run these commands as a regular user. The recipe verifies the official DEB checksum and builds zenithw-bin.",
    "Wenn Git und base-devel installiert sind, führe diese Befehle als normaler Benutzer aus. Das Rezept prüft die Prüfsumme der offiziellen DEB-Datei und baut zenithw-bin.",
    "Après avoir installé Git et base-devel, exécutez ces commandes avec votre compte habituel. La recette vérifie la somme de contrôle du DEB officiel et construit zenithw-bin.",
    "Установите Git и base-devel, затем выполните команды от обычного пользователя. Рецепт проверяет контрольную сумму официального DEB и собирает zenithw-bin.",
    "Cài Git và base-devel, rồi chạy các lệnh dưới đây bằng tài khoản thường. Công thức kiểm tra mã băm của tệp DEB chính thức và tạo gói zenithw-bin.",
    "安装 Git 和 base-devel 后，以普通用户身份运行以下命令。构建脚本将校验官方 DEB 的校验和并生成 zenithw-bin。",
    "Git と base-devel を入れた状態で、一般ユーザーとして以下を実行してください。公式 DEB のチェックサムを検証し、zenithw-bin を作成します。",
    "Con Git y base-devel instalados, ejecuta estos comandos como usuario normal. La receta verifica la suma de comprobación del DEB oficial y genera zenithw-bin.",
    "Git və base-devel quraşdırılıbsa, əmrləri adi istifadəçi hesabı ilə icra et. Tarif rəsmi DEB faylının yoxlama cəmini təsdiqləyir və zenithw-bin paketini hazırlayır.",
    "Git और base-devel इंस्टॉल होने पर ये कमांड सामान्य उपयोगकर्ता के रूप में चलाएँ। रेसिपी आधिकारिक DEB का चेकसम सत्यापित करके zenithw-bin बनाती है।",
    "Com Git e base-devel instalados, execute os comandos como usuário comum. A receita verifica a soma de verificação do DEB oficial e gera o pacote zenithw-bin."
  ],
  "View Arch recipe on GitHub": [
    "Arch tarifini GitHub’da aç",
    "View Arch recipe on GitHub",
    "Arch-Rezept auf GitHub ansehen",
    "Voir la recette Arch sur GitHub",
    "Посмотреть рецепт Arch на GitHub",
    "Xem công thức Arch trên GitHub",
    "在 GitHub 上查看 Arch 构建脚本",
    "Arch のビルドレシピを GitHub で見る",
    "Ver la receta de Arch en GitHub",
    "Arch tarifini GitHub-da aç",
    "GitHub पर Arch रेसिपी देखें",
    "Ver a receita para Arch no GitHub"
  ],
  "Install from Cloudsmith": [
    "Cloudsmith deposundan kurulum",
    "Install from the Cloudsmith repository",
    "Aus dem Cloudsmith-Repository installieren",
    "Installer depuis le dépôt Cloudsmith",
    "Установка из репозитория Cloudsmith",
    "Cài đặt từ kho Cloudsmith",
    "从 Cloudsmith 软件源安装",
    "Cloudsmith リポジトリからインストール",
    "Instalar desde el repositorio de Cloudsmith",
    "Cloudsmith deposundan quraşdırma",
    "Cloudsmith रिपॉज़िटरी से इंस्टॉल करें",
    "Instalar pelo repositório do Cloudsmith"
  ],
  "Run the commands for your distribution": [
    "Dağıtımına uygun komutları sırayla çalıştır. Fedora’da FFmpeg için önce RPM Fusion Free deposu etkinleştirilir.",
    "Run the commands for your distribution in order. On Fedora, enable RPM Fusion Free first to provide FFmpeg.",
    "Führe die Befehle für deine Distribution der Reihe nach aus. Aktiviere unter Fedora zuerst RPM Fusion Free für FFmpeg.",
    "Exécutez les commandes de votre distribution dans l’ordre. Sous Fedora, activez d’abord RPM Fusion Free pour FFmpeg.",
    "Выполните команды для своего дистрибутива по порядку. В Fedora сначала подключите RPM Fusion Free для FFmpeg.",
    "Chạy lần lượt các lệnh phù hợp với bản phân phối của bạn. Trên Fedora, hãy bật RPM Fusion Free trước để có FFmpeg.",
    "按顺序运行适用于你所用发行版的命令。在 Fedora 上，请先启用 RPM Fusion Free 以获取 FFmpeg。",
    "使用しているディストリビューションのコマンドを順番に実行してください。Fedora では、FFmpeg 用に先に RPM Fusion Free を有効にします。",
    "Ejecuta los comandos de tu distribución en orden. En Fedora, habilita primero RPM Fusion Free para instalar FFmpeg.",
    "İstifadə etdiyin distributivə uyğun əmrləri ardıcıllıqla icra et. Fedora-da FFmpeg üçün əvvəlcə RPM Fusion Free deposunu aktivləşdir.",
    "अपने Linux वितरण के कमांड क्रम से चलाएँ। Fedora पर FFmpeg के लिए पहले RPM Fusion Free चालू करें।",
    "Execute os comandos da sua distribuição na ordem indicada. No Fedora, habilite primeiro o RPM Fusion Free para instalar o FFmpeg."
  ]
};
for (const [key, labels] of Object.entries(linuxChannelCopy)) {
  if (labels.length !== linuxChannelLocales.length) throw new Error(`Linux channel copy mismatch: ${key}`);
  linuxChannelLocales.forEach((locale, index) => {
    (downloadCopy[locale] ??= {})[key] = labels[index];
  });
}

const currentAppFeatures = {
  "tr": [
    "Yerel dosyaları Remux ile yeniden kodlamadan taşı, video ve sesi dönüştür, görselleri boyutlandır veya PNG, JPEG ve WebP olarak dışa aktar.",
    "Kırpma, altyazı ve SponsorBlock seçeneklerini kullan. Yerel geçmişi, indirme profillerini, dosya adlarını ve bildirimleri yönet.",
    "Windows’ta Microsoft Edge WebView2 gerekir. x64 ve ARM64 kurulumları ayrıdır. ARM64 sürümündeki x64 medya araçları emülasyon kullanır.",
    "YouTube, Windows, Linux ve Android uygulamalarında kullanılabilir. Yaş doğrulaması veya oturum gerektiren içerikler çerezsiz indirilemeyebilir. Uygun oturum, erişim iznin olan içeriklerde kullanılabilir. Sonuç kaynağa, ağa ve oturuma göre değişebilir.",
    "Video ve ses biçimini, kaliteyi ve indirme profilini seç. Tarayıcı oturumlarını desteklenen kaynaklar için ve dosya adı tercihlerini Ayarlar’dan yönet."
  ],
  "en": [
    "Remux local files without re-encoding, convert video and audio, and resize or export images as PNG, JPEG and WebP.",
    "Use trimming, subtitles and SponsorBlock options. Manage local history, download profiles, filenames and notifications.",
    "Windows requires Microsoft Edge WebView2. The x64 and ARM64 installers are separate. The ARM64 edition uses emulation for x64 media tools.",
    "YouTube downloads are available in the Windows, Linux and Android apps. Age verification or sign-in may require session cookies. Use an eligible session for content you have permission to access. Results vary by source, network and session.",
    "Choose video and audio formats, quality and download profiles. Manage browser sessions for supported sources and filename preferences in Settings."
  ],
  "de": [
    "Packe lokale Dateien mit Remux ohne Neukodierung um, konvertiere Video und Audio und ändere die Bildgröße oder exportiere als PNG, JPEG und WebP.",
    "Nutze Zuschnitt, Untertitel und SponsorBlock. Verwalte lokalen Verlauf, Downloadprofile, Dateinamen und Benachrichtigungen.",
    "Windows benötigt Microsoft Edge WebView2. Es gibt getrennte Installationspakete für x64 und ARM64. Die ARM64-Version emuliert die x64-Medienwerkzeuge.",
    "YouTube-Downloads sind in den Apps für Windows, Linux und Android verfügbar. Eine Altersprüfung oder Anmeldung kann Sitzungscookies erfordern. Nutze eine passende Sitzung für Inhalte, auf die du zugreifen darfst. Die Ergebnisse hängen von Quelle, Netzwerk und Sitzung ab.",
    "Wähle Video- und Audioformat, Qualität und Downloadprofil. Verwalte Browsersitzungen für unterstützte Quellen und Dateinamen in den Einstellungen."
  ],
  "fr": [
    "Utilisez Remux pour changer de conteneur sans réencodage, convertissez l’audio et la vidéo et redimensionnez ou exportez vos images en PNG, JPEG et WebP.",
    "Utilisez les options de découpe, de sous-titres et de SponsorBlock. Gérez l’historique local, les profils de téléchargement, les noms de fichiers et les notifications.",
    "Windows nécessite Microsoft Edge WebView2. Les installateurs x64 et ARM64 sont distincts. Sur ARM64, les outils multimédias x64 utilisent l’émulation.",
    "Le téléchargement YouTube est disponible dans les applications Windows, Linux et Android. La vérification de l’âge ou la connexion peut exiger des cookies de session. Utilisez une session autorisée pour les contenus auxquels vous avez accès. Les résultats varient selon la source, le réseau et la session.",
    "Choisissez les formats vidéo et audio, la qualité et le profil de téléchargement. Gérez les sessions de navigateur des sources prises en charge et les noms de fichiers dans les paramètres."
  ],
  "ru": [
    "Перепаковывайте локальные файлы без перекодирования, конвертируйте видео и аудио, меняйте размер изображений и экспортируйте в PNG, JPEG и WebP.",
    "Обрезайте медиа, используйте субтитры и SponsorBlock. Управляйте локальной историей, профилями загрузки, именами файлов и уведомлениями.",
    "Для Windows нужен Microsoft Edge WebView2. Для x64 и ARM64 используются отдельные установщики. В версии ARM64 медиаинструменты x64 работают через эмуляцию.",
    "Загрузка с YouTube доступна в приложениях для Windows, Linux и Android. Проверка возраста или вход могут требовать файлов cookie сеанса. Используйте подходящий сеанс для контента, к которому у вас есть доступ. Результат зависит от источника, сети и сеанса.",
    "Выбирайте форматы видео и аудио, качество и профиль загрузки. Управляйте сеансами для поддерживаемых источников и именами файлов в настройках."
  ],
  "vi": [
    "Dùng Remux để đổi vùng chứa mà không mã hóa lại, chuyển đổi video và âm thanh, đổi kích thước hoặc xuất ảnh PNG, JPEG và WebP.",
    "Dùng các tùy chọn cắt, phụ đề và SponsorBlock. Quản lý lịch sử cục bộ, cấu hình tải, tên tệp và thông báo.",
    "Windows cần Microsoft Edge WebView2. Bộ cài x64 và ARM64 tách riêng. Phiên bản ARM64 dùng giả lập cho các công cụ đa phương tiện x64.",
    "Các ứng dụng Windows, Linux và Android hỗ trợ tải từ YouTube. Nội dung yêu cầu xác minh tuổi hoặc đăng nhập có thể cần cookie phiên. Hãy dùng phiên hợp lệ cho nội dung bạn được phép truy cập. Kết quả tùy nguồn, mạng và phiên.",
    "Chọn định dạng video và âm thanh, chất lượng và cấu hình tải. Quản lý phiên trình duyệt cho nguồn được hỗ trợ và tên tệp trong Cài đặt."
  ],
  "zh": [
    "使用 Remux 无需重新编码即可更换文件容器，也可转换音视频、调整图片大小，或将图片导出为 PNG、JPEG 和 WebP。",
    "使用裁剪、字幕和 SponsorBlock 选项，管理本地历史、下载配置、文件名和通知。",
    "Windows 需要 Microsoft Edge WebView2。x64 和 ARM64 使用不同的安装程序。ARM64 版通过模拟运行 x64 媒体工具。",
    "Windows、Linux 和 Android 应用支持 YouTube 下载。需要验证年龄或登录的内容可能需要会话 Cookie。请使用有效会话访问获准访问的内容。结果取决于来源、网络和会话。",
    "选择音视频格式、质量和下载配置。在设置中管理支持来源的浏览器会话和文件名偏好。"
  ],
  "ja": [
    "Remux で再エンコードせずにコンテナを変更し、動画や音声を変換できます。画像のリサイズと PNG、JPEG、WebP 形式での書き出しにも対応します。",
    "トリミング、字幕、SponsorBlock の設定を利用できます。ローカル履歴、ダウンロードプロファイル、ファイル名、通知も管理できます。",
    "Windows では Microsoft Edge WebView2 が必要です。x64 と ARM64 のインストーラーは別です。ARM64 版では x64 のメディアツールをエミュレーションで実行します。",
    "Windows、Linux、Android アプリで YouTube からダウンロードできます。年齢確認やログインにはセッション Cookie が必要な場合があります。アクセス権のあるコンテンツに対して有効なセッションを使ってください。結果は配信元、ネットワーク、セッションによって異なります。",
    "動画・音声の形式、品質、ダウンロードプロファイルを選べます。対応サイトのブラウザーセッションとファイル名は設定から管理できます。"
  ],
  "es": [
    "Usa Remux sin recodificar, convierte vídeo y audio, y cambia el tamaño o exporta imágenes en PNG, JPEG y WebP.",
    "Usa las opciones de recorte, subtítulos y SponsorBlock. Gestiona el historial local, los perfiles de descarga, los nombres de archivo y las notificaciones.",
    "Windows requiere Microsoft Edge WebView2. Los instaladores x64 y ARM64 son independientes. En ARM64, las herramientas multimedia x64 se ejecutan mediante emulación.",
    "Las descargas de YouTube están disponibles en las aplicaciones para Windows, Linux y Android. La verificación de edad o el inicio de sesión pueden requerir cookies de sesión. Usa una sesión válida para contenido al que tengas permiso de acceso. Los resultados dependen de la fuente, la red y la sesión.",
    "Elige los formatos de vídeo y audio, la calidad y el perfil de descarga. Gestiona las sesiones del navegador de fuentes compatibles y los nombres de archivo en Ajustes."
  ],
  "az": [
    "Yerli faylları Remux ilə yenidən kodlamadan köçür, video və səsi çevir, şəkillərin ölçüsünü dəyiş və ya PNG, JPEG və WebP kimi ixrac et.",
    "Kəsmə, altyazı və SponsorBlock seçimlərindən istifadə et. Yerli tarixçəni, endirmə profillərini, fayl adlarını və bildirişləri idarə et.",
    "Windows üçün Microsoft Edge WebView2 lazımdır. x64 və ARM64 quraşdırıcıları ayrıdır. ARM64 versiyasında x64 media alətləri emulyasiya ilə işləyir.",
    "YouTube endirmələri Windows, Linux və Android tətbiqlərində mövcuddur. Yaş təsdiqi və ya giriş üçün sessiya kukiləri tələb oluna bilər. İcazən olan məzmun üçün uyğun sessiyadan istifadə et. Nəticə mənbə, şəbəkə və sessiyadan asılıdır.",
    "Video və səs formatını, keyfiyyəti və endirmə profilini seç. Dəstəklənən mənbələr üçün brauzer sessiyalarını və fayl adlarını Ayarlardan idarə et."
  ],
  "hi": [
    "Remux से स्थानीय फ़ाइलों का कंटेनर बिना दोबारा एन्कोड किए बदलें, वीडियो और ऑडियो कन्वर्ट करें और इमेज का आकार बदलें या PNG, JPEG और WebP में सेव करें।",
    "ट्रिमिंग, सबटाइटल और SponsorBlock विकल्प इस्तेमाल करें। स्थानीय इतिहास, डाउनलोड प्रोफ़ाइल, फ़ाइल के नाम और सूचनाएँ संभालें।",
    "Windows पर Microsoft Edge WebView2 चाहिए। x64 और ARM64 के अलग इंस्टॉलर हैं। ARM64 संस्करण में x64 मीडिया टूल एमुलेशन से चलते हैं।",
    "YouTube डाउनलोड Windows, Linux और Android ऐप में उपलब्ध हैं। उम्र की पुष्टि या साइन-इन वाले वीडियो के लिए सेशन कुकी की ज़रूरत हो सकती है। जिस सामग्री को देखने की अनुमति है उसके लिए वैध सेशन इस्तेमाल करें। परिणाम स्रोत, नेटवर्क और सेशन पर निर्भर करते हैं।",
    "वीडियो और ऑडियो फ़ॉर्मैट, क्वालिटी और डाउनलोड प्रोफ़ाइल चुनें। समर्थित स्रोतों के ब्राउज़र सेशन और फ़ाइल के नाम सेटिंग में संभालें।"
  ],
  "pt-BR": [
    "Use Remux para trocar o contêiner sem recodificar, converta vídeo e áudio e redimensione ou exporte imagens em PNG, JPEG e WebP.",
    "Use as opções de corte, legendas e SponsorBlock. Gerencie o histórico local, os perfis de download, os nomes dos arquivos e as notificações.",
    "O Windows requer o Microsoft Edge WebView2. Os instaladores x64 e ARM64 são separados. A edição ARM64 usa emulação para as ferramentas de mídia x64.",
    "Os downloads do YouTube estão disponíveis nos aplicativos para Windows, Linux e Android. A verificação de idade ou o login pode exigir cookies de sessão. Use uma sessão válida para conteúdo que você tem permissão para acessar. Os resultados dependem da fonte, da rede e da sessão.",
    "Escolha os formatos de vídeo e áudio, a qualidade e o perfil de download. Gerencie as sessões de navegador para fontes compatíveis e os nomes de arquivos nas Configurações."
  ]
};
for (const [locale, items] of Object.entries(currentAppFeatures)) {
  currentAppFeatures.en.forEach((key, index) => { downloadCopy[locale][key] = items[index]; });
}
downloadCopy.id = {
  "Download ZenithW": "Unduh ZenithW",
  "Your downloader. Your platform. Your choice.": "Pengunduh Anda. Platform Anda. Pilihan Anda.",
  "Downloads": "Unduhan",
  "Available": "Tersedia",
  "Coming Soon": "Segera hadir",
  "Under Review": "Sedang ditinjau",
  "Store publication is pending. Download the current release from GitHub.": "Publikasi di toko aplikasi masih tertunda. Unduh versi terbaru dari GitHub.",
  "View release": "Lihat rilis",
  "Download installer": "Unduh penginstal",
  "Portable EXE": "EXE portabel",
  "Copy": "Salin",
  "Command copied.": "Perintah disalin.",
  "Select the command and copy it manually.": "Pilih perintah dan salin secara manual.",
  "This command will be available after the WinGet package is approved.": "Perintah ini akan tersedia setelah paket WinGet disetujui.",
  "Direct APK download": "Unduh APK langsung",
  "Most modern Android phones": "Sebagian besar ponsel Android modern",
  "Older 32-bit Android devices": "Perangkat Android 32-bit lama",
  "Android x64 devices and emulators": "Perangkat Android x64 dan emulator",
  "Features and requirements": "Fitur dan persyaratan",
  "Choose format and quality, queue downloads, and select subtitles before saving.": "Pilih format dan kualitas, tambahkan unduhan ke antrean, lalu pilih subtitel sebelum menyimpan.",
  "Manage browser sessions, SponsorBlock, proxies and playlist preferences in separate settings categories.": "Kelola sesi peramban, SponsorBlock, proxy dan preferensi daftar putar dalam kategori pengaturan terpisah.",
  "Downloads use your device’s connection. Source availability and access conditions still apply.": "Unduhan menggunakan sambungan perangkat Anda. Ketersediaan sumber dan kondisi akses masih berlaku.",
  "The F-Droid edition will receive engine updates through app releases, instead of downloading stable or nightly engines separately.": "Edisi F-Droid akan menerima pembaruan mesin melalui aplikasi rilis, bukannya mengunduh stabil atau mesin malam secara terpisah.",
  "Checksums": "Checksums",
  "Windows interface": "Antarmuka Windows",
  "Android 7.0 or newer. Select the APK matching your device architecture.": "Android 7.0 atau lebih baru. Pilih APK yang cocok dengan arsitektur perangkat Anda.",
  "Windows 10/11, 64-bit. The Store package requires Windows 10 version 2004 or newer.": "Jendela 10/11, 64-sedikit. Paket Toko memerlukan Windows 10 versi 2004 atau yang lebih baru.",
  "Stay Updated": "Terus ikuti kabar terbaru",
  "Get the latest ZenithW releases, announcements and development updates.": "Dapatkan informasi tentang rilis ZenithW terbaru, pengumuman, dan perkembangan proyek.",
  "Join Telegram": "Gabung ke Telegram",
  "Follow updates on Telegram": "Ikuti kabar terbaru di Telegram",
  "View submission": "Lihat pengajuan",
  "Watch Android Tutorial": "Tonton tutorial Android",
  "Learn how to use the Android app, step by step.": "Pelajari cara menggunakan aplikasi Android langkah demi langkah.",
  "Android tutorial": "Tutorial Android",
  "Close tutorial": "Tutup tutorial",
  "ZenithW Android tutorial video": "Video tutorial ZenithW untuk Android",
  "YouTube loads only when you open the tutorial.": "YouTube hanya dimuat saat Anda membuka tutorial.",
  "Watch Tutorial": "Tonton tutorial",
  "Your device. Your ZenithW.": "Perangkat Anda. ZenithW Anda.",
  "Windows or Android. Free, open source and ad-free.": "Windows atau Android. Gratis dan bersumber terbuka.",
  "Download for Windows": "Unduh untuk Windows",
  "Download for Android": "Unduh untuk Android",
  "Other device options": "Pilihan perangkat lain",
  "Alternative download sources": "Sumber unduhan alternatif",
  "New releases, in the loop.": "Ikuti kabar rilis terbaru",
  "Follow development and be the first to hear about releases.": "Ikuti perkembangan dan menjadi yang pertama mendengar tentang rilis.",
  "Free. Open source. In your control.": "Bebas. Open source. Dalam kendalimu.",
  "Choose your platform": "Pilih platform Anda",
  "Installation file": "Berkas instalasi",
  "Portable version": "Versi portabel",
  "Brand credits": "Kredit merek",
  "Open navigation": "Buka navigasi",
  "Windows 10/11, 64-bit. The Microsoft Store package requires Windows 10 version 2004 (build 19041) or newer.": "Jendela 10/11, 64-sedikit. Paket Microsoft Store memerlukan Windows 10 versi 2004 (buat 19041) atau yang lebih baru.",
  "Android 7.0+ (API 24). Select arm64-v8a, armeabi-v7a or x86_64 to match your device.": "Android 7.0 + (API 24). Pilih arm64-v8a, armeabi-v7a atau x861f 64 untuk mencocokkan perangkat Anda.",
  "Queue links and playlists, and prepare new downloads while transfers continue.": "Antrikan tautan dan daftar putar, dan siapkan pengunduhan baru saat transfer dilanjutkan.",
  "Track progress, speed and estimated time, and manage concurrent downloads.": "Melacak kemajuan, kecepatan dan perkiraan waktu, dan mengelola pengunduhan yang kontan.",
  "Choose video, audio and subtitle formats, cover art and metadata before saving.": "Pilih format video, audio, dan subjudul, sampul seni dan metadata sebelum menyimpan.",
  "Batch downloads have their own screen. Add up to 50 link rows with the + button.": "Batch download memiliki layar mereka sendiri. Tambahkan hingga 50 baris link dengan tombol +.",
  "Select playlist items and adjust quality and formats with dropdown menus.": "Pilih item playlist dan menyesuaikan kualitas dan format dengan menu dropdown.",
  "Use expandable settings for language, browser sessions, SponsorBlock, network and engine updates.": "Gunakan pengaturan yang dapat diekspor untuk bahasa, sesi peramban, Blok SponsorBlock, jaringan dan pemutakhiran mesin.",
  "Internet access and enough free storage for your media files are required.": "Akses Internet dan penyimpanan gratis cukup untuk berkas media Anda diperlukan.",
  "Track downloads on the home screen with cover art, duration, file size and live progress.": "Lacak pengunduhan pada layar rumah dengan gambar sampul, durasi, ukuran berkas dan proses hidup.",
  "Select playlist items without slowing individual downloads, and return to your previous position in settings.": "Pilih butir playlist tanpa memperlambat unduhan individu, dan kembali ke posisi sebelumnya dalam pengaturan.",
  "Open download configuration immediately and see real metadata progressively, with a reusable analysis runtime.": "Buka konfigurasi download segera dan lihat metadata nyata secara progresif, dengan analisis recable waktu jalan.",
  "Uptodown submission rejected": "Isian uptodown ditolak",
  "Rejected": "Ditolak",
  "Uptodown declined to list ZenithW, citing concerns that the app may be used to download copyrighted or other third-party-protected content.": "Uptodown menolak untuk daftar ZenithW, mengutip keprihatinan bahwa aplikasi dapat digunakan untuk mengunduh hak cipta atau ketiga lainnya-partai-isi yang dilindungi.",
  "That description does not reflect what ZenithW is. ZenithW is an open-source media workspace, not a piracy service. Downloading is one part of the project, alongside media conversion, remuxing, audio separation, GIF creation and other media tools. ZenithW does not distribute copyrighted media.": "Deskripsi itu tidak mencerminkan apa itu ZenithW. ZenithW adalah area kerja media open-source, bukan layanan pembajakan. Mengunduh adalah salah satu bagian dari proyek ini, bersama konversi media, pemusnahan, pemisahan audio, penciptaan GIF dan alat-alat media lainnya. ZenithW tidak mendistribusikan media yang berhak cipta.",
  "We disagree with this characterization, but we respect Uptodown’s decision and will not appeal it. The Android release remains available directly from GitHub.": "Kami tidak setuju dengan karakteristik ini, tapi kami menghormati keputusan Uuptodown dan tidak akan menarik itu. The Android release remaining available directly from GitHub.",
  "Download Android from GitHub Releases": "Unduh Android dari GitHub Terhenti",
  "Windows ARM64 installer": "Pemasang Windows ARM64",
  "Linux distros introduction": "Pengantar Linux distros",
  "Supported Linux distributions": "Didukung Linux distributions",
  "Linux runtime requirements": "Linux waktu-jalan kebutuhan",
  "Cloudsmith packages": "Paket Cloudsmith",
  "Cloudsmith targets": "Target Cloudsmith",
  "Linux 510 compatibility": "Kompabilitas Linux 510",
  "Enable RPM Fusion Free": "Aktifkan Fusion RPM Bebas",
  "Open Cloudsmith repository": "Repositori Open Cloudsmith",
  "Install on Arch Linux": "Pasang di Arch Linux",
  "Arch recipe instructions": "Instruksi resep arch",
  "View Arch recipe on GitHub": "Tilik resep Arch di GitHub",
  "Install from Cloudsmith": "Pasang dari Cloudsmith",
  "Run the commands for your distribution": "Jalankan perintah untuk distribusi Anda",
  "Remux local files without re-encoding, convert video and audio, and resize or export images as PNG, JPEG and WebP.": "Hapus berkas lokal tanpa re-encoding, ubah video dan audio, dan ubah ukuran atau ekspor gambar sebagai PNG, JPEG dan WebP.",
  "Use trimming, subtitles and SponsorBlock options. Manage local history, download profiles, filenames and notifications.": "Gunakan pemangkasan, subtitel dan opsi SponsorBlock. Kelola riwayat lokal, unduh profil, nama berkas dan pemberitahuan.",
  "Windows requires Microsoft Edge WebView2. The x64 and ARM64 installers are separate. The ARM64 edition uses emulation for x64 media tools.": "Windows memerlukan Microsoft Edge WebView2. Pemasang x64 dan ARM64 terpisah. Edisi ARM64 menggunakan emulasi untuk perangkat media x64.",
  "YouTube downloads are available in the Windows, Linux and Android apps. Age verification or sign-in may require session cookies. Use an eligible session for content you have permission to access. Results vary by source, network and session.": "YouTube unduhan tersedia dalam aplikasi Windows, Linux dan Android. Umur verifikasi atau tanda tangan-mungkin memerlukan cookie sesi. Gunakan sesi yang memenuhi syarat untuk isi Anda memiliki izin untuk mengakses. Hasil bervariasi oleh sumber, jaringan dan sesi.",
  "Choose video and audio formats, quality and download profiles. Manage browser sessions for supported sources and filename preferences in Settings.": "Pilih format video dan audio, kualitas dan profil unduh. Kelola sesi peramban bagi sumber yang didukung dan preferensi nama berkas dalam Pengaturan."
};
