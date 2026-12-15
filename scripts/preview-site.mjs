// Local-only preview, including the same Pages middleware used in production.
import http from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { onRequest } from '../functions/_middleware.js';
const frontend=fileURLToPath(new URL('../frontend/',import.meta.url));
const port=Number(process.env.PORT || 8770);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.wasm':'application/wasm','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.xml':'application/xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.mp4':'video/mp4','.webm':'video/webm','.ico':'image/x-icon','.woff2':'font/woff2','.txt':'text/plain'};
function asset(url, method='GET', range=null) {
 const pathname=decodeURIComponent(url.pathname);
 const raw=resolve(frontend,'.'+pathname);
 if(raw!==resolve(frontend)&&!raw.startsWith(resolve(frontend)+sep))return new Response(null,{status:400});
 let file=raw;
 if(pathname.endsWith('.html')) {
  const destination=new URL(url);destination.pathname=pathname.replace(/index\.html$/,'').replace(/\.html$/,'');
  return new Response(null,{status:301,headers:{Location:destination.href}});
 }
 // Pages resolves a clean HTML route ahead of a same-name archive directory.
 if(existsSync(file+'.html'))file+='.html';
 if(existsSync(file)&&statSync(file).isDirectory()) {
  if(!pathname.endsWith('/')) { const dest=new URL(url);dest.pathname+='/';return new Response(null,{status:301,headers:{Location:dest.href}}); }
  file=resolve(file,'index.html');
 } else if(!existsSync(file)&&existsSync(file+'.html'))file+='.html';
 const found=existsSync(file)&&statSync(file).isFile();
 if(!found)file=resolve(frontend,'404.html');
 const headers={'Content-Type':types[extname(file)] || 'application/octet-stream'};
 if(found && headers['Content-Type'].startsWith('video/')){
  const size=statSync(file).size;
  headers['Accept-Ranges']='bytes';
  const match=/^bytes=([0-9]*)-([0-9]*)$/.exec(range||'');
  if(match&&(match[1]||match[2])){
   const start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]));
   const end=match[1]&&match[2]?Math.min(size-1,Number(match[2])):size-1;
   if(start>end||start>=size)return new Response(null,{status:416,headers:{...headers,'Content-Range':'bytes */'+size}});
   headers['Content-Range']='bytes '+start+'-'+end+'/'+size;
   headers['Content-Length']=String(end-start+1);
   return new Response(method==='HEAD'?null:readFileSync(file).subarray(start,end+1),{status:206,headers});
  }
  headers['Content-Length']=String(size);
 }
 return new Response(method==='HEAD'?null:readFileSync(file),{status:found?200:404,headers});
}
const server=http.createServer(async(req,res)=>{
 try {
  const url=new URL(req.url,'http://127.0.0.1:'+port);
  const request=new Request(url,{method:req.method,headers:req.headers});
  const result=await onRequest({request,env:{MAINTENANCE_MODE:'false',ASSETS:{fetch:async target=>asset(new URL(target))}},next:async()=>asset(url,req.method,req.headers.range)});
  res.writeHead(result.status,Object.fromEntries(result.headers));res.end(Buffer.from(await result.arrayBuffer()));
 } catch(error){console.error(error);res.writeHead(500);res.end('Preview error');}
});
server.listen(port,'127.0.0.1',()=>console.log('Pages preview: http://127.0.0.1:'+port));
