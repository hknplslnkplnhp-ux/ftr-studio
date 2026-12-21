// Bölge mindmap'i: #/mindmap/<bölge>. Pano açılınca dallar sırayla çizilir, metin daktilo gibi yazılır.
// Düzen kayması olmasın diye her metin düğümü iki parçaya bölünür: yazılan (tw-a) + henüz yazılmamış, saydam (tw-b).
import {MINDMAP} from '../data/mindmap.js';import {T,BOLGEAD} from '../data/testler.js';import {KAVRAM,kavramBul} from '../data/kavramlar.js';import {$,$$,esc} from './ortak.js';import {cssYukle} from './daktilo.js';import {bedenYakin} from './beden.js';import {studyoKontrolHtml,etkilesimKur} from './mindmap-etkilesim.js';import {zenginMetin,taniZengin} from './kavram-popup.js';

let aktifB='kalca';
const zm=s=>zenginMetin(s,{bolge:aktifB,mindmap:true});
const cip=x=>{if(T[x])return`<a class="mm-cip" href="#/test/${x}" data-mm-test="${x}" title="${esc(T[x].ad)} — hızlı önizleme aç">${esc(T[x].ad)}</a>`;const kid=kavramBul(x,aktifB);return kid?`<button type="button" class="mm-cip duz kv-cip" data-kavram="${kid}" title="${esc(KAVRAM[kid].ad)} — görselli bilgi kartı">${esc(x)}</button>`:`<span class="mm-cip duz">${esc(x)}</span>`};
const ad=x=>{if(T[x])return cip(x);const kid=kavramBul(x,aktifB);return kid?`<button type="button" class="kv-ici" data-kavram="${kid}">${esc(x)}</button>`:zm(x)};
const tipp=(l=[],ek='')=>l.map((h,i)=>`<p class="mm-tipp" data-tw="not">${i===0?ek:''}${zm(h)}</p>`).join('');

