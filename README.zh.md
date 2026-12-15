<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="ZenithW 标志">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW 是开源媒体工具，可下载视频与音频、提取声音、转换格式和重新封装。媒体工具无广告、无订阅，也不强制注册账户。
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web-v18.1.svg" width="116" height="24" alt="ZenithW Web v18.1"></a>
  <a href="https://zenithw.space/zh/downloads#windows"><img src="assets/windows-v5.1.0.svg" width="142" height="24" alt="ZenithW Windows v5.1.0"></a>
  <a href="https://zenithw.space/zh/downloads#linux"><img src="assets/linux-v5.1.0.svg" width="120" height="24" alt="ZenithW Linux v5.1.0"></a>
  <a href="https://zenithw.space/zh/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.2-eac994" height="24" alt="Android v3.1.2"></a>
</p>

<p align="center">
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?color=eac994" alt="GitHub Stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/tour/readme-18.1/zh.gif" width="900" alt="ZenithW · Web, Windows, Linux, Android"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/zh/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/zh/downloads#windows">WinGet</a> · <a href="https://zenithw.space/zh/downloads#linux">Cloudsmith</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ 为什么创建 ZenithW？阅读项目故事（英文）</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md)

粘贴支持的链接，选择格式，然后下载文件。可用格式取决于来源。

[如果 ZenithW 对你有帮助，欢迎在 GitHub 上给项目点个星，让更多人发现它。](https://github.com/boranseasonnew/zenithw)

## 功能

- 通过简单的链接流程下载受支持来源的媒体。
- 从媒体中提取并处理音频。
- 转换媒体格式，并对兼容的 MKV/MP4 流进行无需重新编码的 remux。
- 直接在浏览器本地转换和调整图片尺寸。
- 使用 Audio Separator 分离人声与伴奏。

[Zenith Type](https://zenithw.space/typing) 提供土耳其语和英语打字练习、个人主页、经过验证的排行榜、排位对战和私人房间。在线功能需要账户，本地练习则不需要。WPM 排行榜和排位 Elo 每 30 天重置；私人房间 Elo 独立且永久保留。规则、房间设置和部署状态见 [Type 文档](docs/TYPING.md)。

## 快速开始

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

## 网页版 18.1 更新

电脑上的菜单在顶部，手机上的在底部。历史记录和设置可直接打开。在手机上点按「更多」查看支持和更新。 在工具菜单中可使用 AI 分离人声，或转换图片、视频和音频。在宽屏上，Remux 并排显示文件和输出设置。

[ZenithW 新界面 · 18.1](https://zenithw.space/zh/updates)

## 网页版 18.0 更新

ZenithW 网页版 18.0 支持将文件加入队列、设置视频目标大小，并在处理前查看媒体信息。

在 Convert 的批量处理区选择 WebM、MP4 或 WAV。文件会在设备上依次处理。如果视频超过目标大小，ZenithW 会降低比特率再试一次。成功的结果可逐个下载。

- **[Android 3.1.2](https://zenithw.space/zh/downloads#android)** 下载面板集中显示媒体类型、格式和画质。应用会复用预览，保存失败时保留本地文件。重新封装和转码各有独立面板。可调整图片尺寸并导出为 PNG、JPEG 或 WebP。
- **[Windows 5.1.0](https://zenithw.space/zh/downloads#windows)** 在同一窗口预览并选择画质。下载和历史记录采用新布局。新增十款主题，包括带插画的 Pumpkin、Christmas、Witcher、Cat 和 Dog。内置 Remux、Convert 和 Image Separator，可制作 3000 × 3000 的封面。提供 x64 和 ARM64 的 MSI 安装包。
- **[Linux 5.1.0](https://zenithw.space/zh/downloads#linux)** 首个 Linux x86_64 版本现已发布。Ubuntu 和 Debian 用户请选择 DEB，Fedora 用户请选择 RPM。下载页列出了发行版详情。

[批量转换与视频压缩 · 18.0](https://zenithw.space/zh/updates)

Windows 和 Linux 共用桌面版 5.1.0。网页版和 Android 版各自独立编号。

## 项目

- [网页界面](frontend/)与 [API](backend/)
- [Windows / Linux 应用](desktop/) · [Android 源码](https://github.com/boranseasonnew/zenithw-android)

## 文档

- [用法与限制（英语）](docs/USAGE.md)
- [自行部署与开发（英语）](docs/SELF_HOSTING.md)
- [设备本地媒体处理（英语）](docs/LOCAL_MEDIA.md)
- [服务状态](https://zenithw.space/status) · [更新](https://zenithw.space/zh/updates)

公共网页服务已停用 YouTube 下载。Windows、Linux、Android 和自行部署的实例使用各自的网络连接；来源平台的限制仍然适用。

## 负责任地使用

只下载自己拥有或获准使用的内容。请遵守平台条款和版权规定。ZenithW 与支持的平台没有隶属关系。

网页下载历史记录保存在浏览器中，服务器上准备好的文件会过期删除。ZenithW 不提供永久云存储。

## 参与贡献

欢迎报告问题、提交翻译和拉取请求。请阅读[贡献指南](CONTRIBUTING.md)，或提交 [Issue](https://github.com/boranseasonnew/zenithw/issues)。

## 致谢

本项目使用 yt-dlp、FFmpeg、Mediabunny 等开源项目。感谢这些项目的维护者与所有 ZenithW 贡献者。

## 许可证

[AGPL-3.0-only](LICENSE)。第三方组件保留各自的许可证，详见[第三方声明](THIRD_PARTY_NOTICES.md)。
