import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, mkdtempSync, mkdirSync, writeFileSync, cpSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import vm from 'node:vm';
import { onRequest } from '../functions/_middleware.js';
import { guides } from '../scripts/seo-content.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=path=>readFileSync(join(root,path),'utf8');
const config=JSON.parse(read('shared/site-config.json'));
const routes=JSON.parse(read('shared/localized-routes.json'));
const languages=['tr','en','de','fr','ru','vi','zh','ja','es','az','hi','pt-BR','id'];
const catalogs=Object.fromEntries(languages.map(lang=>[lang,JSON.parse(read(`frontend/locales/${lang}.json`))]));
const languagePath=(route,lang)=>lang==='tr'?route:'/'+lang+(route==='/'?'/':route);
const fileFor=route=>'frontend/'+(route.endsWith('/')?route.slice(1)+'index.html':route.slice(1)+'.html');
const decode=value=>value.replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&#x27;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');
const visible=html=>decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'').replace(/<[^>]+>/g,'')).replace(/\s+/g,' ');

test('all generated localized pages have self-canonicals, complete reciprocal hreflang and valid translated metadata',()=>{
 for(const route of routes)for(const lang of languages){
  const localized=languagePath(route,lang), html=read(fileFor(localized)), expected=config.origin+localized;
  assert.match(html,new RegExp('<html lang="'+(lang==='zh'?'zh-CN':lang)+'"'),localized);
  const canonicals=[...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
  assert.equal(canonicals.length,1,localized);assert.equal(canonicals[0][1],expected);
  const alternatives=[...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
  assert.equal(alternatives.length,languages.length+1,localized);
  for(const other of languages)assert.ok(alternatives.some(([,code,url])=>code===(other==='zh'?'zh-CN':other)&&url===config.origin+languagePath(route,other)),localized+' '+other);
  assert.ok(alternatives.some(([,code,url])=>code==='x-default'&&url===config.origin+route));
  assert.equal([...html.matchAll(/<h1\b/g)].length,1,localized+' H1');
  const title=decode(/<title[^>]*>(.*?)<\/title>/s.exec(html)[1]);
  assert.ok(title.length>8 && title.includes('ZenithW'),localized+' title');
  assert.ok(/name="description"[^>]*content="[^"]{8,}"/.test(html),localized+' description');
  assert.ok(html.includes('property="og:url" content="'+expected+'"'));
  assert.ok(html.includes('name="twitter:title"'));
  const graph=JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)[1])['@graph'];
  if(route==='/'){
   assert.ok(!html.includes('zw-project-footer'),lang+' redundant home footer');
   assert.ok(read('frontend/site-shell.js').includes('href="/about/privacy"'),lang+' privacy menu');
   const nav=html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1];
   for(const path of [languagePath('/guides',lang),languagePath('/downloads',lang)+'#linux',languagePath('/image-convert',lang)])
    assert.equal(nav.split('href="'+path+'"').length,2,localized+' '+path);
  }
  if(route==='/downloads'){
   assert.match(title,/Linux/);
   if(config.macos){
    assert.match(title,/macOS/);
    const mac = html.split('id="macos"')[1].split('</section>')[0];
    assert.ok(mac.includes('/brands/apple.svg') && mac.includes('brew install ffmpeg aria2 deno') && mac.includes('Gatekeeper'));
    assert.ok(html.includes('aria-controls="macos"'));
    assert.ok(html.includes('href="#macos"') && html.includes('id="macos"'));
    assert.ok(html.includes(config.macos.intel) && html.includes(config.macos.silicon));
   }
   assert.equal(graph.find(item=>item['@id']===expected+'#linux-app').softwareVersion,config.linux.version);
  }
  assert.equal(graph.find(item=>['WebPage','TechArticle'].includes(item['@type'])).inLanguage,lang==='zh'?'zh-CN':lang);
 }
});