// ---- glifler (stroke: currentColor; patoloji: var(--r)) ----
const BAZ='<path class="g-k" d="M10 24 A20 20 0 0 1 50 24"/><circle class="g-k" cx="30" cy="27" r="12.5"/><path class="g-k" d="M38 36 L53 48 M30 39.5 L44 50"/>';
const g=(ic,c='')=>`<svg${c?` class="${c}"`:''} viewBox="0 0 60 54" aria-hidden="true">${ic}</svg>`;
// matris glifleri: kalçaya özgü (cam, pincer, labrum, oa) + bütün bölgelerde kullanılabilen doku/kategori glifleri. Bilinmeyen ad → genel.
export const GLIF={
 cam:g(`${BAZ}<path class="g-p" d="M38.5 31 q7 -1 6.5 6"/>`),
 pincer:g(`${BAZ}<path class="g-p" d="M5 34 A25 25 0 0 1 55 34"/>`),
 labrum:g(`${BAZ}<path class="g-p dolu" d="M49 22 L57 17 L54 28Z"/><path class="g-p" d="M51 14 l3 3 l-3 2 l3 3"/>`),
 oa:g(`<path class="g-k" d="M38 36 L53 48 M30 39.5 L44 50"/><circle class="g-k" cx="30" cy="27" r="12.5"/><path class="g-p" d="M16 25 A14.5 14.5 0 0 1 44 25 M15 26 l-5 4 M45 26 l5 4"/>`),
 // bağ: iki kemik ucu arasında bant; sağdaki kopuk
 bag:g(`<path class="g-k" d="M8 4 H52 V14 Q30 20 8 14Z M8 50 H52 V40 Q30 34 8 40Z M15 17 V37 M19 17.5 V36.5"/><path class="g-p" d="M41 17.5 V25 l3 2 M45 36.5 V30 l-3 -2"/>`),
 // tendon: kas karnı → tendon → kemik; kalınlaşmış odak
 tendon:g(`<path class="g-k" d="M4 27 Q16 15 30 25 L50 25 M4 27 Q16 39 30 29 L50 29 M50 10 V44 M54 12 V42"/><ellipse class="g-p" cx="41" cy="27" rx="5.5" ry="4.2"/>`),
 // menisküs: kondil, tibia platosu, iki kama; yırtık
 menisku:g(`<path class="g-k" d="M8 20 Q30 0 52 20 M5 40 H55 M5 40 V50 M55 40 V50 M8 38 L19 38 L8 30Z M52 38 L41 38 L52 30Z"/><path class="g-p" d="M47.5 31 l-2.5 3.5 l3 1.5"/>`),
 // kıkırdak: kemik ucu, kıkırdak tabakası, defekt
 kikirdak:g(`<path class="g-k" d="M8 4 V28 Q30 40 52 28 V4 M8 34 Q30 46 52 34"/><path class="g-p" d="M23 39.5 q7 -6 14 0"/>`),
 // kemik / kırık: uzun kemik, kırık çizgisi
 kirik:g(`<path class="g-k" d="M6 19 Q3 27 6 35 M54 19 Q57 27 54 35 M6 19 H25 M6 35 H23 M33 19 H54 M31 35 H54"/><path class="g-p" d="M26 16 L23 24 L31 29 L28 38"/>`),
 // sinir: dalgalı sinir, sıkışma
 sinir:g(`<path class="g-k" d="M3 27 C10 18 16 36 23 27 M39 27 C44 20 50 34 57 27"/><path class="g-k" d="M23 27 H39" stroke-dasharray="2 2.5"/><path class="g-p" d="M27 15 V39 M35 15 V39"/>`),
 // eklem dejenerasyonu: daralmış aralık, osteofitler
 eklem:g(`<path class="g-k" d="M8 4 V21 Q30 29 52 21 V4 M8 50 V35 Q30 29 52 35 V50"/><path class="g-p" d="M8 21 l-4 4 M52 21 l4 4 M8 35 l-4 -3 M52 35 l4 -3 M24 28 h12"/>`),
 // instabilite: eklem yüzünden kayan baş, ok
 instabilite:g(`<path class="g-k" d="M8 40 A22 22 0 0 1 40 18"/><circle class="g-k" cx="36" cy="30" r="11" stroke-dasharray="3 3"/><circle class="g-k" cx="26" cy="34" r="11" opacity=".45"/><path class="g-p" d="M42 40 L53 49 M53 49 h-7 M53 49 v-7"/>`),
 // kas: iğ biçimli kas, gerilme / yırtık
 kas:g(`<path class="g-k" d="M3 27 Q30 4 57 27 Q30 50 3 27Z M12 27 H22 M38 27 H48 M14 22 Q30 17 46 22 M14 32 Q30 37 46 32"/><path class="g-p" d="M27 16 l4 6 l-4 5 l4 6 l-4 5"/>`),
 // damar: tüp, darlık
 damar:g(`<path class="g-k" d="M3 18 H22 Q30 26 38 18 H57 M3 36 H22 Q30 28 38 36 H57"/><path class="g-p" d="M44 27 h10 m-3 -3 l3 3 l-3 3 M6 27 h8"/>`),
 // inflamasyon: şiş eklem, ısı ışınları
 inflamasyon:g(`<circle class="g-k" cx="30" cy="27" r="10"/><circle class="g-k" cx="30" cy="27" r="4"/><path class="g-p" d="M30 5 v6 M30 43 v6 M8 27 h6 M46 27 h6 M14.5 11.5 l4 4 M45.5 11.5 l-4 4 M14.5 42.5 l4 -4 M45.5 42.5 l-4 -4"/>`),
 // sindesmoz: tibia-fibula arası açılma
 sindesmoz:g(`<path class="g-k" d="M8 4 H30 V40 Q19 46 8 40Z M40 4 H48 V42 Q44 46 40 42Z M6 52 Q28 42 50 52"/><path class="g-p" d="M31 34 H39 M31 34 l3 -2.5 M31 34 l3 2.5 M39 34 l-3 -2.5 M39 34 l-3 2.5"/>`),
 genel:g(`<circle class="g-k" cx="30" cy="27" r="15"/><path class="g-p" d="M25 22 q5 -6 10 0 q0 5 -5 6 v3 M30 37 v.6"/>`),
 trend:`<svg class="mm-trend" viewBox="0 0 130 74" aria-hidden="true"><path class="g-k" d="M30 18 L96 30"/><circle class="g-k" cx="40" cy="20" r="4"/><circle class="g-k" cx="86" cy="28" r="4"/>
  <path class="g-p kalin" d="M40 24 L40 66 L34 70"/><path class="g-k" d="M86 32 L90 50 L82 58"/><path class="g-y2" d="M108 22 l0 14 m-4 -4 l4 4 l4 -4"/>
  <text class="g-y" x="40" y="74">basan · etkilenen</text><text class="g-y" x="112" y="48">düşer</text></svg>`};
