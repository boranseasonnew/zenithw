'use strict';
let homeMode='video', editorReady;
const editOnFinish=new Set(), pendingEdits=[];
const homeModes=$$('.modes [data-mode]');
function setHomeMode(mode){
 homeMode=mode;
 $('#quick-kind').value=mode==='audio'?'audio':'video';
 $('#quick-kind').onchange();
 for(const button of homeModes)button.setAttribute('aria-pressed',String(button.dataset.mode===mode));
 syncQuickIndicators();
}
function updateHome(view,count){
 const root=document.body, form=$('.command-area');
 const previous=form.getBoundingClientRect();
 const changed=root.classList.toggle('landing',view==='downloads'&&!count);
 root.classList.toggle('past',view==='history');
 $('#past').setAttribute('aria-pressed',String(view==='history'));
 if(!changed&&previous.top>form.getBoundingClientRect().top+60&&animationsEnabled()){
  const delta=previous.top-form.getBoundingClientRect().top;
  form.animate([{transform:'translateY('+delta+'px)',opacity:.3},{transform:'none',opacity:1}],{duration:300,easing:'ease-out'});
 }
}
let openingEditor=false;
async function openEditor(id){
 if(openingEditor||$('#editor[open]'))return;
 openingEditor=true;
 try{
 editorReady??=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='editor.js';
  script.onload=resolve;
  script.onerror=()=>{editorReady=null;reject(Error('Studio'));};
  document.head.append(script);
 });
 await editorReady;
 await window.showEditor(id);
 }finally{openingEditor=false;}
}
function queueEdit(id){
 if(id)pendingEdits.push(id);
 if(!openingEditor&&pendingEdits.length&&!$('#editor')&&!$('dialog[open]'))guarded(()=>openEditor(pendingEdits.shift()))();
}
document.addEventListener('close',()=>queueEdit(),true);
$('#edit-launch').onclick=guarded(()=>openEditor());
$('#past').onclick=()=>{$('#search').value='';switchTab(tab==='history'?'downloads':'history');};
$('#batch').onclick=()=>{$('#bulk-kind').value=homeMode;$('#bulk-open').click();};
$('#download-playlist').addEventListener('change',()=>$('#after-label').hidden=kind==='audio'||$('#download-playlist').checked);
for(const button of homeModes)button.onclick=()=>setHomeMode(button.dataset.mode);
function homeCopy(){
 const label=(trText,enText)=>!settings.language||settings.language==='tr'?trText:t(trText,enText);
 $('#past span:last-child').textContent=tr('navHistory');
 $('#edit-launch span:last-child').textContent=label('Stüdyo','Studio');
 $('#batch span:last-child').textContent=label('Çoklu indirme','Bulk download');
 $('#after-label span').textContent=label('İndirdikten sonra Stüdyo’da aç','Open in Studio after download');
 $('#bulk-kind option[value=silent]').textContent=label('Sessiz','Silent');
 $('#paste').dataset.label=label('Yapıştır','Paste');
 ['Otomatik','Ses','Sessiz'].forEach((key,i)=>homeModes[i].textContent=label(key,['Auto','Audio','Silent'][i]));
}
new MutationObserver(homeCopy).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
homeCopy();
const hat=$('.brand .hat');
if(hat){
 const copy=hat.cloneNode(true);
 copy.querySelector('defs').remove();
 $('.home-logo').append(copy);
}
const ridges=Array.from({length:15},(_,i)=>{
 const peak=118+Math.sin(i*.6)*14, slope=70+i*4;
 return `<path d="M-5 ${92+i*5} Q55 ${90+i*3} ${peak} ${40+i*5} Q${peak+9} ${34+i*5} 180 ${slope} Q220 ${84+i*5} 235 ${slope+10} Q310 ${136+i*3} 465 158 M535 158 Q700 ${124+i*4} 765 ${slope+4} Q795 ${80+i*6} ${1000-peak} ${30+i*5} Q${1010-peak} ${24+i*5} 1005 ${64+i*6}"/>`;
}).join('');
$('.workspace').insertAdjacentHTML('beforebegin','<svg class="ridges" viewBox="0 0 1000 150" preserveAspectRatio="none" aria-hidden="true">'+ridges+'</svg>');
$('.wordmark').before($('#library-scene'));
updateHome(tab,jobs.size);
