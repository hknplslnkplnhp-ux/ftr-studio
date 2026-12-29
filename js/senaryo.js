// İnteraktif "Şikâyetten Teste" Stüdyosu:
// - #/senaryo/<bölge> → Sıfır üst ölü alanlı cam HUD kokpit, yakınlaştırılmış Bölgesel Ağrı Haritası (1..10 pin),
//   anatomik alan / kırmızı bayrak filtresi, canlı 7-duraklı vaka önizleme sahnesi, hasta sesi ve 10 interaktif vaka kartı.
// - #/senaryo/<bölge>/<n> → 7 duraklı interaktif klinik akıl yürütme rayı: Odak / Yakın Plan / Tüm Zincir kameraları,
//   Kendini Sına (aktif hatırlama), sayfadan ayrılmadan Test Hızlı İnceleme Popup'ı, görselli kavram kartları ve Tam Odak (Zen).
import {T,BOLGEAD} from '../data/testler.js';
import {SENARYO_BOLGE} from '../data/senaryo-kayit.js';
import {KAVRAM,kavramBul} from '../data/kavramlar.js';
import {SES} from '../data/poliklinik-ses.js';
import {$,$$,esc,kare,bildir} from './ortak.js';
import {cssYukle} from './daktilo.js';
import {beden,bedenYakin,yerBul} from './beden.js';
import {testPopupKur} from './mindmap-etkilesim.js';
import {zenginMetin,kavramAcikMi} from './kavram-popup.js';

// zincirin 7 durağı: veri anahtarı, etiket, renk
export const ADIM=[
 ['sikayet','Şikâyet','#ff9b54'],
 ['lokalizasyon','Anatomik lokalizasyon','#3fd0c9'],
 ['patoloji','Olası patoloji','#ff6fa3'],
 ['testler','Test seçimi','#b49cff'],
 ['mantik','Testin mantığı','#6cb8ff'],
 ['yorum','Sonucun yorumlanması','#f2c94c'],
 ['not','Muayene notu','#9fe3b8']
];

export {YER} from './beden.js';
const yer=yerBul;

const DURAK_REHBER={
 sikayet:'Hastanın kendi cümlesi ağrının mekanik mi, inflamatuvar mı, yoksa sistemik mi olduğunu fısıldar. Muayeneden önce kırmızı bayrakları tara.',
 lokalizasyon:'Ağrının yeri ile kaynak yapı her zaman aynı değildir; komşu eklem ve dermatom yayılımını harita üzerinde birlikte düşün.',
 patoloji:'En olası tanıyı seçerken onu taklit eden 2–3 ayırıcı tanıyı da masada tut; testleri bu ayrımı yapacak şekilde seçeceksin.',
 testler:'Her test bir dokuyu yükler: önce tarayan ve az provoke eden testi, ardından yapıya özgü doğrulama testini uygula.',
 mantik:'Testin mekaniğini bilmek ezberi bitirir: hangi hareket hangi yapıyı sıkıştırıyor, geriyor ya da makaslıyor?',
 yorum:'Tek bir pozitif ya da negatif test tanı koydurmaz; öykü + test kümesi olasılığı kaydırır.',
 not:'Klinik not kısa, nesnel ve savunulabilir olmalı: yalnızca uyguladığın testleri, tarafı ve ölçülebilir bulguyu yaz.'
};

// durak simgeleri (stroke: currentColor)
const IKON={
 sikayet:'M4 5h16v10H9l-5 4z',
 lokalizasyon:'M12 3a6 6 0 0 1 6 6c0 5-6 12-6 12S6 14 6 9a6 6 0 0 1 6-6zm0 4a2 2 0 1 0 0 4a2 2 0 0 0 0-4z',
 patoloji:'M10 4a6 6 0 1 0 0 12a6 6 0 0 0 0-12zM14.5 14.5L20 20M8 8.5a2 2 0 1 1 2.8 1.8c-.6.3-.8.7-.8 1.2M10 13.5v.2',
 testler:'M8 4h8M9 4v6l-4 9a1 1 0 0 0 1 1.5h12a1 1 0 0 0 1-1.5l-4-9V4M7 15h10',
 mantik:'M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2',
 yorum:'M12 4v16M5 20h14M4 9h6l-3-5zM14 9h6l-3-5zM4 9a3 3 0 0 0 6 0M14 9a3 3 0 0 0 6 0',
 not:'M5 3h10l4 4v14H5zM15 3v4h4M8 11h8M8 15h8M8 19h5'
};
const ikon=k=>`<svg class="sn-ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="${IKON[k]}"/></svg>`;

// hasta portresi (Poliklinik ile ortak görsel dil)
const tohum=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
function portre(h,id=''){
 const t=tohum(id+h.meslek),ak=h.yas>=58;
 const ten=['#e8b896','#d9a37e','#f0c7a8','#c98e69'][t%4];
 const sac=ak?'#c9cdc9':['#3a2a20','#1f1a17','#6b4a2f','#8a5a33'][(t>>2)%4];
 const giysi=['#3f8f86','#b0683f','#5a6fae','#8f5a8a','#6f8a4a'][(t>>4)%5];
 return`<svg class="sn-portre" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="rgba(223,232,224,.16)" stroke="rgba(255,255,255,.18)"/><path d="M8 64c0-14 10-21 24-21s24 7 24 21z" fill="${giysi}"/><path d="M27 38h10v8a5 5 0 0 1-10 0z" fill="${ten}"/>`+
  `${h.cins==='K'?`<path d="M17 30c0-12 6-19 15-19s15 7 15 19c0 6-1 11-3 14H20c-2-3-3-8-3-14z" fill="${sac}"/>`:''}<ellipse cx="32" cy="28" rx="10.5" ry="12.5" fill="${ten}"/>`+
  `${h.cins==='K'?`<path d="M21 26c2-7 7-10 11-10s9 3 11 10c-4-1-7-3-9-6-3 3-8 5-13 6z" fill="${sac}"/>`:`<path d="M21 23c0-7 5-11 11-11s11 4 11 11c-2-4-5-6-11-6s-9 2-11 6z" fill="${sac}"/>`}`+
  `<path d="M27.5 28.5h.1M36.5 28.5h.1" stroke="#2b2414" stroke-width="2.2" stroke-linecap="round"/><path d="M28 34.5q4 ${ak?1:2.4} 8 0" fill="none" stroke="#8a4a3a" stroke-width="1.3" stroke-linecap="round"/>${ak&&h.cins==='E'?'<path d="M25 24.5h5M34 24.5h5" stroke="#eef1ee" stroke-width="1.4" stroke-linecap="round"/>':''}</svg>`;
}

// hasta sesi motoru: yerel Poliklinik ses kaydı (SES) → tarayıcı tr-TR TTS
function hastaSesMotoru(k){
 let a=null,aktifKey='',no=0;
 const ss=globalThis.speechSynthesis;try{ss?.getVoices()}catch{}
 const guncelle=()=>{
  $$('[data-sn-ses]',k).forEach(b=>{
   const cal=aktifKey&&b.dataset.snSes===aktifKey;
   b.classList.toggle('caliyor',!!cal);
   b.setAttribute('aria-pressed',String(!!cal));
   const et=$('span',b);if(et)et.textContent=cal?'Durdur':'Dinle';
  });
 };
 const sus=()=>{
  no++;aktifKey='';
  try{a?.pause()}catch{}a=null;
  try{ss?.cancel()}catch{}
  guncelle();
 };
 async function degistir(bolge,s){
  const key=`${bolge}/${s.id}`;
  if(aktifKey===key){sus();return}
  sus();
  const bu=no,kayit=SES[key];
  aktifKey=key;guncelle();
  if(kayit){
   const x=a=new Audio('assets/poliklinik/ses/'+kayit.f);
   x.onended=()=>{if(bu===no){aktifKey='';guncelle()}};
   try{await x.play();if(bu!==no){try{x.pause()}catch{}}return}
   catch{if(bu!==no)return;a=null}
  }
  try{
   const v=ss?.getVoices().find(z=>/^tr/i.test(z.lang));
   if(!v){aktifKey='';guncelle();bildir('Bu cihazda Türkçe ses kaydı açılamadı.');return}
   const u=new SpeechSynthesisUtterance(s.sikayet.soz);
   u.voice=v;u.lang='tr-TR';
   u.pitch=s.hasta.cins==='K'?(s.hasta.yas>=60?1:1.18):(s.hasta.yas>=60?.74:.88);
   u.onend=u.onerror=()=>{if(bu===no){aktifKey='';guncelle()}};
   ss.speak(u);
  }catch{aktifKey='';guncelle()}
 }
 return{sus,degistir,guncelle,aktifMi:()=>!!aktifKey};
}

