// Ana kitap (#/kitap): Fiziksel Tıp ve Rehabilitasyon (Beyazova, Kutsal) çalışma masası.
// #/kitap → dizin · #/kitap/b/19 → bölüm · #/kitap/b/19/19-5 → bölüm, video açık · #/kitap/v/19-5 → videoya kısa yol · #/kitap/video → bütün videolar
// Amaç: kitap elde okunur; burada yer tutulur (durum, kalınan sayfa, not) ve karekodlu videolar telefona uzanmadan açılır.
// Veri: data/kitap.js · Motor: js/kitap-motor.js (saf işlevler) · Kayıt: depo (D().kitap; notlar D().not['kt:<no>']). Videolar Vimeo'dan oynar, internet ister.
import {KITAP,KISIM,EKSIK,KOPRU} from '../data/kitap.js';
import {BOLUMLER,B,V,VIDEOLAR,kisimAd,komsu,sureYaz,onar,durum,okunan,ozet,kalinan,plan,ara} from './kitap-motor.js';
import {$,$$,esc,bildir} from './ortak.js';
import {cssYukle} from './daktilo.js';
import {D,kaydet} from './depo.js';
import {DERSLER,dersBagla} from './kitap-ders.js';

const K=()=>{const s=D();if(!s.kitap||!s.kitap.b||!s.kitap.v)s.kitap=onar(s.kitap);return s.kitap};
const yaz=()=>kaydet(true);
const gun=z=>new Date(z).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
const sf=b=>b.sayfa?(b.bitis?`s. ${b.sayfa}–${b.bitis}`:`s. ${b.sayfa}`):'sayfası eksik';
const DURUM={yok:'Okunmadı',okuyor:'Okuyorum',bitti:'Bitti'};
const cubuk=(y,et)=>`<span class="kt-cubuk" role="img" aria-label="${esc(et)}"><i style="width:${Math.max(0,Math.min(100,y))}%"></i></span>`;
const videoRozet=(b,k)=>b.video.length?`<span class="kt-vr${b.video.every(v=>k.v[v.kod])?' tam':''}" title="${b.video.filter(v=>k.v[v.kod]).length}/${b.video.length} video izlendi">▶ ${b.video.length}</span>`:'';
let suz={cilt:0,tur:'hepsi'},sirali=false;

function durumKoy(no,d){const k=K(),b=B[no],x=k.b[no]??={d:null,s:null,z:0};x.d=d==='yok'?null:d;x.z=Date.now();if(d==='yok')x.s=null;else if(d==='okuyor'&&!x.s)x.s=b.sayfa;else if(d==='bitti'&&b.bitis)x.s=b.bitis;yaz()}
function sayfaKoy(no,s){const k=K(),b=B[no],x=k.b[no]??={d:null,s:null,z:0};const ust=b.bitis||9999;x.s=Math.max(b.sayfa||1,Math.min(ust,Math.floor(+s)||b.sayfa||1));x.z=Date.now();if(b.bitis&&x.s>=b.bitis)x.d='bitti';else if(x.d!=='bitti'||x.s<ust)x.d='okuyor';yaz();return x}

// ---------- dizin ----------
function satir(b,k){const d=durum(k,b.no),ok=okunan(k,b),y=b.uzunluk?Math.round(ok/b.uzunluk*100):d==='bitti'?100:0;
 return `<li class="kt-b" data-d="${d}"><a href="#/kitap/b/${b.no}"><b class="kt-no">${b.no}</b><span class="kt-ad">${esc(b.ad)}<small>${esc(b.yazar.join(', '))}</small></span>
  <span class="kt-sf">${sf(b)}${b.uzunluk?` · ${b.uzunluk} sayfa`:''}${d==='okuyor'&&k.b[b.no]?.s?` · <b>kaldığın s. ${k.b[b.no].s}</b>`:''}</span>${DERSLER.includes(b.no)?'<span class="kt-dr" title="Etkileşimli ders hazır">✦ ders</span>':''}${videoRozet(b,k)}${d==='okuyor'?cubuk(y,`yüzde ${y}`):''}</a>
  <button type="button" class="kt-tik" data-tik="${b.no}" aria-pressed="${d==='bitti'}" title="${d==='bitti'?'Bitti işaretini kaldır':'Bitti olarak işaretle'}" aria-label="Bölüm ${b.no} bitti">✓</button></li>`}
