// Ana kitap · bölüm dersi ve sayfa fotoğrafları (js/kitap.js bölüm sayfasına bağlar).
// DERS: data/kitap-ders-<no>.js varsa dört sekme çizer: Öz · Hedef haritası · Marka rafı · Karar · Sına. Yeni bölüm = yeni veri dosyası + DERSLER'e numara.
// ÇALIŞMA SAYFASI: fotoğraflardan sıfırdan dizilen yeni sayfa js/kitap-sayfa.js'te (yapay zekâ modeliyle).
// FOTO: her bölümde "Fotoğraf ekle". Fotoğraflar küçültülüp yalnız bu cihazdaki IndexedDB'ye (ftr-kitap-foto) yazılır; yedeğe, depoya, internete çıkmaz.
import {$,$$,esc,karis,bildir} from './ortak.js';
import {cevap} from './depo.js';
import {pdfDizinCoz,sutunKes} from './kitap-motor.js';
import {sayfaBagla,csSatirlar} from './kitap-sayfa.js';
export const DERSLER=[43];
const norm=s=>String(s??'').toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[^a-z0-9]+/g,' ').trim();

// ---------- ders ----------
export const ekBul=(D,ad)=>D.ekler.find(e=>new RegExp(e[2],'i').test(ad.toLocaleLowerCase('tr')))||null;
const adIsaretli=(D,ad)=>{const e=ekBul(D,ad);if(!e)return esc(ad);const m=ad.toLocaleLowerCase('tr').match(new RegExp(e[2],'i'));return esc(ad.slice(0,m.index))+`<mark title="${esc(e[0]+': '+e[1])}">${esc(ad.slice(m.index))}</mark>`};
/** Soru havuzu: elle yazılanlar + her ilaç için "hangi hedef?" */
export function sorular(D){const hedefler=D.hedef.map(h=>h.ad),l=D.soru.map(([s,d,y,n])=>({s,d,y,n}));
 for(const h of D.hedef)for(const[ad,yapi]of h.ilac)l.push({s:`${ad} hangi hedefi bloke eder?`,d:h.ad,y:karis(hedefler.filter(x=>x!==h.ad)).slice(0,3),n:`${ad}: ${yapi}.`});
 const tum=D.hedef.flatMap(h=>h.ilac.map(i=>i[0])),yollar=Object.values(YOL).map(y=>y[0]);
 for(const[ad,m]of Object.entries(D.marka||{})){for(const mk of adlar(m))l.push({s:`“${mk}” kutusunun içindeki etken madde hangisi?`,d:ad,y:karis(tum.filter(x=>x!==ad)).slice(0,3),n:`${mk} = ${ad.toLocaleLowerCase('tr')}; ${YOL[m.yol][0].toLocaleLowerCase('tr')}.`});
  if(m.ozgun)l.push({s:`${ad} (${m.ozgun}) hangi yolla uygulanır?`,d:YOL[m.yol][0],y:[...yollar.filter(x=>x!==YOL[m.yol][0]),'Ağızdan tablet'],n:YOL[m.yol][1]+(m.not?' '+m.not:'')})}
 return l}
export const YOL={sc:['Cilt altı (SC)','Kullanıma hazır kalem ya da enjektör; eğitimden sonra hasta kendi yapabilir.'],iv:['Damar içi (IV)','İnfüzyon; hastanede uygulanır.'],'iv+sc':['IV ve SC','Hem infüzyon hem cilt altı biçimi var.']};
const adlar=m=>[m?.ozgun,...(m?.tr||[])].filter(Boolean);
const etiket=(D,ad)=>{const m=D.marka?.[ad];if(!m)return'';const y=YOL[m.yol];return`<div class="kd-etiket" data-yol="${m.yol}"><span class="kd-e-yol" title="${esc(y[1])}">${m.yol==='sc'?'💉':m.yol==='iv'?'💧':'💧💉'} ${esc(y[0])}</span><b>${m.ozgun?esc(m.ozgun):'Piyasa adı yok'}</b>${m.tr?.length?`<span class="kd-e-tr">Türkiye’de ayrıca: ${m.tr.map(esc).join(', ')}</span>`:''}<small>${esc(y[1])}${m.not?' '+esc(m.not):''}</small></div>`};
const hastaliklar=D=>[...new Set(D.hedef.flatMap(h=>h.hastalik))].sort((a,b)=>a.localeCompare(b,'tr'));