let aktifB='kalca';
const zm=s=>zenginMetin(s,{bolge:aktifB,mindmap:true});
const kim=h=>`${h.yas} yaş · ${h.cins==='K'?'Kadın':'Erkek'} · ${esc(h.meslek)}`;
const vakaTestleri=s=>[...new Set((s.testler||[]).filter(x=>T[x]))];

const cip=x=>{
 if(T[x])return`<a class="mm-cip" href="#/test/${esc(x)}" data-mm-test="${esc(x)}" title="${esc(T[x].ad)} — hızlı önizleme aç">${esc(T[x].ad)}</a>`;
 const kid=kavramBul(x,aktifB);
 return kid?`<button type="button" class="mm-cip duz kv-cip" data-kavram="${esc(kid)}" title="${esc(KAVRAM[kid].ad)} — görselli bilgi kartı">${esc(x)}</button>`:`<span class="mm-cip duz">${esc(x)}</span>`;
};
const vid=x=>{
 const v=T[x]?.video;
 return v?`<button type="button" class="sn-vid" data-sn-vid="${esc(x)}" title="${esc(T[x].ad)}: gerçek muayene videosunu önizle">▶ video</button>`:'';
};
const taniDugme=ad=>{
 const kid=kavramBul(ad,aktifB);
 return kid?`<button type="button" class="kv-tani" data-kavram="${esc(kid)}" title="${esc(KAVRAM[kid].ad)} — görselli bilgi kartı">${esc(ad)}</button>`:esc(ad);
};
const li=(l,f,ek='')=>l.map((x,i)=>`<li class="tw-acik"${ek?` ${ek}="${i}"`:''}>${f(x,i)}</li>`).join('');

// ---- 7 durağın interaktif gövde çizimleri ----
const GOVDE_ADIM={
 sikayet:s=>`<blockquote class="sn-soz tw-acik">“${esc(s.sikayet.soz)}”</blockquote>
  <p class="tw-acik"><a class="cip" href="#/anamnez/vaka/${esc(aktifB)}/${esc(s.id)}">Anamnezini SOCRATES ile çalış</a></p>
  <div class="sn-alt-bas"><h3 class="sn-alt">Öyküde ayırt ettiren ipuçları</h3><small>işaretlemek için tıkla</small></div>
  <ul class="sn-ipucu">${li(s.sikayet.ipucu,zm,'data-sn-ipucu')}</ul>
  ${s.kirmizi?.length?`<div class="sn-kirmizi"><h3 class="sn-alt">⚑ Önce dışla: kırmızı bayrak</h3><ul>${li(s.kirmizi,zm)}</ul></div>`:''}`,

 lokalizasyon:s=>{
  const L=s.lokalizasyon,noktalar=L.nokta||[],yakin=bedenYakin(noktalar,{sinif:'sn-beden sn-beden-yakin'});
  const yerAdlari=noktalar.map((n,i)=>{const p=yer(n);return p?`<button type="button" class="sn-pin-etiket ${i===0?'aktif':''}" data-sn-pin="${i}"><b>${i+1}</b>${esc(p[2])}</button>`:''}).join('');
  return`<div class="sn-lok" data-harita-kip="yakin">
   <div class="sn-harita">
    <div class="sn-harita-yakin">${yakin||beden(noktalar)}</div>
    <div class="sn-harita-tam" hidden>${beden(noktalar)}</div>
    ${yakin?`<button type="button" class="sn-harita-degis" data-sn-harita-kip title="Yakın plan / Tam vücut görünümü">⇄ Tam vücut</button>`:''}
   </div>
   <div>
    ${yerAdlari?`<div class="sn-pin-serit" role="group" aria-label="Ağrı noktaları">${yerAdlari}</div>`:''}
    <h3 class="sn-alt">Hedef anatomik yapılar</h3>
    <ul class="sn-yapi">${li(L.yapilar,zm)}</ul>
    <p class="sn-aciklama tw-acik">${zm(L.aciklama)}</p>
   </div>
  </div>`;
 },

 patoloji:s=>{
  const P=s.patoloji;
  return`<div class="sn-olasi-kap"><span class="sn-olasi-etiket">Birincil klinik hipotez</span><p class="sn-olasi tw-acik">${taniDugme(P.olasi)}</p></div>
   <p class="sn-neden tw-acik">${zm(P.neden)}</p>
   <h3 class="sn-alt">Ayırıcı tanı: ne ayırır?</h3>
   <ul class="sn-ayirici">${li(P.ayirici,a=>`<b>${taniDugme(a.ad)}</b><span>${zm(a.fark)}</span>`,'data-sn-ayirici')}</ul>`;
 },

 testler:s=>{
  const ts=vakaTestleri(s);
  const k=(s.kare||ts.slice(0,2).map(x=>[x,T[x].adim.length])).filter(([x,n])=>T[x]&&n>=1&&n<=T[x].adim.length);
  return`<ol class="sn-sira">${s.testler.map((x,i)=>`<li class="tw-acik"><span class="sn-sn">${i+1}</span>${cip(x)}${vid(x)}</li>`).join('')}</ol>
   ${k.length?`<div class="sn-kareler">${k.map(([x,n])=>`<a href="#/test/${esc(x)}" class="sn-kare" data-mm-test="${esc(x)}" title="${esc(T[x].ad)} gerçek video ve hızlı inceleme aç">${kare(x,n-1,{sinif:'sn-k'})}<span><b>${esc(T[x].ad)}</b>▶ Gerçek video · ${esc(T[x].adim[n-1][0])}</span></a>`).join('')}</div>`:''}
   ${ts.length>=2?`<p class="sn-kiyas-kisa"><a class="mm-cip" href="#/kiyas/${esc(ts[0])}/${esc(ts[1])}">⇄ ${esc(T[ts[0]].ad)} ile ${esc(T[ts[1]].ad)} yan yana kıyasla</a></p>`:''}`;
 },

 mantik:s=>s.mantik.map(m=>`<div class="sn-mantik tw-acik">${cip(m.test)}<span class="mm-ok" aria-hidden="true">→</span><span class="sn-mantik-acik">${zm(m.neden)}</span></div>`).join(''),

 yorum:s=>{
  const Y=s.yorum,ids=[...new Set(s.testler.filter(x=>T[x]?.kanit))];
  return`<div class="sn-yorum-kap" data-yorum-filtre="hepsi">
   <div class="sn-yorum-bar" role="group" aria-label="Sonuç senaryosu simüle et">
    <button type="button" class="sn-yb" data-sn-yorum="hepsi" aria-pressed="true">Her iki olasılık</button>
    <button type="button" class="sn-yb poz" data-sn-yorum="arti" aria-pressed="false">+ Pozitif çıkarsa</button>
    <button type="button" class="sn-yb neg" data-sn-yorum="eksi" aria-pressed="false">− Negatif çıkarsa</button>
   </div>
   <div class="sn-yorum">
    <div class="arti tw-acik"><b>+ Pozitifse</b> ${zm(Y.arti)}</div>
    <div class="eksi tw-acik"><b>− Negatifse</b> ${zm(Y.eksi)}</div>
   </div>
  </div>
  ${Y.birlikte?`<p class="sn-birlikte tw-acik">${zm(Y.birlikte)}</p>`:''}
  ${ids.length?`<details class="sn-kanit"><summary>Test sayfalarındaki kanıt verileri (${ids.length} test)</summary><dl>${ids.map(x=>`<dt><a href="#/test/${esc(x)}" data-mm-test="${esc(x)}">${esc(T[x].ad)} ⌕</a></dt><dd>${zm(T[x].kanit)}</dd>`).join('')}</dl></details>`:''}`;
 },

 not:s=>`<div class="sn-not-ust"><span class="sn-alt">Örnek poliklinik kaydı</span><button type="button" class="sn-kopya" data-sn-kopya="${esc(s.not)}">📋 Notu kopyala</button></div>
  <p class="mm-kagit tw-acik">${zm(s.not)}</p>
  <p class="mm-dip tw-acik">Gerçek hastada yalnızca uyguladığın testleri ve bulduklarını kaydet.</p>`
};

function bolgeMenuSeridi(aktif){
 return`<div class="sn-bolge-serit" aria-label="Bölge değiştir">${SENARYO_BOLGE.map(b=>`<a href="#/senaryo/${esc(b)}" class="${b===aktif?'aktif':''}">${esc(BOLGEAD[b]||b)}</a>`).join('')}</div>`;
}

