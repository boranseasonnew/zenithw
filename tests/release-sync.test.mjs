import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { synchronize, writeChanges, plannedChanges, pages, updateDownloadPage } from '../scripts/sync-releases.mjs';

const config = JSON.parse(readFileSync('shared/site-config.json'));
import { fixture, previewFixture } from './release-fixture.mjs';
const start = structuredClone(config);
start.windows.version = '5.9.9';
start.linux.version = '5.9.9';
start.android.version = '3.9.9';

test('updates numeric versions, Linux revision, architecture-specific links and sizes',()=>{
  const {next,errors}=synchronize(start,fixture().get);
  assert.deepEqual(errors,[]);
  assert.equal(next.windows.version,'6.0.0');
  assert.equal(next.android.version,'3.10.0');
  assert.ok(next.linux.arch.endsWith('zenithw-bin-6.0.0-2-x86_64.pkg.tar.zst'));
  assert.equal(next.android.apks[2].bytes,1002);
  assert.equal(next.windows.installerArm64.bytes,1002);
  assert.equal(next.android.obtainium,config.android.obtainium);
  assert.deepEqual(next.android.stores,config.android.stores);
  assert.equal(writeChanges(next,synchronize(next,fixture().get).next),false);
});
for (const [reason,damage] of Object.entries({
  draft:r=>r.draft=true, preview:r=>r.prerelease=true, badTag:r=>r.tag_name='v6.0.0-rc1',
  missing:r=>r.assets.shift(), duplicate:r=>r.assets.push(r.assets[1]),
  empty:r=>r.assets[1].size=0, incomplete:r=>r.assets[0].state='starter',
  wrongHost:r=>r.assets[0].browser_download_url='https://example.org/file',
  wrongDigest:r=>r.assets[2].digest='sha256:'+'b'.repeat(64),
  missingMac:r=>r.assets.splice(5,1),
  wrongMacDigest:r=>r.assets[6].digest='sha256:'+'a'.repeat(64),
  noChecksums:r=>r.assets.pop(),
})) test('keeps working desktop links and accepts Android on '+reason,()=>{
  const data=fixture();
  damage(data.desktop);
  const {next,errors}=synchronize(start,data.get);
  assert.equal(errors.length,1);
  assert.deepEqual(next.windows,start.windows);
  assert.deepEqual(next.linux,start.linux);
  assert.equal(next.android.version,'3.10.0');
});
test('refuses rollbacks and preserves the site on API errors',()=>{
  assert.equal(synchronize(start,fixture('5.9.8','3.9.8').get).errors.length,2);
  assert.deepEqual(synchronize(start,()=>{throw Error('offline')}).next,start);
});

test('only verified download fields change across all locales, even for identical sizes', () => {
  const { next, errors } = synchronize(config, previewFixture(config).get);
  assert.deepEqual(errors, []);
  const files = plannedChanges(config, next);
  assert.equal(pages.length, 13);
  assert.deepEqual([...files.keys()], [...pages, 'frontend/version.js', 'frontend/pc-app.html',
    ...pages.map(p => p.replace('downloads.html','index.html')), 'frontend/settings.html',
    'frontend/llms-full.txt', 'shared/pages-cache-assets.mjs', 'shared/site-config.json']);
  for (const path of pages) {
    const html = readFileSync(path, 'utf8');
    const updated = files.get(path);
    assert.equal(updateDownloadPage(updated, next, config), html, path);
    assert.deepEqual(updated.match(/<link[^>]*>|<script[^>]*>/g), html.match(/<link[^>]*>|<script[^>]*>/g));
    for (const apk of next.android.apks) assert.ok(updated.includes(apk.url));
    assert.ok(updated.includes(next.linux.arch));
    assert.ok(updated.includes('brew install ffmpeg aria2 deno'));
    const graph = JSON.parse(updated.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph'];
    assert.equal(graph.find(item => item['@id']?.endsWith('#macos-app')).softwareVersion, next.windows.version);
    assert.ok(updated.includes(next.macos.intel));
    assert.ok(updated.includes(next.macos.silicon));
    const androidOnly = {...next, android:config.android};
    assert.ok(updateDownloadPage(updated, next, androidOnly).includes(next.macos.silicon));
  }
});

test('an Android release cannot change desktop sections or unrelated matching version strings', () => {
  const { next } = synchronize(config, previewFixture(config).get);
  next.windows = config.windows;
  next.linux = config.linux;
  next.macos = config.macos;
  const marker = '<!-- ' + config.android.version + ' -->';
  const html = readFileSync(pages[0], 'utf8') + marker;
  const updated = updateDownloadPage(html, config, next);
  assert.ok(updated.endsWith(marker));
  assert.equal(updated.split('id="windows"')[1].split('id="android"')[0],
               html.split('id="windows"')[1].split('id="android"')[0]);
  assert.throws(() => updateDownloadPage(html.replace(config.android.apks[0].url,'missing'),config,next));
});
