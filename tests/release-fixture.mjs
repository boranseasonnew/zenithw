export function fixture(desktop = '6.0.0', android = '3.10.0') {
  const responses = {};
  for (const [repo, version, suffixes] of [
    ['zenithw', desktop, ['Windows-x64.msi','Windows-x64-Setup.exe','Windows-arm64-Setup.exe','Linux-x64.deb','Linux-x64.rpm','macOS-x64.dmg','macOS-arm64.dmg']],
    ['zenithw-android', android, ['stable-arm64-v8a.apk','stable-armeabi-v7a.apk','stable-x86_64.apk']],
  ]) {
    const owner = 'boranseasonnew/' + repo;
    const names = suffixes.map(s => 'Zenith-' + version + '-' + s);
    if (repo === 'zenithw') names.push('zenithw-bin-' + version + '-2-x86_64.pkg.tar.zst');
    const assets = [...names, 'SHA256SUMS.txt'].map((name,i) => ({
      name, id: i + 1, state:'uploaded', size:1000 + i, digest:'sha256:' + String(i).repeat(64),
      browser_download_url:'https://github.com/' + owner + '/releases/download/v' + version + '/' + name,
    }));
    const base = 'repos/' + owner + '/releases/';
    responses[base+'latest'] = {tag_name:'v'+version, draft:false, prerelease:false, assets};
    responses[base+'assets/'+assets.length] = names.map((n,i)=>String(i).repeat(64)+'  '+n).join('\r\n');
  }
  return {desktop:responses['repos/boranseasonnew/zenithw/releases/latest'],
    get:(path, raw)=>raw ? responses[path] : JSON.stringify(responses[path])};
}

export function previewFixture(config) {
  const bump = v => (Number(v.split('.')[0]) + 1) + '.0.10';
  return fixture(bump(config.windows.version), bump(config.android.version));
}

if (process.argv.includes('--preview')) {
  const { readFileSync } = await import('node:fs');
  const { synchronize, writeChanges } = await import('../scripts/sync-releases.mjs');
  const config = JSON.parse(readFileSync('shared/site-config.json'));
  const data = previewFixture(config);
  const { next, errors } = synchronize(config, data.get);
  if (errors.length || !writeChanges(config, next)) throw Error('Could not stage a simulated release');
}
