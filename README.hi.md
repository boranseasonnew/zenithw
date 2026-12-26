<p align="center">
  <img src="assets/zenithw-christmas-blink.png" width="64" height="64" alt="ZenithW का लोगो">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW वीडियो और ऑडियो डाउनलोड करने के लिए एक ओपन सोर्स ऐप है।<br>
  बिना दोबारा एन्कोड किए वीडियो का कंटेनर बदलें या गाने से आवाज़ अलग करें। कोई विज्ञापन नहीं है और सदस्यता लेना या खाता बनाना ज़रूरी नहीं है।
</p>

<p align="center">
  <a href="https://zenithw.space/hi/"><img src="assets/web.svg" width="116" height="24" alt="ZenithW Web"></a>
  <a href="https://zenithw.space/hi/downloads#windows"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Windows&amp;labelColor=29252f&amp;color=87cefa" height="24" alt="ZenithW Windows"></a>
  <a href="https://zenithw.space/hi/downloads#linux"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Linux&amp;labelColor=29252f&amp;color=facc65" height="24" alt="ZenithW Linux"></a>
  <a href="https://zenithw.space/hi/downloads#macos"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=macOS%20Preview&amp;labelColor=29252f&amp;color=c4b5fd" height="24" alt="ZenithW macOS Preview"></a>
  <a href="https://zenithw.space/hi/downloads#android"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw-android?label=Android&amp;labelColor=29252f&amp;color=85dfab" height="24" alt="ZenithW Android"></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=रिलीज़&amp;color=eac994" alt="रिलीज़"></a>
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?label=Stars&amp;logo=github&amp;color=eac994" alt="GitHub पर ZenithW को स्टार दें"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/hi/">ZenithW Web</a> · <a href="https://zenithw.space/hi/downloads">Windows / Linux / macOS / Android</a> · <a href="https://zenithw.space/hi/downloads#windows">WinGet</a> · <a href="https://zenithw.space/hi/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ ZenithW क्यों बनाया? हमारी कहानी पढ़ें</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

