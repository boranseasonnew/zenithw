import { createHash } from 'node:crypto';
import { aiDocs } from './build-ai-docs.mjs';
import macCopy from '../shared/macos-preview.json' with { type: 'json' };
import { isDeepStrictEqual } from 'node:util';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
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
    ...(compare(version,'5.1.3') >= 0 ? { macos: {
      version, requirements: 'macOS 12+ · Intel / Apple Silicon', intel: verified(prefix + 'macOS-x64.dmg').url,
      silicon: verified(prefix + 'macOS-arm64.dmg').url,
    } } : {}),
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
        next[key] = { ...next[key], ...values };
      }
    } catch (error) {
      errors.push(channel + ': ' + error.message);
    }
  }
  return { next, errors };
}

export const pages = ['', 'az/', 'de/', 'en/', 'es/', 'fr/', 'hi/', 'id/', 'ja/', 'pt-BR/', 'ru/', 'vi/', 'zh/']
  .map(dir => 'frontend/' + dir + 'downloads.html');

const size = asset => (asset.bytes / 1e6).toFixed(1) + ' MB';

// Patch complete release fields only. Never render templates or regenerate asset hashes.
export function macDownloads(mac, language = 'tr') {
  if (!mac) return '';
  const base = 'https://github.com/boranseasonnew/zenithw/releases/download/v'+mac.version+'/Zenith-'+mac.version+'-macOS-';
  assert.match(mac.version,semver);
  assert.equal(mac.intel,base+'x64.dmg');
  assert.equal(mac.silicon,base+'arm64.dmg');
  assert.ok(macCopy[language]);
  return `<section class="downloads-availability" id="macos" aria-labelledby="macos-title"><h2 id="macos-title">macOS 12+ · Preview</h2><p>${macCopy[language]}</p><p>Homebrew · <code>brew install ffmpeg aria2 deno</code></p><div class="primary-download"><a class="download-action" href="${mac.silicon}">Apple Silicon · ARM64 · DMG</a><a class="download-action" href="${mac.intel}">Intel · x64 · DMG</a></div><a class="download-action" href="https://github.com/boranseasonnew/zenithw/releases/tag/v${mac.version}">macOS · Gatekeeper · v${mac.version}</a></section>`;
}

export function updateDownloadPage(html, before, after) {
  function swap(oldText, newText, count = 1) {
    const parts = html.split(oldText);
    assert.equal(parts.length - 1, count, 'Unexpected download field: ' + oldText);
    html = parts.join(newText);
  }
  const marker = '<p class="copy-status" id="copy-status"';
  if (!isDeepStrictEqual(before.macos,after.macos)) {
    const language = html.match(/<html[^>]* lang="([^"]+)"/)[1].replace('zh-CN','zh');
    swap(macDownloads(before.macos, language)+marker,macDownloads(after.macos, language)+marker);
    // Keep the JSON-LD graph in sync with the static language builder.
    const raw = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
    const schema = JSON.parse(raw);
    const graph = schema['@graph'];
    const page = graph.find(item => Array.isArray(item.mainEntity));
    const linux = graph.find(item => item['@id']?.endsWith('#linux-app'));
    const url = linux.url.replace(/#linux$/, '#macos');
    const id = url + '-app';
    schema['@graph'] = graph.filter(item => item['@id'] !== id);
    page.mainEntity = page.mainEntity.filter(item => item['@id'] !== id);
    if (after.macos) {
      page.mainEntity.push({'@id':id});
      schema['@graph'].push({...linux, downloadUrl:url, releaseNotes:after.windows.release,
        '@id':id, name:'ZenithW macOS Preview', url, operatingSystem:after.macos.requirements,
        softwareVersion:after.macos.version});
    }
    swap(raw, JSON.stringify(schema).replaceAll('<','\\u003c'));
  }
  const href = url => 'href="' + url + '"';
  for (const os of ['windows', 'linux', 'android']) {
    const label = v => 'id="' + os + '-title">' + (os === 'linux' ? 'Linux' : os === 'windows' ? 'Windows' : 'Android') + '</h2><p>v' + v + ' ·';
    const schema = v => '#'+os+'","operatingSystem":"'+before[os].requirements+'","softwareVersion":"'+v+'"';
    swap(label(before[os].version), label(after[os].version));
    swap(schema(before[os].version), schema(after[os].version));
  }
  for (const os of ['windows', 'android']) {
    const a = before[os], b = after[os];
    const extraMac = os === 'windows' && after.macos && a.release === b.release ? 1 : 0;
    swap('"releaseNotes":"'+a.release+'"', '"releaseNotes":"'+b.release+'"', os === 'windows' ? 2 + extraMac : 1);
    swap(href(a.release), href(b.release), os === 'windows' ? 1 + extraMac : 2);
    swap(href(a.checksums), href(b.checksums), os === 'windows' ? 2 : 1);
  }
  for (const name of ['installer','installerArm64'])
    swap(href(before.windows[name].url), href(after.windows[name].url));
  for (const name of ['deb','rpm','arch'])
    swap(href(before.linux[name]), href(after.linux[name]));
  const command = linux => 'sudo pacman -U ./' + linux.arch.split('/').pop();
  swap(command(before.linux), command(after.linux));

  for (const apk of before.android.apks) {
    const next = after.android.apks.find(item => item.abi === apk.abi);
    const primary = apk.abi === 'arm64-v8a';
    if (primary) {
      const summary = item => 'APK · arm64-v8a · ' + size(item) + '</p>';
      swap(summary(apk), summary(next));
    }
    // Match each size inside its own link, even when multiple APKs round to the same MB.
    const start = html.lastIndexOf(href(apk.url));
    const end = html.indexOf('</a>', start);
    assert.ok(start >= 0 && end > start);
    const link = html.slice(start,end);
    const field = '<small>' + size(apk) + '<';
    assert.equal(link.split(field).length, 2);
    swap(link, link.replace(field, '<small>' + size(next) + '<'));
    swap(href(apk.url), href(next.url), primary ? 2 : 1);
  }
  return html;
}

