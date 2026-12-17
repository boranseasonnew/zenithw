// ZenithW settings; built into the existing classic-script entry point.
import {HISTORY_KEY} from './history.mjs';
import {t} from './language.mjs';
import {renderDownloadPlan} from './progress.mjs';
import {QUEUE_STATE_KEY, hideQueueResumeHint} from './queue.mjs';
import {state} from './state.mjs';
import {openOverlay, toast} from './ui.mjs';


// ── SETTINGS ─────────────────────────────────────────
export const DEFAULT_SETTINGS={quality:'1080',codec:'h264',vfmt:'mp4',afmt:'mp3',audioQ:'256',downloadProfile:'custom',youtubeAdaptiveQuality:true,metadata:true,sponsorblock:false,subtitles:false,theme:'dark',appearanceVersion:2,fnfTemplate:'{title}.{ext}',filenameStyle:'basic',accent:'default',reduceMotion:false,reduceTransparency:false,keepQueueClosed:false,subtitleLang:'tr',saveMethod:'ask'};


export const S={...DEFAULT_SETTINGS};


export const DOWNLOAD_PROFILES={
  minimal:{quality:'480',codec:'h264',vfmt:'mp4',afmt:'mp3',audioQ:'128'},
  standard:{quality:'1080',codec:'h264',vfmt:'mp4',afmt:'mp3',audioQ:'192'},
  quality:{quality:'2160',codec:'av1',vfmt:'webm',afmt:'opus',audioQ:'192'}
};


export const PROFILE_FIELDS=['quality','codec','vfmt','afmt','audioQ'];


export function profileNameKey(name){return 'profile'+name.charAt(0).toUpperCase()+name.slice(1);}


export function activeDownloadProfile(){return Object.keys(DOWNLOAD_PROFILES).find(name=>PROFILE_FIELDS.every(key=>S[key]===DOWNLOAD_PROFILES[name][key]))||'custom';}


export function renderDownloadProfileUI(){
  const active=activeDownloadProfile();
  S.downloadProfile=active;
  document.querySelectorAll('[data-profile]').forEach(card=>{const selected=card.dataset.profile===active;card.classList.toggle('active',selected);card.setAttribute('aria-pressed',String(selected));});
  const status=document.getElementById('downloadProfileStatus');
  if(status)status.textContent=active==='custom'?t('profileCustom'):t('profileActive').replace('{name}',t(profileNameKey(active)));
}


export function applyDownloadProfile(name){
  const profile=DOWNLOAD_PROFILES[name];
  if(!profile)return;
  Object.assign(S,profile,{downloadProfile:name});
  saveSt();applyStUI();
  toast(t('profileApplied').replace('{name}',t(profileNameKey(name))),'#5b8def');
}


export function saveSt(){try{localStorage.setItem('zw_s',JSON.stringify(S));}catch(e){}}


export function cleanSettings(raw){
  const clean={};
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return clean;
  Object.keys(DEFAULT_SETTINGS).forEach(key=>{const value=raw[key],sample=DEFAULT_SETTINGS[key];if(typeof value===typeof sample)clean[key]=value;});
  clean.theme='dark';
  if(clean.appearanceVersion!==2){clean.theme='dark';clean.accent='default';clean.appearanceVersion=2;}
  if(clean.fnfTemplate)clean.fnfTemplate=clean.fnfTemplate.slice(0,180);
  if(clean.saveMethod&&!['ask','download','share','copy'].includes(clean.saveMethod))clean.saveMethod='ask';
  return clean;
}


export function loadSt(){try{const r=localStorage.getItem('zw_s');if(r)Object.assign(S,cleanSettings(JSON.parse(r)));}catch(e){}}


export function applyAccessibilityPrefs(){
  document.documentElement.classList.toggle('zw-reduce-motion',!!S.reduceMotion);
  if(S.reduceMotion)document.querySelector('.home-page .url-field')?.dispatchEvent(new Event('rz-silence'));
  document.documentElement.classList.toggle('zw-reduce-transparency',!!S.reduceTransparency);
}


