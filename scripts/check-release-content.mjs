import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const version = runInNewContext(`${readFileSync('frontend/version.js', 'utf8')}\nZW_VERSION`);
const { ver, repo, asset } = version.desktop;
const expectedUrl = `${repo}/releases/download/${ver}/${asset}`;
const pc = readFileSync('frontend/pc-app.html', 'utf8');
const app = readFileSync('frontend/app.d4596317c4a7.js', 'utf8');
const index = readFileSync('frontend/index.html', 'utf8');

const latestUrl=`${repo}/releases/latest`;
assert.equal(pc.split(latestUrl).length-1,2,'Both Windows download buttons open the official latest release');
assert.ok(pc.includes(`Desktop ${ver.slice(1)}`),'App page advertises the current desktop generation');
assert.match(expectedUrl, /\/releases\/download\/v\d+\.\d+\.\d+\/Zenith-\d+\.\d+\.\d+-Windows-x64-Setup\.exe$/);
assert.equal(asset, `Zenith-${ver.slice(1)}-Windows-x64-Setup.exe`);
const site = JSON.parse(readFileSync('shared/site-config.json', 'utf8'));
assert.equal(`v${site.windows.version}`, ver);
assert.doesNotMatch(app, /kakangeldi82-netizen|youtube support is active|youtube desteği aktif|le support youtube est actif|youtube-unterstützung ist aktiv/i);
assert.doesNotMatch(index, /<span class=>/);

// Verify the generated pages as well as the input configuration.
for (const file of readdirSync('.').filter(f => /^README(?:\.[a-zA-Z-]+)?\.md$/.test(f))) {
  const md = readFileSync(file, 'utf8');
  assert.ok(md.includes('assets/web-' + version.ver + '.svg'), file);
  for (const platform of ['linux','windows']) {
    const badge = 'assets/' + platform + '-v' + site[platform].version + '.svg';
    assert.ok(md.includes(badge), file + ' ' + badge);
    assert.ok(readFileSync(badge,'utf8').includes('>' + site[platform].version + '</text>'));
  }
  assert.ok(md.includes('Android-v' + site.android.version + '-'), file + ' Android');
}
for (const dir of ['',...readdirSync('frontend',{withFileTypes:true}).filter(e=>e.isDirectory()).map(e=>e.name+'/')]) {
  const page = 'frontend/' + dir + 'downloads.html';
  if (!existsSync(page)) continue;
  const html = readFileSync(page,'utf8');
  for (const link of [site.windows.installer.url,site.windows.installerArm64.url,site.linux.deb,
    site.linux.rpm,site.linux.arch,site.windows.release,site.windows.checksums,site.android.release,
    site.android.checksums,...site.android.apks.map(a=>a.url)]) assert.ok(html.includes('href="'+link+'"'), page+' '+link);
  assert.ok(html.includes('sudo pacman -U ./'+site.linux.arch.split('/').pop()),page);
  for (const version of [site.windows.version,site.android.version]) assert.ok(html.includes('>v'+version+' ·'),page);
}
console.log(`Desktop release content matches ${ver} and the current repository.`);
