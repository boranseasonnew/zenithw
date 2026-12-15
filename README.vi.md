<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="Logo ZenithW">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW là công cụ media mã nguồn mở để tải video và âm thanh, trích xuất tiếng, chuyển đổi và remux. Các công cụ media không có quảng cáo, không cần thuê bao hay tài khoản bắt buộc.
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web-v18.1.svg" width="116" height="24" alt="ZenithW Web v18.1"></a>
  <a href="https://zenithw.space/vi/downloads#windows"><img src="assets/windows-v5.1.0.svg" width="142" height="24" alt="ZenithW Windows v5.1.0"></a>
  <a href="https://zenithw.space/vi/downloads#linux"><img src="assets/linux-v5.1.0.svg" width="120" height="24" alt="ZenithW Linux v5.1.0"></a>
  <a href="https://zenithw.space/vi/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.2-eac994" height="24" alt="Android v3.1.2"></a>
</p>

<p align="center">
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?color=eac994" alt="GitHub Stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/tour/readme-18.1/vi.gif" width="900" alt="ZenithW · Web, Windows, Linux, Android"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/vi/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/vi/downloads#windows">WinGet</a> · <a href="https://zenithw.space/vi/downloads#linux">Cloudsmith</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Vì sao có ZenithW? Đọc câu chuyện (tiếng Anh)</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md)

Dán liên kết được hỗ trợ, chọn định dạng rồi tải tệp. Các định dạng có sẵn phụ thuộc vào nguồn.

[Nếu ZenithW hữu ích với bạn, hãy cân nhắc tặng dự án một sao trên GitHub. Điều này giúp nhiều người biết đến dự án hơn.](https://github.com/boranseasonnew/zenithw)

## Tính năng

- Tải media từ các nguồn được hỗ trợ bằng quy trình liên kết đơn giản.
- Trích xuất và xử lý âm thanh từ media.
- Chuyển đổi định dạng và remux luồng MKV/MP4 tương thích mà không mã hóa lại.
- Chuyển đổi và thay đổi kích thước hình ảnh ngay trong trình duyệt.
- Tách giọng hát và nhạc nền bằng Audio Separator.

[Zenith Type](https://zenithw.space/typing) có luyện gõ tiếng Thổ Nhĩ Kỳ/tiếng Anh, hồ sơ, bảng xếp hạng đã xác minh, đấu xếp hạng và phòng riêng. Tính năng trực tuyến cần tài khoản; luyện tập cục bộ thì không. Bảng WPM và Elo đấu xếp hạng đặt lại mỗi 30 ngày. Elo phòng riêng tách biệt và giữ lâu dài. Xem quy tắc, tùy chọn phòng và trạng thái triển khai trong [tài liệu Type](docs/TYPING.md).

## Bắt đầu nhanh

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

Mở `http://localhost:8080` trong trình duyệt:

## Có gì mới trong web 18.1

Menu ở trên cùng trên máy tính và dưới cùng trên điện thoại. Bạn có thể mở ngay lịch sử và cài đặt. Trên điện thoại, vào Thêm để xem hỗ trợ và cập nhật. Mở Công cụ để tách giọng hát bằng AI hoặc chuyển đổi ảnh, video và âm thanh. Trên màn hình rộng, Remux đặt tệp và cài đặt đầu ra cạnh nhau.

[Diện mạo mới của ZenithW · 18.1](https://zenithw.space/vi/updates)

## Có gì mới trong web 18.0

ZenithW Web 18.0 cho phép xếp tệp vào hàng đợi, đặt dung lượng mục tiêu cho video và xem thông tin trước khi xử lý.

Chọn WebM, MP4 hoặc WAV trong mục chuyển đổi hàng loạt của Convert. Từng tệp được xử lý trên thiết bị. Nếu video vượt mục tiêu, ZenithW thử lại một lần với tốc độ bit thấp hơn. Bạn có thể tải riêng từng kết quả.

- **[Android 3.1.2](https://zenithw.space/vi/downloads#android)** Loại tệp, định dạng và chất lượng nằm cùng chỗ. Ứng dụng dùng lại bản xem trước và giữ tệp gốc nếu lưu thất bại. Remux và Convert có bảng riêng. Có thể đổi kích thước ảnh và lưu thành PNG, JPEG hoặc WebP.
- **[Windows 5.1.0](https://zenithw.space/vi/downloads#windows)** Xem trước và chọn chất lượng trong cùng cửa sổ. Danh sách tải xuống và lịch sử có bố cục mới. Có mười chủ đề, gồm năm chủ đề minh họa Pumpkin, Christmas, Witcher, Cat và Dog. Remux, Convert và Image Separator hỗ trợ tạo ảnh bìa 3000 × 3000. Có bộ cài MSI cho x64 và ARM64.
- **[Linux 5.1.0](https://zenithw.space/vi/downloads#linux)** Phiên bản Linux x86_64 đầu tiên đã có mặt. Chọn DEB cho Ubuntu hoặc Debian và RPM cho Fedora. Xem chi tiết trên trang tải xuống.

[Chuyển đổi hàng loạt và nén video · 18.0](https://zenithw.space/vi/updates)

Windows và Linux dùng chung phiên bản 5.1.0 của ứng dụng máy tính. Bản web và Android có số phiên bản riêng.

## Dự án

- [Giao diện web](frontend/) và [API](backend/)
- [Ứng dụng Windows / Linux](desktop/) · [Mã nguồn Android](https://github.com/boranseasonnew/zenithw-android)

## Tài liệu

- [Cách dùng và giới hạn — tiếng Anh](docs/USAGE.md)
- [Tự lưu trữ và phát triển — tiếng Anh](docs/SELF_HOSTING.md)
- [Xử lý media trên thiết bị — tiếng Anh](docs/LOCAL_MEDIA.md)
- [Trạng thái dịch vụ](https://zenithw.space/status) · [Cập nhật](https://zenithw.space/vi/updates)

Dịch vụ web công khai không cho tải từ YouTube. Windows, Linux, Android và bản tự lưu trữ dùng kết nối riêng; các giới hạn của nguồn vẫn áp dụng.

## Sử dụng có trách nhiệm

Chỉ tải nội dung bạn sở hữu hoặc được phép sử dụng. Tôn trọng điều khoản nền tảng và bản quyền. ZenithW không liên kết với các nền tảng được hỗ trợ.

Lịch sử tải trên web được lưu trong trình duyệt; tệp đã chuẩn bị trên máy chủ sẽ hết hạn. ZenithW không phải dịch vụ lưu trữ đám mây lâu dài.

## Đóng góp

Chào đón báo lỗi, bản dịch và pull request. Xem [hướng dẫn đóng góp](CONTRIBUTING.md) hoặc mở [issue](https://github.com/boranseasonnew/zenithw/issues).

## Lời cảm ơn

Được xây dựng với yt-dlp, FFmpeg, Mediabunny và các dự án mã nguồn mở khác. Cảm ơn những người duy trì và mọi người đóng góp cho ZenithW.

## Giấy phép

[AGPL-3.0-only](LICENSE). Các thành phần bên thứ ba giữ giấy phép riêng; xem [thông báo bên thứ ba](THIRD_PARTY_NOTICES.md).
