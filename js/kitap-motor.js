// Ana kitap motoru (saf işlevler; DOM yok): sayfa aralığı, ilerleme, hızlı kutu (bölüm · yazar · sayfa · video kodu), günlük hedef.
// Veri: data/kitap.js · Sayfa: js/kitap.js · Deneme: tests/kitap.test.mjs
import {BOLUM,KISIM,VIDEO,KITAP,EKSIK} from '../data/kitap.js';

export const norm=s=>String(s??'').toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[âà]/g,'a').replace(/[îì]/g,'i').replace(/[ûù]/g,'u').replace(/[^a-z0-9]+/g,' ').trim();

// Bölüm bitişi = sıradaki bölümün başlangıcından bir önceki sayfa. Sıradaki bölüm bilinmiyorsa (eksik içindekiler sayfası, kitabın sonu) bitiş bilinmez.
const SIRALI=[...BOLUM].sort((a,b)=>a.no-b.no);
export const BOLUMLER=SIRALI.map((b,i)=>{const s=SIRALI[i+1],bitis=b.sayfa&&s&&s.no===b.no+1&&s.sayfa?s.sayfa-1:null;
 return{...b,bitis,uzunluk:bitis?bitis-b.sayfa+1:null,cilt:KITAP.cilt.find(c=>b.no>=c[1]&&b.no<=c[2])[0],video:(VIDEO[b.no]||[]).map(([ek,id,ad,sn])=>({kod:b.no+'-'+ek,id,ad,sn,bolum:b.no}))}});
export const B=Object.fromEntries(BOLUMLER.map(b=>[b.no,b]));
export const VIDEOLAR=BOLUMLER.flatMap(b=>b.video);
export const V=Object.fromEntries(VIDEOLAR.map(v=>[v.kod,v]));
export const kisimAd=no=>KISIM.find(k=>k[0]===no)?.[1]||null;
export const komsu=no=>{const i=BOLUMLER.findIndex(b=>b.no===no);return{once:BOLUMLER[i-1]||null,sonra:BOLUMLER[i+1]||null}};
export const sureYaz=sn=>sn>=60?`${Math.floor(sn/60)}:${String(sn%60).padStart(2,'0')}`:`0:${String(sn).padStart(2,'0')}`;

// ---- kayıt: {b:{no:{d:'okuyor'|'bitti',s:kalınan sayfa,z:zaman}}, v:{kod:zaman}, gunluk:n} ----
export const bosKayit=()=>({b:{},v:{},gunluk:20});
export const onar=k=>{const o=bosKayit();if(!k||typeof k!=='object')return o;
 if(k.b&&typeof k.b==='object')for(const[no,x]of Object.entries(k.b))if(B[no]&&x&&typeof x==='object')o.b[no]={d:x.d==='bitti'||x.d==='okuyor'?x.d:null,s:Number.isFinite(+x.s)&&+x.s>0?Math.floor(+x.s):null,z:Number.isFinite(+x.z)?+x.z:0};
 if(k.v&&typeof k.v==='object')for(const[kod,z]of Object.entries(k.v))if(V[kod]&&z)o.v[kod]=+z||1;
 if(Number.isFinite(+k.gunluk)&&+k.gunluk>=1)o.gunluk=Math.min(300,Math.floor(+k.gunluk));return o};
export const durum=(k,no)=>k.b[no]?.d||(k.b[no]?.s?'okuyor':'yok');
/** Bölümde okunan sayfa sayısı: bitti = hepsi; okuyor = kalınan sayfaya kadar (o sayfa dahil). Uzunluğu bilinmeyen bölüm sayılmaz. */
export function okunan(k,b){if(!b.uzunluk)return 0;const x=k.b[b.no];if(!x)return 0;if(x.d==='bitti')return b.uzunluk;if(!x.s)return 0;return Math.max(0,Math.min(b.uzunluk,x.s-b.sayfa+1))}
/** Bir bölüm kümesinin özeti. */
export function ozet(k,liste=BOLUMLER){let sayfa=0,okundu=0,bitti=0,okuyor=0;for(const b of liste){sayfa+=b.uzunluk||0;okundu+=okunan(k,b);const d=durum(k,b.no);if(d==='bitti')bitti++;else if(d==='okuyor')okuyor++}
 const vl=liste.flatMap(b=>b.video);return{bolum:liste.length,bitti,okuyor,sayfa,okundu,yuzde:sayfa?Math.round(okundu/sayfa*100):0,video:vl.length,izlenen:vl.filter(v=>k.v[v.kod]).length}}