GLIF.kemik=GLIF.kirik;GLIF.dejenerasyon=GLIF.eklem;
export const MATRIS_GLIF=Object.keys(GLIF).filter(k=>k!=='trend');

// merkez glifleri: bölgeye göre (çizgi: g-ac 7, g-boy 13, g-ince 4; dolu: g-bas; vurgu: g-vur)
export const MERKEZ={
 kalca:'<path class="g-ac" d="M24 54 A36 36 0 0 1 96 54"/><circle class="g-bas" cx="60" cy="58" r="22"/><path class="g-boy" d="M74 74 Q82 84 96 88 L100 112"/>',
 omuz:'<path class="g-ac" d="M14 52 Q22 38 40 38 M40 38 Q62 28 86 42"/><path class="g-ac" d="M40 50 Q33 63 40 78"/><circle class="g-bas" cx="58" cy="63" r="17"/><path class="g-boy" d="M66 78 L78 108"/>',
 servikal:'<g class="g-bas"><rect x="44" y="20.5" width="24" height="11" rx="4" transform="rotate(-12 56 26)"/><rect x="49" y="36.5" width="24" height="11" rx="4" transform="rotate(-5 61 42)"/><rect x="51" y="52.5" width="24" height="11" rx="4" transform="rotate(0 63 58)"/><rect x="49" y="68.5" width="24" height="11" rx="4" transform="rotate(5 61 74)"/><rect x="44" y="84.5" width="24" height="11" rx="4" transform="rotate(12 56 90)"/></g><path class="g-ince" d="M42 24 L28 30 M46 40 L32 44 M50 57 L34 59 M47 74 L32 76 M42 91 L28 97"/><path class="g-vur" d="M48 33 L36 37"/>',
 bas:'<path class="g-ac" d="M38 82 Q22 66 26 46 Q32 22 58 20 Q86 20 92 46 Q94 60 86 66 L88 74 L80 76"/><path class="g-ac" d="M50 78 L56 92 Q70 100 84 88 L82 78"/><circle class="g-bas" cx="50" cy="73" r="7"/><circle class="g-vur" cx="50" cy="73" r="12"/>',
 dirsek:'<path class="g-boy" d="M42 12 L52 54"/><circle class="g-bas" cx="56" cy="64" r="12"/><path class="g-boy" d="M64 72 L102 94"/><path class="g-ac" d="M45 62 Q42 72 50 76"/>',
 el:'<rect class="g-bas" x="44" y="50" width="32" height="34" rx="9"/><path class="g-ac" d="M48 52 L44 24 M56 50 L55 17 M64 50 L66 19 M72 53 L78 30 M46 72 Q34 68 27 54"/><path class="g-boy" d="M60 88 L60 110"/>',
 torakal:'<path class="g-boy" d="M60 14 L60 106"/><path class="g-ac" d="M58 30 Q34 28 28 46 M62 30 Q86 28 92 46 M58 46 Q32 44 26 64 M62 46 Q88 44 94 64 M58 62 Q34 60 28 80 M62 62 Q86 60 92 80 M58 78 Q40 77 36 90 M62 78 Q80 77 84 90"/>',
 lomber:'<g class="g-bas"><rect x="44" y="15.5" width="28" height="13" rx="4" transform="rotate(8 58 22)"/><rect x="50" y="31.5" width="28" height="13" rx="4" transform="rotate(3 64 38)"/><rect x="52" y="47.5" width="28" height="13" rx="4" transform="rotate(0 66 54)"/><rect x="50" y="63.5" width="28" height="13" rx="4" transform="rotate(-4 64 70)"/><rect x="44" y="79.5" width="28" height="13" rx="4" transform="rotate(-10 58 86)"/><path d="M44 96 L70 94 L58 114Z"/></g><path class="g-ince" d="M42 22 L28 20 M47 38 L32 38 M49 54 L34 55 M47 70 L32 72 M42 85 L28 89"/><path class="g-vur" d="M52 63 l-12 2"/>',
 si:'<path class="g-bas" d="M47 38 L73 38 L60 86Z"/><path class="g-ac" d="M46 42 Q30 26 18 42 Q16 64 42 80 M74 42 Q90 26 102 42 Q104 64 78 80"/><path class="g-vur" d="M47 42 L52 68 M73 42 L68 68"/>',
 diz:'<path class="g-boy" d="M60 10 L60 42"/><path class="g-bas" d="M41 47 Q41 63 50.5 63 Q59 63 60 57 Q61 63 69.5 63 Q79 63 79 47 Q70 40 60 40 Q50 40 41 47Z"/><path class="g-bas" d="M39 70 L81 70 Q81 78 72 81 L48 81 Q39 78 39 70Z"/><path class="g-boy" d="M57 82 L57 112"/><path class="g-ince" d="M77 82 L75 108"/><circle class="g-vur" cx="60" cy="52" r="10"/>',
 ayak:'<path class="g-boy" d="M48 10 L51 60"/><circle class="g-bas" cx="52" cy="70" r="9"/><path class="g-ac" d="M42 76 Q32 90 44 95 L94 98 Q104 95 96 88 L64 74"/><path class="g-ince" d="M40 64 Q38 76 44 84"/>'};