test('home metadata matches the static Turkish page and platform and format names remain untranslated',()=>{
 const rootHome=read('frontend/index.html');
 for(const selector of ['<title>','property="og:title" content="','name="twitter:title" content="'])assert.ok(rootHome.includes(selector+'Ücretsiz Video İndirici: TikTok, Instagram | ZenithW'));
 for(const lang of languages){
  const prefix=lang==='tr'?'':lang+'/';
  const home=read(`frontend/${prefix}index.html`),converter=read(`frontend/${prefix}convert.html`);
  assert.match(home,/<span class="services-tag">rutube<\/span>/,lang+' Rutube brand');
  assert.match(home,/<span class="services-tag">vimeo<\/span>/,lang+' Vimeo platform label');
  assert.doesNotMatch(home,/humidity/,lang+' must not translate a platform name');
  assert.match(converter,/<option value="avi">AVI<\/option>/,lang+' AVI format name');
  assert.match(home,/href="\/settings#video"/,'quality settings shortcut');
 }
});

test('all four complete guide articles contain their translated paragraphs and steps without JavaScript',()=>{
 for(const guide of guides)for(const lang of languages){
  const source=visible(read(fileFor(languagePath('/guides/'+guide.slug,lang))));
  for(const section of guide.en.sections)for(const original of [section.heading,...(section.paragraphs||[]),...(section.steps||[])]){
   const expected=catalogs[lang][original.trim()];
   assert.ok(expected,lang+' catalog: '+original);
   assert.ok(source.includes(visible(expected)),lang+' guide: '+original);
  }
 }
});

test('release archives contain translated content and their real per-version canonical',()=>{
 const ctx=vm.createContext({window:{}}), core=read('frontend/updates-core.99daf4ea6088.js');
 vm.runInContext(core.slice(0,core.indexOf('let CUR_LANG='))+';globalThis.releases=CURRENT_RELEASES;',ctx);
 vm.runInContext(read('frontend/updates-archive.07c744021db2.js'),ctx);
 for(const [index,release] of [...ctx.releases,...ctx.window.ZW_UPDATE_ARCHIVE].entries())for(const lang of languages){
  const route=index===0?'/updates':`/updates/${release.ver}/`, html=read(fileFor(languagePath(route,lang))), text=visible(html);
  assert.match(html,/<title id="pgTitle"/);assert.match(html,/<meta name="description" id="pgDesc"/);
  const strings=lang==='tr'?[release.titleTr,...release.introTr,...release.sections.flatMap(section=>[section.hTr,section.pTr])]:[release.titleEn,...release.introEn,...release.sections.flatMap(section=>[section.hEn,section.pEn])];
  for(const original of strings) {
   const translated=catalogs[lang][original.trim()] || original;
   assert.ok(text.includes(visible(translated)),`${lang} ${release.ver}: ${original}`);
  }
 }
});

test('the sitemap includes every real localized route and excludes aliases, private UI and nonexistent translations',()=>{
 const sitemap=read('frontend/sitemap.xml'), urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>decode(m[1]));
 const urlSet=new Set(urls);
 assert.equal(urlSet.size,urls.length);
 for(const link of sitemap.matchAll(/<xhtml:link[^>]+href="([^"]+)"/g)){
  assert.ok(urlSet.has(decode(link[1])),link[1]);
 }
 for(const url of urls){
  const path=new URL(url).pathname;assert.ok(existsSync(join(root,fileFor(path))),url);
  assert.doesNotMatch(path,/(?:^|\/)(app|pc-app|settings|history|maintenance)(?:\/|$)/);
 }
 for(const route of routes)for(const lang of languages)assert.ok(urls.includes(config.origin+languagePath(route,lang)));
 for(const lang of languages.filter(l=>l!=='tr'))assert.ok(!urls.includes(config.origin+'/'+lang+'/about/privacy'));
 assert.ok(!sitemap.includes('<lastmod>2026-10-10</lastmod>'));
 for(const [route,date] of Object.entries(config.contentLastModified))for(const lang of languages){
  const url=config.origin+languagePath(route,lang);
  assert.ok(sitemap.includes(`<loc>${url}</loc><lastmod>${date}</lastmod>`),`Real content date missing: ${url}`);
 }
});

