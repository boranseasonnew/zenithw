'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={cut:'M8 8 20 20M8 16 20 4M9 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',link:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',paste:'M9 5H6v17h14V5h-5M9 3h6v4H9z',arrow:'M5 12h14m-5-5 5 5-5 5',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',close:'m6 6 12 12M18 6 6 18',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',folder:'M3 7V5h6l2 2h10v13H3z',search:'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',trim:'M4 3v13a4 4 0 0 0 4 4h13M3 4h13a4 4 0 0 1 4 4v13M8 8h8v8H8z',cookie:'M20 12a4 4 0 0 1-4-4 4 4 0 0 1-4-4c-5 0-9 4-9 9s4 9 9 9 9-4 9-9M8 12h.01M12 17h.01M7 17h.01',settings:'m9 3-.5 3-3 1-2-1.5-2 3L4 11v3l-2.5 2.5 2 3 3-1 2 1 .5 2.5h5l.5-2.5 2-1 3 1 2-3L19 14v-3l2.5-2.5-2-3-2 1.5-3-1L14 3zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',chevron:'m9 5 7 7-7 7'};
Object.assign(paths,{subtitles:'M3 6h18v12H3zM10 10H7v4h3M17 10h-3v4h3',code:'m8 6-6 6 6 6m8-12 6 6-6 6'});
Object.assign(paths,{sponsor:'M12 3 3 7v6c0 5 9 9 9 9s9-4 9-9V7zM8 12l3 3 5-6',retry:'M20 7v5h-5M4 17v-5h5M6 7a7 7 0 0 1 12-1l2 3M18 17a7 7 0 0 1-12 1l-2-3'});
const icon=name=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(paths[name]||paths.link)+'"/></svg>';
$$('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
prepareTransferUi();
prepareThemes();
const native=!!window.zenith, jobs=new Map(), QUEUE_KEY='zenith.desktop.queue.v4';
try { localStorage.removeItem(QUEUE_KEY); } catch {}
let settings={},tools={},media=null,mediaUrl='',kind='video',selection=null,tab='downloads',history=[],inspectId=0,starting=false,welcomeStep=0,pendingTrim=false,saveChain=Promise.resolve();
const pendingSettings=new Map();
let appDistribution=null;
const t=(a,b)=>localText(a,settings.language||'tr',b);
const tr=key=>translations[settings.language]?.[words[key]?.[1]]||words[key]?.[Math.max(0,['tr','en','ru','de'].indexOf(settings.language||'tr'))]||words[key]?.[0]||key;
let editorialLanguage;
function syncEditorial(language){
 if(editorialLanguage===language)return;
 editorialLanguage=language;
 const copy=desktopNews[language]||JSON.parse(JSON.stringify(desktopNews.en),(_,v)=>
  typeof v==='string'?translations[language]?.[v]||v:v);
 for(const [key,content] of Object.entries(copy)){
  $('#'+key+'-tab').textContent=content.label;
  $('#'+key+'-intro').textContent=content.intro;
  if(content.title)$('#'+key+'-heading').textContent=content.title.replace('5.0','5.1.2');
  if(key==='news')$('#news-intro').textContent=language==='tr'
   ?'Stüdyo ile videoyu kes, kadrajı ve sesi ayarla. Medya araçları → Görsel bölümünde arka planı otomatik kaldırabilir, silgiyle düzeltebilir ve şeffaf PNG veya WebP kaydedebilirsin.'
   :language==='en'?'Trim, crop and adjust video in Studio. In Media tools → Image, remove backgrounds, refine with a brush and export transparent PNG or WebP.':[tr('navQueue'),tr('navHistory'),'Studio','Remux','MP4 / WebM / MP3','PNG / JPEG / WebP'].join(' · ');
  const sections=content.sections.map(({title,paragraphs})=>{
   const section=document.createElement('section'), heading=document.createElement('h4');
   heading.textContent=title;section.append(heading);
   for(const paragraph of paragraphs){const line=document.createElement('p');line.textContent=paragraph;section.append(line);}
   return section;
  });
  if(key==='news'){
   const previous=document.createElement('section');
   const heading=document.createElement('h4'),intro=document.createElement('p');
   heading.textContent=content.title;intro.textContent=content.intro;
   previous.append(heading,intro);sections.unshift(previous);
  }
  $('#'+key+'-sections').replaceChildren(...sections);
 }
}
const errorText=e=>String(e?.message||e).replace(/^Error invoking remote method '[^']+': (?:Error: )?/,'');
function toast(value){$('#toast').textContent=value;$('#toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').classList.remove('show'),3400);}
const guarded=action=>async(...args)=>{try{await action(...args);}catch(e){toast(errorText(e));}};
const time=n=>{const x=Math.max(0,Math.floor(Number(n)||0));return (x>=3600?Math.floor(x/3600)+':'+String(Math.floor(x/60)%60).padStart(2,'0'):Math.floor(x/60))+':'+String(x%60).padStart(2,'0');};
const bytes=n=>n?(n/1048576).toFixed(n>104857600?0:1)+' MB':'';
function normalize(raw){const v=raw.trim();if(!v)throw Error(t('Bir bağlantı gir.','Enter a link.'));const u=new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(v)?v:'https://'+v);if(!['https:','http:'].includes(u.protocol)||u.username||u.password)throw Error(t('Geçerli bir bağlantı gir.','Enter a valid link.'));return u.href;}
const previewSettings={downloadFolder:'Downloads / Zenith',naming:'%(title)s [%(id)s].%(ext)s',language:'tr',videoQuality:'1080',videoContainer:'mp4',audioFormat:'mp3',audioQuality:'192',cookieMode:'none',cookieBrowser:'firefox',cookieLoginUrl:'https://www.youtube.com/',ytDlpChannel:'nightly',embedMetadata:true,embedChapters:true,advancedMode:false,onboardingComplete:true};
Object.assign(previewSettings,{videoCodec:'h264',subtitleLang:'tr,en',sponsorCategories:'sponsor,selfpromo,interaction',downloadArchive:true,concurrentFragments:4,retries:10,fragmentRetries:10,fileAccessRetries:3,aria2Connections:8,socketTimeout:20,speedLimit:'',throttleRate:'',proxyUrl:'',unavailableFragments:'skip',userAgent:'',refererUrl:'',playlistItems:'',extractorRetries:3,extractorArgs:'',sleepRequests:0,sleepInterval:0,maxSleepInterval:0,sleepSubtitles:0,fixupPolicy:'detect_or_warn',autoSubtitles:true,embedSubtitles:true,subtitleFormat:'best',playlistPolicy:'stop',sponsorAction:'remove',playlistRandom:false,playlistFolder:false,playlistNumber:false,lazyPlaylist:false,scriptBeforeEnabled:false,scriptAfterEnabled:false,scriptTimeout:60,scriptPolicy:'stop'});
Object.assign(previewSettings,{theme:'dark',accentColor:'lavender',maxDownloads:3,sponsorApi:'https://sponsor.ajay.app',concatPlaylist:'never',remuxVideo:'',recodeVideo:'',formatSort:'',sponsorMarkCategories:''});
const api=window.zenith||{settings:{get:async()=>previewSettings,save:async v=>Object.assign(previewSettings,v)},history:{get:async()=>[]},profiles:{list:async()=>[]},tools:async()=>({}),onDownload:()=>{},onCookiesUpdated:()=>{},onEngineUpdated:()=>{}};
const requireNative=()=>{if(!native)throw Error(t('Bu işlem masaüstü uygulamasında kullanılabilir.','Available in the desktop app.'));};
let selectedPlaylistItems=null, playlistResolver=null;
async function choosePlaylist(){
 const result=await api.playlist(mediaUrl);
 if(!result.entries.length)throw Error(t('Seçilecek liste öğesi bulunamadı.','No playlist entries were found.'));
 $('#playlist-note').textContent=result.title+' · '+t('İlk 200 öğe gösterilir.','Up to the first 200 entries are shown.');
 $('#playlist-entries').innerHTML=result.entries.map(entry=>'<label class="playlist-entry"><input type="checkbox" value="'+Number(entry.index)+'" checked><span>'+Number(entry.index)+'. '+esc(entry.title)+'</span></label>').join('');
 updatePlaylistCount();$('#playlist-dialog').showModal();return new Promise(resolve=>{playlistResolver=resolve;});
}
function updatePlaylistCount(){const count=$$('#playlist-entries input:checked').length;$('#playlist-count').textContent=count+' '+t('video seçildi','videos selected');$('#playlist-confirm').disabled=count===0;}
$('#playlist-entries').addEventListener('change',updatePlaylistCount);
$('#playlist-all').onclick=()=>{$$('#playlist-entries input').forEach(n=>n.checked=true);updatePlaylistCount();};
$('#playlist-none').onclick=()=>{$$('#playlist-entries input').forEach(n=>n.checked=false);updatePlaylistCount();};
$('#playlist-confirm').onclick=()=>{const selected=$$('#playlist-entries input:checked').map(n=>n.value).join(',');if(!selected)return;const resolve=playlistResolver;playlistResolver=null;$('#playlist-dialog').close();resolve?.(selected);};
$('#playlist-dialog').addEventListener('close',()=>{if(playlistResolver){playlistResolver(null);playlistResolver=null;}});
function shortFolder(){return String(settings.downloadFolder||'Zenith').replaceAll('\\','/').split('/').filter(Boolean).slice(-2).join(' / ');}
const systemMotion=matchMedia('(prefers-reduced-motion: reduce)');
function animationsEnabled(){
 // Existing installations may have explicitly enabled reduced motion before 5.1.2.
 return settings.motionChosen ? !settings.reducedMotion : !settings.reducedMotion && !systemMotion.matches;
}
function syncMotion(){
 const enabled=animationsEnabled();
 document.documentElement.classList.toggle('reduced-motion',!enabled);
 $('#animations').checked=enabled;
 if(!enabled)for(const cover of $$('.flying-cover')){
  for(const motion of cover.getAnimations())motion.cancel();
  cover.remove();
 }
}
systemMotion.addEventListener('change',syncMotion);
$('#animations').onchange=guarded(async event=>{
 await save({motionChosen:true,reducedMotion:!event.target.checked});
});
function syncSettings(preserveDraft=false){
 const languageChanged=document.documentElement.lang!==settings.language;
 $$('.settings-panel input[id],.settings-panel select[id]').forEach(n=>{
  if(!(n.id in settings)||pendingSettings.has(n.id))return;
  if(preserveDraft&&n===document.activeElement&&n.tagName==='INPUT'&&n.type!=='checkbox')return;
  if(n.type==='checkbox')n.checked=!!settings[n.id];else n.value=settings[n.id]??'';
 });
 $$('[data-i18n]').forEach(n=>n.textContent=tr(n.dataset.i18n));document.documentElement.lang=settings.language||'tr';localizeUi(document.body,settings.language||'tr');syncEditorial(document.documentElement.lang);
 syncPalette();
 if(languageChanged)renderJobs();
 syncMotion();document.body.classList.toggle('advanced-mode',!!settings.advancedMode);document.body.classList.toggle('hide-help',!!settings.hideHelp);
 document.documentElement.dataset.theme=settings.theme||'dark';document.documentElement.dataset.accent=settings.accentColor||'lavender';
 $('#folder-label').textContent=$('#media-folder').textContent=shortFolder();$('#folder-value').textContent=settings.downloadFolder;
 $('#quick-options').textContent=String(settings.videoContainer||'mp4').toUpperCase()+' · '+(settings.videoQuality||1080)+'p';$('#download-container').value=settings.videoContainer||'mp4';
 $('#browser-cookie-setting').classList.toggle('hidden-setting',settings.cookieMode!=='browser');
 $('#url').placeholder=t('Bir bağlantı yapıştır…','Paste a link…');$('#inspect').firstElementChild.textContent=t('Hazırla','Prepare');$('#command-note').textContent=t('Enter ile hazırla','Press Enter to prepare');$('#settings-heading').textContent=t('Ayarlar','Settings');$('#download').lastElementChild.textContent=t('İndir','Download');
 $$('.setting').forEach((row,i)=>{const label=row.querySelector('b'),field=row.querySelector('input,select');if(label&&field){label.id||='label-'+i;field.setAttribute('aria-labelledby',label.id);}});
 syncQuickIndicators();if(media)renderFormats();syncAppUpdateUi();
}
async function save(values){
 if(values.remuxVideo)values={...values,recodeVideo:''};if(values.recodeVideo)values={...values,remuxVideo:''};
 if(values.concatPlaylist&&values.concatPlaylist!=='never')values={...values,lazyPlaylist:false};if(values.lazyPlaylist)values={...values,concatPlaylist:'never'};
 const keys=Object.keys(values);
 for(const key of keys)pendingSettings.set(key,values);
 saveChain=saveChain.catch(()=>{}).then(async()=>{
  try{settings=await api.settings.save(values);}
  finally{
   for(const key of keys)if(pendingSettings.get(key)===values)pendingSettings.delete(key);
   syncSettings(true);
  }
 });
 return saveChain;
}
function openSettings(id='general-settings'){
 if($('#workspace-menu').matches(':popover-open'))$('#workspace-menu').hidePopover();
 if($('#url-options').matches(':popover-open'))$('#url-options').hidePopover();
 $('#settings-search').value='';$$('.settings-tabs button').forEach(n=>{const active=n.dataset.tab===id;n.classList.toggle('active',active);n.setAttribute('aria-pressed',String(active));});$$('.settings-panel').forEach(n=>{n.classList.toggle('active',n.id===id);n.hidden=false;});$$('.setting').forEach(n=>n.hidden=false);
 $('.settings-content').scrollTop=0;
 if(!$('#settings-dialog').open)$('#settings-dialog').showModal();
 if(id==='engine-settings')refreshTools().catch(e=>toast(errorText(e)));
}
async function chooseFolder(){requireNative();const folder=await api.pickFolder();if(folder)await save({downloadFolder:folder});return folder;}
$$('[data-settings]').forEach(n=>n.onclick=()=>openSettings(n.dataset.settings));$$('.settings-tabs button').forEach(n=>n.onclick=()=>openSettings(n.dataset.tab));$$('.close-dialog').forEach(n=>n.onclick=()=>n.closest('dialog').close());
$('#settings-search').oninput=()=>{
 const query=$('#settings-search').value.trim().toLocaleLowerCase();
 $$('.settings-panel').forEach(panel=>{
  if(!query){panel.classList.toggle('active',panel.id===$('.settings-tabs .active')?.dataset.tab);panel.querySelectorAll('.setting').forEach(r=>r.hidden=false);return;}
  if(panel.classList.contains('release-editorial')){
   const category=$('.settings-tabs button[data-tab="'+panel.id+'"]')?.textContent||'';
   panel.classList.toggle('active',(category+' '+panel.textContent).toLocaleLowerCase().includes(query));
   return;
  }
  let matches=0;panel.querySelectorAll('.setting').forEach(row=>{row.hidden=!row.textContent.toLocaleLowerCase().includes(query);if(!row.hidden)matches++;});panel.classList.toggle('active',!!matches);
 });
};
const fields=['language','ytDlpChannel','autoUpdateYtDlp','naming','playlist','downloadArchive','videoQuality','videoContainer','videoCodec','audioFormat','audioQuality','embedThumbnail','embedMetadata','embedChapters','subtitles','subtitleLang','sponsorBlock','sponsorCategories','ipMode','useAria2','aria2Connections','concurrentFragments','retries','fragmentRetries','fileAccessRetries','socketTimeout','speedLimit','throttleRate','proxyUrl','cookieMode','cookieBrowser','cookieLoginUrl','advancedMode','hideHelp','accurateTrim','keepFragments','unavailableFragments','userAgent','refererUrl','playlistItems'];
fields.push('playlistRandom','playlistFolder','playlistNumber','lazyPlaylist','scriptBeforeEnabled','scriptAfterEnabled','scriptTimeout','scriptPolicy');
fields.push('extractorRetries','extractorArgs','sleepRequests','sleepInterval','maxSleepInterval','sleepSubtitles','splitChapters','keepOriginal','fixupPolicy','writeInfoJson','writeDescription','writeThumbnail','autoSubtitles','embedSubtitles','subtitleFormat','playlistReverse','playlistPolicy','breakOnExisting','sponsorAction');
fields.push('theme','accentColor','maxDownloads','systemNotifications','preventSleep','trayEnabled','forceOverwrites','restrictFilenames','remuxVideo','recodeVideo','formatSort','sponsorApi','sponsorMarkCategories','concatPlaylist','promptPlaylist');
let saveFlash;
function showSaveState(message,state){
 const status=$('#save-state');
 status.textContent=message;status.dataset.state=state;status.classList.toggle('flash',state==='saved');
 clearTimeout(saveFlash);
 if(state==='saved')saveFlash=setTimeout(()=>status.classList.remove('flash'),800);
}
fields.forEach(id=>{
 const n=$('#'+id);if(!n)return;
 n.onchange=async()=>{
  try{await save({[id]:n.type==='checkbox'?n.checked:n.type==='number'?Number(n.value):n.value});}
  catch(e){showSaveState(errorText(e),'error');return;}
  showSaveState(t('Kaydedildi','Saved'),'saved');
  if(['videoContainer','videoCodec'].includes(id)&&media){
   try{await analyze(true);}catch(e){showSaveState(t('Kaydedildi','Saved')+' · '+errorText(e),'error');}
  }
 };
});
async function refreshTools(){
 tools=await api.tools();$('#ytdlp-version').textContent=tools.ytDlpVersion||'—';$('#ffmpeg-version').textContent=tools.ffmpegVersion||'—';$('#aria2-version').textContent=tools.aria2Version||'—';
 $('#engine-state').innerHTML='<i></i>'+esc(native?(tools.ytDlp&&tools.ffmpeg?t('Yerel motor hazır','Local engine ready'):t('Motor eksik','Engine missing')):t('Arayüz önizlemesi','Interface preview'));
 $('#status-version').textContent='Zenith 5.1.2';
 $('#cookie-status').textContent=tools.sessionCookies?t('Yerel cookie dosyası hazır','Local cookie file ready'):tools.cookieCount?tools.cookieCount+' cookie':t('Henüz çerez yok','No cookies yet');
}
async function analyze(keepTrim=false){
 selectedPlaylistItems=null;
 requireNative();const url=normalize($('#url').value);$('#url').value=url;const id=++inspectId,button=$('#inspect');button.disabled=true;$('#command-note').textContent=t('Bağlantı hazırlanıyor…','Preparing link…');
 try{const result=await api.inspect(url,String(id));if(id!==inspectId||normalize($('#url').value)!==url)return;
 if(!keepTrim||url!==mediaUrl){selection=null;$('#after-edit').checked=false;}
 media=result;mediaUrl=url;$('#download-playlist-row').hidden=!result.isPlaylist;$('#download-playlist').checked=!!settings.playlist&&!!result.isPlaylist;kind=$('#quick-kind').value;$('#media-heading').textContent=result.title||t('Medya','Media');$('#uploader').textContent=result.uploader||'';$('#media-duration').textContent=result.duration?time(result.duration):'';$('#thumb').src=/^https:\/\//.test(result.thumbnail||'')?result.thumbnail:'brand.png';$('#media-error').hidden=true;
 if(!keepTrim){$('#trim-enabled').checked=preTrim.enabled;$('#trim-start').value=preTrim.start;$('#trim-end').value=preTrim.end||(result.duration?time(result.duration):'');$('#trim-panel').hidden=!preTrim.enabled;pendingTrim=false;}
 renderFormats();setupTrimSliders();updateTrim();if(!$('#media-dialog').open){$('#media-dialog').showModal();$('.sheet-options').scrollTop=0;$('#quality-grid .selected')?.scrollIntoView({block:'nearest'});}
 }catch(e){if(id===inspectId)throw e;}finally{if(id===inspectId){button.disabled=false;$('#command-note').textContent=t('Enter ile hazırla','Press Enter to prepare');}}
}
function renderFormats(){
 const preferred=Number(settings.videoQuality||1080);
 const videos=($('#download-playlist').checked?[8640,2160,1440,1080,720,480].map(height=>({id:'playlist-'+height,height,ext:settings.videoContainer,playlist:true})): [...(media?.formats||[])]).sort((a,b)=>Math.abs(a.height-preferred)-Math.abs(b.height-preferred));
 const items=kind==='audio'?[{id:'aac',label:'AAC',ext:'aac',detail:'AAC'},{id:'vorbis',label:'OGG',ext:'ogg',detail:'Vorbis'},{id:'alac',label:'ALAC',ext:'m4a',detail:'Lossless'},{id:'mp3',label:'MP3',ext:'mp3',detail:'192 / 320 kbps'},{id:'m4a',label:'M4A',ext:'m4a',detail:'AAC'},{id:'opus',label:'Opus',ext:'opus',detail:'Opus'},{id:'flac',label:'FLAC',ext:'flac',detail:'Lossless'},{id:'wav',label:'WAV',ext:'wav',detail:'PCM'}]:videos.slice(0,8).map(f=>({...f,label:f.height>=8640?t('En yüksek','Highest'):f.height+'p',detail:[f.ext?.toUpperCase(),f.fps?f.fps+' FPS':'',bytes(f.size)].filter(Boolean).join(' · ')}));
 if(!items.length&&kind==='video')items.push({id:'bv*+ba/b',label:t('En iyi','Best'),ext:settings.videoContainer,detail:t('Kaynak kalitesi','Source quality')});
 selection=items.find(f=>f.id===selection?.id)||items.find(f=>f.id===settings.audioFormat&&kind==='audio')||items[0];
 $('#quality-grid').innerHTML=items.map(f=>{
  const selected=f.id===selection?.id;
  const stats=kind==='video'&&f.height?[f.ext?.toUpperCase(),f.fps?f.fps+' FPS':''].filter(Boolean).join(' · '):f.detail;
  const level=kind==='audio'?0:f.height>=2160?4:f.height>=1080?3:f.height>=720?2:1;
  return '<button class="quality '+(selected?'selected':'')+'" data-format="'+esc(f.id)+'" aria-pressed="'+selected+'"><i class="resolution level-'+level+'">'+
    (level?'<i></i><i></i><i></i><i></i>':icon('audio'))+'</i><b>'+esc(f.label)+'</b><span>'+esc(stats)+'</span><small>'+esc(bytes(f.size))+'</small></button>';
 }).join('');
 $$('[data-format]').forEach(n=>n.onclick=()=>{selection=items.find(f=>f.id===n.dataset.format);updateSummary();$$('[data-format]').forEach(x=>{x.classList.toggle('selected',x===n);x.setAttribute('aria-pressed',String(x===n));});});
 updateSummary();
 $('#after-label').hidden=kind==='audio'||$('#download-playlist').checked;
 $('#kind-video').setAttribute('aria-pressed',String(kind==='video'));
 $('#kind-audio').setAttribute('aria-pressed',String(kind==='audio'));
 $('#kind-video').classList.toggle('selected',kind==='video');$('#kind-audio').classList.toggle('selected',kind==='audio');$('#download-container').hidden=kind==='audio';
}
function seconds(value){const parts=value.trim().split(':');if(parts.length>3||parts.some(p=>!/^\d+(?:\.\d+)?$/.test(p)))throw Error(t('Süreyi 00:30 biçiminde gir.','Use a time such as 00:30.'));if(parts.length>1&&parts.slice(1).some(p=>Number(p)>=60))throw Error(t('Dakika ve saniye 60’tan küçük olmalı.','Minutes and seconds must be below 60.'));return parts.reduce((total,x)=>total*60+Number(x),0);}
function trimValue(){
 if(!$('#trim-enabled').checked)return null;
 const start=seconds($('#trim-start').value),end=$('#trim-end').value.trim()?seconds($('#trim-end').value):null;
 if((end!==null&&end<=start)||start>(media?.duration||604800)||(end!==null&&media?.duration&&end>media.duration))throw Error(t('Bitiş başlangıçtan sonra ve video süresi içinde olmalı.','End must be after start and within the video duration.'));
 return {start,end};
}
function updateTrim(){try{const trim=trimValue(),total=media?.duration||1,start=trim?.start||0,end=trim?.end??total;$('#trim-selection').style.left=Math.min(100,start/total*100)+'%';$('#trim-selection').style.width=Math.max(0,Math.min(100,(end-start)/total*100))+'%';$('#trim-total').textContent=trim?time(end-start):t('Tam video','Full video');$('#trim-hint').textContent=t('Dakika:saniye veya saat:dakika:saniye','Minutes:seconds or hours:minutes:seconds');$('#trim-hint').classList.remove('inline-error');}catch(e){$('#trim-hint').textContent=errorText(e);$('#trim-hint').classList.add('inline-error');}}
async function start(){
 requireNative();if(!media||starting)return;
 if(normalize($('#url').value)!==mediaUrl)throw Error(t('Bağlantı değişti. Tekrar hazırla.','Link changed. Prepare it again.'));
 if(settings.promptPlaylist&&$('#download-playlist').checked&&media.isPlaylist&&selectedPlaylistItems===null){starting=true;$('#download').disabled=true;try{const items=await choosePlaylist();if(items===null)return;selectedPlaylistItems=items;}finally{starting=false;$('#download').disabled=false;}}
 const trim=trimValue();starting=true;$('#download').disabled=true;$('#media-error').hidden=true;
 try{const result=await api.start({silent:kind==='video'&&homeMode==='silent',url:mediaUrl,title:media.title,thumbnail:media.thumbnail,kind,videoQuality:selection?.height||settings.videoQuality,playlist:$('#download-playlist').checked,format:kind==='video'&&!$('#download-playlist').checked?selection?.id:'',formatExt:kind==='video'?selection?.ext:'',audioFormat:kind==='audio'?selection?.id:settings.audioFormat,trim,...(selectedPlaylistItems!==null?{playlistItems:selectedPlaylistItems}:{})});
 if(!jobs.has(result.id))jobs.set(result.id,{id:result.id,title:media.title,thumbnail:media.thumbnail,kind,percent:0,createdAt:Date.now(),detail:t('Hazırlanıyor','Preparing')});else Object.assign(jobs.get(result.id),{thumbnail:media.thumbnail,kind});
 const origin=$('#thumb').getBoundingClientRect();
 if(!result.duplicate)Object.assign(jobs.get(result.id),{output:selectedOutput(),duration:trim||media.isPlaylist?null:media.duration});
 if(!result.duplicate&&kind==='video'&&$('#after-edit').checked&&!$('#download-playlist').checked){
  const job=jobs.get(result.id);
  if(!job.done)editOnFinish.add(result.id);
  else if(!job.failed&&!job.cancelled&&!job.skipped)queueEdit(result.id);
 }
 $('#after-edit').checked=false;
 $('#url').value='';media=null;
 jobs.get(result.id).url=mediaUrl;$('#media-dialog').close();$('#search').value='';switchTab('downloads');persistJobs();
 const row=$$('.job').find(n=>n.dataset.job===result.id);
 if(row)transferArrival(row,origin);
 }catch(e){$('#media-error').textContent=errorText(e);$('#media-error').hidden=false;}finally{starting=false;$('#download').disabled=false;}
}
function persistJobs(){try{sessionStorage.setItem(QUEUE_KEY,JSON.stringify([...jobs.values()].slice(-80)));}catch{}}
function restoreJobs(){try{const saved=JSON.parse(sessionStorage.getItem(QUEUE_KEY)||'[]');if(Array.isArray(saved))saved.slice(-80).forEach(j=>{if(j&&typeof j.id==='string'&&typeof j.title==='string')jobs.set(j.id,{...j,done:true,failed:j.failed||!j.done,detail:!j.done?t('Uygulama kapatıldığında durdu','Stopped when the app closed'):j.detail});});}catch{}}
function switchTab(value){tab=value;$('#downloads-tab').setAttribute('aria-selected',value==='downloads');$('#history-tab').setAttribute('aria-selected',value==='history');$('#job-list').setAttribute('aria-labelledby',value==='downloads'?'downloads-tab':'history-tab');renderJobs();}
function renderJobs(){
 window.updateHome?.(tab,jobs.size);
 $('#queue-count').textContent=[...jobs.values()].filter(j=>!j.done).length;$('#history-count').textContent=history.length;
 const query=$('#search').value.trim().toLocaleLowerCase();
 const items=(tab==='history'?history.map(h=>({...h,done:true,percent:100,detail:h.warning?t('İsteğe bağlı işlem tamamlanamadı','Optional processing incomplete'):t('Kaydedildi','Saved')})):[...jobs.values()].reverse()).filter(j=>j.title?.toLocaleLowerCase().includes(query));
 $('#empty-state').hidden=items.length>0;$('#empty-state h1').textContent=query?t('Sonuç yok','No results'):tab==='history'?t('Geçmişin burada','Your history lives here'):t('Henüz indirme yok','No downloads yet');$('#empty-state p').textContent=tab==='history'?t('Tamamlanan dosyalar burada görünür.','Completed files appear here.'):t('Bağlantını yukarıya yapıştır.','Paste a link above.');
 $('.empty-emblem').innerHTML=icon(query?'search':tab==='history'?'clock':'download');
 const action=(key,id,label,glyph)=>'<button data-'+key+'="'+esc(id)+'" aria-label="'+esc(t(label,label))+'" title="'+esc(t(label,label))+'">'+icon(glyph)+'</button>';
 $('#job-list').innerHTML=items.map(j=>{
  const status=j.failed?t('İndirme başarısız','Download failed'):j.cancelled?t('İptal edildi.','Cancelled'):j.done?t('Kaydedildi','Saved'):phaseLabel(j.phase);
  let actions=!j.done?action('cancel',j.id,'İptal','close'):'';
  if(j.failed&&j.url)actions+=action('retry',j.id,'Tekrar dene','retry');
  if(history.some(h=>h.id===j.id))actions+=action('open',j.id,'Aç','play')+action('reveal',j.id,'Klasör','folder');
  if(j.kind!=='audio'&&history.some(h=>h.id===j.id))actions+=action('edit',j.id,settings.language==='tr'?'Düzenle':t('Düzenle','Edit'),'cut');
  if(j.done)actions+=action('remove',j.id,'Kaydı kaldır','close');
  const date=Number(j.createdAt);
  const stamp=Number.isFinite(date)&&date>0&&date<8.64e15?new Intl.DateTimeFormat(settings.language||'tr',{dateStyle:'medium',timeStyle:'short'}).format(date):'';
  return transferCard(j,status,actions,stamp);
 }).join('');
 $$('.job-cover').forEach(img=>img.onerror=()=>{img.onerror=null;img.src='brand.png';});
 $$('[data-cancel]').forEach(n=>n.onclick=guarded(()=>api.cancel(n.dataset.cancel)));
 $$('[data-edit]').forEach(n=>n.onclick=guarded(()=>openEditor(n.dataset.edit)));
 $$('[data-open]').forEach(n=>n.onclick=guarded(()=>api.history.open(n.dataset.open,false)));
 $$('[data-reveal]').forEach(n=>n.onclick=guarded(()=>api.history.open(n.dataset.reveal,true)));
 $$('[data-remove]').forEach(n=>n.onclick=guarded(async()=>{requireNative();if(await api.history.remove(n.dataset.remove)){jobs.delete(n.dataset.remove);await refreshHistory();persistJobs();}}));
 $$('[data-retry]').forEach(n=>n.onclick=guarded(async()=>{const job=jobs.get(n.dataset.retry);if(job?.url){$('#url').value=job.url;await analyze();}}));
 $('#status-summary').textContent=[...jobs.values()].some(j=>!j.done)?t('İndiriliyor','Downloading'):t('Hazır','Ready');
}

