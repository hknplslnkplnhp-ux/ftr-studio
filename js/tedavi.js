// Tedavi atlası: #/ilac[/<id>] (İlaçlar) ve #/rehab[/<id>] (Rehabilitasyon). Veri: data/ilac.js, data/rehab.js. Stil: css/tedavi.css. Test: tests/tedavi.test.mjs.
// Liste: arama, grup süzgeci ve "Hastamda … var" süzgeci (seçilen duruma göre kartlar uygun / dikkat / kullanma diye ayrışır ve sıralanır).
// İlaçta tedavi basamakları (hastalık seç, merdiveni gör), rehabilitasyonda ısının derinlik haritası; ikisinde de tek bakışta özel durum matrisi.
// Kart: hekimin sırasıyla numaralı duraklar. "Önce kendin söyle" kipi durakları kapatır; başlığa dokununca açılır.
// Seçimler yalnız bu cihazda durur (localStorage 'ftr-tedavi'). Saf işlevler (uygunluk, sirala, ara, dalga, derinlik) DOM'suz denenir.
import {$,$$,esc,bildir} from './ortak.js';import {cssYukle} from './daktilo.js';

const duz=s=>String(s??'').toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
const KOD={x:['Kullanılmaz','Uygulanmaz'],d:['Dikkat','Dikkat'],ok:['Kullanılabilir','Uygulanabilir']},AGIR={ok:0,d:1,x:2};
/** Seçili durumlara göre kartın en ağır kodu ve nedenleri. secili boşsa kod null. */
export function uygunluk(kart,secili){const l=secili.filter(k=>kart.durum?.[k]).map(k=>[k,...kart.durum[k]]);if(!l.length)return{kod:null,neden:[]};
 return{kod:l.reduce((a,x)=>AGIR[x[1]]>AGIR[a]?x[1]:a,'ok'),neden:l.sort((a,b)=>AGIR[b[1]]-AGIR[a[1]])}}
/** Uygun olan öne, kullanılmayacak olan sona; eşitlerde özgün sıra korunur. */
export const sirala=(liste,secili)=>secili.length?liste.map((k,i)=>[k,AGIR[uygunluk(k,secili).kod]??0,i]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]).map(x=>x[0]):liste;
const metin=k=>duz([k.ad,k.uzun,k.sinif,k.kisa,...(k.nicin||[]),...(k.nezaman||[])].filter(Boolean).join(' '));
/** Her sözcük kartın adında, sınıfında, kısa tanımında ya da endikasyonunda geçmeli. */
export function ara(liste,q){const ts=duz(q).split(/\s+/).filter(Boolean);return ts.length?liste.filter(k=>{const m=metin(k);return ts.every(t=>m.includes(t))}):liste}
const orta=v=>Array.isArray(v)?(v[0]+v[1])/2:v,aralik=(v,b)=>v==null?'':(Array.isArray(v)?v[0]===v[1]?v[0]:`${v[0]}–${v[1]}`:v)+' '+b;
/** Akım kipinin şematik dalga biçimi: {d: bir dönemlik yol, donem: px, sn: animasyon süresi, burst}. Atım genişliği görünsün diye büyütülmüştür. */
export function dalga(mod,{g=300,y=34,h=20}={}){const hz=Math.max(.5,orta(mod.hz)),burst=/burst/i.test(mod.ad),pw=mod.pw==null?null:orta(mod.pw);
 const sayi=burst?3:Math.min(12,Math.max(2,Math.round(hz<=10?hz:8))),donem=g/sayi,w=pw==null?donem/2:Math.min(donem*.42,Math.max(3,pw/1000*donem*(hz/40)+3));let d='';
 for(let i=0;i<sayi*2;i++){const x=i*donem;if(pw==null){d+=`M${x.toFixed(1)} ${y}q${(donem/4).toFixed(1)} ${-h*2} ${(donem/2).toFixed(1)} 0t${(donem/2).toFixed(1)} 0`;continue}
  if(burst){for(let j=0;j<5;j++){const bx=x+j*donem*.09;d+=`M${bx.toFixed(1)} ${y}v${-h}h${(donem*.03).toFixed(1)}v${h*2}h${(donem*.03).toFixed(1)}v${-h}`}d+=`M${x.toFixed(1)} ${y}h${donem.toFixed(1)}`;continue}
  d+=`M${x.toFixed(1)} ${y}v${-h}h${w.toFixed(1)}v${h*2}h${w.toFixed(1)}v${-h}H${(x+donem).toFixed(1)}`}
 return{d,donem,burst,sn:+Math.min(1.4,Math.max(.16,1/hz)).toFixed(2)}}
