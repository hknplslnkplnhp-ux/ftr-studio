// Modern Kreatif Renk Kombinleri Stüdyosu:
// 5 küratörlü klinik renk kombini (Kuzey Kliniği, Botanik Cerrahi 2.0, Negatoskop Gece, Bauhaus Atlas, Kuvars & İris).
// Seçim localStorage (depo.js -> D().ayar.tema) üzerinde kalıcıdır; üst çubuktan, Alt+T ile veya Ayarlar'dan anında değişir.
import {$,$$,esc,bildir} from './ortak.js';
import {D,kaydet} from './depo.js';

export const TEMALAR=[
 {
  id:'auslander',
  kisa:'Auslander',
  ad:'Auslander · Mimari & Sinema',
  etiket:'Varsayılan imza',
  ozet:'Architecture taş tuvali (#ebebea) + karbon (#141414) ve Blaze Orange (#ff5a1f) ile videoların Bone (#f4f0e6), Kinetik Lime (#cdf03a) ve Dr. Klug Pink (#c4377c) sentezi.',
  renk:{kabuk:'#141414',tuval:'#ebebea',kart:'#ffffff',vurgu:'#ff5a1f',isik:'#cdf03a',yazi:'#141414'}
 },
 {
  id:'kuzey',
  kisa:'Kuzey',
  ad:'Kuzey Kliniği',
  etiket:'Fiyort & Alabaster',
  ozet:'Derin fiyort petrolü kabuk, sıcak kireçtaşı pafta, kobalt-iris ve biyo-turkuaz odak.',
  renk:{kabuk:'#0b1f2a',tuval:'#f2f3ee',kart:'#ffffff',vurgu:'#4338ca',isik:'#2dd4bf',yazi:'#0f1f26'}
 },
 {
  id:'botanik',
  kisa:'Botanik',
  ad:'Botanik Cerrahi 2.0',
  etiket:'Sıcak keten',
  ozet:'Obsidyen zümrüt örtü, sıcak keten kâğıt ve yanık bakır terracotta aksiyon kontrastı.',
  renk:{kabuk:'#09211c',tuval:'#f3efe5',kart:'#ffffff',vurgu:'#c2410c',isik:'#4de3c1',yazi:'#10211c'}
 },
 {
  id:'gece',
  kisa:'Gece',
  ad:'Negatoskop Gece',
  etiket:'Koyu stüdyo',
  ozet:'Karbon indigo zemin, radyoloji vitrini ve elektrik siyan + ultraviyole gece nöbeti paleti.',
  renk:{kabuk:'#090e1a',tuval:'#0d1322',kart:'#182338',vurgu:'#38bdf8',isik:'#a78bfa',yazi:'#e6edf8'}
 },
 {
  id:'bauhaus',
  kisa:'Bauhaus',
  ad:'Bauhaus Anatomi Atlası',
  etiket:'Editoryal',
  ozet:'Arşiv mürekkep laciverti, sıcak müze parşömeni, vermilyon kırmızısı ve altın okra.',
  renk:{kabuk:'#10192e',tuval:'#f3ede0',kart:'#fffdf9',vurgu:'#d93829',isik:'#f59e0b',yazi:'#131b2e'}
 },
 {
  id:'kuvars',
  kisa:'Kuvars',
  ad:'Kuvars & İris',
  etiket:'Modern med-tech',
  ozet:'Grafit mürdüm kabuk, serin kuvars buharı yüzeyler, elektrik iris ve mint dengesi.',
  renk:{kabuk:'#161324',tuval:'#f2f0f7',kart:'#ffffff',vurgu:'#6d28d9',isik:'#2ee5b5',yazi:'#171326'}
 }
];

export const TEMA_IDS=TEMALAR.map(t=>t.id);
export const temaBul=id=>TEMALAR.find(t=>t.id===id)||TEMALAR[0];

function ikonGuncelle(t){
 const meta=$('meta[name="theme-color"]');
 if(meta)meta.setAttribute('content',t.renk.kabuk);
 const ik=$('link[rel="icon"]');
 if(ik){
  const k=encodeURIComponent(t.renk.kabuk),s=encodeURIComponent(t.renk.isik);
  ik.setAttribute('href',`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='${k}'/%3E%3Cpath d='M8 25V8h16M8 16.5h11.5' fill='none' stroke='${s}' stroke-width='3.8' stroke-linecap='round'/%3E%3C/svg%3E`);
 }
}

