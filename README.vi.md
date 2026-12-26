<p align="center">
  <img src="assets/zenithw-christmas-blink.png" width="64" height="64" alt="Logo ZenithW">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW là ứng dụng mã nguồn mở để tải video và âm thanh.<br>
  Đổi định dạng vùng chứa mà không cần mã hóa lại hoặc tách giọng hát khỏi nhạc nền. Không quảng cáo, không cần đăng ký tài khoản hay thuê bao.
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web.svg" width="116" height="24" alt="ZenithW Web"></a>
  <a href="https://zenithw.space/vi/downloads#windows"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Windows&amp;labelColor=29252f&amp;color=87cefa" height="24" alt="ZenithW Windows"></a>
  <a href="https://zenithw.space/vi/downloads#linux"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Linux&amp;labelColor=29252f&amp;color=facc65" height="24" alt="ZenithW Linux"></a>
  <a href="https://zenithw.space/vi/downloads#macos"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=macOS%20Preview&amp;labelColor=29252f&amp;color=c4b5fd" height="24" alt="ZenithW macOS Preview"></a>
  <a href="https://zenithw.space/vi/downloads#android"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw-android?label=Android&amp;labelColor=29252f&amp;color=85dfab" height="24" alt="ZenithW Android"></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?label=Stars&amp;logo=github&amp;color=eac994" alt="Tặng ZenithW một sao trên GitHub"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/vi/downloads">Windows / Linux / macOS / Android</a> · <a href="https://zenithw.space/vi/downloads#windows">WinGet</a> · <a href="https://zenithw.space/vi/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Vì sao có ZenithW? Đọc câu chuyện (tiếng Anh)</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