const gecer=(b,k)=>(!suz.cilt||b.cilt===suz.cilt)&&(suz.tur==='hepsi'||(suz.tur==='video'?b.video.length>0:durum(k,b.no)===suz.tur));
function liste(k){let h='';for(const[c,ilk,son]of KITAP.cilt){if(suz.cilt&&suz.cilt!==c)continue;const cb=BOLUMLER.filter(b=>b.cilt===c),co=ozet(k,cb);let ic='';
  for(const[kn,kad]of KISIM){const hepsi=cb.filter(b=>b.kisim===kn);if(!hepsi.length)continue;const gor=hepsi.filter(b=>gecer(b,k)),o=ozet(k,hepsi),acik=gor.some(b=>durum(k,b.no)==='okuyor')||suz.tur!=='hepsi';
   const eksik=EKSIK&&kn===6&&suz.tur==='hepsi'?`<li class="kt-eksik"><b>${EKSIK.ilk}–${EKSIK.son}</b><span>${esc(EKSIK.not)} Sayfanın fotoğrafını gönderince bu bölümler eklenir.</span></li>`:'';
   if(!gor.length&&!eksik)continue;
   ic+=`<details class="kt-kisim"${acik?' open':''} data-kisim="${kn}"><summary><span class="kt-kn">Kısım ${kn}</span><span class="kt-kad">${kad?esc(kad):'başlığı eksik sayfada'}</span><span class="kt-ko">${o.bitti}/${o.bolum} bölüm${o.video?` · ▶ ${o.izlenen}/${o.video}`:''}</span>${cubuk(o.yuzde,`yüzde ${o.yuzde} okundu`)}</summary><ol>${gor.map(b=>satir(b,k)).join('')}${eksik}</ol></details>`}
  if(ic)h+=`<section class="kt-cilt"><h2>Cilt ${c} <small>bölüm ${ilk}–${son} · ${co.okundu} / ${co.sayfa} sayfa</small></h2>${ic}</section>`}
 return h||'<p class="kt-bos">Bu süzgece uyan bölüm yok.</p>'}
function serit(k){const h=[];let onceki=0;for(const b of BOLUMLER){if(EKSIK&&b.no>EKSIK.son&&onceki<EKSIK.ilk)h.push(`<i class="kt-s-eksik" title="${EKSIK.ilk}–${EKSIK.son}: içindekiler sayfası eksik"></i>`);onceki=b.no;
  h.push(`<a href="#/kitap/b/${b.no}" data-d="${durum(k,b.no)}"${b.video.length?' data-v':''}${b.no===116?' data-cilt':''} title="${b.no}. ${esc(b.ad)}" aria-label="Bölüm ${b.no}: ${esc(b.ad)}, ${DURUM[durum(k,b.no)]}"></a>`)}
 return `<nav class="kt-serit" aria-label="Kitabın tamamı, bölüm bölüm">${h.join('')}</nav><p class="kt-serit-ac"><span data-d="bitti"></span>bitti <span data-d="okuyor"></span>okuyorum <span data-d="yok"></span>okunmadı <span data-v></span>videolu bölüm</p>`}
