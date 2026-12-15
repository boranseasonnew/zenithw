'use strict';

// The contour is decoration. Only native download events drive the progress bar and dial.
const transferWaves = '<svg class="transfer-waves" viewBox="0 0 860 200" preserveAspectRatio="none" aria-hidden="true">'+
 Array.from({length:20},(_,i)=>`<path d="M-5 ${92+i*5} C160 ${10+i*7} 285 ${250-i*6} 478 ${146+i*2} S685 ${-28+i*9} 875 ${80+i*4}"/>`).join('')+'</svg>';

function prepareTransferUi(){
  Object.assign(paths,{
    video:'M3 5h18v14H3zM10 9l5 3-5 3z',
    audio:'M9 17V6l11-3v12M9 6v4l11-3M9 17a3 3 0 1 1-6 1 3 3 0 0 1 6-1m11-2a3 3 0 1 1-6 1 3 3 0 0 1 6-1',
    clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
    check:'M5 12l4 4L19 6',
    play:'M7 4l13 8-13 8z',
    speed:'M3 17a10 10 0 1 1 18 0M12 14l5-6M12 14h.01'
  });
  $('#thumb').onerror=()=>{if($('#thumb').getAttribute('src')!=='brand.png')$('#thumb').src='brand.png';};
  $('#empty-state').insertAdjacentHTML('afterbegin',transferWaves);
  $('.empty-emblem').innerHTML=icon('download');
}

function selectedOutput(){
  if(kind==='audio')return [selection?.label||settings.audioFormat?.toUpperCase()];
  return [selection?.label,settings.videoContainer?.toUpperCase()];
}
function updateSummary(){
  $('#format-summary').innerHTML=icon(kind)+selectedOutput().filter(Boolean).map(s=>'<b>'+esc(s)+'</b>').join('');
}
function transferCard(job,status,actions,stamp){
  const live=!job.done, busy=live&&(job.percent==null||(!job.percent&&job.phase!=='downloading'));
  const state=live?'active':job.failed?'failed':job.cancelled?'cancelled':'finished';
  const ext=job.files?.map(file=>String(file).match(/\.(mp4|mkv|mp3|webm|mov|m4a|wav|ogg|flac|aac|opus|avi|flv)$/i)?.[1]).find(Boolean);
  const tags=ext?[ext.toUpperCase()]:Array.isArray(job.output)?job.output:[];
  const type=job.kind==='audio'?'audio':'video';
  const cover=/^https:\/\//.test(job.thumbnail||'')?job.thumbnail:'brand.png';
  const percent=Math.max(0,Math.min(100,Math.floor(Number(job.percent)||0)));
  const detail=live?(job.detail||'').replace(status+' · ',''):job.detail||status;
  return `<article class="job ${state}${busy?' pending':''}" data-job="${esc(job.id)}" style="--amount:${percent}">
    ${live?transferWaves:''}
    <div class="cover-frame"><img class="job-cover" src="${esc(cover)}" alt="" loading="lazy" referrerpolicy="no-referrer">
      ${job.duration?'<time>'+esc(time(job.duration))+'</time>':''}
    </div>
    <div class="job-body">
      <div class="job-meta"><span class="job-state">${state==='finished'?icon('check'):'<i></i>'}<span>${esc(status)}</span></span>
      <span class="file-kind">${icon(type)}${esc(tr(type))}</span>
      ${tags.filter(Boolean).map(s=>'<b>'+esc(s)+'</b>').join('')}</div>
      <h3 title="${esc(job.title)}">${esc(job.title)}</h3>
      ${live?`<div class="progress"><progress aria-label="${esc(tr('navQueue'))}" max="100" ${busy?'':'value="'+percent+'"'}></progress></div>`:''}
      <div class="job-info">${live?'':icon('clock')+'<time>'+esc(stamp)+'</time>'}
        <p class="detail">${detail&&detail!==status?esc(detail):''}</p></div>
    </div>
    ${live?`<div class="dial"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="35"/><circle cx="40" cy="40" r="35" pathLength="100"/></svg>
      <span class="percent">${percent}%</span>${icon('download')}</div>`:''}
    <div class="job-actions">${actions}</div>
  </article>`;
}
function transferArrival(row,origin){
  row.scrollIntoView({block:'nearest'});
  if(settings.reducedMotion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  row.classList.add('just-started');
  const cover=row.querySelector('.job-cover'), end=cover.getBoundingClientRect();
  if(!origin.width||!end.width)return;
  const floating=cover.cloneNode();
  floating.loading='eager';
  floating.className='flying-cover';
  Object.assign(floating.style,{left:end.x+'px',top:end.y+'px',width:end.width+'px',height:end.height+'px'});
  document.body.append(floating);
  const from=`translate(${origin.x-end.x}px,${origin.y-end.y}px) scale(${origin.width/end.width},${origin.height/end.height})`;
  const motion=floating.animate([{transform:from},{transform:'none'}],{duration:490,easing:'cubic-bezier(.2,.8,.2,1)'});
  motion.finished.finally(()=>floating.remove());
}