export function plannedChanges(config, next, load = read) {
  const files = new Map();
  if (isDeepStrictEqual(config, next)) return files;
  for (const path of pages) {
    const html = load(path);
    const updated = updateDownloadPage(html, config, next);
    if (updated !== html) files.set(path, updated);
  }
  const oldVersion = config.windows.version;
  const version = next.windows.version;
  function patch(path, fields) {
    let source = load(path);
    for (const [pattern, count] of fields) {
      const before = pattern(oldVersion);
      assert.equal(source.split(before).length - 1, count, path + ' ' + before);
      source = source.replaceAll(before, pattern(version));
    }
    files.set(path, source);
  }
  if (oldVersion !== version) {
    patch('frontend/version.js', [[v => "desktop: { ver: 'v"+v+"'",1], [v => 'Zenith-'+v+'-Windows-x64-Setup.exe',1]]);
    patch('frontend/pc-app.html', [[v => 'Zenith Desktop '+v,2], [v => 'Windows · '+v,2]]);
    for (const path of [...pages.map(p => p.replace('downloads.html','index.html')), 'frontend/settings.html']) {
      patch(path, [[v => '-desktop'+v+'"',1]]);
    }
  }
  const docs = aiDocs(next).details;
  if (docs !== load('frontend/llms-full.txt').replaceAll('\r\n','\n')) files.set('frontend/llms-full.txt', docs);
  const cachePath = 'shared/pages-cache-assets.mjs';
  let cache = load(cachePath);
  for (const [path, html] of files) {
    if (!/\/(downloads|index)\.html$/.test(path)) continue;
    const route = path.slice('frontend'.length).replace(/index\.html$/, '').replace(/\.html$/, '');
    const prefix = '["'+route+'","';
    assert.equal(cache.split(prefix).length, 2, route);
    const start = cache.indexOf(prefix) + prefix.length;
    const digest = createHash('sha256').update(html.replaceAll('\r\n','\n')).digest('hex').slice(0,24);
    cache = cache.slice(0,start) + digest + cache.slice(start+24);
  }
  if (cache !== load(cachePath)) files.set(cachePath, cache);
  files.set(configPath, JSON.stringify(next, null, 2) + '\n');
  return files;
}

export function writeChanges(config, next) {
  const changes = plannedChanges(config, next);
  for (const [path, content] of changes) writeFileSync(path, content);
  return changes.size > 0;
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