function ustKartlar(k){const kl=kalinan(k),tum=ozet(k),c=KITAP.cilt.map(([n])=>[n,ozet(k,BOLUMLER.filter(b=>b.cilt===n))]);
 const kb=kl?.bolum,hedefCilt=kb?c.find(x=>x[0]===kb.cilt):c[0],kalan=hedefCilt[1].sayfa-hedefCilt[1].okundu,p=plan(kalan,k.gunluk);
 const bugun=kb&&kb.bitis?`Bugün: s. ${kl.sayfa} → ${Math.min(kb.bitis,kl.sayfa+k.gunluk-1)}${kl.sayfa+k.gunluk-1>kb.bitis?' (bölüm biter)':''}`:'';
 return `<section class="kt-ust">
  <article class="kt-kart kt-devam">${kb?`<p class="kt-et">${kl.basla?'Sıradaki bölüm':'Kaldığın yer'}</p><h2><b>${kb.no}</b> ${esc(kb.ad)}</h2><p class="kt-alt">${kl.basla?sf(kb):`s. ${kl.sayfa}${kb.bitis?` / ${kb.bitis}`:''}`}${kb.video.length?` · ▶ ${kb.video.length} video`:''}</p>${!kl.basla&&kb.uzunluk?cubuk(okunan(k,kb)/kb.uzunluk*100,'bölüm ilerlemesi'):''}<p><a class="dg" href="#/kitap/b/${kb.no}">${kl.basla?'Başla':'Devam et'}</a></p>`:'<p class="kt-et">Kitap bitti</p><h2>Bütün bölümler okundu.</h2>'}</article>
  <article class="kt-kart"><p class="kt-et">İlerleme</p>${c.map(([n,o])=>`<p class="kt-il"><b>Cilt ${n}</b><span>${o.okundu} / ${o.sayfa} sayfa · ${o.bitti}/${o.bolum} bölüm</span>${cubuk(o.yuzde,`Cilt ${n} yüzde ${o.yuzde}`)}</p>`).join('')}<p class="kt-il"><b>Videolar</b><span>${tum.izlenen} / ${tum.video} izlendi</span>${cubuk(tum.video?tum.izlenen/tum.video*100:0,'video ilerlemesi')}</p><p><a class="dg ikincil" href="#/kitap/video">Bütün videolar</a></p></article>
  <article class="kt-kart"><p class="kt-et">Günlük hedef</p><p class="kt-hedef"><button type="button" data-hedef="-5" aria-label="Beş sayfa azalt">−</button><output>${k.gunluk}</output><button type="button" data-hedef="5" aria-label="Beş sayfa artır">+</button><span>sayfa / gün</span></p>
   <p class="kt-alt">${bugun||'Bir bölüme başlayınca bugünün aralığı burada görünür.'}</p><p class="kt-alt">${p?`Cilt ${hedefCilt[0]}’de kalan ${kalan} sayfa bu hızla <b>${p.gun} günde</b> biter: ${gun(p.bitis)}.`:`Cilt ${hedefCilt[0]} tamam.`}</p></article></section>`}
function sonucCiz(kutu,q){const l=ara(q);kutu.hidden=!q.trim();if(!q.trim()){kutu.innerHTML='';return}
 kutu.innerHTML=l.length?l.map((x,i)=>x.tur==='video'?`<a href="#/kitap/b/${x.bolum.no}/${x.video.kod}" class="kt-sn"${i?'':' data-ilk'}><b class="kt-no">▶</b><span>Video ${x.video.kod}${x.video.ad?' · '+esc(x.video.ad):''}<small>${esc(x.bolum.ad)} · ${sureYaz(x.video.sn)}</small></span></a>`
  :x.tur==='eksik'?`<p class="kt-sn kt-sn-eksik"><b class="kt-no">${x.no}</b><span>${esc(x.neden)}</span></p>`
  :`<a href="#/kitap/b/${x.bolum.no}" class="kt-sn"${i?'':' data-ilk'}><b class="kt-no">${x.bolum.no}</b><span>${esc(x.bolum.ad)}<small>${esc(x.neden||x.bolum.yazar.join(', '))} · ${sf(x.bolum)}</small></span></a>`).join(''):'<p class="kt-sn kt-sn-eksik"><span>Sonuç yok. Bölüm adı, yazar, “s 915” ya da “67-4” yaz.</span></p>'}

