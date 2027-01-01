import { writeFileWithRetry as writeFileSync } from '../shared/build-files.mjs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const repository = fileURLToPath(new URL('../', import.meta.url));
const frontend = join(repository, 'frontend');
const output = join(frontend, 'cache-assets');
const manifestPath = join(repository, 'scripts/cache-assets-manifest.json');
const retentionPath = join(repository, 'scripts/cache-assets-retention.json');
const check = process.argv.includes('--check');
execFileSync(process.platform === 'win32' ? 'python' : 'python3',
  [join(repository, 'scripts/update_csp.py'), ...(check ? ['--check'] : [])], { stdio: 'inherit' });
// Keep the checked-in source URLs available for old pages and development.
// Only generated, content-hashed copies receive immutable response headers.
// Only publish fingerprinted tour assets. No extra Pages header rules are needed.
const tourAssets = new Set(['tour.webp', 'tour.webm', 'tour.mp4', 'product-tour.js', 'product-tour.css']);
const layoutAssets = new Set(['rezero/covers.webp','rezero/companions.webp','rezero/tea.webp','rezero/subaru.webp','rezero/return.mp3','rezero/ehhhh.mp3','workspace-layout.css', 'workspace-layout.js', 'media-lab.js', 'lavender.css', 'santa-hat.svg', 'broom-flight.png', 'reindeer-run.png', 'ridge.svg', 'happy.png', 'grumpy.png', 'lantern.png', 'alternativeto.svg', 'archivo-latin-ext-standard-normal.woff2', 'archivo-latin-standard-normal.woff2', 'archivo-vietnamese-standard-normal.woff2']);
const sources = [
  ...tourAssets, ...layoutAssets,
  'typing-i18n.js', 'typing-badges.js', 'typing-config.js', 'typing-online.js',
  'typing-companions.js', 'typing.js', 'typing-duels.js', 'typing-profiles.js',
  'typing-history.js', 'typing-seasons.js', 'typing-focus.css', 'typing-seo.css',
  'download-safety.js', 'audio-tools.js', 'audio-tools.css', 'audio-tools-link.css',
  'cv.js', 'cv.css', 'local-media.js', 'image-convert.js', 'image-convert.css', 'workspace-choices.js', 'premium-workspaces.css', 'downloads.js', 'android-tutorial.js', 'downloads.css', 'site-community.css', ...['microsoft-store','f-droid','uptodown','telegram'].map(brand=>'brands/'+brand+'.svg'), ...['f-droid-icon.svg','uptodown-icon.svg','windows.svg','android.svg','linux.svg','github.svg','microsoft-store-icon.svg','winget.png','credits.json'].map(file=>'brands/'+file),
  'site-language.js', 'site-language.css', 'site-shell.css', 'desktop-promo.css', 'brands/youtube.png', 'brands/vimeo.svg',
  'support-copy.json', 'support-sponsor.css', 'support-sponsor.js',
  ...['tr','en','fr','de','ru','vi','zh','ja','es','id','hi','pt-BR','az'].map(lang=>'locales/'+lang+'.json'),
  'app.d4596317c4a7.js', 'style.487d49f0164d.css',
  'updates-core.99daf4ea6088.js', 'updates-archive.07c744021db2.js',
  'updates.4afebabda436.css', 'info.6c44eb6f52e7.css',
  'info-page.412ae0f21fba.js', 'compare.a0575b77ab4c.css',
  'vendor/qr-generator.js', 'fonts/GeistMono-latin.woff2', 'fonts.css', 'fonts/GeistMono-Variable.woff2',
  'fonts/CormorantGaramond-cyrillic-ext.woff2', 'fonts/CormorantGaramond-cyrillic.woff2',
  'fonts/CormorantGaramond-vietnamese.woff2', 'fonts/CormorantGaramond-latin-ext.woff2',
  'fonts/CormorantGaramond-latin.woff2', 'guides.css',
  'pc-app.css', 'pc-app.js', 'app-pages.js', 'desktop-preview/quick-options.png', 'desktop-preview/workspace.png',
  'desktop-preview/settings.png', 'desktop-preview/setup.png',
].filter(source => !source.startsWith('locales/') || existsSync(join(frontend, source)));
// A page only references a fraction of the asset list. Avoid three regex scans
// per unrelated asset, while still recognizing old fingerprinted filenames.
const assetNames = new Map(sources.map(source => [
  source, source.split('/').at(-1).replace(/(?:\.[a-f0-9]{12})?\.[^.]+$/, '') + '.'
]));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const walk = directory => readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
  const path = join(directory, entry.name);
  return entry.isDirectory() ? walk(path) : [path];
});
const changed = [];
function write(path, bytes) {
  const buffer = Buffer.from(bytes);
  if (existsSync(path) && readFileSync(path).equals(buffer)) return;
  changed.push(relative(repository, path).replaceAll('\\', '/'));
  if (!check) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, buffer);
  }
}
const previous = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
const manifest = {};
const building = new Set();
const escapeRegex = value => value.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&');
const replaceReference = (text, source, url) => {
  const escaped = escapeRegex(source);
  return text.replace(new RegExp('(?<![\\w/.-])/?' + escaped + '(?:\\?[^\\s\\x22\\x27<>)]*)?', 'g'), url);
};
const replaceHashedCacheAssetReference = (text, source, url) => {
  const filename = source.split('/').at(-1);
  const extension = extname(filename);
  const basename = filename.slice(0, -extension.length).replace(/\.[a-f0-9]{12}$/, '');
  const pattern = new RegExp(
    '(?<![\\w/.-])/?cache-assets/' + escapeRegex(basename)
      + '(?:\\.[a-f0-9]{12})?' + escapeRegex(extension)
      + '(?:\\?[^\\s\\x22\\x27<>)]*)?',
    'g'
  );
  return text.replace(pattern, url);
};
function fingerprint(source) {
  if (manifest[source]) return manifest[source].url;
  if (building.has(source)) throw new Error('Circular static asset dependency: ' + source);
  building.add(source);
  const directory = layoutAssets.has(source) ? join(repository, 'assets/workspaces') :
    tourAssets.has(source) ? join(repository, 'assets/tour') : frontend;
  let bytes = readFileSync(join(directory, source));
  if (['.json', '.svg'].includes(extname(source))) bytes = Buffer.from(bytes.toString('utf8').replaceAll('\r\n', '\n'));
  if (['.js', '.css'].includes(extname(source))) {
    let text = bytes.toString('utf8').replaceAll('\r\n', '\n');
    for (const dependency of sources) {
      if (dependency === source || !text.includes(dependency)) continue;
      const url = fingerprint(dependency);
      text = replaceReference(text, dependency, url);
    }
    bytes = Buffer.from(text);
  }
  const asset = publish(source, bytes);
  manifest[source] = asset;
  building.delete(source);
  return asset.url;
}
function publish(source, bytes) {
  const digest = hash(bytes);
  const filename = source.split('/').at(-1).replace(/(?:\.[a-f0-9]{12})?(\.[^.]+)$/, '.' + digest.slice(0, 12) + '$1');
  const url = '/cache-assets/' + filename;
  write(join(frontend, url.slice(1)), bytes);
  return { url, sha256: digest };
}
// A single public request per hosted build, never from a visitor's browser.
// Reuse a recent snapshot across rebuilds and keep the link on any failure.
let snapshot;
if (!check && (process.env.CF_PAGES === '1' || process.argv.includes('--refresh-stars'))) {
  const page = readFileSync(join(frontend, 'about.html'), 'utf8');
  const checked = Number(page.match(/id="tour-repository" data-stars="\d+" data-checked="(\d+)"/)?.[1] || 0);
  if (Date.now() - checked >= 86400000) {
    try {
      const response = await fetch('https://api.github.com/repos/boranseasonnew/zenithw', {
        signal: AbortSignal.timeout(3000),
        headers: { 'User-Agent': 'ZenithW-site-build' }
      });
      if (!response.ok) throw new Error('GitHub HTTP ' + response.status);
      const { stargazers_count: stars } = await response.json();
      if (Number.isSafeInteger(stars) && stars >= 0) {
        snapshot = 'id="tour-repository" data-stars="' + stars + '" data-checked="' + Date.now() + '"';
      }
    } catch (error) {
      console.warn('Skipping GitHub star refresh:', error.message);
    }
  }
}
sources.forEach(fingerprint);

