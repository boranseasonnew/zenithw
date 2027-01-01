// ZenithW progress; built into the existing classic-script entry point.
import {syncDownloadCompanion} from './rezero.mjs';
import {isYT,resetPhonePreview} from './input.mjs';
import {t} from './language.mjs';
import {S, activeDownloadProfile, getPlatformName, profileNameKey} from './settings.mjs';
import {state} from './state.mjs';
import {openOverlay, safeThumbHtml} from './ui.mjs';
import {formatMediaDuration} from './duration.mjs';


// ── DL MODAL ─────────────────────────────────────────
export function openDlModal(){
  if(!state.videoInfo.url)return;
  resetPhonePreview();
  const names={tiktok:'TikTok',youtube:'YouTube',instagram:'Instagram',twitter:'X',soundcloud:'SoundCloud'};
  document.getElementById('dlPlatform').textContent=names[getPlatformName(state.videoInfo.url)]||'';
  const th=document.getElementById('dlThumb');th.innerHTML=safeThumbHtml(state.videoInfo.thumbnail,'');
  const poster=th.querySelector('img');
  if(poster){
    poster.alt='';
    poster.addEventListener('error',()=>poster.remove(),{once:true});
  }
  document.getElementById('dlVTitle').textContent=state.videoInfo.title||'video';
  const duration=formatMediaDuration(state.videoInfo.duration);
  document.getElementById('dlVMeta').textContent=[state.videoInfo.uploader,duration].filter(Boolean).join(' · ');
  const durationBadge=document.getElementById('dlDurationBadge');
  if(durationBadge){durationBadge.textContent=duration;durationBadge.hidden=!duration;}
  const progressTitle=document.getElementById('dlProgressTitle');
  if(progressTitle)progressTitle.textContent=t('dlProgressTitle');
  document.getElementById('dlAnalysisTitle').textContent=t('dlAnalysisTitle');
  document.getElementById('dlAnalysisDesc').textContent=t('dlAnalysisDesc');
  document.getElementById('dlThumbActionTxt').textContent=t('dlThumbActionTxt');
  const settingsLink=document.querySelector('.dl-settings-link');
  if(settingsLink)settingsLink.href=state.DL_MODE==='audio'?'/settings#audio':'/settings#video';
  document.getElementById('dlSettingsTxt').textContent=t('dlSettingsTxt');
  renderDownloadPlan();
  resetProgress();openOverlay('dlOverlay');
}


export function progressMediaMeta(metrics={}){
  const platform=getPlatformName(state.videoInfo.url||'')||'Media';
  const format=(state.DL_MODE==='audio'?(S.afmt||'mp3'):(S.vfmt||'mp4')).toUpperCase();
  let quality='';
  if(state.DL_MODE==='audio')quality=(S.audioQ||'192')+' kbps';
  else if(metrics.actual_height)quality=metrics.actual_height+'p';
  else quality=(S.quality==='9999'?'MAX':(S.quality||'1080')+'p');
  return [platform,quality,format].filter(Boolean).join(' · ');
}


export function renderDownloadPlan(){
  const card=document.getElementById('dlPlanCard');
  if(!card)return;
  const isAudio=state.DL_MODE==='audio';
  const label=document.getElementById('dlPlanLabel'),title=document.getElementById('dlPlanTitle'),text=document.getElementById('dlPlanText');
  if(label)label.textContent=t(isAudio?'dlPlanAudio':'dlPlanVideo');
  const profile=activeDownloadProfile();
  if(title)title.textContent=isAudio?'':profile==='custom'?t('profileCustom'):t(profileNameKey(profile));
  if(!text)return;
  const quality=S.quality==='9999'?'MAX':(S.quality||'1080')+'p';
  const adaptive=!isAudio&&S.youtubeAdaptiveQuality&&isYT(state.videoInfo.url||'');
  const specs=isAudio?[(S.afmt||'mp3').toUpperCase(),(S.audioQ||'192')+' kbps']:
    [quality,(S.codec||'h264').toUpperCase(),(S.vfmt||'mp4').toUpperCase()];
  const summary=document.createElement('b');
  for(const spec of specs){
    const part=document.createElement('span');
    part.textContent=spec;
    summary.append(part);
  }
  text.replaceChildren(summary,adaptive?t('dlPlanAdaptive'):t('dlPlanFallback'));
}