function ana(k){const ks=K(),ciz=()=>{$('.kt-ust-yer',k).innerHTML=ustKartlar(ks);$('.kt-serit-yer',k).innerHTML=serit(ks);$('.kt-liste',k).innerHTML=liste(ks);$$('[data-cilt-s]',k).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.ciltS===suz.cilt)));$$('[data-tur]',k).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tur===suz.tur)))};
 const vs=BOLUMLER.filter(b=>b.video.length).length;
 k.innerHTML=`<header class="sayfa"><h1>Ana kitap</h1><p>${esc(KITAP.ad)} · ${esc(KITAP.baski)} · ed. ${esc(KITAP.editor)}. Kitabı elinden oku; burada yerini tut, videoyu karekod okutmadan aç.</p></header>
  <section class="kt-hizli"><label for="kt-q">Hızlı aç</label><input id="kt-q" type="search" autocomplete="off" spellcheck="false" placeholder="Bölüm adı, yazar, sayfa (s 915) ya da karekodun altındaki kod (67-4)"><div class="kt-sonuc" hidden></div></section>
  <div class="kt-ust-yer"></div><div class="kt-serit-yer"></div>
  <div class="kt-suz"><div class="sekme" role="group" aria-label="Cilt"><button type="button" data-cilt-s="0">Tümü</button><button type="button" data-cilt-s="1">Cilt 1</button><button type="button" data-cilt-s="2">Cilt 2</button></div>
   <div class="sekme" role="group" aria-label="Süzgeç"><button type="button" data-tur="hepsi">Hepsi</button><button type="button" data-tur="video">Videolu (${vs})</button><button type="button" data-tur="okuyor">Okuyorum</button><button type="button" data-tur="yok">Okunmadı</button><button type="button" data-tur="bitti">Bitti</button></div></div>
  <div class="kt-liste"></div>`;
 ciz();const q=$('#kt-q',k),kutu=$('.kt-sonuc',k);
 q.oninput=()=>sonucCiz(kutu,q.value);
 q.onkeydown=e=>{if(e.key==='Enter'){const a=$('[data-ilk]',kutu);if(a){e.preventDefault();location.hash=a.getAttribute('href')}}else if(e.key==='Escape'){q.value='';sonucCiz(kutu,'')}};
 k.onclick=e=>{const t=e.target.closest('[data-tik]');if(t){const no=+t.dataset.tik;durumKoy(no,durum(ks,no)==='bitti'?'yok':'bitti');const acik=$$('details[open]',k).map(d=>d.dataset.kisim);ciz();$$('details',k).forEach(d=>{if(acik.includes(d.dataset.kisim))d.open=true});return}
  const h=e.target.closest('[data-hedef]');if(h){ks.gunluk=Math.max(5,Math.min(300,ks.gunluk+ +h.dataset.hedef));yaz();$('.kt-ust-yer',k).innerHTML=ustKartlar(ks);return}
  const c=e.target.closest('[data-cilt-s]');if(c){suz.cilt=+c.dataset.ciltS;return ciz()}
  const tr=e.target.closest('[data-tur]');if(tr){suz.tur=tr.dataset.tur;return ciz()}}}