test('legacy Android and Windows requests permanently redirect to the right language and anchor, preserving queries',async()=>{
 for(const lang of languages)for(const [old,anchor] of [['app','android'],['pc-app','windows'],['download','']])for(const suffix of ['','.html','/'])for(const method of ['GET','HEAD']) {
  const prefix=lang==='tr'?'':'/'+lang, url='https://zenithw.space'+prefix+'/'+old+suffix+'?source=old';
  const response=await onRequest({request:new Request(url,{method}),env:{},next(){throw new Error('Alias must not request an asset');}});
  assert.equal(response.status,301);assert.equal(response.headers.get('Location'),'https://zenithw.space'+prefix+'/downloads?source=old'+(anchor?'#'+anchor:''));assert.equal(await response.text(),'');
 }
});

test('the trailing-slash Settings URL redirects cleanly while preserving its query',async()=>{
 const response=await onRequest({request:new Request('https://zenithw.space/settings/?return=%2Fen%2F',{method:'GET'}),env:{},next(){throw new Error('Settings normalization must not request an asset');}});
 assert.equal(response.status,301);
 assert.equal(response.headers.get('Location'),'https://zenithw.space/settings?return=%2Fen%2F');
 assert.equal(response.headers.get('Cache-Control'),'public, max-age=3600');
});

test('Settings loads the current web app bundle and exposes all seven deep-link tabs',()=>{
 const html=read('frontend/settings.html');
 const manifest=JSON.parse(read('scripts/cache-assets-manifest.json'));
 assert.ok(html.includes(`src="${manifest['app.d4596317c4a7.js'].url}"`));
 for(const tab of ['video','audio','appearance','accessibility','meta','filename','advanced'])assert.ok(html.includes(`data-page="${tab}"`),`Missing Settings tab: ${tab}`);
 const app=read('shared/web-app/bootstrap.mjs');
 assert.ok(app.includes("candidate.dataset.page===tab"));
 const settings=read('shared/web-app/settings.mjs');
 assert.ok(app.includes("if(tab==='acc')tab='accessibility'"));
 assert.ok(settings.includes("location.pathname}${location.search}#${encodeURIComponent(el.dataset.page==='accessibility'?'acc':el.dataset.page)}"));
});

test('every downloads page points to current Linux binaries and installs the downloaded Arch package',()=>{
 const {deb,rpm,arch,checksums,version}=config.linux;
 const base=`https://github.com/boranseasonnew/zenithw/releases/download/v${version}/`;
 assert.equal(version,config.windows.version);
 for(const url of [deb,rpm,arch,checksums])assert.ok(url.startsWith(base),url);
 for(const lang of languages){
  const html=read('frontend/'+(lang==='tr'?'':lang+'/')+'downloads.html');
  const linux=html.split('id="linux"')[1].split('</section>')[0];
  for(const url of [deb,rpm,arch,checksums])assert.ok(linux.includes('href="'+url+'"'),lang+' '+url);
  assert.ok(linux.includes('sudo pacman -U ./'+arch.split('/').pop()),lang);
  assert.ok(linux.includes(catalogs[lang]['Arch package instructions']),lang);
  assert.doesNotMatch(linux,/cloudsmith|makepkg/i);
 }
});