export function applyStUI(){
  document.querySelectorAll('#stQChips .chip').forEach(chip=>{
    const selected=chip.dataset.v===S.quality;
    chip.classList.toggle('active',selected);
    chip.setAttribute('aria-pressed',String(selected));
  });
  document.querySelectorAll('#stCodecChips .chip').forEach(chip=>{
    const selected=chip.dataset.v===S.codec;
    chip.classList.toggle('active',selected);
    chip.setAttribute('aria-pressed',String(selected));
  });
  document.querySelectorAll('#stVFmtChips .chip').forEach(chip=>{
    const selected=chip.dataset.v===S.vfmt;
    chip.classList.toggle('active',selected);
    chip.setAttribute('aria-pressed',String(selected));
  });
  document.querySelectorAll('#stAFmtChips .chip').forEach(chip=>{
    const selected=chip.dataset.v===S.afmt;
    chip.classList.toggle('active',selected);
    chip.setAttribute('aria-pressed',String(selected));
  });
  document.querySelectorAll('#stAQChips .chip').forEach(chip=>{
    const selected=chip.dataset.v===S.audioQ;
    chip.classList.toggle('active',selected);
    chip.setAttribute('aria-pressed',String(selected));
  });
  document.querySelectorAll('#stAccentChips .accent-option, #rz-special .accent-option').forEach(option=>{
    const selected=option.dataset.v===(S.accent||'default');
    option.classList.toggle('active',selected);
    option.setAttribute('aria-pressed',String(selected));
  });
  const tm=document.getElementById('togMetadata');if(tm){tm.classList.toggle('on',!!S.metadata);tm.setAttribute('aria-checked',String(!!S.metadata));}
  const tsb=document.getElementById('togSponsorblock');if(tsb){tsb.classList.toggle('on',!!S.sponsorblock);tsb.setAttribute('aria-checked',String(!!S.sponsorblock));}
  const tsu=document.getElementById('togSubtitles');if(tsu){tsu.classList.toggle('on',!!S.subtitles);tsu.setAttribute('aria-checked',String(!!S.subtitles));}
  ['ReduceMotion','ReduceTransparency','KeepQueueClosed','YoutubeAdaptiveQuality'].forEach(name=>{const key=name.charAt(0).toLowerCase()+name.slice(1),el=document.getElementById('tog'+name);if(el){el.classList.toggle('on',!!S[key]);el.setAttribute('aria-checked',String(!!S[key]));}});
  const subLang=document.getElementById('subtitleLangSelect');if(subLang)subLang.value=S.subtitleLang||'tr';
  document.querySelectorAll('#saveMethodChips .chip').forEach(c=>{const selected=c.dataset.v===(S.saveMethod||'ask');c.classList.toggle('active',selected);c.setAttribute('aria-pressed',String(selected));});
  document.querySelectorAll('#filenameStyleChips .chip').forEach(c=>c.classList.toggle('active',c.dataset.v===(S.filenameStyle||'basic')));
  const fi=document.getElementById('fnfInput');if(fi){fi.value=S.fnfTemplate||'{title}.{ext}';updateFnfPreview();}
  renderDownloadProfileUI();
  renderDownloadPlan();
  applyAccessibilityPrefs();
}


// ── THEME ─────────────────────────────────────────────
export function setTheme(){
  S.theme='dark';
  document.body.classList.remove('light');
  window.ZWAppearance?.applyPalette('dark',S.accent);
}

export function setAccent(accent){
  const palettes=window.ZWAppearance?.palettes||['default','purple','amber','christmas','pumpkin','witcher','rem','subaru','echidna'];
  const palette=palettes.includes(accent)?accent:'default';
  S.accent=palette;
  saveSt();
  window.ZWAppearance?.applyPalette('dark',palette);
  document.querySelectorAll('#stAccentChips .accent-option, #rz-special .accent-option').forEach(option=>{
    const selected=option.dataset.v===palette;
    option.classList.toggle('active',selected);
    option.setAttribute('aria-pressed',String(selected));
  });
  document.body.classList.remove(...palettes.map(name=>'theme-'+name),'theme-gray','theme-pink','theme-cobalt');
  document.body.classList.add('theme-'+palette);
  document.body.classList.toggle('rezero',['rem','subaru','echidna'].includes(palette));
  const field=document.querySelector('.home-page .url-field');
  field?.querySelector('.rz-fx')?.remove();
  field?.dispatchEvent(new Event('rz-silence'));
  field?.dispatchEvent(new Event('rz-activity'));
  syncBrowserThemeColor();
}

export function syncBrowserThemeColor(){
  const colors={default:'#17161b',purple:'#0b0410',amber:'#16130f',christmas:'#141a20',pumpkin:'#201819',witcher:'#161b18',rem:'#071329',subaru:'#0c0d10',echidna:'#100f15'};
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.content=colors[S.accent]||colors.default;
}


// ── FILENAME ──────────────────────────────────────────
export function buildFilename(tpl,info,fmt){const now=new Date(),date=now.getFullYear()+'-'+(now.getMonth()+1).toString().padStart(2,'0')+'-'+now.getDate().toString().padStart(2,'0');return tpl.replace(/{title}/g,(info.title||'video').replace(/[<>:"/\\|?*]/g,'_')).replace(/{artist}/g,(info.uploader||'unknown').replace(/[<>:"/\\|?*]/g,'_')).replace(/{date}/g,date).replace(/{platform}/g,getPlatformName(info.url||'')).replace(/{ext}/g,fmt||'mp4');}


export function getPlatformName(url){if(url.includes('youtube')||url.includes('youtu.be'))return'youtube';if(url.includes('tiktok'))return'tiktok';if(url.includes('instagram'))return'instagram';if(url.includes('twitter')||url.includes('x.com'))return'twitter';if(url.includes('soundcloud'))return'soundcloud';return'video';}


export function updateFnfPreview(){const tpl=document.getElementById('fnfInput').value||'{title}.{ext}';S.fnfTemplate=tpl;saveSt();const el=document.getElementById('fnfPreview');if(el)el.textContent='Örnek: '+buildFilename(tpl,{title:'video_başlığı',uploader:'sanatçı',url:''},S.afmt||'mp3');}


