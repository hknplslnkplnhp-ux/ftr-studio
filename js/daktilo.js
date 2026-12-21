// Ortak daktilo oynatıcısı: js/mindmap.js ve js/senaryo.js kullanır.
// Tahtadaki her [data-tw] öğesi sırayla yazılır (data-tw="baslik|metin|not" hızı belirler). Öğe bir "dal" içindeyse
// (varsayılan .mm-dal) dal önce açılır (.acik), istenirse dalAc() kancası çalışır (ör. mindmap'in bağlantı çizgisi).
// Düzen kayması olmasın diye her metin düğümü iki parçaya bölünür: yazılan (tw-a) + henüz yazılmamış, saydam (tw-b).
// Denetimler: [data-mm=dur|hepsi|bastan], [data-hiz], .mm-ilerle (ilerleme çubuğu) — kontrolHtml() üretir.
import {$,$$} from './ortak.js';

const yuklu=new Set();
export const cssYukle=(...l)=>l.forEach(h=>{if(yuklu.has(h)||document.querySelector(`link[href="${h}"]`))return;yuklu.add(h);const e=document.createElement('link');e.rel='stylesheet';e.href=h;document.head.append(e)});

export const kontrolHtml=(geri,ad='Mindmap oynatma')=>`<div class="mm-kontrol" role="toolbar" aria-label="${ad}"><button class="dg" data-mm="dur">Duraklat</button><span class="mm-hiz" role="group" aria-label="Hız">${[1,2,4].map(h=>`<button data-hiz="${h}" aria-pressed="${h===1}">${h}×</button>`).join('')}</span><button class="dg ikincil" data-mm="hepsi">Hepsini göster</button><button class="dg ikincil" data-mm="bastan">Baştan</button>${geri?`<a class="dg ikincil" href="${geri[0]}">${geri[1]}</a>`:''}</div><i class="mm-ilerle" style="--p:0"></i>`;

// metin düğümlerini yazılan + saydam kalan olarak böl
export function hazirla(el){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),l=[];let n;
 while(n=w.nextNode())if(n.nodeValue.trim()&&!n.parentElement.closest('svg,[data-tw-atla]'))l.push(n);
 return l.map(t=>{const s=t.nodeValue,k=document.createElement('span'),a=document.createElement('span'),b=document.createElement('span');k.className='tw';a.className='tw-a';b.className='tw-b';b.textContent=s;k.append(a,b);t.replaceWith(k);return{a,b,s}})}
export const HIZ={baslik:30,metin:105,not:80};
const kare=()=>new Promise(r=>requestAnimationFrame(r)),bekle=ms=>new Promise(r=>setTimeout(r,ms));

/** k: sayfa kabı (denetimler burada), tahta: yazılacak alan.
 *  sec.dal: dal seçicisi; dalAc(dal,{anlik,hiz}) dal açılırken (await edilir); hepsiSonra() "Hepsini göster" sonrası; bastanOnce() sıfırlarken.
 *  Dönen işlev sayfadan çıkarken çağrılır. */
