import {notes as notes185} from './v185-release-copy.mjs';
import {notes as notes184} from './v184-release-copy.mjs';
import {notes as notes183} from './v183-release-copy.mjs';
import {notes as notes182} from './v182-release-copy.mjs';
import {notes as notes181} from './v181-release-copy.mjs';
import { writeFileWithRetry as writeFileSync } from '../shared/build-files.mjs';
import { readFileSync, mkdirSync } from 'node:fs';
import vm from 'node:vm';
import {rows as v16Rows} from './v16-release-copy.mjs';
import {rows as v161Rows} from './v161-release-copy.mjs';
import {rows as v17Rows} from './v17-release-copy.mjs';
import {rows as v172Rows} from './v172-release-copy.mjs';
import {rows as v173Rows} from './v173-release-copy.mjs';
import {notes as notes180} from './v180-release-copy.mjs';
import {notes as notes174} from './v174-release-copy.mjs';
const rows=[...v16Rows,...v161Rows,...v17Rows,...v172Rows,...v173Rows];
const langs=['tr','en','de','fr','ru','vi','zh','ja'];
for(let i=0;i<langs.length;i++){const p=new URL('../frontend/locales/'+langs[i]+'.json',import.meta.url),catalog=JSON.parse(readFileSync(p,'utf8'));for(const row of rows){if(row.length!==8)throw Error('Incomplete release translation');catalog[row[0]]=row[i];catalog[row[1]]=row[i];}writeFileSync(p,JSON.stringify(catalog,null,2)+'\n','utf8');}

for (const notes of [notes174, notes180, notes181, notes182, notes183, notes184, notes185]) {
  for (const [language, copy] of Object.entries(notes)) {
    const path = new URL('../frontend/locales/' + language + '.json', import.meta.url);
    const catalog = JSON.parse(readFileSync(path, 'utf8'));
    if (copy.length !== notes.tr.length) throw Error('Missing release copy for ' + language);
    for (const platform of ['Android 3.1.2','Windows 5.1.0','Linux 5.1.0']) catalog[platform] = platform;
    copy.forEach((value, index) => {
      catalog[notes.tr[index]] = value;
      catalog[notes.en[index]] = value;
    });
    writeFileSync(path, JSON.stringify(catalog, null, 2) + '\n', 'utf8');
  }
}

const root = new URL('../frontend/', import.meta.url);
const read = (name) => readFileSync(new URL(name, root), 'utf8');
const write = (name, value) => {
  const file = new URL(name, root);
  mkdirSync(new URL('.', file), { recursive: true });
  writeFileSync(file, value, 'utf8');
};
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

