// Exercise the production bundle with a synthetic URL. No requests leave the browser.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve,sep} from 'node:path';
import {pathToFileURL} from 'node:url';

const {chromium}=await import(process.env.PLAYWRIGHT_MODULE?pathToFileURL(process.env.PLAYWRIGHT_MODULE).href:'playwright');
const browser=await chromium.launch({headless:true,channel:process.env.BROWSER_CHANNEL||undefined});
const root=resolve('frontend');
const site='https://zenithw.space/';
const media='https://www.tiktok.com/@demo/video/123456789?x=1&y=%2F+ş#clip';
const requests=[];
async function pageFor(width){
  const page=await browser.newPage({viewport:{width,height:900},locale:'tr-TR',isMobile:width<500});
  page.setDefaultTimeout(5000);
  page.on('pageerror',error=>console.error(error.message));
  await page.route('**/*',async route=>{
    const url=new URL(route.request().url());
    requests.push(url.href);
    if(url.origin!==new URL(site).origin)return route.abort();
    const path=resolve(root,'.'+url.pathname+(url.pathname.endsWith('/')?'index.html':''));
    if(!path.startsWith(root+sep))return route.abort();
    try{await readFile(path);}catch{return route.fulfill({status:404,body:''});}
    await route.fulfill({path});
  });
  return page;
}
try{
  const desktop=await pageFor(1366);
  await desktop.goto(site);
  await desktop.fill('#urlInput',media);
  await desktop.locator('#qrTitle').waitFor();
  assert.ok(!requests.some(url=>url.includes('qr-generator')));
  await desktop.click('#qrTitle');
  await desktop.waitForFunction(()=>document.querySelector('#qrCanvas').width>=200);
  assert.ok(requests.some(url=>/\/cache-assets\/qr-generator\.[a-f0-9]{12}\.js/.test(url)));
  if(process.env.QR_SCREENSHOT)await desktop.locator('#qrCanvas').screenshot({path:process.env.QR_SCREENSHOT});
  await desktop.evaluate(url=>{
    window.videoInfo={url,title:'Preview',uploader:'Demo',duration:26};
    window.openDlModal();
  },media);
  for(const palette of await desktop.evaluate(()=>ZWAppearance.palettes)){
    await desktop.evaluate(name=>setAccent(name),palette);
    await desktop.waitForFunction(()=>[document.querySelector('#dlBtn'),document.querySelector('#saveDownloadLink')]
      .every(button=>getComputedStyle(button).backgroundColor.startsWith('rgb(')));
    assert.ok(await desktop.locator('#dlBtn svg').isVisible(),palette);
  }
  await desktop.evaluate(()=>setAccent('default'));
  await desktop.click('#dlPhone');
  await desktop.waitForFunction(()=>document.querySelector('#dlQRCanvas').width>=200);
  assert.ok(await desktop.evaluate(()=>document.querySelector('#dlQRCanvas').toDataURL()===document.querySelector('#qrCanvas').toDataURL()));
  await desktop.evaluate(()=>window.setProgress(75,'Downloading','',false));
  assert.ok(await desktop.locator('#dlQR').isHidden());
  assert.ok(await desktop.locator('#dlBtn').isHidden());
  assert.ok(await desktop.locator('.dl-modal-sheet').evaluate(el=>el.scrollWidth<=el.clientWidth));
  await desktop.keyboard.press('Escape');
  await desktop.fill('#urlInput','');
  assert.ok(await desktop.locator('#qrWrap').isHidden());
  const phone=await pageFor(390);
  await phone.goto(process.env.QR_DECODED||site+'#zw='+encodeURIComponent(media));
  assert.equal(await phone.inputValue('#urlInput'),media);
  assert.equal(phone.url(),site);
  assert.ok(!requests.some(url=>/tiktok|\/info(?:\?|$)|#zw=/.test(url)));
  await phone.goto(site+'#zw='+encodeURIComponent('https://example.com/other'));
  await phone.waitForFunction(()=>!location.hash);
  assert.equal(await phone.inputValue('#urlInput'),media);
  await phone.fill('#urlInput','');
  for(const value of ['javascript:alert(1)','https://user:pwd@example.com/','https://example.com/'+'a'.repeat(1600)]){
    await phone.goto(site+'#zw='+encodeURIComponent(value));
    await phone.waitForFunction(()=>!location.hash);
    assert.equal(await phone.inputValue('#urlInput'),'');
  }
  console.log('Phone transfer passed. Fonts:',requests.filter(url=>url.endsWith('.woff2')).map(url=>url.split('/').pop()));
}finally{await browser.close();}
