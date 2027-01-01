import {notes as v185Copy} from '../scripts/v185-release-copy.mjs';
import {notes as v184Copy} from '../scripts/v184-release-copy.mjs';
import {notes as v183Copy} from '../scripts/v183-release-copy.mjs';
import {notes as v182Copy} from '../scripts/v182-release-copy.mjs';
import {notes as v181Copy} from '../scripts/v181-release-copy.mjs';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';
import {notes as v180Copy} from '../scripts/v180-release-copy.mjs';
import {notes as v174Copy} from '../scripts/v174-release-copy.mjs';

const read = path => readFileSync(new URL(`../frontend/${path}`, import.meta.url), 'utf8');

test('Tool menu and release links omit decorative diagonal arrows', () => {
  const shell=read('site-shell.js');
  for(const tool of ['/cv','/image-convert','/audio-separator','/remux','/convert','/typing']){
    assert.ok(shell.includes("'"+tool+"'"),tool);
  }
  for(const path of ['site-shell.js','updates-core.99daf4ea6088.js','audio-tools.css',
    'updates.html','about.html','support.html','guides.html','audio-separator.html']){
    assert.doesNotMatch(read(path),/↗|&#8599;|&#x2197;|&nearr;/i,path);
  }
});

test('release notes are present in the first HTML without JavaScript', () => {
  const latest = read('updates.html');
  const older = read('updates/v14.4/index.html');
  assert.ok(latest.includes(v180Copy.tr[1]));
  assert.match(read('updates/v17.4/index.html'), /Amber ve Linux desteği/);
  assert.match(read('updates/v16.1/index.html'), /Zenith Type: ritmini bul/);
  assert.match(read('updates/v17.3/index.html'), /Vimeo web desteği geri döndü/);
  assert.match(read('updates/v16.0/index.html'), /Dosyanı seç; vokal ve müzik birlikte ayrılsın/);
  assert.match(older, /YouTube daha akıllı, ilerleme daha net/);
  assert.match(older, /Gerçek akış çözünürlüğü doğrulanıyor/);
  assert.match(older, /<link rel="canonical" href="https:\/\/zenithw\.space\/updates\/v14\.4\/">/);
  assert.ok(statSync(new URL('../frontend/updates.html', import.meta.url)).size < 45_000);
  assert.ok(statSync(new URL('../frontend/updates/v14.4/index.html', import.meta.url)).size < 45_000);
  assert.match(read('sitemap.xml'), /https:\/\/zenithw\.space\/updates\/v14\.4/);
});

test('restored Turkish content is stored as valid UTF-8 text', () => {
  for (const page of ['community.html', 'about/community.html', 'credit.html', 'app.html']) {
    const html = read(page);
    assert.doesNotMatch(html, /(?:Ã[¼¶§]|Ä[±°Ÿ]|Å[žŸ]|â€)/, page);
  }
  assert.match(read('community.html'), /Bizi sosyal medya hesaplarımızdan takip edin/);
  assert.match(read('credit.html'), /Emeği geçenler ve lisanslar/);
});

test('web 18.5 is the latest release and preserves archived releases', () => {
  const languages=['tr','en','de','fr','ru','vi','zh','ja','es','az','hi','pt-BR','id'];
  for(const [index,language] of languages.entries()){
    const prefix=language==='tr'?'':language+'/';
    const latest=read(prefix+'updates.html');
    assert.match(latest,/id="updBadge"[^>]*>v18\.5</);
    const previous=read(prefix+'updates/v17.4/index.html');
    for(const value of v180Copy[language]) assert.ok(read(prefix+'updates/v18.0/index.html').includes(value), language+' archive '+value);
    const last=read(prefix+'updates/v18.1/index.html');
    for(const value of v181Copy[language]) assert.ok(last.includes(value),language+' archive '+value);
    assert.ok(!last.includes('zenithw-182.mp4'));
    const v182=read(prefix+'updates/v18.2/index.html');
    assert.ok(!latest.includes('zenithw-182.mp4'));
    for(const value of v185Copy[language]) assert.ok(latest.includes(value),language+' '+value);
    const v184=read(prefix+'updates/v18.4/index.html');
    for(const value of v184Copy[language]) assert.ok(v184.includes(value),language+' '+value);
    assert.ok(latest.includes('href="/'+prefix+'updates/v18.4/"'));
    assert.ok(latest.includes('href="/'+prefix+'audio-separator"'));
    assert.ok(v184.includes('href="/'+prefix+'downloads"'));
    assert.ok(latest.includes('href="/'+prefix+'updates/v18.3/"'));
    const v183=read(prefix+'updates/v18.3/index.html');
    assert.ok(v183.includes('href="/'+prefix+'cv"'),language+' CV link');
    assert.ok(v183.includes('href="/'+prefix+'image-convert"'),language+' image link');
    assert.ok(latest.includes('href="/'+prefix+'updates/v18.2/"'));
    for(const value of v183Copy[language]) assert.ok(v183.includes(value),language+' '+value);
    assert.match(v182,/<video [^>]*controls playsinline preload="none"[^>]*zenithw-182.mp4"/);
    for(const value of v182Copy[language]) assert.ok(v182.includes(value),language+' '+value);
    for(const value of v174Copy[language]) assert.ok(previous.includes(value),language+' '+value);
    assert.match(latest,/<option value="v18\.5" selected>/);
    assert.match(latest,new RegExp('href="/'+prefix+'updates/v17\\.0/"'));
    assert.match(latest,/updates-core\.[a-f0-9]{12}\.js/);
    assert.match(latest,new RegExp('data-static-language="'+language+'"'));
    assert.match(latest,/version\.js\?v=18\.5/);
    const localizedV170=read(prefix+'updates/v17.0/index.html');
    assert.match(localizedV170,new RegExp('rel="canonical" href="https://zenithw\\.space/'+prefix+'updates/v17\\.0/"'));
    const archived=read(prefix+'updates/v17.1/index.html');
    assert.match(archived,/id="updBadge"[^>]*>v17\.1</);
    assert.match(archived,new RegExp('rel="canonical" href="https://zenithw\\.space/'+prefix+'updates/v17\\.1/"'));
    assert.match(archived,/<option value="v17\.1" selected>/);
    assert.match(read(prefix+'updates/v17.3/index.html'),/id="updBadge"[^>]*>v17\.3</);
    for (const platform of ['android','windows','linux']) assert.ok(previous.includes('href="/'+prefix+'downloads#'+platform+'"'));
    const older=read(prefix+'updates/v16.1/index.html');
    assert.match(older,/id="updBadge"[^>]*>v16\.1</);
    assert.match(older,new RegExp('rel="canonical" href="https://zenithw\\.space/'+prefix+'updates/v16\\.1/"'));
    const published = JSON.parse(readFileSync(new URL('../shared/site-config.json',import.meta.url))).windows.version;
    assert.ok(read(prefix+'index.html').includes('version.js?v=18.5-desktop'+published));
    assert.ok(read('version.js').includes("desktop: { ver: 'v"+published+"'"));
  }
  const archivedV170=read('updates/v17.0/index.html');
  assert.match(archivedV170,/id="updBadge"[^>]*>v17\.0</);
  assert.match(archivedV170,/rel="canonical" href="https:\/\/zenithw\.space\/updates\/v17\.0\//);
  assert.match(read('updates/v17.2/index.html'),/version\.js\?v=18\.5"\s+defer>/);
  assert.match(read('updates/v17.4/index.html'),/version\.js\?v=18\.5"\s+defer>/);
  assert.match(read('site-language.js'),/updates\/v17\.1\//);
  const sitemap=read('sitemap.xml');
  for(const language of languages){
    const prefix=language==='tr'?'':language+'/';
    assert.ok(sitemap.includes('https://zenithw.space/'+prefix+'updates/v17.1/'),language+' sitemap');
  }
  assert.match(read('version.js'),/ver: 'v18\.5'/);
  for(const file of ['README.md','README.tr.md','README.de.md','README.fr.md','README.ru.md','README.vi.md','README.zh.md','README.ja.md','README.az.md','README.hi.md','README.es.md','README.pt-BR.md','README.id.md']){
    const readme=readFileSync(new URL('../'+file,import.meta.url),'utf8');
    assert.match(readme,/assets\/web\.svg/,file);
    assert.match(readFileSync(new URL('../assets/web.svg',import.meta.url),'utf8'),/Web v18\.5/);
  }
  const versionSource=read('version.js');
  const webVersion=/ver:\s*'v([0-9.]+)'/.exec(versionSource)[1];
  const desktopConfig=new URL('../desktop/native/tauri.conf.json',import.meta.url);
  const desktopVersion=existsSync(desktopConfig)?JSON.parse(readFileSync(desktopConfig)).version:
    JSON.parse(readFileSync(new URL('../shared/site-config.json',import.meta.url))).windows.version;
  const desktopReadme=new URL('../desktop/README.md',import.meta.url);
  if(existsSync(desktopReadme))assert.ok(readFileSync(desktopReadme,'utf8').includes('Web '+webVersion),'desktop/README.md web version');
  const storeReadme=new URL('../desktop/store/README.md',import.meta.url);
  if(existsSync(storeReadme))assert.ok(readFileSync(storeReadme,'utf8').includes('Desktop **'+desktopVersion+'**'),'desktop/store/README.md desktop version');
});

test('v15.3–v15.9 notes have static content and accessible archive links', () => {
  for (let minor=3; minor<=9; minor++) {
    const html=read(`updates/v15.${minor}/index.html`);
    assert.match(html, new RegExp(`id="updBadge"[^>]*>v15\\.${minor}<`));
    assert.match(html, new RegExp(`<option value="v15\\.${minor}" selected>`));
    assert.match(html, /id="updRecent"/);
    assert.match(html, /id="release-section-1"/);
    for (const lang of ['en','de','fr','ru','vi','zh','ja']) {
      const path=`${lang}/updates/v15.${minor}/index.html`;
      assert.doesNotMatch(read(path), />Neler değişti|>Son sürümler|aria-label="Son sürümler"/);
    }
  }
  assert.match(read('updates.html'), /v15.9/);
  assert.match(read('updates/v15.2/index.html'), /Yeni uygulamalar, yeni sayfalar ve daha fazla dil/);
});

test('every canonical release is linked from its own language hub without JavaScript', () => {
  const routes = JSON.parse(readFileSync(new URL('../shared/localized-routes.json', import.meta.url), 'utf8'));
  const archived = routes.filter(path => path.startsWith('/updates/'));
  assert.ok(archived.length > 8);
  for (const lang of ['tr','en','de','fr','ru','vi','zh','ja','es','az','hi','pt-BR','id']) {
    const prefix = lang === 'tr' ? '' : lang + '/';
    const page = read(prefix + 'updates.html');
    const links = [...page.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m => m[1]);
    assert.equal(page.match(/id="olderReleases"/g)?.length, 1);
    for (const path of archived) {
      const target = '/' + prefix + path.slice(1);
      assert.ok(links.includes(target), target);
      assert.ok(read(target.slice(1) + 'index.html').includes('rel="canonical" href="https://zenithw.space' + target + '"'), target);
    }
  }
});