// Derinlik haritası: şematik doku katmanları (milimetre). Kalınlıklar kişiye ve bölgeye göre değişir; yalnız karşılaştırma içindir.
export const KATMAN=[['Cilt',0,3],['Cilt altı yağ',3,12],['Kas',12,45],['Kemik',45,55]];
/** mm aralığını 0–1 ölçeğine çevirir (harita yüksekliği 55 mm sayılır). */
export const derinlik=mm=>{const son=KATMAN.at(-1)[2];return[Math.min(1,mm[0]/son),Math.min(1,mm[1]/son)]};

// ---- ayar: iki bölümün farkları ----
const RENK=['caba','patoloji','hareket','vurgu','iyi'];
const BOLUM={
 ilac:{ad:'İlaçlar',tekil:'ilaç',veri:()=>import('../data/ilac.js').then(m=>({liste:m.ILAC,grup:m.ILAC_GRUP,durum:m.ILAC_DURUM,hastalik:m.HASTALIK})),kod:0,
  ozet:'Romatoloji ve kas iskelet hastalıklarında kullanılan ilaçlar. Her kart hekimin sırasını izler: niçin, ne zaman, başlamadan önce, nasıl başlanır, doz, izlem, yan etki, dikkat.',
  kunye:[['yol','Veriliş'],['siklik','Sıklık'],['etki','Etkinin başlaması'],['gebelik','Gebelikte']],alt:k=>k.sinif,
  uyari:'Bu kartlar öğrenmek içindir ve bir hekim tarafından denetlenmedi. Dozların çoğu Avrupa ve ABD ürün bilgilerinden alındı; Türkiye’deki kısa ürün bilgisi (KÜB) farklı olabilir. Reçete yazarken güncel KÜB’e bak.'},
 rehab:{ad:'Rehabilitasyon',tekil:'yöntem',veri:()=>import('../data/rehab.js').then(m=>({liste:m.REHAB,grup:m.REHAB_GRUP,durum:m.REHAB_DURUM})),kod:1,
  ozet:'Fizik tedavi ajanları ve egzersiz. Her kart bir istem yazabilmen için gerekenleri sırayla verir: nedir, nasıl etki eder, ne zaman yazılır, parametreler, uygulama, kontrendikasyon, istem örneği.',
  kunye:[['sure','Seans süresi'],['seans','Seans sayısı'],['his','Hasta ne hisseder'],['hedef','Hedef']],alt:k=>k.uzun,
  uyari:'Bu kartlar öğrenmek içindir ve bir hekim tarafından denetlenmedi. Parametrelerin bir bölümü ders kitaplarının bellekteki özetinden yazıldı; kaynak listesindeki her kitap yazım sırasında açılmadı. Cihazın kılavuzu ve kliniğin protokolü esas alınır.'}};
const K='ftr-tedavi';let A={};
const oku=()=>{try{const j=JSON.parse(localStorage.getItem(K));A=j&&typeof j==='object'?j:{}}catch{A={}}for(const b of Object.keys(BOLUM)){const x=A[b]&&typeof A[b]==='object'?A[b]:{};A[b]={durum:Array.isArray(x.durum)?x.durum:[],grup:typeof x.grup==='string'?x.grup:'',has:typeof x.has==='string'?x.has:'',sina:!!x.sina}}};
const yaz=()=>{try{localStorage.setItem(K,JSON.stringify(A))}catch{}};
const renk=(V,g)=>RENK[Math.max(0,V.grup.findIndex(x=>x[0]===g))%RENK.length],grupAd=(V,g)=>V.grup.find(x=>x[0]===g)?.[1]||g,durumAd=(V,k)=>V.durum.find(x=>x[0]===k)?.[1]||k;
const sade=s=>String(s).replace(/^\d+\.\s*/,'');/* basamak adının başındaki numara (büyük rakam zaten yazıyor) */
const rozet=(u,B)=>u.kod?`<span class="td-uy u-${u.kod}">${KOD[u.kod][B.kod]}</span>`:'';

