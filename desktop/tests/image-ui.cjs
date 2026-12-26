// Run with Playwright Core and an installed Chromium browser. Simulates the native save dialog.
const {chromium}=require(process.env.PLAYWRIGHT_CORE||'playwright-core');
const assert=require('node:assert/strict');
const {createServer}=require('node:http');
const {readFileSync}=require('node:fs');
const path=require('node:path');
(async()=>{
 const server=createServer((req,res)=>{
  const name=path.basename(req.url);
  try{
   const data=readFileSync(path.join(__dirname,'../src',name));
   res.setHeader('Content-Type',({html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css',ttf:'font/ttf',png:'image/png'})[name.split('.').pop()]||'application/octet-stream');
   res.end(data);
  }catch{res.writeHead(404);res.end()}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',headless:true});
  const page=await browser.newPage({viewport:{width:1090,height:720}});
  page.setDefaultTimeout(6000);
  page.on('pageerror',err=>console.error(err));
  const defaults=JSON.parse(readFileSync(path.join(__dirname,'../native/defaults.json')));
  await page.addInitScript(settings=>{
   window.zenith={settings:{get:async()=>settings},scripts:{get:async()=>({})},profiles:{list:async()=>[]},tools:async()=>({}),appInfo:async()=>({version:'5.1.3'}),history:{get:async()=>[]},onDownload(){},onEngineUpdated(){},onCookiesUpdated(){},exportMedia:async(_,format,data)=>{window.output={format,data};return 'test';}};
  },{...defaults,language:'tr',onboardingComplete:true,reducedMotion:true});
  await page.goto('http://127.0.0.1:'+server.address().port+'/app.html');
  await page.waitForSelector('body.landing');
  assert.equal(await page.locator('.library').isVisible(),false);
  assert.equal(await page.locator('#engine-state').isVisible(),false);
  assert.equal(await page.locator('.wordmark').isVisible(),true);
  assert.equal(await page.locator('#library-scene,.holiday').count(),0);
  await page.click('#batch');
  assert.ok(await page.locator('#bulk-kind').evaluate(el=>el.offsetHeight<=42&&getComputedStyle(el).appearance==='none'));
  await page.selectOption('#bulk-kind','silent');
  await page.keyboard.press('Escape');
  await page.click('#studio-open');
  await page.click('#studio [data-mode=image]');
  await page.evaluate(async()=>{
   const c=document.createElement('canvas');c.width=400;c.height=240;
   const ctx=c.getContext('2d');ctx.fillStyle='#fefefe';ctx.fillRect(0,0,400,240);
   ctx.fillStyle='red';ctx.fillRect(70,30,260,180);
   ctx.fillStyle='white';ctx.fillRect(90,50,20,20);
   const dt=new DataTransfer();dt.items.add(new File([await new Promise(r=>c.toBlob(r))],'sample.png',{type:'image/png'}));
   const el=document.querySelector('#image-source');el.files=dt.files;el.dispatchEvent(new Event('change'));
  });
  await page.click('#image-auto');
  await page.waitForFunction(()=>!document.querySelector('#image-auto').disabled);
  const capture=async format=>{
   await page.selectOption('#studio-format',format);
   await page.click('#studio-run');
   return page.evaluate(async()=>{
    const image=new Image();image.src='data:image/'+(output.format==='jpg'?'jpeg':output.format)+';base64,'+output.data;
    await image.decode();
    const c=document.createElement('canvas');c.width=image.width;c.height=image.height;
    const ctx=c.getContext('2d');ctx.drawImage(image,0,0);
    const px=(x,y)=>Array.from(ctx.getImageData(x,y,1,1).data);
    return [px(10,10),px(200,120),px(100,60)];
   });
  };
  const png=await capture('png');assert.deepEqual(png.map(p=>p[3]),[0,255,255]);
  await page.click('#image-undo');assert.equal((await capture('png'))[0][3],255);
  await page.click('#image-redo');assert.equal((await capture('png'))[0][3],0);
  const center=async()=>{const r=await page.locator('#image-preview').boundingBox();await page.mouse.click(r.x+r.width/2,r.y+r.height/2);};
  await center();assert.equal((await capture('webp'))[1][3],0);
  await page.click('#image-undo');assert.equal((await capture('png'))[1][3],255);
  await page.click('#image-redo');assert.equal((await capture('png'))[1][3],0);
  await page.click('#image-restore');await center();assert.equal((await capture('png'))[1][3],255);
  assert.ok((await capture('jpg'))[0].every(n=>n>=250));
  await page.click('#image-reset');assert.equal((await capture('png'))[0][3],255);
  console.log('PASS bulk, connected background, isolated white detail, erase/restore, undo/redo, reset, PNG/WebP/JPEG');
 }finally{await browser?.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
