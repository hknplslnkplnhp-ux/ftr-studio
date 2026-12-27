// Sinir dosyası penceresi: pleksus şemasında bir sinire dokununca açılır. Veri data/pleksus-dosya.js (bütün terminal ve yan dallar).
// Kas görselleri Commons'tan (data/anatomi-gorsel.js); kırmızı kas bir SVG süzgeciyle ayrılıp "uyarı gelince kasılıyor" diye canlandırılır.
// Duyu alanı: şematik sağ kol (önden ve arkadan); sinirin deri alanı yanıp söner.
import {DOSYA} from '../data/pleksus-dosya.js';import {YAPI} from '../data/yapilar.js';import {YAPI_GORSEL} from '../data/anatomi-harita.js';import {ANATOMI_GORSEL} from '../data/anatomi-gorsel.js';import {T} from '../data/testler.js';
import {$,$$,esc} from './ortak.js';import {kavramAcikMi} from './kavram-popup.js';
let pop=null,donus=null,kapaninca=null;
/** Görünümün görseli: anatomi-harita anahtarı ya da doğrudan görsel adı. Görsel yoksa null (kart görselsiz çizilir). */
export const gorsel=v=>{const ad=YAPI_GORSEL[v.img]?.img||(ANATOMI_GORSEL[v.img]?v.img:null);return ad?{ad,src:`assets/anatomi/${ad}.webp`,yazi:YAPI_GORSEL[v.img]?.yazi||`${v.et}: kas kırmızı gösterilmiş`,kunye:ANATOMI_GORSEL[ad]}:null};
const ayrinti=v=>({...(v.yapi&&YAPI[v.yapi]||{}),...(v.d||{})});
const kasDl=y=>[['Origo',y.origo],['İnsersiyo',y.insertio],['İşlev',y.fonk],['Güç testi',y.guc],['Palpasyon',y.palp]].filter(x=>x[1]).map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join('');
const sahneIc=(v,k)=>{const r=gorsel(v);return(r?`<img class="pd-kas-img" src="${r.src}" alt="${esc(r.yazi)}" loading="lazy"><img class="pd-kas-isik" src="${r.src}" alt="" aria-hidden="true">${r.kunye?.uretim?'<span class="pd-yz" title="Yapay zekâ ile üretilmiş, öğretim amaçlı görsel">üretilmiş görsel</span>':''}`:`<span class="pd-kas-bos" aria-hidden="true">${esc(k.tr.split(/[ ,(]/)[0])}</span>`)+`<span class="pd-uyari" aria-hidden="true"><i></i><i></i><i></i></span><span class="pd-hareket"><small>kasılınca</small><b>${esc(v.isl)}</b></span>`};
const kasKart=(k,i)=>{const v=k.gorunum[0];
 return`<article class="pd-kas" data-kas="${i}" style="--gec:${(i%3*.45).toFixed(2)}s"><div class="pd-kas-sahne${gorsel(v)?'':' bos'}">${sahneIc(v,k)}</div>
 <div class="pd-kas-y"><h4>${esc(k.ad)}</h4><p class="pd-soluk">${esc(k.tr)}</p><p>${esc(k.oz)}</p>
  ${k.gorunum.length>1?`<div class="pd-gor" role="group" aria-label="Görünüm">${k.gorunum.map((x,j)=>`<button type="button" data-gor="${j}" aria-pressed="${!j}">${esc(x.et)}</button>`).join('')}</div>`:''}
  <dl class="pd-kas-dl">${kasDl(ayrinti(v))}</dl><div class="pd-satir"><button type="button" class="dg ikincil" data-kasil>Uyarı gönder</button><button type="button" class="dg ikincil" data-yapi="${v.yapi&&YAPI[v.yapi]?v.yapi:''}" ${v.yapi&&YAPI[v.yapi]?'':'hidden'}>Kasın kartı</button></div></div></article>`};

// ---- duyu alanı: şematik sağ kol. u: kolun orta çizgisinden laterale uzaklık (+ lateral); önden görünümde lateral solda, arkadan sağda ----
const PARMAK=[[30,244,274,10],[15,278,314,9],[5,278,320,9],[-5,278,314,9],[-15,278,304,8.5]]; // [u, y1, y2, genişlik] başparmak, işaret, orta, yüzük, küçük
const ALAN={ // bölge → [görünüm ('o' ön, 'a' arka, 'oa' ikisi), biçimler]; biçim: ['e',u,y,rx,ry] elips | ['d',u1,u2,y1,y2] dikdörtgen | ['p',parmak,y1,y2,yarı] parmak dilimi
 omuz_lat:[['oa',[['e',21,66,9,19]]]],
 kol_arka:[['a',[['d',-9,9,56,138]]]],onkol_arka:[['a',[['d',-8,8,142,233]]]],
 el_sirt_rad:[['a',[['d',-1,23,236,278],['p',0,244,274],['p',1,278,296],['p',2,278,299],['p',3,278,296,'lat']]]],
 onkol_lat:[['oa',[['d',7,21,142,233]]]],
 avuc_rad:[['o',[['d',-1,23,242,278],['p',0,244,274],['p',1,278,314],['p',2,278,320],['p',3,278,314,'lat']]],['a',[['p',1,296,314],['p',2,299,320],['p',3,296,314,'lat']]]],
 el_uln:[['oa',[['d',-23,-1,236,278],['p',4,278,304],['p',3,278,314,'med']]]],
 kol_med:[['oa',[['d',-23,-12,60,138]]]],onkol_med:[['oa',[['d',-21,-8,142,233]]]]};