// ---------- video oynatıcı (Vimeo) ----------
// Bitince "izlendi" işaretlenir; "Sırayla oynat" açıksa sıradaki video başlar. Vimeo'nun iletileri yalnız player.vimeo.com kökeninden kabul edilir.
function oynat(kap,liste,kod,degisti){const v=liste.find(x=>x.kod===kod);if(!v)return;const i=liste.indexOf(v),ks=K();
 kap.innerHTML=`<div class="kt-oynat"><div class="kt-cerceve"><iframe src="https://player.vimeo.com/video/${v.id}?autoplay=1&dnt=1&title=0&byline=0&portrait=0" title="Video ${esc(v.kod)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
  <div class="kt-oy-alt"><p><b>Video ${esc(v.kod)}</b>${v.ad?' · '+esc(v.ad):''} <span class="kucuk">${sureYaz(v.sn)} · ${i+1}/${liste.length}</span></p>
  <p class="kt-oy-dg"><button type="button" class="dg ikincil" data-git="${liste[i-1]?.kod||''}"${i?'':' disabled'}>‹ Önceki</button><button type="button" class="dg ikincil" data-git="${liste[i+1]?.kod||''}"${liste[i+1]?'':' disabled'}>Sonraki ›</button>
   <label class="kt-sirali"><input type="checkbox" data-sirali${sirali?' checked':''}> Sırayla oynat</label><button type="button" class="dg ikincil" data-izle="${esc(v.kod)}" aria-pressed="${!!ks.v[v.kod]}">${ks.v[v.kod]?'✓ İzlendi':'İzlendi say'}</button>
   <a class="kt-dis" href="https://vimeo.com/${v.id}" target="_blank" rel="noopener">Vimeo’da aç ↗</a></p><p class="kucuk">Video yayıncının Vimeo hesabından oynar; internet ister. Açılmazsa “Vimeo’da aç”ı dene.</p></div></div>`;
 kap.dataset.kod=v.kod;degisti?.(v.kod)}
function vimeoDinle(kap,liste,degisti){const f=e=>{if(e.origin!=='https://player.vimeo.com')return;const fr=$('iframe',kap);if(!fr||e.source!==fr.contentWindow)return;let d=e.data;try{if(typeof d==='string')d=JSON.parse(d)}catch{return}
  if(d?.event==='ready')fr.contentWindow.postMessage(JSON.stringify({method:'addEventListener',value:'finish'}),'https://player.vimeo.com');
  else if(d?.event==='finish'){const kod=kap.dataset.kod,ks=K();if(!ks.v[kod]){ks.v[kod]=Date.now();yaz()}const i=liste.findIndex(x=>x.kod===kod),s=liste[i+1];if(sirali&&s)oynat(kap,liste,s.kod,degisti);else degisti?.(kod)}};
 addEventListener('message',f);return()=>removeEventListener('message',f)}
const videoKart=(v,ks,acik)=>`<button type="button" class="kt-v${ks.v[v.kod]?' izlendi':''}" data-oynat="${esc(v.kod)}" aria-current="${acik===v.kod}"><b>${esc(v.kod)}</b><span>${v.ad?esc(v.ad):'Video '+esc(v.kod)}</span><small>${sureYaz(v.sn)}${ks.v[v.kod]?' · ✓':''}</small></button>`;
function oynaticiBagla(k,kap,liste,ciz){const degisti=()=>ciz(kap.dataset.kod);const birak=vimeoDinle(kap,liste,degisti);
 const tik=e=>{const o=e.target.closest('[data-oynat]');if(o){oynat(kap,liste,o.dataset.oynat,degisti);kap.scrollIntoView({block:'nearest',behavior:'smooth'});return true}
  const g=e.target.closest('[data-git]');if(g&&g.dataset.git){oynat(kap,liste,g.dataset.git,degisti);return true}
  const s=e.target.closest('[data-sirali]');if(s){sirali=s.checked;return true}
  const iz=e.target.closest('[data-izle]');if(iz){const ks=K(),kod=iz.dataset.izle;if(ks.v[kod])delete ks.v[kod];else ks.v[kod]=Date.now();yaz();iz.setAttribute('aria-pressed',String(!!ks.v[kod]));iz.textContent=ks.v[kod]?'✓ İzlendi':'İzlendi say';degisti();return true}
  return false};
 return{tik,birak,degisti}}

