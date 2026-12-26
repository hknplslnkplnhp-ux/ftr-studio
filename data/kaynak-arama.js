// Klinik arama için yerel karar ve kaynak eşleştirme. Bu modül ağ çağrısı yapmaz.
import {KITAPLAR,KILAVUZ,SINYAL,kitapAra,konuSinyali,norm,anlamli,kilavuzAra} from './klinik-kaynak.js';
export const FILTERS=[['all','Tümü'],['app','Uygulamada'],['ai','NVIDIA'],['consensus','Consensus'],['ftr','FTR Online'],['books','Kitaplar'],['guides','Kılavuz / makale']];
export const MODES=[['quick','3 dk klinik özet'],['diagnosis','Tanı / ayırıcı tanı'],['treatment','Tedavi / rehabilitasyon'],['case','Mini vaka']];
export const EXAMPLES=['Şeker 500','Wegener tanı ve ayırıcı tanı','Sinovit ve efüzyon farkı','Spastisite tedavisi'];
const byId=Object.fromEntries(KITAPLAR.map(x=>[x.id,x]));
const terms=q=>anlamli(q);
export function suggestedMode(q){const n=norm(q);if(/\bvaka\b|mini soru/.test(n))return 'case';if(/\btani\b|ayirici/.test(n))return 'diagnosis';if(/tedavi|rehabilitasyon|egzersiz/.test(n))return 'treatment';return 'quick'}
// Kimlik süzgeci. Bu blok rag/engine.mjs ile data/kaynak-arama.js içinde AYNI durur (işçi paketi ../data'yı içe almaz); eşitliği test denetler.
// Ad soyadı YAKALAYAMAZ: yalnız kaba bir ağdır. Laboratuvar değeri, yaş ve doz içeren genel soruyu engellemez.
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
// Europe PMC sorgusu '(' + q + ') AND OPEN_ACCESS:Y' içine konur: dengesiz parantez bu sarmalı kıramasın.
export function parantezGuvenli(q){let d=0;for(const c of String(q)){if(c==='(')d++;else if(c===')'&&--d<0)break}return d===0?String(q):String(q).replace(/[()]/g,' ').replace(/\s+/g,' ').trim()}
// RAG sunucusunun yanıtını çözer; gösterilecek hata iletisi e.goster ile işaretlenir (bağlantı kopması ayrı ele alınır).
export async function ragYaniti(r){let j=null;try{j=await r.json()}catch{}
 const hata=(m,ek={})=>Object.assign(Error(m),{goster:true,durum:r.status,...ek});
 if(r.status===401)throw hata('Erişim şifresi yanlış ya da eksik. Bağlantı ayarlarından düzelt.',{ayar:true});
 if(r.status===429)throw hata('Çok sık soruldu. Bir dakika sonra tekrar dene.');
 if(!r.ok)throw hata(typeof j?.error==='string'&&j.error.trim()?j.error.trim().slice(0,300):'RAG sunucusu yanıt vermedi ('+r.status+').');
 if(!j||typeof j!=='object'||Array.isArray(j))throw hata('Sunucunun yanıtı okunamadı. Biraz sonra tekrar dene.');
 return j}
