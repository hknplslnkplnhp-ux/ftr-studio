// Kavram bağlantı penceresi (Heptabase mantığı): metindeki kavram tıklanır, kart açılır, nedenli bağlantılarla komşu kavrama geçilir.
// Veri ve saf işlevler data/bag.js. Bölüm, [data-bag] tıklamasını bagAc(id,tetik,baglam) ile açar; baglam: {g,ek,ad,git,yol} (hepsi isteğe bağlı).
import {BAG,komsular,parcala} from '../data/bag.js';import '../data/konu-bag.js';import {esc} from './ortak.js';import {cssYukle} from './daktilo.js';
export const bagli=(metin,haric)=>parcala(metin,haric).map(p=>p.id?`<button type="button" class="bg-ic" data-bag="${p.id}" aria-haspopup="dialog">${esc(p.t)}</button>`:esc(p.t)).join('');
let d,iz=[],bag={},don;
const bicim=v=>String(v).replace('.',',');
function kur(){if(d?.isConnected)return;d=document.createElement('dialog');d.className='bg';d.setAttribute('aria-labelledby','bg-ad');document.body.append(d);
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('a.bg-sayfa')){d.close();return}const b=e.target.closest('button');if(!b)return;e.stopPropagation();
  if(b.dataset.bag){if(b.dataset.bag===iz.at(-2))iz.pop();else iz.push(b.dataset.bag);ciz()}else if('bgGeri'in b.dataset){iz.pop();ciz()}else if('bgKapat'in b.dataset)d.close();
  else if(b.dataset.bgGit){const g=bag.git,i=b.dataset.bgGit;don=null;d.close();g?.(i)}else if(b.dataset.bgYol){const y=bag.yol,i=b.dataset.bgYol;don=null;d.close();y?.(i)}});
 d.addEventListener('close',()=>{document.documentElement.classList.remove('bg-acik');if(don?.isConnected)don.focus({preventScroll:true});don=null});
 d.addEventListener('cancel',e=>{if(iz.length>1){e.preventDefault();iz.pop();ciz()}}); // Esc ve Android geri: önce bir önceki karta döner
 addEventListener('hashchange',()=>d.open&&d.close())}
function ciz(){const id=iz.at(-1),k=BAG[id],onceki=BAG[iz.at(-2)],g=bag.g||{},ek=bag.ek||{},L=a=>`<ul>${a.map(x=>`<li>${bagli(x,id)}</li>`).join('')}</ul>`,B=(ad,ic)=>`<section><h3>${ad}</h3>${ic}</section>`;
 const dg=bag.g?k.deger.map(i=>{const v=i==='keton'?ek.keton:g[i],ad=i==='keton'?'Keton':bag.ad?.(i);return ad?v!=null?`<span class="bg-d"><small>${esc(ad)}</small><b>${esc(bicim(v))}</b></span>`:i==='keton'?`<span class="bg-d yok"><small>Keton</small><b>yok</b></span>`:`<button type="button" class="bg-d yok" data-bg-git="${i}" title="${esc(ad)} değerini gir"><small>${esc(ad)}</small><b>+ gir</b></button>`:''}).join(''):'';
 d.innerHTML=`<header><div class="bg-ust">${onceki?`<button type="button" data-bg-geri>← ${esc(onceki.ad)}</button>`:'<span>Kavram</span>'}<button type="button" data-bg-kapat aria-label="Kapat">Kapat ✕</button></div><h2 id="bg-ad" tabindex="-1">${esc(k.ad)}</h2><p class="bg-tek">${bagli(k.tek,id)}</p>${k.sayfa?`<a class="bg-sayfa" href="${k.sayfa}">Konu kartını aç →</a>`:''}</header>
 <div class="bg-govde">${dg?B('Senin girdiğin değerler',`<div class="bg-degerler">${dg}</div>`):''}${B('Nasıl tanırım',L(k.tani))}${B('İlk ne yaparım',L(k.ilk)+(k.yol&&bag.yolVar?.(k.yol)?`<button type="button" class="bg-yol" data-bg-yol="${k.yol}">Dozlar ve sıra: acil yolu aç →</button>`:''))}${B('Neyle karışır',`<dl>${k.karis.map(([a,b])=>`<dt>${bagli(a,id)}</dt><dd>${bagli(b,id)}</dd>`).join('')}</dl>`)}${B('FTR’de',`<p>${bagli(k.ftr,id)}</p>`)}
 ${komsular(id).length?B('Bağlantılar',`<div class="bg-komsu">${komsular(id).map(x=>`<button type="button" data-bag="${x.id}"><b>${esc(BAG[x.id].ad)}</b><span>${esc(x.neden)}</span></button>`).join('')}</div>`):''}<p class="bg-not">Genel klinik bilgi, hekim kontrolü bekliyor. Tedavi kararını kurum protokolü ve sorumlu hekimle ver.</p></div>`;
 d.scrollTop=0;d.querySelector('#bg-ad').focus({preventScroll:true})}
export function bagAc(id,tetik,baglam={}){if(!BAG[id])return;cssYukle('css/bag.css');kur();bag=baglam;iz=[id];don=tetik;if(!d.open)d.showModal();document.documentElement.classList.add('bg-acik');ciz()}
// Hazır HTML'de (Konu, Yatış) metin düğümlerini bağlar: bölüm başına kavram bir kez. Soru, başlık ve denetimlere dokunmaz (yanıtı ele vermesin).
const ATLA='a,button,h1,h2,h3,h4,summary,form,textarea,nav,header,footer,.kt-soru,.kt-ek,.kt-uyari,.yt-kendin,.yt-notum,.yt-mono';
export function bagDom(kok,bolumler,haric){if(haric==='dvt')haric='tromboz';cssYukle('css/bag.css');for(const b of kok.querySelectorAll(bolumler)){const g=new Set,w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT),l=[];while(w.nextNode())if(w.currentNode.data.trim()&&!w.currentNode.parentElement.closest(ATLA))l.push(w.currentNode);
 for(const t of l){const p=parcala(t.data,haric).map(x=>x.id&&g.has(x.id)?{t:x.t}:x);if(!p.some(x=>x.id))continue;t.replaceWith(...p.map(x=>{if(!x.id)return x.t;g.add(x.id);const d=document.createElement('button');d.type='button';d.className='bg-ic';d.dataset.bag=x.id;d.setAttribute('aria-haspopup','dialog');d.textContent=x.t;return d}))}}}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-bag]');if(b&&!e.defaultPrevented&&!b.closest('dialog.bg')){e.preventDefault();bagAc(b.dataset.bag,b)}});
