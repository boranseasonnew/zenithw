import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { onRequest } from '../functions/_middleware.js';
import { PUBLIC_HTML, STATIC_ASSET_PATHS } from '../shared/pages-cache-assets.mjs';

function setup(t) {
  const pages = new Map();
  const original = globalThis.caches;
  globalThis.caches = {default:{
    match: async key => pages.get(key.url)?.clone(),
    put: async (key, value) => {
      assert.equal(key.method, 'GET');
      assert.equal(value.headers.has('Content-Security-Policy'),false);
      assert.match(value.headers.get('Cache-Control'),/max-age=300/);
      pages.set(key.url,value);
    }
  }};
  t.after(()=>{if(original) globalThis.caches=original; else delete globalThis.caches;});
  const load = (path, {active=false, method='GET', headers={}, responseHeaders={},status=200}={}) => onRequest({
    request:new Request('https://zenithw.space'+path,{method,headers}),
    env:{MAINTENANCE_MODE:'workflow',ASSETS:{fetch:async r=>{
      const url = new URL(r.url || r);
      if(url.pathname==='/maintenance-config.json')return Response.json({active});
      if(url.pathname==='/maintenance')return new Response('maintenance');
      assert.equal(r.method,'GET');
      assert.equal([...r.headers.keys()].length,0);
      return new Response('static '+path,{status,headers:{'Content-Type':'text/html',...responseHeaders}});
    }}},
    next:async()=>new Response('uncached',{headers:{'Content-Type':'text/html'}}),
  });
  return {pages,load};
}

test('anonymous page hits reuse only the raw template and rotate the CSP nonce',async t=>{
  const {load,pages}=setup(t);
  const first=await load('/');
  assert.equal(first.headers.get('X-ZenithW-Cache'),'MISS');
  assert.equal(await first.text(),'static /');
  const hit=await load('/');
  assert.equal(hit.headers.get('X-ZenithW-Cache'),'HIT');
  assert.notEqual(first.headers.get('Content-Security-Policy'),hit.headers.get('Content-Security-Policy'));
  const head=await load('/',{method:'HEAD'});
  assert.equal(head.headers.get('X-ZenithW-Cache'),'HIT');
  assert.equal(head.body,null);
  assert.equal((await load('/',{active:true})).status,503);
  assert.equal(await (await load('/en/downloads')).text(),'static /en/downloads');
  assert.equal(await (await load('/downloads')).text(),'static /downloads');
  assert.equal(pages.size,3);
});

test('private, noncanonical and dynamic requests cannot read or populate public entries',async t=>{
  const {load,pages}=setup(t);
  await load('/');
  for(const path of ['/settings','/history','/typing','/api/foo','/?q=private','/anything.png','/status']) {
    assert.equal((await load(path)).headers.get('X-ZenithW-Cache'),'BYPASS',path);
  }
  for(const headers of [{Cookie:'a=b'},{Authorization:'example'},{Range:'bytes=0-2'},{'If-None-Match':'"hash"'}]){
    assert.equal(await (await load('/',{headers})).text(),'uncached');
  }
  assert.equal((await load('/',{method:'POST'})).headers.get('X-ZenithW-Cache'),'BYPASS');
  for(const responseHeaders of [{'Set-Cookie':'a=b'},{Vary:'Cookie'},{'Cache-Control':'private'},{'Content-Type':'application/json'}]){
    assert.equal((await load('/about',{responseHeaders})).headers.get('X-ZenithW-Cache'),'BYPASS');
  }
  assert.equal((await load('/about',{status:404})).headers.get('X-ZenithW-Cache'),'BYPASS');
  assert.equal(pages.size,1);
});

test('AI documents are public and versioned from the same release metadata as the site',()=>{
  const config=JSON.parse(readFileSync('shared/site-config.json'));
  for(const path of ['/llms.txt','/llms-full.txt']){
    assert.ok(STATIC_ASSET_PATHS.has(path));
    assert.match(readFileSync('frontend'+path,'utf8'),/^# ZenithW\r?\n\r?\n> /);
  }
  const full=readFileSync('frontend/llms-full.txt','utf8');
  for(const p of [config.android,config.windows,config.linux])assert.ok(full.includes(p.version));
  assert.ok(PUBLIC_HTML.has('/'));
  assert.ok(PUBLIC_HTML.has('/en/'));
  assert.ok(!PUBLIC_HTML.has('/settings'));
});
