import { isDeepStrictEqual } from 'node:util';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const repos = { desktop: 'boranseasonnew/zenithw', android: 'boranseasonnew/zenithw-android' };
const abis = ['arm64-v8a', 'armeabi-v7a', 'x86_64'];
const configPath = 'shared/site-config.json';
const read = file => readFileSync(file, 'utf8');
const semver = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

function compare(a, b) {
  assert.ok(semver.test(a) && semver.test(b), 'Expected major.minor.patch');
  const parts = b.split('.');
  for (const [i, value] of a.split('.').entries()) {
    const delta = BigInt(value) - BigInt(parts[i]);
    if (delta !== 0n) return Math.sign(Number(delta));
  }
  return 0;
}

function github(path, binary = false) {
  const args = ['api', path];
  if (binary) args.push('-H', 'Accept: application/octet-stream');
  return execFileSync('gh', args, { encoding: 'utf8', timeout: 30000 });
}

export function resolveRelease(channel, current, get = github) {
  const repo = repos[channel];
  const release = JSON.parse(get('repos/' + repo + '/releases/latest'));
  assert.ok(release.draft === false && release.prerelease === false, 'Expected a stable release');
  const tag = release.tag_name;
  assert.match(tag, /^v\d+\.\d+\.\d+$/);
  const version = tag.slice(1);
  const order = compare(version, current);
  assert.ok(order >= 0, 'Refusing a rollback to ' + tag);
  const base = 'https://github.com/' + repo + '/releases/';
  function asset(name) {
    const matches = release.assets.filter(a => a.name === name);
    assert.equal(matches.length, 1, 'Missing or duplicate asset ' + name);
    const a = matches[0];
    assert.ok(a.state === 'uploaded' && Number.isSafeInteger(a.size) && a.size > 0, name);
    const url = base + 'download/' + tag + '/' + name;
    assert.equal(a.browser_download_url, url);
    return a;
  }
  const sums = asset('SHA256SUMS.txt');
  assert.ok(Number.isSafeInteger(sums.id) && sums.size < 65536);
  const hashes = new Map();
  for (const line of get('repos/' + repo + '/releases/assets/' + sums.id, true).trim().split(/\r?\n/)) {
    const match = /^([a-f0-9]{64}) +\*?([^/\\]+)$/i.exec(line);
    assert.ok(match && !hashes.has(match[2]), 'Malformed or duplicate checksum');
    hashes.set(match[2], 'sha256:' + match[1].toLowerCase());
  }
  function verified(name) {
    const a = asset(name);
    assert.ok(hashes.has(name) && hashes.get(name) === a.digest, 'Checksum mismatch for ' + name);
    return { name, url: a.browser_download_url, bytes: a.size };
  }
  const common = { version, release: base + 'tag/' + tag, checksums: sums.browser_download_url };
  const prefix = 'Zenith-' + version + '-';
  if (channel === 'android') {
    const apks = abis.map(abi => ({ abi, ...verified(prefix + 'stable-' + abi + '.apk') }));
    return { android: { ...common, apks } };
  }
  const arches = release.assets.filter(a => a.name.startsWith('zenithw-bin-' + version + '-') &&
    /^zenithw-bin-\d+\.\d+\.\d+-[1-9]\d*-x86_64\.pkg\.tar\.zst$/.test(a.name));
  assert.equal(arches.length, 1, 'Expected a single Arch x86_64 package');
  verified(prefix + 'Windows-x64-Setup.exe');
  return {
    windows: {
      ...common, installer: verified(prefix + 'Windows-x64.msi'),
      installerArm64: verified(prefix + 'Windows-arm64-Setup.exe'),
    },
    linux: {
      version, deb: verified(prefix + 'Linux-x64.deb').url,
      rpm: verified(prefix + 'Linux-x64.rpm').url, arch: verified(arches[0].name).url,
      checksums: common.checksums,
    },
  };
}

export function synchronize(config, get = github) {
  const next = structuredClone(config);
  const errors = [];
  for (const channel of Object.keys(repos)) {
    try {
      const current = channel === 'desktop' ? config.windows.version : config.android.version;
      const patch = resolveRelease(channel, current, get);
      for (const [key, values] of Object.entries(patch)) {
        if (key === 'windows') {
          for (const field of ['installer', 'installerArm64']) values[field] = { ...config.windows[field], ...values[field] };
        }
        Object.assign(next[key], values);
      }
    } catch (error) {
      errors.push(channel + ': ' + error.message);
    }
  }
  return { next, errors };
}

export function writeChanges(config, next) {
  if (isDeepStrictEqual(config, next)) return false;
  const old = config.windows.version;
  const desktop = next.windows.version;
  const android = next.android.version;
  if (old !== desktop) {
    for (const platform of ['windows','linux']) {
      const badge = 'assets/' + platform + '-v';
      const svg = read(badge + old + '.svg');
      assert.ok(svg.includes('>' + old + '</text>'));
      writeFileSync(badge + desktop + '.svg', svg.replaceAll(old, desktop));
    }
    const source = read('frontend/version.js');
    const line = source.split('\n').find(l => l.includes('desktop: {'));
    assert.ok(line?.includes("ver: 'v" + old + "'"));
    writeFileSync('frontend/version.js', source.replace(line, line.replaceAll(old, desktop)));
    const pc = 'frontend/pc-app.html';
    writeFileSync(pc, read(pc).replaceAll('Desktop ' + old, 'Desktop ' + desktop)
      .replaceAll('Windows · ' + old, 'Windows · ' + desktop));
  }
  for (const file of readdirSync('.').filter(f => /^README(?:\.[a-zA-Z-]+)?\.md$/.test(f))) {
    const md = read(file).replace(/((?:windows-|linux-|Windows |Linux |Android-|Android )v)\d+\.\d+\.\d+/g,
      (_, prefix) => prefix + (prefix.startsWith('Android') ? android : desktop));
    writeFileSync(file, md);
  }
  next.contentLastModified['/downloads'] = new Date().toISOString().slice(0,10);
  writeFileSync(configPath, JSON.stringify(next, null, 2) + '\n');
  return true;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const config = JSON.parse(read(configPath));
  const { next, errors } = synchronize(config);
  const changed = writeChanges(config, next);
  console.log('Desktop', next.windows.version, 'Android', next.android.version, changed ? 'updated' : 'unchanged');
  for (const message of errors) console.error(message);
  // Publish the other platform first, then surface a deferred release for retry.
  if (errors.length) process.exitCode = changed ? 2 : 1;
}