const merkez=b=>`<svg class="mm-mglif" viewBox="0 0 120 120" aria-hidden="true"><circle class="mm-tur" cx="60" cy="60" r="56"/><circle class="mm-tur2" cx="60" cy="60" r="48"/>${MERKEZ[b]||MERKEZ.kalca}</svg>`;
export const MERKEZ_BOLGE=Object.keys(MERKEZ);

// ızgara: n dal (4–10) sol, sağ ve merkezin altındaki sütuna dağıtılır; en az satır, eşitlikte ortada daha çok dal
export function izgara(n){let en=null;for(let c=0;c<=n;c++){const s=n-c,r=s/2;if(s%2||r<2||c>r-1)continue;if(!en||r<en.r||(r===en.r&&c>en.c))en={r,c}}
 if(!en)return'';const{r,c}=en,L=i=>`b${i+1}`,sat=[];
 for(let y=0;y<r;y++)sat.push(`"${L(y)} ${y===0||!c?'hub':L(2*r+Math.min(c-1,Math.floor((y-1)*c/(r-1))))} ${L(r+y)}"`);
 return sat.join(' ')+' "alg alg alg" "not tek tek" "son son son"'}
const slug=x=>String(x||'').toLocaleLowerCase('tr').replace(/[ğüşıöç]/g,c=>({ğ:'g',ü:'u',ş:'s',ı:'i',ö:'o',ç:'c'}[c])).replace(/[^a-z0-9]+/g,'-');