// ---- liste ----
const karo=(k,b,B,V,sec)=>{const u=uygunluk(k,sec);return`<a class="td-k${u.kod?' u-'+u.kod:''}" href="#/${b}/${k.id}" style="--kc:var(--${renk(V,k.grup)})"><span class="td-kg">${esc(grupAd(V,k.grup))}</span><b>${esc(k.ad)}</b><small>${esc(B.alt(k)||'')}</small><span class="td-kk">${esc(k.kisa)}</span>${u.kod?`<span class="td-kn">${rozet(u,B)}<i>${esc(durumAd(V,u.neden[0][0]))}: ${esc(u.neden[0][2])}</i></span>`:`<span class="td-kn"><i>${esc(k.kunye[B.kunye[0][0]])} · ${esc(k.kunye[B.kunye[1][0]])}</i></span>`}</a>`};
const cip=(l,sec,ad)=>l.map(([k,a,n])=>`<button type="button" class="td-cip" data-${ad}="${k}" aria-pressed="${sec.includes(k)}">${esc(a)}${n!=null?`<small>${n}</small>`:''}</button>`).join('');
function basamakH(V,S,B){const H=V.hastalik;if(!H?.length)return'';const h=H.find(x=>x.id===S.has)||H[0];
 return`<section class="td-bant td-bas" aria-label="Tedavi basamakları"><header><h2>Tedavi basamakları</h2><p>Hastalığı seç; hekimin çıktığı basamakları ve her basamaktaki ilaçları gör.</p></header><div class="td-sek" role="tablist">${H.map(x=>`<button type="button" role="tab" aria-selected="${x===h}" data-has="${x.id}">${esc(x.ad)}</button>`).join('')}</div>
 <ol class="td-mer">${h.basamak.map((s,i)=>`<li style="--i:${i}"><b>${i+1}</b><div><h3>${esc(sade(s.ad))}</h3><p>${esc(s.ne)}</p><p class="td-mi">${s.ilac.map(id=>{const k=V.liste.find(x=>x.id===id);if(!k)return'';const u=uygunluk(k,S.durum);return`<a href="#/ilac/${id}" class="${u.kod?'u-'+u.kod:''}" style="--kc:var(--${renk(V,k.grup)})">${esc(k.ad)}</a>`}).join('')}</p></div></li>`).join('')}</ol><p class="td-not">${esc(h.not)}</p></section>`}
function derinH(V){const l=V.liste.filter(k=>k.derin);if(!l.length)return'';const son=KATMAN.at(-1)[2];
 return`<section class="td-bant td-der" aria-label="Isının derinlik haritası"><header><h2>Isı nereye kadar iner?</h2><p>Her sütun bir ısı ajanının etkili ısıttığı yaklaşık derinliği gösterir. Katman kalınlıkları şematiktir.</p></header>
 <div class="td-kesit" style="--n:${l.length}"><div class="td-kat" aria-hidden="true">${KATMAN.map(([ad,a,b])=>`<span style="--a:${a/son};--b:${b/son}"><i>${ad}</i></span>`).join('')}</div>
 ${l.map((k,i)=>{const[a,b]=derinlik(k.derin.mm);return`<a class="td-sut" href="#/rehab/${k.id}" style="--i:${i};--a:${a};--b:${b};--kc:var(--${renk(V,k.grup)})" title="${esc(k.derin.not)}"><span class="td-sa"><b>${esc(k.ad)}</b><small>${aralik(k.derin.mm,'mm')}</small></span><span class="td-yol"><span class="td-isi"></span></span></a>`}).join('')}</div></section>`}
