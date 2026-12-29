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

// ---------- aranabilir PDF (tools/kitap-pdf.py çıktısı) ----------
// PDF'in içinde iki şey durur: arama dizini (%FTR-KITAP-1 … %FTR-KITAP-SON arası JSON) ve her sayfanın JPEG'i (başında "FTRKITAP:<no>:<sıra>;" izi).
// Böylece PDF kitaplığı gerekmeden sayfa görüntüleri ve satırları dosyadan doğrudan alınır.
const baytAra=(u,iz,bas=0)=>{dis:for(let i=Math.max(0,bas),n=u.length-iz.length;i<=n;i++){if(u[i]!==iz[0])continue;for(let j=1;j<iz.length;j++)if(u[i+j]!==iz[j])continue dis;return i}return -1};
/** Dönen: {no,uretim,sayfa:[{bas,son,satir}]} (bas–son: JPEG'in dosyadaki bayt aralığı) ya da dizin yoksa/bozuksa null. */
export function pdfDizinCoz(u){const kod=s=>new TextEncoder().encode(s),a=baytAra(u,kod('%FTR-KITAP-1\n'));if(a<0)return null;const b=baytAra(u,kod('\n%FTR-KITAP-SON'),a);if(b<0)return null;
 let y;try{y=JSON.parse(new TextDecoder().decode(u.subarray(a+13,b)))}catch{return null}
 if(!Number.isInteger(y?.no)||!Array.isArray(y.sayfa)||!y.sayfa.length)return null;const sayfa=[];let son=0;
 for(const[i,s]of y.sayfa.entries()){const iz=kod(`FTRKITAP:${y.no}:${String(i).padStart(4,'0')};`);let p=baytAra(u,iz,son);if(p<0)p=baytAra(u,iz);
  if(p<6||u[p-6]!==0xFF||u[p-5]!==0xD8||!(s.u>0)||p-6+s.u>u.length)return null;son=p-6+s.u;sayfa.push({bas:p-6,son,satir:Array.isArray(s.satir)?s.satir.filter(l=>Array.isArray(l)&&typeof l[0]==='string'&&l.length===5):[]})}
 return{no:y.no,uretim:String(y.uretim||''),sayfa}}

// ---------- PDF yazıcı: bölümün fotoğraflarından aranabilir PDF (cihazda, kitaplıksız) ----------
// Her sayfa = JPEG + görünmez metin (OCR satırları, satır kutusuna yayılır). Türkçe harfler için kendi kod tablosu + ToUnicode kullanılır; yazı tipi gömülmez.
// Çıktı tools/kitap-pdf.py ile aynı biçimdedir: içinde arama dizini ve sayfa izleri durur, pdfDizinCoz geri okur ("PDF içe aktar").
/** JPEG başlığından en, boy, renk bileşeni sayısı. JPEG değilse null. */
export function jpegOlcu(u){if(!u||u[0]!==0xFF||u[1]!==0xD8)return null;let i=2;while(i+9<u.length){if(u[i]!==0xFF)return null;const m=u[i+1];if(m===0xFF){i++;continue}if(m===0xD8||(m>=0xD0&&m<=0xD7)||m===0x01){i+=2;continue}const n=u[i+2]<<8|u[i+3];
  if(m>=0xC0&&m<=0xCF&&m!==0xC4&&m!==0xC8&&m!==0xCC)return{boy:u[i+5]<<8|u[i+6],en:u[i+7]<<8|u[i+8],renk:u[i+9]};if(m===0xDA||n<2)return null;i+=2+n}return null}
