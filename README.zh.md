<p align="center">
  <img src="assets/zenithw-christmas-blink.png" width="64" height="64" alt="ZenithW 标志">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW 是一款开源的视频和音频下载工具。<br>
  无需重新编码即可更换视频封装格式，也可以分离人声与伴奏。无广告，无需订阅或注册。
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web.svg" width="116" height="24" alt="ZenithW Web"></a>
  <a href="https://zenithw.space/zh/downloads#windows"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Windows&amp;labelColor=29252f&amp;color=87cefa" height="24" alt="ZenithW Windows"></a>
  <a href="https://zenithw.space/zh/downloads#linux"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Linux&amp;labelColor=29252f&amp;color=facc65" height="24" alt="ZenithW Linux"></a>
  <a href="https://zenithw.space/zh/downloads#macos"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=macOS%20Preview&amp;labelColor=29252f&amp;color=c4b5fd" height="24" alt="ZenithW macOS Preview"></a>
  <a href="https://zenithw.space/zh/downloads#android"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw-android?label=Android&amp;labelColor=29252f&amp;color=85dfab" height="24" alt="ZenithW Android"></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?label=Stars&amp;logo=github&amp;color=eac994" alt="在 GitHub 上给 ZenithW 点个 Star"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/zh/downloads">Windows / Linux / macOS / Android</a> · <a href="https://zenithw.space/zh/downloads#windows">WinGet</a> · <a href="https://zenithw.space/zh/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ 为什么创建 ZenithW？阅读项目故事（英文）</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

**[Web 18.4 · 更轻量的页面与 Desktop 5.1.3](https://zenithw.space/zh/updates)**

下载进度变化时，浏览器不再重新扫描页面上的所有链接。启动时只应用一次语言设置。 保存完整的 MP4 且未更改画面时，Studio 会直接复制视频流。仅调整音量时只处理音频。剪辑、裁剪画面或更改速度仍需重新编码视频。

## 快速开始

- **[Web](https://zenithw.space)** — 打开网页，粘贴链接并选择格式，无需安装。
- **[Windows](https://zenithw.space/zh/downloads#windows)** — 下载或通过 WinGet 安装，打开应用并粘贴链接。
- **[Linux](https://zenithw.space/zh/downloads#linux)** — 安装适合发行版的软件包并打开应用。
- **[macOS 12+ · Preview](https://zenithw.space/zh/downloads#macos)** — Intel (x64) / Apple Silicon (arm64). Homebrew · `brew install ffmpeg aria2 deno`. 采用临时签名（ad hoc），未经 Apple 公证。Gatekeeper 可能会阻止启动。
- **[Android](https://zenithw.space/zh/downloads#android)** — 安装 APK，或使用 Obtainium 或 F-Droid 仓库。

### Docker

克隆仓库并进入项目目录：

```bash
git clone https://github.com/boranseasonnew/zenithw.git
cd zenithw
cp .env.example .env
```

将 `.env.example` 复制为 `.env`，并将 `SECRET_KEY` 设置为强随机值。

```bash
docker compose up -d --build
```

在浏览器中打开 `http://localhost:8080`：

[Self-hosting guide](docs/SELF_HOSTING.md)


## 下载视频和音频

[ZenithW Web](https://zenithw.space/zh/) — 粘贴支持的链接，选择格式，然后下载文件。可用格式取决于来源。批量下载时，每行输入一个链接。

公共网页服务已停用 YouTube 下载。Windows、Linux、macOS、Android 和自行部署的实例使用各自的网络连接；来源平台的限制仍然适用。

## 媒体工具

- **[Remux](https://zenithw.space/zh/remux)** — 在 MKV 和 MP4 之间切换封装格式，无需重新编码兼容的音视频流。
- **[音频分离](https://zenithw.space/zh/audio-separator)** — 将歌曲拆分为人声和伴奏两条音轨。
- **[格式转换](https://zenithw.space/zh/convert)** — 从视频中提取音频，或转换音视频文件格式。

[★ 在 GitHub 上给 ZenithW 点个 Star](https://github.com/boranseasonnew/zenithw)

<details>
<summary>ZenithW 18.2 · Re:Zero 主题登陆 ZenithW</summary>

<p align="center">
  <a href="https://zenithw.space/zh/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/zh.gif" width="800" alt="ZenithW 18.2 · Re:Zero 主题登陆 ZenithW"></a>
</p>

</details>

## 项目

- [网页界面](frontend/)与 [API](backend/)
- [Windows / Linux / macOS 应用](desktop/) · [Android 源码](https://github.com/boranseasonnew/zenithw-android)

## 文档

- [用法与限制（英语）](docs/USAGE.md)
- [自行部署与开发（英语）](docs/SELF_HOSTING.md)
- [设备本地媒体处理（英语）](docs/LOCAL_MEDIA.md)
- [服务状态](https://zenithw.space/status) · [更新](https://zenithw.space/zh/updates)
- [Zenith Type](docs/TYPING.md)

## 在浏览器本地运行的附加工具

- **[编辑图片](https://zenithw.space/zh/image-convert)** — 调整图片尺寸、转换格式，或移除纯色背景并保存为透明 PNG。
- **[编写简历](https://zenithw.space/zh/cv)** — 从 15 种模板中选择一种，将简历导出为 A4 大小的 PDF。本地草稿不保存照片。

[网页版 更新说明](https://zenithw.space/zh/updates)

## 负责任地使用

只下载自己拥有或获准使用的内容。请遵守平台条款和版权规定。ZenithW 与支持的平台没有隶属关系。

网页下载历史记录保存在浏览器中，服务器上准备好的文件会过期删除。ZenithW 不提供永久云存储。

## 参与贡献

欢迎报告问题、提交翻译和拉取请求。请阅读[贡献指南](CONTRIBUTING.md)，或提交 [Issue](https://github.com/boranseasonnew/zenithw/issues)。

## 💜 支持 ZenithW

帮助 ZenithW 保持免费和独立。

[SPONSOR.md (English)](SPONSOR.md) · [GitHub Sponsors](https://github.com/sponsors/boranseasonnew)

## 致谢

本项目使用 yt-dlp、FFmpeg、Mediabunny 等开源项目。感谢这些项目的维护者与所有 ZenithW 贡献者。

## 许可证

[AGPL-3.0-only](LICENSE)。第三方组件保留各自的许可证，详见[第三方声明](THIRD_PARTY_NOTICES.md)。