function matrisH(V,B,b,l){return`<details class="td-bant td-mat"><summary>Tek bakışta: özel durum çizelgesi</summary><div class="td-mk"><table><thead><tr><th scope="col">${esc(B.ad)}</th>${V.durum.map(([k,a])=>`<th scope="col"><span>${esc(a)}</span></th>`).join('')}</tr></thead>
 <tbody>${l.map(k=>`<tr><th scope="row"><a href="#/${b}/${k.id}">${esc(k.ad)}</a></th>${V.durum.map(([d,a])=>{const x=k.durum[d];return`<td><button type="button" class="u-${x[0]}" data-hucre="${esc(k.ad)} · ${esc(a)}: ${KOD[x[0]][B.kod]}. ${esc(x[1])}" aria-label="${esc(a)}: ${KOD[x[0]][B.kod]}"></button></td>`}).join('')}</tr>`).join('')}</tbody></table></div>
 <p class="td-mn" role="status" data-hucre-not>Bir kareye dokun: nedeni burada yazar. <span class="td-lej"><i class="u-ok"></i>${KOD.ok[B.kod]}<i class="u-d"></i>Dikkat<i class="u-x"></i>${KOD.x[B.kod]}</span></p></details>`}
function listeH(b,B,V,S,q){const sure=ara(V.liste,q),sayim=Object.fromEntries(V.grup.map(([g])=>[g,sure.filter(k=>k.grup===g).length])),l=sirala(sure.filter(k=>!S.grup||k.grup===S.grup),S.durum),x=S.durum.length?l.filter(k=>uygunluk(k,S.durum).kod==='x').length:0;
 return{izgara:l.length?l.map(k=>karo(k,b,B,V,S.durum)).join(''):`<p class="td-bos">Eşleşen ${B.tekil} yok. Aramayı kısalt ya da süzgeci kaldır.</p>`,
  grup:cip([['','Hepsi',sure.length],...V.grup.filter(([g])=>V.liste.some(k=>k.grup===g)).map(([g,a])=>[g,a,sayim[g]])],[S.grup],'grup'),
  say:`${l.length} ${B.tekil}`+(S.durum.length?` · seçtiğin duruma göre ${x} tanesi “${KOD.x[B.kod]}” işaretli, sona alındı`:'')}}
function liste(k,b,B,V){const S=A[b];let q='';
 k.innerHTML=`<div class="td td-${b}"><section class="td-sahne"><div><h1>${B.ad}</h1><p>${B.ozet}</p></div><label class="td-ara"><span>Ara</span><input type="search" data-ara placeholder="${b==='ilac'?'Metotreksat, gut, nöropatik ağrı…':'TENS, bel ağrısı, ödem…'}" autocomplete="off"></label>
 <div class="td-has"><b>Hastamda</b><div role="group" aria-label="Hastadaki özel durumlar">${cip(V.durum,S.durum,'durum')}</div><p>Bir ya da birkaç durum seç: ${b==='ilac'?'ilaçlar':'yöntemler'} “${KOD.ok[B.kod]}”, “Dikkat” ve “${KOD.x[B.kod]}” diye ayrışır.</p></div></section>
 <div data-bant></div><div class="td-gr" role="group" aria-label="Grup" data-grup-kap></div><p class="td-say" role="status" data-say></p><div class="td-iz" data-iz></div><div data-mat></div><p class="td-uyari">${B.uyari}</p></div>`;
 const ciz=bant=>{const r=listeH(b,B,V,S,q);$('[data-iz]',k).innerHTML=r.izgara;$('[data-grup-kap]',k).innerHTML=r.grup;$('[data-say]',k).textContent=r.say;
  if(bant){$('[data-bant]',k).innerHTML=b==='ilac'?basamakH(V,S,B):derinH(V);const ac=$('.td-mat',k)?.open;$('[data-mat]',k).innerHTML=matrisH(V,B,b,V.liste);if(ac)$('.td-mat',k).open=true}};
 ciz(true);
 k.oninput=e=>{if(e.target.matches('[data-ara]')){q=e.target.value;ciz(false)}};
 k.onclick=e=>{const d=e.target.closest('[data-durum]'),g=e.target.closest('[data-grup]'),h=e.target.closest('[data-has]'),c=e.target.closest('[data-hucre]');
  if(d){const x=d.dataset.durum;S.durum=S.durum.includes(x)?S.durum.filter(y=>y!==x):[...S.durum,x];d.setAttribute('aria-pressed',S.durum.includes(x));yaz();return ciz(true)}
  if(g){S.grup=g.dataset.grup;yaz();ciz(false);return $(`[data-grup="${S.grup}"]`,k)?.focus({preventScroll:true})}
  if(h){S.has=h.dataset.has;yaz();$('[data-bant]',k).innerHTML=basamakH(V,S,B);return $(`[data-has="${S.has}"]`,k)?.focus({preventScroll:true})}
  if(c){for(const o of $$('[data-hucre].sec',k))o.classList.remove('sec');c.classList.add('sec');$('[data-hucre-not]',k).textContent=c.dataset.hucre}}}