const izsiz=u=>{if(u[2]===0xFF&&u[3]===0xFE){const n=u[4]<<8|u[5];if(new TextDecoder().decode(u.subarray(6,15))==='FTRKITAP:'){const y=new Uint8Array(u.length-n-2);y.set(u.subarray(0,2));y.set(u.subarray(4+n),2);return y}}return u};
/** sayfalar: [{jpeg:Uint8Array, satir:[[metin,x0,y0,x1,y1]]}] → PDF baytları (Uint8Array). JPEG olmayan sayfa atlanır; hiç sayfa kalmazsa null. */
export function pdfYaz(no,sayfalar,uretim=''){const kod=new TextEncoder(),EN=595,par=[];let boyut=0;const yer=[];
 const yaz=x=>{const b=typeof x==='string'?kod.encode(x):x;par.push(b);boyut+=b.length},nesne=(n,govde)=>{yer[n]=boyut;yaz(`${n} 0 obj\n`);for(const g of[].concat(govde))yaz(g);yaz('\nendobj\n')},akis=(n,sozluk,veri)=>nesne(n,[`<<${sozluk}/Length ${veri.length}>>\nstream\n`,veri,'\nendstream']);
 const tablo=new Map([[' ',32]]),kodla=t=>{let h='';for(const c of t.replace(/\s+/g,' ')){let k=tablo.get(c);if(!k){if(c.length>1||tablo.size>=224)k=32;else{k=32+tablo.size;tablo.set(c,k)}}h+=k.toString(16).padStart(2,'0')}return h};
 const hazir=[];for(const s of sayfalar){const o=jpegOlcu(s.jpeg);if(!o||!o.en||!o.boy)continue;const i=hazir.length,iz=kod.encode(`FTRKITAP:${no}:${String(i).padStart(4,'0')};`),ham=izsiz(s.jpeg),j=new Uint8Array(ham.length+iz.length+4);
  j.set([0xFF,0xD8,0xFF,0xFE,iz.length+2>>8,iz.length+2&255]);j.set(iz,6);j.set(ham.subarray(2),6+iz.length);hazir.push({j,o,satir:(s.satir||[]).filter(l=>Array.isArray(l)&&typeof l[0]==='string'&&l.length===5)})}
 if(!hazir.length)return null;const say=hazir.length,r=x=>+x.toFixed(2);
 yaz('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
 nesne(1,'<</Type/Catalog/Pages 2 0 R>>');nesne(2,`<</Type/Pages/Count ${say}/Kids[${hazir.map((_,i)=>`${6+i*3} 0 R`).join(' ')}]>>`);
 const icerik=hazir.map(({o,satir})=>{const H=EN*o.boy/o.en;let c=`q ${EN} 0 0 ${r(H)} 0 0 cm /Im Do Q\nBT 3 Tr\n`;for(const[t,x0,y0,x1,y1]of satir){const m=t.replace(/\s+/g,' ').trim(),n=[...m].length,w=(x1-x0)*EN,h=(y1-y0)*H;if(!n||!(w>0)||!(h>0))continue;const fs=Math.max(3,Math.min(40,h*.8));
   c+=`/F1 ${r(fs)} Tf ${r(Math.max(10,Math.min(400,w/(n*.5*fs)*100)))} Tz 1 0 0 1 ${r(x0*EN)} ${r(H*(1-y1)+h*.22)} Tm <${kodla(m)}> Tj\n`}return{c:c+'ET',H}});
 nesne(3,`<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding/FirstChar 32/LastChar 255/Widths[${Array(224).fill(500).join(' ')}]/ToUnicode 4 0 R>>`);
 const es=[...tablo].map(([c,k])=>`<${k.toString(16).padStart(2,'0')}> <${c.charCodeAt(0).toString(16).padStart(4,'0')}>`),bloklar=[];for(let i=0;i<es.length;i+=100)bloklar.push(`${Math.min(100,es.length-i)} beginbfchar\n${es.slice(i,i+100).join('\n')}\nendbfchar\n`);
 akis(4,'',kod.encode(`/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo <</Registry (Adobe)/Ordering (UCS)/Supplement 0>> def\n/CMapName /FTRKitap def\n/CMapType 2 def\n1 begincodespacerange\n<00> <FF>\nendcodespacerange\n${bloklar.join('')}endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend`));
 akis(5,'/Type/FTRKitapDizin',kod.encode('%FTR-KITAP-1\n'+JSON.stringify({surum:1,no,uretim,sayfa:hazir.map(({j,o,satir})=>({u:j.length,en:o.en,boy:o.boy,satir}))})+'\n%FTR-KITAP-SON\n'));
 hazir.forEach(({j,o},i)=>{const n=6+i*3;nesne(n,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${EN} ${r(icerik[i].H)}]/Resources<</Font<</F1 3 0 R>>/XObject<</Im ${n+2} 0 R>>>>/Contents ${n+1} 0 R>>`);akis(n+1,'',kod.encode(icerik[i].c));
  akis(n+2,`/Type/XObject/Subtype/Image/Width ${o.en}/Height ${o.boy}/ColorSpace/${o.renk===1?'DeviceGray':o.renk===4?'DeviceCMYK':'DeviceRGB'}/BitsPerComponent 8/Filter/DCTDecode`,j)});
 const xref=boyut,top=6+say*3;yaz(`xref\n0 ${top}\n0000000000 65535 f \n`);for(let n=1;n<top;n++)yaz(String(yer[n]).padStart(10,'0')+' 00000 n \n');yaz(`trailer\n<</Size ${top}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF\n`);
 const u=new Uint8Array(boyut);let k=0;for(const b of par){u.set(b,k);k+=b.length}return u}

// ---------- sütun ayırma (OCR öncesi) ----------
/** p: sayfanın orta kuşağında her dikey sütundaki mürekkep miktarı. Dönen: [[bas,son]] 0–1 oranlı şeritler (sütunlar, komşu sayfa kenarı).
 *  Yazı alanının içinde mürekkebin neredeyse hiç olmadığı dikey boşluklardan keser; emin değilse sayfayı tek şerit bırakır. */
export function sutunKes(p){const en=p.length,yuzde=(a,q)=>{const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor(s.length*q))]||0},e0=yuzde(p,.6)*.5;let sol=-1,sag=-1,dolu=0;
 for(let i=0;i<en;i++)if(p[i]>e0){if(sol<0)sol=i;sag=i;dolu++}if(!(e0>0)||dolu<en*.3)return[[0,1]];
 const esik=yuzde(Array.from(p).slice(sol,sag),.5)*.12,pay=Math.floor((sag-sol)*.08),kes=[];let x=sol+pay;
 while(x<sag-pay){if(p[x]<=esik){let y=x;while(y<sag&&p[y]<=esik)y++;if(y-x>=en*.006)kes.push((x+y)/2/en);x=y+Math.floor(en*.08)}else x++}
 const s=[0,...kes.slice(0,5),1];return s.slice(0,-1).map((a,i)=>[a,s[i+1]])}
