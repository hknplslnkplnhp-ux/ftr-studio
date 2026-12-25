import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,dirname,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {timingSafeEqual} from 'node:crypto';
import {providers,runRag} from './engine.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const host=process.env.RAG_HOST||'127.0.0.1',port=Number(process.env.PORT||8787);
const secret=process.env.RAG_ACCESS_TOKEN||'',allowed=new Set((process.env.RAG_ALLOWED_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean));
const remote=!['127.0.0.1','::1','localhost'].includes(host);
if((remote||allowed.size)&&secret.length<24)throw Error('Uzak erişim için en az 24 karakter RAG_ACCESS_TOKEN gerekli.');
const json=(res,status,value)=>{res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'});res.end(JSON.stringify(value))};
const equal=(a,b)=>{const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y)};
function originOkay(req){const origin=req.headers.origin;if(!origin)return true;try{const u=new URL(origin);return allowed.has(origin)||!remote&&['localhost','127.0.0.1','[::1]'].includes(u.hostname)&&u.protocol==='http:'&&Number(u.port)===port}catch{return false}}
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.mp3':'audio/mpeg','.woff2':'font/woff2','.otf':'font/otf','.bin':'application/octet-stream'};
const staticAllowed=p=>p==='/'||/^\/(?:index\.html|lisanslar\.html|sw\.js|manifest\.webmanifest|robots\.txt)$/.test(p)||/^\/(?:assets|css|data|js|lib|ses)\/[a-zA-Z0-9_.\/-]+$/.test(p)&&!p.split('/').some(s=>s.startsWith('.'));
let hits=[],active=0;
http.createServer(async(req,res)=>{
 try{
 const u=new URL(req.url,'http://localhost'),p=decodeURIComponent(u.pathname);
 if(p.startsWith('/api/rag/')){
 if(!originOkay(req))return json(res,403,{error:'Bu web kökenine izin verilmemiş.'});
 const origin=req.headers.origin;if(origin){res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Vary','Origin')}
 if(req.method==='OPTIONS'){res.writeHead(204,{'Access-Control-Allow-Methods':'POST, GET, OPTIONS','Access-Control-Allow-Headers':'Content-Type, Authorization','Access-Control-Max-Age':'600'});return res.end()}
 if(p==='/api/rag/health'&&req.method==='GET')return json(res,200,{ok:true,configured:providers().length>0,nvidiaConfigured:providers().some(p=>p.name==='NVIDIA'),authRequired:!!secret});
 if(p!=='/api/rag/ask'||req.method!=='POST')return json(res,404,{error:'Bulunamadı.'});
 if(secret&&!equal(req.headers.authorization||'','Bearer '+secret))return json(res,401,{error:'RAG erişim anahtarı gerekli.'});
 if(!String(req.headers['content-type']||'').startsWith('application/json'))return json(res,415,{error:'JSON gerekli.'});
 hits=hits.filter(t=>Date.now()-t<60000);if(hits.length>=10||active>=2)return json(res,429,{error:'Kısa süre sonra tekrar dene.'});hits.push(Date.now());active++;
 try{let b='';for await(const chunk of req){b+=chunk;if(Buffer.byteLength(b)>4096)return json(res,413,{error:'İstek çok büyük.'})}
 let input;try{input=JSON.parse(b)}catch{return json(res,400,{error:'Geçersiz JSON.'})}
 return json(res,200,await runRag(input))
 }finally{active--}
 }
 if(req.method!=='GET'&&req.method!=='HEAD')return json(res,405,{error:'Yöntem desteklenmiyor.'});
 if(!staticAllowed(p))return json(res,404,{error:'Bulunamadı.'});
 const f=resolve(root,'.'+(p==='/'?'/index.html':p));if(!f.startsWith(root+sep))return json(res,404,{error:'Bulunamadı.'});
 const info=await stat(f);if(!info.isFile())return json(res,404,{error:'Bulunamadı.'});
 res.writeHead(200,{'content-type':MIME[extname(f)]||'application/octet-stream','content-length':info.size,'x-content-type-options':'nosniff'});res.end(req.method==='HEAD'?undefined:await readFile(f));
 }catch(e){if(!res.headersSent)json(res,e.status||(/ENOENT/.test(e.code||'')?404:500),{error:e.status?e.message:'İşlem tamamlanamadı.'});else res.end()}
}).listen(port,host,()=>console.log('FTR Studio RAG: http://'+host+':'+port+' (kişisel eğitim)'));
