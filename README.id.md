<p align="center">
  <img src="assets/zenithw-christmas-blink.png" width="64" height="64" alt="Logo ZenithW">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW adalah aplikasi sumber terbuka untuk mengunduh video dan audio.<br>
  Ganti kontainer video tanpa enkode ulang atau pisahkan vokal dari musik. Tanpa iklan, langganan, atau kewajiban mendaftar.
</p>

<p align="center">
  <a href="https://zenithw.space/id/"><img src="assets/web.svg" width="116" height="24" alt="ZenithW Web"></a>
  <a href="https://zenithw.space/id/downloads#windows"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Windows&amp;labelColor=29252f&amp;color=87cefa" height="24" alt="ZenithW Windows"></a>
  <a href="https://zenithw.space/id/downloads#linux"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Linux&amp;labelColor=29252f&amp;color=facc65" height="24" alt="ZenithW Linux"></a>
  <a href="https://zenithw.space/id/downloads#macos"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=macOS%20Preview&amp;labelColor=29252f&amp;color=c4b5fd" height="24" alt="ZenithW macOS Preview"></a>
  <a href="https://zenithw.space/id/downloads#android"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw-android?label=Android&amp;labelColor=29252f&amp;color=85dfab" height="24" alt="ZenithW Android"></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Rilis"></a>
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?label=Stars&amp;logo=github&amp;color=eac994" alt="Beri ZenithW bintang di GitHub"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/id/">ZenithW Web</a> · <a href="https://zenithw.space/id/downloads">Windows / Linux / macOS / Android</a> · <a href="https://zenithw.space/id/downloads#windows">WinGet</a> · <a href="https://zenithw.space/id/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Mengapa ZenithW? Baca kisah kami</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

**[Web 18.4 · Halaman lebih ringan dan Desktop 5.1.3](https://zenithw.space/id/updates)**

Peramban tidak lagi memindai semua tautan setiap kali progres unduhan berubah. Bahasa diterapkan sekali saat halaman dibuka. Saat menyimpan seluruh MP4 tanpa perubahan visual, Studio langsung menyalin aliran video. Mengatur volume hanya memproses audio. Pemotongan, perubahan bingkai, dan perubahan kecepatan memerlukan pengodean ulang video.

## Panduan singkat

- **[Web](https://zenithw.space/id/)** — Buka di browser, tempel tautan dan pilih format. Tidak perlu instalasi.
- **[Windows](https://zenithw.space/id/downloads#windows)** — Unduh atau instal melalui WinGet, buka aplikasi dan tempel tautan.
- **[Linux](https://zenithw.space/id/downloads#linux)** — Instal paket sesuai distribusi Anda dan buka aplikasi.
- **[macOS 12+ · Preview](https://zenithw.space/id/downloads#macos)** — Intel (x64) / Apple Silicon (arm64). Homebrew · `brew install ffmpeg aria2 deno`. Ditandatangani secara ad hoc tanpa notarisasi Apple. Gatekeeper dapat memblokir aplikasi saat dibuka.
- **[Android](https://zenithw.space/id/downloads#android)** — Instal APK atau gunakan Obtainium atau repositori F-Droid.

### Docker

Klon repositori, masuk ke direktori proyek, lalu salin berkas konfigurasi.

```bash
git clone https://github.com/boranseasonnew/zenithw.git
cd zenithw
cp .env.example .env
```

Di berkas `.env`, isi `SECRET_KEY` dengan nilai acak yang kuat. Kemudian jalankan perintah berikut.

```bash
docker compose up -d --build
```

Buka `http://localhost:8080` di peramban.

[Panduan self-hosting](docs/SELF_HOSTING.md)


## Unduh video dan audio

[ZenithW Web](https://zenithw.space/id/) — Tempel tautan dari sumber yang didukung, pilih format, lalu unduh berkas. Format yang tersedia bergantung pada sumbernya. Untuk mengunduh sekaligus, masukkan satu tautan per baris.

Unduhan dari YouTube dinonaktifkan di layanan web publik. Aplikasi desktop, aplikasi Android, dan instalasi di server sendiri menggunakan koneksi masing-masing. Pembatasan dari sumber tetap berlaku.

## Alat media

- **[Remux](https://zenithw.space/id/remux)** — Beralih antara MKV dan MP4 tanpa mengodekan ulang trek yang kompatibel.
- **[Pemisah audio](https://zenithw.space/id/audio-separator)** — Pisahkan vokal dan instrumental dari sebuah lagu.
- **[Konversi](https://zenithw.space/id/convert)** — Ekstrak audio dari video atau ubah format berkas audio dan video.

[★ Beri ZenithW bintang di GitHub](https://github.com/boranseasonnew/zenithw)

<details>
<summary>ZenithW 18.2 · Tema Re:Zero hadir di ZenithW</summary>

<p align="center">
  <a href="https://zenithw.space/id/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/id.gif" width="800" alt="ZenithW 18.2 · Tema Re:Zero hadir di ZenithW"></a>
</p>

</details>

## Proyek

- [Antarmuka web](frontend/) dan [API](backend/)
- [Aplikasi Windows, Linux dan macOS](desktop/) · [Kode sumber Android](https://github.com/boranseasonnew/zenithw-android)

## Dokumentasi

- [Penggunaan dan batasan](docs/USAGE.md)
- [Menjalankan server sendiri dan mengembangkan aplikasi](docs/SELF_HOSTING.md)
- [Pemrosesan media di perangkat](docs/LOCAL_MEDIA.md)
- [Status layanan](https://zenithw.space/status) · [Pembaruan](https://zenithw.space/id/updates)
- [Zenith Type](docs/TYPING.md)

## Alat tambahan yang berjalan di peramban

- **[Edit gambar](https://zenithw.space/id/image-convert)** — Ubah ukuran atau format gambar, hapus latar satu warna, dan simpan sebagai PNG transparan.
- **[Susun CV](https://zenithw.space/id/cv)** — Pilih dari 15 templat dan ekspor CV sebagai PDF ukuran A4. Draf lokal tidak menyertakan foto.

[Catatan rilis web](https://zenithw.space/id/updates)

## Penggunaan yang bertanggung jawab

Unduh hanya konten milik Anda atau konten yang boleh Anda unduh dengan izin pemiliknya. Patuhi ketentuan platform dan hak cipta. ZenithW tidak berafiliasi dengan platform yang didukung.

Riwayat unduhan web tersimpan di peramban Anda. Berkas yang disiapkan di server akan kedaluwarsa. ZenithW tidak menyediakan penyimpanan awan permanen.

## Kontribusi

Kami menyambut laporan bug, terjemahan, dan pull request. Baca [panduan kontribusi](CONTRIBUTING.md) atau [laporkan masalah](https://github.com/boranseasonnew/zenithw/issues).

## 💜 Dukung ZenithW

Bantu ZenithW tetap gratis dan independen.

[SPONSOR.md (English)](SPONSOR.md) · [GitHub Sponsors](https://github.com/sponsors/boranseasonnew)

## Terima kasih

ZenithW dibangun dengan yt-dlp, FFmpeg, Mediabunny, dan berbagai proyek sumber terbuka lainnya. Terima kasih kepada para pengelola proyek tersebut dan semua kontributor ZenithW.

## Lisensi

[AGPL-3.0-only](LICENSE). Komponen pihak ketiga tetap menggunakan lisensi masing-masing. Lihat [pemberitahuan pihak ketiga](THIRD_PARTY_NOTICES.md).
