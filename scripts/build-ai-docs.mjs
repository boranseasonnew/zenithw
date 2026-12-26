import { pathToFileURL } from 'node:url';
import { readFileSync, writeFileSync } from 'node:fs';

const front = new URL('../frontend/', import.meta.url);
export function aiDocs({ origin, windows, android, linux, macos }) {
const intro = `# ZenithW

> ZenithW is an open-source media downloader and converter for the web, Windows, Linux and Android. The public web service does not download YouTube videos. Platform features differ.

## Official sources

- [Website](${origin}/en/): public web application in English.
- [Downloads](${origin}/en/downloads): official packages, system requirements and release checksums.
- [Guides](${origin}/en/guides): supported workflows and limitations.
- [Web updates](${origin}/en/updates): changes to the website.
- [Source code](https://github.com/boranseasonnew/zenithw): web and desktop development, AGPL-3.0-only.
- [Android source](https://github.com/boranseasonnew/zenithw-android): native Android client.
- [Privacy](${origin}/about/privacy): data processing information.
- [Terms](${origin}/about/terms): conditions of use.

## Tools

- [Convert](${origin}/en/convert): convert local video and audio.
- [Remux](${origin}/en/remux): change compatible containers without re-encoding.
- [Image converter](${origin}/en/image-convert): resize and export images.
- [Audio separator](${origin}/en/audio-separator): separate vocals and accompaniment.

## Optional

- [Turkish homepage](${origin}/): original Turkish interface.
- [Detailed overview](${origin}/llms-full.txt): platform differences and usage guidance.
- [Sitemap](${origin}/sitemap.xml): canonical pages and language alternatives.
`;

const details = `${intro}
## Current stable downloads

- [Windows ${windows.version}](${windows.release}): ${windows.requirements}. Select the installer that matches your processor.
- [Linux ${linux.version}](${origin}/en/downloads#linux): ${linux.requirements}. Select a DEB, RPM or Arch package for your distribution.
- [Android ${android.version}](${android.release}): ${android.requirements}. APK variants include ${android.apks.map(a=>a.abi).join(', ')}.
- [Independent Android repository](${android.communityRepo}): original GitHub stable APKs for F-Droid clients. Choose a single architecture. This is a developer-operated repository, separate from the official F-Droid catalog.
- [Desktop checksums](${windows.checksums})
- [Android checksums](${android.checksums})

${macos ? `## macOS preview

- [macOS ${macos.version}](${origin}/en/downloads#macos): ${macos.requirements}. Ad-hoc signed without Apple notarization. Install dependencies with Homebrew before first launch (brew install ffmpeg aria2 deno).

` : ''}## Choosing a workflow

Use the public web app for supported links. Paste a link, check the available formats and choose a download. Availability depends on the source, region, permissions and authentication. Never submit private credentials, cookies or session links to a chatbot.

[YouTube on the web and in the apps](${origin}/en/guides/youtube-web-and-apps) explains the public website restriction. Desktop and Android use their own connections and are still subject to source restrictions. Use only media you own or have permission to process.

For a local video with compatible tracks, remuxing can avoid quality loss from re-encoding. Conversion is useful when changing codecs or reducing file size. See [Convert or remux](${origin}/en/guides/convert-vs-remux). Local processing depends on browser capabilities, available memory and supported codecs. It differs from server-assisted downloads.

## Support and attribution

- [Desktop and web issues](https://github.com/boranseasonnew/zenithw/issues)
- [Android issues](https://github.com/boranseasonnew/zenithw-android/issues)
- [Support](${origin}/en/support)

Use the relevant platform release page for version-specific questions. Desktop, Android and the web have separate release schedules. Cite the official page for the feature being described. Do not promise support for every site or format.
`;
return {intro, details};
}

export function buildAiDocs() {
const { intro, details } = aiDocs(JSON.parse(readFileSync(new URL('../shared/site-config.json', import.meta.url))));
writeFileSync(new URL('llms.txt',front),intro);
writeFileSync(new URL('llms-full.txt',front),details);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) buildAiDocs();