// ============================================================================
// EKRAN 1: #/senaryo/<bölge> — 10 Vaka İnteraktif Ağrı Haritası & Canlı Sahne
// ============================================================================
function canliVakaSahneHtml(b,S,idx,adimIdx){
 const s=S[idx],[ak,ad,renk]=ADIM[adimIdx],sesVar=!!SES[`${b}/${s.id}`];
 return`<div class="sn-canli-ust">
   <div class="sn-canli-kimlik">
    ${portre(s.hasta,s.id)}
    <div>
     <div class="sn-canli-etiketler">
      <span class="sn-vaka-no" style="--r:${ADIM[idx%ADIM.length][2]}">Vaka ${idx+1}/${S.length}</span>
      <span class="sn-kim">${kim(s.hasta)}</span>
      ${s.kirmizi?.length?'<span class="sn-bayrak-rozet sn-gizle-aday" title="Öyküde dışlanacak kırmızı bayrak var">⚑ Kırmızı bayrak</span>':''}
     </div>
     <h2>“${esc(s.baslik)}”</h2>
     <p class="sn-oyku">${esc(s.hasta.oyku)}</p>
    </div>
   </div>
   <div class="sn-canli-eylem">
    <button type="button" class="mm-hb sn-ses-b" data-sn-ses="${esc(b+'/'+s.id)}" data-sn-ses-idx="${idx}" aria-pressed="false" title="${sesVar?'Gerçek hasta ses kaydını dinle':'Hastanın şikâyetini seslendir'}">🔊 <span>Dinle</span></button>
    <a class="mm-hb sn-poli-b" href="#/poliklinik/${esc(b)}/${esc(s.id)}" title="Bu hastayı Poliklinik simülasyonunda muayene et">🩺 Poliklinik</a>
    <a class="mm-hb sn-tam-b" href="#/senaryo/${esc(b)}/${idx+1}">Tam 7 Durak →</a>
   </div>
  </div>
  <div class="sn-canli-sekmeler" role="tablist" aria-label="Vakanın 7 klinik durağı">
   ${ADIM.map(([,a,r],i)=>`<button type="button" role="tab" class="sn-c-sek" data-sn-canli-adim="${i}" aria-selected="${i===adimIdx}" style="--r:${r}"><i>${i+1}</i><span>${a}</span></button>`).join('')}
  </div>
  <div class="sn-canli-govde mm-dal acik" style="--r:${renk}">
   <header class="mm-dal-bas"><span class="mm-no">${adimIdx+1}</span>${ikon(ak)}<h2>${ad}</h2>
    <div class="sn-canli-adim-ok">
     <button type="button" class="mm-hb" data-sn-adim-kay="-1" ${adimIdx<=0?'disabled':''} title="Önceki durak">◀</button>
     <button type="button" class="mm-hb" data-sn-adim-kay="1" ${adimIdx>=ADIM.length-1?'disabled':''} title="Sonraki durak">▶</button>
    </div>
   </header>
   ${GOVDE_ADIM[ak](s)}
   ${adimIdx===ADIM.length-1&&s.ipucu?`<p class="mm-tipp sn-tipp tw-acik">${zm(s.ipucu)}</p>`:''}
  </div>`;
}

function listeStudyoHtml(b,S){
 const bolgeAd=BOLGEAD[b]||b;
 const ilkNoktalar=S.map(s=>(s.lokalizasyon.nokta||[])[0]).filter(Boolean);
 const yerSay=new Map();
 S.forEach(s=>(s.lokalizasyon.nokta||[]).map(n=>yer(n)?.[2]).filter(Boolean).forEach(a=>yerSay.set(a,(yerSay.get(a)||0)+1)));
 const bayrakSay=S.filter(s=>s.kirmizi?.length).length;

 const ust=`<header class="mm-hud" data-mm-hud role="region" aria-label="İnteraktif Şikâyetten Teste kontrolleri">
  <div class="mm-hud-satir">
   <a class="mm-h-geri" href="#/bolge/${esc(b)}" title="${esc(bolgeAd)} bölgesine dön">← ${esc(bolgeAd)}</a>

   <div class="mm-h-gezin" role="group" aria-label="Vaka gezinme">
    <button type="button" class="mm-hb" data-sn-git="-1" title="Önceki vaka (←)" aria-label="Önceki vaka">◀</button>
    <div class="mm-secici-kap">
     <button type="button" class="mm-secici" data-mm-menu-ac aria-expanded="false" title="Vaka ve bölge listesini aç">
      <i class="mm-renk-nokta" data-mm-renk style="--r:${ADIM[0][2]}"></i>
      <span data-mm-konum>1/${S.length} · “${esc(S[0].baslik)}”</span>
      <small>▾</small>
     </button>
     <div class="mm-menu" data-mm-menu hidden>
      <div class="mm-menu-bas"><b>${esc(bolgeAd)}: şikâyetten teste</b><small>${S.length} poliklinik şikâyeti · 7 duraklı klinik zincir</small></div>
      ${bolgeMenuSeridi(b)}
      ${S.map((s,i)=>`<button type="button" class="mm-m-oge" data-sn-vaka-sec="${i}" style="--r:${ADIM[i%ADIM.length][2]}"><i>${i+1}</i><span>“${esc(s.baslik)}”</span></button>`).join('')}
      <div class="mm-menu-alt">
       <a href="#/mindmap/${esc(b)}">→ ${esc(bolgeAd)} Mindmap</a>
       <a href="#/poliklinik/${esc(b)}">→ Poliklinik</a>
      </div>
     </div>
    </div>
    <button type="button" class="mm-hb" data-sn-git="1" title="Sonraki vaka (→)" aria-label="Sonraki vaka">▶</button>
   </div>

   <div class="mm-h-grup" role="group" aria-label="Kamera kipi">
    <button type="button" class="mm-hb" data-mm-kip="odak" aria-pressed="true" title="İnteraktif stüdyo: ağrı haritası + canlı 7-durak sahnesi + vaka kartları (1)">🎯 Odak</button>
    <button type="button" class="mm-hb" data-mm-kip="yakin" aria-pressed="false" title="Yakın plan: yalnız seçili vakayı büyük sahnede incele (2)">🔭 Yakın</button>
    <button type="button" class="mm-hb" data-mm-kip="harita" aria-pressed="false" title="Tüm vakalar: 10 şikâyet kartını yan yana karşılaştır (3)">🗺️ Tümü</button>
   </div>

   <div class="mm-h-grup" data-mm-zoom-kap hidden role="group" aria-label="Pano yakınlaştırma">
    <button type="button" class="mm-hb" data-mm-zoom="-1" aria-label="Uzaklaştır">−</button>
    <output class="mm-zoom-y" data-mm-zoom-y>100%</output>
    <button type="button" class="mm-hb" data-mm-zoom="1" aria-label="Yakınlaştır">+</button>
   </div>

   <div class="mm-h-arac" role="group" aria-label="Çalışma araçları">
    <button type="button" class="mm-hb" data-sn-aktif-ses title="Seçili hastanın şikâyetini sesli dinle">🔊 Dinle</button>
    <button type="button" class="mm-hb" data-mm-sina aria-pressed="false" title="Kendini sına: tanı ve testleri gizle, şikâyetten tahmin et (S)">🧠 Sına</button>
    <button type="button" class="mm-hb" data-mm-oto aria-pressed="false" title="10 vakayı sakin hızda otomatik gez">▶ Gez</button>
    <button type="button" class="mm-hb mm-zen-b" data-mm-zen aria-pressed="false" title="Tam odak (Zen) kipi (Z)">⛶ Tam odak</button>
    <button type="button" class="mm-hb mm-daralt-b" data-mm-kucult aria-expanded="true" title="Üst kontrol çubuğunu daralt / genişlet">▴</button>
   </div>
  </div>
  <i class="mm-ilerle" style="--p:${1/S.length}"></i>
 </header>`;

 const filtreler=`<div class="sn-filtreler" role="group" aria-label="Ağrı yeri ve güvenlik filtresi">
  <button type="button" class="sn-filtre" data-sn-filtre="hepsi" aria-pressed="true">Tümü (${S.length})</button>
  ${bayrakSay?`<button type="button" class="sn-filtre bayrak" data-sn-filtre="__bayrak" aria-pressed="false">⚑ Kırmızı bayrak (${bayrakSay})</button>`:''}
  ${[...yerSay.entries()].map(([ad,say])=>`<button type="button" class="sn-filtre" data-sn-filtre="${esc(ad)}" aria-pressed="false">${esc(ad)} (${say})</button>`).join('')}
 </div>`;

 const kartlar=S.map((s,i)=>{
  const r=ADIM[i%ADIM.length][2],yerler=[...new Set((s.lokalizasyon.nokta||[]).map(n=>yer(n)?.[2]).filter(Boolean))],ts=vakaTestleri(s);
  return`<article class="mm-dal sn-kart acik ${i===0?'odak':''}" data-vaka-kart="${i}" data-yerler="${esc(yerler.join('|'))}" data-bayrak="${s.kirmizi?.length?1:0}" tabindex="0" style="--r:${r}">
   <div class="sn-kart-ust">
    ${portre(s.hasta,s.id)}
    <div class="sn-kart-bas">
     <p class="sn-kim">${kim(s.hasta)}</p>
     <h2><a href="#/senaryo/${esc(b)}/${i+1}" class="sn-kart-link">“${esc(s.baslik)}”</a></h2>
    </div>
    <div class="sn-kart-sag">
     <button type="button" class="mm-tamam" data-sn-tamam="${i}" aria-pressed="false" title="Bu vakayı çalıştım olarak işaretle">✓</button>
     <span class="mm-no">${i+1}</span>
    </div>
   </div>
   <p class="sn-oz">${esc(s.hasta.oyku)}</p>
   <div class="sn-kart-klinik">
    <div class="sn-kart-tani"><span>Tanı:</span>${taniDugme(s.patoloji.olasi)}</div>
    ${ts.length?`<div class="sn-kart-testler">${ts.slice(0,3).map(cip).join('')}</div>`:''}
   </div>
   <footer class="sn-kart-alt">
    <span class="sn-yerler">${yerler.map(a=>`<i>${esc(a)}</i>`).join('')}${s.kirmizi?.length?'<em class="sn-k-bayrak sn-gizle-aday" title="Kırmızı bayrak taraması içerir">⚑</em>':''}</span>
    <div class="sn-kart-aks">
     <button type="button" class="sn-mini-b" data-sn-ses="${esc(b+'/'+s.id)}" data-sn-ses-idx="${i}" aria-pressed="false" title="Hastayı dinle">🔊</button>
     <a class="sn-mini-b" href="#/poliklinik/${esc(b)}/${esc(s.id)}" title="Poliklinikte muayene et">🩺</a>
     <a class="sn-ac-b" href="#/senaryo/${esc(b)}/${i+1}">7 Durak →</a>
    </div>
   </footer>
  </article>`;
 }).join('');

 const alt=`<nav class="mm-ray" aria-label="Hızlı vaka geçiş rayı">
  <button type="button" class="mm-ray-ok" data-sn-git="-1" title="Önceki vaka (←)" aria-label="Önceki vaka">◀</button>
  ${S.map((s,i)=>`<button type="button" class="mm-nok ${i===0?'acildi':''}" data-sn-vaka-sec="${i}" style="--r:${ADIM[i%ADIM.length][2]}" ${i===0?'aria-current="step"':''} title="${i+1}. “${esc(s.baslik)}”">${i+1}</button>`).join('')}
  <button type="button" class="mm-ray-ok" data-sn-git="1" title="Sonraki vaka (→)" aria-label="Sonraki vaka">▶</button>
 </nav>`;

 return`<div class="mm-sahne sn-sahne">${ust}
  <div class="mm-tahta sn-tahta sn-liste" data-kip="odak" aria-busy="false">
   <section class="sn-studyo-ust" aria-label="Bölgesel ağrı haritası ve seçili vaka sahnesi">
    <aside class="mm-dal acik sn-triyaj" style="--r:#3fd0c9">
     <header class="mm-dal-bas">
      <h2>Ağrı Haritası · ${esc(bolgeAd)}</h2>
      <small>pine ya da karta tıkla</small>
     </header>
     <div class="sn-bolge-harita">${bedenYakin(ilkNoktalar,{sinif:'mm-harita sn-toplu-harita'})}</div>
     ${filtreler}
    </aside>
    <div class="sn-canli" data-sn-canli>${canliVakaSahneHtml(b,S,0,0)}</div>
   </section>
   <div class="sn-kartlar-bas">
    <h3>Poliklinikte en sık ${S.length} ${esc(bolgeAd.toLocaleLowerCase('tr'))} şikâyeti</h3>
    <small>Kartı seçip yukarıda 7 durağı önizle ya da <b>7 Durak →</b> ile tam zincir rayına gir</small>
   </div>
   <div class="sn-kartlar">${kartlar}</div>
  </div>
  ${alt}
 </div>`;
}

