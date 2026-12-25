// Yer bul: yeni hastaya uygun yatak, yoksa en az hasta taşıyarak yer açma planları. Saf, DOM yok, ağ yok.
// Kural: bir odada tek cinsiyet yatar. Odanın cinsiyetini boş yatağın etiketi değil, içinde yatan (ya da yeri ayrılmış) hasta belirler; tümüyle boş oda iki cinse de açıktır.
// Yöntem: her odaya bir cinsiyet verilen BÜTÜN dağılımlar denenir. Bir dağılımda yalnız yanlış odada kalan hasta taşınır; bu yüzden bulunan en küçük sayı gerçekten en küçüktür.
import {odalar,cinsDuzelt} from './oda-motor.js?v=73';
const SAHIP=y=>!!(y.h||y.rez),AD={K:'kadın',E:'erkek'};
export const cinsAd=c=>AD[c]||c;
/** Odanın bugünkü durumu: K, E, '' (tümüyle boş) ya da X (karma). */
export function odaCins(o){const c=new Set(o.yatak.filter(SAHIP).map(y=>y.cins));return c.size>1?'X':[...c][0]||''}
const yatakAd=(o,y)=>`${o.ad}, yatak ${y.no}`;
/** Kimse taşınmadan yatılabilecek yataklar; önce aynı cinsin yattığı odalar ve hocanın kendi yatağı. */
export function dogrudan(d,{cins,tur='normal',hoca=''}){return odalar(d).filter(o=>o.tur===tur).flatMap(o=>{const c=odaCins(o);if(c!==cins&&c!=='')return[];return o.yatak.filter(y=>!SAHIP(y)).map(y=>({k:y.k,ad:yatakAd(o,y),hoca:y.hoca,bosOda:c==='',kendi:!!hoca&&y.hoca===hoca}))}).sort((a,b)=>a.bosOda-b.bosOda||b.kendi-a.kendi)}

function dagilimlar(od){let l=[[]];for(const o of od){const c=odaCins(o),s=c==='X'?['K','E','X']:['K','E'];l=l.flatMap(a=>s.map(x=>[...a,x]))}return l}
function coz(od,dag,istek,hoca,kilit){
 const tasinan=[],bosluk={K:[],E:[]},kalan=od.map(()=>0);
 for(const[i,o]of od.entries()){const g=dag[i];for(const y of o.yatak){if(g==='X'){if(SAHIP(y))kalan[i]++;continue}
   if(SAHIP(y)&&y.cins===g){kalan[i]++;continue}
   if(SAHIP(y)){if(!y.h||kilit.has(y.k))return null;tasinan.push({...y,ad:yatakAd(o,y),i})}
   bosluk[g].push({k:y.k,ad:yatakAd(o,y),hoca:y.hoca,i,o})}}
 const gelen={K:[],E:[]};for(const t of tasinan)gelen[t.cins].push(t);
 for(const c of['K','E']){for(let n=0;n<istek[c];n++)gelen[c].push({yeni:true,cins:c,hoca});if(gelen[c].length>bosluk[c].length)return null}
 const hamle=[],yeni=[],don=[];
 for(const c of['K','E'])for(const p of gelen[c]){const puan=b=>(kalan[b.i]?0:100)+(p.hoca&&b.hoca!==p.hoca?10:0)+bosluk[c].filter(x=>x.i===b.i).length;
  const b=bosluk[c].reduce((a,x)=>puan(x)<puan(a)?x:a);bosluk[c].splice(bosluk[c].indexOf(b),1);kalan[b.i]++;
  if(p.yeni)yeni.push({k:b.k,ad:b.ad,cins:c,hoca:b.hoca});else hamle.push({h:p.h,cins:c,hoca:p.hoca,k:p.k,ad:p.ad,hedef:b.k,hedefAd:b.ad})}
 for(const[i,o]of od.entries()){const e=odaCins(o),s=kalan[i]?dag[i]:'';if(e!==s)don.push({ad:o.ad,once:e,sonra:s})}
 const bosOda=od.filter((o,i)=>!kalan[i]),say=c=>bosluk[c].filter(b=>kalan[b.i]).length;
 return{hamle,yeni,don,kalan:{K:say('K'),E:say('E'),bosOdaYatak:bosOda.reduce((t,o)=>t+o.yatak.length,0),bosOda:bosOda.length},oda:Object.fromEntries(od.map((o,i)=>[o.id,kalan[i]?dag[i]:'']))}}