// ---- kart ----
const ul=(l,s='')=>`<ul class="${s}">${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`,ol=l=>`<ol class="td-adim">${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`;
const tablo=(l,a,b,c)=>`<table class="td-t"><tbody>${l.map(x=>`<tr><th scope="row">${esc(x[a])}</th><td>${esc(x[b])}${c&&x[c]?`<small>${esc(x[c])}</small>`:''}</td></tr>`).join('')}</tbody></table>`;
const ozelH=(k,V,B,sec)=>`<div class="td-oz">${V.durum.map(([d,a])=>{const x=k.durum[d];return`<div class="u-${x[0]}${sec.includes(d)?' sec':''}"><b>${esc(a)}</b><span class="td-uy u-${x[0]}">${KOD[x[0]][B.kod]}</span><p>${esc(x[1])}</p></div>`}).join('')}</div>`;
const dalgaH=k=>`<div class="td-mod">${k.mod.map(m=>{const duzAkim=k.id==='iyontoforez',yok=k.id==='biofeedback',w=yok?null:dalga(m);
 return`<article><header><h3>${esc(m.ad)}</h3><p>${yok||duzAkim?'':`${aralik(m.hz,'Hz')}${m.pw==null?'':' · '+aralik(m.pw,'µs')}`}</p></header>${yok?'':`<svg class="td-dalga" viewBox="0 0 300 68" role="img" aria-label="${esc(m.ad)} kipinin şematik dalga biçimi"><path class="eks" d="M0 34h300"/>${duzAkim?'<path class="akim" d="M0 34V16h300"/>':`<g style="--donem:${w.donem.toFixed(1)}px;--sn:${w.sn}s"><path class="akim" d="${w.d}"/></g>`}</svg>`}
 <dl><div><dt>Şiddet</dt><dd>${esc(m.siddet)}</dd></div><div><dt>Süre</dt><dd>${esc(m.sure)}</dd></div></dl><p>${esc(m.not)}</p></article>`}).join('')}</div><p class="td-kucuk">Dalga biçimleri şematiktir; atım genişliği görünsün diye büyütülmüştür.</p>`;