function listeEtkilesimKur(k,b,S,tPop,ses){
 const tahta=$('.mm-tahta',k),hud=$('[data-mm-hud]',k),menu=$('[data-mm-menu]',k),menuBtn=$('[data-mm-menu-ac]',k);
 const canli=$('[data-sn-canli]',k),konumEl=$('[data-mm-konum]',k),renkEl=$('[data-mm-renk]',k),ilerleEl=$('.mm-ilerle',k);
 const zoomKap=$('[data-mm-zoom-kap]',k),zoomOut=$('[data-mm-zoom-y]',k);
 const kartlar=$$('[data-vaka-kart]',tahta),pinler=$$('.sn-toplu-harita .mm-nokta',tahta);
 pinler.forEach(p=>p.style.cursor='pointer');

 let idx=0,adimIdx=0,kip='odak',zoom=1,sina=false,hudKucuk=false,filtre='hepsi',otoTimer=0;
 const acilan=new Set([0]);

 const menuKapat=()=>{if(menu&&!menu.hidden){menu.hidden=true;menuBtn?.setAttribute('aria-expanded','false')}};
 const zenAyarla=ac=>{
  const yeni=ac??!document.body.classList.contains('mm-zen');
  document.body.classList.toggle('mm-zen',yeni);
  const zb=$('[data-mm-zen]',k);
  if(zb){zb.setAttribute('aria-pressed',String(yeni));zb.textContent=yeni?'✕ Odaktan çık':'⛶ Tam odak'}
 };

 function canliYenile(){
  if(!canli)return;
  canli.innerHTML=canliVakaSahneHtml(b,S,idx,adimIdx);
  ses.guncelle();
 }

 function guncelle({kaydir=false,canliCiz=true}={}){
  const s=S[idx],r=ADIM[idx%ADIM.length][2];
  acilan.add(idx);
  tahta.dataset.kip=kip;
  tahta.style.setProperty('--mm-zoom',kip==='harita'?String(zoom):'1');
  zoomKap.hidden=kip!=='harita';
  if(zoomOut)zoomOut.textContent=Math.round(zoom*100)+'%';

  if(canliCiz)canliYenile();
  konumEl.textContent=`${idx+1}/${S.length} · “${s.baslik}”`;
  renkEl?.style.setProperty('--r',r);
  ilerleEl?.style.setProperty('--p',kip==='harita'?1:(idx+1)/S.length);

  $$('[data-sn-git="-1"]',k).forEach(x=>x.disabled=idx<=0);
  $$('[data-sn-git="1"]',k).forEach(x=>x.disabled=idx>=S.length-1);
  $$('[data-sn-vaka-sec]',k).forEach(x=>{
   const i=+x.dataset.snVakaSec;
   x.classList.toggle('acildi',acilan.has(i)||kip==='harita');
   if(i===idx)x.setAttribute('aria-current','step');else x.removeAttribute('aria-current');
  });
  $$('[data-mm-kip]',k).forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.mmKip===kip)));

  kartlar.forEach((kart,i)=>{
   const yerUyar=filtre==='hepsi'||(filtre==='__bayrak'?kart.dataset.bayrak==='1':(kart.dataset.yerler||'').split('|').includes(filtre));
   kart.hidden=!yerUyar;
   kart.classList.toggle('odak',i===idx);
  });
  pinler.forEach((p,i)=>p.classList.toggle('yan',i===idx));

  dispatchEvent(new CustomEvent('mm-odak',{detail:{
   kaynak:'senaryo',bolge:b,altYol:`Vaka ${idx+1}/${S.length}`,vakaId:s.id,
   dalAd:`“${s.baslik}”`,ipucu:s.ipucu||DURAK_REHBER[ADIM[adimIdx][0]],testler:vakaTestleri(s)
  }}));

  if(kaydir&&kip!=='yakin'){
   kartlar[idx]?.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  }
 }

 function vakaSec(yeniIdx,{adimSifirla=false,kaydir=false}={}){
  menuKapat();
  idx=Math.max(0,Math.min(S.length-1,yeniIdx));
  if(adimSifirla)adimIdx=0;
  guncelle({kaydir});
 }

 function otoDurdur(){
  if(otoTimer){clearInterval(otoTimer);otoTimer=0}
  const b2=$('[data-mm-oto]',k);if(b2){b2.setAttribute('aria-pressed','false');b2.textContent='▶ Gez'}
 }
 function otoDegistir(){
  if(otoTimer){otoDurdur();return}
  const b2=$('[data-mm-oto]',k);if(b2){b2.setAttribute('aria-pressed','true');b2.textContent='⏸ Dur'}
  otoTimer=setInterval(()=>{if(idx<S.length-1)vakaSec(idx+1,{kaydir:true});else otoDurdur()},4200);
 }
 function sinaDegistir(durum){
  sina=durum??!sina;
  tahta.classList.toggle('mm-sina',sina);
  $$('.mm-ifsa',tahta).forEach(x=>x.classList.remove('mm-ifsa'));
  const b2=$('[data-mm-sina]',k);if(b2){b2.setAttribute('aria-pressed',String(sina));b2.textContent=sina?'👁 Göster':'🧠 Sına'}
 }

 const tik=e=>{
  const q=s=>e.target.closest(s);
  let el;
  if(!q('.mm-secici-kap'))menuKapat();
  if(tPop.tikIsle(e))return;

  if(sina&&(el=q('.sn-olasi,.sn-kart-tani,.sn-kart-testler,.sn-yapi,.sn-ayirici b,.sn-yorum,.mm-tipp,.mm-kagit,.sn-gizle-aday'))){
   if(!el.classList.contains('mm-ifsa')){e.preventDefault();e.stopPropagation();el.classList.add('mm-ifsa');return}
  }
  if(el=q('[data-sn-vid]')){
   e.preventDefault();e.stopPropagation();
   otoDurdur();tPop.ac(el.dataset.snVid,el,{videoOynat:true});return;
  }
  if(el=q('[data-mm-test]')){
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.button===1)return;
   e.preventDefault();e.stopPropagation();
   if(sina&&!tPop.pop.contains(el)&&!el.classList.contains('mm-ifsa')){el.classList.add('mm-ifsa');return}
   const adimNo=el.dataset.mmAdim!=null?+el.dataset.mmAdim:undefined;
   otoDurdur();tPop.ac(el.dataset.mmTest,el,{adimNo});return;
  }
  if(q('[data-kavram],[data-yapi]'))return;

  if(q('[data-mm-menu-ac]')){const ac=menu.hidden;menu.hidden=!ac;menuBtn.setAttribute('aria-expanded',String(ac));return}
  if(el=q('[data-mm-kucult]')){hudKucuk=!hudKucuk;hud.classList.toggle('kucuk',hudKucuk);el.setAttribute('aria-expanded',String(!hudKucuk));el.textContent=hudKucuk?'▾':'▴';return}
  if(q('[data-mm-zen]')){zenAyarla();return}
  if(q('[data-mm-sina]')){sinaDegistir();return}
  if(q('[data-mm-oto]')){otoDegistir();return}
  if(q('[data-sn-aktif-ses]')){ses.degistir(b,S[idx]);return}
  if(el=q('[data-sn-ses]')){e.preventDefault();e.stopPropagation();const i=el.dataset.snSesIdx!=null?+el.dataset.snSesIdx:idx;ses.degistir(b,S[i]);return}

  if(el=q('[data-sn-git]')){otoDurdur();vakaSec(idx+(+el.dataset.snGit),{kaydir:true});return}
  if(el=q('[data-sn-vaka-sec]')){otoDurdur();vakaSec(+el.dataset.snVakaSec,{kaydir:true});return}
  if(el=q('[data-mm-kip]')){otoDurdur();kip=el.dataset.mmKip;if(kip==='harita')S.forEach((_,i)=>acilan.add(i));guncelle({canliCiz:false});return}
  if(el=q('[data-mm-zoom]')){zoom=Math.round(Math.max(.75,Math.min(1.3,zoom+(+el.dataset.mmZoom)*.15))*100)/100;guncelle({canliCiz:false});return}

  if(el=q('[data-sn-canli-adim]')){adimIdx=+el.dataset.snCanliAdim;guncelle();return}
  if(el=q('[data-sn-adim-kay]')){adimIdx=Math.max(0,Math.min(ADIM.length-1,adimIdx+(+el.dataset.snAdimKay)));guncelle();return}

  if(el=q('[data-sn-filtre]')){
   filtre=el.dataset.snFiltre;
   $$('[data-sn-filtre]',k).forEach(x=>x.setAttribute('aria-pressed',String(x===el)));
   const ilkUyan=kartlar.findIndex(kart=>filtre==='hepsi'||(filtre==='__bayrak'?kart.dataset.bayrak==='1':(kart.dataset.yerler||'').split('|').includes(filtre)));
   if(ilkUyan>=0&&ilkUyan!==idx)idx=ilkUyan;
   guncelle();
   return;
  }

  if(el=q('.sn-toplu-harita .mm-nokta[data-n]')){
   otoDurdur();vakaSec(+el.dataset.n,{kaydir:true});return;
  }

  if(el=q('[data-sn-tamam]')){
   e.stopPropagation();
   const i=+el.dataset.snTamam,yeni=el.getAttribute('aria-pressed')!=='true';
   el.setAttribute('aria-pressed',String(yeni));
   kartlar[i]?.classList.toggle('ogrenildi',yeni);
   $$(`[data-sn-vaka-sec="${i}"]`,k).forEach(x=>x.classList.toggle('ogrenildi',yeni));
   return;
  }

  if(ortakDurakTik(e,q))return;

  if((el=q('[data-vaka-kart]'))&&!q('a,button')){
   const hedef=+el.dataset.vakaKart;
   otoDurdur();
   if(hedef!==idx){vakaSec(hedef,{kaydir:false});canli?.scrollIntoView({block:'nearest',behavior:'smooth'})}
   else location.hash=`#/senaryo/${b}/${hedef+1}`;
  }
 };

 const tus=e=>{
  if(e.target.closest('input,textarea,select,[contenteditable]'))return;
  if(kavramAcikMi())return;
  if(e.key==='Enter'&&e.target.matches?.('[data-vaka-kart]')){e.preventDefault();location.hash=`#/senaryo/${b}/${+e.target.dataset.vakaKart+1}`;return}
  if(e.key==='Escape'){
   if(tPop.acikMi()){e.preventDefault();e.stopPropagation();tPop.kapat();return}
   if(menu&&!menu.hidden){e.preventDefault();menuKapat();return}
   if(ses.aktifMi()){e.preventDefault();ses.sus();return}
   if(document.body.classList.contains('mm-zen')){e.preventDefault();zenAyarla(false);return}
   return;
  }
  if(tPop.acikMi())return;
  if(e.key==='ArrowRight'){e.preventDefault();otoDurdur();vakaSec(idx+1,{kaydir:true})}
  else if(e.key==='ArrowLeft'){e.preventDefault();otoDurdur();vakaSec(idx-1,{kaydir:true})}
  else if(e.key==='z'||e.key==='Z'){e.preventDefault();zenAyarla()}
  else if(e.key==='s'||e.key==='S'){e.preventDefault();sinaDegistir()}
  else if(e.key==='1'){kip='odak';guncelle({canliCiz:false})}
  else if(e.key==='2'){kip='yakin';guncelle({canliCiz:false})}
  else if(e.key==='3'){S.forEach((_,i)=>acilan.add(i));kip='harita';guncelle({canliCiz:false})}
 };

 k.addEventListener('click',tik);
 document.addEventListener('keydown',tus);
 guncelle({canliCiz:false});

 return()=>{
  otoDurdur();
  ses.sus();
  document.body.classList.remove('mm-zen');
  tPop.temizle();
  k.removeEventListener('click',tik);
  document.removeEventListener('keydown',tus);
 };
}

