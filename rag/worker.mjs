// Cloudflare Workers girişi: telefondan "NVIDIA'ya sor". Yalnız API; uygulama dosyası, soru ya da yanıt saklamaz, günlüğe yazmaz.
// Gizli değerler (wrangler secret): NVIDIA_API_KEY, RAG_ACCESS_TOKEN. Açık değişken: RAG_ALLOWED_ORIGINS.
import {createHash,timingSafeEqual} from 'node:crypto';
import {providers,runRag} from './engine.mjs';
const ozet=s=>createHash('sha256').update(s).digest();
const esit=(a,b)=>timingSafeEqual(ozet(a),ozet(b));
// Workers redirect:'error' desteklemez. 'manual' ile 3xx yanıt izlenmez ve r.ok=false olduğu için reddedilir.
export const yonlendirmesiz=f=>(u,o={})=>f(u,{...o,redirect:o.redirect==='error'?'manual':o.redirect});
export async function isle(req,env,fetcher=fetch){
 const u=new URL(req.url),origin=req.headers.get('origin'),izinli=String(env.RAG_ALLOWED_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean);
 const bas={'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff',vary:'Origin'};
 const json=(status,v)=>new Response(JSON.stringify(v),{status,headers:bas});
 if(!u.pathname.startsWith('/api/rag/'))return json(404,{error:'Bulunamadı.'});
 if(origin&&!izinli.includes(origin))return json(403,{error:'Bu web kökenine izin verilmemiş.'});
 if(origin)bas['access-control-allow-origin']=origin;
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:{...bas,'access-control-allow-methods':'POST, GET, OPTIONS','access-control-allow-headers':'Content-Type, Authorization','access-control-max-age':'600'}});
 const secret=String(env.RAG_ACCESS_TOKEN||'');
 // Şifre eksik ya da kısaysa hizmet kapalı kalır; korumasız açılmaz.
 if(secret.length<24)return json(503,{error:'Sunucu erişim anahtarı yapılandırılmamış.'});
 const config=providers(env),yetkili=esit(req.headers.get('authorization')||'','Bearer '+secret);
 if(u.pathname==='/api/rag/health'&&req.method==='GET')return json(200,{ok:true,configured:config.length>0,nvidiaConfigured:config.some(p=>p.name==='NVIDIA'),authRequired:true,authorized:yetkili});
 if(u.pathname!=='/api/rag/ask'||req.method!=='POST')return json(404,{error:'Bulunamadı.'});
 if(!yetkili)return json(401,{error:'RAG erişim anahtarı gerekli.'});
 if(!(req.headers.get('content-type')||'').startsWith('application/json'))return json(415,{error:'JSON gerekli.'});
 if(env.SINIR&&!(await env.SINIR.limit({key:'ask'})).success)return json(429,{error:'Kısa süre sonra tekrar dene.'});
 if(Number(req.headers.get('content-length')||0)>4096)return json(413,{error:'İstek çok büyük.'});
 const b=await req.text();if(new TextEncoder().encode(b).length>4096)return json(413,{error:'İstek çok büyük.'});
 let input;try{input=JSON.parse(b)}catch{return json(400,{error:'Geçersiz JSON.'})}
 try{return json(200,await runRag(input,{env,fetcher:yonlendirmesiz(fetcher)}))}
 catch(e){return json(e.status||500,{error:e.status?e.message:'İşlem tamamlanamadı.'})}
}
export default {fetch:(req,env)=>isle(req,env,(u,o)=>fetch(u,o))};