function ozCiz(y,D){y.innerHTML=`<ol class="kd-oz">${D.ozet.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
 <h3>İsim ilacı ele verir</h3><p class="kt-alt">Etken maddeyi ya da kutunun üstündeki adı yaz (rituksimab, Humira, Verxant…): hedefini, yapısını ve son ekin anlamını söyler.</p>
 <p><input class="kd-coz" type="search" placeholder="örn. rituksimab, Humira, Actemra" aria-label="İlaç adı" autocomplete="off" spellcheck="false"></p><div class="kd-coz-s" role="status"></div>
 <div class="kd-ek">${D.ekler.map(e=>`<article><b>${esc(e[0])}</b><span>${esc(e[1])}</span><small>${esc(e[3])}</small></article>`).join('')}</div>
 <h3>Başlamadan önce</h3><ul class="kd-once">${D.once.map(([a,b])=>`<li><label><input type="checkbox"> <b>${esc(a)}</b> ${esc(b)}</label></li>`).join('')}</ul>
 ${D.kutu.map(([ad,m])=>`<details class="kd-kutu"><summary>${esc(ad)}</summary><ul>${m.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`).join('')}`;
 const g=$('.kd-coz',y),s=$('.kd-coz-s',y);g.oninput=()=>{const q=norm(g.value);if(q.length<3){s.innerHTML='';return}const bul=[];for(const h of D.hedef)for(const i of h.ilac)if(norm(i[0]).includes(q)||adlar(D.marka?.[i[0]]).some(m=>norm(m).includes(q)))bul.push([h,i]);
  s.innerHTML=bul.length?bul.slice(0,4).map(([h,i])=>{const e=ekBul(D,i[0]);return`<p class="kd-coz-k"><b>${adIsaretli(D,i[0])}</b> → hedef <button type="button" class="cip" data-hedef-git="${h.id}">${esc(h.ad)}</button>${adlar(D.marka?.[i[0]]).length?` · <span class="kd-mk">${adlar(D.marka[i[0]]).map(esc).join(', ')}</span>`:''}<br>${esc(i[1])}.${e?` <i>${esc(e[0])}: ${esc(e[1])}.</i>`:' <i>Kitaptaki ek listesinde yok; yapısı tablodan.</i>'}</p>`}).join(''):'<p class="kt-alt">Bu derste böyle bir ilaç yok.</p>'}}
function haritaCiz(y,D,dr){const h=D.hedef.find(x=>x.id===dr.hedef)||D.hedef[0],uyan=x=>!dr.hastalik||x.hastalik.includes(dr.hastalik),ilac=h.ilac.find(i=>i[0]===dr.ilac)||h.ilac[0];
 y.innerHTML=`<p class="kd-sec"><label>Hastalıktan git <select class="kd-h"><option value="">Bütün hedefler</option>${hastaliklar(D).map(x=>`<option${x===dr.hastalik?' selected':''}>${esc(x)}</option>`).join('')}</select></label>${dr.hastalik?` <span class="kt-alt">${D.hedef.filter(uyan).length} hedef kullanılıyor; öbürleri soluk.</span>`:''}</p>
 <div class="kd-hedefler">${['sitokin','hücre'].map(t=>`<div><span class="kt-et">${t==='sitokin'?'Sitokin hedefli':'Hücre hedefli'}</span>${D.hedef.filter(x=>x.tur===t).map(x=>`<button type="button" data-hedef="${x.id}" aria-pressed="${x===h}"${uyan(x)?'':' class="soluk"'}>${esc(x.ad)}<small>${x.ilac.length}</small></button>`).join('')}</div>`).join('')}</div>
 <article class="kd-panel"><h3>${esc(h.ad)}</h3><p>${esc(h.ne)}</p>
  <div class="kd-ilaclar">${h.ilac.map(i=>`<button type="button" data-ilac="${esc(i[0])}" aria-pressed="${i===ilac}">${adIsaretli(D,i[0])}</button>`).join('')}</div>
  <div class="kd-ilac">${etiket(D,ilac[0])}<div><b>${esc(ilac[0])}</b> · ${esc(ilac[1])}<p>${esc(ilac[2])}</p></div></div>
  <p class="kd-hast">${h.hastalik.map(x=>`<button type="button" class="cip${x===dr.hastalik?' secili':''}" data-hast="${esc(x)}">${esc(x)}</button>`).join('')}</p>
  ${h.uyari.length?`<div class="kd-uyari"><b>Dikkat</b><ul>${h.uyari.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
  ${h.inci.length?`<div class="kd-inci"><b>Akılda kalsın</b><ul>${h.inci.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}</article>`}
function rafCiz(y,D,dr){const r=dr.raf,kutular=D.hedef.flatMap(h=>h.ilac.map(i=>({h,ad:i[0],m:D.marka?.[i[0]]}))).filter(x=>x.m?.ozgun&&(r.yol==='hepsi'||x.m.yol.includes(r.yol)));
 y.innerHTML=`<p>Eczane rafı: kutunun üstünde yazan adı gör, içindekini hatırla, sonra kutuya dokun. Reçetede ve epikrizde çoğu kez bu adlar geçer.</p>
  <p class="kd-raf-ust"><span class="sekme" role="group" aria-label="Uygulama yolu">${[['hepsi','Hepsi'],['sc','💉 Cilt altı'],['iv','💧 Damar içi']].map(([a,ad])=>`<button type="button" data-raf-yol="${a}" aria-pressed="${r.yol===a}">${ad}</button>`).join('')}</span>
   <span class="sekme" role="group" aria-label="Kutunun önü"><button type="button" data-raf-kip="marka" aria-pressed="${r.kip==='marka'}">Önce marka</button><button type="button" data-raf-kip="etken" aria-pressed="${r.kip==='etken'}">Önce etken madde</button></span>
   <button type="button" class="dg ikincil" data-raf-kapat>Hepsini kapat</button></p>
  <div class="kd-raf">${kutular.map(x=>{const ac=r.acik.has(x.ad),on=r.kip==='marka'?x.m.ozgun:x.ad,arka=r.kip==='marka'?x.ad:x.m.ozgun;return`<button type="button" class="kd-kutu-ilac${ac?' acik':''}" data-raf="${esc(x.ad)}" data-yol="${x.m.yol}" aria-pressed="${ac}"><span class="kd-k-yol">${x.m.yol==='sc'?'💉':x.m.yol==='iv'?'💧':'💧💉'}</span><b>${esc(on)}</b>${ac?`<span class="kd-k-arka">${esc(arka)}</span><small>${esc(x.h.ad)}${x.m.tr?.length?' · ayrıca '+x.m.tr.map(esc).join(', '):''}</small>`:'<small>dokun</small>'}</button>`}).join('')}</div>
  <p class="kt-alt">💉 cilt altı: ${esc(YOL.sc[1])} · 💧 damar içi: ${esc(YOL.iv[1])}</p>
  <p class="kucuk">Marka adları kitapta yok. Özgün marka adı ilacı geliştiren firmanınkidir; “ayrıca” yazanlar Türkiye’de satışta olduğunu 29 Aralık 2026’da ilacabak.com’dan doğruladığım biyobenzer ya da eş ürünlerdir. Liste eksik olabilir; bulunurluk ve geri ödeme değişir.</p>`}
function kararCiz(y,D,dr){y.innerHTML=D.karar.map(k=>{const sec=dr.karar[k.id];return`<section class="kd-karar"><h3>${esc(k.ad)}</h3><p>${esc(k.giris)}</p>
  <div class="kd-ksec">${k.secenek.map(([ad],i)=>`<button type="button" data-karar="${k.id}" data-i="${i}" aria-pressed="${sec===i}">${esc(ad)}</button>`).join('')}</div>
  ${sec!=null?`<ol class="kd-adim">${k.secenek[sec][1].map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:''}<p class="kt-alt">${esc(k.not)}</p><p class="kucuk">${esc(k.kaynak)}</p></section>`}).join('')}
function sinaCiz(y,D,dr){const t=dr.tur;if(!t){y.innerHTML=`<p>${sorular(D).length} soruluk havuzdan 10 soru: ilaç hangi hedefe gider, hangi hastada neye dikkat edilir.</p>${dr.son?`<p class="kd-skor">Son tur: <b>${dr.son.d} / ${dr.son.n}</b></p>`:''}<p><button type="button" class="dg" data-basla>Başla</button>${dr.yanlis.length?` <button type="button" class="dg ikincil" data-basla="yanlis">Yanlışlarımı sor (${dr.yanlis.length})</button>`:''}</p>`;return}
 if(t.i>=t.l.length){dr.son={d:t.dogru,n:t.l.length};dr.tur=null;return sinaCiz(y,D,dr)}
 const q=t.l[t.i];t.sik??=karis([q.d,...q.y]);y.innerHTML=`<div class="soru kd-soru"><p class="kt-et">${t.i+1} / ${t.l.length} · ${t.dogru} doğru</p><h3>${esc(q.s)}</h3>${t.sik.map(x=>`<button type="button" class="sik${t.secilen?(x===q.d?' dogru':x===t.secilen?' yanlis':''):''}" data-sik="${esc(x)}"${t.secilen?' disabled':''}>${esc(x)}</button>`).join('')}
  <div class="geri" role="status">${t.secilen?`<b>${t.secilen===q.d?'Doğru.':'Doğru yanıt: '+esc(q.d)+'.'}</b> ${esc(q.n)}`:''}</div>${t.secilen?'<button type="button" class="dg" data-sonraki>Sonraki</button>':''}</div>`}

function dersCiz(kap,D){const dr={sekme:'oz',hedef:D.hedef[0].id,hastalik:null,ilac:null,karar:{},tur:null,son:null,yanlis:[],raf:{yol:'hepsi',kip:'marka',acik:new Set}};
 kap.innerHTML=`<h2>Çalış <small class="kt-alt">kitaptan damıtılmış öz · ${esc(D.kaynak)}</small></h2><div class="sekme" role="group" aria-label="Ders bölümleri">${[['oz','Öz'],['harita','Hedef haritası'],...(D.marka?[['raf','Marka rafı']]:[]),['karar','Karar'],['sina','Sına']].map(([a,ad])=>`<button type="button" data-sekme="${a}">${ad}</button>`).join('')}</div><div class="kd-govde"></div>
  <p class="kucuk">Bu özet çalışmak içindir, reçete kaynağı değildir. Doz ve endikasyonda güncel KÜB ve kılavuz esastır; sayılar kitaptaki gibidir.</p>`;
 const g=$('.kd-govde',kap),ciz=()=>{$$('[data-sekme]',kap).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sekme===dr.sekme)));({oz:ozCiz,harita:haritaCiz,raf:rafCiz,karar:kararCiz,sina:sinaCiz})[dr.sekme](g,D,dr)};
 kap.addEventListener('click',e=>{const b=s=>e.target.closest(s);let x;
  if(x=b('[data-sekme]')){dr.sekme=x.dataset.sekme;return ciz()}
  if(x=b('[data-hedef-git]')){dr.sekme='harita';dr.hedef=x.dataset.hedefGit;dr.ilac=null;return ciz()}
  if(x=b('[data-hedef]')){dr.hedef=x.dataset.hedef;dr.ilac=null;return ciz()}
  if(x=b('[data-ilac]')){dr.ilac=x.dataset.ilac;return ciz()}
  if(x=b('[data-hast]')){dr.hastalik=dr.hastalik===x.dataset.hast?null:x.dataset.hast;return ciz()}
  if(x=b('[data-raf-yol]')){dr.raf.yol=x.dataset.rafYol;return ciz()}
  if(x=b('[data-raf-kip]')){dr.raf.kip=x.dataset.rafKip;dr.raf.acik.clear();return ciz()}
  if(b('[data-raf-kapat]')){dr.raf.acik.clear();return ciz()}
  if(x=b('[data-raf]')){const a=dr.raf.acik,k=x.dataset.raf;a.has(k)?a.delete(k):a.add(k);return ciz()}
  if(x=b('[data-karar]')){dr.karar[x.dataset.karar]=+x.dataset.i;return ciz()}
  if(x=b('[data-basla]')){const hav=x.dataset.basla==='yanlis'?dr.yanlis.splice(0):karis(sorular(D)).slice(0,10);dr.tur={l:hav,i:0,dogru:0};return ciz()}
  if(x=b('[data-sik]')){const t=dr.tur,q=t.l[t.i];if(t.secilen)return;t.secilen=x.dataset.sik;const d=t.secilen===q.d;if(d)t.dogru++;else if(!dr.yanlis.includes(q))dr.yanlis.push(q);
   cevap({tur:'kitap',yet:'tedavi',dogru:d,soru:q.s,secilen:t.secilen,dogruCevap:q.d,neden:q.n});return ciz()}
  if(b('[data-sonraki]')){const t=dr.tur;t.i++;t.secilen=null;t.sik=null;return ciz()}});
 kap.addEventListener('change',e=>{if(e.target.classList.contains('kd-h')){dr.hastalik=e.target.value||null;const ilk=D.hedef.find(h=>!dr.hastalik||h.hastalik.includes(dr.hastalik));if(dr.hastalik&&ilk&&!D.hedef.find(h=>h.id===dr.hedef).hastalik.includes(dr.hastalik)){dr.hedef=ilk.id;dr.ilac=null}ciz()}});
 ciz()}

// ---------- sayfa fotoğrafları (yalnız bu cihazda) ----------
const vt=()=>new Promise((ok,hata)=>{const r=indexedDB.open('ftr-kitap-foto',1);r.onupgradeneeded=()=>r.result.createObjectStore('foto',{keyPath:'id',autoIncrement:true}).createIndex('no','no');r.onsuccess=()=>ok(r.result);r.onerror=()=>hata(r.error)});
const is=async(kip,f)=>{const d=await vt();return new Promise((ok,hata)=>{const t=d.transaction('foto',kip),r=f(t.objectStore('foto'));t.oncomplete=()=>{d.close();ok(r?.result)};t.onerror=t.onabort=()=>{d.close();hata(t.error)}})};
export const fotoListe=no=>is('readonly',s=>s.index('no').getAll(no));
export const fotoKaydet=f=>is('readwrite',s=>s.put(f));
/** Uzun kenar 2000 pikseli geçmesin: yazı okunur kalır, depolama dolmaz. */
async function kucult(dosya){try{const b=await createImageBitmap(dosya),o=Math.min(1,2000/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*o);c.height=Math.round(b.height*o);c.getContext('2d').drawImage(b,0,0,c.width,c.height);b.close?.();
  return await new Promise(ok=>c.toBlob(x=>ok(x||dosya),'image/jpeg',.86))}catch{return dosya}}
// Fotoğraftaki yazı cihazda metne çevrilir (tesseract.js, lib/tesseract; Türkçe). Metin fotoğrafla birlikte yalnız bu cihazda durur.
const SAYFA={no:0,liste:[],adres:[],ocr:false,ciz:null};
let TS=null;const tess=()=>TS??=new Promise((ok,hata)=>{const s=document.createElement('script');s.src='lib/tesseract/tesseract.min.js';s.onload=()=>ok(window.Tesseract);s.onerror=()=>{TS=null;hata(Error('OCR yüklenemedi'))};document.head.append(s)});
/** Sayfanın orta kuşağında her dikey sütundaki mürekkep (zeminden belirgin koyu piksel) sayısı; sutunKes bununla sütunları bulur. Bulanıklaştırma yoksa boş döner (tek şerit). */
function murekkep(b){try{const en=600,boy=Math.max(8,Math.round(b.height*en/b.width)),ust=Math.round(boy*.25),h=Math.round(boy*.5),c=document.createElement('canvas');c.width=en;c.height=boy;const x=c.getContext('2d',{willReadFrequently:true});
  x.drawImage(b,0,0,en,boy);const d=x.getImageData(0,ust,en,h).data;if(!('filter' in x))return[];x.filter='blur(12px)';x.drawImage(b,0,0,en,boy);const z=x.getImageData(0,ust,en,h).data,p=new Float32Array(en);
  for(let i=0;i<d.length;i+=4)if(d[i]*.3+d[i+1]*.59+d[i+2]*.11<(z[i]*.3+z[i+1]*.59+z[i+2]*.11)*.75)p[(i>>2)%en]++;
  return Array.from(p,(_,i)=>(p[i-2]||0)+(p[i-1]||0)+p[i]+(p[i+1]||0)+(p[i+2]||0))}catch{return[]}}
async function ocrHepsi(kap,ciz){const bek=SAYFA.liste.filter(f=>!f.satir);if(!bek.length||SAYFA.ocr)return;SAYFA.ocr=true;let w;const kok=new URL('lib/tesseract/',document.baseURI).href;
 try{const T=await tess();w=await T.createWorker('tur',1,{workerPath:kok+'worker.min.js',corePath:kok,langPath:kok,gzip:true,workerBlobURL:false});
  for(const[i,f]of bek.entries()){const d=$('.kd-ocr-d',kap);if(d)d.textContent=`Metne çevriliyor: ${i+1} / ${bek.length}…`;const b=await createImageBitmap(f.blob),o=Math.max(1,Math.min(2.4,2200/Math.max(b.width,b.height)));const c=document.createElement('canvas'),en=c.width=Math.round(b.width*(o>1.15?o:1)),boy=c.height=Math.round(b.height*(o>1.15?o:1)),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(b,0,0,en,boy);
   // Sütunlar ayrı okunur: tek parça okununca iki sütunun satırları birbirine karışıyor.
   f.satir=[];for(const[a,z]of sutunKes(murekkep(b))){const sx=Math.round(a*en),sw=Math.round(z*en)-sx,p=document.createElement('canvas');p.width=sw;p.height=boy;p.getContext('2d').drawImage(c,sx,0,sw,boy,0,0,sw,boy);const{data}=await w.recognize(p);
    for(const l of data.lines||[]){const t=l.text.replace(/\s+/g,' ').trim();if(t.length>1)f.satir.push([t,(l.bbox.x0+sx)/en,l.bbox.y0/boy,(l.bbox.x1+sx)/en,l.bbox.y1/boy])}}b.close?.();await is('readwrite',s=>s.put(f))}}
 catch(x){console.error(x);bildir('Fotoğraf metne çevrilemedi.')}finally{SAYFA.ocr=false;try{await w?.terminate()}catch{}ciz()}}
/** Aranabilir PDF'i (tools/kitap-pdf.py) içe alır: sayfa görüntüleri ve hazır satır metinleri fotoğraf deposuna yazılır, OCR beklemez.
 *  Aynı bölümün önceki PDF sayfalarının yerine geçer; elle eklenen fotoğraflara dokunmaz. Dönen: bölüm numarası ya da 0. */
async function pdfAl(dosya){let u,y;try{u=new Uint8Array(await dosya.arrayBuffer());y=pdfDizinCoz(u)}catch{y=null}
 if(!y){bildir('Bu PDF’te arama dizini yok. Claude’un hazırladığı bolum-….pdf dosyasını seç.');return 0}
 try{const eski=(await fotoListe(y.no)).filter(f=>f.pdf),z=Date.now();
  await is('readwrite',s=>{for(const f of eski)s.delete(f.id);y.sayfa.forEach((p,i)=>s.add({no:y.no,blob:new Blob([u.slice(p.bas,p.son)],{type:'image/jpeg'}),z:z+i,satir:p.satir,pdf:1}))})}
 catch{bildir('PDF içe alınamadı (depolama dolu olabilir).');return 0}
 bildir(`Bölüm ${y.no}: ${y.sayfa.length} sayfa içe alındı, arama hazır.`);return y.no}
/** Satırlarda ara: sözcük başı eşleşmesi (ilk 5 harf), satır ve iki komşusu birlikte puanlanır. Dönen: [{i,puan,bulunan,eksik}] */
export function satirAra(satirlar,q,sinir=8){const soz=[...new Set(norm(q).split(' ').filter(w=>w.length>=2))];if(!soz.length)return[];const kok=w=>w.length>5?w.slice(0,5):w,n=satirlar.map(t=>' '+norm(t)+' '),var_=(t,w)=>w.length<=3?t.includes(' '+w+' '):t.includes(' '+kok(w));
 const l=[];n.forEach((t,i)=>{const kendi=soz.filter(w=>var_(t,w));if(!kendi.length)return;const cevre=(n[i-1]||'')+t+(n[i+1]||''),bul=soz.filter(w=>var_(cevre,w));if(bul.length<Math.min(soz.length,2))return;l.push({i,puan:bul.length*10+kendi.length,bulunan:bul,eksik:soz.filter(w=>!bul.includes(w))})});
 l.sort((a,b)=>b.puan-a.puan||a.i-b.i);const sec=[];for(const x of l){if(sec.some(y=>Math.abs(y.i-x.i)<2))continue;sec.push(x);if(sec.length>=sinir)break}return sec}
const isaretle=(t,soz)=>esc(t).replace(/[\p{L}\p{N}]+/gu,w=>soz.some(s=>s.length<=3?norm(w)===s:norm(w).startsWith(s.length>5?s.slice(0,5):s))?`<mark>${w}</mark>`:w);
async function fotoCiz(kap,no,degisti){let liste=[],adres=[];SAYFA.no=no;const bos=()=>{adres.forEach(URL.revokeObjectURL);adres=[]};
 const ciz=async()=>{bos();try{liste=await fotoListe(no)}catch{liste=[];kap.innerHTML='<h2>Sayfa fotoğrafları</h2><p class="kt-alt">Bu tarayıcı fotoğraf saklamaya izin vermiyor (gizli pencere olabilir).</p>';return}adres=liste.map(f=>URL.createObjectURL(f.blob));SAYFA.liste=liste;SAYFA.adres=adres;const cevrik=liste.filter(f=>f.satir).length;
  kap.innerHTML=`<h2>Sayfa fotoğrafları <small class="kt-alt">${liste.length?`${liste.length} fotoğraf · ${cevrik} tanesi aranabilir`:'henüz yok'}</small></h2>
   <p><label class="dg kd-ekle">＋ Fotoğraf ekle<input type="file" accept="image/*" multiple hidden></label> <label class="dg ikincil kd-ekle" title="Claude’un sayfa fotoğraflarından hazırladığı bolum-${no}.pdf dosyası">PDF içe aktar<input type="file" accept="application/pdf,.pdf" hidden data-pdf></label> <button type="button" class="dg ikincil" data-yapistir title="Kopyaladığın görseli ekler (Ctrl+V de olur)">Yapıştır</button> <span class="kt-alt">Bölümün sayfalarını çek, buraya ekle ya da kopyaladığın görseli yapıştır (Ctrl+V). Yalnız bu cihazda durur; yedeğe ve internete çıkmaz. Yazısı metne çevrilir, yukarıdaki arama kutusu içinde arar.</span></p>
   <p class="kd-ocr-d kt-alt" role="status">${liste.length>cevrik?`<button type="button" class="dg ikincil" data-ocr>${liste.length-cevrik} fotoğrafı metne çevir</button>`:''}</p>
   ${liste.length?`<div class="kd-foto">${liste.map((f,i)=>`<button type="button" data-foto="${i}" aria-label="Fotoğraf ${i+1}"><img src="${adres[i]}" alt="" loading="lazy"><span>${i+1}</span></button>`).join('')}</div>`:''}<div class="kd-buyuk" hidden></div>`;degisti?.(liste)};
 const buyuk=i=>{const y=$('.kd-buyuk',kap);if(i==null||!liste[i]){y.hidden=true;y.innerHTML='';return}y.hidden=false;y.dataset.i=i;
  y.innerHTML=`<div class="kd-b-ust"><b>${i+1} / ${liste.length}</b><button type="button" class="dg ikincil" data-fgit="${i-1}"${i?'':' disabled'}>‹</button><button type="button" class="dg ikincil" data-fgit="${i+1}"${i<liste.length-1?'':' disabled'}>›</button><button type="button" class="dg ikincil" data-fsil="${liste[i].id}">Sil</button><button type="button" class="dg" data-fkapat>Kapat</button></div><div class="kd-b-res"><img src="${adres[i]}" alt="Bölüm ${no}, fotoğraf ${i+1}"></div>`;y.scrollIntoView({block:'start',behavior:'smooth'})};
 const ekle=async d=>{let n=0;for(const f of d){try{const blob=await kucult(f);await is('readwrite',s=>s.add({no,blob,z:Date.now()}));n++}catch{}}bildir(n?`${n} fotoğraf eklendi.`:'Fotoğraf eklenemedi (depolama dolu olabilir).');await ciz();ocrHepsi(kap,ciz)};
 // Kopyala-yapıştır: sayfanın herhangi bir yerinde Ctrl+V (panoda görsel varsa) ya da "Yapıştır" düğmesi. Yazı kutusuna metin yapıştırmaya karışmaz.
 const yapis=e=>{if(!kap.isConnected)return;const d=[...(e.clipboardData?.files||[])].filter(f=>f.type.startsWith('image/'));if(!d.length)return;e.preventDefault();ekle(d)};
 document.addEventListener('paste',yapis);
 const panodan=async()=>{try{const d=[];for(const o of await navigator.clipboard.read()){const t=o.types.find(x=>x.startsWith('image/'));if(t)d.push(await o.getType(t))}if(d.length)return ekle(d);bildir('Panoda görsel yok. Önce bir görseli kopyala.')}catch{bildir('Panoya erişilemedi. Ctrl+V ile yapıştır.')}};
 kap.addEventListener('change',async e=>{if(e.target.type!=='file'||!e.target.files.length)return;const d=[...e.target.files];
  if('pdf' in e.target.dataset){const b=await pdfAl(d[0]);e.target.value='';if(b&&b!==no){location.hash='#/kitap/b/'+b;return}if(b)await ciz();return}e.target.value='';await ekle(d)});
 kap.addEventListener('click',async e=>{let x;if(x=e.target.closest('[data-foto]'))return buyuk(+x.dataset.foto);if(x=e.target.closest('[data-fgit]'))return buyuk(+x.dataset.fgit);if(e.target.closest('[data-fkapat]'))return buyuk(null);if(e.target.closest('[data-ocr]'))return ocrHepsi(kap,ciz);if(e.target.closest('[data-yapistir]'))return panodan();
  if(x=e.target.closest('[data-fsil]')){if(!confirm('Bu fotoğraf silinsin mi?'))return;await is('readwrite',s=>s.delete(+x.dataset.fsil));await ciz()}});
 SAYFA.ciz=ciz;await ciz();return()=>{document.removeEventListener('paste',yapis);if(SAYFA.ciz===ciz)SAYFA.ciz=null;bos()}}

// ---------- bölüm içi anlık arama (başlığın sağı): hazırlanan çalışma notları + sayfa fotoğraflarının metni + ders özü ----------
const dersMetni=D=>!D?[]:[...D.ozet.map(t=>['Öz',t]),...D.hedef.flatMap(h=>[[h.ad,h.ne],...h.ilac.map(i=>[h.ad+' · '+i[0],`${i[0]}: ${i[1]}. ${i[2]}`]),...h.uyari.map(t=>[h.ad+' · Dikkat',t]),...h.inci.map(t=>[h.ad+' · Akılda kalsın',t])]),...D.karar.flatMap(c=>c.secenek.map(([a,ad])=>[c.ad,a+': '+ad.join(' ')]).concat([[c.ad,c.not]])),...D.kutu.flatMap(([a,m])=>m.map(t=>[a,t]))];
function aramaBagla(k,D,cs){const kutu=$('.kt-ara',k);if(!kutu)return;const g=$('input',kutu),s=$('.kt-ara-s',kutu),ders=dersMetni(D);let son=[];
 const pop=(baslik,ic,sonra)=>{let d=$('dialog.kt-pop',k);if(!d){d=document.createElement('dialog');d.className='kt-pop';k.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-pop-x]'))d.close()})}d.innerHTML=`<header><b>${baslik}</b><button type="button" class="dg" data-pop-x>Kapat</button></header><div class="kt-pop-ic">${ic}</div>`;d.showModal();sonra?.(d)};
 const ara=()=>{const q=g.value.trim();if(q.length<2){s.hidden=true;s.innerHTML='';return}son=[];const soz=norm(q).split(' ').filter(w=>w.length>=2);
  SAYFA.liste.forEach((f,fi)=>{if(!f.satir)return;const st=f.satir.map(x=>x[0]);for(const r of satirAra(st,q,4))son.push({tur:'foto',fi,i:r.i,puan:r.puan,eksik:r.eksik,et:`Sayfa fotoğrafı ${fi+1}`,t:[st[r.i-1],st[r.i],st[r.i+1]].filter(Boolean).join(' ')})});
  // hazırlanan çalışma notları: temiz metin olduğu için fotoğraf eşleşmesinin önüne geçer
  for(const f of SAYFA.liste){if(!f.cs?.bloklar?.length)continue;const st=csSatirlar(f.cs);for(const r of satirAra(st.map(x=>x.t),q,4))son.push({tur:'not',fid:f.id,bi:st[r.i].bi,j:st[r.i].j,puan:r.puan+2,eksik:r.eksik,et:'Çalışma notu'+(st[r.i].ust?' · '+st[r.i].ust:''),t:st[r.i].t})}
  for(const r of satirAra(ders.map(x=>x[1]),q,6))son.push({tur:'ders',i:r.i,puan:r.puan-1,eksik:r.eksik,et:'Ders özü · '+ders[r.i][0],t:ders[r.i][1]});
  son.sort((a,b)=>b.puan-a.puan);son=son.slice(0,9);const bekleyen=SAYFA.liste.filter(f=>!f.satir).length;s.hidden=false;
  s.innerHTML=(son.length?son.map((r,n)=>`<button type="button" data-ara="${n}"><small>${esc(r.et)}${r.eksik.length?` · geçmeyen: ${esc(r.eksik.join(', '))}`:''}</small><span>${isaretle(r.t.length>230?r.t.slice(0,230)+'…':r.t,soz)}</span></button>`).join(''):'<p>Bu bölümde eşleşme yok.</p>')+
   (!SAYFA.liste.length?'<p class="kt-ara-not">Kitabın metninde aramak için aşağıdan sayfa fotoğraflarını ekle.</p>':bekleyen?`<p class="kt-ara-not">${bekleyen} fotoğraf henüz metne çevrilmedi.</p>`:'')};
 let zm;g.addEventListener('input',()=>{clearTimeout(zm);zm=setTimeout(ara,90)});g.addEventListener('focus',()=>{if(g.value.trim().length>=2)ara()});
 g.addEventListener('keydown',e=>{if(e.key==='Escape'){s.hidden=true;g.blur()}else if(e.key==='Enter'){e.preventDefault();$('[data-ara]',s)?.click()}});
 document.addEventListener('pointerdown',e=>{if(!kutu.contains(e.target))s.hidden=true});
 s.addEventListener('click',e=>{const b=e.target.closest('[data-ara]');if(!b)return;const r=son[+b.dataset.ara],soz=norm(g.value).split(' ').filter(w=>w.length>=2);s.hidden=true;
  if(r.tur==='not')return cs?.git(r.fid,r.bi,r.j);
  if(r.tur==='ders')return pop(esc(r.et),`<p class="kt-pop-metin">${isaretle(r.t,soz)}</p>`);
  const f=SAYFA.liste[r.fi],[,x0,y0,x1,y1]=f.satir[r.i],yuz=v=>(v*100).toFixed(2)+'%';
  pop(`${esc(r.et)} <small>${isaretle(f.satir[r.i][0],soz)}</small>`,`<div class="kt-pop-res"><img src="${SAYFA.adres[r.fi]}" alt=""><i style="left:${yuz(Math.max(0,x0-.01))};top:${yuz(Math.max(0,y0-.006))};width:${yuz(x1-x0+.02)};height:${yuz(y1-y0+.012)}"></i></div>`,d=>{const im=$('img',d),git=()=>$('i',d).scrollIntoView({block:'center'});im.complete?git():im.addEventListener('load',git,{once:true})})})}

export async function dersBagla(k,no){const dy=$('.kt-ders-yer',k),fy=$('.kt-foto-yer',k);let bos=null;
 let veri=null;if(dy&&DERSLER.includes(no)){try{const{DERS}=await import(`../data/kitap-ders-${no}.js`);veri=DERS;dersCiz(dy,DERS)}catch(x){console.error(x);dy.innerHTML='<p class="kt-alt">Ders yüklenemedi.</p>'}}
 else if(dy)dy.innerHTML='<h2>Çalış</h2><p class="kt-alt">Bu bölümün etkileşimli dersi henüz hazırlanmadı. Sayfaların fotoğraflarını Claude’a gönderince hazırlanır.</p>';
 const cy=$('.kt-cs-yer',k),cs=cy?sayfaBagla(cy,no,{kaydet:fotoKaydet,tazele:()=>SAYFA.ciz?.()}):null;
 if(fy)bos=await fotoCiz(fy,no,l=>cs?.ciz(l));aramaBagla(k,veri,cs);return()=>bos?.()}