// ---- dal çizimleri ----
const hucreBas=h=>{const kid=kavramBul(h.ad,aktifB);return kid?`<button type="button" class="kv-hucre-b" data-kavram="${kid}" title="${esc(KAVRAM[kid].ad)} — görselli bilgi kartını aç">${esc(h.ad)}</button>`:`<b>${esc(h.ad)}</b>`};
const sonucBas=s=>{const kid=kavramBul(s,aktifB);return kid?`<button type="button" class="mm-sonuc kv-sonuc" data-kavram="${kid}" title="${esc(KAVRAM[kid].ad)} — görselli bilgi kartını aç">${esc(s)}</button>`:`<strong class="mm-sonuc">${esc(s)}</strong>`};
const CIZ={
 harita:d=>({ust:`<div class="mm-glif-genis">${bedenYakin(d.satir.map(s=>s.nokta))}</div>`,govde:d.satir.map((s,i)=>`<div class="mm-satir mm-h" data-tw="metin" data-yak="[data-n='${i}']"><span class="mm-pin">${i+1}</span><div><b class="mm-yer">${esc(s.yer)}</b> <span class="mm-ok">→</span> <span class="mm-tani">${taniZengin(s.tani,aktifB)}</span><div class="mm-cipler">${s.test.map(cip).join('')}</div></div></div>`).join('')}),
 formul:d=>({govde:d.satir.map(s=>`<div class="mm-satir mm-f" data-tw="metin">${cip(s.test)}<span class="mm-formul">${s.formul.map(f=>`<i>${esc(f)}</i>`).join('<em>+</em>')}</span><span class="mm-amac">${zm(s.amac)}</span></div>`).join('')}),
 matris:d=>({govde:`<div class="mm-matris">${d.hucre.map(h=>{const kid=kavramBul(h.ad,aktifB);return`<div class="mm-hucre ${kid?'kv-hucre':''}" ${kid?`data-kavram="${kid}" tabindex="0" role="button" title="${esc(KAVRAM[kid].ad)} — görselli bilgi kartını aç"`:''} data-tw="metin">${GLIF[h.glif]||GLIF.genel}${hucreBas(h)}<small class="mm-etiket e-${slug(h.etiket)}">${esc(h.etiket)}</small><p>${zm(h.metin)}</p></div>`}).join('')}</div>`}),
 akis:d=>({govde:`<ol class="mm-akis">${d.adim.map(a=>`<li data-tw="metin"><b>${ad(a.ne)}</b><span>${zm(a.bul)}</span></li>`).join('')}</ol>`,
  son:tipp(d.tipp,GLIF[d.glif]||'')+(d.denklem?`<div class="mm-denklem" data-tw="not">${d.denklem.arti.map(x=>`<span class="mm-terim">${zm(x)}</span>`).join('<em>+</em>')}<em>=</em>${sonucBas(d.denklem.sonuc)}</div>`:'')}),
 liste:d=>({govde:d.satir.map(s=>`<div class="mm-satir mm-l" data-tw="metin">${cip(s.test)}<span class="mm-ok">→</span><span>${zm(s.hedef)}</span></div>`).join('')}),
 kiyas:d=>{const k=(x,y)=>`<div class="mm-vs-k ${y}" data-tw="metin">${cip(x.test)}<dl><dt>Ağrı</dt><dd>${zm(x.yer)}</dd><dt>Şüphe</dt><dd>${taniZengin(x.suphe,aktifB)}</dd></dl></div>`;
  return{govde:`<p class="mm-ust" data-tw="metin">${zm(d.ust)}</p><div class="mm-vs">${k(d.sol,'sol')}<span class="mm-vs-o" aria-hidden="true">VS</span>${k(d.sag,'sag')}</div><p class="mm-motto" data-tw="baslik">${zm(d.motto)}</p>`}},
 sayac:d=>({ust:`<div class="mm-sayac" aria-hidden="true">${d.satir.map((_,i)=>`<i class="${i<d.esik?'esik':''}" data-d="${i}"></i>`).join('')}<b>${d.esik}/${d.satir.length}</b></div>`,
  govde:`<ol class="mm-sayac-l">${d.satir.map((s,i)=>`<li data-tw="metin" data-yak="[data-d='${i}']">${cip(s.test)}<span>${zm(s.man)}</span></li>`).join('')}</ol>`})};

const dalHtml=(d,i)=>{const c=(CIZ[d.tur]||CIZ.liste)(d);return`<section class="mm-dal" data-dal="${i}" style="grid-area:b${i+1};--r:${d.renk}">
 <header class="mm-dal-bas" data-tw="baslik"><span class="mm-no">${i+1}</span><h2>${esc(d.ad)}</h2>${c.ust||''}</header>${c.govde}${c.son??tipp(d.tipp)}</section>`};

function html(M,b){aktifB=b;const al=M.algoritma,nt=M.not,tk=M.tekrar,{ust,alt}=studyoKontrolHtml(M,b,BOLGEAD[b]||b);
 return`<div class="mm-sahne">${ust}<div class="mm-tahta" aria-busy="false" style="--alan:${esc(izgara(M.dallar.length))}"><svg class="mm-hat" aria-hidden="true"></svg>
 <div class="mm-merkez" data-tw="baslik">${merkez(b)}<h2>${esc(M.baslik)}</h2><p>${esc(M.motto)}</p></div>
 ${M.dallar.map(dalHtml).join('')}
 <section class="mm-dal mm-alg" data-dal="alg" style="grid-area:alg;--r:#9fe3b8"><header class="mm-dal-bas" data-tw="baslik"><span class="mm-no">▸</span><h2>${esc(al.ad)}</h2><small>detay kartı için adıma tıkla</small></header>
  <ol>${al.adim.map((a,i)=>`<li data-tw="metin" data-alg-adim="${i}" role="button" tabindex="0" class="${al.yildiz.includes(i+1)?'mm-yildiz':''} ${al.uyari.includes(i+1)?'mm-uyari':''}"><span class="mm-alg-no">${i+1}</span><span class="mm-alg-metin">${esc(a)}</span><i class="mm-alg-bilgi" aria-hidden="true">ⓘ bilgi</i></li>`).join('')}</ol></section>
 <section class="mm-dal mm-not" data-dal="not" style="grid-area:not;--r:#e7ece6"><header class="mm-dal-bas" data-tw="baslik"><h2>${esc(nt.ad)}</h2></header><p class="mm-kagit" data-tw="not">${zm(nt.metin)}</p><p class="mm-dip" data-tw="metin">${esc(nt.dip)}</p></section>
 <section class="mm-dal mm-tek" data-dal="tek" style="grid-area:tek;--r:#f2c94c"><header class="mm-dal-bas" data-tw="baslik"><h2>${esc(tk.ad)}</h2><small>kartı çevir</small></header>
  <div class="mm-kartlar">${tk.kart.map(x=>`<div class="mm-kart" data-tw="metin" role="button" tabindex="0" aria-pressed="false"><span class="on">${esc(x.s)}</span><span class="arka" data-tw-atla><span>${zm(x.c)}</span></span></div>`).join('')}</div></section>
 <p class="mm-son" data-tw="baslik" style="grid-area:son">✓ ${esc(M.son)}</p></div>${alt}</div>`}

