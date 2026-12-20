<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="ZenithW 标志">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  ZenithW 是开源媒体工具，可下载视频与音频、提取声音、转换格式和重新封装。媒体工具无广告、无订阅，也不强制注册账户。
</p>

<p align="center">
  <a href="https://zenithw.space"><img src="assets/web-v18.3.svg" width="116" height="24" alt="ZenithW Web v18.3"></a>
  <a href="https://zenithw.space/zh/downloads#windows"><img src="assets/windows-v5.1.1.svg" width="142" height="24" alt="ZenithW Windows v5.1.1"></a>
  <a href="https://zenithw.space/zh/downloads#linux"><img src="assets/linux-v5.1.1.svg" width="120" height="24" alt="ZenithW Linux v5.1.1"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/zh/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.3-eac994" height="24" alt="Android v3.1.3"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Releases&amp;color=eac994" alt="Releases"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/zh/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/zh.gif" width="800" alt="ZenithW 18.2 · Re:Zero 主题登陆 ZenithW"></a>
</p>

<p align="center">
  <a href="https://zenithw.space">ZenithW Web</a> · <a href="https://zenithw.space/zh/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/zh/downloads#windows">WinGet</a> · <a href="https://zenithw.space/zh/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ 为什么创建 ZenithW？阅读项目故事（英文）</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

粘贴支持的链接，选择格式，然后下载文件。可用格式取决于来源。

[如果 ZenithW 对你有帮助，欢迎在 GitHub 上给项目点个星，让更多人发现它。](https://github.com/boranseasonnew/zenithw)

## 网页版 18.3 更新

在工具菜单中打开“制作简历”。切换 15 种模板时，文字和栏目顺序都会保留。

- **[编写简历](https://zenithw.space/zh/cv)** — 分别填写邮箱、电话和链接。在手机上可切换编辑和预览，并通过浏览器打印窗口保存为 A4 PDF。
- **[编辑图片](https://zenithw.space/zh/image-convert)** — 移除纯色背景，调整颜色容差并与原图对比。透明 PNG 生成后，底栏会显示下载按钮。
- **批量下载与菜单** — 换行时会保留选中的链接。开始下载后，下载按钮变为取消。菜单和链接中的斜箭头已移除。

如果在此设备保存草稿，再次访问时姓名会部分隐藏。确认后自动填入内容。草稿不保存照片。

[制作简历与编辑图片 · 18.3](https://zenithw.space/zh/updates)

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