// Keep route-specific dictionaries independent of the release archive.
function compactLanguage(name, pages, scriptsForPage) {
  const html = pages.map(page => readFileSync(join(frontend, page), 'utf8')).join('\n');
  const keys = new Set(['Language']);
  for (const [, encoded] of html.matchAll(/data-l10n="([^"]+)"/g)) {
    const fields = JSON.parse(encoded.replaceAll('&quot;', '"').replaceAll('&#x27;', "'")
      .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&'));
    for (const value of Object.values(fields)) keys.add(value.trim());
  }
  const scripts = [join(frontend, 'site-shell.js'), join(frontend, 'site-language.js'), ...scriptsForPage]
    .map(path => readFileSync(path, 'utf8')).join('\n').replace(/\\(['"])/g, '$1');
  let runtime = readFileSync(join(frontend, 'site-language.js'), 'utf8').replaceAll('\r\n', '\n');
  for (const source of sources.filter(name => name.startsWith('locales/'))) {
    const catalog = JSON.parse(readFileSync(join(frontend, source), 'utf8'));
    const entries = Object.entries(catalog).filter(([key, value]) =>
      key !== value && (keys.has(key) || scripts.includes(key)));
    const asset = publish(name + '-' + source.slice('locales/'.length), Buffer.from(JSON.stringify(Object.fromEntries(entries))));
    runtime = runtime.replaceAll('/' + source, asset.url);
  }
  // On / the saved or browser language can differ from the static Turkish HTML.
  // Leave the wordmark and logo visible while waiting for localized controls.
  if (name === 'home') runtime += `
if (document.documentElement.dataset.staticLanguage !== window.ZWLanguage.current) {
  const pending = document.createElement('style');
  pending.textContent = '[data-l10n]:not(.zenith-mark span){visibility:hidden}';
  document.head.append(pending);
  window.ZWLanguage.ready.finally(() => pending.remove());
}
`;
  return publish('site-language.js', Buffer.from(runtime)).url;
}
const homeRuntime = compactLanguage('home', ['index.html'], walk(join(repository, 'shared/web-app')));
const audioRuntime = compactLanguage('audio', ['audio-separator.html', 'media-tools.html'], [
  join(frontend, 'audio-tools.js'), join(repository, 'assets/workspaces/media-lab.js')
]);
const homeLogo = publish('zenithw.webp', readFileSync(join(repository, 'assets/workspaces/zenithw.webp'))).url;

for (const path of walk(frontend).filter(path => path.endsWith('.html'))) {
  let text = readFileSync(path, 'utf8');
  // Refresh the shared navigation and favicon on pages generated by every builder.
  text = text.replace(/href="\/favicon\.ico(?:\?v=[^"]*)?"/g, 'href="/favicon.ico?v=lilac"');
  // Last stylesheet on hand-written and generated pages alike.
  if (!text.includes('data-zenith-theme')) {
    text = text.replace('</head>', '<link data-zenith-theme rel="stylesheet" href="/lavender.css">\n</head>');
  }
  const route = relative(frontend, path).split(/[\\/]/).join('/');
  if (/^(?:[a-z]{2}(?:-BR)?\/)?(?:downloads|community|credit|privacy|terms|dmca|about(?:\/[^/]+)?)\.html$/.test(route)) {
    const badge = '<a class="zw-alternative" href="https://alternativeto.net/software/zenithw/about/?utm_source=badge&amp;utm_medium=referral" target="_blank" rel="noopener noreferrer"><img src="/alternativeto.svg" alt="ZenithW | AlternativeTo" width="156" height="30" loading="lazy"></a>';
    const end = route.endsWith('downloads.html') ? '</footer>' : '</main>';
    text = text.replace(/<a class="zw-alternative"[^>]*>.*?<\/a>/g, '').replace(end, end + badge);
  }
  if (snapshot && path.endsWith('about.html')) {
    text = text.replace(/id="tour-repository"(?: data-stars="\d+" data-checked="\d+")?/, snapshot);
  }
  for (const source of sources) {
    const url = manifest[source].url;
    if (!text.includes(assetNames.get(source))) continue;
    if (previous[source]) text = text.replaceAll(previous[source].url, url);
    text = replaceReference(text, source, url);
    // Repair any older fingerprint for this asset, not only the previous manifest URL.
    text = replaceHashedCacheAssetReference(text, source, url);
    // The hash already versions this URL; remove old ?v= cache-key variants.
    text = replaceReference(text, url.slice(1), url);
  }
  if (/^(?:[a-z]{2}(?:-BR)?\/)?index\.html$/.test(route)) {
    text = text.replace(manifest['site-language.js'].url, homeRuntime)
      // Lavender hides the legacy bitmap. Only fetch it if a layout displays it.
      .replace(/(<img class="home-logo-image" src=")[^"]+"(?: loading="lazy")?/, '$1' + homeLogo + '" loading="lazy"');
  }
  if (/(?:^|\/)(?:audio-separator|media-tools)\.html$/.test(route)) {
    text = text.replace(manifest['site-language.js'].url, audioRuntime);
  }
  write(path, text);
}
write(manifestPath, JSON.stringify(manifest, null, 2) + '\n');

// Repair stale fingerprints in historical assets and any checked-in page that
// still links to them.
const fingerprintCorrections = new Map();
for (const path of walk(output)) {
  const filename = path.split(/[\\/]/).at(-1);
  const match = /\.([a-f0-9]{12})\.[^.]+$/.exec(filename);
  if (!match) continue;
  const bytes = readFileSync(path);
  const actual = hash(bytes).slice(0, 12);
  if (actual === match[1]) continue;
  const correctedFilename = filename.replace('.' + match[1] + '.', '.' + actual + '.');
  const correctedPath = join(dirname(path), correctedFilename);
  if (existsSync(correctedPath) && !readFileSync(correctedPath).equals(bytes)) {
    throw new Error('Fingerprint repair would overwrite different content: ' + correctedPath);
  }
  write(correctedPath, bytes);
  const oldUrl = '/cache-assets/' + filename;
  fingerprintCorrections.set(oldUrl, '/cache-assets/' + correctedFilename);
  changed.push(relative(repository, path).replaceAll('\\', '/'));
  if (!check) rmSync(path);
}
if (fingerprintCorrections.size) {
  for (const path of walk(frontend).filter(path => path.endsWith('.html'))) {
    let text = readFileSync(path, 'utf8');
    for (const [oldUrl, correctedUrl] of fingerprintCorrections) text = text.replaceAll(oldUrl, correctedUrl);
    write(path, text);
  }
}

// Retain each locale's current and two previous catalog fingerprints. A
// checked-in history keeps the selection deterministic in local and CI builds.
const localeLanguages = ['tr', 'en', 'fr', 'de', 'ru', 'vi', 'zh', 'ja', 'es', 'id', 'hi', 'pt-BR', 'az']
  .filter(language => existsSync(join(frontend, 'locales', language + '.json')));
const previousRetention = existsSync(retentionPath) ? JSON.parse(readFileSync(retentionPath, 'utf8')) : {};
const localeRetention = {};
const retainedLocaleAssets = new Set();
for (const language of localeLanguages) {
  const source = 'locales/' + language + '.json';
  const candidates = [manifest[source].url, ...(previousRetention[language] || []), previous[source]?.url]
    .map(url => fingerprintCorrections.get(url) || url)
    .filter((url, index, all) => typeof url === 'string' && all.indexOf(url) === index);
  const valid = candidates.filter(url => new RegExp('^/cache-assets/' + language + '\\.[a-f0-9]{12}\\.json$').test(url));
  if (!valid.length || valid[0] !== manifest[source].url) throw new Error('Invalid locale asset retention history for ' + language);
  localeRetention[language] = valid.slice(0, 3);
  localeRetention[language].forEach(url => retainedLocaleAssets.add(url));
}
write(retentionPath, JSON.stringify(localeRetention, null, 2) + '\n');
const staleLocaleAssets = new Set();
for (const path of walk(output)) {
  const url = '/' + relative(frontend, path).replaceAll('\\', '/');
  if (!/^\/cache-assets\/(tr|en|fr|de|ru|vi|zh|ja|es|id|hi|pt-BR|az)\.[a-f0-9]{12}\.json$/.test(url) || retainedLocaleAssets.has(url)) continue;
  staleLocaleAssets.add(path);
  changed.push(relative(repository, path).replaceAll('\\', '/'));
  if (!check) rmSync(path);
}

const immutable = new Set(Object.values(manifest).map(entry => entry.url));
for (const url of retainedLocaleAssets) immutable.add(url);
for (const url of fingerprintCorrections.values()) immutable.add(url);
if (existsSync(output)) {
  for (const path of walk(output)) {
    if (staleLocaleAssets.has(path)) continue;
    const filename = path.split(/[\\/]/).at(-1);
    const match = /\.([a-f0-9]{12})\.[^.]+$/.exec(filename);
    if (!match || hash(readFileSync(path)).slice(0, 12) !== match[1]) {
      if (fingerprintCorrections.has('/cache-assets/' + filename)) continue;
      throw new Error('Unsafe file in the immutable output directory: ' + path);
    }
    immutable.add('/' + relative(frontend, path).replaceAll('\\', '/'));
  }
}
const assetExtensions = new Set(['.js', '.css', '.woff', '.woff2', '.ttf', '.otf', '.ico', '.png', '.jpg', '.jpeg', '.webp', '.avif', '.svg', '.txt', '.xml']);
const ordinary = walk(frontend)
  .map(path => '/' + relative(frontend, path).replaceAll('\\', '/'))
  .filter(url => !url.startsWith('/cache-assets/') && (assetExtensions.has(extname(url)) || (url.startsWith('/release-media/') && extname(url)==='.mp4') || (url.startsWith('/locales/') && extname(url)==='.json') || ['/brands/credits.json','/support-copy.json'].includes(url)))
  .sort();
const noStore = new Set(['/runtime-config.js']);
const revalidate = new Set(['/version.js']);
const cachePolicy = url => {
  if (immutable.has(url)) return 'public, max-age=31536000, immutable';
  if (noStore.has(url)) return 'no-store, max-age=0, must-revalidate';
  if (revalidate.has(url)) return 'public, max-age=0, must-revalidate';
  if (['/robots.txt', '/sitemap.xml', '/llms.txt', '/llms-full.txt'].includes(url)) return 'public, max-age=0, s-maxage=300, must-revalidate';
  if (url.startsWith('/fonts/')) return 'public, max-age=86400, s-maxage=604800, must-revalidate';
  return 'public, max-age=3600, must-revalidate';
};
const originalHeaders = readFileSync(join(frontend, '_headers'), 'utf8');
const security = originalHeaders.split(/\r?\n\r?\n/)[0];
const blocks = [security, '# Generated by scripts/build-cache-assets.mjs; do not add a global cache policy.'];
// Every file in cache-assets was verified above. One scoped rule keeps older
// fingerprints available without spending a Pages rule for each release.
for (const url of [...ordinary].sort()) {
  // These static assets share a bounded policy. Scoped splats keep the
  // configuration within Pages' 100-rule budget.
  if (/^\/typing-[^/]+\.js$/.test(url) || url.startsWith('/brands/') || url.startsWith('/locales/') || url.startsWith('/release-media/')) continue;
  blocks.push(url + '\n  Cache-Control: ' + cachePolicy(url)
    + (noStore.has(url) || revalidate.has(url) ? '\n  CDN-Cache-Control: no-store\n  Cloudflare-CDN-Cache-Control: no-store' : ''));
}
blocks.push('/locales/*\n  Cache-Control: public, max-age=3600, must-revalidate');
blocks.push('/release-media/*\n  Cache-Control: public, max-age=86400, must-revalidate');
blocks.push('/brands/*\n  Cache-Control: public, max-age=3600, must-revalidate');
blocks.push('/typing-*.js\n  Cache-Control: public, max-age=3600, must-revalidate');
blocks.push('/cache-assets/*\n  Cache-Control: public, max-age=31536000, immutable');
for (const url of ['/maintenance', '/maintenance.html', '/maintenance-config.json']) {
  blocks.push(url + '\n  Cache-Control: no-store, max-age=0, must-revalidate\n  CDN-Cache-Control: no-store\n  Cloudflare-CDN-Cache-Control: no-store\n  X-Robots-Tag: noindex, nofollow, noarchive');
}
// The Function sets HTML headers after the maintenance decision. Do not match
// /*.html here: Pages merges matching headers instead of replacing earlier ones.
const headers = blocks.join('\n\n') + '\n';
if (headers.split('\n').some(line => line.length > 2000)) throw new Error('A Pages _headers line exceeds 2000 characters.');
if (blocks.filter(block => block.startsWith('/')).length > 100) throw new Error('Pages _headers exceeds 100 rules. Review retained immutable assets.');
write(join(frontend, '_headers'), headers);
const exclude = [...new Set(['/cache-assets/*', '/fonts/*', '/vendor/*', '/release-media/*', '/locales/*', ...ordinary.filter(url => !url.startsWith('/locales/') && !['/audio-separator-worker.js','/audio-export-worker.js'].includes(url) && !url.startsWith('/fonts/') && !url.startsWith('/vendor/') && !url.startsWith('/release-media/'))])];
if (exclude.length + 1 > 100 || exclude.some(url => url.length > 100)) throw new Error('Pages Function route limits exceeded.');
write(join(frontend, '_routes.json'), JSON.stringify({ version: 1, include: ['/*'], exclude }, null, 2) + '\n');
// Only these static documents may share HTML between anonymous requests.
const publicHtml = [];
for (const file of walk(frontend).sort()) {
  const path = '/' + relative(frontend, file).replaceAll('\\', '/');
  if (!/^\/(?:(?:en|de|fr|ru|vi|zh|ja|es|az|hi|pt-BR|id)\/)?(?:index|downloads|about|about\/(?:privacy|terms|community|credit)|convert|remux|audio-separator|image-convert|cv|updates|guides|guides\/[a-z0-9-]+|support|vs-[a-z0-9-]+)\.html$/.test(path)) continue;
  const route = path.replace(/index\.html$/, '').replace(/\.html$/, '');
  publicHtml.push([route, hash(readFileSync(file, 'utf8').replaceAll('\r\n', '\n')).slice(0,24)]);
}
write(join(repository, 'shared/pages-cache-assets.mjs'),
  '// Generated by scripts/build-cache-assets.mjs.\nexport const STATIC_ASSET_PATHS = new Set('
  + JSON.stringify([...new Set([...ordinary, ...immutable])].sort(), null, 2) + ');\nexport const PUBLIC_HTML = new Map(' + JSON.stringify(publicHtml) + ');\n');
if (check && changed.length) {
  console.error('Cache outputs are stale; run npm run build:cache:\n' + changed.join('\n'));
  process.exitCode = 1;
} else console.log('Cache configuration ' + (check ? 'verified' : 'generated') + ': ' + immutable.size + ' immutable assets, ' + ordinary.length + ' ordinary assets.');