export function queryPrivacy(q){
 const s=String(q||'').trim();if(s.length<3||s.length>700)return 'Genel eğitim sorunuzu 3–700 karakter arasında yazın.';
 if(kimlikVar(s))return 'Hasta kimliği veya tanımlayıcı bilgileri kaldırıp genel eğitim sorusu yazın.';
 return '';
}
// Yayındaki sitenin bulut sunucusu (rag/worker.mjs). Adres gizli değildir; erişim şifresi buraya YAZILMAZ.
export const RAG_SUNUCU='https://ftr-rag.calisma-b6d1b664.workers.dev';
export function endpoint(base,origin){
 const raw=String(base||'').trim();const u=new URL(raw||origin);
 if(u.username||u.password||u.search||u.hash||u.protocol!=='https:'&&!(u.protocol==='http:'&&['localhost','127.0.0.1','[::1]'].includes(u.hostname)))throw Error('Geçerli HTTPS sunucu adresi veya yerel localhost kullanın.');
 if(u.pathname.replace(/\/$/,'').endsWith('/api/rag/ask')||u.pathname.replace(/\/$/,'').endsWith('/api/rag/health')||u.pathname.replace(/\/$/,'').endsWith('/api/rag/consensus'))throw Error('API yolunu değil, RAG sunucusunun ana adresini girin.');
 return u.href.replace(/\/+$/,'')+'/api/rag';
}
export function safeSourceLink(value){
 try{const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password)return null;
 if(!['www.ftronline.com','ftronline.com','pubmed.ncbi.nlm.nih.gov','pmc.ncbi.nlm.nih.gov','www.ebi.ac.uk','europepmc.org','books.google.com','diabetesjournals.org','guidelines.ukkidney.org','www.ukkidney.org','www.escardio.org','www.tkd.org.tr','doi.org','consensus.app','www.consensus.app'].includes(u.hostname))return null;
 return u.href}catch{return null}
}
const action=(id,group,title,description,kind,extra={})=>({id,group,title,description,kind,...extra});
export function paletteActions(query='',filter='all'){
 const q=String(query).trim(),bad=q.length>0&&queryPrivacy(q),rows=[],sig=konuSinyali(q),s=sig&&SINYAL[sig];
 const add=(...a)=>rows.push(action(...a));
 if((filter==='all'||filter==='guides')&&s)add('signal:'+sig,'Hızlı klinik başvuru',s.ad,'Önce güvenlik · ne düşünmeliyim · hedef kılavuz','signal',{key:sig});
 if(!bad&&q.length>=3&&(filter==='all'||filter==='ai')){add('quick','Yapay zekâ','NVIDIA hızlı yanıt','Hemen yanıtlar · kaynak taraması yok','quick');add('ask','Yapay zekâ','NVIDIA kaynaklı yanıt','Bilimsel özetlerden atıflı yanıt · bir dakika kadar sürer','ask')}
 if(!bad&&q.length>=3&&(filter==='all'||filter==='consensus'))add('consensus','Consensus','Consensus · bilimsel makale ara','Medical Mode · ücretsiz planla uyumlu · tek istekte en çok 5 makale','consensus');
 if(!bad&&q.length>=3&&(filter==='all'||filter==='ftr'))add('ftr','FTR Online','FTR Online’da ilgili başlıkları ara','Canlı katalog keşfi; belge metinleri değil','live',{scope:'ftr'});
 if(!bad&&q.length>=3&&(filter==='all'||filter==='guides'))add('papers','Kılavuz / literatür','Bilimsel kaynakları bul','Europe PMC açık erişimli özetler','live',{scope:'literature'});
 if(filter==='all'||filter==='books'){
  const found=q?(s?[...new Map([...s.kitap.map(i=>byId[i]).filter(Boolean),...kitapAra(q)].map(x=>[x.id,x])).values()]:kitapAra(q)):KITAPLAR.filter(x=>x.tur==='cep');
  for(const x of found.slice(0,filter==='books'?12:4))add('book:'+x.id,'Kitaplar',x.ad,x.odak+' · katalog / varsa bağlı PDF','book',{key:x.id});
  add('library','Kitaplar','Klinik kaynak kütüphanesini aç','37 kaynak · PDF bağlama ve sayfa işaretleri','library');
 }
 if(filter==='all'||filter==='guides'){
  const guides=q?kilavuzAra(q).map(k=>KILAVUZ[k]):Object.values(KILAVUZ).filter(g=>g!==KILAVUZ.ftr);
  for(const g of guides.slice(0,filter==='guides'?8:3))add('guide:'+g.url,'Kılavuz / literatür',g.ad,g.bolum,'url',{url:g.url});
  if(!bad&&q.length>=3)add('pubmed','Kılavuz / literatür','PubMed’de aç','Arama yeni sekmede açılır','url',{url:'https://pubmed.ncbi.nlm.nih.gov/?term='+encodeURIComponent(q)});
 }
 if(filter==='all'||filter==='ftr')add('ftr-catalog','FTR Online','FTR Online kaynak kataloğu','Public akademik sayfayı aç','url',{url:'https://www.ftronline.com/akademik/'});
 return rows;
}
// Static site fallback: public, open-access bibliographic search, no LLM.
const ALIASES=[['wegener','granulomatosis with polyangiitis'],['gpa','granulomatosis with polyangiitis'],['sjogren','Sjogren syndrome'],['gonartroz','knee osteoarthritis'],['spastisite','spasticity'],['sinovit','synovitis'],['efuzyon','joint effusion'],['hiperglisemi','hyperglycemia'],['seker 500','hyperglycemic crisis'],['romatoid artrit','rheumatoid arthritis'],['inme','stroke rehabilitation'],['bel agrisi','low back pain'],['osteoporoz','osteoporosis']];
export function literatureQuery(q){const n=norm(q),hits=ALIASES.filter(([a])=>n.includes(a)).map(([,b])=>b);return [...new Set(hits)].join(' AND ')||terms(q).join(' ').slice(0,150)||q.slice(0,150)}
export async function directLiterature(q,signal,fetcher=fetch){
 const problem=queryPrivacy(q);if(problem)throw Error(problem);const english=literatureQuery(q);
 const u=new URL('https://www.ebi.ac.uk/europepmc/webservices/rest/search');u.search=new URLSearchParams({query:'('+parantezGuvenli(english)+') AND OPEN_ACCESS:Y',format:'json',resultType:'core',pageSize:'8'});
 const r=await fetcher(u.href,{signal,headers:{accept:'application/json'}});if(!r.ok)throw Error('Bilimsel kaynak servisi şu anda yanıt vermiyor.');
 const j=await r.json();const sources=(j.resultList?.result||[]).filter(x=>!x.pubTypeList?.pubType?.some?.(t=>/retracted publication/i.test(t))).map(x=>{
  const url=/^PMC\d+$/.test(x.pmcid||'')?'https://pmc.ncbi.nlm.nih.gov/articles/'+x.pmcid+'/':/^\d+$/.test(x.pmid||'')?'https://pubmed.ncbi.nlm.nih.gov/'+x.pmid+'/':null;
  if(!url||typeof x.title!=='string')return null;
  return {title:x.title,source:'Europe PMC',year:String(x.pubYear||''),publicationType:(x.pubTypeList?.pubType||[]).slice(0,4).join(', '),url}
 }).filter(Boolean).slice(0,6).map((x,i)=>({...x,id:i+1}));
 return {query:english,sources,ftr:[],answer:null,sourceStatus:{literature:'ok',ftr:'not_requested'},retrievedAt:new Date().toISOString(),warning:'Bibliyografik sonuçlar; yapay zekâ yanıtı üretilmedi.'}
}
