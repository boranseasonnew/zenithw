import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';
import {rows as v174Copy} from '../scripts/v174-release-copy.mjs';

const read = path => readFileSync(new URL(`../frontend/${path}`, import.meta.url), 'utf8');

test('release notes are present in the first HTML without JavaScript', () => {
  const latest = read('updates.html');
  const older = read('updates/v14.4/index.html');
  assert.match(latest, /Amber ve Linux desteği/);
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
  assert.match(read('community.html'), /topluluk \/ açık geliştirme/);
  assert.match(read('credit.html'), /Emeği geçenler ve lisanslar/);
});

test('web 17.4 is the latest release and preserves v17.2, v17.1 and v17.0 as archives', () => {
  const languages=['tr','en','de','fr','ru','vi','zh','ja','es','az','hi','pt-BR'];
  for(const [index,language] of languages.entries()){
    const prefix=language==='tr'?'':language+'/';
    const latest=read(prefix+'updates.html');
    assert.match(latest,/id="updBadge"[^>]*>v17\.4</);
    assert.ok(latest.includes(v174Copy[1][index]),language+' release title');
    assert.ok(latest.includes(v174Copy[2][index]),language+' release introduction');
    for(let section=0;section<4;section++){
      assert.ok(latest.includes([v174Copy[3][index],'Android 3.1.2','Windows 5.1.0','Linux 5.1.0'][section]),language+' section '+section);
      assert.ok(latest.includes(v174Copy[4+section][index]),language+' section copy '+section);
    }
    assert.match(latest,/<option value="v17\.4" selected>/);
    assert.match(latest,new RegExp('href="/'+prefix+'updates/v17\\.0/"'));
    assert.match(latest,/updates-core\.[a-f0-9]{12}\.js/);
    assert.match(latest,new RegExp('data-static-language="'+language+'"'));
    assert.match(latest,/version\.js\?v=17\.4/);
    const localizedV170=read(prefix+'updates/v17.0/index.html');
    assert.match(localizedV170,new RegExp('rel="canonical" href="https://zenithw\\.space/'+prefix+'updates/v17\\.0/"'));
    const archived=read(prefix+'updates/v17.1/index.html');
    assert.match(archived,/id="updBadge"[^>]*>v17\.1</);
    assert.match(archived,new RegExp('rel="canonical" href="https://zenithw\\.space/'+prefix+'updates/v17\\.1/"'));
    assert.match(archived,/<option value="v17\.1" selected>/);
    assert.match(read(prefix+'updates/v17.3/index.html'),/id="updBadge"[^>]*>v17\.3</);
    for (const platform of ['android','windows','linux']) assert.ok(latest.includes('href="/'+prefix+'downloads#'+platform+'"'));
    const older=read(prefix+'updates/v16.1/index.html');
    assert.match(older,/id="updBadge"[^>]*>v16\.1</);
    assert.match(older,new RegExp('rel="canonical" href="https://zenithw\\.space/'+prefix+'updates/v16\\.1/"'));
    assert.match(read(prefix+'index.html'),/version\.js\?v=17\.4-desktop5\.1\.0/);
  }
  const archivedV170=read('updates/v17.0/index.html');
  assert.match(archivedV170,/id="updBadge"[^>]*>v17\.0</);
  assert.match(archivedV170,/rel="canonical" href="https:\/\/zenithw\.space\/updates\/v17\.0\//);
  assert.match(read('updates/v17.2/index.html'),/version\.js\?v=17\.4"\s+defer>/);
  assert.match(read('updates/v17.4/index.html'),/version\.js\?v=17\.4"\s+defer>/);
  assert.match(read('site-language.js'),/updates\/v17\.1\//);
  const sitemap=read('sitemap.xml');
  for(const language of languages){
    const prefix=language==='tr'?'':language+'/';
    assert.ok(sitemap.includes('https://zenithw.space/'+prefix+'updates/v17.1/'),language+' sitemap');
  }
  assert.match(read('version.js'),/ver: 'v17\.4'/);
  for(const file of ['README.md','README.tr.md','README.de.md','README.fr.md','README.ru.md','README.vi.md','README.zh.md','README.ja.md']){
    const readme=readFileSync(new URL('../'+file,import.meta.url),'utf8');
    assert.match(readme,/assets\/web-v17\.4\.svg/,file);
    assert.match(readme,/17\.4/,file);
  }
  const versionSource=read('version.js');
  const webVersion=/ver:\s*'v([0-9.]+)'/.exec(versionSource)[1];
  const desktopVersion=/desktop:\s*\{\s*ver:\s*'v([0-9.]+)'/.exec(versionSource)[1];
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