**[Web 18.4 · Trang nhẹ hơn và Desktop 5.1.3](https://zenithw.space/vi/updates)**

Trình duyệt không còn quét lại mọi liên kết mỗi khi tiến trình tải thay đổi. Ngôn ngữ chỉ được áp dụng một lần khi khởi động. Khi lưu toàn bộ MP4 mà không sửa hình ảnh, Studio sao chép trực tiếp luồng video. Nếu chỉ chỉnh âm lượng, ứng dụng chỉ xử lý âm thanh. Cắt đoạn, cắt khung hình hay đổi tốc độ vẫn cần mã hóa lại video.

## Bắt đầu nhanh

- **[Web](https://zenithw.space)** — Mở trang web, dán liên kết và chọn định dạng. Không cần cài đặt.
- **[Windows](https://zenithw.space/vi/downloads#windows)** — Cài qua WinGet hoặc tải ứng dụng, mở và dán liên kết.
- **[Linux](https://zenithw.space/vi/downloads#linux)** — Cài gói phù hợp với bản phân phối rồi mở ứng dụng.
- **[macOS 12+ · Preview](https://zenithw.space/vi/downloads#macos)** — Intel (x64) / Apple Silicon (arm64). Homebrew · `brew install ffmpeg aria2 deno`. Ký ad hoc, chưa được Apple công chứng. Gatekeeper có thể chặn khởi chạy.
- **[Android](https://zenithw.space/vi/downloads#android)** — Cài APK hoặc dùng Obtainium hay kho F-Droid.

### Docker

Sao chép kho mã nguồn và mở thư mục dự án:

```bash
git clone https://github.com/boranseasonnew/zenithw.git
cd zenithw
cp .env.example .env
```

Sao chép `.env.example` thành `.env`, sau đó đặt `SECRET_KEY` thành một giá trị ngẫu nhiên mạnh.

```bash
docker compose up -d --build
```

Mở `http://localhost:8080` trong trình duyệt.

[Self-hosting guide](docs/SELF_HOSTING.md)


## Tải video và âm thanh

[ZenithW Web](https://zenithw.space/vi/) — Dán liên kết được hỗ trợ, chọn định dạng rồi tải tệp. Các định dạng có sẵn phụ thuộc vào nguồn. Để tải hàng loạt, hãy nhập mỗi liên kết trên một dòng.

Dịch vụ web công khai không cho tải từ YouTube. Windows, Linux, macOS, Android và bản tự lưu trữ dùng kết nối riêng; các giới hạn của nguồn vẫn áp dụng.

## Công cụ đa phương tiện

- **[Remux](https://zenithw.space/vi/remux)** — Chuyển giữa MKV và MP4 mà không cần mã hóa lại các luồng tương thích.
- **[Tách âm thanh](https://zenithw.space/vi/audio-separator)** — Tách bài hát thành hai phần giọng hát và nhạc nền.
- **[Chuyển đổi](https://zenithw.space/vi/convert)** — Trích xuất âm thanh từ video hoặc đổi định dạng tệp âm thanh và video.

[★ Tặng ZenithW một sao trên GitHub](https://github.com/boranseasonnew/zenithw)

<details>
<summary>ZenithW 18.2 · Chủ đề Re:Zero đến với ZenithW</summary>

<p align="center">
  <a href="https://zenithw.space/vi/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/vi.gif" width="800" alt="ZenithW 18.2 · Chủ đề Re:Zero đến với ZenithW"></a>
</p>

</details>

## Dự án

- [Giao diện web](frontend/) và [API](backend/)
- [Ứng dụng Windows / Linux / macOS](desktop/) · [Mã nguồn Android](https://github.com/boranseasonnew/zenithw-android)

## Tài liệu

- [Cách dùng và giới hạn — tiếng Anh](docs/USAGE.md)
- [Tự lưu trữ và phát triển — tiếng Anh](docs/SELF_HOSTING.md)
- [Xử lý media trên thiết bị — tiếng Anh](docs/LOCAL_MEDIA.md)
- [Trạng thái dịch vụ](https://zenithw.space/status) · [Cập nhật](https://zenithw.space/vi/updates)
- [Zenith Type](docs/TYPING.md)

## Công cụ bổ sung chạy ngay trong trình duyệt

- **[Chỉnh sửa ảnh](https://zenithw.space/vi/image-convert)** — Đổi kích thước hoặc định dạng ảnh, xóa nền đơn sắc và lưu dưới dạng PNG trong suốt.
- **[Soạn CV](https://zenithw.space/vi/cv)** — Chọn một trong 15 mẫu và xuất CV thành tệp PDF khổ A4. Bản nháp trên thiết bị không lưu ảnh.

[Ghi chú phát hành bản web](https://zenithw.space/vi/updates)

## Sử dụng có trách nhiệm

Chỉ tải nội dung bạn sở hữu hoặc được phép sử dụng. Tôn trọng điều khoản nền tảng và bản quyền. ZenithW không liên kết với các nền tảng được hỗ trợ.

Lịch sử tải trên web được lưu trong trình duyệt; tệp đã chuẩn bị trên máy chủ sẽ hết hạn. ZenithW không phải dịch vụ lưu trữ đám mây lâu dài.

## Đóng góp

Chào đón báo lỗi, bản dịch và pull request. Xem [hướng dẫn đóng góp](CONTRIBUTING.md) hoặc mở [issue](https://github.com/boranseasonnew/zenithw/issues).

## 💜 Ủng hộ ZenithW

Giúp ZenithW luôn miễn phí và độc lập.

[SPONSOR.md (English)](SPONSOR.md) · [GitHub Sponsors](https://github.com/sponsors/boranseasonnew)

## Lời cảm ơn

Được xây dựng với yt-dlp, FFmpeg, Mediabunny và các dự án mã nguồn mở khác. Cảm ơn những người duy trì và mọi người đóng góp cho ZenithW.

## Giấy phép

[AGPL-3.0-only](LICENSE). Các thành phần bên thứ ba giữ giấy phép riêng; xem [thông báo bên thứ ba](THIRD_PARTY_NOTICES.md).
