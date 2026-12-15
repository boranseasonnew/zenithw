<p align="center">
  <img src="frontend/zenithw.png" width="96" height="96" alt="Logo ZenithW">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  Lưu nội dung media. Giữ mọi thứ đơn giản.<br>
  <a href="https://zenithw.space/vi/">Ứng dụng web</a> · <a href="https://zenithw.space/vi/downloads#windows">Windows</a> · <a href="https://github.com/boranseasonnew/zenithw/releases/tag/v5.1.0">Linux</a> · <a href="https://github.com/boranseasonnew/zenithw-android/releases/latest">Android</a>
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web-v17.3.svg" width="116" height="24" alt="ZenithW Web v17.3"></a>
  <a href="https://zenithw.space/vi/downloads#windows"><img src="assets/windows-v5.1.0.svg" width="142" height="24" alt="ZenithW Windows v5.1.0"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases/tag/v5.1.0"><img src="assets/linux-v5.1.0.svg" width="120" height="24" alt="ZenithW Linux v5.1.0"></a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Vì sao có ZenithW? Đọc câu chuyện (tiếng Anh)</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md)

ZenithW là công cụ media mã nguồn mở để tải video và âm thanh, trích xuất tiếng, chuyển đổi và remux. Các công cụ media không có quảng cáo, không cần thuê bao hay tài khoản bắt buộc.

Dán liên kết được hỗ trợ, chọn định dạng rồi tải tệp. Các định dạng có sẵn phụ thuộc vào nguồn.

[Zenith Type](https://zenithw.space/typing) có luyện gõ tiếng Thổ Nhĩ Kỳ/tiếng Anh, hồ sơ, bảng xếp hạng đã xác minh, đấu xếp hạng và phòng riêng. Tính năng trực tuyến cần tài khoản; luyện tập cục bộ thì không. Bảng WPM và Elo đấu xếp hạng đặt lại mỗi 30 ngày. Elo phòng riêng tách biệt và giữ lâu dài. Xem quy tắc, tùy chọn phòng và trạng thái triển khai trong [tài liệu Type](docs/TYPING.md).

## Vì sao có ZenithW?

Không gian media mã nguồn mở để tải xuống và xử lý media mà không cần tài khoản bắt buộc, thuê bao hay quảng cáo.

## Tính năng

- Tải media từ các nguồn được hỗ trợ bằng quy trình liên kết đơn giản.
- Trích xuất và xử lý âm thanh từ media.
- Chuyển đổi định dạng và remux luồng MKV/MP4 tương thích mà không mã hóa lại.
- Chuyển đổi và thay đổi kích thước hình ảnh ngay trong trình duyệt.
- Tách giọng hát và nhạc nền bằng Audio Separator.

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

## Có gì mới trong web 17.3
- **Khôi phục hỗ trợ Vimeo:** liên kết dùng lại quy trình tải web với yt-dlp. Yêu cầu đăng nhập hoặc hạn chế truy cập có thể khiến một số video không tải được; không đảm bảo hoạt động liên tục.
- **Đã sửa lỗi chuyển ngôn ngữ:** ứng dụng không còn tìm tệp dịch cũ.
- **Đã cập nhật bảo mật máy chủ:** máy chủ Amazon EC2 được cập nhật và áp dụng bản vá bảo mật.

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
