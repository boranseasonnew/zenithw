// Format extractor durations as whole-second m:ss strings for display.
export function formatMediaDuration(value){
  const seconds=Number(value);
  if(!Number.isFinite(seconds)||seconds<=0)return '';
  const totalSeconds=Math.floor(seconds);
  if(!totalSeconds)return '';
  return `${Math.floor(totalSeconds/60)}:${String(totalSeconds%60).padStart(2,'0')}`;
}
