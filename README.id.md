<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="Logo ZenithW">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW adalah aplikasi sumber terbuka untuk mengunduh media, mengekstrak audio, mengonversi berkas, dan melakukan remux. Tanpa iklan, langganan, atau kewajiban membuat akun.
</p>

<p align="center">
  <a href="https://zenithw.space/id/"><img src="assets/web-v18.3.svg" width="116" height="24" alt="ZenithW Web v18.3"></a>
  <a href="https://zenithw.space/id/downloads#windows"><img src="assets/windows-v5.1.1.svg" width="142" height="24" alt="ZenithW Windows v5.1.1"></a>
  <a href="https://zenithw.space/id/downloads#linux"><img src="assets/linux-v5.1.1.svg" width="120" height="24" alt="ZenithW Linux v5.1.1"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/id/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.3-eac994" height="24" alt="Android v3.1.3"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Rilis"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/id/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/id.gif" width="800" alt="ZenithW 18.2 · Tema Re:Zero hadir di ZenithW"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/id/">ZenithW Web</a> · <a href="https://zenithw.space/id/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/id/downloads#windows">WinGet</a> · <a href="https://zenithw.space/id/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Mengapa ZenithW? Baca kisah kami</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

Tempel tautan dari sumber yang didukung, pilih format, lalu unduh berkas. Format yang tersedia bergantung pada sumbernya.

[Jika ZenithW bermanfaat bagi Anda, beri bintang di GitHub agar lebih banyak orang dapat menemukannya.](https://github.com/boranseasonnew/zenithw)

## Yang baru di ZenithW Web 18.3

Buka Buat CV di menu Alat. Beralih di antara 15 templat tanpa kehilangan teks atau urutan bagian.

- **[Susun CV](https://zenithw.space/id/cv)** — Masukkan email, nomor telepon, dan tautan secara terpisah. Di ponsel, beralih antara edit dan pratinjau. Simpan PDF A4 lewat jendela cetak peramban.
- **[Edit gambar](https://zenithw.space/id/image-convert)** — Hapus latar satu warna, atur toleransi warna, lalu bandingkan hasil dengan gambar asli. Tombol unduh muncul di bagian bawah saat PNG transparan siap.
- **Unduhan massal dan menu** — Baris baru mempertahankan tautan yang dipilih. Tombol Unduh berubah menjadi Batal saat proses dimulai. Panah diagonal pada menu dan tautan sudah dihapus.

Jika draf disimpan di perangkat ini, sebagian nama Anda disamarkan saat Anda kembali. Konfirmasikan untuk mengisi kolom. Foto tidak disimpan dalam draf.

[Pembuatan CV dan penyuntingan gambar · 18.3](https://zenithw.space/id/updates)

## Fitur

- Unduh media dengan menempelkan tautan dari sumber yang didukung.
- Ekstrak dan olah audio dari berkas media.
- Konversi format media atau lakukan remux pada aliran MKV dan MP4 yang kompatibel tanpa enkode ulang.
- Konversi dan ubah ukuran gambar langsung di peramban.
- Pisahkan vokal dari musik pengiring dengan fitur Pemisah Audio.

## Panduan singkat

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

## Proyek

- [Antarmuka web](frontend/) dan [API](backend/)
- [Aplikasi Windows dan Linux](desktop/) · [Kode sumber Android](https://github.com/boranseasonnew/zenithw-android)

## Dokumentasi

- [Penggunaan dan batasan](docs/USAGE.md)
- [Menjalankan server sendiri dan mengembangkan aplikasi](docs/SELF_HOSTING.md)
- [Pemrosesan media di perangkat](docs/LOCAL_MEDIA.md)
- [Status layanan](https://zenithw.space/status) · [Pembaruan](https://zenithw.space/id/updates)

Unduhan dari YouTube dinonaktifkan di layanan web publik. Aplikasi desktop, aplikasi Android, dan instalasi di server sendiri menggunakan koneksi masing-masing. Pembatasan dari sumber tetap berlaku.

## Penggunaan yang bertanggung jawab

Unduh hanya konten milik Anda atau konten yang boleh Anda unduh dengan izin pemiliknya. Patuhi ketentuan platform dan hak cipta. ZenithW tidak berafiliasi dengan platform yang didukung.

Riwayat unduhan web tersimpan di peramban Anda. Berkas yang disiapkan di server akan kedaluwarsa. ZenithW tidak menyediakan penyimpanan awan permanen.

## Kontribusi

Kami menyambut laporan bug, terjemahan, dan pull request. Baca [panduan kontribusi](CONTRIBUTING.md) atau [laporkan masalah](https://github.com/boranseasonnew/zenithw/issues).

## Terima kasih

ZenithW dibangun dengan yt-dlp, FFmpeg, Mediabunny, dan berbagai proyek sumber terbuka lainnya. Terima kasih kepada para pengelola proyek tersebut dan semua kontributor ZenithW.

## Lisensi

[AGPL-3.0-only](LICENSE). Komponen pihak ketiga tetap menggunakan lisensi masing-masing. Lihat [pemberitahuan pihak ketiga](THIRD_PARTY_NOTICES.md).
