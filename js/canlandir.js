// "İçeride ne oluyor?" oynatıcısı: kayıtlı anlatımın zamanına göre 3B modeli, vurguyu ve altyazıyı yürütür. Ses yoksa altyazılı sessiz oynar.
import {ANLATIM,metin,zamanla} from '../data/anlatim.js';import {$,$$,esc} from './ortak.js';import {D} from './depo.js';
const sn=x=>`${Math.floor(x/60)}:${String(Math.floor(x%60)).padStart(2,'0')}`,HIZ=[.75,1,1.25,1.5];
export const oynaticiHtml=`<div class="cz"><p class="cz-yazi">Oynat’a bas: hareketi ve içeride olanı birlikte anlatayım.</p><div class="cz-alt"><button type="button" class="dg" data-cz="oynat">Animasyonla anlat</button><button type="button" class="cip" data-cz="bas">Baştan</button><input type="range" min="0" max="100" step="0.1" value="0" data-cz-yer aria-label="Anlatımdaki konum"><output>0:00</output><label>Hız <select data-cz-hiz>${HIZ.map(h=>`<option value="${h}">${h}×</option>`).join('')}</select></label></div><div class="cz-bol" role="group" aria-label="Anlatım bölümleri"></div><button type="button" class="dg ikincil cz-tum-d" data-cz="tum" aria-expanded="false" hidden>Metnin tamamını oku</button><ol class="cz-tum" hidden aria-label="Anlatımın tamamı"></ol></div>`;
export function canlandir(kap,id,uygula,durdu){
 const B=ANLATIM[id],el=new Audio;el.preload='none';el.src=`assets/anlatim/${id}.mp3`;
 let Z=null,H=null,top=0,sessiz=false,t0=0,sim=0,calar=false,son=-1,raf=0,bitti=false;
 const y=$('.cz-yazi',kap),btn=$('[data-cz="oynat"]',kap),yer=$('[data-cz-yer]',kap),out=$('.cz output',kap),hz=$('[data-cz-hiz]',kap);
 hz.value=String(HIZ.includes(D().ayar.hiz)?D().ayar.hiz:1);
 const tum=$('.cz-tum',kap),tumD=$('[data-cz="tum"]',kap);tum.innerHTML=B.map((x,i)=>`<li><button type="button" data-cz-git="${i}" title="Bu bölümden dinle">${esc(x.t)}</button></li>`).join('');
 const tumAc=a=>{tumD.hidden=false;tum.hidden=!a;tumD.setAttribute('aria-expanded',a);tumD.textContent=a?'Metni gizle':'Metnin tamamını oku'};
 $('.cz-bol',kap).innerHTML=B.map((x,i)=>`<button type="button" class="cip" data-cz-git="${i}" aria-label="Bölüm ${i+1}: ${esc(x.t.slice(0,60))}">${i+1}</button>`).join('');
 const hazir=(async()=>{try{const r=await fetch(`assets/anlatim/${id}.json`);if(!r.ok)throw new Error('yok');H=await r.json();if(H.c!==metin(id))throw new Error('metin');Z=zamanla(id,H);top=H.s.at(-1)+.4}
  catch{sessiz=true;H=null;let a=0;Z=B.map(x=>{const r=[a,a+x.t.length/14];a=r[1]+.6;return r});top=a}})();
 const simdi=()=>sessiz?(calar?Math.min(top,sim+(performance.now()-t0)/1000*Number(hz.value)):sim):el.currentTime;
 const bolum=i=>{son=i;let n=0;y.innerHTML=B[i].t.split(/(\s+)/).map(w=>{const s=/\S/.test(w)?`<span data-h="${n}">${esc(w)}</span>`:w;n+=w.length;return s}).join('');$$('[data-cz-git]',kap).forEach((b,j)=>b.setAttribute('aria-pressed',j===i));uygula(B[i])};
 const ciz=()=>{const t=simdi();let i=Z.findLastIndex(z=>t>=z[0]-.15);if(i<0)i=0;if(i!==son)bolum(i);
  const bas=B.slice(0,i).reduce((a,x)=>a+x.t.length+2,0);
  for(const w of y.children){const h=Number(w.dataset.h);w.classList.toggle('ok',H?t>=H.b[bas+h]:(t-Z[i][0])*14>=h)}
  yer.max=top;yer.value=t;out.textContent=`${sn(t)} / ${sn(top)}`};
 const etiket=()=>{btn.textContent=calar?'Duraklat':bitti?'Yeniden anlat':son<0?'Animasyonla anlat':'Sürdür'};
 const dur=()=>{if(!calar)return;if(sessiz)sim=simdi();else el.pause();calar=false;cancelAnimationFrame(raf);etiket();durdu?.()};
 const don=()=>{if(!calar)return;ciz();if(simdi()>=top-.02||(!sessiz&&el.ended)){bitti=true;dur();tumAc(true);return}raf=requestAnimationFrame(don)};
 const git=async t=>{await hazir;bitti=false;if(sessiz){sim=t;t0=performance.now()}else el.currentTime=t;ciz();etiket()};
 const oyna=async()=>{await hazir;if(calar)return;if(bitti)await git(0);el.playbackRate=Number(hz.value);el.volume=D().ayar.duzey??.9;
  if(!sessiz)try{await el.play()}catch(e){if(e.name==='AbortError')return;sim=el.currentTime||0;sessiz=true}
  t0=performance.now();calar=true;etiket();don()};
 const tik=e=>{const b=e.target.closest('[data-cz],[data-cz-git]');if(!b)return;if(b.dataset.cz==='tum')tumAc(tum.hidden);else if(b.dataset.czGit!=null)hazir.then(()=>git(Z[Number(b.dataset.czGit)][0]+.01));else if(b.dataset.cz==='bas')git(0).then(oyna);else if(calar)dur();else oyna()};
 const gir=e=>{if(e.target===yer)git(Number(yer.value));if(e.target===hz){if(sessiz){sim=simdi();t0=performance.now()}el.playbackRate=Number(hz.value)}};
 const disSes=e=>{if(e.target.closest?.('[data-ses="oynat"],[data-video]'))dur()},gizli=()=>{if(document.hidden)dur()};
 kap.addEventListener('click',tik);kap.addEventListener('input',gir);document.addEventListener('click',disSes,true);document.addEventListener('visibilitychange',gizli);
 return{dur,kapat(){dur();el.pause();document.removeEventListener('click',disSes,true);document.removeEventListener('visibilitychange',gizli)}}}
