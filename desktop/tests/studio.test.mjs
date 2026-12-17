import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { execFileSync } from 'node:child_process';

const read = name => readFileSync(new URL('../'+name,import.meta.url),'utf8');
const locales = JSON.parse(read('native/settings-rules.json')).enums.language;
test('desktop supports twelve matching UI and engine languages',()=>{
  const sources=['locales','translations','ui-copy','workspace-copy','upgrade-copy','desktop-news'];
  const {words,translations,uiCopy,desktopNews,localText}=runInNewContext(
    sources.map(name=>read('src/'+name+'.js')).join('\n')+'\n;({words,translations,uiCopy,desktopNews,localText})');
  const select=read('src/app.html').match(/<select id="language">(.+?)<\/select>/)[1];
  assert.deepEqual([...select.matchAll(/value="([^"]+)"/g)].map(m=>m[1]),locales);
  assert.equal(locales.length,12);
  for(const [i,lang] of locales.entries()){
    for(const row of Object.values(JSON.parse(read('src/engine-copy.json')))) assert.ok(row[i]?.trim(), lang+' '+row[0]);
    if(i<4) {
      assert.equal(localText('Geçmiş',lang),words.navHistory[i]);
      continue;
    }
    const dict=translations[lang];
    for(const row of [...uiCopy.values(),...Object.values(words)])assert.ok(dict[row[1]]?.trim(),lang+' '+row[1]);
    JSON.stringify(desktopNews.en,(_,v)=>{if(typeof v==='string')assert.ok(dict[v]?.trim(),lang+' '+v);return v;});
  }
});
const tool=name=>process.platform==='win32'?fileURLToPath(new URL('../resources/bin/'+name+'.exe',import.meta.url)):'/usr/bin/'+name;
test('local FFmpeg presets produce playable remux and conversion outputs', {skip:!existsSync(tool('ffmpeg'))},()=>{
  const dir=mkdtempSync(join(tmpdir(),'zenith-studio-'));
  const ffmpeg=(...args)=>execFileSync(tool('ffmpeg'),['-v','error','-nostdin','-n',...args],{cwd:dir,windowsHide:true});
  const probe=file=>JSON.parse(execFileSync(tool('ffprobe'),['-v','error','-show_entries','stream=codec_name','-of','json',file],{cwd:dir,windowsHide:true})).streams.map(s=>s.codec_name);
  try{
    ffmpeg('-f','lavfi','-i','color=blue:size=160x90:duration=0.4','-f','lavfi','-i','sine=duration=0.4','-c:v','libx264','-c:a','aac','test.mp4');
    const {remux,convert}=JSON.parse(read('native/studio.json'));
    for(const [ext,args] of Object.entries(convert)){
      const out='converted.'+ext;
      ffmpeg('-i','test.mp4',...args,out);
      assert.ok(probe(out).length);
    }
    for(const [ext,args] of Object.entries(remux)){
      const input=ext==='webm'?'converted.webm':'test.mp4',out='remux.'+ext;
      ffmpeg('-i',input,...args,out);
      assert.deepEqual(probe(out),probe(input));
    }
  }finally{rmSync(dir,{recursive:true,force:true});}
});

test('theme picker and native settings agree, with five illustrated scenes',()=>{
  const {themeNames,landscape}=runInNewContext(read('src/themes.js')+'\n'+read('src/landscape.js')+'\n;({themeNames,landscape})');
  const themes=JSON.parse(read('native/settings-rules.json')).enums.theme;
  assert.equal(themes.length,14);
  assert.deepEqual(themes.slice(4),Object.keys(themeNames));
  for(const key of Object.keys(themeNames)){
    assert.equal(themeNames[key].length,locales.length);
    assert.ok(themeNames[key].every(name=>name.trim()));
    assert.ok(read('src/themes.css').includes('[data-theme='+key+']'));
  }
  assert.deepEqual(themes.filter(theme=>landscape(theme)),['pumpkin','christmas','witcher','cat','dog']);
  assert.match(landscape('witcher'),/broom-flight/);
  assert.match(landscape('cat'),/cat-tail/);
  assert.match(landscape('dog'),/dog-ear/);
});

test('transfer display distinguishes pending, real progress, and history',()=>{
  const context={
    tr:k=>k,icon:k=>k,esc:v=>String(v).replaceAll('<','&lt;').replaceAll('>','&gt;')
  };
  const card=runInNewContext(read('src/transfer.js')+'\n;transferCard',context);
  const job={title:'<sample>',kind:'video',id:'42',percent:null};
  assert.match(card(job,'Preparing','',''),/active pending/);
  const active=card({...job,phase:'downloading',percent:37},'Downloading','','');
  assert.match(active,/value="37"/);
  assert.doesNotMatch(active,/<sample>/);
  const finished=card({...job,done:true,files:['test.mp4']},'Saved','','');
  assert.doesNotMatch(finished,/<progress/);
  assert.match(finished,/MP4/);
});

test('motion follows the OS until the user chooses and keeps legacy reduced motion',()=>{
  const app=read('src/app.js');
  const logic=app.slice(app.indexOf('function animationsEnabled()'),app.indexOf('function syncMotion()'));
  for(const matches of [true,false]){
    const settings=JSON.parse(read('native/defaults.json'));
    const enabled=runInNewContext(logic+';animationsEnabled',{settings,systemMotion:{matches}});
    assert.equal(enabled(),!matches);
    settings.reducedMotion=true;
    assert.equal(enabled(),false);
    settings.motionChosen=true;
    assert.equal(enabled(),false);
    settings.reducedMotion=false;
    assert.equal(enabled(),true);
  }
  assert.doesNotMatch(read('src/app.html'),/id="scene"/);
  for(const id of ['open-folder','destination','download','trim-toggle','animations']){
    assert.ok(read('src/app.html').includes('id="'+id+'"'));
  }
});