// ---------- bölüm ----------
function bolum(k,no,kod){const b=B[no];if(!b){k.innerHTML=`<header class="sayfa"><h1>Bölüm ${esc(String(no))}</h1><p>${EKSIK&&no>=EKSIK.ilk&&no<=EKSIK.son?esc(EKSIK.not):'Bu numarada bölüm yok.'}</p></header><p><a class="dg" href="#/kitap">Dizine dön</a></p>`;return}
 const ks=K(),{once,sonra}=komsu(no),kopru=KOPRU.filter(([[a,z]])=>no>=a&&no<=z),ust=b.bitis||null;
 const durumCiz=()=>{const d=durum(ks,no),x=ks.b[no],s=x?.s||b.sayfa||'';
  $('.kt-durum',k).innerHTML=`<div class="sekme" role="group" aria-label="Durum">${Object.entries(DURUM).map(([a,ad])=>`<button type="button" data-durum="${a}" aria-pressed="${d===a}">${ad}</button>`).join('')}</div>
   ${b.sayfa?`<div class="kt-sayfa"><label for="kt-s">Kaldığım sayfa</label><button type="button" data-s="-1" aria-label="Bir sayfa geri">−</button><input id="kt-s" type="number" inputmode="numeric" min="${b.sayfa}"${ust?` max="${ust}"`:''} value="${s}"><button type="button" data-s="1" aria-label="Bir sayfa ileri">+</button><button type="button" data-s="5">+5</button><button type="button" data-s="10">+10</button>
    ${ust?`<input type="range" class="kt-kay" min="${b.sayfa}" max="${ust}" value="${Math.min(ust,s||b.sayfa)}" aria-label="Bölüm içinde sayfa">`:''}<span class="kt-alt">${b.uzunluk?`${okunan(ks,b)} / ${b.uzunluk} sayfa`:'Bitiş sayfası bilinmiyor (sıradaki bölüm eksik sayfada).'}</span></div>`:'<p class="kt-alt">Bu bölümün sayfa numarası eksik içindekiler sayfasında.</p>'}`};
 const videoCiz=acik=>{const y=$('.kt-vl',k);if(y)y.innerHTML=b.video.map(v=>videoKart(v,ks,acik)).join('');const o=$('.kt-vo',k);if(o)o.textContent=`${b.video.filter(v=>ks.v[v.kod]).length} / ${b.video.length} izlendi`};
 k.innerHTML=`<p class="yol"><a href="#/kitap">Ana kitap</a> › Cilt ${b.cilt} › Kısım ${b.kisim}${kisimAd(b.kisim)?' · '+esc(kisimAd(b.kisim)):''}</p>
  <header class="sayfa kt-bas"><p class="kt-dev">${b.no}</p><div><h1>${esc(b.ad)}</h1><p>${esc(b.yazar.map(y=>'Dr. '+y).join(', '))} · ${sf(b)}${b.uzunluk?` · ${b.uzunluk} sayfa`:''}</p></div><div class="kt-ara"><label for="kt-ara-g">Bu bölümde ara</label><input id="kt-ara-g" type="search" autocomplete="off" spellcheck="false" placeholder="örn. IL-17 yan etki"><div class="kt-ara-s" hidden></div></div></header>
  <section class="kt-durum" aria-label="Okuma durumu"></section>
  ${b.video.length?`<section class="kt-video"><h2>Videolar <small class="kt-vo"></small></h2><div class="kt-oynat-yer"></div><div class="kt-vl"></div></section>`:''}
  <section class="kt-ders-yer kd"></section><section class="kt-foto-yer kd"></section><section class="kt-cs-yer kd"></section>
  <section class="kt-not"><h2>Notum</h2><textarea rows="5" placeholder="Bu bölümden aklında kalması gerekenler, sayfa numarasıyla…" aria-label="Bölüm notu">${esc(D().not['kt:'+no]||'')}</textarea></section>
  <section class="kt-bag"><h2>Uygulamada</h2><p>${kopru.map(([,h,ad])=>`<a class="dg ikincil" href="${h}">${esc(ad)}</a>`).join(' ')} <a class="dg ikincil" href="#/ara/${encodeURIComponent(b.ad.split(/[:;,(]/)[0].trim())}">“${esc(b.ad.split(/[:;,(]/)[0].trim())}” için uygulamada ara</a></p></section>
  <nav class="kt-gez" aria-label="Bölümler arası">${once?`<a href="#/kitap/b/${once.no}">‹ ${once.no}. ${esc(once.ad)}</a>`:'<span></span>'}${sonra?`<a href="#/kitap/b/${sonra.no}">${sonra.no}. ${esc(sonra.ad)} ›</a>`:'<span></span>'}</nav>`;
 durumCiz();let oy=null,dersBirak=null;dersBagla(k,no).then(f=>{dersBirak=f});
 if(b.video.length){const kap=$('.kt-oynat-yer',k);oy=oynaticiBagla(k,kap,b.video,videoCiz);videoCiz(kod);if(kod&&V[kod]?.bolum===no)oynat(kap,b.video,kod,oy.degisti)}
 k.onclick=e=>{if(oy?.tik(e))return;const d=e.target.closest('[data-durum]');if(d){durumKoy(no,d.dataset.durum);return durumCiz()}
  const s=e.target.closest('[data-s]');if(s){sayfaKoy(no,(ks.b[no]?.s||b.sayfa)+ +s.dataset.s);return durumCiz()}};
 k.onchange=e=>{if(e.target.id==='kt-s'||e.target.classList.contains('kt-kay')){sayfaKoy(no,e.target.value);durumCiz()}};
 k.oninput=e=>{if(e.target.closest('.kt-not')){D().not['kt:'+no]=e.target.value;yaz()}else if(e.target.classList.contains('kt-kay')){const g=$('#kt-s',k);if(g)g.value=e.target.value}};
 return()=>{oy?.birak();dersBirak?.()}}

