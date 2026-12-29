// Oda fotoğrafı motoru: saf, DOM yok. OCR kelimeleri (konumlu) → yatak satırları → kullanıcının onaylayacağı öneri → durum.
// Gizlilik: soyadı burada hemen baş harfe iner (hastaAd); çıktıda tam soyadı bulunmaz. Okunamayan yatağa dokunulmaz.
import {cinsDuzelt,hastaAd,ayniHasta,hocaHarf,sade,yatakKimlik,dolu,hucreTur,telsiz,karmaOdalar} from './oda-motor.js';import {HOCA} from '../data/oda.js';
const BILINEN=new Set(HOCA.map(x=>x[0]));
const ort=a=>{const s=[...a].sort((x,y)=>x-y);return s.length?s[s.length>>1]:0};
const rakam=t=>/^[1-9]$/.test(t)?+t:/^[Iıil|!]$/.test(t)?1:0;
/** Satırları yataya getiren eğim: y izdüşümünün en keskin olduğu açı (tan). */
function egim(k,H){let en=0,puan=-1;for(let i=-60;i<=60;i++){const m=i/1000,kova=new Map;for(const w of k){const b=Math.round((w.cy-m*w.cx)/(H*.35));kova.set(b,(kova.get(b)||0)+1)}let p=0;for(const n of kova.values())p+=n*n;p*=1-Math.abs(m)*6;if(p>puan){puan=p;en=m}}return en}
/** [{t,x,y,w,h}] → {yatak:[{oda,no,h,rez,hoca,cins}], odasiz}. Çizelge düzeni bulunamazsa (el yazısı) yatak boş döner. */
export function fotoCoz(kelime){let k=(kelime||[]).filter(w=>w&&String(w.t).trim()).map(w=>({t:String(w.t).trim(),x:+w.x,s:+w.x+ +w.w,cx:+w.x+w.w/2,cy:+w.y+w.h/2,h:+w.h}));
 const bos={yatak:[],odasiz:0};if(!k.length)return bos;const H=ort(k.map(w=>w.h))||1;k=k.map(w=>({...w,y:w.cy}));
 // perspektifte yan yana tabloların eğimi farklıdır: her tablo kendi eğimiyle düzeltilir
 const cx=k.filter(w=>/^y?atak/.test(sade(w.t))).map(w=>w.x).sort((a,b)=>a-b),parca=[];for(const x of cx)if(!parca.length||x-parca.at(-1)[1]>H*4)parca.push([x,x]);else parca.at(-1)[1]=x;
 const kesim=parca.slice(1).map(([x])=>{const o=k.filter(w=>/^y?oda|zel$/.test(sade(w.t))&&w.x<x&&x-w.x<H*14).map(w=>w.x);return Math.min(x,...o)-H*.5}),yer=x=>kesim.filter(c=>x>=c).length;
 for(let i=0;i<=kesim.length;i++){const l=k.filter(w=>yer(w.cx)===i);if(!l.length)continue;const m=egim(l,H);for(const w of l)w.y=w.cy-m*w.cx}
 const satir=(a,b)=>Math.abs(a.y-b.y)<H*.75;
 // çapa: "YATAK n" (Y harfi çizgiye değip düşebilir: "ATAK")
 const capa=[];for(const w of k){const a=/^y?atak([1-9])?$/.exec(sade(w.t));if(!a)continue;const n=a[1]?{s:w.s,no:+a[1]}:k.filter(q=>q!==w&&satir(q,w)&&q.x>=w.s-H*.3&&q.x-w.s<H*1.6&&rakam(q.t)).map(q=>({s:q.s,no:rakam(q.t)}))[0]||{s:w.s,no:0};capa.push({x:w.x,y:w.y,s:n.s,no:n.no})}
 // çizelge izi yoksa (el yazısında OCR birkaç sözcük yakalayabilir) hiçbir yatak yazılmaz: fotoğraf el yazısı yoluna gider
 if(capa.length<3||k.filter(w=>sade(w.t)==='hoca').length<2)return bos;
 // yan yana tablolar: çapaları x'e göre blokla
 const blok=[];for(const c of[...capa].sort((a,b)=>a.x-b.x)){const b=blok.at(-1);if(b&&c.x-b.at(-1).x<H*4)b.push(c);else blok.push([c])}
 const cikti=[];let odasiz=0,solSinir=-Infinity;
 blok.forEach((b,bi)=>{b.sort((x,y)=>x.y-y.y);const sonra=blok[bi+1]?Math.min(...blok[bi+1].map(c=>c.x)):Infinity,sagBas=Math.max(...b.map(c=>c.s));
  const sag=c=>k.filter(w=>satir(w,c)&&w.x>=c.s-H*.2&&w.s<sonra).sort((x,y)=>x.x-y.x);
  // hoca sütununun solu: "… Hoca" yazan hücrelerin ilk kelimesi
  const hx=[];for(const c of b){const l=sag(c),i=l.findIndex(w=>sade(w.t)==='hoca');if(i<0)continue;let j=i;while(j>0&&l[j].x-l[j-1].s<H*.9&&i-j<1)j--;hx.push(l[j].x)}
  const ortaH=ort(hx),yakin=hx.filter(x=>Math.abs(x-ortaH)<H*6),sinir=yakin.length?Math.min(...yakin)-H*.5:Infinity;
  // oda etiketleri: çapanın solunda "[ÖZEL|NORMAL] ODA n"
  const sol=k.filter(w=>w.x<sagBas&&w.x>solSinir),etiket=[];for(const w of sol){const a=/^oda([1-9])?$/.exec(sade(w.t));if(!a)continue;const n=a[1]?+a[1]:sol.filter(q=>satir(q,w)&&q.x>=w.s-H*.3&&q.x-w.s<H*1.6).map(q=>rakam(q.t)).find(Boolean);if(!n)continue;
   const yaninda=d=>sol.some(q=>d.test(sade(q.t))&&Math.abs(q.y-w.y)<H*1.8&&Math.abs(q.cx-w.cx)<H*7);etiket.push({y:w.y,n,tur:yaninda(/^.?zel$/)?'o':yaninda(/^norma/)?'n':''})}
  // yalın "ODA n": tabloda hiç ÖZEL yoksa normaldir; varsa türü belirsiz kalır
  if(!etiket.some(t=>t.tur==='o'))for(const t of etiket)t.tur='n'
  const adim=ort(b.slice(1).flatMap((c,i)=>c.no&&c.no===b[i].no+1?[c.y-b[i].y]:[]))||Math.min(...b.slice(1).map((c,i)=>c.y-b[i].y).filter(x=>x>H),H*4),komsu=(p,q)=>p&&q&&Math.abs(q.y-p.y)<adim*1.4;
  // numarası okunamayan yatak: hemen altındakinden ya da üstündekinden; ikisi de yoksa bırakılır
  for(let i=b.length-2;i>=0;i--)if(!b[i].no&&b[i+1].no>1&&komsu(b[i],b[i+1]))b[i].no=b[i+1].no-1;for(let i=1;i<b.length;i++)if(!b[i].no&&b[i-1].no&&komsu(b[i-1],b[i]))b[i].no=b[i-1].no+1;
  const grup=[];for(const c of b){if(!c.no){odasiz++;continue}const g=grup.at(-1);if(g&&c.no>g.at(-1).no&&c.y-g.at(-1).y<adim*(c.no-g.at(-1).no+.5))g.push(c);else grup.push([c])}
  // odanın etiketleri (başlık satırı + yan sütun) aynı şeyi söylemeli; söylemiyorsa yatak yazılmaz (yanlış odaya hasta koymaktansa)
  for(const g of grup){const y1=g[0].y-adim*(g[0].no-1+1.4),y2=g.at(-1).y+adim*.6,l0=etiket.filter(t=>t.y>=y1&&t.y<=y2),no=new Set(l0.map(t=>t.n)),tur=new Set(l0.map(t=>t.tur).filter(Boolean)),e=no.size===1&&tur.size===1?{n:[...no][0],tur:[...tur][0]}:null;
   if(!e){odasiz+=g.length;continue}
   for(const c of g){const l=sag(c),ad=l.filter(w=>w.cx<sinir);let hasta=ad;if(sinir===Infinity)hasta=ad.filter((w,i)=>i===0||ad.slice(1,i+1).every((q,z)=>q.x-ad[z].s<H*1.1));
    const h2=l.filter(w=>w.cx>=sinir),hc=[];for(const w of h2){if(hc.length&&w.x-hc.at(-1).s>H*1.1)break;if(!hc.length&&w.x-sinir>H*6)break;hc.push(w)}
    const c2=h2.filter(w=>!hc.includes(w)).map(w=>sade(w.t)).find(t=>t==='k'||t==='e'),ham=hasta.map(w=>w.t.replace(/[^\p{L}.\s]/gu,' ').trim()).filter(Boolean).join(' '),ht=hucreTur(ham),hh=hocaHarf(hc.map(w=>w.t.replace(/[^\p{L}\s]/gu,'')).join(' '));
    cikti.push({oda:e.tur+e.n,no:c.no,h:ht==='ad'?hastaAd(ham,true):'',rez:ht==='gun'||ht==='rez'?sade(ham).slice(0,40):'',hoca:BILINEN.has(hh)?hh:'',cins:c2?c2.toUpperCase():''})}}
  solSinir=sagBas});
 return{yatak:cikti,odasiz}}
