<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="Logotipo do ZenithW">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  O ZenithW é uma ferramenta de código aberto para baixar vídeos e áudios, extrair o som, converter arquivos e trocar o contêiner sem recodificar. Sem anúncios, assinaturas ou cadastro obrigatório.
</p>

<p align="center">
  <a href="https://zenithw.space/pt-BR/"><img src="assets/web-v18.1.svg" width="116" height="24" alt="ZenithW Web v18.1"></a>
  <a href="https://zenithw.space/pt-BR/downloads#windows"><img src="assets/windows-v5.1.0.svg" width="142" height="24" alt="ZenithW Windows v5.1.0"></a>
  <a href="https://zenithw.space/pt-BR/downloads#linux"><img src="assets/linux-v5.1.0.svg" width="120" height="24" alt="ZenithW Linux v5.1.0"></a>
  <a href="https://zenithw.space/pt-BR/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.2-eac994" height="24" alt="Android v3.1.2"></a>
</p>

<p align="center">
  <a href="https://github.com/boranseasonnew/zenithw"><img src="https://img.shields.io/github/stars/boranseasonnew/zenithw?color=eac994" alt="Estrelas no GitHub"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Versões&amp;color=eac994" alt="Versões"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/pt-BR/"><img src="assets/tour/readme-18.1/pt-BR.gif" width="900" alt="ZenithW · Web, Windows, Linux, Android"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/pt-BR/">ZenithW Web</a> · <a href="https://zenithw.space/pt-BR/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/pt-BR/downloads#windows">WinGet</a> · <a href="https://zenithw.space/pt-BR/downloads#linux">Cloudsmith</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Por que o ZenithW? Conheça nossa história</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md)

Cole um link compatível, escolha o formato e baixe o arquivo. Os formatos disponíveis dependem da fonte.

[Se o ZenithW é útil para você, considere dar uma estrela ao projeto no GitHub. Isso ajuda mais pessoas a conhecer o ZenithW.](https://github.com/boranseasonnew/zenithw)

## Recursos

- Baixe conteúdo de fontes compatíveis usando um link.
- Extraia e processe o áudio de arquivos de mídia.
- Converta formatos de mídia e transfira fluxos MKV/MP4 compatíveis para outro contêiner sem recodificar.
- Converta e redimensione imagens diretamente no navegador.
- Separe os vocais do acompanhamento instrumental com o Audio Separator.

## Início rápido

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

## Novidades da versão web 18.1

No computador, o menu fica em cima. No celular, fica embaixo. Histórico e configurações estão a um toque. No celular, abra Mais para ver o suporte e as novidades. Em Ferramentas, separe vozes com IA e converta imagens, vídeos e áudio. Em telas largas, o Remux mostra o arquivo e as opções de saída lado a lado.

[Um novo visual para o ZenithW · 18.1](https://zenithw.space/pt-BR/updates)

## Novidades da versão web 18.0

No ZenithW Web 18.0, você pode enfileirar arquivos, definir um tamanho alvo para os vídeos e conferir os dados da mídia antes do processamento.

Escolha WebM, MP4 ou WAV na seção de lotes do Convert. Os arquivos são processados um por vez no seu dispositivo. Se o vídeo ultrapassar a meta, o ZenithW tenta mais uma vez com uma taxa de bits menor. Baixe cada resultado separadamente.

- **[Android 3.1.2](https://zenithw.space/pt-BR/downloads#android)** O painel de download reúne o tipo de mídia, o formato e a qualidade. Os downloads reutilizam as prévias e mantêm o arquivo local se houver uma falha ao salvar. Remux e Convert têm painéis separados. Você pode redimensionar imagens no celular e salvá-las em PNG, JPEG ou WebP.
- **[Windows 5.1.0](https://zenithw.space/pt-BR/downloads#windows)** Veja a prévia e escolha a qualidade na mesma janela. As seções Downloads e Histórico ganharam novos layouts. Há dez temas disponíveis, incluindo Mist, Aurora, Ocean, Sakura, Sunset e os temas ilustrados Pumpkin, Christmas, Witcher, Cat e Dog. O aplicativo inclui Remux, Convert e Image Separator e aceita tamanhos personalizados como 3000 × 3000. Os instaladores MSI são compatíveis com x64 e ARM64.
- **[Linux 5.1.0](https://zenithw.space/pt-BR/downloads#linux)** Chegou a primeira versão para Linux. Em sistemas x86_64, escolha DEB para Ubuntu ou Debian e RPM para Fedora. A página de downloads lista as distribuições compatíveis e os instaladores de cada plataforma.

[Conversão em lote e compactação de vídeo · 18.0](https://zenithw.space/pt-BR/updates)

Windows e Linux compartilham a versão 5.1.0 para desktop. A versão web e o aplicativo Android têm numerações próprias.

## Projeto

- [Interface web](frontend/) e [API](backend/)
- [Aplicativo para Windows e Linux](desktop/) · [Código-fonte do aplicativo Android](https://github.com/boranseasonnew/zenithw-android)

## Documentação

- [Uso e limitações](docs/USAGE.md)
- [Hospedagem em servidor próprio e desenvolvimento](docs/SELF_HOSTING.md)
- [Processamento de mídia no dispositivo](docs/LOCAL_MEDIA.md)
- [Status do serviço](https://zenithw.space/status) · [Atualizações](https://zenithw.space/pt-BR/updates)

Os downloads do YouTube estão desativados no serviço web público. Os aplicativos para desktop e Android e as instalações em servidor próprio usam suas próprias conexões. As restrições da fonte continuam valendo.

## Uso responsável

Baixe apenas conteúdo que seja seu ou que você tenha permissão para usar. Respeite os termos das plataformas e os direitos autorais. O ZenithW não tem vínculo com as plataformas compatíveis.

O histórico de downloads da versão web fica no navegador. Os arquivos preparados expiram no servidor. O ZenithW não oferece armazenamento permanente na nuvem.

## Como contribuir

Relatos de erros, traduções e pull requests são bem-vindos. Leia o [guia de contribuição](CONTRIBUTING.md) ou [abra uma issue](https://github.com/boranseasonnew/zenithw/issues).

## Agradecimentos

O ZenithW usa yt-dlp, FFmpeg, Mediabunny e outros projetos de código aberto. Agradecemos a quem mantém esses projetos e a todas as pessoas que contribuem para o ZenithW.

## Licença

[AGPL-3.0-only](LICENSE). Os componentes de terceiros mantêm suas próprias licenças. Consulte os [avisos de terceiros](THIRD_PARTY_NOTICES.md).
