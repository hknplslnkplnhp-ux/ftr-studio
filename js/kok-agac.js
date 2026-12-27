// Kök ağacı: bir sinir kökünden çıkan dallar ve çalıştırdıkları kaslar (Nöroloji laboratuvarı kök kartı).
// <kok-agac data-kod="C5" data-kas='["M. deltoideus (n. axillaris, C5–C6)", …]'> kendini kurar; veri noro-veri.js `kaslar` satırlarından ayrıştırılır.
import {ANATOMI_GORSEL} from '../data/anatomi-gorsel.js';
import {esc} from './ortak.js';

// kas adı parçası → kası kırmızı gösteren levha (assets/anatomi/<ad>.webp)
const LEVHA=[['deltoid','an-deltoid_orta'],['teres minor','an-teres_minor'],['supraspinatus','an-supraspinatus'],['infraspinatus','an-infraspinatus'],['biceps brachii','an-biseps'],['brachialis','an-brachialis'],['serratus','an-serratus'],['subscapularis','an-subscapularis'],['teres major','an-teres_major'],['pectoralis major','an-pektoral_major'],['subclavius','an-subclavius'],['flexor digitorum superficialis','an-fds'],['flexor carpi ulnaris','an-fcu'],['opponens','an-opponens'],['psoas','an-psoas'],['iliacus','an-iliacus'],['gluteus medius & minimus','an-gluteus_minimus'],['semitendinosus','an-semitendinosus'],['levator ani','an-levator_ani'],['scaleni','an-scalenus_anterior'],['rhomboid','an-rhomboid'],
 ['extensor carpi radialis','an-ecrl'],['brachioradialis','an-brachioradialis'],['pronator teres','an-pronator_teres'],['triceps brachii','an-triseps'],['extensor digitorum','an-ext_digitorum'],
 ['latissimus','an-latissimus'],['flexor digitorum profundus','an-fdp'],['interossei','an-interossei'],['trapezius','an-trapez'],['levator scapulae','an-levator'],['iliopsoas','an-psoas'],
 ['sartorius','an-sartorius'],['pectineus','an-pectineus'],['quadriceps','an-quadriceps'],['tibialis posterior','an-tibialis_posterior'],['gluteus medius','an-gluteus_medius'],
 ['tensor fasciae','an-tfl'],['gastrocnemius','an-gastrocnemius'],['gluteus maximus','an-gluteus_maximus']];
const SINIR=/^(n\.|nn\.|pin\b|ain\b|aİn\b|median|pelvik|cn )/i;

/** "M. x & M. y (n. z, C5–C6 — not)" → {ad, sinir, kok, not, levha[]} */
export function kasCoz(s){const a=s.indexOf(' ('),b=s.lastIndexOf(')');let ad=s,ic='';
 if(a>0&&b>a){ad=(s.slice(0,a)+s.slice(b+1)).trim();ic=s.slice(a+2,b)}
 const [ana,...n]=ic.split(' — '),p=ana.split(', ').filter(Boolean),sinirli=SINIR.test(p[0]||'');
 const kucuk=ad.toLowerCase(),levha=LEVHA.filter(([k,g])=>kucuk.includes(k)&&ANATOMI_GORSEL[g]).map(x=>x[1]).slice(0,2);
 return{ad,sinir:sinirli?p[0]:'',kok:(sinirli?p.slice(1):p).join(', '),not:n.join(' — '),levha}}

const durgun=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

class KokAgac extends HTMLElement{
 connectedCallback(){if(this.kuruldu)return;this.kuruldu=true;let kas=[];try{kas=JSON.parse(this.dataset.kas||'[]')}catch{}
  const kod=this.dataset.kod||'',L=kas.map(kasCoz);
  this.innerHTML=`<svg class="ka-svg" aria-hidden="true"></svg>
  <button type="button" class="ka-kok" aria-label="${esc(kod)} kökünden bütün dallara uyarı gönder"><b>${esc(kod)}</b><small>kök</small></button>
  <ol class="ka-dallar">${L.map((k,i)=>`<li><button type="button" class="ka-dal" data-i="${i}" style="--i:${i}">
   <span class="ka-sinir">${k.sinir?esc(k.sinir):'doğrudan dal'}</span>
   <span class="ka-levhalar">${k.levha.length?k.levha.map(g=>`<img src="assets/anatomi/${g}.webp" alt="" loading="lazy">`).join(''):`<i>${esc(k.ad.replace(/^Mm?\.\s*/,'')[0]||'?')}</i>`}</span>
   <span class="ka-yazi"><b>${esc(k.ad)}</b>${k.kok?`<small>${esc(k.kok)}</small>`:''}${k.not?`<em>${esc(k.not)}</em>`:''}</span>
  </button></li>`).join('')}</ol>`;
  this.svg=this.querySelector('.ka-svg');this.dallar=[...this.querySelectorAll('.ka-dal')];
  this.addEventListener('click',e=>{const d=e.target.closest('.ka-dal');if(d)return this.uyar(+d.dataset.i);if(e.target.closest('.ka-kok'))this.hepsi()});
  this.ro=new ResizeObserver(()=>this.ciz());this.ro.observe(this);
  this.io=new IntersectionObserver(g=>{if(g.some(x=>x.isIntersecting)){this.io.disconnect();this.classList.add('acik');if(!durgun())setTimeout(()=>this.hepsi(),900+this.dallar.length*160)}},{threshold:.35});this.io.observe(this)}
 disconnectedCallback(){this.ro?.disconnect();this.io?.disconnect();(this.sayac||[]).forEach(clearTimeout)}
 // Dal eğrileri gerçek ölçüden çizilir: kök rozetinin sağından her kas levhasının soluna.
 ciz(){const k=this.getBoundingClientRect(),r=this.querySelector('.ka-kok').getBoundingClientRect();if(!k.width)return;
  const x0=r.right-k.left-2,y0=r.top-k.top+r.height/2;
  this.svg.setAttribute('viewBox',`0 0 ${k.width} ${k.height}`);
  this.svg.innerHTML=this.dallar.map((d,i)=>{const l=d.querySelector('.ka-levhalar').getBoundingClientRect(),x1=l.left-k.left+4,y1=l.top-k.top+l.height/2,xm=x0+Math.min(46,(x1-x0)*.45);
   const yol=`M${x0} ${y0}C${xm} ${y0} ${xm-6} ${y1} ${xm+26} ${y1}L${x1} ${y1}`;
   return`<g data-i="${i}" style="--i:${i}"><path class="ka-kilif" d="${yol}"/><path class="ka-lif" pathLength="1" d="${yol}"/><path class="ka-akim" pathLength="1" d="${yol}"/></g>`}).join('')}
 uyar(i){const g=this.svg.querySelector(`g[data-i="${i}"]`),d=this.dallar[i];if(!g||!d)return;
  for(const e of[g,d]){e.classList.remove('uyari');void e.getBoundingClientRect();e.classList.add('uyari')}}
 hepsi(){(this.sayac||[]).forEach(clearTimeout);this.sayac=this.dallar.map((_,i)=>setTimeout(()=>this.uyar(i),i*520))}
}
if(typeof customElements!=='undefined'&&!customElements.get('kok-agac'))customElements.define('kok-agac',KokAgac);
