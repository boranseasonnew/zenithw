/* Site-owned copy only. Media titles, filenames, URLs and visitor data are never translated. */
(() => {
  'use strict';
  const palettes = ['default', 'purple', 'amber', 'christmas', 'pumpkin', 'witcher', 'rem', 'subaru', 'echidna'];
  const root = document.documentElement;
  let accent = 'default';
  try {
    const saved = JSON.parse(localStorage.getItem('zw_s') || '{}');
    if (saved?.reduceMotion) root.classList?.add('zw-reduce-motion');
    if (saved?.appearanceVersion === 2 && palettes.includes(saved.accent)) accent = saved.accent;
  } catch {}
  function applyPalette(_mode, scheme) {
    const palette = palettes.includes(scheme) ? scheme : 'default';
    root.classList.remove('light');
    root.classList.toggle('zw-amber', palette === 'amber');
    root.dataset.palette = palette;
  }
  if (root.classList && root.dataset) applyPalette('dark', accent);
  window.ZWAppearance = {applyPalette, palettes};
  const names = {tr:'Türkçe',en:'English',fr:'Français',de:'Deutsch',ru:'Русский',vi:'Tiếng Việt',zh:'中文（简体）',ja:'日本語',es:'Español',id:'Bahasa Indonesia',az:'Azərbaycanca',hi:'हिन्दी','pt-BR':'Português (Brasil)'};
  const files = {tr:'/cache-assets/home-tr.ecf049d79954.json',en:'/cache-assets/home-en.edc2134f42af.json',fr:'/cache-assets/home-fr.28a014fb2e71.json',de:'/cache-assets/home-de.be756e027690.json',ru:'/cache-assets/home-ru.d7746625ad3d.json',vi:'/cache-assets/home-vi.b4c2bfd3f21a.json',zh:'/cache-assets/home-zh.93c8fe46adae.json',ja:'/cache-assets/home-ja.1f85c72c2ee0.json',es:'/cache-assets/home-es.ee56783a1c4c.json',id:'/cache-assets/home-id.c80e8777f2d5.json',az:'/cache-assets/home-az.2d198eba088c.json',hi:'/cache-assets/home-hi.2a55daad0670.json','pt-BR':'/cache-assets/home-pt-BR.49e9ce0957da.json'};
  const locales = {tr:'tr-TR',en:'en-US',fr:'fr-FR',de:'de-DE',ru:'ru-RU',vi:'vi-VN',zh:'zh-CN',ja:'ja-JP',es:'es-ES',id:'id-ID',az:'az-AZ',hi:'hi-IN','pt-BR':'pt-BR'};
  const normalize = value => {
    const primary = String(value || '').toLowerCase().split(/[-_]/)[0];
    return primary === 'pt' ? 'pt-BR' : primary;
  };
  /* generated localized routes */
  const localizedRoutes = new Set(["/", "/about", "/about/community", "/about/credit", "/audio-separator", "/convert", "/cv", "/downloads", "/guides", "/guides/convert-vs-remux", "/guides/instagram-reels-download", "/guides/tiktok-video-download", "/guides/youtube-web-and-apps", "/image-convert", "/remux", "/support", "/updates", "/updates/v10.0/", "/updates/v10.1/", "/updates/v10.2/", "/updates/v10.3/", "/updates/v10.4/", "/updates/v10.5/", "/updates/v10.6/", "/updates/v10.7/", "/updates/v10.8/", "/updates/v10.9/", "/updates/v11.0/", "/updates/v11.1/", "/updates/v11.2/", "/updates/v11.3/", "/updates/v11.4/", "/updates/v11.5/", "/updates/v11.6/", "/updates/v11.7/", "/updates/v12.0/", "/updates/v12.1/", "/updates/v12.2/", "/updates/v12.3/", "/updates/v12.4/", "/updates/v12.5/", "/updates/v12.6/", "/updates/v12.7/", "/updates/v12.8/", "/updates/v12.9/", "/updates/v13.0/", "/updates/v13.1/", "/updates/v13.2/", "/updates/v13.3/", "/updates/v13.4/", "/updates/v13.5/", "/updates/v13.6/", "/updates/v13.7/", "/updates/v13.8/", "/updates/v14.0/", "/updates/v14.1/", "/updates/v14.2/", "/updates/v14.3/", "/updates/v14.4/", "/updates/v15.0/", "/updates/v15.1/", "/updates/v15.2/", "/updates/v15.3/", "/updates/v15.4/", "/updates/v15.5/", "/updates/v15.6/", "/updates/v15.7/", "/updates/v15.8/", "/updates/v15.9/", "/updates/v16.0/", "/updates/v16.1/", "/updates/v17.0/", "/updates/v17.1/", "/updates/v17.2/", "/updates/v17.3/", "/updates/v17.4/", "/updates/v18.0/", "/updates/v18.1/", "/updates/v18.2/", "/updates/v18.3/", "/updates/v18.4/", "/updates/v4.0/", "/updates/v5.0/", "/updates/v5.1/", "/updates/v5.2/", "/updates/v5.3/", "/updates/v5.4/", "/updates/v5.5/", "/updates/v5.6/", "/updates/v6.0/", "/updates/v6.1/", "/updates/v7.0/", "/updates/v7.1/", "/updates/v7.2/", "/updates/v7.3/", "/updates/v8.0/", "/updates/v8.1/", "/updates/v9.0/", "/vs-cobalt-tools", "/vs-savefrom", "/vs-y2mate"]);
  const location = window.location;
  const basePath = value => (String(value).replace(/^\/(en|de|fr|ru|vi|zh|ja|es|az|hi|id|pt-BR)(?=\/|$)/,'').replace(/\.html$/,'') || '/');
  // Keep the return route on this history entry, never in shared Settings links.
  function settingsReturn() {
    if (!/^\/settings(?:\.html|\/)?$/.test(location?.pathname || '')) return null;
    const params = new URLSearchParams(location.search);
    let route = params.get('return') || window.history?.state?.settingsReturn;
    if (!route && document.referrer) {
      const from = new URL(document.referrer);
      if (from.origin === location.origin) route = from.pathname + from.hash;
    }
    if (!route || !localizedRoutes.has(basePath(route.split(/[?#]/)[0]))) route = null;
    if (params.has('return') || route) {
      params.delete('return');
      const query = params.toString();
      window.history?.replaceState({...window.history.state, settingsReturn:route}, '',
        '/settings' + (query ? '?' + query : '') + (location.hash || ''));
    }
    return route;
  }
  const requestedReturn = settingsReturn();
  const prefix = /^\/(en|de|fr|ru|vi|zh|ja|es|az|hi|id|pt-BR)(?:\/|$)/.exec(requestedReturn || location?.pathname || '')?.[1];
  function path(value, language = current) {
    if (!names[language] || !String(value).startsWith('/') || String(value).startsWith('//')) return value;
    const parts=/^([^?#]*)(.*)$/.exec(String(value));
    const pathname=parts[1], suffix=parts[2];
    let route=basePath(pathname), anchor='';
    if (['/app','/pc-app'].includes(route)) { anchor=route==='/app'?'#android':'#windows'; route='/downloads'; }
    if (route!=='/typing' && !localizedRoutes.has(route)) return value;
    return (language==='tr'?route:'/'+language+(route==='/'?'/':route))+(anchor || suffix);
  }
  function localizeLink(link) {
      const original=link.getAttribute('href');
      if (!original?.startsWith('/') || original.startsWith('//')) return;
      const destination=path(original).replace(/^\/settings\.html(?=[?#]|$)/, '/settings');
      if (destination!==original) link.setAttribute('href',destination);
  }
  function navigation() {
    if (location) document.querySelectorAll('a[href]').forEach(localizeLink);
  }
  let saved;
  try { saved = localStorage.getItem('zw_lang'); } catch {}
  let current = prefix || (names[saved] ? saved : ((navigator.languages || [navigator.language]).map(normalize).find(value => names[value]) || 'en'));
  let revision = 0;
  const catalogs = new Map(), requests = new Map(), listeners = new Set();
  function translate(value, language = current) {
    if (typeof value !== 'string') return value;
    const trimmed = value.trim(), result = catalogs.get(language)?.[trimmed];
    return result === undefined ? value : value.slice(0,value.length-value.trimStart().length) + result + value.slice(value.trimEnd().length);
  }
  function map(value, language, key) {
    if (typeof value === 'function') return (...args) => translate(value(...args), language);
    if (typeof value === 'string') return key === 'locale' ? locales[language] : translate(value, language);
    if (Array.isArray(value)) return value.map(item => map(item, language));
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key,item]) => [key,map(item,language,key)]));
    return value;
  }
  function copy(dictionary, language = current) {
    return dictionary[language] || map(dictionary.en, language);
  }
  function applyStatic() {
    document.querySelectorAll('[data-l10n]').forEach(element => {
      const fields = JSON.parse(element.getAttribute('data-l10n'));
      for (const [field, original] of Object.entries(fields)) {
        if (field==='html') {
          // Only checked-in, reviewed site copy can carry this marker.
          const translated=translate(original);
          if (element.innerHTML!==translated) element.innerHTML=translated;
        } else if (field.startsWith('text:')) {
          const node = element.childNodes[Number(field.slice(5))];
          if (node?.nodeType === 3) node.textContent = translate(original);
        } else element.setAttribute(field, translate(original));
      }
    });
    document.querySelectorAll('[data-site-language],#langSelect').forEach(select => {
      select.value = current;
      if (select.hasAttribute('data-site-language')) select.setAttribute('aria-label', translate('Language'));
    });
  }
  function notify() {
    document.documentElement.lang = current==='zh'?'zh-CN':current;
    applyStatic();
    listeners.forEach(listener => listener(current));
    window.dispatchEvent(new CustomEvent('zw-language-ready', {detail:current}));
    document.documentElement.lang = current==='zh'?'zh-CN':current;
    navigation();
  }
  async function load(language) {
    if (!requests.has(language)) requests.set(language, fetch(files[language]).then(response => {
      if (!response.ok) throw new Error('Language resource unavailable');
      return response.json();
    }).then(catalog => { catalogs.set(language,catalog); return catalog; }).catch(error => {requests.delete(language); throw error;}));
    return requests.get(language);
  }
  async function use(language) {
    if (!names[language]) return;
    const ticket = ++revision;
    document.querySelectorAll('[data-site-language],#langSelect').forEach(select => select.setAttribute('aria-busy','true'));
    try {
      await load(language);
      if (ticket !== revision) return;
      current = language;
      try { localStorage.setItem('zw_lang',current); } catch {}
      const returnRoute = requestedReturn;
      const sourceRoute = returnRoute || document.documentElement.getAttribute?.('data-localized-route');
      if (location && sourceRoute && localizedRoutes.has(basePath(sourceRoute.split(/[?#]/)[0]))) {
        const suffix=returnRoute ? '' : (location.search||'')+(location.hash||'');
        const destination=path(sourceRoute+suffix,language);
        if (destination!==location.pathname+(location.search||'')+(location.hash||'')) { location.assign(destination); return; }
      }
      notify();
    } catch (error) {
      // Leave the last readable language and preference intact so a retry can recover.
      document.querySelectorAll('[data-site-language],#langSelect').forEach(select => select.value = current);
      console.error(error);
    } finally {
      if (ticket === revision) document.querySelectorAll('[data-site-language],#langSelect').forEach(select => select.removeAttribute('aria-busy'));
    }
  }
  function selector() {
    const select = document.getElementById('langSelect');
    // Settings owns this control; other pages only use the shared preference.
    if (!select) return;
    select.replaceChildren(...Object.entries(names).map(([code,name]) => {const option=document.createElement('option');option.value=code;option.textContent=name;option.lang=code;return option;}));
    select.value=current;
    if (select.hasAttribute('data-site-language')) select.addEventListener('change', () => use(select.value));
  }
  const domReady = document.readyState === 'loading' ? new Promise(resolve => document.addEventListener('DOMContentLoaded',resolve,{once:true})) : Promise.resolve();
  const ready = Promise.all([domReady.then(selector),load(current)]).then(notify).catch(error => console.error(error));
  window.ZWLanguage = {names,locales,ready,translate,copy,use,path,navigation,get current(){return current;},onChange(listener){listeners.add(listener);return ()=>listeners.delete(listener);}};
  document.documentElement.lang=current==='zh'?'zh-CN':current;
  domReady.then(() => {
    if (typeof MutationObserver==='undefined' || !document.body) return;
    // Progress counters and text changes add no links. Only scan inserted elements.
    new MutationObserver(records => {
      if (!location) return;
      for (const record of records) for (const node of record.addedNodes) {
        if (node.nodeType !== 1 || !node.isConnected) continue;
        if (node.matches('a[href]')) localizeLink(node);
        else if (node.childElementCount) node.querySelectorAll('a[href]').forEach(localizeLink);
      }
    }).observe(document.body,{childList:true,subtree:true});
  });
})();

if (document.documentElement.dataset.staticLanguage !== window.ZWLanguage.current) {
  const pending = document.createElement('style');
  pending.textContent = '[data-l10n]:not(.zenith-mark span){visibility:hidden}';
  document.head.append(pending);
  window.ZWLanguage.ready.finally(() => pending.remove());
}
