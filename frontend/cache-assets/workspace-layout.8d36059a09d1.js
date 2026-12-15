(() => {
  // Keep the original file input, selectors and event listeners intact.
  function arrangeFiles(drop) {
    const group = drop.parentElement;
    const controls = document.createElement('div');
    controls.className = 'output-controls';
    const mode = group.querySelector('.local-media-panel');
    const format = group.querySelector('#convFormat, #remuxFormat');
    if (!format || !mode) return;
    group.prepend(drop);
    drop.after(controls);
    controls.append(mode);
    for (const item of group.querySelectorAll(':scope > :is(.format-control, label[for="remuxFormat"], #remuxFormat, .remux-format-note, #convPreflight, #convBtn, #remuxStart)')) {
      controls.append(item);
    }
    group.classList.add('file-workbench');
    const shortcuts = document.createElement('div');
    shortcuts.className = 'format-shortcuts';
    const choices = format.id === 'convFormat' ? ['mp3','mp4','wav','webm'] : ['mp4','mkv','webm','mov'];
    for (const key of choices) {
      const option = Array.from(format.options).find(o => o.value.toLowerCase() === key);
      if (!option) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = key.toUpperCase();
      button.value = option.value;
      button.addEventListener('click', () => {
        format.value = option.value;
        format.dispatchEvent(new Event('change', { bubbles: true }));
      });
      shortcuts.append(button);
    }
    function sync() {
      for (const button of shortcuts.children) {
        button.disabled = format.disabled || !Array.from(format.options).some(o => o.value === button.value && !o.disabled);
        button.setAttribute('aria-pressed', String(button.value === format.value));
      }
    }
    format.after(shortcuts);
    format.addEventListener('change', sync);
    new MutationObserver(sync).observe(format, {subtree:true, childList:true, attributes:true});
    sync();
  }

  function archive(list) {
    const copy = {
      tr:['Geçmişte ara','Eşleşme yok'], en:['Search history','No matches'],
      az:['Tarixçədə axtar','Nəticə yoxdur'], de:['Verlauf durchsuchen','Keine Treffer'],
      es:['Buscar en el historial','Sin resultados'], fr:['Rechercher dans l’historique','Aucun résultat'],
      hi:['इतिहास में खोजें','कोई नतीजा नहीं मिला'], ja:['履歴を検索','該当する項目はありません'],
      'pt-BR':['Pesquisar no histórico','Nenhum resultado'], ru:['Поиск по истории','Совпадений нет'],
      vi:['Tìm trong lịch sử','Không có kết quả'], zh:['搜索历史记录','没有匹配项']
    };
    const bar = document.createElement('div');
    bar.className = 'archive-actions';
    const search = document.createElement('input');
    search.type = 'search';
    const count = document.createElement('output');
    const clear = document.querySelector('.history-clear-btn');
    const home = document.createElement('a');
    home.href = '/';
    home.className = 'archive-home';
    list.before(bar);
    bar.append(search, count, clear);
    list.after(home);
    function filter() {
      const lang = document.documentElement.lang.replace('zh-CN','zh');
      const [label, empty] = copy[lang] || copy.en;
      search.placeholder = label;
      search.setAttribute('aria-label', label);
      const rows = Array.from(list.children).filter(row => row.querySelector('[data-hidx]'));
      bar.hidden = rows.length === 0;
      home.hidden = !bar.hidden;
      home.textContent = (window.ZWLanguage?.translate('New download') || 'ZenithW') + ' →';
      if (!rows.length) search.value = '';
      const term = search.value.trim().toLocaleLowerCase(lang);
      let visible = 0;
      for (const row of rows) {
        const text = Array.from(row.children).slice(0,2).map(el => el.textContent).join(' ');
        row.hidden = !text.toLocaleLowerCase(lang).includes(term);
        if (!row.hidden) visible++;
      }
      count.textContent = visible ? visible + ' / ' + rows.length : empty;
    }
    search.addEventListener('input', filter);
    new MutationObserver(filter).observe(list, {childList:true});
    window.addEventListener('zw-language-ready', filter);
    filter();
  }

  function contents(article) {
    const nav = document.createElement('nav');
    nav.className = 'notice-index';
    nav.setAttribute('aria-labelledby','pgH1');
    document.querySelector('.info-hero').append(nav);
    function update() {
      nav.replaceChildren();
      article.querySelectorAll('h2').forEach((heading, i) => {
        heading.id ||= 'notice-' + (i + 1);
        const link = document.createElement('a');
        link.href = '#' + heading.id;
        link.textContent = heading.textContent;
        nav.append(link);
      });
    }
    new MutationObserver(update).observe(article, {childList:true, subtree:true, characterData:true});
    update();
  }

  // The document listener in /cache-assets/local-media.8f06bcc335a0.js creates the processing selector first.
  window.addEventListener('DOMContentLoaded', () => {
    const drop = document.querySelector('#convDrop, #remuxDrop');
    const list = document.querySelector('#historyList');
    const article = document.querySelector('.dmca-page #pgBody');
    if (drop) arrangeFiles(drop);
    if (list) archive(list);
    if (article) contents(article);
  });
})();
