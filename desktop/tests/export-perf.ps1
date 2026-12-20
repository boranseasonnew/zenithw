param([Parameter(Mandatory)][string]$Source)
$ErrorActionPreference='Stop'
$bin=Join-Path $PSScriptRoot '../resources/bin'
$destination=Join-Path $env:TEMP ("zenith-bench-"+[guid]::NewGuid()+".mp4")
$timer=[Diagnostics.Stopwatch]::StartNew()
# Six seconds in, four seconds out. Match the editor's no-resize MP4 path.
$ffargs=@('-nostdin','-v','error','-n','-protocol_whitelist','file','-ss','1','-t','6','-threads:v','2','-filter_threads','2','-i',('"' + (Resolve-Path $Source).Path + '"'),'-map','0:V:0','-map','0:a:0?','-vf', '"select=''not(gte(t,2)*lt(t,4))'',setpts=''PTS-(gte(T,4)*2)/TB'',pad=ceil(iw/2)*2:ceil(ih/2)*2"', '-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-c:a','aac','-movflags','+faststart','-threads:v','4','-preset','veryfast','-x264-params','rc-lookahead=0:sync-lookahead=0:bframes=0:ref=1','-af','"asetnsamples=n=64:p=0,aselect=''not(gte(t,2)*lt(t,4))'',asetpts=N/SR/TB"',('"'+$destination+'"'))
try {
 $process=Start-Process (Join-Path $bin 'ffmpeg.exe') -WindowStyle Hidden -PassThru -ArgumentList $ffargs
 $max=0
 while(!$process.WaitForExit(100)){
  $process.Refresh()
  $max=[math]::Max([long]$max,$process.PrivateMemorySize64)
 }
 if($process.ExitCode -ne 0){throw "Export failed $($process.ExitCode)"}
 Write-Output "Seconds $($timer.Elapsed.TotalSeconds) peakPrivateMiB $([math]::Round($max/1MB))"
 & (Join-Path $bin 'ffprobe.exe') -v error -show_entries 'stream=codec_name,width,height,duration,nb_frames' -of json $destination
} finally {if(Test-Path -LiteralPath $destination){Remove-Item -LiteralPath $destination}}
