import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const version = runInNewContext(`${readFileSync('frontend/version.js', 'utf8')}\nZW_VERSION`);
const { ver, repo, asset } = version.desktop;
const expectedUrl = `${repo}/releases/download/${ver}/${asset}`;
const pc = readFileSync('frontend/pc-app.html', 'utf8');
const app = readFileSync('frontend/app.d4596317c4a7.js', 'utf8');
const index = readFileSync('frontend/index.html', 'utf8');

const latestUrl=`${repo}/releases/latest`;
assert.equal(pc.split(latestUrl).length-1,2,'Both Windows download buttons open the official latest release');
assert.ok(pc.includes(`Desktop ${ver.slice(1,-2)}`),'App page advertises the current desktop generation');
assert.match(expectedUrl, /\/releases\/download\/v\d+\.\d+\.\d+\/Zenith-\d+\.\d+\.\d+-Windows-x64-Setup\.exe$/);
assert.equal(asset, `Zenith-${ver.slice(1)}-Windows-x64-Setup.exe`);
for (const file of ['README.md', 'README.tr.md', 'README.fr.md', 'README.de.md', 'README.ru.md', 'README.vi.md', 'README.zh.md', 'README.ja.md', 'README.es.md', 'README.hi.md', 'README.az.md', 'README.pt-BR.md', 'README.id.md']) {
  const readme = readFileSync(file, 'utf8');
  assert.ok(readme.includes('assets/windows-' + ver + '.svg'), file);
  assert.ok(readme.includes('assets/web-' + version.ver + '.svg'), file);
}
const site = JSON.parse(readFileSync('shared/site-config.json', 'utf8'));
assert.equal(`v${site.windows.version}`, ver);
assert.doesNotMatch(app, /kakangeldi82-netizen|youtube support is active|youtube desteği aktif|le support youtube est actif|youtube-unterstützung ist aktiv/i);
assert.doesNotMatch(index, /<span class=>/);
console.log(`Desktop release content matches ${ver} and the current repository.`);
