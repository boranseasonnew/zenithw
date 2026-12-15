<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="ZenithW का लोगो">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW वीडियो और ऑडियो डाउनलोड करने, मीडिया से आवाज़ निकालने, फ़ॉर्मैट बदलने और दोबारा एन्कोड किए बिना कंटेनर बदलने का ओपन सोर्स टूल है। इसमें विज्ञापन नहीं हैं और न ही सदस्यता लेना या खाता बनाना ज़रूरी है।
</p>

<p align="center">
  <a href="https://zenithw.space/hi/"><img src="assets/web-v18.1.svg" width="116" height="24" alt="ZenithW Web v18.1"></a>
  <a href="https://zenithw.space/hi/downloads#windows"><img src="assets/windows-v5.1.0.svg" width="142" height="24" alt="ZenithW Windows v5.1.0"></a>
  <a href="https://zenithw.space/hi/downloads#linux"><img src="assets/linux-v5.1.0.svg" width="120" height="24" alt="ZenithW Linux v5.1.0"></a>
  <a href="https://zenithw.space/hi/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.2-eac994" height="24" alt="Android v3.1.2"></a>
</p>

<p align="center">
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?color=eac994" alt="GitHub पर स्टार"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=रिलीज़&amp;color=eac994" alt="रिलीज़"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/hi/"><img src="assets/tour/readme-18.1/hi.gif" width="900" alt="ZenithW · Web, Windows, Linux, Android"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/hi/">ZenithW Web</a> · <a href="https://zenithw.space/hi/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/hi/downloads#windows">WinGet</a> · <a href="https://zenithw.space/hi/downloads#linux">Cloudsmith</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ ZenithW क्यों बनाया? हमारी कहानी पढ़ें</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md)

समर्थित लिंक पेस्ट करें, फ़ॉर्मैट चुनें और फ़ाइल डाउनलोड करें। उपलब्ध फ़ॉर्मैट स्रोत पर निर्भर करते हैं।