test('download choices use actual release assets, verified versions and honest pending-store labels',()=>{
 const html=read('frontend/en/downloads.html');
 assert.ok(html.includes('Windows 10/11'));assert.ok(html.includes('Android 7.0'));
 for(const platform of ['windows','android'])assert.ok(html.includes(config[platform].version));
 for(const asset of [config.windows.installer,config.windows.installerArm64,...config.android.apks])assert.ok(html.includes('href="'+asset.url+'"'));
 const underReview=Object.values(config.windows.stores).concat(Object.values(config.android.stores)).filter(store=>store.status==='review').length;
 assert.equal((html.match(/>Under Review<\/span>/g)||[]).length,underReview);
 assert.ok(html.includes('href="'+config.windows.stores.microsoft.url+'"'));assert.ok(!html.includes('https://www.uptodown.com/zenith'));
 assert.ok(html.includes('winget install --id ZenithW.Desktop --exact --source winget'));
 const wingetCard=html.match(/>WinGet<\/span>[\s\S]*?<\/details>/)?.[0]??'';
 assert.match(wingetCard, /status-available[^>]*>Approved<\/span>/);
 assert.doesNotMatch(wingetCard, /View submission|This command will be available after/);
 assert.match(html,/<details class="channel-details uptodown-rejected">/);
 assert.match(html,/class="status status-rejected"/);
 assert.ok(!html.includes('class="uptodown-status"'));
 assert.match(html,/<details class="channel-details uptodown-rejected">[\s\S]*?<\/details><details class="channel-details"><summary>[\s\S]*?GitHub Releases/);
 assert.equal((html.match(/<summary><span class="channel-brand">[\s\S]*?<span>GitHub Releases<\/span>[\s\S]*?<\/summary>/g)||[]).length,2);
 assert.match(html,/class="status status-rejected"/);
 for(const key of ['Rejected','Uptodown declined to list ZenithW','That description does not reflect what ZenithW is','We disagree with this characterization'])assert.ok(visible(html).includes(catalogs.en[key]||key),key);
 assert.ok(html.includes('href="'+config.android.release+'"'));
 for(const lang of languages){const localized=read(fileFor(languagePath('/downloads',lang)));assert.match(localized,/<details class="channel-details uptodown-rejected">/);
  assert.ok(!localized.includes('class="uptodown-status"'));
  assert.match(localized,/<details class="channel-details uptodown-rejected">[\s\S]*?<\/details><details class="channel-details"><summary>[\s\S]*?GitHub Releases/);
  assert.equal((localized.match(/<summary><span class="channel-brand">[\s\S]*?<span>GitHub Releases<\/span>[\s\S]*?<\/summary>/g)||[]).length,2);assert.match(localized,/class="status status-rejected"/);assert.ok(visible(localized).includes(catalogs[lang]['Rejected']));assert.ok(localized.includes('href="'+config.android.release+'"'));}
});

test('Telegram links on all public/private pages use the shared URL and safe new-tab attributes',()=>{
 const walk=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)]);
 for(const file of walk(join(root,'frontend')).filter(file=>file.endsWith('.html'))){
  const source=readFileSync(file,'utf8');
  for(const match of source.matchAll(/<a\b[^>]*href="https:\/\/t\.me\/[^>]+>/g)){
   assert.ok(match[0].includes('href="'+config.telegram+'"'),file);assert.ok(match[0].includes('target="_blank"'));assert.ok(match[0].includes('rel="noopener noreferrer"'));
  }
 }
});