export function daktilo(k,tahta,{dal:dalSec='.mm-dal',dalAc,hepsiSonra,bastanOnce}={}){
 const is=k.closest('#is')||document.scrollingElement,ilerle=$('.mm-ilerle',k),durB=$('[data-mm=dur]',k);
 const adim=$$('[data-tw]',tahta).map(el=>({el,dal:el.closest(dalSec),p:hazirla(el)}));
 const st={hiz:1,dur:false,tur:0,el:0,ac:null};
 const yak=el=>{const y=el.dataset.yak;if(y)el.closest(dalSec)?.querySelectorAll(y).forEach(x=>x.classList.add('yan'))};
 const kaydir=el=>{if(Date.now()-st.el<3500)return;const r=el.getBoundingClientRect(),v=is===document.scrollingElement?{top:0,bottom:innerHeight}:is.getBoundingClientRect();
  if(r.bottom>v.bottom-24||r.top<v.top)el.scrollIntoView({block:'center',behavior:'smooth'})};
 const kapi=async t=>{while(st.dur&&t===st.tur)await new Promise(r=>st.ac=r)};
 const doldur=s=>{s.p.forEach(p=>{p.a.textContent=p.s;p.b.textContent='';p.a.classList.remove('imlec')});s.el.classList.add('tw-acik');yak(s.el)};
 async function yaz(s,t){const cps=HIZ[s.el.dataset.tw]||90;for(const p of s.p){let i=0,o=performance.now();p.a.classList.add('imlec');
  while(i<p.s.length){await kare();if(t!==st.tur)return;if(st.dur){await kapi(t);o=performance.now();continue}
   const z=performance.now();i=Math.min(p.s.length,i+Math.max(1,Math.round((z-o)*cps*st.hiz/1000)));o=z;p.a.textContent=p.s.slice(0,i);p.b.textContent=p.s.slice(i)}
  p.a.classList.remove('imlec')}}
 const bitir=()=>{tahta.classList.add('bitti');tahta.setAttribute('aria-busy','false');if(durB){durB.textContent='Bitti';durB.disabled=true}ilerle?.style.setProperty('--p',1)};
 async function oynat(){const t=++st.tur;for(let i=0;i<adim.length;i++){await kapi(t);if(t!==st.tur)return;const s=adim[i];
   if(s.dal&&!s.dal.classList.contains('acik')){s.dal.classList.add('acik');kaydir(s.dal);await dalAc?.(s.dal,{anlik:false,hiz:st.hiz});if(t!==st.tur)return}
   s.el.classList.add('tw-acik');yak(s.el);if(!s.dal||s.el.offsetHeight>0)kaydir(s.el);await yaz(s,t);if(t!==st.tur)return;
   ilerle?.style.setProperty('--p',(i+1)/adim.length);await bekle((s.el.dataset.tw==='baslik'?260:90)/st.hiz)}
  bitir()}
 function hepsi(){st.tur++;st.dur=false;st.ac?.();$$(dalSec,tahta).forEach(d=>{d.classList.add('acik');dalAc?.(d,{anlik:true,hiz:st.hiz})});adim.forEach(doldur);hepsiSonra?.();bitir()}
 function bastan(){st.tur++;st.dur=false;st.ac?.();tahta.classList.remove('bitti');tahta.setAttribute('aria-busy','true');if(durB){durB.disabled=false;durB.textContent='Duraklat'}
  $$(dalSec,tahta).forEach(d=>d.classList.remove('acik'));$$('.yan',tahta).forEach(x=>x.classList.remove('yan'));$$('.mm-kart',tahta).forEach(x=>x.setAttribute('aria-pressed','false'));
  adim.forEach(s=>{s.el.classList.remove('tw-acik');s.p.forEach(p=>{p.a.textContent='';p.b.textContent=p.s})});bastanOnce?.();ilerle?.style.setProperty('--p',0);
  k.scrollIntoView({block:'start'});st.el=0;oynat()}
 const tik=e=>{const b=e.target.closest('[data-mm],[data-hiz],.mm-kart');if(!b||!k.contains(b))return;
  if(b.dataset.hiz){st.hiz=+b.dataset.hiz;$$('[data-hiz]',k).forEach(x=>x.setAttribute('aria-pressed',x===b))}
  else if(b.dataset.mm==='dur'){st.dur=!st.dur;b.textContent=st.dur?'Sürdür':'Duraklat';if(!st.dur)st.ac?.()}
  else if(b.dataset.mm==='hepsi')hepsi();else if(b.dataset.mm==='bastan')bastan();
  else if(b.classList.contains('mm-kart')&&b.classList.contains('tw-acik'))b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')};
 const elle=()=>st.el=Date.now();
 k.addEventListener('click',tik);is.addEventListener('wheel',elle,{passive:true});is.addEventListener('touchmove',elle,{passive:true});addEventListener('keydown',elle);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)hepsi();else oynat();
 return()=>{st.tur++;st.ac?.();k.removeEventListener('click',tik);is.removeEventListener('wheel',elle);is.removeEventListener('touchmove',elle);removeEventListener('keydown',elle)}}