function phaseLabel(phase){return t(({queued:'Sırada',preparing:'Hazırlanıyor',downloading:'İndiriliyor',processing:'Son işleme'})[phase]||'Hazırlanıyor','Preparing');}
function progressDetail(e){
 if(e.detail&&e.phase!=='downloading')return e.detail;
 const parts=[phaseLabel(e.phase)];
 if(e.itemCount>1)parts.push(t('Liste öğesi','Playlist item')+' '+e.itemIndex+'/'+e.itemCount);
 if(e.streamCount>1)parts.push(t('Akış','Stream')+' '+e.streamIndex+'/'+e.streamCount);
 if(e.downloadedBytes>0)parts.push(bytes(e.downloadedBytes)+(e.totalBytes>0?' / '+(e.estimated?'≈ ':'')+bytes(e.totalBytes):''));
 if(e.speed>0)parts.push(bytes(e.speed)+'/s');
 if(Number.isFinite(e.eta)&&e.eta>=0&&e.phase==='downloading')parts.push(t(e.etaScope==='stream'?'Bu akış için tahmini süre':'Aktarım için tahmini süre','Estimated transfer time')+' '+time(e.eta));
 if(e.percentScope==='stream')parts.push(t('Yüzde bu akışa aittir','Percentage applies to this stream'));
 return parts.join(' · ');
}
function paintProgress(j){
 if(tab!=='downloads')return;const row=$$('.job').find(n=>n.dataset.job===j.id);if(!row)return;
 const progress=row.querySelector('progress');if(!progress)return;
 const busy=j.percent===null||(!j.percent&&j.phase!=='downloading');
 row.classList.toggle('pending',busy);row.style.setProperty('--amount',String(j.percent||0));
 if(busy)progress.removeAttribute('value');else progress.value=j.percent||0;
 row.querySelector('.percent').textContent=j.percent===null?'—':Math.floor(j.percent||0)+'%';
 const status=phaseLabel(j.phase);
 row.querySelector('.detail').textContent=j.detail===status?'':(j.detail||'').replace(status+' · ','');
 row.querySelector('.job-state span').textContent=status;
}
async function refreshHistory(){history=await api.history.get();renderJobs();}
async function refreshProfiles(){const profiles=await api.profiles.list();$('#profiles-list').innerHTML=profiles.map(p=>'<div class="profile-item"><span>'+esc(p.name)+'</span><button class="soft" data-profile="'+esc(p.id)+'">'+esc(t('Kullan','Use'))+'</button></div>').join('');$$('[data-profile]').forEach(n=>n.onclick=guarded(async()=>{requireNative();settings=await api.profiles.load(n.dataset.profile);$('#active-profile').textContent=profiles.find(p=>p.id===n.dataset.profile)?.name||t('Varsayılan','Default');syncSettings();toast(t('Profil seçildi','Profile selected'));}));}
function renderWelcome(){
 $$('.welcome-step i').forEach((n,i)=>n.classList.toggle('selected',i===welcomeStep));
 $('#welcome-title').textContent=[t('Kendi alanın.','Your space.'),t('Sana göre çalışsın.','Make it yours.'),t('İndirmeye hazırsın.','Ready to download.')][welcomeStep];
 $('#welcome-copy').textContent=[t('Dosyaların nereye kaydedilsin?','Where should your files go?'),t('Günlük kullanım için sade. İstediğinde daha fazlası.','Simple for everyday use. More when you need it.'),t('Araçlar bilgisayarında, işlemler yerel.','Your tools and downloads stay on your computer.')][welcomeStep];
 $('#welcome-content').innerHTML=welcomeStep===0?'<button class="welcome-folder" id="welcome-folder">'+icon('folder')+'<span>'+esc(shortFolder())+'</span></button>':welcomeStep===1?'<div class="setting"><div><b>'+esc(t('Gelişmiş mod','Advanced mode'))+'</b></div><label class="switch"><input id="welcome-advanced" aria-label="Gelişmiş mod" type="checkbox" '+(settings.advancedMode?'checked':'')+'></label></div><div class="setting"><div><b>'+esc(t('Açılışta yt-dlp güncelle','Update yt-dlp on startup'))+'</b></div><label class="switch"><input id="welcome-update" aria-label="Açılışta güncelle" type="checkbox" '+(settings.autoUpdateYtDlp?'checked':'')+'></label></div>':['ytDlp','ffmpeg','aria2'].map((key,i)=>'<div class="tool-check"><span>'+['yt-dlp','FFmpeg','aria2'][i]+'</span><b>'+esc(tools[key]?t('Hazır','Ready'):t('Bulunamadı','Missing'))+'</b></div>').join('');
 if(welcomeStep===0)$('#welcome-folder').onclick=guarded(async()=>{await chooseFolder();renderWelcome();});
 if(welcomeStep===1){$('#welcome-advanced').onchange=guarded(e=>save({advancedMode:e.target.checked}));$('#welcome-update').onchange=guarded(e=>save({autoUpdateYtDlp:e.target.checked}));}
 $('#welcome-next').textContent=welcomeStep===2?t('Uygulamayı aç','Open workspace'):t('Devam et','Continue');
}
$('#welcome-next').onclick=guarded(async()=>{if(welcomeStep<2){welcomeStep++;if(welcomeStep===2)await refreshTools();renderWelcome();}else{await save({onboardingComplete:true});$('#welcome-dialog').close();$('#url').focus();}});
$('#welcome-skip').onclick=guarded(async()=>{await save({onboardingComplete:true});$('#welcome-dialog').close();});$('#onboarding-open').onclick=()=>{welcomeStep=0;renderWelcome();$('#welcome-dialog').showModal();};
$('#url-form').onsubmit=guarded(async e=>{e.preventDefault();await analyze();});$('#url').oninput=()=>{if(native)api.cancelInspect(String(inspectId)).catch(()=>{});inspectId++;$('#inspect').disabled=false;media=null;};
$('#paste').onclick=guarded(async()=>{if(native)await api.cancelInspect(String(inspectId));$('#url').value=normalize(await navigator.clipboard.readText());$('#url').focus();media=null;inspectId++;if($('#url').value)await analyze();});$('#quick-kind').onchange=()=>{kind=$('#quick-kind').value;};
$('#trim-quick').onclick=()=>openQuick('trim',$('#trim-quick'));$('#quick-options').onclick=()=>openQuick('format',$('#quick-options'));
$('#trim-toggle').onclick=()=>{$('#trim-panel').hidden=!$('#trim-panel').hidden;$('#trim-enabled').checked=!$('#trim-panel').hidden;updateTrim();if(!$('#trim-panel').hidden)$('#trim-panel').scrollIntoView({block:'nearest'});};$('#trim-enabled').onchange=updateTrim;$('#trim-start').oninput=updateTrim;$('#trim-end').oninput=updateTrim;
$('#download-playlist').onchange=()=>{selectedPlaylistItems=null;renderFormats();};
$('#kind-video').onclick=()=>{kind='video';renderFormats();};$('#kind-audio').onclick=()=>{kind='audio';renderFormats();};$('#download-container').onchange=guarded(async e=>{await save({videoContainer:e.target.value});await analyze(true);});
$('#download').onclick=guarded(start);$('#open-folder').onclick=guarded(()=>{requireNative();return api.openDownloads();});$('#destination').onclick=$('#choose-folder').onclick=guarded(chooseFolder);
$('#downloads-tab').onclick=()=>switchTab('downloads');$('#history-tab').onclick=()=>switchTab('history');$('#search').oninput=renderJobs;
for(const value of ['list','grid'])$('#view-'+value).onclick=()=>{$('#job-list').classList.toggle('grid-view',value==='grid');['list','grid'].forEach(v=>{$('#view-'+v).classList.toggle('selected',v===value);$('#view-'+v).setAttribute('aria-pressed',String(v===value));});};
$('#update-ytdlp').onclick=guarded(async()=>{requireNative();const button=$('#update-ytdlp');button.disabled=true;$('#update-detail').textContent=t('Güncelleniyor…','Updating…');try{const result=await api.updateYtDlp(settings.ytDlpChannel);$('#update-detail').textContent=result.version||t('Güncel','Up to date');await refreshTools();}finally{button.disabled=false;}});
$('#open-cookie-login').onclick=guarded(async()=>{requireNative();const url=normalize($('#cookieLoginUrl').value);await save({cookieLoginUrl:url});await api.cookies.login(url);});$('#clear-cookies').onclick=guarded(async()=>{requireNative();await api.cookies.clear();settings=await api.settings.get();syncSettings();await refreshTools();});
$('#import-cookies').onclick=guarded(async()=>{requireNative();const result=await api.cookies.import();if(result){settings=await api.settings.get();syncSettings();await refreshTools();toast(t('Cookie dosyası hazır','Cookie file ready'));}});
$('#save-profile').onclick=guarded(async()=>{requireNative();await api.profiles.save($('#profile-name').value);await refreshProfiles();});
$('#export-settings').onclick=guarded(async()=>{requireNative();if(await api.settings.export())toast(t('Ayarlar dışa aktarıldı','Settings exported'));});$('#import-settings').onclick=guarded(async()=>{requireNative();const value=await api.settings.import();if(value){settings=value;syncSettings();toast(t('Ayarlar içe aktarıldı','Settings imported'));}});
api.onDownload(async e=>{
 let j=jobs.get(e.jobId);
 if(!j&&['started','queued'].includes(e.type)){
  j={id:e.jobId,title:e.title,thumbnail:e.thumbnail,url:e.url,kind:e.kind,phase:e.phase,percent:0,createdAt:Date.now(),detail:phaseLabel(e.phase)};
  jobs.set(j.id,j);renderJobs();
 }
 if(!j)return;
 if(['progress','started'].includes(e.type)){
  if(e.title){j.title=e.title;const row=$$('.job').find(n=>n.dataset.job===j.id);if(row)row.querySelector('h3').textContent=e.title;}
  j.phase=e.phase||'preparing';j.percent=e.percent===null?null:Math.max(0,Math.min(99,Number(e.percent)||0));
  j.attempt=e.attempt??j.attempt;j.detail=progressDetail(e);paintProgress(j);
 }else if(['complete','failed','cancelled'].includes(e.type)){
  Object.assign(j,{done:true,skipped:!!e.skipped,failed:e.type==='failed',cancelled:e.type==='cancelled',percent:e.type==='complete'?100:j.percent,detail:e.detail});
  if(e.type==='complete')await refreshHistory();renderJobs();persistJobs();
  if(editOnFinish.delete(j.id)&&e.type==='complete'&&!e.skipped)queueEdit(j.id);
 }else if(e.type==='cancelling'){j.detail=t('İptal ediliyor…','Cancelling…');paintProgress(j);}
});
api.onCookiesUpdated(guarded(async e=>{toast(e.message);settings=await api.settings.get();syncSettings();await refreshTools();}));api.onEngineUpdated(guarded(async e=>{toast(e.error||t('yt-dlp güncellendi','yt-dlp updated'));await refreshTools();}));
document.addEventListener('keydown',e=>{const editable=/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);if(e.ctrlKey&&e.key===','){e.preventDefault();openSettings();}if(e.ctrlKey&&e.key.toLowerCase()==='l'){e.preventDefault();$('#url').focus();$('#url').select();}if(e.ctrlKey&&e.key.toLowerCase()==='v'&&!editable&&!$('dialog[open]')){e.preventDefault();$('#paste').click();}});
let quickSection='',quickTrigger=null,selectedScripts={},preTrim={enabled:false,start:'00:00',end:''};
const quickMap={format:['Format ve kalite','video-settings'],subtitles:['Altyazı','subtitles-settings'],auth:['Oturum','auth-settings'],sponsor:['SponsorBlock','sponsor-settings'],playlist:['Playlist','playlist-settings'],scripts:['Scripts','scripts-settings'],trim:['Video kırpma','postprocess-settings']};
function syncQuickIndicators(){
 $('#quick-format').textContent=$('#quick-kind').value==='audio'?t('Yalnızca ses','Audio only'):Number(settings.videoQuality)>=8640?t('En yüksek','Highest'):(settings.videoQuality||1080)+'p';
 const flags={subtitles:settings.subtitles,playlist:settings.playlist,auth:settings.cookieMode!=='none',sponsor:settings.sponsorBlock,scripts:settings.scriptBeforeEnabled||settings.scriptAfterEnabled};
 $$('[data-quick]').forEach(n=>n.setAttribute('aria-pressed',String(!!flags[n.dataset.quick])));
 $('#trim-quick').setAttribute('aria-pressed',String(preTrim.enabled));
}
async function refreshScripts(){
 selectedScripts=native?await api.scripts.get():{};
 for(const phase of ['before','after'])$('#script-'+phase+'-path').textContent=selectedScripts[phase]||t('Dosya seçilmedi','No file selected');
}
function quickToggle(key,label,help=''){
 return '<div class="setting"><div><b>'+esc(t(label,label))+'</b><small>'+esc(t(help,help))+'</small></div><label class="switch"><input type="checkbox" data-key="'+key+'" aria-label="'+esc(t(label,label))+'" '+(settings[key]?'checked':'')+'></label></div>';
}
function quickSelect(key,label,options){
 return '<div class="setting column"><div><b>'+esc(t(label,label))+'</b></div><select data-key="'+key+'" aria-label="'+esc(t(label,label))+'">'+options.map(([v,text])=>'<option value="'+esc(v)+'" '+(String(settings[key])===String(v)?'selected':'')+'>'+esc(t(text,text))+'</option>').join('')+'</select></div>';
}
function renderQuick(){
 const active=document.activeElement;
 const focused=$('#quick-body').contains(active)?active?.dataset.key||active?.id:null;
 let html='';
 if(quickSection==='format'){
  html='<div class="setting"><div><b>Yalnızca ses indir</b><small>Videodan ses çıkar; tercihlerin korunur.</small></div><label class="switch"><input id="quick-audio" type="checkbox" aria-label="Yalnızca ses indir" '+($('#quick-kind').value==='audio'?'checked':'')+'></label></div>';
  html+=$('#quick-kind').value==='audio'?quickSelect('audioFormat','Ses dosyası',[['mp3','MP3'],['m4a','M4A'],['opus','Opus'],['flac','FLAC'],['wav','WAV'],['aac','AAC'],['vorbis','OGG'],['alac','ALAC']]):quickSelect('videoQuality','İndirme kalitesi',[[8640,'En yüksek kalite'],[2160,'4K · 2160p'],[1440,'2K · 1440p'],[1080,'Full HD · 1080p'],[720,'HD · 720p'],[480,'480p']])+quickSelect('videoContainer','Dosya türü',[['mp4','MP4'],['mkv','MKV'],['webm','WebM'],['mov','MOV'],['avi','AVI'],['flv','FLV']]);
 }else if(quickSection==='subtitles')html=quickToggle('subtitles','Altyazıları indir','Kapalı olduğunda altyazı tercihlerin korunur.')+quickToggle('autoSubtitles','Otomatik altyazıları da ekle')+quickToggle('embedSubtitles','Dosyaya göm');
 else if(quickSection==='sponsor')html=quickToggle('sponsorBlock','SponsorBlock')+quickSelect('sponsorAction','Seçili bölümler',[['remove','Videodan çıkar'],['mark','Bölüm olarak işaretle']])+quickSelect('sponsorCategories','Sponsor kategorileri',[['sponsor','Sponsor'],['sponsor,selfpromo,interaction','Sponsor + tanıtım'],['sponsor,selfpromo,interaction,intro,outro,preview,filler','Tüm bölümler']]);
 else if(quickSection==='auth')html=quickSelect('cookieMode','Cookie kaynağı',[['none','Kapalı'],['session','Yerel oturum / dosya'],['browser','Tarayıcı']])+(settings.cookieMode==='browser'?quickSelect('cookieBrowser','Tarayıcı',[['firefox','Firefox'],['chrome','Chrome'],['edge','Edge'],['brave','Brave']]):'<p class="privacy-note">Oturum açma ve cookie dosyası için ayrıntılı ayarlara geç.</p>');
 else if(quickSection==='playlist')html=quickToggle('playlist','Playlist indir','Bağlantı bir liste içeriyorsa seçili videoları indirir.')+quickSelect('playlistItems','Liste aralığı',[['','Tümü'],['1:5','İlk 5'],['1:10','İlk 10'],['1:25','İlk 25'],['1:50','İlk 50'],['1:100','İlk 100']])+quickToggle('playlistFolder','Ayrı klasöre kaydet')+quickToggle('playlistNumber','Sıra numarası ekle');
 else if(quickSection==='scripts')html=quickToggle('scriptBeforeEnabled','İndirmeden önce çalıştır',selectedScripts.before?'Seçili yerel .ps1 dosyası':'Önce ayrıntılı ayarlardan dosya seç.')+quickToggle('scriptAfterEnabled','Kaydedildikten sonra çalıştır',selectedScripts.after?'Seçili yerel .ps1 dosyası':'Önce ayrıntılı ayarlardan dosya seç.');
 else if(quickSection==='trim')html=quickToggle('accurateTrim','Hassas kırpma','Videoyu hazırla, başlangıç ve bitişi sürükleyerek seç.')+'<button id="prepare-trim" class="primary">'+esc(t('Videoyu hazırla','Prepare video'))+'</button>';
 $('#quick-body').innerHTML=html;
 $$('#quick-body [data-key]').forEach(n=>n.onchange=guarded(async()=>{try{await save({[n.dataset.key]:n.type==='checkbox'?n.checked:n.value});renderQuick();}catch(e){renderQuick();throw e;}}));
 if($('#quick-audio'))$('#quick-audio').onchange=e=>{$('#quick-kind').value=e.target.checked?'audio':'video';setHomeMode($('#quick-kind').value);renderQuick();};
 if($('#prepare-trim'))$('#prepare-trim').onclick=guarded(async()=>{preTrim.enabled=true;$('#url-options').hidePopover();await analyze();});localizeUi($('#quick-body'),settings.language);
 if(focused&&$('#url-options').matches(':popover-open')){
  $$('#quick-body input,#quick-body select,#quick-body button').find(n=>(n.dataset.key||n.id)===focused)?.focus({preventScroll:true});
 }
}
function openQuick(section,button){
 const pop=$('#url-options'),same=quickSection===section&&pop.matches(':popover-open');
 if(same){pop.hidePopover();return;}
 quickSection=section;quickTrigger=button;$('#quick-heading').textContent=t(quickMap[section][0],quickMap[section][0]);renderQuick();
 const rect=button.getBoundingClientRect(),width=Math.min(460,innerWidth-36);
 pop.style.left=Math.max(18,Math.min(innerWidth-width-18,rect.right-width))+'px';
 pop.style.top=Math.min(rect.bottom+14,innerHeight-220)+'px';
 if(!pop.matches(':popover-open'))pop.showPopover({source:button});
}
$$('[data-quick]').forEach(n=>n.onclick=()=>openQuick(n.dataset.quick,n));
function closeQuick(){
 $('#url-options').hidePopover();
 quickTrigger?.focus({preventScroll:true});
}
$('#quick-close').onclick=closeQuick;
$('#url-options').addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();closeQuick();}});
$('#quick-details').onclick=()=>openSettings(quickMap[quickSection][1]);
for(const phase of ['before','after']){
 $('[data-script-pick="'+phase+'"]').onclick=guarded(async()=>{requireNative();if(await api.scripts.choose(phase))await refreshScripts();});
 $('[data-script-clear="'+phase+'"]').onclick=guarded(async()=>{requireNative();await api.scripts.clear(phase);settings=await api.settings.get();syncSettings();await refreshScripts();});
}
window.addEventListener('resize',()=>{if($('#url-options').matches(':popover-open'))$('#url-options').hidePopover();});