**[Web 18.4 · हल्के पेज और Desktop 5.1.3](https://zenithw.space/hi/updates)**

डाउनलोड की प्रगति बदलने पर ब्राउज़र अब सभी लिंक दोबारा नहीं जाँचता। शुरुआत में भाषा सिर्फ़ एक बार लागू होती है। बिना किसी दृश्य बदलाव के पूरी MP4 फ़ाइल सहेजने पर Studio वीडियो स्ट्रीम को सीधे कॉपी करता है। सिर्फ़ वॉल्यूम बदलने पर केवल ऑडियो प्रोसेस होता है। ट्रिम, क्रॉप या गति बदलने पर वीडियो फिर से एन्कोड होता है।

## शुरुआत कैसे करें

- **[Web](https://zenithw.space/hi/)** — ब्राउज़र में खोलें, लिंक पेस्ट करें और फ़ॉर्मेट चुनें। इंस्टॉलेशन की ज़रूरत नहीं।
- **[Windows](https://zenithw.space/hi/downloads#windows)** — डाउनलोड करें या WinGet से इंस्टॉल करें, ऐप खोलें और लिंक पेस्ट करें।
- **[Linux](https://zenithw.space/hi/downloads#linux)** — अपने वितरण के लिए उपयुक्त पैकेज इंस्टॉल करें और ऐप खोलें।
- **[macOS 12+ · Preview](https://zenithw.space/hi/downloads#macos)** — Intel (x64) / Apple Silicon (arm64). Homebrew · `brew install ffmpeg aria2 deno`. ऐड हॉक हस्ताक्षर है। Apple से नोटरीकरण नहीं हुआ है। Gatekeeper ऐप को खुलने से रोक सकता है।
- **[Android](https://zenithw.space/hi/downloads#android)** — APK इंस्टॉल करें या Obtainium अथवा F-Droid रिपॉज़िटरी का उपयोग करें।

### Docker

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

[सेल्फ-होस्टिंग गाइड](docs/SELF_HOSTING.md)


## वीडियो और ऑडियो डाउनलोड करें

[ZenithW Web](https://zenithw.space/hi/) — समर्थित लिंक पेस्ट करें, फ़ॉर्मैट चुनें और फ़ाइल डाउनलोड करें। उपलब्ध फ़ॉर्मैट स्रोत पर निर्भर करते हैं। एक साथ कई फ़ाइलें डाउनलोड करने के लिए हर लाइन में एक लिंक डालें।

सार्वजनिक वेब सेवा पर YouTube से डाउनलोड बंद हैं। डेस्कटॉप और Android ऐप के साथ-साथ अपने सर्वर पर चलाए गए संस्करण भी अपने कनेक्शन इस्तेमाल करते हैं। स्रोत के प्रतिबंध लागू रहते हैं।

## मीडिया टूल

- **[Remux](https://zenithw.space/hi/remux)** — संगत ट्रैक को दोबारा एन्कोड किए बिना MKV से MP4 या MP4 से MKV में बदलें।
- **[ऑडियो सेपरेटर](https://zenithw.space/hi/audio-separator)** — गाने में गायक की आवाज़ और वाद्य संगीत को अलग-अलग ट्रैक में बाँटें।
- **[कन्वर्ट करें](https://zenithw.space/hi/convert)** — वीडियो से ऑडियो निकालें या ऑडियो और वीडियो फ़ाइलों का फ़ॉर्मैट बदलें।

[★ GitHub पर ZenithW को स्टार दें](https://github.com/boranseasonnew/zenithw)

<details>
<summary>ZenithW 18.2 · ZenithW पर Re:Zero थीम</summary>

<p align="center">
  <a href="https://zenithw.space/hi/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/hi.gif" width="800" alt="ZenithW 18.2 · ZenithW पर Re:Zero थीम"></a>
</p>

</details>

## प्रोजेक्ट

- [वेब इंटरफ़ेस](frontend/) और [API](backend/)
- [Windows, Linux और macOS ऐप](desktop/) · [Android का सोर्स कोड](https://github.com/boranseasonnew/zenithw-android)

## दस्तावेज़

- [इस्तेमाल और सीमाएँ](docs/USAGE.md)
- [अपने सर्वर पर होस्टिंग और डेवलपमेंट](docs/SELF_HOSTING.md)
- [डिवाइस पर मीडिया प्रोसेसिंग](docs/LOCAL_MEDIA.md)
- [सेवा की स्थिति](https://zenithw.space/status) · [अपडेट](https://zenithw.space/hi/updates)
- [Zenith Type](docs/TYPING.md)

## ब्राउज़र में चलने वाले अतिरिक्त टूल

- **[तस्वीर संपादित करें](https://zenithw.space/hi/image-convert)** — तस्वीर का आकार या फ़ॉर्मैट बदलें, एक रंग वाली पृष्ठभूमि हटाएँ और पारदर्शी PNG के रूप में सेव करें।
- **[सीवी तैयार करें](https://zenithw.space/hi/cv)** — 15 टेम्पलेट में से एक चुनें और अपना सीवी A4 आकार की PDF में सेव करें। डिवाइस पर सेव किए गए ड्राफ़्ट में फ़ोटो शामिल नहीं होती।

[वेब के रिलीज़ नोट्स](https://zenithw.space/hi/updates)

## ज़िम्मेदारी से इस्तेमाल करें

केवल वही सामग्री डाउनलोड करें जिसके आप मालिक हैं या जिसे इस्तेमाल करने की अनुमति आपके पास है। प्लेटफ़ॉर्म की शर्तों और कॉपीराइट का सम्मान करें। ZenithW का समर्थित प्लेटफ़ॉर्म से कोई आधिकारिक संबंध नहीं है।

वेब पर डाउनलोड का इतिहास आपके ब्राउज़र में रहता है। तैयार फ़ाइलें सीमित समय के बाद सर्वर से हटा दी जाती हैं। ZenithW स्थायी क्लाउड स्टोरेज की सुविधा नहीं देता।

## योगदान कैसे दें

बग रिपोर्ट, अनुवाद और पुल रिक्वेस्ट का स्वागत है। [योगदान की गाइड](CONTRIBUTING.md) पढ़ें या [नई समस्या दर्ज करें](https://github.com/boranseasonnew/zenithw/issues)।

## 💜 ZenithW का समर्थन करें

ZenithW को मुफ़्त और स्वतंत्र बनाए रखने में मदद करें।

[SPONSOR.md (English)](SPONSOR.md) · [GitHub Sponsors](https://github.com/sponsors/boranseasonnew)

## आभार

ZenithW को yt-dlp, FFmpeg, Mediabunny और दूसरे ओपन सोर्स प्रोजेक्ट की मदद से बनाया गया है। इन प्रोजेक्ट की देखभाल करने वालों और ZenithW में योगदान देने वाले सभी लोगों को धन्यवाद।

## लाइसेंस

[AGPL-3.0-only](LICENSE). तीसरे पक्ष के घटकों पर उनके अपने लाइसेंस लागू होते हैं। [तीसरे पक्ष की सूचनाएँ](THIRD_PARTY_NOTICES.md) देखें।
