import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync,readdirSync} from 'node:fs';

const frontend = new URL('../frontend/', import.meta.url);
const read = name => readFileSync(new URL(name,frontend),'utf8');

test('Every CV route uses generic localized metadata and exactly 15 named templates',()=>{
  const routes = JSON.parse(read('../shared/localized-routes.json'));
  assert.ok(routes.includes('/cv'));
  for (const file of readdirSync(new URL('locales/',frontend)).filter(name=>name.endsWith('.json'))) {
    const language = file.slice(0,-5);
    const copy = JSON.parse(read('locales/'+file));
    const page = read((language==='tr'?'':language+'/')+'cv.html');
    assert.ok(page.includes('<title>'+copy['cv.title']+' | ZenithW</title>'),language);
    assert.ok(page.includes('data-localized-route="/cv"'));
    const templates = Object.keys(copy).filter(k=>/^cv\.t\d+$/.test(k));
    assert.equal(templates.length,15);
    assert.equal(new Set(templates.map(k=>copy[k])).size,15);
    for (let i=0;i<15;i++) assert.ok(copy['cv.t'+i]);
    for (const [,key] of read('cv.js').matchAll(/\bt\('([a-zA-Z]+)'\)/g)) {
      assert.ok(copy['cv.'+key],language+' '+key);
    }
  }
});

test('The CV editor uses local DOM text and browser print without an upload or tracking client',()=>{
  const source = read('cv.js');
  assert.doesNotMatch(source,/innerHTML|insertAdjacentHTML|sendBeacon|fetch\(|XMLHttpRequest|console\.|location\./);
  assert.match(source,/window\.print\(\)/);
  assert.match(read('cv.css'),/@page\s*\{size:A4/);
  assert.doesNotMatch(read('cv.html'),/socket\.io|runtime-config|src="https?:/);
});