(async()=>{
 settings=await api.settings.get();syncSettings();restoreJobs();renderJobs();
 await launchSplash();
 Promise.allSettled([refreshHistory(),refreshProfiles(),refreshScripts(),refreshTools(),refreshAppVersion()]).then(results=>{for(const result of results)if(result.status==='rejected')toast(errorText(result.reason));});
 if(!settings.onboardingComplete){renderWelcome();$('#welcome-dialog').showModal();}
})().catch(e=>{toast(errorText(e));$('#launch-splash')?.remove();});

function setupTrimSliders(){
 const total=media?.duration;if(!total){for(const phase of ['start','end']){$('#trim-'+phase).hidden=false;$('#clip-'+phase)?.remove();$('#clip-label-'+phase)?.remove();}return;}
 for(const phase of ['start','end']){
  const input=$('#trim-'+phase);input.hidden=true;
  let slider=$('#clip-'+phase);if(!slider){slider=document.createElement('input');slider.type='range';slider.id='clip-'+phase;input.after(slider);}
  slider.min='0';slider.max=String(total);slider.step='1';slider.value=String(input.value?Math.min(total,seconds(input.value)):phase==='start'?0:total);
  slider.setAttribute('aria-label',t(phase==='start'?'Başlangıç':'Bitiş',phase==='start'?'Start':'End'));
  let label=$('#clip-label-'+phase);if(!label){label=document.createElement('output');label.id='clip-label-'+phase;slider.after(label);}
  const paint=()=>{input.value=time(slider.value);label.textContent=time(slider.value);updateTrim();};slider.oninput=paint;paint();
 }
}
async function launchSplash(){
 const layer=$('#launch-splash');
 if(!animationsEnabled()){layer?.remove();return;}
 // The shell is already usable: never wait for tool/network checks or a timer.
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
 layer?.classList.add('finished');setTimeout(()=>layer?.remove(),220);
}
setTimeout(()=>$('#launch-splash')?.remove(),2500);

