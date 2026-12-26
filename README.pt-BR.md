<p align="center">
  <img src="assets/zenithw-christmas-blink.png" width="64" height="64" alt="Logotipo do ZenithW">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  O ZenithW é um aplicativo de código aberto para baixar vídeos e áudios.<br>
  Troque o contêiner sem recodificar ou separe a voz da música. Sem anúncios, assinaturas ou cadastro obrigatório.
</p>

<p align="center">
  <a href="https://zenithw.space/pt-BR/"><img src="assets/web.svg" width="116" height="24" alt="ZenithW Web"></a>
  <a href="https://zenithw.space/pt-BR/downloads#windows"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Windows&amp;labelColor=29252f&amp;color=87cefa" height="24" alt="ZenithW Windows"></a>
  <a href="https://zenithw.space/pt-BR/downloads#linux"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Linux&amp;labelColor=29252f&amp;color=facc65" height="24" alt="ZenithW Linux"></a>
  <a href="https://zenithw.space/pt-BR/downloads#macos"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=macOS%20Preview&amp;labelColor=29252f&amp;color=c4b5fd" height="24" alt="ZenithW macOS Preview"></a>
  <a href="https://zenithw.space/pt-BR/downloads#android"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw-android?label=Android&amp;labelColor=29252f&amp;color=85dfab" height="24" alt="ZenithW Android"></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Versões&amp;color=eac994" alt="Versões"></a>
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?label=Stars&amp;logo=github&amp;color=eac994" alt="Dê uma estrela ao ZenithW no GitHub"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/pt-BR/">ZenithW Web</a> · <a href="https://zenithw.space/pt-BR/downloads">Windows / Linux / macOS / Android</a> · <a href="https://zenithw.space/pt-BR/downloads#windows">WinGet</a> · <a href="https://zenithw.space/pt-BR/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Por que o ZenithW? Conheça nossa história</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

**[Web 18.4 · Páginas mais leves e Desktop 5.1.3](https://zenithw.space/pt-BR/updates)**

O navegador deixou de verificar todos os links a cada avanço do download. O idioma é aplicado uma única vez na inicialização. Ao salvar o MP4 inteiro sem mudanças visuais, o Studio copia o vídeo diretamente. Ajustar o volume só processa o áudio. Cortes, mudanças no enquadramento ou na velocidade exigem nova codificação do vídeo.

## Início rápido

- **[Web](https://zenithw.space/pt-BR/)** — Abra no navegador, cole um link e escolha o formato. Não precisa instalar.
- **[Windows](https://zenithw.space/pt-BR/downloads#windows)** — Baixe ou instale pelo WinGet, abra o aplicativo e cole um link.
- **[Linux](https://zenithw.space/pt-BR/downloads#linux)** — Instale o pacote da sua distribuição e abra o aplicativo.
- **[macOS 12+ · Preview](https://zenithw.space/pt-BR/downloads#macos)** — Intel (x64) / Apple Silicon (arm64). Homebrew · `brew install ffmpeg aria2 deno`. Assinatura ad hoc sem notarização da Apple. O Gatekeeper pode bloquear a abertura.
- **[Android](https://zenithw.space/pt-BR/downloads#android)** — Instale o APK ou use Obtainium ou o repositório F-Droid.

### Docker

Clone o repositório e entre na pasta do projeto.

```bash
git clone https://github.com/boranseasonnew/zenithw.git
cd zenithw
cp .env.example .env
```

Depois de copiar `.env.example` para `.env`, defina um valor aleatório e seguro para `SECRET_KEY`.

```bash
docker compose up -d --build
```

Abra `http://localhost:8080` no navegador.

[Guia de hospedagem própria](docs/SELF_HOSTING.md)


## Baixar vídeos e áudios

[ZenithW Web](https://zenithw.space/pt-BR/) — Cole um link compatível, escolha o formato e baixe o arquivo. Os formatos disponíveis dependem da fonte. Para baixar em lote, adicione um link por linha.

Os downloads do YouTube estão desativados no serviço web público. Os aplicativos para desktop e Android e as instalações em servidor próprio usam suas próprias conexões. As restrições da fonte continuam valendo.

## Ferramentas de mídia

- **[Remux](https://zenithw.space/pt-BR/remux)** — Alterne entre MKV e MP4 sem recodificar as faixas compatíveis.
- **[Separador de áudio](https://zenithw.space/pt-BR/audio-separator)** — Separe os vocais da faixa instrumental de uma música.
- **[Converter](https://zenithw.space/pt-BR/convert)** — Extraia o áudio de um vídeo ou altere o formato de arquivos de áudio e vídeo.

[★ Dê uma estrela ao ZenithW no GitHub](https://github.com/boranseasonnew/zenithw)

<details>
<summary>ZenithW 18.2 · Temas de Re:Zero no ZenithW</summary>

<p align="center">
  <a href="https://zenithw.space/pt-BR/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/pt-BR.gif" width="800" alt="ZenithW 18.2 · Temas de Re:Zero no ZenithW"></a>
</p>

</details>

## Projeto

- [Interface web](frontend/) e [API](backend/)
- [Aplicativo para Windows, Linux e macOS](desktop/) · [Código-fonte do aplicativo Android](https://github.com/boranseasonnew/zenithw-android)

## Documentação

- [Uso e limitações](docs/USAGE.md)
- [Hospedagem em servidor próprio e desenvolvimento](docs/SELF_HOSTING.md)
- [Processamento de mídia no dispositivo](docs/LOCAL_MEDIA.md)
- [Status do serviço](https://zenithw.space/status) · [Atualizações](https://zenithw.space/pt-BR/updates)
- [Zenith Type](docs/TYPING.md)

## Ferramentas extras que rodam no navegador

- **[Editar imagem](https://zenithw.space/pt-BR/image-convert)** — Redimensione ou converta uma imagem, remova o fundo de cor sólida e salve um PNG transparente.
- **[Montar currículo](https://zenithw.space/pt-BR/cv)** — Escolha entre 15 modelos e exporte seu currículo em PDF no tamanho A4. Os rascunhos locais não incluem fotos.

[Notas da versão web](https://zenithw.space/pt-BR/updates)

## Uso responsável

Baixe apenas conteúdo que seja seu ou que você tenha permissão para usar. Respeite os termos das plataformas e os direitos autorais. O ZenithW não tem vínculo com as plataformas compatíveis.

O histórico de downloads da versão web fica no navegador. Os arquivos preparados expiram no servidor. O ZenithW não oferece armazenamento permanente na nuvem.

## Como contribuir

Relatos de erros, traduções e pull requests são bem-vindos. Leia o [guia de contribuição](CONTRIBUTING.md) ou [abra uma issue](https://github.com/boranseasonnew/zenithw/issues).

## 💜 Apoie o ZenithW

Ajude a manter o ZenithW gratuito e independente.

[SPONSOR.md (English)](SPONSOR.md) · [GitHub Sponsors](https://github.com/sponsors/boranseasonnew)

## Agradecimentos

O ZenithW usa yt-dlp, FFmpeg, Mediabunny e outros projetos de código aberto. Agradecemos a quem mantém esses projetos e a todas as pessoas que contribuem para o ZenithW.

## Licença

[AGPL-3.0-only](LICENSE). Os componentes de terceiros mantêm suas próprias licenças. Consulte os [avisos de terceiros](THIRD_PARTY_NOTICES.md).
