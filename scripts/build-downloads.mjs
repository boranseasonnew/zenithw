import { writeFileWithRetry as writeFileSync } from '../shared/build-files.mjs';
import { readFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import macCopy from '../shared/macos-preview.json' with { type:'json' };
import { downloadCopy } from './downloads-content.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const frontend = join(root,'frontend');
const config = JSON.parse(readFileSync(join(root,'shared/site-config.json'),'utf8'));
const escape = value => String(value).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const write = (file, text) => { const path=join(frontend,file); if(existsSync(path)&&readFileSync(path,'utf8')===text)return; mkdirSync(dirname(path),{recursive:true});writeFileSync(path,text); };
for(const value of [config.telegram,config.android.obtainium,config.android.communityRepo,config.windows.release,config.windows.installer.url,config.windows.installerArm64.url,config.android.release,...config.android.apks.map(apk=>apk.url),config.linux.deb,config.linux.rpm,config.linux.arch,config.linux.checksums].filter(Boolean)) {
 const url=new URL(value);if(url.protocol!=='https:')throw new Error('Downloads require HTTPS URLs');
}
for(const platform of ['windows','android'])for(const store of Object.values(config[platform].stores)) {
 if(!['available','coming','review','rejected'].includes(store.status))throw new Error('Unknown store status');
 if(store.status==='available'&&!store.url&& !store.packageId)throw new Error('Available store requires a destination');
}
for(const [lang,copy] of Object.entries(downloadCopy)) {
 const path=join(frontend,'locales',lang+'.json');const catalog=JSON.parse(readFileSync(path,'utf8'));
 for(const [key,value] of Object.entries(copy)){catalog[key]=value;catalog[downloadCopy.tr[key]]=value;}
 write('locales/'+lang+'.json',JSON.stringify(catalog,null,2)+'\n');
}
const copy=JSON.parse(readFileSync(join(frontend,'locales/tr.json'),'utf8'));
const t=key=>escape(copy[key]||key);
const label=(key)=>`data-l10n="${escape(JSON.stringify({'text:0':key}))}"`;
const text=(tag,key,attrs='')=>`<${tag} ${attrs} ${label(key)}>${t(key)}</${tag}>`;
const external=(url,key,cls='download-action')=>`<a class="${cls}" href="${escape(url)}" target="_blank" rel="noopener noreferrer" ${label(key)}>${t(key)}</a>`;
const status=state=>text('span',({available:'Available',coming:'Coming Soon',review:'Under Review',rejected:'Rejected'})[state],`class="status status-${state}"`);

const size = bytes => (bytes / 1e6).toFixed(1) + ' MB';
const icon = (name, extra='') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${{
 download:'<path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4"/>',
 file:'<path d="M14 3H6v18h12V7l-4-4Zm0 0v5h4M9 12h6m-6 4h6"/>',
 device:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/>',
 settings:'<path d="m9 3-1 3-3 1 1 3-2 2 2 2-1 3 3 1 1 3h6l1-3 3-1-1-3 2-2-2-2 1-3-3-1-1-3H9Z"/><circle cx="12" cy="12" r="3"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 chevron:'<path d="m9 5 7 7-7 7"/>'
}[name]}</svg>`;
const brand = (file, cls='') => `<img class="brand-logo ${cls}" src="/brands/${file}" width="32" height="32" alt="" aria-hidden="true" decoding="async">`;
const rowHeading = (name, file, state, wordmark=false) => `<span class="channel-brand">${brand(file,wordmark?'wordmark':'')}<span${wordmark?' class="sr-only"':''}>${escape(name)}</span></span>${(name==='Microsoft Store' || name==='WinGet') && state==='available'?text('span','Approved','class="status status-available"'):state?status(state):''}${icon('chevron','class="row-chevron"')}`;
function storeRow(name, store, logo, wordmark=false) {
 const destination=store.status==='available'?store.url:store.reviewUrl;
 return destination ? `<a class="channel-row" href="${escape(destination)}" target="_blank" rel="noopener noreferrer">${rowHeading(name,logo,store.status,wordmark)}</a>` : `<div class="channel-row channel-pending">${rowHeading(name,logo,store.status,wordmark)}</div>`;
}
const command=`winget install --id ${config.windows.stores.winget.packageId} --exact --source winget`;
const winget=`<details class="channel-details"><summary>${rowHeading('WinGet','winget.png',config.windows.stores.winget.status)}</summary><div class="channel-content">${config.windows.stores.winget.status==='available'?'':text('p','This command will be available after the WinGet package is approved.')}<div class="command"><code>${escape(command)}</code><button type="button" data-copy-command="${escape(command)}" hidden ${label('Copy')}>${t('Copy')}</button></div></div></details>`;
const github = platform => `<details class="channel-details"><summary>${rowHeading('GitHub Releases','github.svg')}</summary><div class="channel-content">${external(platform.release,'View release')}${external(platform.checksums,'Checksums')}</div></details>`;
const youtubeApps = `<section class="downloads-availability" aria-labelledby="downloads-youtube-title"><h2 id="downloads-youtube-title">YouTube</h2>${text('p', "YouTube downloads are available in the Windows, Linux and Android apps. Age verification or sign-in may require session cookies. Use an eligible session for content you have permission to access. Results vary by source, network and session.")}</section>`;
const featureItems = {
  "windows": [
    "Queue links and playlists, and prepare new downloads while transfers continue.",
    "Track progress, speed and estimated time, and manage concurrent downloads.",
    "Choose video, audio and subtitle formats, cover art and metadata before saving.",
    "Use trimming, subtitles and SponsorBlock options. Manage local history, download profiles, filenames and notifications.",
    "Manage browser sessions, SponsorBlock, proxies and playlist preferences in separate settings categories.",
    "Remux local files without re-encoding, convert video and audio, and resize or export images as PNG, JPEG and WebP."
  ],
  "android": [
    "Open download configuration immediately and see real metadata progressively, with a reusable analysis runtime.",
    "Batch downloads have their own screen. Add up to 50 link rows with the + button.",
    "Track downloads on the home screen with cover art, duration, file size and live progress.",
    "Select playlist items without slowing individual downloads, and return to your previous position in settings.",
    "Choose video and audio formats, quality and download profiles. Manage browser sessions for supported sources and filename preferences in Settings.",
    "Remux local files without re-encoding, convert video and audio, and resize or export images as PNG, JPEG and WebP."
  ]
};
const featureList = platform => '<ul>' + featureItems[platform].map(key=>text('li',key)).join('') + text('li','Internet access and enough free storage for your media files are required.') + '</ul>';
const features = platform => `<details class="download-details"><summary>${icon('settings')}<span ${label('Features and requirements')}>${t('Features and requirements')}</span><span class="details-plus" aria-hidden="true">+</span></summary><div class="details-content">${text('p',platform==='android'?'Android 7.0+ (API 24). Select arm64-v8a, armeabi-v7a or x86_64 to match your device.':'Windows 10/11, 64-bit. The Microsoft Store package requires Windows 10 version 2004 (build 19041) or newer.')}${platform==='windows'?text('p', "Windows requires Microsoft Edge WebView2. The x64 and ARM64 installers are separate. The ARM64 edition uses emulation for x64 media tools."):''}${featureList(platform)}</div></details>`;
const heading=(name,key,file)=>`<header class="platform-heading"><span class="platform-icon">${brand(file)}</span><div><h2 id="${key}-title">${name}</h2><p>v${config[key].version} · ${escape(config[key].requirements)}</p></div></header>`;
const windows=`<section class="platform" id="windows" aria-labelledby="windows-title">${heading('Windows','windows','windows.svg')}<div class="primary-download"><a class="download-primary" href="${escape(config.windows.installer.url)}">${icon('download')}<span ${label('Download for Windows')}>${t('Download for Windows')}</span></a><p><span ${label('Installation file')}>${t('Installation file')}</span> · MSI · x64</p><a class="download-secondary" href="${escape(config.windows.installerArm64.url)}">${icon('file')}<span ${label('Windows ARM64 installer')}>${t('Windows ARM64 installer')}</span></a><p>ARM64 · EXE</p></div><div class="channel-group">${text('p','Alternative download sources','class="channel-label"')}${storeRow('Microsoft Store',config.windows.stores.microsoft,'microsoft-store-icon.svg')}${winget}${github(config.windows)}</div>${features('windows')}</section>`;
const otherApks=`<details class="file-picker"><summary>${icon('device')}<span ${label('Other device options')}>${t('Other device options')}</span><span aria-hidden="true">⌄</span></summary><ul class="file-list">${config.android.apks.map((apk,index)=>`<li><a href="${escape(apk.url)}"><span>${escape(apk.abi)}<span ${label(['Most modern Android phones','Older 32-bit Android devices','Android x64 devices and emulators'][index])}>${t(['Most modern Android phones','Older 32-bit Android devices','Android x64 devices and emulators'][index])}</span></span><small>${size(apk.bytes)}${icon('download')}</small></a></li>`).join('')}</ul></details>`;

const uptodown=`<details class="channel-details uptodown-rejected"><summary>${rowHeading('Uptodown','uptodown-icon.svg',config.android.stores.uptodown.status)}</summary><div class="channel-content">${text('p','Uptodown declined to list ZenithW, citing concerns that the app may be used to download copyrighted or other third-party-protected content.')}${text('p','That description does not reflect what ZenithW is. ZenithW is an open-source media workspace, not a piracy service. Downloading is one part of the project, alongside media conversion, remuxing, audio separation, GIF creation and other media tools. ZenithW does not distribute copyrighted media.')}${text('p','We disagree with this characterization, but we respect Uptodown’s decision and will not appeal it. The Android release remains available directly from GitHub.')}${external(config.android.release,'Download Android from GitHub Releases')}</div></details>`;
const androidChannels = `
  <a class="channel-row" href="${escape(config.android.obtainium)}" target="_blank" rel="noopener noreferrer"><span class="channel-brand">${icon('device')}<span>Obtainium</span></span>${icon('chevron','class="row-chevron"')}</a>
  <a class="channel-row" href="${escape(config.android.communityRepo)}" target="_blank" rel="noopener noreferrer"><span class="channel-brand">${brand('f-droid-icon.svg')}${text('span','ZenithW repository')}</span>${icon('chevron','class="row-chevron"')}</a>`;
const android=`<section class="platform" id="android" aria-labelledby="android-title">${heading('Android','android','android.svg')}<div class="primary-download"><a class="download-primary" href="${escape(config.android.apks[0].url)}">${icon('download')}<span ${label('Download for Android')}>${t('Download for Android')}</span></a><p>APK · ${escape(config.android.apks[0].abi)} · ${size(config.android.apks[0].bytes)}</p>${otherApks}</div><div class="channel-group">${text('p','Alternative download sources','class="channel-label"')}${androidChannels}${storeRow('F-Droid',config.android.stores.fdroid,'f-droid-icon.svg')}${uptodown}${github(config.android)}</div>${features('android')}</section>`;
const archCommand = "sudo pacman -U ./" + new URL(config.linux.arch).pathname.split("/").pop();
const linuxDistributionLinks = `
  <div class="linux-channels">
    <details class="channel-details">
      <summary>${text('span','Install on Arch Linux')}${icon('chevron')}</summary>
      <div class="channel-content">
        ${text('p','Arch package instructions')}
        <pre class="install-command"><code>${escape(archCommand)}</code></pre>
        <a class="download-action" href="${escape(config.linux.checksums)}">SHA256SUMS.txt</a>
      </div>
    </details>
  </div>`;
const linux=`<section class="platform linux-platform" id="linux" aria-labelledby="linux-title">${heading('Linux','linux','linux.svg')}<div class="primary-download"><a class="download-primary" href="${escape(config.linux.deb)}">${icon('download')}<span>Debian 13 / Ubuntu 24.04 · DEB</span></a><a class="download-secondary" href="${escape(config.linux.rpm)}">${icon('download')}<span>Fedora 43 · RPM</span></a><a class="download-secondary" href="${escape(config.linux.arch)}">${icon('download')}<span>Arch Linux · .pkg.tar.zst</span></a></div>${linuxDistributionLinks}<details class="download-details"><summary>${icon('settings')}<span ${label('Features and requirements')}>${t('Features and requirements')}</span><span class="details-plus" aria-hidden="true">+</span></summary><div class="details-content"><div class="linux-intro"><p ${label('Linux distros introduction')}>${t('Linux distros introduction')}</p></div><div class="linux-distros" aria-label="${t('Supported distributions')}"><span>Debian 13</span><span>Ubuntu 24.04</span><span>Fedora 43</span><span>Arch Linux</span></div><div class="linux-note">${icon('settings')}${text('p','Linux runtime requirements')}</div>${text('p','Linux package compatibility')}${external('https://rpmfusion.org/Configuration','Enable RPM Fusion Free')}${featureList('windows')}</div></details></section>`;

const mac = config.macos;
const macBase = 'https://github.com/boranseasonnew/zenithw/releases/download/v'+config.windows.version+'/Zenith-'+config.windows.version+'-macOS-';
if (mac.version !== config.windows.version || mac.silicon !== macBase+'arm64.dmg' || mac.intel !== macBase+'x64.dmg')
  throw new Error('Unexpected macOS release or package URL');
const brew = 'brew install ffmpeg aria2 deno';
const macos = `<section class="platform mac-platform" id="macos" aria-labelledby="macos-title">
  ${heading('macOS','macos','apple.svg')}
  <div class="primary-download">
    <a class="download-primary" href="${escape(mac.silicon)}">${icon('download')}<span>Apple Silicon</span></a>
    <p>ARM64 · DMG · Preview</p>
    <a class="download-secondary" href="${escape(mac.intel)}">${icon('download')}<span>Intel</span></a>
    <p>x64 · DMG · Preview</p>
  </div>
  <div class="channel-group">
    <h3>Homebrew</h3>
    <code>${brew}</code>
    <p>${escape(macCopy.tr)}</p>
    <div class="mac-links"><a class="download-action" href="${escape(config.windows.release)}">GitHub Releases</a><a class="download-action" href="${escape(config.windows.checksums)}">SHA256SUMS.txt</a></div>
  </div>
  <details class="download-details"><summary>${icon('settings')}<span ${label('Features and requirements')}>${t('Features and requirements')}</span><span class="details-plus" aria-hidden="true">+</span></summary><div class="details-content">${featureList('windows')}</div></details>
</section>`;
const languages={tr:'Türkçe',en:'English',de:'Deutsch',fr:'Français',ru:'Русский',vi:'Tiếng Việt',zh:'中文',ja:'日本語',es:'Español',id:'Bahasa Indonesia',az:'Azərbaycanca',hi:'हिन्दी','pt-BR':'Português (Brasil)'};
const languageSelect=`<label class="downloads-language"><span class="sr-only" data-l10n="{&quot;text:0&quot;:&quot;Language&quot;}">Dil</span><select id="langSelect" data-site-language aria-label="Dil" data-l10n="{&quot;aria-label&quot;:&quot;Language&quot;}">${Object.entries(languages).map(([id,name])=>`<option value="${id}">${id.toUpperCase()} · ${name}</option>`).join('')}</select></label>`;
const tabs=`<div class="platform-tabs" id="platformTabs" hidden aria-label="${t('Choose your platform')}" data-l10n="${escape(JSON.stringify({'aria-label':'Choose your platform'}))}"><button id="windowsTab" type="button" data-platform="windows" aria-controls="windows">${brand('windows.svg')}Windows</button><button id="linuxTab" type="button" data-platform="linux" aria-controls="linux">${brand('linux.svg')}Linux</button><button id="macosTab" type="button" data-platform="macos" aria-controls="macos">${brand('apple.svg')}macOS</button><button id="androidTab" type="button" data-platform="android" aria-controls="android">${brand('android.svg')}Android</button></div>`;
write('downloads.html',`<!DOCTYPE html>
<html lang="tr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${t('Download ZenithW')} | Windows · Linux · macOS · Android</title><meta name="description" content="${t('Windows, Linux or Android. Free, open source and ad-free.')} Windows ${config.windows.version} · Android ${config.android.version}"><link rel="canonical" href="${config.origin}/downloads"><meta name="robots" content="index, follow"><meta name="theme-color" content="#0d0e10"><link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/downloads.css"><link rel="stylesheet" href="/site-language.css"><script src="/site-language.js"></script><script src="/downloads.js" defer></script></head><body><a class="downloads-skip" href="#main">İçeriğe geç</a><div class="downloads-shell"><header class="downloads-header zw-resource-header"><a class="downloads-brand" href="/"><img src="/zenithw.png" width="32" height="32" alt="">ZenithW</a><nav class="downloads-nav zw-resource-links" aria-label="ZenithW">${text('a','Home','href="/"')}${text('a','Guides','href="/guides"')}${text('a','Downloads','href="/downloads" aria-current="page"')}${text('a','Updates','href="/updates"')}${text('a','Support','href="/support"')}</nav>${languageSelect}<details class="downloads-menu"><summary aria-label="${t('Open navigation')}" data-l10n="${escape(JSON.stringify({'aria-label':'Open navigation'}))}">${icon('menu')}</summary><nav aria-label="ZenithW">${text('a','Home','href="/"')}${text('a','Guides','href="/guides"')}${text('a','Downloads','href="/downloads" aria-current="page"')}${text('a','Updates','href="/updates"')}${text('a','Support','href="/support"')}<a href="/settings">Ayarlar</a></nav></details></header><main id="main"><header class="downloads-hero">${text('h1','Your device. Your ZenithW.')}<p><a href="#windows">Windows</a> · <a href="#linux">Linux</a> · <a href="#macos">macOS</a> · <a href="#android">Android</a></p></header>${tabs}<div class="platform-grid">${windows}${linux}${macos}${android}</div><p class="copy-status" id="copy-status" role="status" aria-live="polite"></p>${youtubeApps}</main><footer class="downloads-footer"><a class="downloads-brand" href="/"><img src="/zenithw.png" width="25" height="25" alt="">ZenithW</a>${text('p','Free. Open source. In your control.')}<nav aria-label="ZenithW"><a href="https://github.com/boranseasonnew/zenithw" target="_blank" rel="noopener noreferrer">GitHub</a><a href="/about/privacy">Gizlilik</a><a href="/support">Destek</a><a href="/settings">Ayarlar</a></nav></footer><details class="brand-credits">${text('summary','Brand credits')}<p>Android is a trademark of Google LLC. The Android robot is reproduced or modified from work created and shared by Google and used according to terms described in the <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">Creative Commons 3.0 Attribution License</a>.</p><p>Apple, the Apple logo and macOS are trademarks of Apple Inc. Windows, Microsoft Store and WinGet marks belong to Microsoft. GitHub, F-Droid and Uptodown marks belong to their respective owners.</p></details></div></body></html>\n`);
console.log('Downloads hub generated with current release features, requirements and localized catalogs.');
