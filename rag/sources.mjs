// Dynamic, bounded retrieval. No PDF mirroring, login, or on-disk article cache.
const FTR_ORIGIN='https://www.ftronline.com';
const CATALOGS=['/akademik/','/seminer/','/tani-kriterleri/'];
const UA='FTRStudioLearning/1.0 (educational source discovery)';
const STOP=new Set('ve veya ile bir bu için ne nasıl nedir neden hangi olur olan hakkında tedavi hastalık hastalığı hastalığında hastasında hastalıkta tanı bulguları en the of and in for what how does is'.split(' '));
export const fold=s=>String(s||'').toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/[^a-z0-9]+/g,' ').trim();
const tokens=s=>fold(s).split(/\s+/).filter(t=>t.length>=3&&!STOP.has(t));
const aliases=[['wegener','granulomatosis with polyangiitis'],['granulomatozis','granulomatosis with polyangiitis'],['sjogren','Sjogren syndrome'],['gonartroz','knee osteoarthritis'],['diz osteoartrit','knee osteoarthritis'],['kalca osteoartrit','hip osteoarthritis'],['koksartroz','hip osteoarthritis'],['romatoid artrit','rheumatoid arthritis'],['bel agrisi','low back pain'],['lomber disk','lumbar disc herniation'],['lomber radikulopati','lumbar radiculopathy'],['servikal radikulopati','cervical radiculopathy'],['spastisite','spasticity'],['inme','stroke rehabilitation'],['hemipleji','stroke rehabilitation'],['osteoporoz','osteoporosis'],['fibromiyalji','fibromyalgia'],['vaskulit','vasculitis'],['efüzyon','joint effusion'],['sinovit','synovitis'],['skapula','scapula'],['adeziv kapsulit','adhesive capsulitis'],['karpal tunel','carpal tunnel syndrome'],['behcet','Behcet disease'],['ailesel akdeniz atesi','familial Mediterranean fever'],['ankilozan','ankylosing spondylitis'],['spondiloartrit','spondyloarthritis']];
export const fallbackQuery=s=>{const f=fold(s), hits=aliases.filter(([a])=>f.includes(fold(a))).map(([,b])=>b);return [...new Set(hits)].join(' AND ')||tokens(s).slice(0,6).join(' ')||s.slice(0,150)};
const decode=s=>s.replace(/&(?:amp|lt|gt|quot|apos|nbsp);|&#(?:x[0-9a-f]+|\d+);/gi,x=>{const d={'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&apos;':"'",'&nbsp;':' '};if(d[x.toLowerCase()])return d[x.toLowerCase()];const n=x[2]?.toLowerCase()==='x'?parseInt(x.slice(3,-1),16):parseInt(x.slice(2,-1),10);return Number.isFinite(n)&&n>=0&&n<=0x10ffff?String.fromCodePoint(n):''});
export const clean=s=>decode(String(s||'').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' ').trim();
export function publicFtrLink(raw,base=FTR_ORIGIN){
 try{const u=new URL(decode(raw),base);if(u.protocol!=='https:'||u.hostname!=='www.ftronline.com'&&u.hostname!=='ftronline.com'||u.username||u.password)return null;
 if(/\.(pdf|pptx?|docx?|zip|rar|mp[34])$/i.test(u.pathname)||/\b(download|wp-admin|wp-login|login|uye|membership|wp-content\/uploads)\b/i.test(u.pathname)||u.search)return null;
 u.hostname='www.ftronline.com';u.hash='';return u.href}catch{return null}
}
export function ftrLinks(html,base){
 const body=html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1]||html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]||html;
 const out=[];for(const m of body.matchAll(/<a\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>([\s\S]*?)<\/a>/gi)){
 const url=publicFtrLink(m[1]||m[2]||m[3],base),title=clean(m[4]);if(url&&title.length>=5&&title.length<=200)out.push({title,url})}
 // Some membership-only entries are plain text: link only to the public catalogue.
 for(const m of body.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)){if(/<a\b/i.test(m[1]))continue;const title=clean(m[1]);if(title.length>=5&&title.length<=180)out.push({title,url:base})}
 return out;
}
export function robotsAllows(text,path,agent='ftrstudiolearning'){
 const groups=[];let g=null;
 for(const raw of text.split(/\r?\n/)){const line=raw.split('#')[0].trim(),m=line.match(/^([^:]+):\s*(.*)$/);if(!m)continue;const k=m[1].trim().toLowerCase(),v=m[2].trim();if(k==='user-agent'){if(!g||g.rules.length){g={agents:[],rules:[]};groups.push(g)}g.agents.push(v.toLowerCase())}else if(g&&(k==='allow'||k==='disallow')&&v)g.rules.push({allow:k==='allow',pattern:v})}
 const exact=groups.filter(g=>g.agents.some(a=>a!=='*'&&agent.includes(a))),use=exact.length?exact:groups.filter(g=>g.agents.includes('*'));
 const hits=use.flatMap(g=>g.rules).filter(r=>{const end=r.pattern.endsWith('$'),p=end?r.pattern.slice(0,-1):r.pattern;const rx=p.split('*').map(v=>v.replace(/[.*+?^$\u007b\u007d()|[\]\\]/g,'\\$&')).join('.*');try{return new RegExp('^'+rx+(end?'$':'')).test(path)}catch{return false}}).sort((a,b)=>b.pattern.length-a.pattern.length||Number(b.allow)-Number(a.allow));
 return !hits.length||hits[0].allow;
}
async function get(url,fetcher,accept='application/json'){
 const r=await fetcher(url,{headers:{'user-agent':UA,accept},redirect:'error',signal:AbortSignal.timeout(6500)});
 if(!r.ok)throw Error('HTTP '+r.status);
 // Limit body even if a server omits Content-Length.
 const reader=r.body.getReader();let size=0;const chunks=[];
 try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>1_000_000){await reader.cancel();throw Error('Kaynak çok büyük')}chunks.push(value)}}finally{reader.releaseLock()}
 return Buffer.concat(chunks).toString('utf8');
}
export async function discoverFtr(query,fetcher=fetch){
 // The site reserves rights and limits some downloads. Only discover public titles/links, never fetch/download articles.
 let robots;try{robots=await get(FTR_ORIGIN+'/robots.txt',fetcher,'text/plain');if(/^\s*</.test(robots))throw Error('robots okunamadı')}catch{return {status:'robots_unavailable',links:[]}}
 const qs=tokens(query),english=tokens(fallbackQuery(query));const all=[];
 for(const path of CATALOGS){if(!robotsAllows(robots,path))continue;try{const u=FTR_ORIGIN+path,html=await get(u,fetcher,'text/html');all.push(...ftrLinks(html,u))}catch{/* public catalogue unavailable; no bypass */}}
 const dedup=new Map();
 for(const a of all){const f=fold(a.title),score=qs.filter(t=>f.includes(t)).length*3+english.filter(t=>f.includes(t)).length;if(!score)continue;const key=a.url+'|'+f;if(!dedup.has(key))dedup.set(key,{...a,score,kind:'directory',source:'FTR Online',note:'Başlık/bağlantı; belge içeriği kullanılmadı.'})}
 return {status:all.length?'ok':'unavailable',links:[...dedup.values()].sort((a,b)=>b.score-a.score).slice(0,6).map(({score,...a})=>a)};
}
export async function literature(query,fetcher=fetch){
 const q=String(query||'').replace(/[<>\u0000-\u001f]/g,' ').slice(0,250).trim();if(!q)return [];
 const u=new URL('https://www.ebi.ac.uk/europepmc/webservices/rest/search');u.search=new URLSearchParams({query:'('+q+') AND OPEN_ACCESS:Y',resultType:'core',format:'json',pageSize:'8'});
 const j=JSON.parse(await get(u.href,fetcher));const out=[];
 for(const a of j.resultList?.result||[]){const title=clean(a.title),abstract=clean(a.abstractText);if(!title||abstract.length<80||a.pubTypeList?.pubType?.some?.(t=>/retracted publication/i.test(t)))continue;
 const id=String(a.pmid||''),pmc=String(a.pmcid||''),url=/^PMC\d+$/.test(pmc)?'https://pmc.ncbi.nlm.nih.gov/articles/'+pmc+'/':/^\d+$/.test(id)?'https://pubmed.ncbi.nlm.nih.gov/'+id+'/':null;if(!url)continue;
 out.push({title,url,year:String(a.pubYear||''),source:'Europe PMC',kind:'abstract',abstract:abstract.slice(0,1800),publicationType:(a.pubTypeList?.pubType||[]).slice(0,4).join(', '),journal:clean(a.journalTitle||a.journalInfo?.journal?.title||'')});if(out.length===6)break}
 return out;
}
export async function retrieve(query,english,fetcher=fetch,scope='all'){
 const [f,p]=await Promise.allSettled([scope==='literature'?Promise.resolve({status:'not_requested',links:[]}):discoverFtr(query,fetcher),scope==='ftr'?Promise.resolve([]):literature(english,fetcher)]);
 return {ftr:f.status==='fulfilled'?f.value:{status:'unavailable',links:[]},evidence:p.status==='fulfilled'?p.value:[],literatureStatus:scope==='ftr'?'not_requested':p.status==='fulfilled'?'ok':'unavailable'};
}