// The release objects are the same trusted, checked-in data used by the browser.
// Evaluate only their declarations, not the DOM rendering code.
const context = { window: {} };
vm.createContext(context);
vm.runInContext(read('version.js'), context);
// Keep the shared README badge in sync with the website release.
const webVersion = escape(vm.runInContext('ZW_VERSION.ver', context).replace(/^v/, ''));
write('../assets/web.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="116" height="24" viewBox="0 0 116 24" role="img" aria-label="Web v${webVersion}">
  <title>Web v${webVersion}</title>
  <rect width="116" height="24" rx="5" fill="#29252f"/>
  <circle cx="13" cy="12" r="6.5" fill="none" stroke="#A78BFA" stroke-width="1.4"/>
  <path d="M6.8 12h12.4M13 5.5c2 1.8 2.8 4 2.8 6.5s-.8 4.7-2.8 6.5c-2-1.8-2.8-4-2.8-6.5s.8-4.7 2.8-6.5z" fill="none" stroke="#A78BFA" stroke-width="1"/>
  <text x="26" y="15.8" fill="#FFF3DE" font-family="Arial,sans-serif" font-size="10" font-weight="600">WEB</text>
  <text x="108" y="15.8" fill="#C4B5FD" text-anchor="end" font-family="Arial,sans-serif" font-size="10" font-weight="600">${webVersion}</text>
</svg>`);
const core = read('updates-core.99daf4ea6088.js');
vm.runInContext(core.slice(0, core.indexOf('let CUR_LANG=')) + '\nglobalThis.releaseData={versions:UPDATE_VERSIONS,current:CURRENT_RELEASES};', context);
vm.runInContext(read('updates-archive.07c744021db2.js'), context);
const { versions, current } = context.releaseData;
const releases = [...current, ...context.window.ZW_UPDATE_ARCHIVE];
if (releases.length !== versions.length || releases.some((release, index) => release.ver !== versions[index])) {
  throw new Error('Release data and version list are out of sync');
}

const template = readFileSync(new URL('./updates-template.html', import.meta.url), 'utf8');
const render = (release, index) => {
  const title = `${release.ver} — ${release.titleTr} — ZenithW`;
  const description = `ZenithW ${release.ver}: ${release.titleTr}. ${release.introTr[0]}`.slice(0, 220);
  const canonical = index === 0 ? 'https://zenithw.space/updates' : `https://zenithw.space/updates/${release.ver}/`;
  const intro = release.introTr.map(paragraph => `<p>${paragraph}</p>`).join('\n');
  const video = "<video class=\"upd-film\" controls playsinline preload=\"none\" width=\"1080\" height=\"1920\" aria-label=\"ZenithW × Re:Zero · 0:19\" poster=\"/release-media/zenithw-182.webp\" src=\"/release-media/zenithw-182.mp4\"></video>";
  const lead = release.themeTr ? `<div class="upd-feature"><div class="upd-intro" id="updIntro">${intro}<p><a href="/settings#appearance">${escape(release.themeTr)}</a></p></div>${video}</div>` : `<div class="upd-intro" id="updIntro">${intro}</div>`;
  const sections = release.sections.map((section, sectionIndex) => `<section class="upd-section" id="release-section-${sectionIndex + 1}"><h3>${section.tool ? `<a href="${section.tool}">${escape(section.hTr)}</a>` : escape(section.hTr)}</h3><p>${section.pTr}</p>${section.platform ? `<a class="release-download" href="/downloads#${section.platform}"><span>İndirmeler</span> · ${section.hEn}</a>` : ""}</section>`).join('\n');
  const newer = index > 0 ? `<a class="upd-nav-link" href="${index === 1 ? '/updates' : '/updates/' + versions[index - 1] + '/'}"><span class="upd-nav-label">yeni sürüm</span>← ${versions[index - 1]}</a>` : '<span aria-hidden="true"></span>';
  const older = index < versions.length - 1 ? `<a class="upd-nav-link next" href="/updates/${versions[index + 1]}/"><span class="upd-nav-label">eski sürüm</span>${versions[index + 1]} →</a>` : '<span aria-hidden="true"></span>';
  return template
    .replace(/<script src="\/version\.js\?v=[^"]+"(?: defer)?><\/script>/, `<script src="/version.js?v=${release.ver.replace(/^v/, '')}" defer></script>`)
    .replace(/<title id="pgTitle">.*?<\/title>/, `<title id="pgTitle">${escape(title)}</title>`)
    .replace(/<meta name="description" id="pgDesc" content="[^"]*">/, `<meta name="description" id="pgDesc" content="${escape(description)}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${canonical}">`)
    .replace(/(<span class="upd-ver-badge" id="updBadge">).*?(<\/span>)/, `$1${escape(release.ver)}$2`)
    .replace(/(<span class="upd-top-date" id="updDate">).*?(<\/span>)/, `$1${escape(release.dateTr)}$2`)
    .replace('<select id="verPicker" aria-label="Sürüm seç" onchange="jumpTo(this.value)"></select>', `<select id="verPicker" aria-label="Sürüm seç" onchange="jumpTo(this.value)">${versions.map(version => `<option value="${version}"${version === release.ver ? ' selected' : ''}>${version}</option>`).join('')}</select>`)
    .replace('<h2 class="upd-post-title" id="updPostTitle"></h2>', `<h2 class="upd-post-title" id="updPostTitle">${escape(release.titleTr)}</h2>`)
    .replace('<div class="upd-intro" id="updIntro"></div>', lead)
    .replace('<nav class="upd-recent" id="updRecent" aria-label="Son sürümler"></nav>', `<nav class="upd-recent" id="updRecent" aria-label="Son sürümler">${current.slice(0,8).map(item => `<a href="${item.latest ? '/updates' : '/updates/' + item.ver + '/'}"${item.ver === release.ver ? ' aria-current="page"' : ''}><span>${item.ver}</span><span class="upd-archive-title">${escape(item.titleTr)}</span></a>`).join('')}</nav>`)
    .replace('<nav id="updContents" aria-label="Güncelleme bölümleri"></nav>', `<nav id="updContents" aria-label="Güncelleme bölümleri">${release.sections.map((section, sectionIndex) => `<a href="#release-section-${sectionIndex + 1}"><span aria-hidden="true">${String(sectionIndex + 1).padStart(2, '0')}</span>${escape(section.hTr)}</a>`).join('')}</nav>`)
    .replace('<div id="updSections"></div>', `<div id="updSections">${sections}</div>`)
    .replace('<div class="upd-outro" id="updOutro"></div>', `<div class="upd-outro" id="updOutro">${escape(release.outroTr)}</div>`)
    .replace('<nav class="upd-nav-row" id="updNavRow" aria-label="Sürüm gezinmesi"></nav>', `<nav class="upd-nav-row" id="updNavRow" aria-label="Sürüm gezinmesi">${newer}${older}</nav>`);
};

releases.forEach((release, index) => {
  const html = render(release, index);
  if (index === 0) write('updates.html', html);
  write(`updates/${release.ver}/index.html`, html);
});
let sitemap = read('sitemap.xml').replace(/\s*<!-- generated update versions -->[\s\S]*?<!-- end generated update versions -->/, '');
sitemap = sitemap.replace(/\s*<url><loc>https:\/\/zenithw\.space\/updates\/v[0-9.]+\/?<\/loc>[\s\S]*?<\/url>/g, '');
const entries = versions.slice(1).map(version => `  <url><loc>https://zenithw.space/updates/${version}/</loc></url>`).join('\n');
sitemap = sitemap.replace('</urlset>', `  <!-- generated update versions -->\n${entries}\n  <!-- end generated update versions -->\n</urlset>`);
write('sitemap.xml', sitemap);
console.log(`Generated ${releases.length} update pages`);