export async function mindmap(k,b='kalca'){cssYukle('css/mindmap.css');const M=MINDMAP[b];
 if(!M){k.innerHTML=`<h1>Bu bölgenin mindmap'i henüz yok</h1><a class="dg" href="#/bolge/${esc(b)}">Bölgeye dön</a>`;return}
 k.innerHTML=html(M,b);
 const tahta=$('.mm-tahta',k),svg=$('.mm-hat',k),merkez=$('.mm-merkez',k);
 let hatlar=new Map();
 // ---- bağlantı çizgileri: merkezden dala ----
 const rel=(e,R)=>{const r=e.getBoundingClientRect();return{x:r.left-R.left,y:r.top-R.top,w:r.width,h:r.height}};
 const yolHesap=dal=>{const R=tahta.getBoundingClientRect(),h=rel(merkez,R),c=rel($('.mm-dal-bas',dal)||dal,R),hx=h.x+h.w/2,hy=h.y+h.h/2;let s,e,d;
  if(c.x+c.w<h.x+6){s=[h.x+8,hy];e=[c.x+c.w,c.y+16];d=`M${s} C${s[0]-90},${s[1]} ${e[0]+90},${e[1]} ${e}`}
  else if(c.x>h.x+h.w-6){s=[h.x+h.w-8,hy];e=[c.x,c.y+16];d=`M${s} C${s[0]+90},${s[1]} ${e[0]-90},${e[1]} ${e}`}
  else{s=[hx,h.y+h.h-4];e=[c.x+c.w/2,c.y];d=`M${s} C${s[0]},${s[1]+50} ${e[0]},${e[1]-50} ${e}`}return{d,e}};
 const ciz=()=>{const W=tahta.clientWidth,H=tahta.scrollHeight;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('width',W);svg.setAttribute('height',H);
  for(const[dal,o]of hatlar){const{d,e}=yolHesap(dal);o.y.setAttribute('d',d);o.a.setAttribute('d',d);o.u.setAttribute('cx',e[0]);o.u.setAttribute('cy',e[1])}};
 const genis=()=>getComputedStyle(svg).display!=='none';
 async function hatAc(dal,anlik,hiz=1){if(!/^\d+$/.test(dal.dataset.dal)||hatlar.has(dal))return;const ns='http://www.w3.org/2000/svg',g=document.createElementNS(ns,'g'),
  y=document.createElementNS(ns,'path'),a=document.createElementNS(ns,'path'),u=document.createElementNS(ns,'circle');
  g.dataset.dal=dal.dataset.dal;g.style.setProperty('--r',dal.style.getPropertyValue('--r'));y.classList.add('y');a.classList.add('a');u.setAttribute('r',4.5);g.append(y,a,u);svg.append(g);hatlar.set(dal,{y,a,u});ciz();
  if(anlik||!genis())return g.classList.add('acik');const L=y.getTotalLength();y.style.strokeDasharray=L;
  await y.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:700/hiz,easing:'cubic-bezier(.6,0,.2,1)'}).finished.catch(()=>{});y.style.strokeDasharray='';g.classList.add('acik')}
 const ro=new ResizeObserver(()=>ciz());ro.observe(tahta);
 // ---- interaktif stüdyo: adım adım odak kamerası, test hızlı önizleme popup'ı, aktif hatırlama ----
 const kapat=etkilesimKur(k,tahta,{M,bolge:b,hatAc,ciz});
 return()=>{kapat();ro.disconnect()}}

export const MINDMAP_BOLGE=Object.keys(MINDMAP);
