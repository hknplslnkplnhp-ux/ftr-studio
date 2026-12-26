// Uygulama içi arama: konu kartları, kavram pencereleri, Yatış anlatımları ve Lab değerleri tek dizinde.
// Saf işlev, ağ çağrısı yok. Klinik arama paleti (js/kaynak-arama.js) ve arama sayfası (js/arama.js) kullanır. Test: tests/uygulama-ara.test.mjs
import {BAG} from './bag.js';import './konu-bag.js';import {LISTE} from './konu.js';import {VAR} from './yatis.js';import {PARAM} from './tahlil.js';import {norm,anlamli} from './klinik-kaynak.js';import {ILAC,ILAC_GRUP} from './ilac.js';import {REHAB,REHAB_GRUP} from './rehab.js';
const K=(tur,ad,alt,ek,ara=[])=>({tur,ad,alt,...ek,ix:norm([ad,...ara].join(' '))});
const kisa=s=>{s=String(s||'').replace(/==(.+?)==/g,'$1');return s.length>96?s.slice(0,95).trimEnd()+'…':s};
export const DIZIN=[
 ...LISTE.map(k=>K('konu',k.ad,'Konu kartı'+(VAR.includes(k.id)?' · derin anlatımı var':''),{yol:'#/konu/'+k.id},BAG[k.id]?.ara)),
 ...LISTE.filter(k=>VAR.includes(k.id)).map(k=>K('yatis',k.ad,'Yatış · baştan sona derin anlatım',{yol:'#/yatis/'+k.id},BAG[k.id]?.ara)),
 ...Object.entries(BAG).filter(([,k])=>!k.sayfa).map(([id,k])=>K('kavram',k.ad,kisa(k.tek),{bag:id},k.ara)),
 ...PARAM.map(p=>K('lab',p.ad,'Lab masası · değeri yaz, birlikte okuyalım',{yol:'#/tahlil'},p.es)),
 ...ILAC.map(k=>K('ilac',k.ad,'İlaç · '+(ILAC_GRUP.find(g=>g[0]===k.grup)?.[1]||''),{yol:'#/ilac/'+k.id},[k.sinif,k.kisa])),
 ...REHAB.map(k=>K('rehab',k.ad,'Rehabilitasyon · '+(REHAB_GRUP.find(g=>g[0]===k.grup)?.[1]||''),{yol:'#/rehab/'+k.id},[k.uzun,k.kisa]))];
export const TURAD={konu:'Konu kartı',yatis:'Yatış anlatımı',kavram:'Kavram',lab:'Lab',ilac:'İlaç',rehab:'Rehabilitasyon'};
const SIRA={konu:0,kavram:1,yatis:2,lab:3,ilac:4,rehab:5};
// Her sözcük dizinde geçmeli. Ekli yazım da tutar: "hiperkalemide" → "hiperkalemi" (en az beş harfli kök).
const tutar=(x,t)=>x.ix.includes(t)||t.length>5&&x.ix.split(' ').some(w=>w.length>=5&&t.startsWith(w));
export function uygulamaAra(q,en=40){
 const ts=anlamli(q,2,true);if(!ts.length)return[];const tam=ts.join(' '); // “spastisite tedavisi” → “spastisite”: dolgu sözcük eşleşmeyi engellemez
 return DIZIN.filter(x=>ts.every(t=>tutar(x,t))).map(x=>{const a=norm(x.ad);return{x,p:(a===tam?0:a.startsWith(tam)?1:a.includes(tam)?2:3)*10+SIRA[x.tur]}})
  .sort((a,b)=>a.p-b.p||a.x.ad.localeCompare(b.x.ad,'tr')).slice(0,en).map(({x})=>{const{ix,...r}=x;return r});
}
// Hızlı yanıt için yerel ders notu: sorudaki sözcüklerle eşleşen en çok iki konu kartı ya da kavramın kısa metni (ağ yok, hasta verisi yok).
export function baglamBul(q,en=2800){const say=new Map;for(const t of anlamli(q,4))for(const x of DIZIN)if(x.tur!=='lab'&&x.ix.split(' ').some(w=>w===t||w.length>=5&&t.startsWith(w)||t.length>=5&&w.startsWith(t))){ // sözcük başından eşleşme: “sinovit” “tenosinovit” kartını çekmez
 const id=x.bag||x.yol.split('/').pop(),k=BAG[id==='dvt'?'tromboz':id];if(k)say.set(k,(say.get(k)||0)+1)}
 const sira=[...say].sort((a,b)=>b[1]-a[1]),sec=sira.slice(0,2).filter(x=>x[1]===sira[0][1]).map(([k])=>k);if(!sec.length)return{ad:[],metin:''};
 const yaz=k=>`${k.ad}. ${k.tek} Nasıl tanınır: ${k.tani.join(' ')} İlk yaklaşım: ${k.ilk.join(' ')} Neyle karışır: ${k.karis.map(a=>a.join(': ')).join('; ')}. FTR açısından: ${k.ftr}`;
 return{ad:sec.map(k=>k.ad),metin:sec.map(yaz).join('\n\n').slice(0,en)}}