test('removing Telegram configuration removes previously generated links instead of leaving broken placeholders',()=>{
 const temp=mkdtempSync(join(tmpdir(),'zenith-community-test-'));
 try {
  for(const directory of ['scripts','shared','frontend'])mkdirSync(join(temp,directory));
  cpSync(join(root,'scripts/build-community.mjs'),join(temp,'scripts/build-community.mjs'));
  writeFileSync(join(temp,'shared/site-config.json'),JSON.stringify({telegram:null}));
  writeFileSync(join(temp,'frontend/index.html'),read('frontend/index.html'));
  execFileSync(process.execPath,[join(temp,'scripts/build-community.mjs')],{stdio:'pipe'});
  const result=readFileSync(join(temp,'frontend/index.html'),'utf8');assert.doesNotMatch(result,/<a\b[^>]*href="https:\/\/t\.me\//);assert.ok(!result.includes('data-community="footer"'));
 } finally { rmSync(temp,{recursive:true,force:true}); }
});

function languageRuntime(url,saved='ru') {
 const assigned=[],document={readyState:'complete',documentElement:{getAttribute:()=>null},querySelectorAll:()=>[],getElementById:()=>null};
 const location=new URL(url);location.assign=value=>assigned.push(value);
 const window={location,dispatchEvent(){}};
 const ctx=vm.createContext({window,document,navigator:{languages:['ja-JP']},localStorage:{getItem:()=>saved,setItem(){}},URLSearchParams,CustomEvent:class{},console,fetch:async url=>({ok:true,json:async()=>catalogs[/([a-z]+)\.json$/.exec(url)[1]]})});
 vm.runInContext(read('frontend/site-language.js'),ctx);return {api:window.ZWLanguage,assigned};
}
test('explicit locale URLs win over preferences; navigation preserves queries/anchors and legal routes',async()=>{
 const {api}=languageRuntime('https://zenithw.space/de/downloads');await api.ready;assert.equal(api.current,'de');
 assert.equal(api.path('/updates/v14.4/?a=b#section-1'),'/de/updates/v14.4/?a=b#section-1');
 assert.equal(api.path('/app'),'/de/downloads#android');assert.equal(api.path('/pc-app.html'),'/de/downloads#windows');
 assert.equal(api.path('/en/'),'/de/');assert.equal(api.path('/about/privacy'),'/about/privacy');assert.equal(api.path('//evil.example'),'//evil.example');
 const settings=languageRuntime('https://zenithw.space/settings?return=%2Fde%2Fdownloads%23windows');await settings.api.ready;assert.equal(settings.api.current,'de');await settings.api.use('ja');assert.deepEqual(settings.assigned,['/ja/downloads#windows']);
});

test('focused search metadata is translated and consistent with social previews in every language',()=>{
 const copy=JSON.parse(read('shared/seo-metadata.json'));
 for(const [route,translations] of Object.entries(copy))for(const lang of languages){
  const html=read(fileFor(languagePath(route,lang))), [title,description]=translations[lang];
  assert.equal(decode(/<title[^>]*>(.*?)<\/title>/s.exec(html)[1]),title);
  assert.equal(decode(/name="description"[^>]*content="([^"]*)"/.exec(html)[1]),description);
  const graph=JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)[1]);
  assert.equal(graph['@graph'].find(item=>item['@type']==='WebPage').description,description);
 }
});

test('homepage Vimeo hint is compact and translated in every interface language',()=>{
 const app=read('shared/web-app/language.mjs');
 const vimeoHint='Some Vimeo videos may not be downloadable because they require authentication.';
 assert.ok(app.includes(`vimeoAuthHint:'${vimeoHint}'`));
 const homepage=read('frontend/index.html');
 assert.ok(homepage.includes('id="vimeoAuthHint"'));
 assert.ok(!homepage.includes('vimeoUnavailableOverlay'));
 assert.ok(!homepage.includes('vimeoAppTitle'));
 assert.ok(app.includes("document.title=title"));
 for(const lang of languages){
  assert.ok(catalogs[lang][vimeoHint],`Missing Vimeo hint translation: ${lang}`);
  const localizedHome=read(lang==='tr'?'frontend/index.html':`frontend/${lang}/index.html`);
  assert.ok(localizedHome.includes('id="vimeoAuthHint"'),`Missing Vimeo hint markup: ${lang}`);
  assert.ok(!localizedHome.includes('vimeoUnavailableOverlay'),`Vimeo blocker remains on localized home: ${lang}`);
  assert.ok(!localizedHome.includes('vimeo-unavailable'),`Vimeo is still marked unavailable on localized home: ${lang}`);
  assert.ok(catalogs[lang]['Ücretsiz Video İndirici: TikTok, Instagram | ZenithW'],`Missing homepage title translation: ${lang}`);
 }
});

test('duplicate media-tools addresses consolidate to the translated separator and stay out of the sitemap',()=>{
 const sitemap=read('frontend/sitemap.xml');
 assert.ok(!routes.includes('/media-tools'));
 for(const lang of languages){
  const html=read(fileFor(languagePath('/media-tools',lang)));
  assert.ok(html.includes('rel="canonical" href="'+config.origin+languagePath('/audio-separator',lang)+'"'));
  assert.ok(!sitemap.includes('<loc>'+config.origin+languagePath('/media-tools',lang)+'</loc>'));
 }
});