[अगर ZenithW आपके काम आता है, तो आप इसे GitHub पर स्टार दे सकते हैं। इससे और लोगों को इस प्रोजेक्ट के बारे में पता चलेगा।](https://github.com/boranseasonnew/zenithw)

## सुविधाएँ

- समर्थित स्रोत का लिंक पेस्ट करके मीडिया डाउनलोड करें।
- मीडिया फ़ाइलों से ऑडियो निकालें और उसे प्रोसेस करें।
- मीडिया फ़ॉर्मैट बदलें और संगत MKV/MP4 स्ट्रीम को दोबारा एन्कोड किए बिना दूसरे कंटेनर में रखें।
- ब्राउज़र में ही तस्वीरों का फ़ॉर्मैट और आकार बदलें।
- Audio Separator से गाने में आवाज़ और वाद्य संगीत अलग करें।

## शुरुआत कैसे करें

रिपॉज़िटरी को क्लोन करें और प्रोजेक्ट के फ़ोल्डर में जाएँ।

```bash
git clone https://github.com/boranseasonnew/zenithw.git
cd zenithw
cp .env.example .env
```

`.env.example` को `.env` के रूप में कॉपी करने के बाद `SECRET_KEY` के लिए एक लंबा, सुरक्षित और रैंडम मान सेट करें।

```bash
docker compose up -d --build
```

अपने ब्राउज़र में `http://localhost:8080` खोलें।

## वेब संस्करण 18.1 में नया क्या है?

कंप्यूटर पर मेन्यू ऊपर और फ़ोन पर नीचे है। इतिहास और सेटिंग एक टैप में खुलते हैं। फ़ोन पर सहायता और अपडेट के लिए अधिक खोलें। टूल मेन्यू में एआई से आवाज़ अलग करें या चित्र, वीडियो और ऑडियो बदलें। बड़ी स्क्रीन पर Remux में फ़ाइल और आउटपुट सेटिंग साथ दिखती हैं।

[ZenithW का नया रूप · 18.1](https://zenithw.space/hi/updates)

## वेब संस्करण 18.0 में नया क्या है?

ZenithW Web 18.0 में फ़ाइलों को कतार में लगाएँ, वीडियो का लक्ष्य आकार तय करें और प्रोसेसिंग से पहले मीडिया की जानकारी देखें।

Convert के बैच सेक्शन में WebM, MP4 या WAV चुनें। फ़ाइलें आपके डिवाइस पर एक-एक करके प्रोसेस होती हैं। अगर वीडियो लक्ष्य से बड़ा हो तो ZenithW कम बिटरेट पर एक बार फिर कोशिश करता है। हर सफल परिणाम अलग से डाउनलोड करें।

- **[Android 3.1.2](https://zenithw.space/hi/downloads#android)** डाउनलोड पैनल में मीडिया का प्रकार, फ़ॉर्मैट और गुणवत्ता एक साथ चुन सकते हैं। डाउनलोड के लिए पहले से बने प्रीव्यू दोबारा इस्तेमाल होते हैं। अगर फ़ाइल सेव नहीं हो पाती, तो उसकी स्थानीय कॉपी बनी रहती है। Remux और Convert के अलग-अलग पैनल हैं। फ़ोन पर तस्वीरों का आकार बदलें और उन्हें PNG, JPEG या WebP में सेव करें।
- **[Windows 5.1.0](https://zenithw.space/hi/downloads#windows)** एक ही विंडो में मीडिया का प्रीव्यू देखें और गुणवत्ता चुनें। डाउनलोड और इतिहास का लेआउट बदल गया है। दस थीम उपलब्ध हैं जिनमें Mist, Aurora, Ocean, Sakura, Sunset और चित्रों वाली Pumpkin, Christmas, Witcher, Cat और Dog शामिल हैं। ऐप में Remux, Convert और Image Separator मौजूद हैं। आप 3000 × 3000 जैसे आकार भी सेट कर सकते हैं। MSI इंस्टॉलर x64 और ARM64 पर काम करते हैं।
- **[Linux 5.1.0](https://zenithw.space/hi/downloads#linux)** Linux के लिए हमारा पहला संस्करण आ गया है। x86_64 सिस्टम पर Ubuntu या Debian के लिए DEB और Fedora के लिए RPM चुनें। डाउनलोड पेज पर समर्थित डिस्ट्रीब्यूशन और हर प्लेटफ़ॉर्म के इंस्टॉलर की सूची है।

[एक साथ कई फ़ाइलों का रूपांतरण और वीडियो संपीड़न · 18.0](https://zenithw.space/hi/updates)

Windows और Linux के लिए डेस्कटॉप संस्करण 5.1.0 है। वेब और Android ऐप के संस्करण नंबर अलग हैं।

## प्रोजेक्ट

- [वेब इंटरफ़ेस](frontend/) और [API](backend/)
- [Windows और Linux ऐप](desktop/) · [Android का सोर्स कोड](https://github.com/boranseasonnew/zenithw-android)

## दस्तावेज़

- [इस्तेमाल और सीमाएँ](docs/USAGE.md)
- [अपने सर्वर पर होस्टिंग और डेवलपमेंट](docs/SELF_HOSTING.md)
- [डिवाइस पर मीडिया प्रोसेसिंग](docs/LOCAL_MEDIA.md)
- [सेवा की स्थिति](https://zenithw.space/status) · [अपडेट](https://zenithw.space/hi/updates)

सार्वजनिक वेब सेवा पर YouTube से डाउनलोड बंद हैं। डेस्कटॉप और Android ऐप के साथ-साथ अपने सर्वर पर चलाए गए संस्करण भी अपने कनेक्शन इस्तेमाल करते हैं। स्रोत के प्रतिबंध लागू रहते हैं।

## ज़िम्मेदारी से इस्तेमाल करें

केवल वही सामग्री डाउनलोड करें जिसके आप मालिक हैं या जिसे इस्तेमाल करने की अनुमति आपके पास है। प्लेटफ़ॉर्म की शर्तों और कॉपीराइट का सम्मान करें। ZenithW का समर्थित प्लेटफ़ॉर्म से कोई आधिकारिक संबंध नहीं है।

वेब पर डाउनलोड का इतिहास आपके ब्राउज़र में रहता है। तैयार फ़ाइलें सीमित समय के बाद सर्वर से हटा दी जाती हैं। ZenithW स्थायी क्लाउड स्टोरेज की सुविधा नहीं देता।

## योगदान कैसे दें

बग रिपोर्ट, अनुवाद और पुल रिक्वेस्ट का स्वागत है। [योगदान की गाइड](CONTRIBUTING.md) पढ़ें या [नई समस्या दर्ज करें](https://github.com/boranseasonnew/zenithw/issues)।

## आभार

ZenithW को yt-dlp, FFmpeg, Mediabunny और दूसरे ओपन सोर्स प्रोजेक्ट की मदद से बनाया गया है। इन प्रोजेक्ट की देखभाल करने वालों और ZenithW में योगदान देने वाले सभी लोगों को धन्यवाद।

## लाइसेंस

[AGPL-3.0-only](LICENSE). तीसरे पक्ष के घटकों पर उनके अपने लाइसेंस लागू होते हैं। [तीसरे पक्ष की सूचनाएँ](THIRD_PARTY_NOTICES.md) देखें।
