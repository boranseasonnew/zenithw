'use strict';
// Loaded on the first Studio visit only.
window.showEditor=async function(id){
 const dialog=document.createElement('dialog');
 dialog.id='editor';
 const label=(a,b)=>settings.language==='tr'?a:t(a,b);
 const trn=(a,b)=>esc(label(a,b));
 dialog.innerHTML=`<header><button data-return aria-label="${trn('Geri','Back')}">←</button>
 <strong>${trn('Stüdyo','Studio')}</strong><small></small>
 <button data-tools>${trn('Medya araçları','Media tools')}</button>
 <button data-pick>${trn('Dosya aç','Open file')}</button>
 <button class="primary" data-save disabled>${trn('Dışa aktar','Export')} · MP4</button></header>
 <section><video playsinline crossorigin="anonymous" preload="auto"></video><div class="frame" hidden></div>
 <button class="primary" data-empty>${trn('Video seç','Choose video')}</button></section>
 <output></output>
 <div class="controls" hidden>
 <div class="transport"><button data-play aria-label="${trn('Oynat','Play')}">▶</button><time></time>
 <input type="range" name="seek" min="0" step=".01" aria-label="${trn('Konum','Position')}">
 <button data-undo disabled title="Ctrl+Z" aria-label="${trn('Geri al','Undo')}">↶</button>
 <button data-redo disabled title="Ctrl+Y" aria-label="${trn('Yinele','Redo')}">↷</button>
 <button data-cut disabled>${trn('Seçimi sil','Remove selection')}</button>
 <button data-frame>${trn('Kare al','Save frame')}</button></div>
 <div class="adjust">
 <label>${trn('Başlangıç','Start')} <input type="number" name="from" min="0" step=".01"> s</label>
 <label>${trn('Bitiş','End')} <input type="number" name="to" min="0" step=".01"> s</label>
 <label>${trn('Kadraj','Crop')} <select name="ratio"><option value="original">${trn('Orijinal','Original')}</option><option>9:16</option><option>16:9</option><option>1:1</option><option>4:5</option></select></label>
 <label>${trn('Ses','Volume')} <input name="volume" type="range" min="0" max="1" step=".01" value="1"></label>
 <label>${trn('Hız','Speed')} <select name="speed"><option>0.5</option><option>0.75</option><option selected>1</option><option>1.25</option><option>1.5</option><option>2</option></select>×</label>
 </div>
 <div class="film"><canvas width="900" height="54"></canvas><i></i><div class="gaps"></div><b class="cursor"></b>
 <input type="range" name="start" min="0" step=".01" aria-label="${trn('Başlangıç','Start')}">
 <input type="range" name="end" min="0" step=".01" aria-label="${trn('Bitiş','End')}"></div>
 <canvas class="wave" width="1024" height="28" hidden></canvas><div class="summary"></div></div>`;
 document.body.append(dialog);
 const q=s=>dialog.querySelector(s), field=key=>q('[name="'+key+'"]');
 const v=q('video'), frame=q('.frame'), status=q('output'), save=q('[data-save]');
 let source,thumb,thumbTimer,playTimer,busy=false,x=.5,y=.5,limit=0,drag=null;
 function stopThumbnails(){
  clearTimeout(thumbTimer);
  if(!thumb)return;
  thumb.onloadedmetadata=thumb.onseeked=thumb.onerror=null;
  thumb.removeAttribute('src');thumb.load();thumb=null;
 }
 function release(){
  stopThumbnails();clearTimeout(playTimer);
  limit=0;drag=null;large=false;painted.clear();wave.hidden=true;delete wave.dataset.ready;
  cuts=[];current=null;undo.length=redo.length=0;frame.hidden=true;
  v.pause();v.removeAttribute('src');v.load();
  const closing=source?api.closeSource(source.token).catch(e=>toast(errorText(e))):null;
  source=null;
  q('canvas').getContext('2d').clearRect(0,0,900,54);
  return closing;
 }
 const undo=[],redo=[];
 let cuts=[],current,large=false,painted=new Set();
 const wave=q('.wave');
 function snapshot(){
  return {start:num('start'),end:num('end'),speed:+field('speed').value,volume:num('volume'),
   ratio:field('ratio').value,x,y,cuts};
 }
 // Selections bound the export. A removal turns the selected interval into a gap.
 function plan(){
  let {start,end}=snapshot();
  const inside=[];
  for(const [a,b] of cuts){
   if(b<=start||a>=end)continue;
   if(a<=start)start=b;
   else if(b>=end)end=a;
   else inside.push([a,b]);
  }
  return {start,end,cuts:inside,duration:end-start-inside.reduce((n,[a,b])=>n+b-a,0)};
 }
 function refresh(){
  if(!limit||busy)return;
  const result=plan();
  save.disabled=result.duration<.049;
  q('[data-undo]').disabled=!undo.length;
  q('[data-redo]').disabled=!redo.length;
  q('[data-cut]').disabled=save.disabled||cuts.length>=32||num('start')<.05||num('end')>limit-.05;
  q('.summary').textContent=label('Çıktı','Output')+' · '+(Math.max(0,result.duration)/+field('speed').value).toFixed(2)+' s'+(cuts.length?' · '+cuts.length+' '+label('kesim','cuts'):'');
  const copy=/\.mp4$/i.test(source.path)&&result.start===0&&result.end===limit&&!result.cuts.length&&field('ratio').value==='original'&&+field('speed').value===1;
  q('.summary').textContent+=' · '+(copy
   ?(num('volume')>0&&num('volume')<1?label('Yalnızca ses kodlanacak','Only audio will be encoded'):label('Yeniden kodlama yok','No re-encoding'))
   :label('Görüntü yeniden kodlanacak','Video will be encoded'));
  q('.gaps').innerHTML=cuts.map(([a,b])=>'<span class="gap" style="left:'+100*a/limit+'%;width:'+100*(b-a)/limit+'%"></span>').join('');
 }
 function remember(){
  if(!limit||busy)return;
  const next=snapshot();
  if(JSON.stringify(next)===JSON.stringify(current))return;
  if(current)undo.push(current);
  if(undo.length>60)undo.shift();
  current=next;redo.length=0;refresh();
 }
 function restore(stack,dest){
  if(!stack.length||busy)return;
  v.pause();dest.push(current);current=stack.pop();
  const s=current;cuts=s.cuts;x=s.x;y=s.y;
  range(s.start,s.end);field('speed').value=s.speed;v.playbackRate=s.speed;
  field('volume').value=v.volume=s.volume;field('ratio').value=s.ratio;
  v.currentTime=s.start;layout();refresh();
 }
 q('[data-undo]').onclick=()=>restore(undo,redo);
 q('[data-redo]').onclick=()=>restore(redo,undo);
 q('[data-cut]').onclick=()=>{
  const start=num('start'),end=num('end');
  const merged=[];
  for(const [a,b] of [...cuts,[start,end]].sort((a,b)=>a[0]-b[0])){
   const last=merged.at(-1);
   if(last&&last[1]>=a)last[1]=Math.max(b,last[1]);
   else merged.push([a,b]);
  }
  cuts=merged;range(0,limit);v.pause();v.currentTime=Math.max(0,start-1);remember();
 };
 dialog.addEventListener('change',e=>{if(e.target.name!=='seek')remember()});
 dialog.onkeydown=e=>{
  if(!(e.ctrlKey||e.metaKey)||e.target.type==='number')return;
  const key=e.key.toLowerCase();
  if(key==='z'||key==='y'){e.preventDefault();q(key==='y'||e.shiftKey?'[data-redo]':'[data-undo]').click();}
 };
 async function drawWave(token){
  try{
   const peaks=await api.waveform(token);
   if(!peaks.length||source?.token!==token)return;
   const ctx=wave.getContext('2d'),max=Math.max(.01,...peaks);
   ctx.clearRect(0,0,1024,28);ctx.fillStyle=getComputedStyle(dialog).getPropertyValue('--accent').trim();
   peaks.forEach((p,i)=>{const h=Math.max(1,p/max*28);ctx.fillRect(i*1024/peaks.length,14-h/2,1024/peaks.length,h)});
   wave.hidden=false;wave.dataset.ready='true';
  }catch{if(source?.token===token)wave.hidden=true;}
 }
 const resize=new ResizeObserver(layout);
 resize.observe(v);
 dialog.oncancel=e=>{if(busy)e.preventDefault();};
 dialog.onclose=async()=>{resize.disconnect();await release();dialog.remove();queueEdit();};
 q('[data-return]').onclick=()=>dialog.close();
 q('[data-tools]').onclick=()=>{v.pause();$('#studio-open').click();};
 function layout(){
  if(!v.videoWidth||!limit)return;
  const scale=Math.min(v.clientWidth/v.videoWidth,v.clientHeight/v.videoHeight);
  const w=v.videoWidth*scale,h=v.videoHeight*scale;
  const [a,b]=field('ratio').value.split(':').map(Number);
  const cw=b?Math.min(w,h*a/b):w,ch=b?Math.min(h,w*b/a):h;
  frame.hidden=!b;
  Object.assign(frame.style,{width:cw+'px',height:ch+'px',left:((v.clientWidth-w)/2+x*(w-cw))+'px',top:((v.clientHeight-h)/2+y*(h-ch))+'px'});
  return [w-cw,h-ch];
 }
 frame.onpointerdown=e=>{if(!limit||busy)return;frame.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,x,y,...layout()];};
 frame.onlostpointercapture=()=>{drag=null;remember();};
 frame.onpointermove=e=>{
  if(!drag)return;
  const [left,top,ox,oy,dx,dy]=drag;
  if(dx>1)x=Math.max(0,Math.min(1,ox+(e.clientX-left)/dx));
  if(dy>1)y=Math.max(0,Math.min(1,oy+(e.clientY-top)/dy));
  layout();
 };
 field('ratio').onchange=()=>{x=y=.5;layout();};
 // Reuse the player's decoded frames for high-resolution media.
 function paintPreview(){
  if(!large||!limit||v.readyState<2||v.seeking)return;
  const i=Math.min(9,Math.floor(v.currentTime*10/limit));
  if(painted.has(i))return;
  const w=v.videoWidth,h=v.videoHeight,scale=Math.max(90/w,54/h);
  q('canvas').getContext('2d').drawImage(v,(w-90/scale)/2,(h-54/scale)/2,90/scale,54/scale,i*90,0,90,54);
  painted.add(i);
 }
 v.onloadeddata=paintPreview;
 function thumbnails(){
  large=v.videoWidth*v.videoHeight>2073600;
  if(large){paintPreview();return;}
  const canvas=q('canvas'),ctx=canvas.getContext('2d'),clip=document.createElement('video');
  stopThumbnails();thumb=clip;clip.muted=true;clip.preload='metadata';
  clip.onerror=stopThumbnails;
  let index=0;
  const next=()=>{if(thumb!==clip)return;if(busy){thumbTimer=setTimeout(next,250);return;}clip.currentTime=(index+.5)*limit/10;};
  clip.onloadedmetadata=next;
  clip.onseeked=()=>{
   if(thumb!==clip)return;
   const w=clip.videoWidth,h=clip.videoHeight,scale=Math.max(90/w,54/h);
   ctx.drawImage(clip,(w-90/scale)/2,(h-54/scale)/2,90/scale,54/scale,index*90,0,90,54);
   if(++index<10)thumbTimer=setTimeout(next,75);
   else stopThumbnails();
  };
  clip.src=v.src;
 }
 const num=key=>field(key).valueAsNumber;
 function range(start,end){
  for(const key of ['from','start'])field(key).value=start;
  for(const key of ['to','end'])field(key).value=end;
  // Leave one handle on either side so a short clip can still be expanded.
  const inset=fraction=>'calc('+fraction*100+'% + '+(12-24*fraction)+'px)';
  q('.film i').style.left=inset(start/limit);
  q('.film i').style.right=inset(1-end/limit);
 }
 for(const key of ['start','end','from','to']){
  const update=()=>{
   const atStart=['start','from'].includes(key);
   const pos=Number.isFinite(num(key))?num(key):num(atStart?'start':'end');
   const start=atStart?Math.max(0,Math.min(pos,num('end')-.05)):num('start');
   const end=atStart?num('end'):Math.min(limit,Math.max(pos,start+.05));
   range(+start.toFixed(2),+end.toFixed(2));v.pause();v.currentTime=atStart?start:end;refresh();
  };
  field(key)[field(key).type==='range'?'oninput':'onchange']=update;
 }
 field('seek').oninput=()=>{v.pause();v.currentTime=num('seek');};
 field('speed').onchange=()=>v.playbackRate=+field('speed').value;
 field('volume').oninput=()=>{v.volume=num('volume');refresh();};
 q('[data-play]').onclick=guarded(async()=>{
  if(!limit||plan().duration<.049)return;
  if(!v.paused)return v.pause();
  if(v.currentTime>=num('end')-.01||v.currentTime<num('start'))v.currentTime=num('start');
  await v.play();
 });
 v.onplay=()=>q('[data-play]').textContent='Ⅱ';
 v.onpause=()=>{clearTimeout(playTimer);q('[data-play]').textContent='▶';};
 function scheduleStop(){
  clearTimeout(playTimer);
  if(!limit||v.paused||v.seeking)return;
  if(v.currentTime>=num('end')){v.pause();v.currentTime=num('end');return;}
  const next=cuts.find(([a,b])=>b>v.currentTime&&a<num('end'));
  if(next&&next[0]<=v.currentTime+.001){
   if(next[1]>=num('end'))v.pause();
   v.currentTime=Math.min(num('end'),next[1]);return;
  }
  const remaining=(next?next[0]:num('end'))-v.currentTime;
  if(remaining<=0){v.pause();if(v.currentTime>num('end'))v.currentTime=num('end');}
  else playTimer=setTimeout(scheduleStop,Math.max(10,remaining*1000/v.playbackRate));
 }
 v.onplaying=v.onratechange=v.onseeked=scheduleStop;
 v.ontimeupdate=()=>{
  field('seek').value=v.currentTime;
  if(limit){q('.cursor').style.left=v.currentTime/limit*100+'%';paintPreview();}
  q('time').textContent=time(Math.floor(v.currentTime))+' / '+time(Math.floor(limit));
  if(!v.paused&&v.currentTime>=num('end'))scheduleStop();
 };
 v.onloadedmetadata=()=>{
  if(!source||limit)return;
  if(!Number.isFinite(v.duration)||v.duration<.05||v.duration>604800||!v.videoWidth)return v.onerror();
  limit=Math.floor(v.duration*100+1e-7)/100;
  for(const key of ['start','end','from','to','seek'])field(key).max=limit;
  range(0,limit);save.disabled=false;q('.controls').hidden=false;
  current=snapshot();refresh();v.ontimeupdate();layout();thumbnails();drawWave(source.token);
 };
 v.onerror=()=>{
  if(!source)return;
  release();
  status.textContent=label('Önizleme desteklenmiyor. Medya araçlarından MP4’e dönüştürebilirsin.','Unsupported preview. Convert to MP4 in Media tools.');
  save.disabled=true;q('.controls').hidden=true;q('[data-empty]').hidden=false;
 };
 async function pick(historyId){
  requireNative();
  const selected=await api.editorSource(historyId||null);
  if(!selected)return;
  if(!dialog.open)return api.closeSource(selected.token);
  release();source=selected;limit=0;
  q('small').textContent=selected.path.split(/[\\/]/).pop();
  q('[data-empty]').hidden=true;save.disabled=true;q('.controls').hidden=true;
  status.textContent='';frame.hidden=true;x=y=.5;
  field('ratio').value='original';field('volume').value=v.volume=1;field('speed').value='1';v.playbackRate=1;
  v.src=window.__TAURI__.core.convertFileSrc(source.token,'zenpreview');
 }
 q('[data-empty]').onclick=q('[data-pick]').onclick=guarded(()=>pick());
 async function publish(mode,format,data){
  if(busy)return;
  v.pause();busy=true;status.textContent=label('Dışa aktarılıyor…','Exporting…');
  const controls=dialog.querySelectorAll('button,input,select');
  controls.forEach(el=>el.disabled=true);
  try{
   const path=await api.exportMedia(mode,format,data);
   status.textContent=path?tr('saved')+' · '+path:'';
  }catch(e){status.textContent=errorText(e);}
  finally{busy=false;controls.forEach(el=>el.disabled=false);save.disabled=!limit;refresh();}
 }
 save.onclick=()=>publish('edit','mp4',{token:source.token,sourceEnd:limit,...snapshot(),...plan()});
 q('[data-frame]').onclick=guarded(()=>{
  const canvas=document.createElement('canvas');
  if(v.readyState<2||v.seeking){status.textContent=label('Kare henüz hazır değil.','Frame is not ready yet.');return;}
  const w=v.videoWidth,h=v.videoHeight,[a,b]=field('ratio').value.split(':').map(Number);
  canvas.width=b?Math.round(Math.min(w,h*a/b)):w;
  canvas.height=b?Math.round(Math.min(h,w*b/a)):h;
  canvas.getContext('2d').drawImage(v,-Math.round(x*(w-canvas.width)),-Math.round(y*(h-canvas.height)));
  const data=canvas.toDataURL().split(',')[1];
  canvas.width=canvas.height=0;
  return publish('image','png',data);
 });
 dialog.showModal();
 if(id)await guarded(()=>pick(id))();
};