/** Kaldığın yer: en son dokunulan "okuyor" bölüm; yoksa bitmemiş ilk bölüm. */
export function kalinan(k){const oku=BOLUMLER.filter(b=>durum(k,b.no)==='okuyor').sort((a,b)=>(k.b[b.no].z||0)-(k.b[a.no].z||0))[0];if(oku)return{bolum:oku,sayfa:k.b[oku.no].s||oku.sayfa,basla:false};
 const ilk=BOLUMLER.find(b=>durum(k,b.no)!=='bitti');return ilk?{bolum:ilk,sayfa:ilk.sayfa,basla:true}:null}
/** Günde n sayfa ile kalan sayfa kaç günde biter. */
export function plan(kalanSayfa,gunluk,bugun=Date.now()){if(!(kalanSayfa>0)||!(gunluk>0))return null;const gun=Math.ceil(kalanSayfa/gunluk);return{gun,bitis:bugun+gun*864e5}}

// ---- hızlı kutu ----
/** "19-5", "19.5", "video 120-2a", "67 3" → video. Yalnız iki parçalı kod tanınır. */
export function kodCoz(q){const m=String(q??'').trim().match(/^(?:v(?:ideo)?\s*)?(\d{1,3})\s*[-–.\s_/]\s*(\d{1,2}\s*[a-c]?)$/i);if(!m)return null;return V[m[1]+'-'+m[2].replace(/\s+/g,'').toUpperCase()]||null}
/** Sayfa numarasından bölüm: o sayfayı içeren bölüm; aralığı bilinmeyen bölümde yalnız başlangıç sayfası tutar. */
export function sayfadanBolum(s){s=+s;if(!Number.isFinite(s))return null;let en=null;for(const b of BOLUMLER)if(b.sayfa&&b.sayfa<=s)en=b;if(!en)return null;
 if(en.bitis)return s<=en.bitis?en:null;return en.sayfa===s?en:{...en,tahmin:true}}
/** Tek kutu: video kodu · "s 915" / "sayfa 915" · bölüm numarası · başlık ve yazar sözcükleri. Dönen: [{tur:'video'|'bolum',...}] */
export function ara(q,sinir=12){const ham=String(q??'').trim();if(!ham)return[];const cikti=[];
 const v=kodCoz(ham);if(v)cikti.push({tur:'video',video:v,bolum:B[v.bolum],neden:'Video kodu'});
 const sm=ham.match(/^(?:s|sf|sayfa)\.?\s*(\d{1,4})$/i);if(sm){const b=sayfadanBolum(sm[1]);if(b)cikti.push({tur:'bolum',bolum:B[b.no],sayfa:+sm[1],neden:b.tahmin?`s. ${sm[1]} bu bölümde olabilir (bitiş sayfası bilinmiyor)`:`s. ${sm[1]} bu bölümde`});return cikti}
 if(/^\d{1,4}$/.test(ham)){const n=+ham;if(B[n])cikti.push({tur:'bolum',bolum:B[n],neden:'Bölüm '+n});const b=sayfadanBolum(n);if(b&&b.no!==n)cikti.push({tur:'bolum',bolum:B[b.no],sayfa:n,neden:`s. ${n} bu bölümde`});
  if(EKSIK&&n>=EKSIK.ilk&&n<=EKSIK.son&&!B[n])cikti.push({tur:'eksik',no:n,neden:EKSIK.not});return cikti}
 const sozcuk=norm(ham).split(' ').filter(Boolean);if(!sozcuk.length)return cikti;
 const puanla=metin=>{const n=' '+norm(metin)+' ';let p=0;for(const w of sozcuk){if(n.includes(' '+w+' '))p+=3;else if(n.includes(' '+w))p+=2;else if(w.length>=3&&n.includes(w))p+=1;else return 0}return p};
 const bl=BOLUMLER.map(b=>({b,p:puanla(b.ad)*2||puanla(b.yazar.join(' '))||puanla((kisimAd(b.kisim)||'')+' '+b.ad)})).filter(x=>x.p).sort((x,y)=>y.p-x.p||x.b.no-y.b.no);
 for(const x of bl)cikti.push({tur:'bolum',bolum:x.b,neden:puanla(x.b.ad)?'':puanla(x.b.yazar.join(' '))?x.b.yazar.join(', '):kisimAd(x.b.kisim)||''});
 for(const vd of VIDEOLAR)if(vd.ad&&puanla(vd.ad)&&!cikti.some(c=>c.video?.kod===vd.kod))cikti.push({tur:'video',video:vd,bolum:B[vd.bolum],neden:'Video başlığı'});
 return cikti.slice(0,sinir)}