export function insertFnfTag(tag){const inp=document.getElementById('fnfInput');const pos=inp.selectionStart||inp.value.length;inp.value=inp.value.slice(0,pos)+tag+inp.value.slice(inp.selectionEnd||pos);inp.focus();updateFnfPreview();}


export function setFnfTemplate(tpl){document.getElementById('fnfInput').value=tpl;updateFnfPreview();}


export const FILENAME_STYLES={classic:'{title}.{ext}',basic:'{artist} - {title}.{ext}',pretty:'{title} · {artist}.{ext}',nerdy:'[{platform}] {date} - {title}.{ext}'};


export function setFilenameStyle(el){
  const style=el.dataset.v||'basic';
  S.filenameStyle=style;saveSt();
  setFnfTemplate(FILENAME_STYLES[style]||FILENAME_STYLES.basic);
  document.querySelectorAll('#filenameStyleChips .chip').forEach(c=>c.classList.toggle('active',c===el));
}


// ── SETTINGS UI ───────────────────────────────────────
export function openSettings(){openOverlay('stOverlay');}


export function stTab(el){
  document.querySelectorAll('.st-nav-btn').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-selected','false');});document.querySelectorAll('.st-page').forEach(p=>p.classList.remove('active'));el.classList.add('active');el.setAttribute('aria-selected','true');const pg=document.getElementById('stPage'+el.dataset.page.charAt(0).toUpperCase()+el.dataset.page.slice(1));if(pg)pg.classList.add('active');const content=document.querySelector('.st-content');if(content)content.scrollTop=0;
  if(document.body.classList.contains('settings-page')&&el.dataset.page&&window.history?.replaceState)window.history.replaceState(window.history.state,'',`${location.pathname}${location.search}#${encodeURIComponent(el.dataset.page==='accessibility'?'acc':el.dataset.page)}`);
  if(window.matchMedia('(max-width:900px)').matches&&document.body.classList.contains('settings-page')){document.body.classList.remove('mobile-settings-index');const title=document.getElementById('mobileSettingsTitle'),label=el.querySelector('span');if(title&&label)title.textContent=label.textContent;window.scrollTo({top:0,behavior:'auto'});}
}


export function showMobileSettingsHome(){if(!document.body.classList.contains('settings-page'))return;document.body.classList.add('mobile-settings-index');if(location.hash&&window.history?.replaceState)window.history.replaceState(window.history.state,'',location.pathname+location.search);const title=document.getElementById('mobileSettingsTitle');if(title)title.textContent=t('stModalTitle');window.scrollTo({top:0,behavior:'auto'});}


export function stChip(el,key){el.parentElement.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));el.classList.add('active');S[key]=el.dataset.v;if(PROFILE_FIELDS.includes(key))S.downloadProfile='custom';saveSt();applyStUI();}


export function stToggle(key){S[key]=!S[key];const tog=document.getElementById('tog'+key.charAt(0).toUpperCase()+key.slice(1));if(tog){tog.classList.toggle('on',S[key]);tog.setAttribute('aria-checked',String(!!S[key]));}saveSt();applyAccessibilityPrefs();}


export function setSettingValue(key,value){if(Object.prototype.hasOwnProperty.call(DEFAULT_SETTINGS,key)){S[key]=value;saveSt();}}


export function setChoice(el,key){setSettingValue(key,el.dataset.v);el.parentElement.querySelectorAll('.chip').forEach(c=>{c.classList.toggle('active',c===el);if(key==='saveMethod')c.setAttribute('aria-pressed',String(c===el));});}


export function exportSettings(){
  const blob=new Blob([JSON.stringify({app:'ZenithW',version:1,settings:S},null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='zenithw-settings.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast(state.LANG==='tr'?'ayarlar dışa aktarıldı':'settings exported','#3bba64');
}


export async function importSettings(file){
  if(!file||file.size>100000){toast(state.LANG==='tr'?'geçersiz ayar dosyası':'invalid settings file','#ed4245');return;}
  try{const parsed=JSON.parse(await file.text()),incoming=parsed&&parsed.settings?parsed.settings:parsed;Object.assign(S,DEFAULT_SETTINGS,cleanSettings(incoming));saveSt();applyStUI();setTheme(S.theme);setAccent(S.accent);toast(state.LANG==='tr'?'ayarlar içe aktarıldı':'settings imported','#3bba64');}catch(e){toast(state.LANG==='tr'?'ayar dosyası okunamadı':'could not read settings file','#ed4245');}
}


export function resetSettings(){Object.assign(S,DEFAULT_SETTINGS);saveSt();applyStUI();setTheme(S.theme);setAccent(S.accent);toast(state.LANG==='tr'?'ayarlar sıfırlandı':'settings reset','#f59e0b');}


export function clearZenithLocalData(){try{localStorage.removeItem(HISTORY_KEY);localStorage.removeItem(QUEUE_STATE_KEY);}catch(e){}hideQueueResumeHint();toast(state.LANG==='tr'?'geçmiş ve kuyruk temizlendi':'history and queue cleared','#3bba64');}