// ============================================================================
// EKRAN 2: #/senaryo/<bölge>/<n> — 7 Duraklı İnteraktif Klinik Zincir Stüdyosu
// ============================================================================
function vakaStudyoHtml(b,S,n){
 const bolgeAd=BOLGEAD[b]||b,s=S[n-1],onc=n>1?n-1:0,son=n<S.length?n+1:0;

 const ust=`<header class="mm-hud" data-mm-hud role="region" aria-label="İnteraktif vaka zinciri kontrolleri">
  <div class="mm-hud-satir">
   <a class="mm-h-geri" href="#/senaryo/${esc(b)}" title="${esc(bolgeAd)} 10 vaka panosuna dön">← 10 Vaka</a>

   <div class="mm-secici-kap">
    <button type="button" class="mm-hb sn-vaka-secici" data-sn-vmenu-ac aria-expanded="false" title="Başka vakaya geç">
     Vaka ${n}/${S.length} <small>▾</small>
    </button>
    <div class="mm-menu" data-sn-vmenu hidden>
     <div class="mm-menu-bas"><b>${esc(bolgeAd)} vakaları</b><small>Sayfadan çıkmadan hasta değiştir</small></div>
     ${bolgeMenuSeridi(b)}
     ${S.map((v,i)=>`<a class="mm-m-oge" href="#/senaryo/${esc(b)}/${i+1}" ${i+1===n?'aria-current="step"':''} style="--r:${ADIM[i%ADIM.length][2]}"><i>${i+1}</i><span>“${esc(v.baslik)}”</span></a>`).join('')}
    </div>
   </div>

   <div class="mm-h-gezin" role="group" aria-label="Durak gezinme">
    <button type="button" class="mm-hb" data-mm-git="onceki" title="Önceki durak (←)" aria-label="Önceki durak">◀</button>
    <div class="mm-secici-kap">
     <button type="button" class="mm-secici" data-mm-menu-ac aria-expanded="false" title="7 klinik durak listesini aç">
      <i class="mm-renk-nokta" data-mm-renk style="--r:${ADIM[0][2]}"></i>
      <span data-mm-konum>1/7 · ${ADIM[0][1]}</span>
      <small>▾</small>
     </button>
     <div class="mm-menu" data-mm-menu hidden>
      <div class="mm-menu-bas"><b>“${esc(s.baslik)}”</b><small>${kim(s.hasta)}</small></div>
      <button type="button" class="mm-m-oge" data-mm-durak="hasta"><i style="--r:#e9f0eb">◎</i><span>Hasta Özeti</span></button>
      ${ADIM.map(([,ad,r],i)=>`<button type="button" class="mm-m-oge" data-mm-durak="${i}" style="--r:${r}"><i>${i+1}</i><span>${ad}</span></button>`).join('')}
      <div class="mm-menu-alt">
       <a href="#/poliklinik/${esc(b)}/${esc(s.id)}">🩺 Poliklinikte muayene et</a>
       <a href="#/mindmap/${esc(b)}">→ Mindmap</a>
      </div>
     </div>
    </div>
    <button type="button" class="mm-hb" data-mm-git="sonraki" title="Sonraki durak (→)" aria-label="Sonraki durak">▶</button>
   </div>

   <div class="mm-h-grup" role="group" aria-label="Kamera kipi">
    <button type="button" class="mm-hb" data-mm-kip="odak" aria-pressed="true" title="Odak kamerası: aktif durağı öne çıkarır, sonrakileri spoiler vermeden karartır (1)">🎯 Odak</button>
    <button type="button" class="mm-hb" data-mm-kip="yakin" aria-pressed="false" title="Yakın plan: yalnız aktif durağı büyük sahnede açar (2)">🔭 Yakın</button>
    <button type="button" class="mm-hb" data-mm-kip="harita" aria-pressed="false" title="Tüm zincir: 7 durağın tamamını panoramik açar (3)">🗺️ Zincir</button>
   </div>

   <div class="mm-h-grup" data-mm-zoom-kap hidden role="group" aria-label="Zincir yakınlaştırma">
    <button type="button" class="mm-hb" data-mm-zoom="-1" aria-label="Uzaklaştır">−</button>
    <output class="mm-zoom-y" data-mm-zoom-y>100%</output>
    <button type="button" class="mm-hb" data-mm-zoom="1" aria-label="Yakınlaştır">+</button>
   </div>

   <div class="mm-h-arac" role="group" aria-label="Çalışma araçları">
    <button type="button" class="mm-hb sn-ses-b" data-sn-ses="${esc(b+'/'+s.id)}" aria-pressed="false" title="Hastanın kendi sesinden şikâyeti dinle">🔊 <span>Dinle</span></button>
    <button type="button" class="mm-hb" data-mm-sina aria-pressed="false" title="Kendini sına: yapı, tanı, test ve yorumları gizle (S)">🧠 Sına</button>
    <button type="button" class="mm-hb" data-mm-oto aria-pressed="false" title="7 durağı sakin hızda otomatik gez">▶ Gez</button>
    <button type="button" class="mm-hb" data-mm-ifsa title="7 durağın tümünü aç">⊞ Tümü</button>
    <button type="button" class="mm-hb mm-zen-b" data-mm-zen aria-pressed="false" title="Tam odak (Zen) kipi (Z)">⛶ Tam odak</button>
    <button type="button" class="mm-hb mm-daralt-b" data-mm-kucult aria-expanded="true" title="Üst kontrol çubuğunu daralt / genişlet">▴</button>
   </div>
  </div>
  <i class="mm-ilerle" style="--p:${1/7}"></i>
 </header>`;

 const hastaKart=`<section class="mm-dal sn-hasta acik" data-durak-kart="hasta" style="--r:#e9f0eb">
  <div class="sn-hasta-ust">
   ${portre(s.hasta,s.id)}
   <div class="sn-hasta-bilgi">
    <div class="sn-canli-etiketler">
     <span class="sn-rozet">Vaka ${n}/${S.length}</span>
     <span class="sn-kim" style="--r:#9fe3b8">${kim(s.hasta)}</span>
     ${s.kirmizi?.length?'<span class="sn-bayrak-rozet sn-gizle-aday">⚑ Kırmızı bayrak taraması</span>':''}
    </div>
    <h2 class="sn-vaka-baslik">“${esc(s.baslik)}”</h2>
    <p class="sn-oyku">${esc(s.hasta.oyku)}</p>
   </div>
   <div class="sn-canli-eylem">
    <button type="button" class="mm-hb sn-ses-b" data-sn-ses="${esc(b+'/'+s.id)}" aria-pressed="false">🔊 <span>Dinle</span></button>
    <a class="mm-hb sn-poli-b" href="#/poliklinik/${esc(b)}/${esc(s.id)}">🩺 Poliklinikte muayene et</a>
   </div>
  </div>
  <ol class="sn-zincir sn-zincir-tik" aria-label="7 duraklı klinik zincir">
   ${ADIM.map(([,ad,r],i)=>`<li style="--r:${r}"><button type="button" data-mm-durak="${i}">${ad}</button></li>`).join('')}
  </ol>
 </section>`;

 const duraklar=`<ol class="sn-ray">${ADIM.map(([ak,ad,r],i)=>`<li class="mm-dal sn-durak" data-adim="${ak}" data-durak-kart="${i}" style="--r:${r}">
  <header class="mm-dal-bas">
   <span class="mm-no">${i+1}</span>${ikon(ak)}<h2>${ad}</h2>
   <button type="button" class="mm-tamam" data-mm-tamam aria-pressed="false" title="Bu durağı tamamladım olarak işaretle">✓</button>
  </header>
  ${GOVDE_ADIM[ak](s)}
  <footer class="sn-yakin-nav">
   <button type="button" class="mm-hb" data-mm-git="onceki">← Önceki durak</button>
   <span>Durak ${i+1} / ${ADIM.length}</span>
   ${i<ADIM.length-1?`<button type="button" class="mm-hb sn-ileri-b" data-mm-git="sonraki">Sonraki durak: ${ADIM[i+1][1]} →</button>`:`<a class="mm-hb sn-poli-b" href="#/poliklinik/${esc(b)}/${esc(s.id)}">🩺 Poliklinikte dene →</a>`}
  </footer>
 </li>`).join('')}</ol>`;

 const nav=`<nav class="sn-nav" aria-label="Vakalar arası geçiş">
  ${onc?`<a class="dg ikincil" href="#/senaryo/${esc(b)}/${onc}">← Vaka ${onc}: “${esc(S[onc-1].baslik)}”</a>`:'<span></span>'}
  <div class="sn-nav-orta">
   <a class="dg ikincil" href="#/senaryo/${esc(b)}">10 Vaka Panosu</a>
   <a class="dg" href="#/poliklinik/${esc(b)}/${esc(s.id)}">🩺 Bu hastayı poliklinikte gör</a>
  </div>
  ${son?`<a class="dg" href="#/senaryo/${esc(b)}/${son}">Vaka ${son}: “${esc(S[son-1].baslik)}” →</a>`:'<span></span>'}
 </nav>`;

 const alt=`<nav class="mm-ray" aria-label="Hızlı durak geçiş rayı">
  ${onc?`<a class="mm-ray-vaka" href="#/senaryo/${esc(b)}/${onc}" title="Önceki vaka: ${esc(S[onc-1].baslik)}">« V${onc}</a>`:''}
  <button type="button" class="mm-ray-ok" data-mm-git="onceki" title="Önceki durak (←)" aria-label="Önceki durak">◀</button>
  <button type="button" class="mm-nok acildi" data-mm-durak="hasta" style="--r:#e9f0eb" title="Hasta özeti">◎</button>
  ${ADIM.map(([,ad,r],i)=>`<button type="button" class="mm-nok" data-mm-durak="${i}" style="--r:${r}" title="${i+1}. ${ad}">${i+1}</button>`).join('')}
  <button type="button" class="mm-ray-ok" data-mm-git="sonraki" title="Sonraki durak (→)" aria-label="Sonraki durak">▶</button>
  ${son?`<a class="mm-ray-vaka" href="#/senaryo/${esc(b)}/${son}" title="Sonraki vaka: ${esc(S[son-1].baslik)}">V${son} »</a>`:''}
 </nav>`;

 return`<div class="mm-sahne sn-sahne">${ust}
  <div class="mm-tahta sn-tahta sn-vaka" data-kip="odak" aria-busy="false">
   ${hastaKart}
   ${duraklar}
   ${s.ipucu?`<p class="mm-tipp sn-tipp tw-acik">${zm(s.ipucu)}</p>`:''}
   <p class="mm-son tw-acik">✓ Zincir tamam: şikâyetten muayene notuna.</p>
   ${nav}
  </div>
  ${alt}
 </div>`;
}