// ---------- bütün videolar ----------
function videolar(k){const ks=K(),bl=BOLUMLER.filter(b=>b.video.length),o=ozet(ks),kalan=VIDEOLAR.filter(v=>!ks.v[v.kod]),top=VIDEOLAR.reduce((n,v)=>n+v.sn,0);
 k.innerHTML=`<p class="yol"><a href="#/kitap">Ana kitap</a> › Videolar</p><header class="sayfa"><h1>Kitabın videoları</h1><p>${VIDEOLAR.length} video, ${bl.length} bölüm, toplam ${Math.round(top/60)} dakika. <span class="kt-vo">${o.izlenen} / ${o.video} izlendi</span>.</p></header>
  <p>${kalan.length?`<button type="button" class="dg" data-oynat="${esc(kalan[0].kod)}" data-sirayla>İzlemediklerimi sırayla oynat (${kalan.length})</button>`:'<span class="kt-alt">Hepsini izledin.</span>'}</p>
  <div class="kt-oynat-yer"></div><div class="kt-vtum"></div>`;
 const kap=$('.kt-oynat-yer',k),ciz=acik=>{$('.kt-vtum',k).innerHTML=bl.map(b=>`<section><h2><a href="#/kitap/b/${b.no}"><b>${b.no}</b> ${esc(b.ad)}</a> <small>${b.video.filter(v=>ks.v[v.kod]).length}/${b.video.length}</small></h2><div class="kt-vl">${b.video.map(v=>videoKart(v,ks,acik)).join('')}</div></section>`).join('');const oz=ozet(ks);$('.kt-vo',k).textContent=`${oz.izlenen} / ${oz.video} izlendi`};
 const oy=oynaticiBagla(k,kap,VIDEOLAR,ciz);ciz();
 k.onclick=e=>{if(e.target.closest('[data-sirayla]'))sirali=true;oy.tik(e)};return()=>oy.birak()}

export function kitap(k,alt,id,kod){cssYukle('css/kitap.css?v=11');
 if(alt==='v'){const v=V[String(id||'').toUpperCase()];if(v){location.replace(`#/kitap/b/${v.bolum}/${v.kod}`);return}return ana(k)}
 if(alt==='video')return videolar(k);
 if(alt==='b')return bolum(k,+id,kod?String(kod).toUpperCase():null);
 return ana(k)}