test('platform guides link to the matching downloader and tools in every locale', () => {
  for (const lang of languages) {
    const home = languagePath('/', lang);
    const index = read(fileFor(home));
    for (const [slug, brand, example] of [
      ['tiktok-video-download', 'TikTok', 'tiktok.com/@'],
      ['instagram-reels-download', 'Instagram', 'instagram.com/reel/']
    ]) {
      const route = languagePath('/guides/' + slug, lang);
      assert.ok(index.includes('href="' + route + '"'), route);
      const guide = read(fileFor(route));
      const hero = guide.match(/<header class="guide-hero">([\s\S]*?)<\/header>/)[1];
      assert.ok(hero.includes(example) && hero.includes('href="' + home + '"'), route);
      assert.ok(guide.match(/<title[^>]*>(.*?)<\/title>/)[1].includes(brand), route);
      assert.doesNotMatch(visible(guide), /Instagram Makaraları|Instagram-Rollen|bobines et des vidéos Instagram/);
      const graph = JSON.parse(guide.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
      const article = graph.find(item => item['@type'] === 'TechArticle');
      assert.equal(article.dateModified, hero.match(/<time datetime="([^"]+)"/)[1]);
      assert.equal(article.author['@id'], config.origin + '/#organization');
      for (const path of ['/convert','/remux','/audio-separator']) {
        assert.ok(guide.includes('href="' + languagePath(path,lang) + '"'), route + path);
      }
    }
  }
});

test('tool descriptions and structured data describe the specific app', () => {
  for (const lang of languages) {
    for (const path of ['/convert','/remux','/audio-separator', '/image-convert']) {
      const route = languagePath(path,lang);
      const html = read(fileFor(route));
      const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
      const app = graph.find(item => item['@type'] === 'WebApplication');
      assert.equal(app.url,config.origin+route);
      assert.notEqual(app.name,'ZenithW');
      assert.equal(app.description,decode(html.match(/name="description"[^>]*content="([^"]+)"/)[1]),route);
      assert.doesNotMatch(app.description,/trading plan/i);
      if (path === '/convert' || path === '/remux') {
        assert.ok(html.includes('href="'+languagePath('/guides/convert-vs-remux',lang)+'"'));
      }
    }
  }
});

test('Android distribution channels keep the independent index separate from the F-Droid request',()=>{
 const {obtainium,communityRepo,stores}=config.android;
 const deepLink=new URL(obtainium).searchParams.get('r');
 assert.ok(deepLink.startsWith('obtainium://app/'));
 const app=JSON.parse(deepLink.slice('obtainium://app/'.length));
 assert.equal(app.id,'space.zenithw.app.stable');
 assert.equal(app.url,'https://github.com/boranseasonnew/zenithw-android');
 for(const lang of languages){
   const html=read('frontend/'+(lang==='tr'?'':lang+'/')+'downloads.html');
   for(const url of [obtainium,communityRepo,stores.fdroid.reviewUrl])assert.ok(html.includes('href="'+url+'"'),lang+' '+url);
   assert.ok(html.includes(catalogs[lang]['ZenithW repository']),lang);
 }
});

test('mobile Linux deep links select the visible panel on load and hash changes', () => {
 const handlers = {};
 class Element {
  setAttribute() {}
  removeAttribute() {}
  addEventListener() {}
  querySelectorAll() { return []; }
  scrollIntoView() {}
 }
 const nodes = Object.fromEntries(['platformTabs','android','linux','macos','windows'].map(id=>[id,Object.assign(new Element(),{id})]));
 const location = {hash:'#linux'};
 vm.runInNewContext(read('frontend/downloads.js'), {
  location, HTMLElement:Element, HTMLDetailsElement:Element,
  window:{addEventListener:(event,fn)=>{ handlers[event]=fn; }},
  matchMedia:()=>({matches:true,addEventListener(){}}),
  document:{getElementById:id=>nodes[id],querySelector:()=>null,querySelectorAll:()=>[]}
 });
 assert.equal(nodes.linux.hidden,false);
 assert.equal(nodes.android.hidden,true);
 for (const id of ['windows','android','macos','linux']) {
  location.hash='#'+id;
  handlers.hashchange();
  assert.equal(nodes[id].hidden,false);
  assert.equal(Object.values(nodes).filter(node=>node.hidden===false && node.id!=='platformTabs').length,1);
 }
});
