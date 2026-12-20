(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const t = key => ZWLanguage.translate('cv.' + key);
  const key = 'zw_cv_v1';
  const basic = ['profile','work','education','skills'];
  const types = [...basic,'projects','languages','certificates','links','research','awards','custom'];
  const section = type => ({type, items:[{}]});
  const blank = () => ({layout:0, sections:basic.map(section)});
  const priority = {5:['skills','projects'],6:['education','research'],7:['education','work','projects'],
    8:['profile','awards','work'],9:['projects','links']};
  const side = ['skills','languages','certificates','links'];
  const paper = $('paper');
  const dialog = $('choices');
  let data = blank(), pending, store = false, drag, generation = 0;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const draft = JSON.parse(raw);
      if (Number.isInteger(draft.layout) && draft.layout >= 0 && draft.layout < 15 &&
          draft.sections.every(s => types.includes(s.type) && Array.isArray(s.items) && s.items.every(i => i && typeof i === 'object'))) {
        if ('photo' in draft) {
          delete draft.photo;
          localStorage.setItem(key, JSON.stringify(draft));
        }
        pending = draft;
        history.scrollRestoration = 'manual';
      }
    }
  } catch {}
  function el(tag, text, cls) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function button(text, click, label) {
    const b = el('button',text);
    b.type = 'button';
    b.onclick = click;
    if (label) {
      b.title = label;
      b.setAttribute('aria-label',label);
    }
    return b;
  }
  function warn() { $('warning').textContent = t('error'); }
  function save() {
    try {
      const {photo, ...textDraft} = data;
      if (store) localStorage.setItem(key, JSON.stringify(textDraft));
      else localStorage.removeItem(key);
      $('warning').textContent = '';
    } catch { warn(); }
  }
  function changed() {
    preview();
    if (store) save();
  }
  function valid(value) {
    if (!/^https?:\/\/[^\s]+$/i.test(value)) return false;
    try {
      const url = new URL(value);
      return !url.username && !url.password;
    } catch { return false; }
  }
  const networks = {linkedin:'LinkedIn',github:'GitHub'};
  const extras = ['birth','licence','service','nationality','hobbies'];
  const fullName = person => [person.name,person.surname].filter(Boolean).join(' ').trim();
  function phoneNumber() {
    const number = data.phone?.trim();
    return number ? [data.dial?.trim(),number].filter(Boolean).join(' ') : '';
  }
  function field(parent, obj, prop, label, multi = false, implicit = false) {
    const wrap = el('label',implicit ? '' : label);
    const input = el(multi ? 'textarea' : 'input',null,'fnf-input');
    if (implicit) input.setAttribute('aria-label',label);
    input.autocomplete = 'off';
    if (prop === 'email') input.type = 'email';
    if (prop === 'phone' || prop === 'dial') input.type = 'tel';
    if (prop === 'birth') input.type = 'date';
    const link = ['url','linkedin','github','website'].includes(prop);
    if (link) {
      input.inputMode = 'url';
      input.placeholder = 'https://';
    }
    input.dataset.field = prop;
    input.value = obj[prop] || '';
    if (multi) input.rows = 3;
    const message = el('small');
    function check() {
      const value = input.value.trim();
      let error = '';
      if (link && value && !valid(value)) error = t('invalid');
      if (prop === 'email' && value && (input.validity.typeMismatch || !/@[^@]+\.[^@.]+$/.test(value))) error = t('badEmail');
      if (prop === 'dial' && value && !/^\+[1-9]\d{0,2}$/.test(value)) error = t('badPhone');
      if (prop === 'phone' && value) {
        const digits = phoneNumber().replace(/\D/g,'').length;
        if (!/^\+?[0-9(). -]+$/.test(value) || digits < 7 || digits > 15 ||
            (data.dial?.trim() && value.startsWith('+'))) error = t('badPhone');
      }
      message.textContent = error;
      input.setCustomValidity(message.textContent);
    }
    check();
    input.oninput = () => {
      obj[prop] = input.value;
      check();
      if (prop === 'dial') parent.querySelector('[data-field=phone]')?.dispatchEvent(new Event('change'));
      changed();
    };
    input.onchange = check;
    wrap.append(input,message);
    parent.append(wrap);
    return input;
  }

  async function portrait(file) {
    const ticket = ++generation;
    try {
      if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > 12000000) throw Error();
      const bitmap = await createImageBitmap(file);
      const canvas = el('canvas');
      const ratio = Math.min(1,480 / Math.max(bitmap.width,bitmap.height));
      canvas.width = Math.max(1,bitmap.width * ratio);
      canvas.height = Math.max(1,bitmap.height * ratio);
      canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
      bitmap.close();
      if (generation !== ticket) return;
      data.photo = canvas.toDataURL('image/png');
      identity();
      changed();
    } catch { warn(); }
  }
  function identity() {
    const box = $('identity');
    const expanded = [...box.querySelectorAll('details')].map(panel=>panel.open);
    const names = el('div',null,'name-row');
    box.replaceChildren(el('h2',t('personal')),names);
    field(names,data,'name',t('first'));
    field(names,data,'surname',t('surname'));
    field(box,data,'role',t('role'));
    field(box,data,'email',t('email'));
    const telephone = el('div',null,'phone-row');
    const codes = el('datalist');
    codes.id = 'calling-codes';
    for (const code of ['+90','+994','+1','+44','+49','+33','+7','+84','+86','+81','+34','+91','+55','+62']) {
      codes.append(new Option(code,code));
    }
    const dial = field(telephone,data,'dial',t('dial'));
    dial.setAttribute('list',codes.id);
    dial.placeholder = '+90';
    field(telephone,data,'phone',t('phone'));
    box.append(telephone,codes);
    field(box,data,'city',t('city'));
    // Leave old free-form contact details intact until their owner edits them.
    if (data.contact) field(box,data,'contact',t('contact'),true);
    const file = el('input');
    file.type = 'file';
    file.accept = 'image/png,image/jpeg,image/webp';
    file.hidden = true;
    file.onchange = () => file.files[0] && portrait(file.files[0]);
    box.append(file,button('+ '+t('photo'),()=>file.click()));
    if (data.photo) box.append(button(t('remove'),()=>{
      generation++;
      delete data.photo;
      identity();
      changed();
    },t('photo')+' · '+t('remove')));
    function panel(label,index) {
      const group = el('details');
      group.open = Boolean(expanded[index]);
      group.append(el('summary',label));
      box.append(group);
      return group;
    }
    const links = panel(t('links'),0);
    for (const [prop,label] of Object.entries(networks)) field(links,data,prop,label);
    field(links,data,'website',t('website'));
    const extra = panel(t('extra'),1);
    for (const prop of extras) field(extra,data,prop,t(prop),prop==='hobbies');
  }

  function lineIcon(path) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('aria-hidden','true');
    const line = document.createElementNS(ns,'path');
    line.setAttribute('d',path);
    svg.append(line);
    return svg;
  }
  // The editor keeps the user's order. Template priorities are a view only,
  // until the user explicitly orders the sections.
  function controls(row, list, index, label, owner) {
    const actions = el('div',null,'moves');
    function move(to) {
      if (to === index) return;
      const [item] = list.splice(index,1);
      if (to >= 0) list.splice(to,0,item);
      if (list === data.sections && to >= 0) data.ordered = true;
      render();
      const group = owner ? $('sections').children[data.sections.indexOf(owner)].querySelector('.entries') : $('sections');
      const target = group.children[Math.max(0, Math.min(to < 0 ? index : to,list.length-1))];
      (target?.querySelector('button:not(:disabled),input,textarea') || group.nextElementSibling)?.focus();
    }
    const grip = el('span',null,'grip');
    grip.append(lineIcon('M9 5v.1M15 5v.1M9 12v.1M15 12v.1M9 19v.1M15 19v.1'));
    grip.draggable = true;
    grip.ondragstart = event => {
      drag = {list,index,move};
      event.dataTransfer.setData('text/plain','cv');
    };
    grip.ondragend = () => { drag = null; };
    row.ondragover = event => { if (drag?.list === list) event.preventDefault(); };
    row.ondrop = event => {
      if (drag?.list !== list) return;
      event.preventDefault();
      drag.move(index);
      drag = null;
    };
    if (list.length > 1) {
      const pair = el('div',null,'move-pair');
      for (const [icon,action,pos] of [['M6 15l6-6 6 6','up',index-1],['M6 9l6 6 6-6','down',index+1]]) {
        const b = button('',()=>move(pos),t(action)+' · '+label);
        b.append(lineIcon(icon));
        b.disabled = pos < 0 || pos >= list.length;
        pair.append(b);
      }
      actions.append(grip,pair);
    }
    const remove = button('',()=>move(-1),t('remove')+' · '+label);
    remove.append(lineIcon('M4 6h16M9 6V3h6v3M6 6l1 13q0 2 2 2h6q2 0 2-2l1-13M10 10v7m4-7v7'));
    actions.append(remove);
    return actions;
  }
  function sections() {
    const box = $('sections');
    box.replaceChildren();
    data.sections.forEach((s,i) => {
      const group = el('section');
      const head = el('div',null,'row');
      head.append(el('h2',t(s.type)),controls(group,data.sections,i,t(s.type)));
      group.append(head);
      if (s.type === 'custom') field(group,s,'heading',t('sectionTitle'));
      const entries = el('div',null,'entries');
      group.append(entries);
      s.items.forEach((item,j) => {
        const row = el('div',null,'entry');
        const compact = ['profile','skills','languages','links'].includes(s.type);
        const label = t(s.type)+' '+(j+1);
        const single = s.items.length === 1;
        if (!single) row.append(controls(row,s.items,j,label,s));
        if (!compact) {
          field(row,item,'title',t('sectionTitle'));
          field(row,item,'date',t('date'));
        }
        if (s.type !== 'links') field(row,item,'text',compact ? label : t('detail'),true,single && compact);
        if (['projects','links','research'].includes(s.type)) field(row,item,'url','URL');
        entries.append(row);
      });
      group.append(button('+ '+t('add'),()=>{
        s.items.push({});
        render();
        box.children[i].querySelector('.entry:last-child .fnf-input').focus();
      }));
      box.append(group);
    });
    const select = el('select',null,'fnf-input');
    select.setAttribute('aria-label',t('addSection'));
    for (const type of types) {
      if (type === 'custom' || !data.sections.some(s=>s.type===type)) select.add(new Option(t(type),type));
    }
    $('append').replaceChildren(select,button('+ '+t('addSection'),()=>{
      data.sections.push(section(select.value));
      render();
      box.lastElementChild.querySelector('.fnf-input').focus();
    }));
  }

  const symbols = {
    email:'M3 5h18v14H3z M3 6l9 7 9-7',
    phone:'M4 3h5l2 5-3 2q2 4 6 6l2-3 5 2v5q-2 2-6 0A20 20 0 0 1 4 9Q2 5 4 3Z',
    city:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Z M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    link:'M10 14l4-4M8 11l-3 3a4 4 0 0 0 6 6l3-3M16 13l3-3a4 4 0 0 0-6-6l-3 3'
  };
  function preview() {
    const layout = data.layout;
    paper.className = 'layout'+layout;
    const header = el('div',null,'cv-head');
    if (/^data:image\/png;base64,[a-z0-9+/]+=*$/i.test(data.photo || '')) {
      header.append(Object.assign(el('img'),{src:data.photo,alt:''}));
    }
    if (fullName(data)) header.append(el('h2',fullName(data)));
    if (data.role?.trim()) header.append(el('div',data.role,'job-title'));
    const contact = el('div',null,'contact');
    for (const prop of ['email','phone','city','linkedin','github','website','contact']) {
      const value = prop === 'phone' ? phoneNumber() : data[prop]?.trim();
      if (!value) continue;
      const part = el('span',null,'contact-item');
      if (prop !== 'contact') part.append(lineIcon(symbols[prop] || symbols.link));
      part.append(el('span',value));
      contact.append(part);
    }
    if (contact.childElementCount) header.append(contact);
    const columns = el('div',null,'columns');
    const main = el('div'), aside = el('div',null,'secondary');
    columns.append(main);
    const order = priority[layout] || [];
    const rank = s => order.includes(s.type) ? order.indexOf(s.type) : order.length;
    const sorted = [...data.sections];
    if (!data.ordered) sorted.sort((a,b)=>rank(a)-rank(b));
    for (const s of sorted) {
      const block = el('div',null,'cv-block '+s.type);
      for (const item of s.items) {
        const entry = el('div',null,'cv-item');
        if (item.date?.trim()) entry.append(el('time',item.date));
        if (item.title?.trim()) entry.append(el('strong',item.title));
        if (item.text?.trim()) entry.append(el('div',item.text));
        const url = item.url?.trim();
        // Plain text keeps preview and printing free of external navigation.
        if (url) entry.append(el('div',url,valid(url) ? 'address' : ''));
        if (entry.childElementCount) block.append(entry);
      }
      if (!block.childElementCount) continue;
      block.prepend(el('h3',s.heading?.trim() || t(s.type)));
      ([2,12].includes(layout) && side.includes(s.type) ? aside : main).append(block);
    }
    const details = el('div',null,'cv-block');
    for (const prop of extras) {
      if (!data[prop]?.trim()) continue;
      const value = prop === 'birth' ? new Date(data.birth+'T00:00:00').toLocaleDateString(document.documentElement.lang) : data[prop];
      details.append(el('div',t(prop)+' · '+value,'cv-item'));
    }
    if (details.childElementCount) {
      details.prepend(el('h3',t('extra')));
      main.append(details);
    }
    if (aside.childElementCount && main.childElementCount) columns.append(aside);
    else if (aside.childElementCount) columns.replaceChildren(aside);
    paper.replaceChildren();
    if (header.childElementCount) paper.append(header);
    if (main.childElementCount || aside.childElementCount) paper.append(columns);
    $('pdf').disabled = !paper.childElementCount;
    if (!paper.childElementCount) {
      const sample = el('div',null,'sample');
      sample.append(el('h2',t('name')),el('div',t('contact')));
      for (const s of basic) sample.append(el('h3',t(s)),el('i'),el('i'));
      paper.append(sample);
    }
  }
  function render() {
    sections();
    changed();
    $('viewBar').replaceChildren(el('strong',t('preview')),el('span',t('t'+data.layout)+' · A4'));
  }
  // A small, static specimen. No personal data or full document per card.
  function specimen(layout) {
    const page = el('span',null,'mini layout'+layout);
    page.setAttribute('aria-hidden','true');
    page.append(el('b','Deniz Kaya'),el('small','2022 — 2026   ·   İstanbul'));
    const order = [...new Set([...(priority[layout] || []),...basic,'projects'])];
    for (const type of order.slice(0,4)) {
      const part = el('span');
      part.append(el('strong',t(type)),el('i'));
      page.append(part);
    }
    if ([2,12].includes(layout)) {
      const rail = el('span',null,'rail');
      rail.append(el('strong',t('skills')),el('i'),el('strong',t('languages')),el('i'));
      page.append(rail);
    }
    return page;
  }
  function choices() {
    let selected = data.layout;
    const mobile = matchMedia('(max-width:800px)').matches;
    function apply() {
      data.layout = selected;
      render();
      dialog.close();
    }
    const head = el('div',null,'row');
    const title = el('h2',t('template'));
    title.id = 'choiceTitle';
    head.append(title,button('×',()=>dialog.close(),t('close')));
    const grid = el('div',null,'choices');
    for (let i=0;i<15;i++) {
      const option = button(t('t'+i),()=>{
        selected = i;
        if (!mobile) return apply();
        [...grid.children].forEach((card,j)=>card.setAttribute('aria-pressed',String(i===j)));
      });
      option.prepend(specimen(i));
      option.setAttribute('aria-pressed',String(i===data.layout));
      grid.append(option);
    }
    dialog.replaceChildren(head,grid);
    if (mobile) {
      const footer = el('div',null,'choice-actions');
      footer.append(button(ZWLanguage.translate('Cancel'),()=>dialog.close()),button(t('template'),apply));
      dialog.append(footer);
    }
    dialog.showModal();
    grid.children[data.layout].focus();
  }
  function switchTab(show) {
    $('viewer').parentElement.classList.toggle('show-preview',show);
    [...$('tabs').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(Boolean(i)===show)));
    window.scrollTo(0,0);
  }
  function init() {
    $('resume')?.remove();
    if (pending) {
      const banner = el('div',null,'row');
      banner.id = 'resume';
      const masked = fullName(pending).split(/\s+/u).filter(Boolean).map(word=>{
        const chars = Array.from(word);
        return (chars.length > 1 ? chars[0] : '') + '*'.repeat(Math.max(2,Math.min(5,chars.length-1)));
      }).join(' ');
      banner.append(el('strong',t('resume')),el('span',masked ? t('name')+' · '+masked : t('t'+pending.layout)),
        button(t('yes'),()=>{
          generation++;
          data = pending;
          pending = null;
          store = true;
          init();
          $('identity').querySelector('input').focus();
        }),button(t('no'),()=>banner.remove()));
      $('tabs').before(banner);
      window.scrollTo(0,0);
    }
    document.querySelector('h1').textContent = t('title');
    $('templates').textContent = t('template');
    $('templates').onclick = choices;
    $('pdf').textContent = t('pdf');
    $('pdf').onclick = () => {
      const bad = $('editor').querySelector(':invalid');
      if (bad) {
        switchTab(false);
        const panel = bad.closest('details');
        if (panel) panel.open = true;
        bad.reportValidity();
        return;
      }
      window.print();
    };
    $('tabs').replaceChildren(button(t('edit'),()=>switchTab(false)),button(t('preview'),()=>switchTab(true)));
    $('tabs').firstChild.setAttribute('aria-pressed','true');
    $('tabs').lastChild.setAttribute('aria-pressed','false');
    const check = el('input');
    check.type = 'checkbox';
    check.checked = store;
    check.onchange = () => {
      if (check.checked && pending && !confirm(t('replace'))) { check.checked = false; return; }
      pending = null;
      $('resume')?.remove();
      store = check.checked;
      save();
    };
    const label = el('label',t('save'));
    label.prepend(check);
    $('storage').replaceChildren(label,button(t('clear'),()=>{
      if (!confirm(t('clear')+'?')) return;
      generation++;
      store = false;
      pending = null;
      save();
      data = blank();
      init();
    }));
    identity();
    render();
    document.querySelector('.print-help')?.remove();
    $('viewBar').after(el('small',t('print'),'print-help'));
  }
  ZWLanguage.ready.then(init);
  new ResizeObserver(([entry])=>{
    if (entry.contentRect.width) paper.style.zoom = entry.contentRect.width / (210*96/25.4);
  }).observe($('frame'));
})();