export function temaUygula(id,{sakla=false,duyur=false}={}){
 const t=temaBul(id);
 document.documentElement.dataset.tema=t.id;
 if(sakla||D().ayar.tema!==t.id){
  D().ayar.tema=t.id;
  if(sakla)kaydet(true);
 }
 ikonGuncelle(t);

 const tetik=$('#tema-sec');
 if(tetik){
  tetik.innerHTML=`<span class="tema-damlalar" aria-hidden="true"><i style="background:${t.renk.kabuk}"></i><i style="background:${t.renk.vurgu}"></i><i style="background:${t.renk.isik}"></i></span><span class="tema-ad-kisa">${esc(t.kisa)}</span>`;
  tetik.title=`Renk kombini: ${t.ad} (değiştirmek için tıkla · Alt+T)`;
  tetik.setAttribute('aria-label',`Renk kombini: ${t.ad}`);
 }
 $$('[data-tema-sec]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.temaSec===t.id)));
 if(duyur)bildir(`Renk kombini: ${t.ad}`);
 return t;
}

function popHtml(aktifId){
 return`<div class="tema-pop-bas"><b>Renk Kombinleri</b><small>Alt+T ile hızlı geçiş</small></div>
 <div class="tema-liste" role="radiogroup" aria-label="Renk kombini seç">${TEMALAR.map(t=>{
  const r=t.renk,sec=t.id===aktifId;
  return`<button type="button" role="radio" class="tema-secenek" data-tema-sec="${t.id}" aria-checked="${sec}">
   <span class="tema-ornek" aria-hidden="true">
    <span class="tema-ornek-sol" style="background:${r.kabuk}"><i style="background:${r.isik}"></i><i style="background:${r.vurgu}"></i></span>
    <span class="tema-ornek-sag" style="background:${r.tuval}"><span style="background:${r.kart};border:1px solid rgba(0,0,0,.08)"></span><b style="background:${r.vurgu}"></b></span>
   </span>
   <span class="tema-bilgi"><b>${esc(t.ad)}</b><small>${esc(t.ozet)}</small></span>
   <span class="tema-tik" aria-hidden="true">✓</span>
  </button>`;
 }).join('')}</div>
 <div class="tema-pop-alt"><span>3B anatomi doku renkleri korunur</span><a href="#/ayarlar" data-tema-ayar-git>Stüdyo görünümü →</a></div>`;
}

export function temaKur(){
 temaUygula(D().ayar.tema);
 const kap=$('#tema-kap'),tetik=$('#tema-sec'),pop=$('#tema-pop');
 if(!kap||!tetik||!pop)return;

 const kapat=()=>{if(!pop.hidden){pop.hidden=true;tetik.setAttribute('aria-expanded','false')}};
 const ac=()=>{
  pop.innerHTML=popHtml(temaBul(D().ayar.tema).id);
  pop.hidden=false;
  tetik.setAttribute('aria-expanded','true');
  $(`[data-tema-sec="${temaBul(D().ayar.tema).id}"]`,pop)?.focus({preventScroll:true});
 };

 tetik.addEventListener('click',e=>{e.stopPropagation();pop.hidden?ac():kapat()});
 pop.addEventListener('click',e=>{
  const b=e.target.closest('[data-tema-sec]');
  if(b){temaUygula(b.dataset.temaSec,{sakla:true,duyur:true});kapat();tetik.focus({preventScroll:true});return}
  if(e.target.closest('[data-tema-ayar-git]'))kapat();
 });
 document.addEventListener('click',e=>{if(!pop.hidden&&!kap.contains(e.target))kapat()});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!pop.hidden){e.preventDefault();e.stopPropagation();kapat();tetik.focus({preventScroll:true});return}
  if(e.altKey&&(e.key==='t'||e.key==='T')&&!e.target.closest('input,textarea,select,[contenteditable]')){
   e.preventDefault();
   const idx=TEMALAR.findIndex(x=>x.id===temaBul(D().ayar.tema).id);
   const sonraki=TEMALAR[(idx+1)%TEMALAR.length];
   temaUygula(sonraki.id,{sakla:true,duyur:true});
  }
 });
}

export function temaAyarHtml(){
 const aktif=temaBul(D().ayar.tema).id;
 return`<div class="tm-izgara" role="radiogroup" aria-label="Uygulama renk kombini">${TEMALAR.map(t=>{
  const r=t.renk,sec=t.id===aktif;
  return`<button type="button" role="radio" class="tm-kart" data-tema-sec="${t.id}" aria-checked="${sec}">
   <div class="tm-pafta" aria-hidden="true">
    <div class="tm-p-kabuk" style="background:${r.kabuk}">
     <span style="background:${r.isik}"></span>
     <div class="tm-p-noktalar"><i style="background:${r.isik}"></i><i style="background:${r.vurgu}"></i></div>
    </div>
    <div class="tm-p-tuval" style="background:${r.tuval}">
     <div class="tm-p-kart" style="background:${r.kart}"><i style="background:${r.yazi};opacity:.7"></i><b style="background:${r.vurgu}"></b></div>
     <div class="tm-p-alt"><i style="background:${r.yazi}"></i><i style="background:${r.isik}"></i></div>
    </div>
   </div>
   <div class="tm-bas"><b>${esc(t.ad)}</b><span class="tm-etiket">${sec?'Aktif kombin':esc(t.etiket)}</span></div>
   <p class="tm-acik">${esc(t.ozet)}</p>
  </button>`;
 }).join('')}</div>`;
}
