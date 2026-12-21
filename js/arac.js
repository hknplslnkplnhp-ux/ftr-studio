// Her yerde aynı kullanım araçları: geri/ileri, yazı boyutu, tam ekran, video araç çubuğu,
// görsellerde tam ekran düğmesi, başa dön ve kısayollar. Panel işleri app.js'tedir.
import {$,$$,bildir} from './ortak.js';import {D,kaydet} from './depo.js';
const is=$('#is'),SV=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const TAM=SV('M4 4h6M4 4v6M20 4h-6M20 4v6M4 20h6M4 20v-6M20 20h-6M20 20v-6'),CIK=SV('M10 4v6H4M14 4v6h6M10 20v-6H4M14 20v-6h6');
// ---- yazı boyutu ----
export const yaziUygula=()=>{const y=D().ayar.yazi;document.documentElement.style.fontSize=y*100+'%';const o=$('#yazi-y');if(o)o.textContent=Math.round(y*100)+'%'};
const yazi=d=>{const a=D().ayar;a.yazi=d?Math.round(Math.max(.85,Math.min(1.4,a.yazi+d*.05))*100)/100:1;kaydet(true);yaziUygula();const r=$('[data-a="yazi"]');if(r)r.value=a.yazi};
// ---- tam ekran ----
const tamMi=el=>document.fullscreenElement===el;
const tamAc=async el=>{try{if(tamMi(el))return await document.exitFullscreen();await el.requestFullscreen()}catch{bildir('Tarayıcı tam ekrana izin vermedi.')}};
document.addEventListener('fullscreenchange',()=>{const f=document.fullscreenElement;const b=$('[data-ua-tam]');b.setAttribute('aria-pressed',f===document.documentElement);b.innerHTML=f===document.documentElement?CIK:TAM;
 $$('.tam-d').forEach(x=>{const ac=x.parentElement===f;x.innerHTML=ac?CIK:TAM;x.title=ac?'Tam ekrandan çık (Esc)':'Tam ekran';x.setAttribute('aria-label',x.title)});$$('[data-varac="tam"]').forEach(x=>x.textContent=f&&f.contains(x)?'Tam ekrandan çık':'Tam ekran')});
// görsellerin köşesine tam ekran düğmesi (içerik yeniden çizilse de geri gelir)
const TAMLIK='.atlas-kap,.sema-kap,.sahne-kare,.radyo-kare';
const donat=()=>$$(TAMLIK,is).forEach(el=>{if(!el.querySelector(':scope>.tam-d'))el.insertAdjacentHTML('beforeend',`<button class="tam-d" data-tam-el title="Tam ekran" aria-label="Tam ekran">${tamMi(el)?CIK:TAM}</button>`)});
let bekl=0;new MutationObserver(()=>{if(!bekl)bekl=requestAnimationFrame(()=>{bekl=0;donat()})}).observe(is,{childList:true,subtree:true});
// ---- video: oynat, büyüt (sinema), tam ekran, kapat ----
const vKapat=s=>{if(!s)return;if(tamMi(s))document.exitFullscreen().catch(()=>{});const b=$('.video-kutu',s);b.innerHTML=b._kapak;s.replaceWith(b);document.body.classList.remove('sinema-acik')};
const vOynat=b=>{if(!navigator.onLine)return bildir('Çevrimdışısın. Video için internet gerekir.');$$('.v-sar').forEach(vKapat);b._kapak=b.innerHTML;
 b.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.vid}?autoplay=1&rel=0&start=${b.dataset.bas}" title="Muayene videosu" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
 const s=document.createElement('div');s.className='v-sar';b.replaceWith(s);s.append(b);s.insertAdjacentHTML('beforeend',`<div class="v-arac" role="toolbar" aria-label="Video"><button data-varac="buyut" aria-pressed="false">⤢ Büyüt</button><button data-varac="tam">Tam ekran</button><button data-varac="kapat">✕ Kapat</button></div>`)};
const sinema=(s,ac)=>{s.classList.toggle('sinema',ac);document.body.classList.toggle('sinema-acik',ac);const b=$('[data-varac="buyut"]',s);b.setAttribute('aria-pressed',ac);b.textContent=ac?'⤡ Küçült':'⤢ Büyüt'};
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
 if(b=q('[data-video]'))return vOynat(b.closest('.video-kutu'));
 if(b=q("[data-varac]")){const s=b.closest('.v-sar'),k=b.dataset.varac;if(k==='kapat')vKapat(s);else if(k==='buyut')sinema(s,!s.classList.contains('sinema'));else tamAc(s);return}
 if(q('.v-sar.sinema')&&!q('.video-kutu,.v-arac'))return sinema($('.v-sar.sinema'),false);
 if(b=q('[data-tam-el]'))return tamAc(b.parentElement);
 if(q('[data-ua-tam]'))return tamAc(document.documentElement);
 if(b=q('[data-ua-yazi]'))return yazi(+b.dataset.uaYazi);
 if(q('[data-ua-geri]'))return history.length>1?history.back():location.hash='#/pano';
 if(q('[data-ua-ileri]'))return history.forward();
 if(q('#yukari'))is.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
// sayfa değişince oynayan video ve sinema kapanır
addEventListener('hashchange',()=>{document.body.classList.remove('sinema-acik')});
// ---- başa dön ----
const yk=$('#yukari');is.addEventListener('scroll',()=>{yk.hidden=is.scrollTop<600},{passive:true});
// ---- kısayollar ----
const yaziyor=e=>e.target.closest('input,textarea,select,[contenteditable]');
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!yaziyor(e)){e.preventDefault();$('#ara').focus();return}
 if(e.key==='Escape'){const s=$('.v-sar.sinema');if(s&&!document.fullscreenElement){sinema(s,false);return}}
 if(e.ctrlKey&&e.altKey&&(e.key==='+'||e.key==='='||e.key==='-')){e.preventDefault();yazi(e.key==='-'?-1:1)}});
