// Consensus API adapter for the FTR RAG router. No credentials, logging, retries or paid endpoints.
const API = 'https://api.consensus.app/v1/search';
const LIMIT = 5;
const ALLOWED_LINK_HOSTS = new Set(['doi.org','consensus.app','www.consensus.app','pubmed.ncbi.nlm.nih.gov','pmc.ncbi.nlm.nih.gov','europepmc.org','www.ebi.ac.uk']);
const json = (body,status=200) => new Response(JSON.stringify(body), {
 status, headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}
});
const fail = (status,error) => json({error},status);
const plain = (value,max) => typeof value==='string'?value.trim().slice(0,max):'';

// Same coarse identity screen as the existing clinical search; it cannot reliably detect arbitrary names.
export function kimlikVar(s){
 const t=String(s||'').toLocaleLowerCase('tr').replace(/i\u0307/g,'i'),H='a-zçğıöşü';
 return [/(?<!\d)\d{11}(?!\d)/,/(?<!\d)\d{3}[ .\-]\d{3}[ .\-]\d{3}[ .\-]\d{2}(?!\d)/,
  /(?<!\d)(?:\+?90[ .\-]?|0)?\(?5\d{2}\)?[ .\-\/]?\d{3}[ .\-\/]?\d{2}[ .\-\/]?\d{2}(?!\d)/,
  /[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}/,
  new RegExp('(?<!['+H+'])t\\.?\\s?c\\.?\\s*(?:kimlik|no(?!['+H+'])|numara|:)'),
  new RegExp('hasta(?:nın)?\\s*ad[ıi](?!['+H+'])'),/ad[ıi]?\s*(?:ve\s*)?soyad/,
  /(?:protokol|dosya|kimlik)\s*(?:no(?![a-zçğıöşü])|numara)/,/doğumlu|doğum\s*tarihi/,
  /\d\s*(?:nolu|no['’]?lu|numaralı)\s*(?:oda|yatak)/,/epikriz\s*[:=]/].some(r=>r.test(t));
}

function privateQuestion(s) {
 return kimlikVar(s) || /(?:hasta\s*(?:adı|ismi)|patient\s*(?:name|id)|(?:mrn|protokol|dosya|sicil)\s*[:#=]|\bepikriz\b|(?:yatak|oda)\s*(?:no|numara|#|:)|\b\d{2}[./-]\d{2}[./-]\d{4}\b)/iu.test(s);
}

function safeLink(p) {
 const doi = plain(p.doi,250);
 if(/^10\.\d{4,9}\/[^\s]+$/i.test(doi))return 'https://doi.org/'+encodeURIComponent(doi).replace('%2F','/');
 try {
  const u=new URL(p.url);
  return u.protocol==='https:'&&!u.username&&!u.password&&ALLOWED_LINK_HOSTS.has(u.hostname)?u.href:null;
 } catch {return null}
}

export function mapPaper(p,index) {
 if(!p||typeof p!=='object'||p.is_preprint===true)return null;
 const title=plain(p.title,450);if(!title)return null;
 const types={'rct':'Randomize kontrollü çalışma (RCT)','meta-analysis':'Meta-analiz','systematic review':'Sistematik derleme','cohort study':'Kohort çalışması','cross-sectional study':'Kesitsel çalışma','case-control study':'Olgu-kontrol çalışması','case report':'Olgu sunumu','literature review':'Literatür derlemesi'};
 const studyType=plain(p.study_type,100);
 const takeaway=plain(p.takeaway,600), abstract=plain(p.abstract,450);
 const journal=plain(p.journal_name,140);
 const year=Number.isInteger(p.publish_year)&&p.publish_year>=1800&&p.publish_year<=2100?String(p.publish_year):'';
 return {
  id:index+1,title,source:journal?'Consensus · '+journal:'Consensus',year,
  publicationType:types[studyType]||studyType||'Araştırma türü belirtilmemiş',
  url:safeLink(p),
  note:takeaway?'Consensus bulgu özeti (orijinal çalışmadan doğrula): '+takeaway:abstract?'Makale özeti kesiti (bulgu olmayabilir): '+abstract:'Bulgu özeti sağlanmadı; orijinal makaleyi inceleyin.'
 };
}

// REQUIREMENTS: existing RAG router must authorize the request AND apply its rate limit before invoking.
// The two opt-in booleans are fail-closed, not replacements for real authentication/rate limiting.
// Outer router retains its existing origin/CORS handling and must not log request bodies or the secret.
export async function handleConsensus(request, env, {authorized=false,rateAllowed=false,fetcher=fetch}={}) {
 if(request.method!=='POST')return fail(405,'Yalnız POST isteği desteklenir.');
 if(authorized!==true)return fail(401,'RAG erişim izni gerekli.');
 if(rateAllowed!==true)return fail(429,'Arama sınırına ulaşıldı. Daha sonra tekrar deneyin.');
 const key=typeof env?.CONSENSUS_API_KEY==='string'?env.CONSENSUS_API_KEY.trim():'';
 if(!key)return fail(503,'Consensus anahtarı sunucuda henüz tanımlı değil.');
 if(!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type')||''))return fail(415,'JSON isteği gerekli.');
 if(Number(request.headers.get('content-length'))>4096)return fail(413,'Soru çok uzun.');
 let input;
 try {const raw=await request.text();if(raw.length>4096)return fail(413,'Soru çok uzun.');input=JSON.parse(raw)}catch{return fail(400,'Geçersiz JSON isteği.')}
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>!['question','confirmedGeneral'].includes(k)))return fail(400,'Yalnız genel araştırma sorusu gönderilebilir.');
 const q=typeof input.question==='string'?input.question.trim():'';
 if(input.confirmedGeneral!==true||q.length<3||q.length>700||privateQuestion(q))return fail(400,'Hasta kimliği ve tanımlayıcı bilgileri kaldırıp yalnız genel eğitim sorusu yazın.');
 const url=new URL(API);
 url.search=new URLSearchParams({query:q,medical_mode:'true',exclude_preprints:'true',page_size:String(LIMIT),page:'0',include_full_text_chunks:'false'});
 let response;
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
 const stop=()=>controller.abort();
 if(request.signal.aborted)controller.abort();else request.signal.addEventListener('abort',stop,{once:true});
 try {
  response=await fetcher(url.toString(),{method:'GET',headers:{'x-api-key':key,accept:'application/json'},redirect:'error',signal:controller.signal});
  if(response.status===429)return fail(429,'Consensus kullanım kotası veya hız sınırı dolmuş olabilir. Otomatik tekrar yapılmadı.');
  if(response.status===401||response.status===403)return fail(503,'Consensus anahtarı veya plan erişimi doğrulanamadı. Sunucu ayarlarını kontrol edin.');
  if(!response.ok)return fail(502,'Consensus araştırma servisi yanıt vermedi.');
  const payload=await response.json();
  if(!Array.isArray(payload?.results))return fail(502,'Consensus sonuç biçimi doğrulanamadı.');
  const sources=payload.results.slice(0,LIMIT).map(mapPaper).filter(Boolean).map((p,i)=>({...p,id:i+1}));
  return json({
   provider:'Consensus',query:q,sources,ftr:[],answer:null,retrievedAt:new Date().toISOString(),
   warning:'Medical Mode · ücretsiz plan için tek arama, en çok 5 yayın; ücretli tam metin veya AI ajanı kullanılmadı. Çalışma türü tek başına kanıt kalitesi değildir. Bulguları orijinal makaleden doğrulayın.'
  });
 }catch{return fail(controller.signal.aborted?504:502,controller.signal.aborted?'Consensus isteği zaman aşımına uğradı.':'Consensus servisine erişilemedi.')}
 finally{clearTimeout(timer);request.signal.removeEventListener('abort',stop)}
}