/** El yazısı modelinin kayıtları → fotoCoz ile aynı biçim, el:true. Okunamayan ad ("?") ya da eksik oda/yatak numarası yazılmaz, sayılır. */
export function elCoz(yataklar){const c=[];let odasiz=0;for(const b of Array.isArray(yataklar)?yataklar:[]){const oda=+b?.oda,no=+b?.yatak;if(!(oda>0&&no>0)||/\?/.test(b.hasta||'')){odasiz++;continue}
  const ham=String(b.hasta||'').trim(),ht=hucreTur(ham),hh=/^\p{L}\.?$/u.test(String(b.hoca||'').trim())?b.hoca.trim()[0].toLocaleUpperCase('tr'):hocaHarf(String(b.hoca||'').replace(/[^\p{L}\s]/gu,''));
  c.push({oda:(b.tur==='ozel'?'o':'n')+oda,no,h:ht==='ad'?hastaAd(ham,true):'',rez:ht==='gun'||ht==='rez'?sade(ham).replace(/[^a-z ]/g,' ').trim().slice(0,40):'',hoca:BILINEN.has(hh)?hh:'',cins:'',tani:ht==='ad'?telsiz(b.tani).slice(0,120):'',el:true})}
 return{yatak:c,odasiz}}
const ayni=(a,b)=>a.h===b.h&&a.rez===b.rez,hastaAyni=(a,b)=>a===b||ayniHasta(a,b),hocaAyni=(a,b)=>!a||!b||a===b;
/** Yatağı yazmayan hastalar (yatış randevusu notu) → bekleyen önerileri. Telefon numarası hiçbir alana geçmez. */
export function bekleyenCoz(l){const c=[];for(const b of Array.isArray(l)?l:[]){const ham=String(b?.hasta||'');if(/\?/.test(ham))continue;const h=hucreTur(ham)==='ad'?hastaAd(ham,true):'';if(!h||c.some(x=>x.h===h))continue;const hh=hocaHarf(String(b.hoca||'').replace(/[^\p{L}\s]/gu,''));c.push({h,hoca:BILINEN.has(hh)?hh:'',cins:/^k/.test(sade(b.cins))?'K':/^e/.test(sade(b.cins))?'E':'',tani:'',sec:false})}return c}
/** Birden çok fotoğraf + kayıtlı durum → her yatak için bir satır. durum: yeni | bosalan | ayni | celiski | yok (fotoğrafta okunmadı).
 *  sec = varsayılan olarak uygulanacak mı. Dolu yatağı boşaltmak ve çelişkiler hep kullanıcının onayına kalır. */