/** Hamleleri uygulanabilir sıraya dizer. es:true = hedef yatak dolu ya da odada hâlâ öbür cins var, eş zamanlı değişim gerekir. */
function sirala(d,p){const yer={};for(const o of odalar(d))for(const y of o.yatak)if(SAHIP(y))yer[y.k]=y.cins;const oda=k=>k.split('-')[0];
 const kal=[...p.hamle],s=[];const uygun=m=>!yer[m.hedef]&&!Object.entries(yer).some(([k,c])=>oda(k)===oda(m.hedef)&&c!==m.cins);
 while(kal.length){let i=kal.findIndex(uygun),es=false;if(i<0){es=true;i=Math.max(0,kal.findIndex(m=>!yer[m.hedef]))}const[m]=kal.splice(i,1);if(yer[m.k]&&!s.some(x=>x.hedef===m.k))delete yer[m.k];yer[m.hedef]=m.cins;s.push({...m,es})}
 return{...p,hamle:s}}
const anahtar=p=>p.hamle.map(m=>m.k).sort().join()+'|'+p.yeni.map(y=>y.k.split('-')[0]).sort().join();
function ara(d,{istek,tur,hoca,kilit}){const od=odalar(d).filter(o=>o.tur===tur),gor=new Map;
 for(const g of dagilimlar(od)){const p=coz(od,g,istek,hoca,kilit);if(!p)continue;const a=anahtar(p),e=gor.get(a);if(!e||p.don.length<e.don.length)gor.set(a,p)}
 const esnek=p=>Math.min(p.kalan.K,p.kalan.E)*2+p.kalan.K+p.kalan.E+p.kalan.bosOdaYatak*2;
 return[...gor.values()].sort((a,b)=>a.hamle.length-b.hamle.length||a.don.length-b.don.length||esnek(b)-esnek(a))}
/** istek {K,E}: yatacak yeni hasta sayıları. kilit: taşınamayacak hastaların yatak kimlikleri.
 *  → {durum:'yer'|'plan'|'yok', yerler, planlar, bosYatak, taburcu} */
export function yerBul(d,{istek,tur='normal',hoca='',kilit=new Set,adet=4}){istek={K:+istek.K||0,E:+istek.E||0};const n=istek.K+istek.E,od=odalar(d).filter(o=>o.tur===tur);
 const r={durum:'yok',yerler:[],planlar:[],bosYatak:od.reduce((t,o)=>t+o.yatak.filter(y=>!SAHIP(y)).length,0),karma:od.filter(o=>odaCins(o)==='X').map(o=>o.ad),taburcu:[]};if(!n)return r;
 if(n===1)r.yerler=dogrudan(d,{cins:istek.K?'K':'E',tur,hoca});if(r.yerler.length)return{...r,durum:'yer'};
 r.planlar=ara(d,{istek,tur,hoca,kilit}).slice(0,adet).map(p=>sirala(d,p));if(r.planlar.length)return{...r,durum:'plan'};
 // hiçbir dağılım yetmiyor: tek bir taburcu yer açar mı?
 for(const o of od)for(const y of o.yatak)if(y.h){const e={...d,yatak:{...d.yatak,[y.k]:{...d.yatak[y.k],h:'',rez:''}}},[p]=ara(e,{istek,tur,hoca,kilit});if(p)r.taburcu.push({h:y.h,ad:yatakAd(o,y),k:y.k,hamle:p.hamle.length})}
 r.taburcu.sort((a,b)=>a.hamle-b.hamle);return r}
/** Planı yeni bir duruma uygular (girdi değişmez). Hastanın tanısı, notu ve hocası onunla taşınır; yatakların hoca payı korunur. */
export function planUygula(d,p,simdi=Date.now()){const n=JSON.parse(JSON.stringify(d)),bosalan=[],pay=[],hedefler=new Set(p.hamle.map(m=>m.hedef)),kaynak=new Set(p.hamle.map(m=>m.k));
 for(const m of p.hamle){if(d.yatak[m.k]?.h!==m.h||d.yatak[m.hedef]?.h&&!kaynak.has(m.hedef))throw Error('Servis bu arada değişti; planı yeniden hesapla.');if(!kaynak.has(m.hedef))pay.push(d.yatak[m.hedef].hoca);if(!hedefler.has(m.k))bosalan.push(m.k)}
 for(const m of p.hamle)n.yatak[m.hedef]={...d.yatak[m.k]};
 bosalan.forEach((k,i)=>{n.yatak[k]={hoca:pay[i]||d.yatak[k].hoca,cins:d.yatak[k].cins,h:'',tani:'',konu:'',not:'',rez:'',z:0}});
 for(const[k,y]of Object.entries(n.yatak)){const c=p.oda[k.split('-')[0]];if((c==='K'||c==='E')&&!y.h&&!y.rez)y.cins=c}
 cinsDuzelt(n);n.guncel=simdi;return n}
