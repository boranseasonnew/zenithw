import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
import {test} from 'node:test';

const frontend = new URL('../frontend/', import.meta.url);
const frontendPath = fileURLToPath(frontend);
const languages = ['tr','en','fr','de','ru','vi','zh','ja','es','az','hi','pt-BR','id'];
const read = path => readFileSync(new URL(path, frontend), 'utf8');
const catalogs = Object.fromEntries(languages.map(lang => [lang, JSON.parse(read(`locales/${lang}.json`))]));
const tokens = text => [...text.matchAll(/\{[^{}]+\}/g)].map(match=>match[0]).sort();
const tags = text => [...text.matchAll(/<\/?[a-zA-Z][^>]*>/g)].map(match=>match[0]);

test('Every language preserves variable slots and link markup across the full catalog',()=>{
  const keys=Object.keys(catalogs.en).sort();
  for(const lang of languages){
    for(const key of keys) assert.ok(Object.hasOwn(catalogs[lang],key),lang+' '+key);
    for(const key of Object.keys(catalogs[lang])){
      const value=catalogs[lang][key];
      assert.ok(typeof value==='string' && value.trim(),`${lang}: ${key}`);
      assert.deepEqual(tokens(value),tokens(key),`${lang} placeholders: ${key}`);
      assert.doesNotMatch(value,/<script\b|\son\w+\s*=|href\s*=\s*["']javascript:/i,`${lang} unsafe markup`);
      assert.doesNotMatch(value,/ZXQPH\d+QXZ/,`${lang} unresolved token`);
    }
  }
});

test('language bootstrap stays synchronous while other classic scripts defer in document order',()=>{
  const walk=directory=>readdirSync(directory,{withFileTypes:true}).flatMap(entry=>{
    const path=join(directory,entry.name);
    return entry.isDirectory()?walk(path):[path];
  });
  const orderGroups=[
    ['/version.js','/cache-assets/updates-core.','/site-shell.js'],
    ['/vendor/socket.io-','/runtime-config.js','/cache-assets/app.','/site-shell.js'],
    ['/runtime-config.js','/cache-assets/local-media.','/cache-assets/app.','/site-shell.js'],
    ['/cache-assets/app.','/site-shell.js'],
  ];
  for(const path of walk(frontendPath).filter(path=>path.endsWith('.html'))){
    const source=readFileSync(path,'utf8');
    const scripts=[...source.matchAll(/<script\b[^>]*>/gi)].map(match=>match[0]);
    const external=scripts.map(tag=>({
      tag,
      src:/\bsrc=["']([^"']+)/i.exec(tag)?.[1]||'',
      type:/\btype=["']([^"']+)/i.exec(tag)?.[1]?.toLowerCase()||'',
    })).filter(script=>script.src);
    for(const script of external){
      if(script.src.includes('site-language') && script.type!=='module'){
        assert.doesNotMatch(script.tag,/\b(?:async|defer)\b/i,path+' language bootstrap');
      }else if(script.type!=='module' && !/\basync\b/i.test(script.tag)){
        assert.match(script.tag,/\bdefer\b/i,path+' '+script.src);
      }
    }
    const sources=external.map(script=>script.src);
    for(const group of orderGroups){
      const positions=group.map(fragment=>sources.findIndex(src=>src.includes(fragment))).filter(index=>index>=0);
      assert.deepEqual(positions,[...positions].sort((a,b)=>a-b),path+' script order');
    }
  }
});

test('All release titles, introductions and sections have translations in thirteen languages',()=>{
  const core=read('updates-core.99daf4ea6088.js');
  const context=vm.createContext({window:{}});
  vm.runInContext(core.slice(0,core.indexOf('let CUR_LANG='))+';globalThis.releases=CURRENT_RELEASES;',context);
  vm.runInContext(read('updates-archive.07c744021db2.js'),context);
  for(const release of [...context.releases,...context.window.ZW_UPDATE_ARCHIVE]){
    const strings=[release.titleEn,...release.introEn,...release.sections.flatMap(section=>[section.hEn,section.pEn])];
    for(const text of strings){
      if(!/[a-zA-Z]/.test(text)||['Windows','Android','FFmpeg','yt-dlp'].includes(text))continue;
      for(const lang of languages){
        assert.ok(Object.hasOwn(catalogs[lang],text.trim()),`${lang} ${release.ver}: ${text}`);
        assert.deepEqual(tags(catalogs[lang][text.trim()]),tags(text),`${lang} ${release.ver} link structure`);
      }
    }
  }
});

function runtime(saved='ru', {settings=true, browser=['ja-JP'], location, route, links=[]}={}){
  const pending=[], writes=[];
  const select={value:'',setAttribute(){},removeAttribute(){},hasAttribute:()=>false,replaceChildren(){}};
  const document={body:{},readyState:'complete',documentElement:{getAttribute:()=>route},querySelectorAll:selector=>selector==='a[href]'?links:[],getElementById:()=>settings?select:null,
    createElement:tag=>{assert.equal(tag,'option');return {};},querySelector:()=>null};
  const window={dispatchEvent(){},location};
  const context=vm.createContext({window,document,MutationObserver:class{constructor(cb){document.onMutation=cb}observe(){}},navigator:{languages:browser},console:{error(){}},
    URLSearchParams,CustomEvent:class{},localStorage:{getItem:()=>saved,setItem:(key,value)=>writes.push([key,value])},
    fetch:url=>new Promise(resolve=>pending.push({url,resolve}))});
  vm.runInContext(read('site-language.js'),context);
  const complete=(index,ok=true)=>pending[index].resolve({ok,json:async()=>catalogs[pending[index].url.match(/([a-zA-Z-]+)\.json$/)[1]]});
  return {api:window.ZWLanguage,pending,writes,document,complete};
}

test('Saved language wins over browser language and remains readable if loading fails',async()=>{
  const state=runtime();
  assert.equal(state.api.current,'ru');
  state.complete(0);await state.api.ready;
  assert.equal(state.document.documentElement.lang,'ru');
  assert.equal(state.api.translate('Language'),catalogs.ru.Language);
  const result=state.api.use('vi');state.complete(1,false);await result;
  assert.equal(state.api.current,'ru');assert.equal(state.writes.length,0);
  assert.equal(state.api.translate('visitor filename.mov'),'visitor filename.mov');
});

test('A slow earlier selection cannot replace a newer language choice',async()=>{
  const state=runtime('en');state.complete(0);await state.api.ready;
  const earlier=state.api.use('ru'),latest=state.api.use('ja');
  state.complete(2);await latest;state.complete(1);await earlier;
  assert.equal(state.api.current,'ja');
  assert.deepEqual(state.writes,[['zw_lang','ja']]);
});

test('Pages without a Settings selector detect browser language without saving a preference',async()=>{
  for(const [browser,expected] of [[['id-ID'],'id'],[['es-ES','de-DE'],'es'],[['vi-VN'],'vi'],[['ko-KR'],'en']]){
    const state=runtime(null,{settings:false,browser});
    state.complete(0);await state.api.ready;
    assert.equal(state.api.current,expected);
    assert.equal(state.document.documentElement.lang,expected);
    assert.deepEqual(state.writes,[]);
  }
});

// Locale navigation must keep download campaigns and the selected platform.
test('changing locale preserves the current query and platform fragment',async()=>{
  const assigned=[];
  const location={pathname:'/downloads',search:'?source=navbar',hash:'#windows',assign:url=>assigned.push(url)};
  const state=runtime('en',{settings:false,location,route:'/downloads'});
  state.complete(0);await state.api.ready;
  const change=state.api.use('de');state.complete(1);await change;
  assert.deepEqual(assigned,['/de/downloads?source=navbar#windows']);
});

test('Settings links stay clean on localized pages',async()=>{
  const settingsLink={href:'/settings.html',getAttribute(name){return name==='href'?this.href:null;},setAttribute(name,value){if(name==='href')this.href=value;}};
  const location={pathname:'/en/',search:'',hash:''};
  const state=runtime('en',{settings:false,location,route:'/',links:[settingsLink]});
  state.complete(0);await state.api.ready;
  assert.equal(settingsLink.href,'/settings');
});

test('Settings offers Indonesian and returns to the equivalent community page',async()=>{
  const assigned=[];
  const location={pathname:'/settings',search:'?return=%2Fes%2Fabout%2Fcommunity',hash:'',assign:url=>assigned.push(url)};
  const state=runtime('es',{location});
  state.complete(0);await state.api.ready;
  assert.equal(state.api.names.id,'Bahasa Indonesia');
  assert.equal(state.api.locales.id,'id-ID');
  const change=state.api.use('id');state.complete(1);await change;
  assert.deepEqual(state.writes,[['zw_lang','id']]);
  assert.deepEqual(assigned,['/id/about/community']);
  assert.equal(state.api.translate('settings'),'Pengaturan');
  assert.equal(state.api.path('/id/image-convert','es'),'/es/image-convert');
});

test('dynamic link localization visits only new content',async()=>{
  const state=runtime('en',{location:{pathname:'/en/'}});
  state.complete(0);await state.api.ready;
  const link={nodeType:1,isConnected:true,matches:()=>true,href:'/downloads',
    getAttribute(){return this.href},setAttribute(_,url){this.href=url}};
  state.document.querySelectorAll=()=>assert.fail('unnecessary full page scan');
  state.document.onMutation([{addedNodes:[{nodeType:3},link]}]);
  assert.equal(link.href,'/en/downloads');
  link.href='/support';
  state.document.onMutation([{addedNodes:[{nodeType:1,isConnected:true,matches:()=>false,
    childElementCount:1,querySelectorAll:()=>[link]}]}]);
  assert.equal(link.href,'/en/support');
});