const derinKart=k=>{const[a,b]=derinlik(k.derin.mm),son=KATMAN.at(-1)[2];return`<div class="td-dk"><div class="td-kesit tek"><div class="td-kat" aria-hidden="true">${KATMAN.map(([ad,x,y])=>`<span style="--a:${x/son};--b:${y/son}"><i>${ad}</i></span>`).join('')}</div><span class="td-sut" style="--a:${a};--b:${b}"><span class="td-sa"></span><span class="td-yol"><span class="td-isi"></span></span></span></div><p><b>Etkili ısıtma: yaklaşık ${aralik(k.derin.mm,'mm')}.</b> ${esc(k.derin.not)} Katman kalınlıkları şematiktir.</p></div>`};
function duraklar(k,b,V,B,S){const H=V.hastalik||[],yer=H.flatMap(h=>h.basamak.map((s,i)=>s.ilac.includes(k.id)?`${h.ad}: ${i+1}. basamak (${sade(s.ad)})`:null).filter(Boolean));
 return b==='ilac'?[
  ['nicin','Niçin kullanılır?',ul(k.nicin)],
  ['nezaman','Hekim ne zaman başlamayı düşünür?',ul(k.nezaman)+(yer.length?`<div class="td-kutu"><b>Tedavi basamaklarındaki yeri</b>${ul(yer)}</div>`:'')],
  ['once','Başlamadan önce neye bakılır?',ul(k.once,'td-tik')],
  ['basla','Nasıl başlanır, dozu nedir?',ol(k.basla)+tablo(k.doz,'d','v')],
  ['izlem','Nasıl izlenir?',`<ol class="td-zaman">${k.izlem.map(x=>`<li><b>${esc(x.t)}</b><span>${esc(x.ne)}</span></li>`).join('')}</ol>`],
  ['yan','Yan etkileri neler?',`<div class="td-iki"><div><h3>Sık görülen</h3>${ul(k.yan.sik)}</div><div class="td-ciddi"><h3>Ciddi, kaçırılmayacak</h3>${ul(k.yan.ciddi)}</div></div>`],
  ['dikkat','Nelere dikkat edilir?',ul(k.dikkat)+`<div class="td-kutu"><b>Etkileşimler</b>${ul(k.etkilesim)}</div>`],
  ['ozel','Özel durumlarda ne olur?',ozelH(k,V,B,S.durum)],
  ['hasta','Hastaya ne söylenir?',ul(k.hasta,'td-soz')+`<p class="td-inci"><b>Akılda kalsın</b>${esc(k.inci)}</p>`]]
 :[
  ['nedir','Nedir?',`<p>${esc(k.nedir)}</p>`],
  ['etki','Nasıl etki eder?',ul(k.etki)],
  ['nezaman','Ne zaman yazarım?',ul(k.nezaman)],
  ['param','Hangi parametrelerle?',tablo(k.param,'p','v','n')+(k.mod?dalgaH(k):'')+(k.derin?derinKart(k):'')],
  ['uygula','Nasıl uygulanır?',ol(k.uygula)],
  ['kontr','Ne zaman uygulanmaz?',`<div class="td-iki"><div class="td-ciddi"><h3>Kesin kontrendikasyon</h3>${ul(k.kontr)}</div><div><h3>Dikkat</h3>${ul(k.dikkat)}</div></div>`],
  ['ozel','Özel durumlarda ne olur?',ozelH(k,V,B,S.durum)],
  ['order','İstem nasıl yazılır?',`<div class="td-ist"><code data-order>${esc(k.order)}</code><button type="button" class="dg ikincil" data-kopya>İstemi kopyala</button></div>`],
  ['hasta','Hastaya ne söylenir, kanıtı ne kadar güçlü?',ul(k.hasta,'td-soz')+`<div class="td-kutu"><b>Kanıt</b><p>${esc(k.kanit)}</p></div><p class="td-inci"><b>Akılda kalsın</b>${esc(k.inci)}</p>`]]}
