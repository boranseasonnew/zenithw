<p align="center">
  <img src="frontend/zenithw.png" width="64" height="64" alt="Logotipo do ZenithW">
</p>

<h1 align="center">ZenithW</h1>

<p align="center">
  O ZenithW é uma ferramenta de código aberto para baixar vídeos e áudios, extrair o som, converter arquivos e trocar o contêiner sem recodificar. Sem anúncios, assinaturas ou cadastro obrigatório.
</p>

<p align="center">
  <a href="https://zenithw.space/pt-BR/"><img src="assets/web-v18.3.svg" width="116" height="24" alt="ZenithW Web v18.3"></a>
  <a href="https://zenithw.space/pt-BR/downloads#windows"><img src="assets/windows-v5.1.1.svg" width="142" height="24" alt="ZenithW Windows v5.1.1"></a>
  <a href="https://zenithw.space/pt-BR/downloads#linux"><img src="assets/linux-v5.1.1.svg" width="120" height="24" alt="ZenithW Linux v5.1.1"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/pt-BR/downloads#android"><img src="https://img.shields.io/badge/Android-v3.1.3-eac994" height="24" alt="Android v3.1.3"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--only-eac994" alt="AGPL-3.0-only"></a>
  <a href="https://github.com/boranseasonnew/zenithw/releases"><img src="https://img.shields.io/github/v/release/boranseasonnew/zenithw?label=Versões&amp;color=eac994" alt="Versões"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/pt-BR/updates/v18.2/#releaseArticle"><img src="assets/tour/readme-18.2/pt-BR.gif" width="800" alt="ZenithW 18.2 · Temas de Re:Zero no ZenithW"></a>
</p>

<p align="center">
  <a href="https://zenithw.space/pt-BR/">ZenithW Web</a> · <a href="https://zenithw.space/pt-BR/downloads">Windows / Linux / Android</a> · <a href="https://zenithw.space/pt-BR/downloads#windows">WinGet</a> · <a href="https://zenithw.space/pt-BR/downloads#linux">Arch Linux</a> · <a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22space.zenithw.app.stable%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fboranseasonnew%2Fzenithw-android%22%2C%22author%22%3A%22boranseasonnew%22%2C%22name%22%3A%22ZenithW%22%7D">Obtainium</a> · <a href="https://boranseasonnew.github.io/zenithw-android/">ZenithW F-Droid repo</a>
</p>

<p align="center"><strong><a href="why_zenithw.md">✦ Por que o ZenithW? Conheça nossa história</a></strong></p>

[English](README.md) · [Türkçe](README.tr.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Azərbaycanca](README.az.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md)

Cole um link compatível, escolha o formato e baixe o arquivo. Os formatos disponíveis dependem da fonte.

[Se o ZenithW é útil para você, considere dar uma estrela ao projeto no GitHub. Isso ajuda mais pessoas a conhecer o ZenithW.](https://github.com/boranseasonnew/zenithw)

## Novidades da versão web 18.3

Abra Criar currículo em Ferramentas. Alterne entre 15 modelos mantendo o texto e a ordem das seções.

- **[Montar currículo](https://zenithw.space/pt-BR/cv)** — Preencha e-mail, telefone e links separadamente. No celular, alterne entre edição e visualização. Salve um PDF A4 pela janela de impressão do navegador.
- **[Editar imagem](https://zenithw.space/pt-BR/image-convert)** — Remova o fundo de cor sólida, ajuste a tolerância de cor e compare com o original. Quando o PNG transparente estiver pronto, o botão de download aparecerá na barra inferior.
- **Downloads em lote e menus** — Adicionar uma linha preserva o link selecionado. Baixar muda para Cancelar ao iniciar. Removemos as setas diagonais dos menus e links.

Se salvar o rascunho neste dispositivo, seu nome ficará parcialmente oculto quando voltar. Confirme para preencher os campos. A foto fica fora do rascunho.

[Criação de currículos e edição de imagens · 18.3](https://zenithw.space/pt-BR/updates)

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
