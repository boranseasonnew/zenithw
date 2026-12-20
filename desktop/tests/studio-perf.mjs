// Run native-smoke with ZENITH_STUDIO_FIXTURE pointing to a local clip >= 12s.
import {spawn} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';
import assert from 'node:assert/strict';
import {cpus} from 'node:os';
export async function benchmark({evaluate,request,until,pid}){
 const monitor=spawn('powershell.exe',['-NoProfile','-NonInteractive','-Command',`
 $ids=@(${pid})
 $clock=[Diagnostics.Stopwatch]::StartNew()
 for($i=0;$i -lt 180;$i++){
   if($i%4 -eq 0){
     $list=Get-CimInstance Win32_Process -Property ProcessId,ParentProcessId
     1..4|ForEach-Object {$ids+=@($list|Where-Object {$ids -contains $_.ParentProcessId -and $ids -notcontains $_.ProcessId}|ForEach-Object {$_.ProcessId})}
   }
   $p=Get-Process -Id $ids -ErrorAction SilentlyContinue
   if(!$p){break}
   Write-Output (@{ms=$clock.ElapsedMilliseconds;mb=[math]::Round(($p|Measure-Object PrivateMemorySize64 -Sum).Sum/1MB);cpu=($p|Measure-Object CPU -Sum).Sum;count=$p.Count}|ConvertTo-Json -Compress)
   Start-Sleep -Milliseconds 300
 }`],{windowsHide:true});
 let samples=[],raw='';
 monitor.stdout.on('data',chunk=>{raw+=chunk;let lines=raw.split('\n');raw=lines.pop();for(const line of lines)samples.push(JSON.parse(line));});
 monitor.stderr.pipe(process.stderr);
 try{
  await until(()=>samples.length>=3,'memory sampler');
  const idle=samples.at(-1);
  const video='document.querySelector("#editor video")';
  const opened=await evaluate(`(async()=>{
   const t=performance.now();await openEditor('bench');
   const v=${video}; if(v.readyState<2)await new Promise((ok,fail)=>{v.addEventListener('loadeddata',ok,{once:true});v.addEventListener('error',()=>fail(Error('preview')),{once:true})});
   return {firstMs:Math.round(performance.now()-t),resolution:[v.videoWidth,v.videoHeight],duration:v.duration}
  })()`);
  const quality=await evaluate(`(async()=>{
   const v=${video};v.muted=true;
   const before=v.getVideoPlaybackQuality();await v.play();
   await new Promise(ok=>setTimeout(ok,8000));v.pause();
   const after=v.getVideoPlaybackQuality();
   return {played:v.currentTime,frames:after.totalVideoFrames-before.totalVideoFrames,dropped:after.droppedVideoFrames-before.droppedVideoFrames}
  })()`);
  const play=samples.at(-1);
  const peak=Math.max(...samples.map(s=>s.mb));
  const seeks=await evaluate(`(async()=>{
   const v=${video};const list=[];
   for(const p of [.8,.2,.65,.4,.9]){const t=performance.now();await new Promise(ok=>{v.addEventListener('seeked',ok,{once:true});v.currentTime=v.duration*p});list.push(Math.round(performance.now()-t))}
   return list
  })()`);
  console.log(JSON.stringify({opened,quality,seeks,idle,play,peak,avgCpuPct:Math.round((play.cpu-idle.cpu)*100000/(play.ms-idle.ms)/cpus().length),cpu:cpus()[0].model,threads:cpus().length}));
  assert.ok(quality.played>6);
  if(await evaluate('!!document.querySelector("#editor [data-cut]")')){
   await until(()=>evaluate('!!document.querySelector("#editor .wave[data-ready]")'),'waveform');
   assert.deepEqual(await evaluate(`(()=>{
    const d=document.querySelector('#editor'),act=s=>d.querySelector(s).click();
    for(const [name,value] of [['from',2],['to',4]]){const f=d.querySelector('[name='+name+']');f.value=value;f.dispatchEvent(new Event('change',{bubbles:true}))}
    act('[data-cut]');const count=()=>d.querySelectorAll('.gap').length;const a=count();act('[data-undo]');const b=count();act('[data-redo]');return [a,b,count()]
   })()`),[1,0,1]);
   await evaluate('document.querySelector("#editor [data-play]").click();true');
   await delay(2800);
   assert.ok(await evaluate('document.querySelector("#editor video").currentTime>=4'), 'preview skips the removed interval');
   console.log('PASS waveform, cut, undo, redo, preview skip');
  }
  await evaluate('document.querySelector("#editor").close();true');
  await delay(6500);
  console.log('closed',samples.at(-1));
  for(let round=1;round<=5;round++){
   await evaluate("openEditor('bench')");
   await until(()=>evaluate('document.querySelector("#editor video")?.readyState>=2'),'open again');
   await evaluate('document.querySelector("#editor video").play()');
   await delay(1200);
   await evaluate('document.querySelector("#editor").close();true');
   await delay(6500);
   console.log('closed again',round,samples.at(-1));
  }
 }finally{monitor.kill()}
}