export function formatProgressBytes(bytes){
  const value=Number(bytes||0);
  if(!Number.isFinite(value)||value<=0)return '';
  return (value/1024/1024).toFixed(value<10*1024*1024?1:0)+' MB';
}


function updateTrack(pct){
  const fill=document.getElementById('dlBarFill');
  const track=fill.parentElement;
  if(!track)return;
  let journey=track.querySelector('.dl-journey');
  if(!journey){
    track.setAttribute('role','progressbar');
    track.setAttribute('aria-labelledby','dlProgLabel');
    journey=document.createElement('span');
    journey.className='dl-journey';
    journey.setAttribute('aria-hidden','true');
    const marker=document.createElement('span');
    marker.className='dl-traveller';
    for(let i=0;i<4;i++)marker.append(document.createElement('i'));
    journey.append(marker);
    track.append(journey);
  }
  syncDownloadCompanion(journey);
  if(track.getAttribute('aria-valuenow')===String(pct))return;
  track.setAttribute('aria-valuenow',String(pct));
  fill.style.transform='scaleX('+pct/100+')';
  journey.style.transform='translateX('+pct+'%)';
  journey.style.setProperty('--roll',pct*14+'deg');
}

export function setProgress(pct,label,speed,done,metrics={}){
  pct=Math.max(0,Math.min(100,Math.round(Number(pct)||0)));
  const sheet=document.querySelector('.dl-modal-sheet');
  if(sheet&&!sheet.classList.contains('progress-active')){
    resetPhonePreview();
    sheet.classList.add('progress-active');
  }
  document.getElementById('dlProgWrap').classList.add('show');
  updateTrack(pct);
  document.getElementById('dlProgPct').textContent=pct+'%';
  document.getElementById('dlProgLabel').textContent=label;
  const progressMeta=document.getElementById('dlProgressMeta');
  if(progressMeta)progressMeta.textContent=progressMediaMeta(metrics);
  const eta=String(metrics.eta||'').trim();
  document.getElementById('dlProgSpeed').textContent=[speed,eta].filter(Boolean).join(' · ');
  const current=document.getElementById('dlProgCurrent'),total=document.getElementById('dlProgTotal');
  if(current)current.textContent=formatProgressBytes(metrics.downloaded_bytes)||'0 MB';
  if(total)total.textContent=formatProgressBytes(metrics.total_bytes)||'';
  const badge=document.getElementById('dlQualityBadge');
  if(badge&&metrics.actual_height){
    const dimensions=(metrics.actual_width?metrics.actual_width+' × ':'')+metrics.actual_height;
    badge.textContent=(metrics.quality_verified?t('dlQualityVerified'):'Selected quality')+': '+dimensions;
    badge.hidden=false;
    badge.classList.toggle('unverified',metrics.quality_verified===false);
  }
  if(done){document.getElementById('dlProgIcon').classList.add('done');document.getElementById('dlProgIcon').innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5" stroke-linecap="round" stroke-linejoin="round"/></svg>';document.getElementById('dlCancel').classList.remove('vis');}
}


export function resetProgress(){
  document.querySelector('.dl-modal-sheet')?.classList.remove('progress-active');
  document.getElementById('dlProgWrap').classList.remove('show');
  updateTrack(0);
  document.getElementById('dlProgPct').textContent='0%';
  document.getElementById('dlProgLabel').textContent='';
  const progressMeta=document.getElementById('dlProgressMeta');
  if(progressMeta)progressMeta.textContent=progressMediaMeta();
  document.getElementById('dlProgSpeed').textContent='';
  const current=document.getElementById('dlProgCurrent'),total=document.getElementById('dlProgTotal'),badge=document.getElementById('dlQualityBadge');
  if(current)current.textContent='0 MB';
  if(total)total.textContent='';
  if(badge){badge.hidden=true;badge.textContent='';badge.classList.remove('unverified');}
  document.getElementById('dlProgIcon').classList.remove('done');
  document.getElementById('dlProgIcon').innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v13M5 16l7 5 7-5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.getElementById('dlBtn').disabled=false;
  const dbt=document.getElementById('dlBtnTxt');if(dbt)dbt.textContent=t('dlBtn');
  document.getElementById('dlCancel').classList.remove('vis');
  document.getElementById('dlCancel').disabled=false;
}
