<p align="center">
  <img src="assets/zenithw-christmas-blink.png" width="64" height="64" alt="ZenithW logo">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW は動画と音声をダウンロードできるオープンソースのアプリです。<br>
  再エンコードせずに動画のコンテナを変更したり、歌声と伴奏を分離したりできます。広告はなく、サブスクリプションも会員登録も不要です。
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web.svg" width="116" height="24" alt="ZenithW Web"></a>
  <a href="https://zenithw.space/ja/downloads#windows"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Windows&amp;labelColor=29252f&amp;color=87cefa" height="24" alt="ZenithW Windows"></a>
  <a href="https://zenithw.space/ja/downloads#linux"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Linux&amp;labelColor=29252f&amp;color=facc65" height="24" alt="ZenithW Linux"></a>
  <a href="https://zenithw.space/ja/downloads#macos"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=macOS%20Preview&amp;labelColor=29252f&amp;color=c4b5fd" height="24" alt="ZenithW macOS Preview"></a>
  <a href="https://zenithw.space/ja/downloads#android"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw-android?label=Android&amp;labelColor=29252f&amp;color=85dfab" height="24" alt="ZenithW Android"></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?label=Stars&amp;logo=github&amp;color=eac994" alt="GitHub で ZenithW にスターを付ける"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/ja/downloads">Windows / Linux / macOS / Android</a> · <a href="https://zenithw.space/ja/downloads#windows">WinGet</a> · <a href="https://zenithw.space/ja/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ ZenithW が生まれた理由（英語）</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

**[Web 18.4 · ページの軽量化と Desktop 5.1.3](https://zenithw.space/ja/updates)**

ダウンロードの進捗が変わるたびにすべてのリンクを調べる処理を省きました。起動時の言語設定も一度だけ行います。 映像を変更せずに MP4 全体を保存すると、Studio は映像ストリームを直接コピーします。音量だけを変える場合は音声のみを処理します。トリミング、切り抜き、速度変更には映像の再エンコードが必要です。

## クイックスタート

- **[Web](https://zenithw.space)** — ブラウザーで開き、リンクを貼り付けて形式を選択します。インストール不要です。
- **[Windows](https://zenithw.space/ja/downloads#windows)** — ダウンロードまたは WinGet でインストールし、アプリを開いてリンクを貼り付けます。
- **[Linux](https://zenithw.space/ja/downloads#linux)** — ディストリビューションに合ったパッケージをインストールして起動します。
- **[macOS 12+ · Preview](https://zenithw.space/ja/downloads#macos)** — Intel (x64) / Apple Silicon (arm64). Homebrew · `brew install ffmpeg aria2 deno`. アドホック署名済みですが、Apple の公証は受けていません。Gatekeeper が起動をブロックする場合があります。
- **[Android](https://zenithw.space/ja/downloads#android)** — APK をインストールするか、Obtainium または F-Droid リポジトリを利用します。

### Docker

リポジトリをクローンし、プロジェクトディレクトリに移動します。

```bash
git clone https://github.com/boranseasonnew/zenithw.git
cd zenithw
cp .env.example .env
```

`.env.example` を `.env` にコピーし、`SECRET_KEY` を強力なランダム値に設定します。

```bash
docker compose up -d --build
```

ブラウザで `http://localhost:8080` を開きます：

[Self-hosting guide](docs/SELF_HOSTING.md)


## 動画と音声のダウンロード

[ZenithW Web](https://zenithw.space/ja/) — 対応するリンクを貼り付け、形式を選んでダウンロードします。利用できる形式は配信元によって異なります。一括ダウンロードするには、1 行に 1 件ずつリンクを入力します。

公開 Web サービスでは YouTube のダウンロードを無効にしています。Windows、Linux、macOS、Android、セルフホスト版はそれぞれのネットワーク接続を使いますが、配信元の制限は引き続き適用されます。

## メディアツール

- **[Remux](https://zenithw.space/ja/remux)** — 対応するトラックを再エンコードせずに MKV と MP4 を相互変換します。
- **[音声分離](https://zenithw.space/ja/audio-separator)** — 楽曲をボーカルと伴奏のトラックに分けます。
- **[変換](https://zenithw.space/ja/convert)** — 動画から音声を抽出したり、音声や動画のファイル形式を変更したりできます。

[★ GitHub で ZenithW にスターを付ける](https://github.com/boranseasonnew/zenithw)

<details>
<summary>ZenithW 18.2 · ZenithW に Re:Zero テーマが登場</summary>

<p align="center">
  <a href="https://zenithw.space/ja/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/ja.gif" width="800" alt="ZenithW 18.2 · ZenithW に Re:Zero テーマが登場"></a>
</p>

</details>

## プロジェクト

- [Web インターフェース](frontend/) と [API](backend/)
- [Windows / Linux / macOS アプリ](desktop/) · [Android ソースコード](https://github.com/boranseasonnew/zenithw-android)

## ドキュメント

- [使い方と制限（英語）](docs/USAGE.md)
- [セルフホストと開発（英語）](docs/SELF_HOSTING.md)
- [端末内でのメディア処理（英語）](docs/LOCAL_MEDIA.md)
- [サービスの状況](https://zenithw.space/status) · [更新情報](https://zenithw.space/updates)
- [Zenith Type](docs/TYPING.md)

## ブラウザ内で動作する追加ツール

- **[画像を編集](https://zenithw.space/ja/image-convert)** — 画像のサイズや形式を変更したり、単色の背景を削除して透過 PNG として保存したりできます。
- **[履歴書を編集](https://zenithw.space/ja/cv)** — 15 種類のテンプレートから選び、履歴書を A4 サイズの PDF として出力できます。端末の下書きには写真は保存されません。

[Web リリースノート](https://zenithw.space/ja/updates)

## 責任ある利用

自分が所有するコンテンツ、または利用を許可されたコンテンツだけをダウンロードしてください。配信元の利用規約と著作権を尊重してください。ZenithW は対応プラットフォームと提携していません。

Web 版の履歴はブラウザ内に保存され、サーバー上で準備されたファイルは期限切れになると削除されます。永続的なクラウドストレージではありません。

## 貢献

不具合報告、翻訳、プルリクエストを歓迎します。[貢献ガイド](CONTRIBUTING.md)をご覧いただくか、[Issue](https://github.com/boranseasonnew/zenithw/issues)を作成してください。

## 💜 ZenithW を支援

ZenithW の無料かつ独立した運営を支援してください。

[SPONSOR.md (English)](SPONSOR.md) · [GitHub Sponsors](https://github.com/sponsors/boranseasonnew)

## 謝辞

yt-dlp、FFmpeg、Mediabunny などのオープンソースプロジェクトを使用しています。各プロジェクトの開発者と ZenithW の貢献者の皆さんに感謝します。

## ライセンス

[AGPL-3.0-only](LICENSE)。サードパーティの各コンポーネントにはそれぞれのライセンスが適用されます。[ライセンス情報](THIRD_PARTY_NOTICES.md)をご覧ください。
