// UI regression uses synthetic stems, not a downloaded neural model or inference benchmark.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,mkdtemp,rm} from 'node:fs/promises';
import {resolve,join,extname} from 'node:path';
import {tmpdir} from 'node:os';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE?pathToFileURL(process.env.PLAYWRIGHT_MODULE).href:'playwright');
const root=resolve('frontend'),temp=await mkdtemp(join(tmpdir(),'zenith-media-ui-'));
const server=createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://127.0.0.1'),path=resolve(root,'.'+url.pathname);
  if(!path.startsWith(root+'/')&&!path.startsWith(root+'\\')){res.writeHead(403);return res.end();}
  const target=url.pathname.endsWith('/')?join(path,'index.html'):extname(path)?path:path+'.html';
  const data=await readFile(target);res.setHeader('Content-Type',({'.js':'application/javascript','.html':'text/html; charset=utf-8','.css':'text/css','.json':'application/json'})[extname(target)]||'application/octet-stream');res.end(data);
 }catch{res.writeHead(404);res.end();}
});
await new Promise(resolve=>server.listen(8766,'127.0.0.1',resolve));
let browser;
try{
 browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{}),...(process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{})});
 const page=await browser.newPage();let uploads=0;
 await page.route('**/*',async route=>{
  const req=route.request(),url=new URL(req.url());
  if(req.method()==='POST'){uploads++;return route.abort();}
  if(url.hostname!=='127.0.0.1')return route.abort();
  if(url.pathname==='/vendor/lilith-engine/index.js'&&!url.searchParams.has('actual')){
   return route.fulfill({contentType:'application/javascript',body:`
    export * from '/vendor/lilith-engine/index.js?actual';
    import {SynchronizedPlayer as RealPlayer} from '/vendor/lilith-engine/index.js?actual';
    window.previewPlayers=0;
    export class SynchronizedPlayer extends RealPlayer{constructor(...args){super(...args);window.previewPlayers++;}}
    export async function inspectAudio(){return {duration:1,channels:2};}
    export async function createSeparator(){return {storageInfo:async()=>({cachedBytes:0}),dispose:async()=>{},separate:async()=>{
     const channels=()=>[new Float32Array(44100).fill(.1),new Float32Array(44100).fill(.1)];
     return {vocals:{channels:channels(),sampleRate:44100,duration:1},instrumental:{channels:channels(),sampleRate:44100,duration:1},metadata:{backend:'wasm',totalSeconds:1},dispose(){}};
    }}}
   `});
  }
  return route.continue();
 });
 await page.goto('http://127.0.0.1:8766/en/audio-separator.html');
 const drop=page.locator('#studio .drop-area');
 const choosers=[];
 const captureChooser=chooser=>choosers.push(chooser);
 page.on('filechooser',captureChooser);
 for(const width of [390,1280]){
  await page.setViewportSize({width,height:844});
  await drop.locator('h2').click();
  await drop.locator('.filename').click();
  await drop.click({position:{x:10,y:10}});
  assert.equal(choosers.length,0,'Clicking outside Browse must not open a file picker');
 }
 const [chooser]=await Promise.all([page.waitForEvent('filechooser'),drop.getByRole('button').click()]);
 page.off('filechooser',captureChooser);
 assert.equal(choosers.length,1);
 await chooser.setFiles({name:'synthetic.wav',mimeType:'audio/wav',buffer:Buffer.from('synthetic')});
 await page.locator('.stem-card').nth(1).waitFor();
 await page.waitForFunction(()=>!document.querySelector('#studio input[type=file]').disabled);
 assert.equal(await page.evaluate(()=>window.previewPlayers),0,'Do not copy PCM into playback buffers before playback');
 const first=page.locator('.stem-card[data-stem=vocals]');
 await first.locator('.wave-zoom').click();
 assert.equal(await first.locator('.wave-zoom').innerText(),'2×');
 await first.locator('.stem-level').fill('35');
 assert.equal(await first.locator('.vol-hidden-range').inputValue(),'0.35');
 assert.equal(await page.locator('[data-stem=instrumental] .stem-level').inputValue(),'100');
 await first.locator('.btn-mute').click();
 await first.locator('.stem-play-btn').click();
 await page.waitForFunction(()=>window.previewPlayers===1);
 await page.locator('.stem-card[data-stem=instrumental]').locator('.stem-play-btn').click();
 assert.equal(await page.evaluate(()=>window.previewPlayers),1,'Both stems share one player');
 await first.locator('.stem-download-btn').click();
 const wavDownload=page.waitForEvent('download');
 await page.locator('.format-choice[data-format=wav]').click();
 const wav=await wavDownload;assert.match(wav.suggestedFilename(),/_vocals\.wav$/);assert.equal(await wav.failure(),null);
 const zipDownload=page.waitForEvent('download');
 await page.locator('.master-download-btn').last().click();
 const zip=await zipDownload;assert.ok(zip.suggestedFilename().endsWith('_stems.zip'));assert.equal(await zip.failure(),null);
 await page.waitForFunction(()=>!document.querySelector('#studio input[type=file]').disabled);
 assert.equal(uploads,0);
 await page.setViewportSize({width:390,height:844});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Separator fits mobile width');
 const fixture=join(temp,'source.mp4');
 execFileSync('ffmpeg',['-v','error','-f','lavfi','-i','testsrc2=size=160x90:rate=15','-f','lavfi','-i','sine=frequency=440:sample_rate=44100','-t','1','-c:v','libx264','-c:a','aac',fixture]);
 await page.goto('http://127.0.0.1:8766/en/remux.html');
 await page.locator('#localMediaMode').selectOption('only');
 await page.locator('#remuxFileInput').setInputFiles(fixture);
 assert.equal(uploads,0,'Choosing a file must not upload it');
 await page.locator('.format-shortcuts button[value=mkv]').click();
 assert.equal(await page.locator('#remuxFormat').inputValue(),'mkv');
 assert.equal(await page.locator('#remuxTargetType').textContent(),'MKV');
 await page.locator('#remuxStart').click();
 await page.waitForFunction(()=>document.querySelector('.local-media-panel progress').value===1);
 assert.equal(uploads,0,'Local MP4-to-MKV must not upload');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Remux fits mobile width');
 await page.goto('http://127.0.0.1:8766/en/convert.html');
 await page.locator('.format-shortcuts button[value=wav]').click();
 assert.equal(await page.locator('#convFormat').inputValue(),'wav');
 await page.locator('#convFileInput').setInputFiles(fixture);
 await page.waitForSelector('.media-specs');
 assert.match(await page.locator('.media-specs').innerText(),/160 × 90/);
 const popup=page.context().waitForEvent('page');
 await page.locator('.media-info button').filter({hasText:'Remux'}).click();
 const transferred=await popup;
 await transferred.waitForSelector('.media-specs',{timeout:5000});
 assert.equal(await transferred.locator('#remuxFileInput').evaluate(el=>el.files[0].name),'source.mp4');
 await transferred.close();
 await page.locator('.media-info button').first().click();
 await page.locator('.media-queue input[type=file]').setInputFiles(fixture);
 await page.locator('.media-queue select').selectOption('wav');
 await page.locator('.media-queue .media-actions button').nth(1).click();
 await page.locator('.media-queue li a').nth(1).waitFor({timeout:10000});
 assert.equal(uploads,0);
 await page.goto('http://127.0.0.1:8766/dmca.html');
 await page.locator('.notice-index a').nth(1).click();
 assert.equal(await page.locator('#pgBody h2:target').count(),1);
 await page.evaluate(()=>localStorage.setItem('zw_history',JSON.stringify(['mp4','wav'].map(format=>({
  title:format,format,url:'https://example.org/'+format,timestamp:'2026-12-15'
 })))));
 await page.goto('http://127.0.0.1:8766/history.html');
 await page.locator('.archive-actions input').fill('wav');
 assert.deepEqual(await page.locator('#historyList button[data-hidx]:visible').evaluateAll(items=>items.map(b=>b.dataset.hidx)),['1','1']);
 await page.locator('#historyList .mark-entry:visible').click();
 await page.locator('.archive-actions input').fill('');
 await page.locator('.archive-actions button').first().click();
 assert.equal(await page.locator('#historyList > div:visible').count(),1);
 await page.locator('#historyList > div:visible button').last().click();
 assert.deepEqual(await page.evaluate(()=>getLocalHistory().map(row=>row.format)),['mp4']);
 await page.locator('.history-clear-btn').click();
 await page.locator('.archive-home').waitFor();
 assert.equal(await page.locator('.history-clear-btn').isVisible(),false);
 for(const language of ['en','ja']){
  const catalog=JSON.parse(await readFile(join(root,'locales',language+'.json'),'utf8'));
  await page.goto('http://127.0.0.1:8766/'+language+'/updates/v17.0/');
  await page.waitForFunction(title=>document.querySelector('#updPostTitle').textContent===title,catalog['Daha akıcı medya araçları, daha sağlam bir ZenithW']);
  assert.equal(await page.locator('#updBadge').textContent(),'v17.0');
  assert.equal(await page.locator('#updNavRow a.next').getAttribute('href'),'/'+language+'/updates/v16.1/');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Release notes fit mobile width');
  await page.locator('#updNavRow a.next').click();
  await page.waitForFunction(()=>document.querySelector('#updBadge')?.textContent==='v16.1');
  assert.equal(await page.locator('#updNavRow a').first().getAttribute('href'),'/'+language+'/updates/v17.0/');
 }
 console.log('PASS: lazy real playback, WAV/ZIP downloads, local MP4→MKV, privacy, mobile layout, web 17.0 localized release/archive navigation. Synthetic separator result; neural inference not tested.');
}finally{
 await browser?.close();await new Promise(resolve=>server.close(resolve));
 await rm(temp,{recursive:true,force:true});
}
