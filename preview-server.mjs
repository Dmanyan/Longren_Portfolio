import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fs.realpathSync(path.dirname(fileURLToPath(import.meta.url)));
const port=4189;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.webp':'image/webp','.ico':'image/x-icon','.woff':'font/woff','.woff2':'font/woff2','.mp4':'video/mp4','.webm':'video/webm','.pdf':'application/pdf'};
const server=http.createServer(async(req,res)=>{
  const end=(code,text,headers={})=>{res.writeHead(code,{'Content-Type':'text/plain; charset=utf-8',...headers});res.end(req.method==='HEAD'?undefined:text);};
  if(!['127.0.0.1:4189','localhost:4189'].includes(req.headers.host))return end(403,'Local preview only.');
  if(!['GET','HEAD'].includes(req.method))return end(405,'Method not allowed.',{Allow:'GET, HEAD'});
  try{
    const pathname=new URL(req.url,'http://127.0.0.1:4189').pathname;
    if(pathname==='/__portfolio_status'){
      res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});
      res.end(req.method==='HEAD'?undefined:JSON.stringify({app:'longren-yan-portfolio',root}));return;
    }
    const relative=decodeURIComponent(pathname).replace(/^\/+/, '');
    let target=path.resolve(root,relative || 'index.html');
    const inside=p=>p.toLowerCase().startsWith(root.toLowerCase()+path.sep);
    if(!inside(target))return end(403,'Not allowed.');
    let info=await fs.promises.stat(target);
    if(info.isDirectory()){target=path.join(target,'index.html');info=await fs.promises.stat(target);}
    const actual=await fs.promises.realpath(target);
    if(!inside(actual)||!info.isFile())return end(403,'Not allowed.');
    const type=types[path.extname(actual).toLowerCase()];
    if(!type)return end(404,'Not found.');
    const headers={'Content-Type':type,'Cache-Control':'no-store','Accept-Ranges':'bytes','Referrer-Policy':'strict-origin-when-cross-origin','X-Content-Type-Options':'nosniff'};
    let start=0,endByte=info.size-1,status=200;
    if(req.headers.range){
      const range=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
      if(!range||(!range[1]&&!range[2]))return end(416,'Invalid range.',{'Content-Range':`bytes */${info.size}`});
      if(range[1]){start=Number(range[1]);endByte=range[2]?Math.min(Number(range[2]),endByte):endByte;}
      else start=Math.max(0,info.size-Number(range[2]));
      if(start>endByte||start>=info.size)return end(416,'Range unavailable.',{'Content-Range':`bytes */${info.size}`});
      status=206;headers['Content-Range']=`bytes ${start}-${endByte}/${info.size}`;
    }
    headers['Content-Length']=info.size===0?0:endByte-start+1;
    res.writeHead(status,headers);
    if(req.method==='HEAD'||info.size===0){res.end();return;}
    const stream=fs.createReadStream(actual,{start,end:endByte});
    stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res);
  }catch{if(!res.headersSent)end(404,'Not found.');else res.destroy();}
});
server.on('error',error=>{console.error(error.message);process.exitCode=1;});
server.listen(port,'127.0.0.1',()=>console.log('Portfolio: http://127.0.0.1:4189/'));
