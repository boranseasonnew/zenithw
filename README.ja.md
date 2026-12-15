<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="ZenithW logo">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW は、動画・音声のダウンロード、音声抽出、変換、リマックスができるオープンソースのメディアツールです。広告やサブスクリプションはなく、アカウント登録も不要です。
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web-v18.1.svg" width="116" height="24" alt="ZenithW Web v18.1"></a>
  <a href="https://zenithw.space/ja/downloads#windows"><img src="assets/windows-v5.1.0.svg" width="142" height="24" alt="ZenithW Windows v5.1.0"></a>
  <a href="https://zenithw.space/ja/downloads#linux"><img src="assets/linux-v5.1.0.svg" width="120" height="24" alt="ZenithW Linux v5.1.0"></a>
  <a href="https://zenithw.space/ja/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.2-eac994" height="24" alt="Android v3.1.2"></a>
</p>

<p align="center">
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?color=eac994" alt="GitHub Stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/tour/readme-18.1/ja.gif" width="900" alt="ZenithW · Web, Windows, Linux, Android"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/ja/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/ja/downloads#windows">WinGet</a> · <a href="https://zenithw.space/ja/downloads#linux">Cloudsmith</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ ZenithW が生まれた理由（英語）</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md)

対応するリンクを貼り付け、形式を選んでダウンロードします。利用できる形式は配信元によって異なります。

[ZenithW が役に立ったら、GitHub でスターを付けてみませんか。より多くの人にプロジェクトを知ってもらうきっかけになります。](https://github.com/boranseasonnew/zenithw)

## 機能

- 対応ソースからシンプルなリンク操作でメディアをダウンロード。
- メディアから音声を抽出して処理。
- 形式を変換し、対応するMKV/MP4ストリームを再エンコードせずにリマックス。
- 画像をブラウザ内でローカル変換・リサイズ。
- Audio Separatorでボーカルと伴奏を分離。

[Zenith Type](https://zenithw.space/typing) ではタイピング練習と対戦ができます。ランク戦は最大50,000 Eloに対応し、双方の同意による再戦と、相手ごとの勝敗を確認できる対戦履歴を備えています。オンライン対戦にはアカウントが必要です。ルールと公開状況は[ドキュメント](docs/TYPING.md)を参照してください。 WPMランキングとランク戦Eloは30日ごとにリセットされ、シーズンの残り時間が表示されます。 プライベートルームのホストは試合開始前に設定を変更できます。所有者限定の正しいキー入力支援はプレイ中にも切り替えられます。プライベート対戦にはプロフィールに表示される独立した永続Eloがあり、シーズンでリセットされず、ランキングには影響しません。

## クイックスタート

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

## Web 18.1 の更新内容

メニューはパソコンでは上部、スマホでは下部にあります。履歴と設定にはすぐにアクセスできます。スマホでは「その他」からサポートと更新情報を開けます。 ツールから AI によるボーカル分離や画像・動画・音声の変換ができます。広い画面では Remux のファイルと出力設定が横に並びます。

[ZenithW の新しいデザイン · 18.1](https://zenithw.space/ja/updates)

## Web 18.0 の更新内容

ZenithW Web 18.0 ではファイルをキューに追加し、動画の目標サイズを指定して、処理前にメディア情報を確認できます。

Convert の一括処理で WebM、MP4、WAV を選ぶと、端末内で順番に処理します。動画が目標サイズを超えた場合はビットレートを下げて一度だけ再試行します。処理済みのファイルは個別にダウンロードできます。

- **[Android 3.1.2](https://zenithw.space/ja/downloads#android)** 種類、形式、画質をまとめて表示します。プレビューを再利用し、保存に失敗しても元のファイルは残ります。Remux と Convert は別々のパネルになりました。画像のサイズを変更して PNG、JPEG、WebP で保存できます。
- **[Windows 5.1.0](https://zenithw.space/ja/downloads#windows)** プレビューと画質選択を一つの画面にまとめ、ダウンロードと履歴を刷新しました。イラスト付きの Pumpkin、Christmas、Witcher、Cat、Dog を含む10テーマを追加。Remux、Convert、Image Separator を搭載し、3000 × 3000 のカバーも作れます。x64 と ARM64 用の MSI を用意しました。
- **[Linux 5.1.0](https://zenithw.space/ja/downloads#linux)** 初の Linux x86_64 版です。Ubuntu と Debian は DEB、Fedora は RPM を選択してください。詳細はダウンロードページにあります。

[一括変換と動画圧縮 · 18.0](https://zenithw.space/ja/updates)

Windows 版と Linux 版は共通のデスクトップ版 5.1.0 です。Web 版と Android 版にはそれぞれ独自のバージョン番号があります。

## プロジェクト

- [Web インターフェース](frontend/) と [API](backend/)
- [Windows / Linux アプリ](desktop/) · [Android ソースコード](https://github.com/boranseasonnew/zenithw-android)

## ドキュメント

- [使い方と制限（英語）](docs/USAGE.md)
- [セルフホストと開発（英語）](docs/SELF_HOSTING.md)
- [端末内でのメディア処理（英語）](docs/LOCAL_MEDIA.md)
- [サービスの状況](https://zenithw.space/status) · [更新情報](https://zenithw.space/updates)

公開 Web サービスでは YouTube のダウンロードを無効にしています。Windows、Linux、Android、セルフホスト版はそれぞれのネットワーク接続を使いますが、配信元の制限は引き続き適用されます。

## 責任ある利用

自分が所有するコンテンツ、または利用を許可されたコンテンツだけをダウンロードしてください。配信元の利用規約と著作権を尊重してください。ZenithW は対応プラットフォームと提携していません。

Web 版の履歴はブラウザ内に保存され、サーバー上で準備されたファイルは期限切れになると削除されます。永続的なクラウドストレージではありません。

## 貢献

不具合報告、翻訳、プルリクエストを歓迎します。[貢献ガイド](CONTRIBUTING.md)をご覧いただくか、[Issue](https://github.com/boranseasonnew/zenithw/issues)を作成してください。

## 謝辞

yt-dlp、FFmpeg、Mediabunny などのオープンソースプロジェクトを使用しています。各プロジェクトの開発者と ZenithW の貢献者の皆さんに感謝します。

## ライセンス

[AGPL-3.0-only](LICENSE)。サードパーティの各コンポーネントにはそれぞれのライセンスが適用されます。[ライセンス情報](THIRD_PARTY_NOTICES.md)をご覧ください。