export function fotoOneri(d,fotolar){const oku={};let bilinmeyen=0;for(const f of fotolar)for(const y of f.yatak){const k=yatakKimlik(y.oda,y.no);if(!d.yatak[k]){bilinmeyen++;continue}(oku[k]??=[]).push(y)}
 const satir=Object.entries(d.yatak).map(([k,e])=>{const l=oku[k],s={k,h:e.h,rez:e.rez,hoca:e.hoca,cins:e.cins,tani:e.tani,durum:'yok',sec:false,secenek:[]};if(!l)return s;
  const hoca=[...new Set(l.map(x=>x.hoca).filter(Boolean))],cins=[...new Set(l.map(x=>x.cins).filter(Boolean))];if(hoca.length===1)s.hoca=hoca[0];if(cins.length===1)s.cins=cins[0];
  const f=l.filter((x,i)=>l.findIndex(z=>ayni(z,x))===i);if(f.length>1){s.durum='celiski';s.secenek=f.map(x=>x.h||x.rez||'boş');s.h='';s.rez='';s.tani='';return s}
  const y=f[0];s.h=y.h;s.rez=y.rez;const yt=l.map(x=>x.tani).find(Boolean)||'';
  // aynı yatakta aynı ad, başka hoca: başka hasta sayılır, eski tanı yeni hastaya geçmez
  if(!hastaAyni(y.h,e.h)||y.h&&!hocaAyni(s.hoca,e.hoca))s.tani=yt;else if(!s.tani&&yt)s.tani=yt;s.el=f[0].el===true&&l.every(x=>x.el);
  if(ayni(y,e)){s.durum='ayni';s.sec=!s.el&&(s.hoca!==e.hoca||s.cins!==e.cins);if(s.tani!==e.tani)s.durum='yeni'}else if(!y.h&&dolu(e))s.durum='bosalan';else{s.durum='yeni';s.sec=!s.el}return s});
 // yatak değiştiren: aynı baş harf ve hoca, eski yatağında artık başkası/boş okunmuşsa tanısı peşinden gelir
 const alinan=new Set;for(const s of satir){if(s.durum!=='yeni'||!s.h)continue;const a=satir.filter(q=>q.k!==s.k&&!alinan.has(q.k)&&(q.durum==='yeni'||q.durum==='bosalan')&&!hastaAyni(d.yatak[s.k].h,s.h)&&ayniHasta(d.yatak[q.k].h,s.h)&&d.yatak[q.k].hoca===s.hoca);if(a.length===1){s.eski=a[0].k;s.tani=s.tani||d.yatak[a[0].k].tani;alinan.add(a[0].k);if(a[0].durum==='bosalan')a[0].sec=s.sec}} // taşınanın eski yatağı onunla birlikte boşalır: hasta iki yatakta kalmaz
 return{satir,bilinmeyen}}
