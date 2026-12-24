(function(){
  const host=document.getElementById('siteBottomNav');
  const active=host?.dataset.active||'home';
  const labels={
    tr:{home:'ana sayfa',history:'geçmiş',updates:'güncellemeler',convert:'dönüştür',more:'diğer',remux:'remux',settings:'ayarlar',about:'hakkında',support:'destek',privacy:'gizlilik',terms:'koşullar',credits:'emeği geçenler',status:'durum'},
    en:{home:'home',history:'history',updates:'updates',convert:'convert',more:'more',remux:'remux',settings:'settings',about:'about',support:'support us',privacy:'privacy',terms:'terms',credits:'credits',status:'status'},
    fr:{home:'accueil',history:'historique',updates:'nouveautés',convert:'convertir',more:'plus',remux:'remux',settings:'paramètres',about:'à propos',support:'soutenir',privacy:'confidentialité',terms:'conditions',credits:'crédits',status:'statut'},
    de:{home:'start',history:'verlauf',updates:'updates',convert:'konvertieren',more:'mehr',remux:'remux',settings:'einstellungen',about:'über uns',support:'unterstützen',privacy:'datenschutz',terms:'bedingungen',credits:'danksagungen',status:'status'}
  };

  labels.ru = {"home": "главная", "history": "история", "updates": "обновления", "convert": "конвертация", "more": "ещё", "remux": "remux", "settings": "настройки", "about": "о проекте", "support": "поддержать", "privacy": "конфиденциальность", "terms": "условия", "credits": "участники", "status": "статус"};
  labels.vi = {"home": "trang chủ", "history": "lịch sử", "updates": "cập nhật", "convert": "chuyển đổi", "more": "thêm", "remux": "remux", "settings": "cài đặt", "about": "giới thiệu", "support": "ủng hộ", "privacy": "riêng tư", "terms": "điều khoản", "credits": "đóng góp", "status": "trạng thái"};
  labels.zh = {"home": "首页", "history": "历史", "updates": "更新", "convert": "转换", "more": "更多", "remux": "重新封装", "settings": "设置", "about": "关于", "support": "支持", "privacy": "隐私", "terms": "条款", "credits": "贡献者", "status": "状态"};
  labels.ja = {"home": "ホーム", "history": "履歴", "updates": "更新", "convert": "変換", "more": "その他", "remux": "リマックス", "settings": "設定", "about": "概要", "support": "支援", "privacy": "プライバシー", "terms": "利用規約", "credits": "貢献者", "status": "状況"};
  Object.assign(labels.tr,{"tools": "araçlar", "vocal": "vokal ayırıcı", "typing": "Zenith Type", "imageConvert": "görsel dönüştür"});
  Object.assign(labels.en,{"tools": "tools", "vocal": "vocal separator", "typing": "Zenith Type", "imageConvert": "image converter"});
  Object.assign(labels.fr,{"tools": "outils", "vocal": "séparateur vocal", "typing": "Zenith Type", "imageConvert": "convertisseur d’images"});
  Object.assign(labels.de,{"tools": "werkzeuge", "vocal": "gesang trennen", "typing": "Zenith Type", "imageConvert": "Bildkonverter"});
  Object.assign(labels.ru,{"tools": "инструменты", "vocal": "отделение вокала", "typing": "Zenith Type", "imageConvert": "конвертер изображений"});
  Object.assign(labels.vi,{"tools": "công cụ", "vocal": "tách giọng hát", "typing": "Zenith Type", "imageConvert": "chuyển đổi hình ảnh"});
  Object.assign(labels.zh,{"tools": "工具", "vocal": "人声分离", "typing": "Zenith Type", "imageConvert": "图片转换"});
  Object.assign(labels.ja,{"tools": "ツール", "vocal": "ボーカル分離", "typing": "Zenith Type", "imageConvert": "画像変換"});
  // Short labels keep the compact navigation readable on phones.
  const compactLabels = {
    es: {updates:'Novedades', tools:'Herramientas'},
    id: {updates:'Pembaruan', tools:'Alat', settings:'Pengaturan', support:'Dukung'},
    'pt-BR': {updates:'Novidades', settings:'Ajustes', support:'Apoiar'},
    az: {updates:'Yeniliklər', settings:'Ayarlar', support:'Dəstək'}
  };
  function currentLang(){
    if(window.ZWLanguage)return ZWLanguage.current;
    try{const saved=localStorage.getItem('zw_lang');if(labels[saved])return saved;}catch(e){}
    const browser=(navigator.language||'tr').slice(0,2).toLowerCase();
    return labels[browser]?browser:'tr';
  }
  const icon={
    guides:'<path d="M4 4h7a3 3 0 0 1 3 3v13H7a3 3 0 0 0-3-3zM14 7a3 3 0 0 1 3-3h3v13h-3a3 3 0 0 0-3 3"/>',
    downloads:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
    vocal:'<path d="M3 9v6m4-10v14m5-17v20m5-17v14m4-10v6"/>',
    typing:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 10h2m3 0h2m3 0h2M7 14h10"/>',
    cv:'<path d="M5 3h10l4 4v14H5zM9 8h3m-3 4h6m-6 4h6"/>',
    imageConvert:'<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="2"/><path d="m4 18 6-5 3 2 4-5 4 5"/>',

    tools:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    home:'<path d="M12 3v13M5 16l7 5 7-5" stroke-linecap="round" stroke-linejoin="round"/>',
    history:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    updates:'<path d="M4 20L15.5 8.5M13.5 6.5l4 4" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 3.5v4M4.5 5.5h4M18.5 14.5v5M16 17h5M19 3v2M18 4h2" stroke-linecap="round"/>',
    convert:'<path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/>',
    more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    remux:'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 014-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 01-4 4H3"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    about:'<circle cx="12" cy="12" r="10"/><path d="M12 11v5M12 8h.01"/>',
    support:'<path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 00-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 00-.1-7.8z"/>',
    privacy:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3M12 14v3"/>',
    terms:'<path d="M6 3h9l3 3v15H6z"/><path d="M15 3v4h4M9 12h6M9 16h6"/>',
    credits:'<path d="M12 3l2.65 5.37L20.6 9.24l-4.3 4.19 1.02 5.92L12 16.56l-5.32 2.79 1.02-5.92-4.3-4.19 5.95-.87z"/>',
    status:'<path d="M4 19V9M10 19V5M16 19v-7M22 19V3"/>'
  };
  const svg=name=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">${icon[name]}</svg>`;
  const brandLogo = `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="44" height="44" viewBox="0 0 224 224" stroke-linecap="round" stroke-linejoin="round">
    <defs>
    <linearGradient id="zw-lilac" x1=".08" y1="0" x2=".88" y2="1">
    <stop stop-color="#e6e1ff"/>
    <stop offset=".6" stop-color="#d0c4fa"/>
    <stop offset="1" stop-color="#b7aaf0"/>
    </linearGradient>
      
      <linearGradient id="zw-noel-red" x2=".28" y2="1"><stop stop-color="#ff6570"/><stop offset=".23" stop-color="#ee1429"/><stop offset=".62" stop-color="#c6001f"/><stop offset="1" stop-color="#6b0724"/></linearGradient>
      <linearGradient id="zw-noel-velvet" x1=".8" y1="0" x2=".5" y2="1"><stop stop-color="#ff4654"/><stop offset=".49" stop-color="#e90920"/><stop offset="1" stop-color="#90001a"/></linearGradient>
      <linearGradient id="zw-noel-fur" x2=".04" y2="1"><stop stop-color="white"/><stop offset=".52" stop-color="#faf8ff"/><stop offset=".83" stop-color="#d8d6ed"/><stop offset="1" stop-color="#aaaacb"/></linearGradient>
      <radialGradient id="zw-noel-puff" cx=".35" cy=".24" r=".8"><stop stop-color="white"/><stop offset=".6" stop-color="#f6f4ff"/><stop offset="1" stop-color="#b3b4d6"/></radialGradient>
      <filter id="zw-noel-shade" x="-35%" y="-45%" width="180%" height="210%"><feGaussianBlur in="SourceAlpha" stdDeviation="3"/><feOffset dx="1" dy="4" result="off"/><feFlood flood-color="#180e31" flood-opacity=".43"/><feComposite in2="off" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <g id="zw-noel-hat" filter="url(#zw-noel-shade)">
      <path fill="url(#zw-noel-red)" d="M7 1Q9-26 35-39C55-58 72-61 87-50S115-34 121 8L107 14Q96-6 87-7L87 1Z"/>
      <path fill="url(#zw-noel-velvet)" d="M31-36C70-79 99-29 113 5C87-31 63-41 31-36"/>
      <path fill="#860019" d="M23-29Q62-57 96-12Q57-41 23-29"/>
      <path fill="url(#zw-noel-red)" d="M5-3C5-37 60-47 99-5L95 6Z"/>
      <path fill="#ff9194" opacity=".55" d="M12-19Q33-44 66-26Q34-38 12-19M44-46Q65-65 86-47Q65-60 44-46"/>
      <path fill="url(#zw-noel-fur)" d="M-5 2Q-8-7-2-11Q0-17 9-16Q14-20 21-18Q26-21 34-20Q39-22 46-20Q52-22 59-20Q65-21 71-18Q79-19 84-16Q94-17 97-12Q106-10 105-2Q109 4 104 9Q102 15 94 13Q85 13 80 10Q50 5 17 10Q12 13 6 12Q-5 16-5 2"/>
      <path fill="white" opacity=".72" d="M0-5Q3-16 13-13Q21-19 30-15Q36-20 49-16Q23-15 0-5"/>
      <circle cx="119" cy="12" r="17" fill="url(#zw-noel-puff)"/>
      </g>
    </defs>
    <rect rx="48" width="224" height="224" fill="url(#zw-lilac)"/>
    <g transform="translate(30 34)">
    <path d="M31 59C44 55 71 47 85 46C93 45 97 52 92 59C77 78 46 107 27 127C49 118 76 109 93 107C102 106 104 116 96 118C73 122 40 133 17 145C7 150 0 143 6 135C24 111 57 79 74 60C60 63 44 68 34 71C25 74 22 62 31 59Z" fill="#322959"/>
    <path d="M147 9C150 1 164 6 160 16C147 44 135 72 129 96C127 104 116 102 118 94C123 69 135 35 147 9Z" fill="#322959"/>
    <g transform="translate(123 134) rotate(-8) scale(1.17)">
    <path class="zw-tuft" d="M-2 -15Q-3 -20 -7 -21M-1 -15Q0 -20 5 -22" stroke="#322959" stroke-width="5" fill="none"/>
    <path d="M-18 2C-18 -9 -11 -16 0 -16C11 -16 18 -9 18 2C18 12 10 17 0 17C-10 17 -18 12 -18 2Z" fill="#ffe17c"/>
    <path d="M-18 2C-18 -9 -11 -16 0 -16C11 -16 18 -9 18 2C18 12 10 17 0 17C-10 17 -18 12 -18 2Z" stroke="#322959" stroke-width="3.4" fill="none"/>
    <g class="zw-eyes">
    <circle cx="-7" cy="0" r="3.2" fill="#322959"/>
    <circle cx="7" cy="0" r="3.2" fill="#322959"/>
    </g>
    <path d="M-4 4Q0 1 4 4Q1 8 0 8Q-1 8 -4 4Z" fill="#322959"/>
    <path d="M-12 5L-10 5M10 5L12 5" stroke="#e77941" stroke-width="2.25" fill="none"/>
      <use class="zw-cap zw-santa" href="#zw-noel-hat" transform="translate(-18 -14) rotate(10) scale(.34)"/>
      <g class="zw-cap zw-witch" fill="#442364" stroke="#322959" stroke-width="2.4">
        <path d="M-14-13Q-3-38 20-30Q9-27 14-12Z"/>
        <path d="M-9-18L12-19" stroke="#f99849" stroke-width="5"/>
        <path d="M-20-10Q1-16 21-12" stroke-width="7"/>
      </g>
      <g class="zw-cap zw-squash" stroke="#322959" stroke-width="2.6">
        <path d="M1-24Q1-32 7-32" fill="none" stroke="#396746" stroke-width="6"/>
        <path fill="#ff8a31" d="M-19-9Q-24-23-12-23Q-7-30 0-26Q9-30 15-22Q23-19 18-9Q0-16-19-9Z"/>
        <path d="M-4-24Q-9-21-7-14M5-24Q10-20 8-14" fill="none" stroke="#ae4826"/>
      </g>
    </g>
    </g>
    <use class="zw-cap zw-santa" href="#zw-noel-hat" transform="translate(125 -14) rotate(21)"/>
    </svg>`;
  if(host){
    if(host.dataset.mode==='info'){
      const infoItems=[['about','/about'],['support','/about/community'],['privacy','/about/privacy'],['terms','/about/terms'],['credits','/about/credit'],['status','/status']];
      host.innerHTML=`<nav class="bottom-bar info-bottom-bar" aria-label="ZenithW bilgi sayfaları">${infoItems.map(([name,href])=>`<a class="bar-btn ${active===name?'active':''}" href="${href}" aria-current="${active===name?'page':'false'}">${svg(name)}<span data-info-label="${name}"></span></a>`).join('')}</nav>`;
    }else{host.innerHTML=`
      <style>
        html[data-palette=christmas] .zw-brand svg{overflow:visible}
        html[data-palette=christmas] body .zenith-mark::after{content:none;background:none}
        /* The compact shell uses the existing More menu at every width. */
        #siteBottomNav .zw-compact-nav #moreBtn{display:flex;order:6}
        #siteBottomNav .zw-compact-nav .bar-btn:has(#bbSettings){order:5}
        #siteBottomNav .zw-compact-nav .bar-btn:has(#bbNavUpdates){display:flex;order:4;flex:1.45 1 0!important}
        @media(max-width:900px){
          #siteBottomNav .zw-compact-nav .bar-btn{padding-inline:1px!important;font-size:9px;letter-spacing:0}
          #siteBottomNav .zw-compact-nav .bar-btn span{letter-spacing:0;white-space:normal;overflow-wrap:anywhere;line-height:1.13}
          #siteBottomNav .zw-compact-nav .bar-btn:has(#bbNavUpdates){flex:1.5 1 0!important}
        }
        #siteBottomNav #morePopup:not(.open){display:none}
        #siteBottomNav #morePopup.open{display:flex;flex-direction:column;gap:2px;opacity:1;pointer-events:auto;transform:none!important}
        #siteBottomNav #morePopup .more-item{display:flex;flex-direction:row;justify-content:flex-start;width:100%;height:auto;min-height:44px;text-align:start;font-size:14px}
        #siteBottomNav #morePopup .more-item.active{color:var(--accent);background:rgba(var(--accent-rgb),.12)}
        #siteBottomNav .zw-compact-nav #moreBtn.active{color:var(--accent);background:rgba(var(--accent-rgb),.12)}
        body.home-page .zw-project-footer a:not([href*="/about/privacy"]){display:none}
        @media(min-width:901px){
          #siteBottomNav .bottom-bar.zw-compact-nav,#siteBottomNav .bottom-bar.zw-compact-nav.compact{width:min(820px,calc(100% - 54px))!important}
          #siteBottomNav .zw-compact-nav .bar-btn{flex:1 1 0!important;white-space:nowrap}
          #siteBottomNav #morePopup{inset:93px max(27px,calc(50% - 410px)) auto auto!important;margin:0;min-width:0;width:min(270px,calc(100% - 54px));max-height:calc(100dvh - 110px)}
          #siteBottomNav:has(.zw-compact-nav.compact) #morePopup{top:86px!important}
          #siteBottomNav:has(.zw-compact-nav) .tools-popover{inset:93px auto auto max(27px,calc(50% - 310px))!important}
        }
                .home-intro .zw-noel-mobile{display:none}
        @media(max-width:900px) and (min-height:540px){
          html[data-palette=christmas] .home-intro .zw-noel-mobile{
            display:grid;width:44px;margin:10px auto 8px
          }
        }
      </style>
      <nav class="bottom-bar zw-compact-nav" aria-label="ZenithW">
        <a class="zw-brand" href="/" aria-label="ZenithW">
          ${brandLogo}
        </a>
        <a class="bar-btn ${active==='home'?'active':''}" href="/" aria-current="${active==='home'?'page':'false'}">${svg('home')}<span id="bbSave"></span></a>
        <button class="bar-btn ${['remux','convert','audio-separator','image-convert','cv','typing'].includes(active)?'active':''}" type="button" id="toolsNavButton" popovertarget="siteToolsMenu" aria-controls="siteToolsMenu">${svg('tools')}<span id="bbTools"></span></button>
        <a class="bar-btn" href="/downloads">${svg('downloads')}<span id="bbDownloads"></span></a>
        <a class="bar-btn ${active==='updates'?'active':''}" href="/updates" aria-current="${active==='updates'?'page':'false'}">${svg('updates')}<span id="bbNavUpdates"></span></a>
        <a class="bar-btn ${active==='settings'?'active':''}" href="/settings.html" aria-current="${active==='settings'?'page':'false'}">${svg('settings')}<span id="bbSettings"></span></a>
        <button class="bar-btn ${['support','history','about'].includes(active)?'active':''}" type="button" id="moreBtn" aria-controls="morePopup" aria-expanded="false">${svg('more')}<span id="bbMore"></span></button>
      </nav>
      <div class="more-popup" id="morePopup">
        <a class="more-item" href="/guides">${svg('guides')}<span id="moreGuides"></span></a>
        <a class="more-item ${active==='history'?'active':''}" href="/history.html" aria-current="${active==='history'?'page':'false'}">${svg('history')}<span id="moreItemHistory"></span></a>
        <a class="more-item ${active==='support'?'active':''}" href="/support.html" aria-current="${active==='support'?'page':'false'}">${svg('support')}<span id="moreSupport"></span></a>
        <a class="more-item ${active==='about'?'active':''}" href="/about" aria-current="${active==='about'?'page':'false'}">${svg('about')}<span id="moreItemAbout"></span></a>
        <a class="more-item" href="/about/privacy">${svg('privacy')}<span id="morePrivacy"></span></a>
      </div>`;}
  }
  // Keep the seasonal artwork with the shared shell, including pages using cached theme CSS.
  if (active === 'home' && host && host.dataset.mode !== 'info') {
    const intro = document.querySelector('.home-page .home-intro');
    if (intro) {
      // The mobile navigation hides the brand. Give the hero its own SVG paint IDs.
      const mobileLogo = brandLogo.replaceAll('id="zw-', 'id="mobile-zw-').replaceAll('#zw-', '#mobile-zw-');
      intro.insertAdjacentHTML('afterbegin', `<span aria-hidden="true" class="zw-brand zw-noel-mobile">${mobileLogo}</span>`);
    }
  }
  if(host && host.dataset.mode!=='info'){
    const panel=document.createElement('div');panel.id='siteToolsMenu';panel.className='tools-popover';panel.setAttribute('popover','auto');
    panel.innerHTML='<nav class="tools-list">'+[['vocal','/audio-separator'],['typing','/typing'],['remux','/remux'],['convert','/convert'],['imageConvert','/image-convert'],['cv','/cv']].map(([key,path])=>'<a data-tool-label="'+key+'" data-tool-path="'+path+'" href="'+path+'"><span></span></a>').join('')+'</nav>';
    host.appendChild(panel);
    panel.querySelectorAll('[data-tool-label]').forEach(link=>{
      link.insertAdjacentHTML('afterbegin',svg(link.dataset.toolLabel));
    });
    const button=document.getElementById('toolsNavButton');

    if(!('showPopover' in panel)){
      panel.removeAttribute('popover');button.removeAttribute('popovertarget');
      panel.hidden=true;button.addEventListener('click',()=>{panel.hidden=!panel.hidden;button.setAttribute('aria-expanded',String(!panel.hidden));});
      document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden){panel.hidden=true;button.setAttribute('aria-expanded','false');button.focus();}});
      document.addEventListener('click',event=>{if(!panel.contains(event.target)&&!button.contains(event.target)){panel.hidden=true;button.setAttribute('aria-expanded','false');}});
    }
  }
  if(window.ZWLanguage)ZWLanguage.onChange(applyShellLanguage);
  function applyShellLanguage(){
    const lang=currentLang(),copy=window.ZWLanguage?ZWLanguage.copy(labels,lang):(labels[lang]||labels.en);
    const map={bbTools:'tools',bbSave:'home',bbRemux:'remux',bbSettings:'settings',bbSupport:'support',bbNavUpdates:'updates',bbHistoryMobile:'history',bbConvertMobile:'convert',bbAboutMobile:'about',moreItemHistory:'history',moreItemConvert:'convert',moreItemAbout:'about'};
    Object.assign(map,{bbMore:'more',moreSupport:'support'});
    Object.entries(map).forEach(([id,key])=>{const el=document.getElementById(id);if(el)el.textContent=compactLabels[lang]?.[key] || copy[key];});
    for (const [id, key] of Object.entries({bbGuides:'Guides',bbDownloads:'Downloads',moreGuides:'Guides',moreDownloads:'Downloads',morePrivacy:'Privacy',moreSupport:'Support',moreItemAbout:'About'})) {
      const el=document.getElementById(id);if(el)el.textContent=window.ZWLanguage?.translate(key)||key;
    }
    const historyLabel=document.getElementById('moreItemHistory');if(historyLabel&&copy.history)historyLabel.textContent=copy.history.charAt(0).toLocaleUpperCase(lang)+copy.history.slice(1);
    const toolsPanel=document.getElementById('siteToolsMenu');if(toolsPanel)toolsPanel.setAttribute('aria-label',copy.tools);
    document.querySelectorAll('[data-tool-label]').forEach(link=>{
      link.querySelector('span').textContent=link.dataset.toolLabel==='cv' ? (window.ZWLanguage?.translate('cv.title') || 'CV') : link.dataset.toolLabel==='vocal' ? (window.ZWLanguage?.translate('AI Audio Separator') || 'AI Audio Separator') : copy[link.dataset.toolLabel];
      const path=link.dataset.toolPath;
      link.href=window.ZWLanguage?ZWLanguage.path(path):path;
    });
    document.querySelectorAll('[data-info-label]').forEach(el=>{el.textContent=copy[el.dataset.infoLabel]||el.dataset.infoLabel;});
    const aboutNav={
      tr:{
        '/about':'ZenithW nedir?',
        '/about/community':'topluluk & destek',
        '/about/privacy':'gizlilik & veri',
        '/about/terms':'kullanım & etik',
        '/about/credit':'emeği geçenler & lisanslar'
      },
      en:{
        '/about':'What is ZenithW?',
        '/about/community':'community & support',
        '/about/privacy':'privacy & data',
        '/about/terms':'usage & ethics',
        '/about/credit':'contributors & licenses'
      },
      fr:{
        '/about':'Qu’est-ce que ZenithW ?',
        '/about/community':'communauté & support',
        '/about/privacy':'confidentialité & données',
        '/about/terms':'utilisation & éthique',
        '/about/credit':'contributeurs & licences'
      },
      de:{
        '/about':'Was ist ZenithW?',
        '/about/community':'Community & Support',
        '/about/privacy':'Datenschutz & Daten',
        '/about/terms':'Nutzung & Ethik',
        '/about/credit':'Mitwirkende & Lizenzen'
      }
    };
    const aboutLabels=window.ZWLanguage?ZWLanguage.copy(aboutNav,lang):(aboutNav[lang]||aboutNav.en);
    document.querySelectorAll('.about-section-nav a').forEach(link=>{
      const labelText=aboutLabels[new URL(link.href,location.href).pathname];
      const label=link.querySelector('b');
      if(labelText&&label)label.textContent=labelText;
    });
    document.querySelectorAll('.about-section-nav').forEach(nav=>nav.setAttribute('aria-label',window.ZWLanguage?ZWLanguage.translate('About sections'):(lang==='tr'?'Hakkında bölümleri':lang==='fr'?'Sections à propos':lang==='de'?'Über-uns-Bereiche':'About sections')));
    updateTimeGreeting();
  }
  // 110 Turkish greetings: 60 common, 30 rare, 15 epic and 5 legendary.
  const TR_GREETING_COUNT=110;
  const trGreetingDecks={
    deepNight:{
      common:['gece sakin, bağlantın hazır','bugünlük son bağlantı olabilir','gece modu açık, acele yok','sessiz saatler, temiz bir arayüz','gözlerini dinlendirmeyi unutma','buradayız, ama uyku da önemli','geceye küçük bir mola yakışır','sakin ilerle, dosya kaçmıyor','bu saatte de her şey yolunda','ekranı biraz kısmak iyi gelebilir','bir link daha, sonra dinlenme zamanı','gecenin temposu yavaş, bizimki de'],
      rare:['beyin uykuda anıları düzenler, ona biraz zaman ver','gece kuşlarının göz kırpma sayısı azalır, arada kırp kanka','mavi ışık melatonini şaşırtabilir, ekranı biraz ısıt','ayılar kış uykusunda nabızlarını ciddi biçimde yavaşlatır','dostum saat sabaha yaklaşıyor, yatağın seni özledi','şu an dünyanın bir yerinde herkes yeni güne uyanıyor'],
      epic:['02.00 kulübüne hoş geldin; üyelik şartı biraz uykusuzluk','gecenin gizli bölümü açıldı, ödülün bir bardak su','bu mesajı görme ihtimalin düşüktü; şimdi gerçekten dinlen'],
      legendary:['efsanevi gece kuşu bulundu; görev: bilgisayarı kapat ve güzel bir rüya indir']
    },
    morning:{
      common:['günaydın, yeni gün yeni bağlantılar','sabah sakin başlamak güzel','bugün ne bulacağız bakalım','ilk link için doğru zaman','kahve varsa gerisi kolay','güne hafif bir başlangıç yap','bugün de temiz ve hızlı','sabah ışığı, açık sekmeler','yeni gün, boş bir kuyruk','hazırsan bağlantıyı bırak','günaydın, ZenithW hazır','acele etmeden de güzel ilerlenir'],
      rare:['güneş ışığı vücudun iç saatini ayarlamaya yardım eder','sabah birkaç dakika gün ışığı almak uyanmayı kolaylaştırabilir','arılar güneşin konumunu küçük danslarla anlatır','su samurları uyurken birbirlerini kaybetmemek için el ele tutuşabilir','dostum bugün küçük bir işi erkenden bitirmek iyi hissettirebilir','dünyanın en sessiz sabahları bile kuşlarla başlar'],
      epic:['bugünün ilk güzel tesadüfü bu mesaj olabilir','sabah sandığından daha nadir bir selam yakaladın','güneş doğdu ve epic mod tesadüfen sana düştü'],
      legendary:['efsanevi günaydın: bugün ertelediğin o küçük şeyi bitireceksin']
    },
    noon:{
      common:['günün ortasında küçük bir mola','öğlen sakinliği buraya da geldi','bağlantını bırak, kalanını hallederiz','bugün tempo nasıl gidiyor','kısa bir ara, temiz bir sonuç','öğlen için yeterince sade','bir dosya, bir nefes, devam','günün yarısı geride kaldı','burada işler yolunda','mola biter, bağlantı kalır','bugün için iyi bir seçim','öğlen modu: rahat ve net'],
      rare:['ahtapotların üç kalbi vardır, bizde tek ama sağlam sunucu var','muz botanikte meyve, çilek ise teknik olarak farklı bir yapıdadır','deniz su samurları ceplerinde sevdikleri taşları saklayabilir','bir bulut yüzlerce ton su taşıyabilir ve hâlâ süzülebilir','kısa bir yürüyüş öğleden sonraki odağı tazeleyebilir','insan beyni dinlenirken bile arka planda çalışmayı sürdürür'],
      epic:['öğlenin nadir mesajı: bugün kendine biraz daha nazik davran','bu cümle öğle destesinin epic köşesinden düştü','günün tam ortasında küçük bir şans bonusu buldun'],
      legendary:['efsanevi öğlen molası açıldı; bugün acele etmeden de yetişebilirsin']
    },
    evening:{
      common:['iyi akşamlar, günün yükünü bırak','akşam için sade bir akış','bugünlük biraz yavaşlayalım','bir çay, bir bağlantı, tamam','günün sonuna iyi bir eşlik','akşam modu sessiz ve hazır','bugün yeterince şey yaptın','şimdi biraz keyif zamanı','güneş battı, ekran yumuşadı','akşamın bağlantısı senden','rahat bir tempo iyi gelir','geceye hazırlık burada başladı'],
      rare:['kediler günün büyük bölümünü uyuyarak geçirebilir ve hiç suçluluk duymaz','gün batımındaki kızıllık ışığın atmosferde daha uzun yol almasından gelir','penguenler kalabalıkta eşlerini seslerinden tanıyabilir','bazı ağaçlar kök ve mantar ağları üzerinden kaynak paylaşır','akşam ışığını azaltmak uykuya geçişi kolaylaştırabilir','bugün yaptığın küçük şeyler yarının temelini kuruyor'],
      epic:['akşam destesinin epic mesajı sana denk geldi: bugün yeterdin','gün bitti sanma, huzurlu kısmı şimdi başlıyor','nadir akşam bonusu: sevdiğin birine selam göndermeyi unutma'],
      legendary:['efsanevi akşam bulundu; bugünün bütün telaşı burada sona eriyor']
    },
    lateNight:{
      common:['geceler, burada olmak güzel','gece modu sessizce çalışıyor','bu saatlerde her şey daha sakin','son bağlantı mı, kim bilir','yarına biraz enerji kalsın','şehir yavaşladı, arayüz hazır','gece için yeterince sade','bugünü sakince kapatalım','daha yumuşak bir tempo','ekran açık, dünya sessiz','uyumadan önce kısa bir durak','gece bittiğinde dosya hazır olur'],
      rare:['zürafalar çok kısa sürelerle uyuyabilir, sen yine de onları örnek alma','yunuslar uyurken beyinlerinin bir yarısını uyanık tutabilir','Satürn’ün yoğunluğu sudan düşüktür; yeterince büyük bir havuzda yüzebilirdi','gece gökyüzünde gördüğün bazı ışıklar yıllar önce yola çıktı','uyku sırasında beyin günün gereksiz ayrıntılarını ayıklamaya çalışır','yarınki sen, zamanında uyuyan bugünkü sana teşekkür edebilir'],
      epic:['gecenin epic mesajı: her şeyi bugün bitirmek zorunda değilsin','nadir gece kartı açıldı; ödülün sakin bir nefes','bu cümle yalnızca uykuyla pazarlık edenlere görünür'],
      legendary:['efsanevi gece mesajı: sekmeyi kapatınca rüyalar otomatik başlayacak']
    }
  };
  const translatedGreetings={
    en:{deepNight:['friend, look at the time—how about some sleep','one last link, then we really rest','the night shift found you again'],morning:['good morning, buddy','new morning, clean start','coffee ready, links ready'],noon:['good afternoon, friend','a small ZenithW break','half the day, plenty of time'],evening:['good evening, buddy','slow down, the day is done','tea first, link second'],lateNight:['still awake, friend','night mode suits you','save some energy for tomorrow']},
    fr:{deepNight:['mon pote, regarde l’heure—on dort bientôt','un dernier lien, puis au lit','l’équipe de nuit te retrouve'],morning:['bonjour mon pote','nouveau matin, nouveau départ','café prêt, liens prêts'],noon:['bon après-midi l’ami','une petite pause ZenithW','la moitié du jour est passée'],evening:['bonsoir mon pote','la journée ralentit enfin','un thé puis un lien'],lateNight:['encore debout l’ami','le mode nuit te va bien','garde un peu d’énergie pour demain']},
    de:{deepNight:['freund, schau auf die Uhr—wie wäre es mit Schlaf','ein letzter Link, dann ist Ruhe','die Nachtschicht hat dich gefunden'],morning:['guten Morgen, Kumpel','neuer Morgen, sauberer Start','Kaffee bereit, Links bereit'],noon:['schönen Mittag, Freund','eine kleine ZenithW-Pause','der halbe Tag ist geschafft'],evening:['guten Abend, Kumpel','der Tag wird endlich ruhiger','erst Tee, dann der Link'],lateNight:['noch wach, Freund','der Nachtmodus steht dir','heb etwas Energie für morgen auf']}
  };
  const greetingState={key:'',text:''};
  function greetingPeriod(hour){return hour>=2&&hour<5?'deepNight':hour>=5&&hour<11?'morning':hour>=11&&hour<17?'noon':hour>=17&&hour<22?'evening':'lateNight';}
  function greetingTier(){const roll=Math.random();return roll<.01?'legendary':roll<.08?'epic':roll<.28?'rare':'common';}
  function chooseGreeting(lang,period){
    if(lang!=='tr'){const pool=(translatedGreetings[lang]||translatedGreetings.en)[period];return{text:window.ZWLanguage?ZWLanguage.translate(pool[Math.floor(Math.random()*pool.length)]):pool[Math.floor(Math.random()*pool.length)],tier:'common'};}
    const tier=greetingTier(),pool=trGreetingDecks[period][tier];let text=pool[Math.floor(Math.random()*pool.length)];
    try{const key='zw_last_greeting_tr',last=localStorage.getItem(key);for(let i=0;text===last&&i<5;i++)text=pool[Math.floor(Math.random()*pool.length)];localStorage.setItem(key,text);}catch(e){}
    return{text,tier};
  }
  function updateTimeGreeting(force){
    const title=document.getElementById('timeGreeting');if(!title)return;
    if(document.body.classList.contains('home-page')){
      const text=currentLang()==='tr'?'linkini yapıştır':(window.ZWLanguage?ZWLanguage.translate('paste a link'):'paste a link');
      title.replaceChildren(document.createTextNode(text),Object.assign(document.createElement('span'),{textContent:'.'}));
      return;
    }
    const lang=currentLang(),period=greetingPeriod(new Date().getHours()),key=lang+':'+period;
    if(!force&&greetingState.key===key)return;
    const choice=chooseGreeting(lang,period);greetingState.key=key;greetingState.text=choice.text;
    title.replaceChildren(document.createTextNode(choice.text),Object.assign(document.createElement('span'),{textContent:'.'}));
  }
  function toggleMoreMenu(){
    const button=document.getElementById('moreBtn'),popup=document.getElementById('morePopup');
    if(!button||!popup)return;
    const willOpen=!popup.classList.contains('open');
    if(willOpen){
      const tools=document.getElementById('siteToolsMenu');
      if(typeof tools?.hidePopover==='function'&&tools.matches(':popover-open'))tools.hidePopover();
      else if(tools&&!tools.hasAttribute('popover')){tools.hidden=true;document.getElementById('toolsNavButton')?.setAttribute('aria-expanded','false');}
    }
    popup.classList.toggle('open',willOpen);button.classList.toggle('menu-open',willOpen);button.setAttribute('aria-expanded',String(willOpen));
  }
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && document.getElementById('morePopup')?.classList.contains('open')){
      toggleMoreMenu();
      document.getElementById('moreBtn').focus();
    }
  });
  if(host){
    const bar=host.querySelector('.bottom-bar');
    const updateBar=()=>bar.classList.toggle('compact',window.scrollY>36);
    window.addEventListener('scroll',updateBar,{passive:true});
    updateBar();
    const wave=document.querySelector('.home-ambient svg');
    if(wave){
      const motion=matchMedia('(pointer:fine)');
      document.addEventListener('pointermove',event=>{
        if(motion.matches && !document.documentElement.classList.contains('zw-reduce-motion'))wave.style.transform='translateY('+((event.clientY/innerHeight-.5)*30)+'px)';
      },{passive:true});
    }
  }
  window.toggleMoreMenu=toggleMoreMenu;

  window.applyShellLanguage=applyShellLanguage;
  window.updateTimeGreeting=updateTimeGreeting;
  document.getElementById('moreBtn')?.addEventListener('click',toggleMoreMenu);
  document.addEventListener('click',event=>{
    const popup=document.getElementById('morePopup'),button=document.getElementById('moreBtn');
    if(!popup||!button||popup.contains(event.target)||button.contains(event.target))return;
    popup.classList.remove('open');button.classList.remove('menu-open');button.setAttribute('aria-expanded','false');
  });
  applyShellLanguage();
  window.setInterval(updateTimeGreeting,60000);
  if(active==='history'&&typeof window.loadHistory==='function')window.loadHistory();
  if(active==='home'){
    try{
      const pending=sessionStorage.getItem('zw_pending_url');
      if(pending){
        sessionStorage.removeItem('zw_pending_url');
        window.setTimeout(()=>{
          const input=document.getElementById('urlInput');
          if(input){input.value=pending;if(typeof window.onInput==='function')window.onInput();if(typeof window.fetchVideo==='function')window.fetchVideo();}
        },0);
      }
    }catch(e){}
  }
})();