const kolBicim=(cx,yon)=>{const X=u=>cx+yon*u,f=n=>n.toFixed(1);
 const parmak=([u,y1,y2,w])=>`<rect x="${f(X(u)-w/2)}" y="${y1}" width="${w}" height="${y2-y1}" rx="${w/2}"/>`;
 return`<ellipse cx="${cx}" cy="42" rx="30" ry="24"/><rect x="${cx-23}" y="40" width="46" height="102" rx="14"/><path d="M${cx-21} 136L${cx+21} 136L${cx+16} 238L${cx-16} 238z"/><rect x="${cx-22}" y="232" width="44" height="48" rx="9"/>${PARMAK.map(parmak).join('')}`};
const kolAlan=(cx,yon,bicimler)=>{const X=u=>cx+yon*u;return bicimler.map(b=>{if(b[0]==='e')return`<ellipse cx="${X(b[1])}" cy="${b[2]}" rx="${b[3]}" ry="${b[4]}"/>`;
  if(b[0]==='d'){const x1=Math.min(X(b[1]),X(b[2]));return`<rect x="${x1}" y="${b[3]}" width="${Math.abs(b[2]-b[1])}" height="${b[4]-b[3]}"/>`}
  const[u,,,w]=PARMAK[b[1]],yari=b[4],u1=yari==='med'?u-w/2:yari==='lat'?u:u-w/2,u2=yari==='med'?u:yari==='lat'?u+w/2:u+w/2,x1=Math.min(X(u1),X(u2));return`<rect x="${x1.toFixed(1)}" y="${b[2]}" width="${(u2-u1).toFixed(1)}" height="${b[3]-b[2]}"/>`}).join('')};
/** alanlar: ALAN anahtarları. Sağ kol, anatomik duruş: solda önden (avuç), sağda arkadan (el sırtı). */
export function kolSvg(alanlar){const gor=[['o',70,-1,'Önden'],['a',200,1,'Arkadan']];
 return`<svg class="pd-kol-svg" viewBox="0 0 270 350" role="img" aria-label="Sağ kolda duyu alanı, şematik: solda önden, sağda arkadan"><defs>${gor.map(([k,cx,yon])=>`<clipPath id="pd-kol-${k}">${kolBicim(cx,yon)}</clipPath>`).join('')}</defs>
 ${gor.map(([k,cx,yon,ad])=>`<g class="pd-kol-g">${kolBicim(cx,yon)}</g><g class="pd-kol-alan" clip-path="url(#pd-kol-${k})">${alanlar.flatMap(a=>ALAN[a]||[]).filter(([g])=>g.includes(k)).map(([,b])=>kolAlan(cx,yon,b)).join('')}</g><text x="${cx}" y="343" text-anchor="middle">${ad}</text>`).join('')}</svg>`}