/** Onaylanan satırları yeni bir durum nesnesine yazar; seçilmeyen yatak aynen kalır. eslesen: tanı → konu kimliği. */
export function fotoUygula(d,satir,eslesen=()=>'',simdi=Date.now()){const n=JSON.parse(JSON.stringify(d)),ozet={yazilan:0,bosalan:0};
 for(const s of satir){const e=d.yatak[s.k];if(!s.sec||!e)continue;const h=hastaAd(s.h),kay=s.eski&&ayniHasta(d.yatak[s.eski]?.h,h)?d.yatak[s.eski]:h&&ayniHasta(e.h,h)&&(s.durum==='elle'||hocaAyni(s.hoca,e.hoca))?e:null,tani=h?telsiz(s.tani).slice(0,120):'';
  n.yatak[s.k]={hoca:s.hoca||e.hoca,cins:s.cins==='E'||s.cins==='K'?s.cins:e.cins,h,tani,konu:!tani?'':kay&&kay.tani===tani?kay.konu:eslesen(tani)||'',not:h&&kay?kay.not:'',rez:h?'':String(s.rez||'').slice(0,40),z:h?(kay?.z||simdi):0,...(h&&kay?.ce?{ce:true,cins:kay.cins}:{})};
  ozet.yazilan++;if(!h&&e.h)ozet.bosalan++}
 // yatak değiştiren hasta: eski yatağının satırı işaretlenmemiş olsa da eski yatak boşalır (aynı hasta iki yatakta görünmesin)
 for(const s of satir){const h=s.sec&&s.eski&&hastaAd(s.h);if(!h||!ayniHasta(d.yatak[s.eski]?.h,h)||satir.some(q=>q.k===s.eski&&q.sec))continue;const y=n.yatak[s.eski];Object.assign(y,{h:'',tani:'',konu:'',not:'',z:0});delete y.ce;ozet.bosalan++}
 if(ozet.yazilan){const once=new Set(karmaOdalar(d));cinsDuzelt(n);n.guncel=simdi;ozet.karma=karmaOdalar(n).filter(a=>!once.has(a))}return{durum:n,ozet}}