// Her iki ekranda da durak içi etkileşimleri (ipucu tikleme, harita pini/görünümü, yorum simülatörü, not kopyalama) çalıştırır
function ortakDurakTik(e,q){
 let el;
 if(el=q('[data-sn-ipucu]')){el.classList.toggle('isaretli');return true}
 if(el=q('[data-sn-ayirici]')){el.classList.toggle('vurgulu');return true}
 if(el=q('[data-sn-harita-kip]')){
  const lok=el.closest('.sn-lok');if(!lok)return true;
  const tam=lok.dataset.haritaKip!=='tam';
  lok.dataset.haritaKip=tam?'tam':'yakin';
  $('.sn-harita-yakin',lok).hidden=tam;
  $('.sn-harita-tam',lok).hidden=!tam;
  el.textContent=tam?'⇄ Bölgeye yakınlaş':'⇄ Tam vücut';
  return true;
 }
 if(el=q('[data-sn-pin],.sn-lok .mm-nokta[data-n]')){
  const lok=el.closest('.sn-lok');if(!lok)return true;
  const n=el.dataset.snPin??el.dataset.n;
  $$('.mm-nokta',lok).forEach(p=>p.classList.toggle('yan',p.dataset.n===String(n)));
  $$('[data-sn-pin]',lok).forEach(p=>p.classList.toggle('aktif',p.dataset.snPin===String(n)));
  return true;
 }
 if(el=q('[data-sn-yorum]')){
  const kap=el.closest('.sn-yorum-kap');if(!kap)return true;
  kap.dataset.yorumFiltre=el.dataset.snYorum;
  $$('[data-sn-yorum]',kap).forEach(x=>x.setAttribute('aria-pressed',String(x===el)));
  return true;
 }
 if(el=q('[data-sn-kopya]')){
  const metin=el.dataset.snKopya||'';
  navigator.clipboard?.writeText(metin).then(()=>bildir('Muayene notu panoya kopyalandı.')).catch(()=>bildir('Kopyalama desteklenmiyor.'));
  return true;
 }
 return false;
}

