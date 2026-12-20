'use strict';
// Use only frequent border colors. A connected flood protects isolated foreground
// details even if they are the same color as the background.
self.onmessage=({data:{pixels,width:w,height:h,tolerance}})=>{
 const size=w*h, colors=new Map();
 const border=[];
 for(let x=0;x<w;x++)border.push(x,(h-1)*w+x);
 for(let y=1;y<h-1;y++)border.push(y*w,y*w+w-1);
 for(const p of border){
  const i=p*4;
  if(pixels[i+3]<128)continue;
  const key=(pixels[i]>>4)*256+(pixels[i+1]>>4)*16+(pixels[i+2]>>4);
  const bin=colors.get(key)||[0,0,0,0];
  bin[0]++;for(let c=0;c<3;c++)bin[c+1]+=pixels[i+c];
  colors.set(key,bin);
 }
 const palette=[...colors.values()].sort((a,b)=>b[0]-a[0]).slice(0,6)
  .filter(([count])=>count>=border.length*.035)
  .map(([n,r,g,b])=>[r/n,g/n,b/n]);
 const queue=new Uint32Array(size), seen=new Uint8Array(size);
 let first=0,last=0,removed=0;
 function visit(p){
  if(seen[p])return;
  seen[p]=1;
  const i=4*p;
  let distance=Infinity;
  for(const [r,g,b] of palette){
   distance=Math.min(distance,(pixels[i]-r)**2+(pixels[i+1]-g)**2+(pixels[i+2]-b)**2);
  }
  if(pixels[i+3]&&distance>tolerance*tolerance)return;
  if(pixels[i+3])removed++;
  seen[p]=2;queue[last++]=p;
 }
 for(const p of border)visit(p);
 while(first<last){
  const p=queue[first++],x=p%w;
  if(x)visit(p-1);
  if(x<w-1)visit(p+1);
  if(p>=w)visit(p-w);
  if(p<size-w)visit(p+w);
 }
 for(let p=0;p<size;p++)pixels[p*4+3]=seen[p]===2?0:255;
 self.postMessage({pixels,removed},[pixels.buffer]);
};