function kart(k,b,B,V,kd){const S=A[b],i=V.liste.indexOf(kd),on=V.liste[i-1],son=V.liste[i+1],D=duraklar(kd,b,V,B,S),u=uygunluk(kd,S.durum),acik=new Set();
 const ciz=()=>{k.innerHTML=`<article class="td td-d${S.sina?' sina':''}" style="--kc:var(--${renk(V,kd.grup)})"><a class="td-geri" href="#/${b}">${B.ad}</a>
 <header class="td-db"><p class="td-kg">${esc(grupAd(V,kd.grup))}</p><h1>${esc(kd.ad)}</h1><p class="td-alt">${esc(B.alt(kd)||'')}</p><p class="td-kisa">${esc(kd.kisa)}</p><dl class="td-kun">${B.kunye.map(([a,ad])=>`<div><dt>${ad}</dt><dd>${esc(kd.kunye[a])}</dd></div>`).join('')}</dl></header>
 ${u.kod?`<div class="td-sec u-${u.kod}" role="status"><b>Seçtiğin durumlar için: ${KOD[u.kod][B.kod]}</b>${ul(u.neden.map(n=>`${durumAd(V,n[0])}: ${n[2]}`))}</div>`:''}
 <div class="td-arac"><nav aria-label="Kartın durakları">${D.map(([id,ad],j)=>`<button type="button" data-git="td-${id}"><b>${j+1}</b>${esc(ad.replace(/\?$/,''))}</button>`).join('')}</nav><button type="button" class="td-ez" role="switch" aria-checked="${S.sina}" data-sina title="Duraklar kapanır: önce kendin say, sonra başlığa dokun."><span>Önce kendin söyle</span><i></i></button></div>
 ${D.map(([id,ad,ic],j)=>{const ac=!S.sina||acik.has(id);return`<section class="td-s${ac?' ac':''}" id="td-${id}"><h2><button type="button" data-durak="${id}" aria-expanded="${ac}"${S.sina?'':' tabindex="-1"'}><b>${j+1}</b><span>${esc(ad)}</span></button></h2>${ac?`<div class="td-sg">${ic}</div>`:'<p class="td-bekle">Önce kendin say, sonra başlığa dokun.</p>'}</section>`}).join('')}
 <footer class="td-son"><div class="td-kutu"><b>Kaynak</b>${ul(kd.kaynak)}</div><p class="td-uyari">${B.uyari}</p><p class="td-gez">${on?`<a class="dg ikincil" href="#/${b}/${on.id}">Önceki: ${esc(on.ad)}</a>`:''}${son?`<a class="dg" href="#/${b}/${son.id}">Sonraki: ${esc(son.ad)}</a>`:''}</p></footer></article>`};
 ciz();
 k.onclick=async e=>{const g=e.target.closest('[data-git]'),d=e.target.closest('[data-durak]');
  if(g)return $('#'+g.dataset.git,k)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  if(e.target.closest('[data-sina]')){S.sina=!S.sina;acik.clear();yaz();ciz();$('[data-sina]',k).focus({preventScroll:true});return bildir(S.sina?'Duraklar kapandı. Önce kendin say, sonra başlığa dokun.':'Bütün duraklar açık.')}
  if(d&&S.sina){const id=d.dataset.durak;acik.has(id)?acik.delete(id):acik.add(id);ciz();return $(`[data-durak="${id}"]`,k)?.focus({preventScroll:true})}
  if(e.target.closest('[data-kopya]')){try{await navigator.clipboard.writeText($('[data-order]',k).textContent);bildir('İstem kopyalandı.')}catch{bildir('Kopyalanamadı. Metni seçip elle kopyala.')}}}}

async function sayfa(k,b,id){cssYukle('css/tedavi.css');oku();const B=BOLUM[b];k.onclick=k.oninput=null;k.innerHTML=`<p class="td-yuk">${B.ad} yükleniyor…</p>`;
 let V;try{V=await B.veri()}catch{k.innerHTML=`<p class="td-yuk">${B.ad} yüklenemedi. Bağlantını denetleyip sayfayı yenile.</p>`;return}
 if(!V.liste.length){k.innerHTML=`<p class="td-yuk">${B.ad} bölümünün içeriği henüz eklenmedi.</p>`;return}
 const kd=id&&V.liste.find(x=>x.id===id);if(id&&!kd){k.innerHTML=`<div class="td"><p class="td-yuk">Böyle bir kart yok. <a href="#/${b}">${B.ad} listesine dön.</a></p></div>`;return}
 kd?kart(k,b,B,V,kd):liste(k,b,B,V);if(kd)k.scrollTop=0}
export const ilac=(k,id)=>sayfa(k,'ilac',id),rehab=(k,id)=>sayfa(k,'rehab',id);