function vakaEtkilesimKur(k,b,S,n,tPop,ses){
 const is=k.closest('#is')||document.scrollingElement;
 const s=S[n-1],tahta=$('.mm-tahta',k),hud=$('[data-mm-hud]',k);
 const menu=$('[data-mm-menu]',k),menuBtn=$('[data-mm-menu-ac]',k);
 const vMenu=$('[data-sn-vmenu]',k),vMenuBtn=$('[data-sn-vmenu-ac]',k);
 const konumEl=$('[data-mm-konum]',k),renkEl=$('[data-mm-renk]',k),ilerleEl=$('.mm-ilerle',k);
 const zoomKap=$('[data-mm-zoom-kap]',k),zoomOut=$('[data-mm-zoom-y]',k);

 const sira=['hasta',...ADIM.map((_,i)=>String(i))];
 const kartlar=new Map();
 $$('[data-durak-kart]',tahta).forEach(d=>kartlar.set(d.dataset.durakKart,d));
 $$('.sn-lok .mm-nokta[data-n="0"]',tahta).forEach(p=>p.classList.add('yan'));

 let idx=1; // sira[1] = '0' (1. Şikâyet durağı doğrudan odakta açılır)
 let kip='odak',zoom=1,sina=false,hudKucuk=false,otoTimer=0;
 const acilan=new Set(['hasta','0']);

 const menuKapat=()=>{
  if(menu&&!menu.hidden){menu.hidden=true;menuBtn?.setAttribute('aria-expanded','false')}
  if(vMenu&&!vMenu.hidden){vMenu.hidden=true;vMenuBtn?.setAttribute('aria-expanded','false')}
 };

 const zenAyarla=ac=>{
  const yeni=ac??!document.body.classList.contains('mm-zen');
  document.body.classList.toggle('mm-zen',yeni);
  const zb=$('[data-mm-zen]',k);
  if(zb){zb.setAttribute('aria-pressed',String(yeni));zb.textContent=yeni?'✕ Odaktan çık':'⛶ Tam odak'}
 };

 function odakKaydir(el){
  if(!el)return;
  const r=el.getBoundingClientRect(),vr=is===document.scrollingElement?{top:0,bottom:innerHeight}:is.getBoundingClientRect();
  const ustPay=(hud?.offsetHeight||48)+16,altPay=58;
  if(r.top<vr.top+ustPay||r.bottom>vr.bottom-altPay){
   el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  }
 }

 function guncelle({kaydir=true}={}){
  const aktif=sira[idx];
  acilan.add(aktif);
  tahta.dataset.kip=kip;
  tahta.style.setProperty('--mm-zoom',kip==='harita'?String(zoom):'1');
  zoomKap.hidden=kip!=='harita';
  if(zoomOut)zoomOut.textContent=Math.round(zoom*100)+'%';

  kartlar.forEach((el,anahtar)=>{
   const acik=kip==='harita'||anahtar==='hasta'||acilan.has(anahtar);
   el.classList.toggle('acik',acik);
   el.classList.toggle('odak',anahtar===aktif);
  });

  const tumAcik=acilan.size>=sira.length||kip==='harita';
  $('.sn-tipp',tahta)?.classList.toggle('sn-son-gizli',!tumAcik&&kip==='odak');
  $('.mm-son',tahta)?.classList.toggle('sn-son-gizli',!tumAcik&&kip==='odak');

  const durakMi=aktif!=='hasta',dIdx=durakMi?+aktif:0,[ak,ad,renk]=ADIM[dIdx];
  konumEl.textContent=durakMi?`${dIdx+1}/${ADIM.length} · ${ad}`:`Hasta · Vaka ${n}/${S.length}`;
  renkEl?.style.setProperty('--r',durakMi?renk:'#e9f0eb');
  ilerleEl?.style.setProperty('--p',kip==='harita'?1:durakMi?(dIdx+1)/ADIM.length:.08);

  $$('[data-mm-git="onceki"]',k).forEach(x=>x.disabled=idx<=0);
  $$('[data-mm-git="sonraki"]',k).forEach(x=>x.disabled=idx>=sira.length-1);
  $$('[data-mm-durak]',k).forEach(x=>{
   const d=x.dataset.mmDurak;
   x.classList.toggle('acildi',acilan.has(d)||kip==='harita');
   if(d===aktif)x.setAttribute('aria-current','step');else x.removeAttribute('aria-current');
  });
  $$('[data-mm-kip]',k).forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.mmKip===kip)));

  dispatchEvent(new CustomEvent('mm-odak',{detail:{
   kaynak:'senaryo',bolge:b,altYol:`Vaka ${n}/${S.length}`,vakaId:s.id,
   dalAd:durakMi?`${dIdx+1}. ${ad}`:`“${s.baslik}”`,
   ipucu:durakMi?(dIdx===ADIM.length-1&&s.ipucu?s.ipucu:DURAK_REHBER[ak]):s.hasta.oyku,
   testler:vakaTestleri(s)
  }}));

  if(kaydir)requestAnimationFrame(()=>odakKaydir(kartlar.get(aktif)));
 }

 function git(yeniIdx,sec={}){
  menuKapat();
  idx=Math.max(0,Math.min(sira.length-1,yeniIdx));
  guncelle(sec);
 }

 function otoDurdur(){
  if(otoTimer){clearInterval(otoTimer);otoTimer=0}
  const b2=$('[data-mm-oto]',k);if(b2){b2.setAttribute('aria-pressed','false');b2.textContent='▶ Gez'}
 }
 function otoDegistir(){
  if(otoTimer){otoDurdur();return}
  if(kip==='harita')kip='odak';
  if(idx>=sira.length-1)idx=1;
  const b2=$('[data-mm-oto]',k);if(b2){b2.setAttribute('aria-pressed','true');b2.textContent='⏸ Dur'}
  guncelle();
  otoTimer=setInterval(()=>{if(idx<sira.length-1)git(idx+1);else otoDurdur()},4200);
 }
 function sinaDegistir(durum){
  sina=durum??!sina;
  tahta.classList.toggle('mm-sina',sina);
  $$('.mm-ifsa',tahta).forEach(x=>x.classList.remove('mm-ifsa'));
  const b2=$('[data-mm-sina]',k);if(b2){b2.setAttribute('aria-pressed',String(sina));b2.textContent=sina?'👁 Göster':'🧠 Sına'}
 }

 const tik=e=>{
  const q=s2=>e.target.closest(s2);
  let el;
  if(!q('.mm-secici-kap'))menuKapat();
  if(tPop.tikIsle(e))return;

  if(sina&&(el=q('.sn-olasi,.sn-yapi,.sn-ayirici b,.sn-yorum,.sn-birlikte,.mm-tipp,.mm-kagit,.sn-kare,.sn-gizle-aday'))){
   if(!el.classList.contains('mm-ifsa')){e.preventDefault();e.stopPropagation();el.classList.add('mm-ifsa');return}
  }
  if(el=q('[data-sn-vid]')){
   e.preventDefault();e.stopPropagation();
   otoDurdur();tPop.ac(el.dataset.snVid,el,{videoOynat:true});return;
  }
  if(el=q('[data-mm-test]')){
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.button===1)return;
   e.preventDefault();e.stopPropagation();
   if(sina&&!tPop.pop.contains(el)&&!el.classList.contains('mm-ifsa')){el.classList.add('mm-ifsa');return}
   const adimNo=el.dataset.mmAdim!=null?+el.dataset.mmAdim:undefined;
   otoDurdur();tPop.ac(el.dataset.mmTest,el,{adimNo});return;
  }
  if(q('[data-kavram],[data-yapi]'))return;

  if(q('[data-mm-menu-ac]')){const ac=menu.hidden;menuKapat();menu.hidden=!ac;menuBtn.setAttribute('aria-expanded',String(ac));return}
  if(q('[data-sn-vmenu-ac]')){const ac=vMenu.hidden;menuKapat();vMenu.hidden=!ac;vMenuBtn.setAttribute('aria-expanded',String(ac));return}
  if(el=q('[data-mm-kucult]')){hudKucuk=!hudKucuk;hud.classList.toggle('kucuk',hudKucuk);el.setAttribute('aria-expanded',String(!hudKucuk));el.textContent=hudKucuk?'▾':'▴';return}
  if(q('[data-mm-zen]')){zenAyarla();return}
  if(q('[data-mm-sina]')){sinaDegistir();return}
  if(q('[data-mm-oto]')){otoDegistir();return}
  if(q('[data-mm-ifsa]')){otoDurdur();sira.forEach(a=>acilan.add(a));kip='harita';guncelle({kaydir:false});return}
  if(q('[data-sn-ses]')){e.preventDefault();e.stopPropagation();ses.degistir(b,s);return}

  if(el=q('[data-mm-git]')){otoDurdur();git(idx+(el.dataset.mmGit==='sonraki'?1:-1));return}
  if(el=q('[data-mm-durak]')){otoDurdur();const i=sira.indexOf(el.dataset.mmDurak);if(i>=0){if(kip==='harita')kip='odak';git(i)}return}
  if(el=q('[data-mm-kip]')){otoDurdur();kip=el.dataset.mmKip;if(kip==='harita')sira.forEach(a=>acilan.add(a));guncelle({kaydir:kip!=='harita'});return}
  if(el=q('[data-mm-zoom]')){zoom=Math.round(Math.max(.75,Math.min(1.3,zoom+(+el.dataset.mmZoom)*.15))*100)/100;guncelle({kaydir:false});return}

  if(el=q('[data-mm-tamam]')){
   e.stopPropagation();
   const yeni=el.getAttribute('aria-pressed')!=='true';
   el.setAttribute('aria-pressed',String(yeni));
   const durak=el.closest('[data-durak-kart]');
   durak?.classList.toggle('ogrenildi',yeni);
   if(durak)$$(`[data-mm-durak="${durak.dataset.durakKart}"]`,k).forEach(x=>x.classList.toggle('ogrenildi',yeni));
   return;
  }

  if(ortakDurakTik(e,q))return;

  if((el=q('[data-durak-kart]'))&&!q('a,button,summary')){
   const hedef=sira.indexOf(el.dataset.durakKart);
   if(hedef>=0&&hedef!==idx){otoDurdur();git(hedef,{kaydir:true})}
  }
 };

 const tus=e=>{
  if(e.target.closest('input,textarea,select,[contenteditable]'))return;
  if(kavramAcikMi())return;
  if(e.key==='Escape'){
   if(tPop.acikMi()){e.preventDefault();e.stopPropagation();tPop.kapat();return}
   if((menu&&!menu.hidden)||(vMenu&&!vMenu.hidden)){e.preventDefault();menuKapat();return}
   if(ses.aktifMi()){e.preventDefault();ses.sus();return}
   if(document.body.classList.contains('mm-zen')){e.preventDefault();zenAyarla(false);return}
   return;
  }
  if(tPop.acikMi())return;
  if(e.altKey&&e.key==='ArrowRight'&&n<S.length){e.preventDefault();location.hash=`#/senaryo/${b}/${n+1}`}
  else if(e.altKey&&e.key==='ArrowLeft'&&n>1){e.preventDefault();location.hash=`#/senaryo/${b}/${n-1}`}
  else if(e.key==='ArrowRight'){e.preventDefault();otoDurdur();git(idx+1)}
  else if(e.key==='ArrowLeft'){e.preventDefault();otoDurdur();git(idx-1)}
  else if(e.key==='z'||e.key==='Z'){e.preventDefault();zenAyarla()}
  else if(e.key==='s'||e.key==='S'){e.preventDefault();sinaDegistir()}
  else if(e.key==='1'){kip='odak';guncelle()}
  else if(e.key==='2'){kip='yakin';guncelle()}
  else if(e.key==='3'){sira.forEach(a=>acilan.add(a));kip='harita';guncelle({kaydir:false})}
 };

 k.addEventListener('click',tik);
 document.addEventListener('keydown',tus);
 guncelle({kaydir:false});

 return()=>{
  otoDurdur();
  ses.sus();
  document.body.classList.remove('mm-zen');
  tPop.temizle();
  k.removeEventListener('click',tik);
  document.removeEventListener('keydown',tus);
 };
}

export async function senaryo(k,b='kalca',n){
 aktifB=b;
 cssYukle('css/mindmap.css','css/senaryo.css');
 const yok=m=>{k.innerHTML=`<h1>${m}</h1><a class="dg" href="#/bolge/${esc(b)}">Bölgeye dön</a>`};
 if(!SENARYO_BOLGE.includes(b))return yok('Bu bölgenin şikâyet senaryoları henüz yok');
 const {SENARYO:S}=await import(`../data/senaryo-${b}.js`);
 if(n!==undefined&&!(+n>=1&&+n<=S.length))return yok('Bu vaka bulunamadı');

 k.innerHTML=n===undefined?listeStudyoHtml(b,S):vakaStudyoHtml(b,S,+n);
 const tPop=testPopupKur(k),ses=hastaSesMotoru(k);
 return n===undefined?listeEtkilesimKur(k,b,S,tPop,ses):vakaEtkilesimKur(k,b,S,+n,tPop,ses);
}