$$('[data-library]').forEach(button=>button.onclick=()=>{$('#workspace-menu').hidePopover();switchTab(button.dataset.library);});
$('#bulk-open').onclick=()=>{$('#bulk-dialog').showModal();$('#bulk-links').focus();};
$('#bulk-submit').onclick=guarded(async()=>{
 requireNative();const button=$('#bulk-submit'),result=$('#bulk-result');
 const lines=$('#bulk-links').value.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
 if(!lines.length||lines.length>50)throw Error(t('1 ile 50 arasında bağlantı gir.','Enter 1 to 50 links.'));
 const urls=[...new Set(lines.map(normalize))];let added=0,duplicates=lines.length-urls.length;const failures=[];
 const batchKind=$('#bulk-kind').value,playlist=$('#bulk-playlist').checked;
 button.disabled=true;$('#bulk-links').disabled=true;
 try{
  for(const url of urls){
   try{const item=await api.start({silent:batchKind==='silent',url,title:new URL(url).hostname,kind:batchKind==='audio'?'audio':'video',playlist,audioFormat:settings.audioFormat,videoQuality:settings.videoQuality});if(item.duplicate)duplicates++;else added++;}
   catch(e){failures.push(url+' — '+errorText(e));}
   result.textContent=t('Kuyruğa eklendi','Added to queue')+': '+added+' / '+urls.length;
  }
  result.textContent=t('Kuyruğa eklendi','Added to queue')+': '+added+' · '+t('Yinelenen','Duplicates')+': '+duplicates+(failures.length?' · '+t('Eklenemedi','Not added')+': '+failures.length:'');
  if(failures.length){const details=document.createElement('pre');details.textContent=failures.join('\n');$('#bulk-errors')?.remove();details.id='bulk-errors';result.after(details);}
  else{$('#bulk-errors')?.remove();$('#bulk-links').value='';}
  switchTab('downloads');
 }finally{button.disabled=false;$('#bulk-links').disabled=false;}
});
$$('dialog').forEach(dialog=>{
 let pressedOutside=false;
 const outside=event=>{
  if(event.target!==dialog)return false;
  const box=dialog.getBoundingClientRect();
  return event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom;
 };
 dialog.addEventListener('pointerdown',event=>{pressedOutside=outside(event);});
 dialog.addEventListener('pointercancel',()=>{pressedOutside=false;});
 dialog.addEventListener('close',()=>{pressedOutside=false;});
 dialog.addEventListener('click',event=>{
  const dismiss=pressedOutside&&outside(event);
  pressedOutside=false;
  if(dismiss)dialog.close();
 });
});
function syncAppUpdateUi(){
 if(!appDistribution?.store)return;
 $('#check-app-update').textContent=t('Microsoft Store’u aç','Open Microsoft Store');
 $('#release-status').textContent=t('Bu sürüm Microsoft Store üzerinden güncellenir. Güncellemeleri Store kitaplığından kontrol edebilirsin.','This edition is updated through Microsoft Store. Check for updates in the Store library.');
 $('#open-app-release').hidden=true;
}
async function refreshAppVersion(){if(native){const info=await api.appInfo();appDistribution=info;$('#about-version').textContent=info.version;$('#status-version').textContent='Zenith '+info.version;syncAppUpdateUi();}}
$('#check-app-update').onclick=async()=>{
 const button=$('#check-app-update'),status=$('#release-status');button.disabled=true;$('#open-app-release').hidden=true;
 try{requireNative();appDistribution=appDistribution||await api.appInfo();
  if(appDistribution.store){await api.openAppRelease();syncAppUpdateUi();return;}
  status.textContent=t('GitHub sürümleri kontrol ediliyor…','Checking GitHub releases…');
  const release=await api.checkAppUpdate();
  status.textContent=release.status==='available'?t('Yeni sürüm mevcut:','New version available:')+' '+release.latestVersion:release.status==='ahead'?t('Bu sürüm, yayımlanan son sürümden daha yeni.','This version is newer than the latest published release.'):t('Şu anda güncelleme yok. Güncel sürümü kullanıyorsun.','No updates right now. You are up to date.');
  $('#open-app-release').hidden=release.status!=='available';
 }catch(e){status.textContent=t('Güncelleme kontrol edilemedi. Bağlantını kontrol edip tekrar dene.','Could not check updates. Check your connection and try again.');}
 finally{button.disabled=false;}
};
$('#open-app-release').onclick=guarded(()=>api.openAppRelease());
$$('[data-external]').forEach(button=>button.onclick=guarded(()=>{requireNative();return api.openExternal(button.dataset.external);}));