function html(g){const d=DOSYA[g],kun=d.kas.flatMap(k=>k.gorunum.map(v=>gorsel(v)?.kunye)).filter(Boolean),kredi=[...new Set(kun.filter(a=>!a.uretim).map(a=>`${a.yazar}, ${a.lisans}`))],yz=kun.some(a=>a.uretim);
 const bol=[['kas','Kaslar',d.kas.length?`<p class="pd-soluk">Sarı uyarı sinirden gelir, kas kırmızı yanıp kasılır. “Uyarı gönder” ile yeniden izle.</p><div class="pd-kaslar">${d.kas.map(kasKart).join('')}</div>${d.diger?`<p class="pd-diger"><b>Çalıştırdığı öbür kaslar:</b> ${esc(d.diger)}</p>`:''}`:'<p class="pd-uyar">Bu sinir kas çalıştırmaz; saf duyu siniridir.</p>','Çalıştırdığı kaslar'],
  ['duyu','Duyu',d.duyu.yok?`<p class="pd-uyar">${esc(d.duyu.not)}</p>`:`<div class="pd-iki"><div><p><b>${esc(d.duyu.ad)}</b></p><p>${esc(d.duyu.yer)}</p><p class="pd-uyar">${esc(d.duyu.not)}</p></div>${kolSvg(d.duyu.alan||[])}</div>`,'Duyu alanı'],
  ['seyir','Seyir',d.seyir?.length?`<ol class="pd-seyir">${d.seyir.map(([a,b])=>`<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol>`:'','Seyir: nerede yaralanır?'],
  ['onem','FTR için önemi',d.onem?.length?`<ul class="pd-onem">${d.onem.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'','FTR için neden önemli?'],
  ['test','Muayene ve testler',(d.bakis?.length||d.test?.length)?`<div class="pd-iki-kolon">${d.bakis?.length?`<div><h4>Yatak başında</h4><ul class="pd-bakis">${d.bakis.map(([a,b])=>`<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul></div>`:''}
   ${d.test?.filter(([id])=>T[id]).length?`<div><h4>Uygulamadaki testler</h4><ul class="pd-testler">${d.test.filter(([id])=>T[id]).map(([id,n])=>`<li><a href="#/test/${id}" data-ders-ac="${id}" data-pd-kapat><b>${esc(T[id].ad)}</b><span>${esc(n)}</span><em>Dersi yanda aç →</em></a></li>`).join('')}</ul></div>`:''}</div>`:'','Muayene ve testler'],
  ['ayir','Ayırıcı tanı',d.ayir?.length?`<dl class="pd-ayir">${d.ayir.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>`:'','Neyle karışır?']].filter(x=>x[2]);
 return`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="pd-kirmizi" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 .32  0 0 0 0 .12  3.2 -3.2 0 0 -.6"/><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></svg>
 <header class="pd-bas"><div><p class="pd-et">Sinir dosyası · ${esc(d.alt)}</p><h2 id="pd-baslik">${esc(d.ad)}</h2><p class="pd-tr">${esc(d.tr)} <span class="pd-kok">${d.kok.map(k=>`<i>${k}</i>`).join('')}</span></p><p class="pd-tek">${esc(d.tek)}</p></div>
  <button type="button" class="pd-x" data-pd-kapat aria-label="Kapat">×</button>
  <ol class="pd-yol" aria-label="Kökten sinire yol">${d.yol.map((x,i)=>`<li style="--i:${i}">${esc(x)}</li>`).join('')}</ol></header>
 <nav class="pd-ic" aria-label="Dosyanın bölümleri">${bol.map(([a,b])=>`<button type="button" data-pd-git="pd-${a}">${b}</button>`).join('')}</nav>
 <div class="pd-govde">${bol.map(([a,,ic,bas],i)=>`<section id="pd-${a}"><h3><b>${i+1}</b>${bas}</h3>${ic}</section>`).join('')}
  <p class="pd-kunye">${kredi.length?`Kas görselleri: ${esc(kredi.join(' · '))} (Wikimedia Commons). `:''}${yz?'“Üretilmiş görsel” etiketli kas görselleri yapay zekâ ile üretildi (Higgsfield); kasın yerini gösteren öğretim çizimidir, anatomik atlas yerine geçmez. ':''}Duyu çizimi şematiktir. Metin standart anatomi bilgisinden derlendi; hekim kontrolü bekliyor.</p></div>`}
export function dosyaKapat(){if(!pop)return;pop.remove();pop=null;removeEventListener('keydown',tus,true);removeEventListener('hashchange',dosyaKapat);donus?.isConnected&&donus.focus({preventScroll:true});donus=null;const k=kapaninca;kapaninca=null;k?.()}
const tus=e=>{if(e.key!=='Escape'||!pop||kavramAcikMi())return;e.preventDefault();e.stopPropagation();dosyaKapat()};
const kasil=k=>{k.classList.add('kasil');void k.offsetWidth;k.classList.remove('kasil')}; // canlandırmayı baştan başlatır
/** g: sinir kimliği (data/pleksus-dosya.js). tetik: odak dönecek öğe. bitince: pencere kapanınca çağrılır. */
export function dosyaAc(g,tetik,bitince){if(!DOSYA[g])return false;dosyaKapat();donus=tetik||null;kapaninca=bitince||null;
 pop=document.createElement('div');pop.className='pd-ortu';pop.innerHTML=`<div class="pd" role="dialog" aria-modal="true" aria-labelledby="pd-baslik" tabindex="-1">${html(g)}</div>`;
 (document.fullscreenElement||document.body).append(pop);addEventListener('keydown',tus,true);addEventListener('hashchange',dosyaKapat);$('.pd',pop).focus({preventScroll:true});
 const d=DOSYA[g];
 pop.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
  if(e.target===pop||q('[data-pd-kapat]')){if(q('a[data-pd-kapat]'))kapaninca=null;return dosyaKapat()}
  if(b=q('[data-pd-git]'))return $('#'+b.dataset.pdGit,pop)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  if(b=q('[data-kasil]'))return kasil(b.closest('.pd-kas'));
  if(b=q('[data-gor]')){const kart=b.closest('.pd-kas'),k=d.kas[+kart.dataset.kas],v=k.gorunum[+b.dataset.gor],s=$('.pd-kas-sahne',kart),y=$('[data-yapi]',kart);
   $$('[data-gor]',kart).forEach(x=>x.setAttribute('aria-pressed',x===b));s.classList.toggle('bos',!gorsel(v));s.innerHTML=sahneIc(v,k);$('.pd-kas-dl',kart).innerHTML=kasDl(ayrinti(v));
   y.hidden=!(v.yapi&&YAPI[v.yapi]);y.dataset.yapi=y.hidden?'':v.yapi;kasil(kart)}});
 return true}
