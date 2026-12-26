// Anamnez: #/anamnez[/<bölüm>] çalışma rehberi + yatak başı defteri; #/anamnez/vaka[/<bölge>/<id>] 110 poliklinik vakasında anamnez çalışması.
// İmza öğe "beş parmak, beş soru": elSvg() hem burada hem Poliklinik'te (js/poliklinik.js) kullanılır. Veri: data/anamnez.js.
// Defter yalnız bu cihazda (localStorage 'ftr-anamnez') durur; "Yeni hasta" siler. Yedeğe girmez.
// Almanca: her sorunun yanında DE düğmesi (data/anamnez-de.js). Her cümlenin yanında hoparlör simgesi ve iki gündelik alternatif (data/anamnez-de-alt.js). Kip 'ftr-anamnez-de' altında durur; "Yeni hasta" silmez.
import {PARMAK,MEK,HARF,BOLUM,KART,etiketle,vakaMekanizma} from '../data/anamnez.js';
import {bilgi} from '../data/anamnez-bilgi.js';import {de,HARF_DE} from '../data/anamnez-de.js';import {deAlt} from '../data/anamnez-de-alt.js';import {T,BOLGEAD} from '../data/testler.js';import {SENARYO_BOLGE} from '../data/senaryo-kayit.js';
import {$,$$,esc,bildir} from './ortak.js';import {cssYukle} from './daktilo.js';import {siluet,YER} from './beden.js';import {hastaKur} from './anamnez-hasta.js';

// ---- el: her parmak bir soru; dolgu tabandan uca yürür ----
const CIZGI={yapi:['M101 226 L42 170',34,[20,142,'middle']],mek:['M112 158 L90 62',32,[66,44,'end']],acil:['M146 150 L146 36',33,[146,8,'middle']],islev:['M180 156 L202 60',32,[196,34,'start']],hedef:['M208 178 L248 104',27,[264,76,'middle']]};
const AVUC='M96 168 Q98 146 146 144 Q200 146 220 174 Q226 214 212 250 Q204 284 200 306 L110 306 Q106 280 92 258 Q78 238 84 214 Z';
/** o: {parmakId: 0–1}. secenek.tikla: parmaklar düğme olur; yazi: adlar yazılır. */
export function elSvg(o={},{tikla=false,yazi=true,sec='',sinif='',say=false}={}){const dolu=PARMAK.filter(p=>(o[p.id]||0)>=1).length;
 return`<svg class="el5 ${sinif}" viewBox="${yazi?'-34 -14 350 322':'14 10 256 298'}" ${tikla?'role="group" aria-label="Beş parmak, beş soru"':`role="img" aria-label="Beş sorudan ${dolu} tanesi yanıtlandı"`}>
 <g class="el-dis">${PARMAK.map(p=>`<path d="${CIZGI[p.id][0]}" stroke-width="${CIZGI[p.id][1]+5}"/>`).join('')}<path class="av" d="${AVUC}"/></g>
 <path class="el-avuc" d="${AVUC}"/>${PARMAK.map(p=>{const[d,w,[x,y,a]]=CIZGI[p.id],f=Math.min(1,o[p.id]||0);return`<g class="el-p${f>=1?' tam':''}${sec===p.id?' sec':''}" data-p="${p.id}" ${tikla?`role="button" tabindex="0" aria-pressed="${sec===p.id}" aria-label="${p.ad}: ${esc(p.s)} Yüzde ${Math.round(f*100)}"`:''}>
  <path class="el-et" d="${d}" stroke-width="${w}"/><path class="el-iz" d="${d}" stroke-width="${w-15}"/><path class="el-dol" d="${d}" stroke-width="${w-15}" pathLength="1" style="stroke-dasharray:${f} 2;${f?'':'opacity:0'}"/>${yazi?`<text x="${x}" y="${y}" text-anchor="${a}">${p.ad}</text>`:''}${say?(([a,b])=>`<text class="el-say" x="${a}" y="${+b+5}" text-anchor="middle">${f>=1?'✓':Math.round(f*p.hedef)+'/'+p.hedef}</text>`)(d.split('L')[1].trim().split(' ')):''}</g>`}).join('')}
 <path class="el-cizgi" d="M104 222 Q132 196 206 206 M112 252 Q146 226 208 234 M118 184 Q112 236 126 288"/></svg>`}

// ---- rehber / defter durumu ----
const K='ftr-anamnez',bos=()=>({y:{},agri:{},bolge:'lomber'});let S=bos();
const oku=()=>{try{const j=JSON.parse(localStorage.getItem(K));S={...bos(),...(j&&typeof j==='object'?j:{})};if(!S.y||typeof S.y!=='object')S.y={};if(!S.agri||typeof S.agri!=='object')S.agri={}}catch{S=bos()}};
const yazK=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch{}};
const anahtar=(b,g,i)=>`${b.id}.${b.grup.indexOf(g)}.${i}`;
const HER=BOLUM.flatMap(b=>b.grup.flatMap(g=>g.s.map((s,i)=>({b,g,s,k:anahtar(b,g,i),p:s[3]?.p||g.p}))));
const cevapli=(S,k)=>!!(S.y[k]&&(S.y[k].v||S.y[k].s?.length||S.y[k].t?.trim()));
/** Yanıtın not metni: Var/Yok, seçilen yanıtlar (y.s: kart sırası), hastanın kendi sözü. */
export const yanitMetni=(k,y)=>[y.v,...(y.s||[]).map(i=>bilgi(k)?.yanit[i]?.ad).filter(a=>a&&a.toLocaleLowerCase('tr')!==y.v),y.t?.trim()].filter(Boolean).join(', ');
/** Yanıta dokunma: aynı yöndekiler birlikte seçilebilir, Var ile Yok birbirini siler. */
export function yanitSec(k,y,i){const l=bilgi(k).yanit,v=l[i].v,s=(y.s||[]).filter(j=>l[j]?.v===v);y.s=s.includes(i)?s.filter(j=>j!==i):[...s,i].sort((a,b)=>a-b);y.v=y.s.length?v:'';return y}
/** Defterdeki yanıtlara göre beş parmağın doluluğu; aciliyet dört bayrak grubunu ayrı ayrı ister. */
export function doluluk(S){const o={};for(const p of PARMAK){if(p.id==='acil'){const g=BOLUM.find(b=>b.id==='bayrak').grup;o.acil=g.filter(x=>HER.some(h=>h.g===x&&cevapli(S,h.k))).length/g.length}else o[p.id]=Math.min(1,HER.filter(h=>h.p===p.id&&cevapli(S,h.k)).length/p.hedef)}
 if(Object.keys(S.agri).length&&o.islev<1)o.islev=Math.min(1,o.islev+1/3);return o}
/** Var denen ayrım sorularının mekanizma dağılımı (sayım; olasılık değildir). */
export function mekSay(S){const n={mek:0,inf:0,nor:0};HER.forEach(h=>{if(S.y[h.k]?.v==='var')h.s[3]?.m?.forEach(m=>n[m]++)});return n}
/** Düz metin anamnez notu. Yalnız yanıtlananlar yazılır. */
export function notMetni(S){const AG={ist:'istirahatte',har:'hareketle',gece:'gece'},out=[];
 for(const b of BOLUM){const l=[];for(const g of b.grup){const x=HER.filter(h=>h.g===g&&cevapli(S,h.k)).map(h=>`${h.s[1]}: ${yanitMetni(h.k,S.y[h.k])}`);if(x.length)l.push((b.grup.length>1?g.ad+': ':'')+x.join('; ')+'.')}
  if(b.id==='socrates'){const a=Object.entries(AG).filter(([k])=>S.agri[k]!=null).map(([k,ad])=>`${ad} ${S.agri[k]}/10`);if(a.length)l.push('Ağrı şiddeti: '+a.join(', ')+'.')}
  if(l.length)out.push(b.ad.toLocaleUpperCase('tr')+'\n'+l.join('\n'))}
 return out.join('\n\n')}

/** Parmağın önerilen soruları; muayene parmağı seçili bölgenin ilk üç sorusunu verir. */
export const onerilen=(p,S)=>{const b=BOLUM.find(x=>x.id==='bolge'),gi=Math.max(0,b.grup.findIndex(g=>g.id===S.bolge)),l=p.oner==='bolge'?[0,1,2].map(i=>`bolge.${gi}.${i}`):p.oner;return l.map(k=>HER.find(h=>h.k===k))};
function parmakH(p,o){const f=o[p.id],n=Math.round(f*p.hedef),tam=f>=1,sonra=PARMAK.find(x=>o[x.id]<1),b=BOLUM.find(x=>x.id===p.git);
 return`<h2>${p.ad}</h2><p class="an-ps">${esc(p.s)}</p><p>${esc(p.n)}</p>
 <div class="an-ilk" data-ilk>${ilkH(p,n,tam)}</div>
 ${p.id==='hedef'?`<label class="an-bsec">Bölge <select data-bsec>${b.grup.map(g=>`<option value="${g.id}" ${g.id===S.bolge?'selected':''}>${g.ad}</option>`).join('')}</select></label>`:''}
 <ul class="an-l">${onerilen(p,S).map(h=>soruH(h,p.id==='acil'?`<i class="an-gad">${h.g.ad}</i>`:'')).join('')}</ul>
 <p class="satir">${tam&&sonra?`<button type="button" class="dg" data-parmak="${sonra.id}">Sıradaki parmak: ${sonra.ad}</button>`:''}<a class="dg ikincil" href="#/anamnez/${p.git}">Tüm sorular: ${b.ad}</a></p>${tam&&!sonra?'<p class="an-son">Beş parmak da doldu. Muayeneye geçebilirsin; notun aşağıda hazır.</p>':''}`}
const ilkH=(p,n,tam)=>`<p><b>${tam?'Tamamlandı.':'Tamamlamak için:'}</b> ${tam?'Şimdi soruyu kendi cümlenle yanıtla.':esc(p.yap)}</p><div class="an-adim" role="img" aria-label="${p.hedef} adımdan ${n} tamam">${Array.from({length:p.hedef},(_,i)=>`<i class="${i<n?'var':''}"></i>`).join('')}<span>${n}/${p.hedef}</span></div>`;

// ---- mekanizma üçgeni: etkileşimli. Köşe = mekanizma (dokun: sorularını öne çıkarır), çip = ayrım işareti (dokun: Var / geri al),
// nokta yaylı hareketle yeni yerine kayar ve iz bırakır; çipin üstüne gelince "Var dersen nereye gider" hayaleti görünür; "örnek hasta" üç köşeyi oynatır.
// Gövde her yanıtta baştan çizildiği için son konum ve sayım modülde tutulur (ucSon, ucN): yeni çizim eskisinden başlar, ucKur() hedefe yürütür.
const TEPE={mek:[20,132],inf:[180,132],nor:[100,14]},ORTA=[100,93],MK=['mek','inf','nor'];
const MSORU=HER.filter(h=>h.s[3]?.m),msoru=k=>MSORU.find(h=>h.k===k);
/** Sayıma göre noktanın yeri: köşelerin ağırlıklı ortalaması; hiç işaret yoksa orta. */
export const ucYer=n=>{const t=n.mek+n.inf+n.nor;return t?[0,1].map(i=>MK.reduce((a,k)=>a+TEPE[k][i]*n[k],0)/t):ORTA};
/** Oynatılan üç örnek: her biri bir köşeye çeker (ayrım sorularının anahtarları). */
export const UC_ORNEK=[['Diz osteoartriti','mek',[0,1,2]],['Aksiyel spondiloartrit','inf',[2,3,4,5]],['Postherpetik nevralji','nor',[6,7]]].map(([ad,m,l])=>({ad,m,k:l.map(i=>'mekanizma.0.'+i)}));
const ucSoz=n=>{const en=Object.entries(n).filter(([,v])=>v).sort((a,b)=>b[1]-a[1]);return en.length?en.map(([k,v])=>`<b>${MEK[k][0]}</b> yönde ${v} işaret`).join(', ')+(en.length>1?'. Karma tablo olabilir.':'.'):'Henüz “Var” yanıtı yok; nokta ortada bekliyor. Bir işarete dokun.'};
const ucVar=()=>new Set(MSORU.filter(h=>S.y[h.k]?.v==='var').map(h=>h.k)),ucAz=()=>!!globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches,f2=v=>v.toFixed(2);
let ucSon=null,ucN=null,ucOdak='',ucAn=0,ucOyun=0;
function ucgen(n0){const[x,y]=ucSon||ucYer(n0),v=ucVar();
 return`<div class="an-uc" data-uc-kok><svg viewBox="-26 -14 252 180" role="group" aria-label="Ağrı mekanizması üçgeni"><path class="uc" d="M100 14 L180 132 L20 132Z"/><path class="uc-i" d="M100 93 L100 14 M100 93 L180 132 M100 93 L20 132"/>
 ${MK.map(k=>`<line class="uc-b" data-uc-b="${k}" x1="${f2(x)}" y1="${f2(y)}" x2="${TEPE[k][0]}" y2="${TEPE[k][1]}"/>`).join('')}<polyline class="uc-iz sol" data-uc-iz points=""/><g class="uc-h" data-uc-h><line/><circle r="7"/></g>
 ${MK.map(k=>{const[a,b]=TEPE[k];return`<g class="uc-t" data-uc-t="${k}" role="button" tabindex="0" aria-pressed="${ucOdak===k}"><circle class="uc-hl" cx="${a}" cy="${b}" r="17"/><circle class="uc-d" cx="${a}" cy="${b}" r="5"/><text class="uc-sy" x="${a}" y="${b+3.2}" text-anchor="middle"></text><text x="${a}" y="${k==='nor'?-6:158}" text-anchor="middle">${MEK[k][0]}</text></g>`}).join('')}
 <circle class="uc-n" data-uc-n r="8" cx="${f2(x)}" cy="${f2(y)}"/></svg>
 <div class="uc-yan"><p class="an-uc-s" aria-live="polite" data-uc-s></p>${MK.map(k=>`<section class="uc-m" data-uc-m="${k}"><h3><i></i>${MEK[k][0]}<small data-uc-say></small></h3><div class="uc-cub"><i></i></div><p>${MEK[k][1]}. ${MEK[k][2]}</p><div class="uc-cip" role="group" aria-label="${MEK[k][0]} işaretleri">${MSORU.filter(h=>h.s[3].m.includes(k)).map(h=>`<button type="button" class="uc-c${v.has(h.k)?' on':''}" data-uc-c="${h.k}" aria-pressed="${v.has(h.k)}">${esc(h.s[1])}</button>`).join('')}</div></section>`).join('')}
 <p class="satir"><button type="button" class="dg ikincil" data-uc-oyna aria-pressed="false">Üç örnek hastayı oynat</button></p></div></div>`}
/** Sayım, köşe büyüklüğü, çekim bantları, pay çubukları, çipler ve cümle. Konuma dokunmaz. */
function ucBoya(el,n,acik,soz){const t=n.mek+n.inf+n.nor,l=Math.max(n.mek,n.inf,n.nor);
 for(const k of MK){const g=$(`[data-uc-t="${k}"]`,el),b=$(`[data-uc-b="${k}"]`,el),m=$(`[data-uc-m="${k}"]`,el);g.classList.toggle('lider',!!l&&n[k]===l);g.setAttribute('aria-label',`${MEK[k][0]}: ${n[k]} işaret. Sorularını öne çıkar`);
  $('.uc-d',g).style.r=(5+Math.min(n[k],5)*1.5)+'px';$('.uc-sy',g).textContent=n[k]||'';b.style.strokeWidth=n[k]?1.2+n[k]*1.3:0;b.style.opacity=n[k]?.3+.5*n[k]/l:0;$('[data-uc-say]',m).textContent=n[k]?`${n[k]} işaret`:'';$('.uc-cub i',m).style.width=(t?n[k]/t*100:0)+'%'}
 for(const c of $$('[data-uc-c]',el))c.classList.toggle('on',acik.has(c.dataset.ucC));$('[data-uc-s]',el).innerHTML=soz}
/** Noktayı hedefe yaylı hareketle götürür; bantların ucu noktayı izler, arkada iz kalır ve söner. */
function ucGit(el,[hx,hy]){cancelAnimationFrame(ucAn);const nk=$('[data-uc-n]',el),bant=$$('[data-uc-b]',el),iz=$('[data-uc-iz]',el);let[x,y]=ucSon||[hx,hy],vx=0,vy=0,son=0;const yol=[[x,y]];
 const koy=()=>{nk.setAttribute('cx',f2(x));nk.setAttribute('cy',f2(y));for(const b of bant){b.setAttribute('x1',f2(x));b.setAttribute('y1',f2(y))}ucSon=[x,y]};
 if(ucAz()||Math.hypot(hx-x,hy-y)<.3){x=hx;y=hy;return koy()}
 const adim=t=>{const dt=son?Math.min(.032,(t-son)/1000):.016;son=t;vx+=(170*(hx-x)-19*vx)*dt;vy+=(170*(hy-y)-19*vy)*dt;x+=vx*dt;y+=vy*dt;yol.push([x,y]);iz.setAttribute('points',yol.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' '));
  if(Math.hypot(hx-x,hy-y)<.2&&Math.hypot(vx,vy)<3){x=hx;y=hy;koy();iz.classList.add('sol');return}koy();ucAn=requestAnimationFrame(adim)};
 iz.classList.remove('sol');ucAn=requestAnimationFrame(adim)}
const ucGercek=el=>{el.classList.remove('oyun');const d=$('[data-uc-oyna]',el);d.textContent='Üç örnek hastayı oynat';d.setAttribute('aria-pressed','false');const n=mekSay(S);ucN=n;ucBoya(el,n,ucVar(),ucSoz(n));ucGit(el,ucYer(n))};
const ucHayal=(el,c)=>{const g=$('[data-uc-h]',el);if(!c||el.classList.contains('oyun')||!ucSon)return g.classList.remove('ac');const n=mekSay(S),i=S.y[c.dataset.ucC]?.v==='var'?-1:1;msoru(c.dataset.ucC).s[3].m.forEach(m=>n[m]+=i);const[x,y]=ucYer(n),l=g.firstElementChild;
 l.setAttribute('x1',f2(ucSon[0]));l.setAttribute('y1',f2(ucSon[1]));l.setAttribute('x2',f2(x));l.setAttribute('y2',f2(y));l.nextElementSibling.setAttribute('cx',f2(x));l.nextElementSibling.setAttribute('cy',f2(y));g.classList.add('ac')};
/** Gövde her çizildiğinde çağrılır: süren canlandırmayı keser, eski sayımdan yenisine geçirir, noktayı yürütür. */
function ucKur(kok){cancelAnimationFrame(ucAn);ucOyun++;const el=$('[data-uc-kok]',kok);if(!el){ucSon=ucN=null;delete kok.dataset.uc;return}kok.dataset.uc=ucOdak;
 const n=mekSay(S);ucBoya(el,ucN||n,ucVar(),ucSoz(n));el.getBoundingClientRect();ucGercek(el);
 el.onmouseover=el.onfocusin=e=>ucHayal(el,e.target.closest?.('[data-uc-c]'));el.onmouseleave=el.onfocusout=()=>ucHayal(el)}
const ucOdakla=(kok,k)=>{ucOdak=ucOdak===k?'':k;kok.dataset.uc=ucOdak;for(const g of $$('[data-uc-t]',kok))g.setAttribute('aria-pressed',g.dataset.ucT===ucOdak)};
/** Çipe dokunma: Var yap ya da geri al (karttan seçilmiş Var/Yok yanıtları silinir, hastanın sözü kalır). */
export const ucCip=(S,k)=>{const y=S.y[k]??={},v=y.v==='var';y.s=[];y.v=v?'':'var';return!v};
async function ucOyna(el){const d=$('[data-uc-oyna]',el);if(el.classList.contains('oyun')){ucOyun++;return ucGercek(el)}const ben=++ucOyun,bekle=ms=>new Promise(r=>setTimeout(r,ms));el.classList.add('oyun');d.textContent='Durdur';d.setAttribute('aria-pressed','true');ucHayal(el);
 for(const o of UC_ORNEK){const acik=new Set(),n={mek:0,inf:0,nor:0};for(const k of o.k){acik.add(k);msoru(k).s[3].m.forEach(m=>n[m]++);ucBoya(el,n,acik,`<b>Örnek: ${o.ad}.</b> ${[...acik].map(x=>esc(msoru(x).s[1])).join(', ')}.`);ucGit(el,ucYer(n));await bekle(950);if(ben!==ucOyun)return}
  await bekle(1500);if(ben!==ucOyun)return}
 ucGercek(el)}

/** Soru kartı: neden soruyorum, hasta ne derse ne düşünürüm (dokununca nota düşer), kazanımım. */
const kartH=(h,y)=>{const k=bilgi(h.k),sec=y.s||[];
 return`<div class="an-y an-kart"><p class="an-neden"><b>Neden soruyorum?</b>${esc(k.neden)}</p>
 <div class="an-dal" role="group" aria-label="Hastanın yanıtı"><b class="an-dal-b">Hasta ne dedi?<small>Yanıta dokun, nota düşsün.</small></b>${k.yanit.map((d,i)=>`<button type="button" class="an-yn${d.v?' '+d.v:''}" data-yn="${i}" aria-pressed="${sec.includes(i)}"><span class="an-soy">${d.v&&d.ad.toLocaleLowerCase('tr')!==d.v?`<i>${d.v==='var'?'Var':'Yok'}</i>`:''}${esc(d.ad)}</span><span class="an-anlam">${esc(d.an)}</span></button>`).join('')}</div>
 <p class="an-kaz"><b>Kazanımım</b>${esc(k.kazanim)}</p>
 ${k.kaynak?`<p class="an-kay"><a href="${k.kaynak.url}" target="_blank" rel="noopener noreferrer">${esc(k.kaynak.kisa)}</a> ${esc(k.kaynak.not)}</p>`:''}
 <details class="an-serbest" ${y.t?.trim()?'open':''}><summary>Hastanın kendi sözünü ekle</summary><input type="text" data-t value="${esc(y.t||'')}" placeholder="İsteğe bağlı kısa not" aria-label="${esc(h.s[1])}, ek not" autocomplete="off"></details></div>`};
const soruH=(h,ek='')=>{const y=S.y[h.k]||{},ac=acikS.has(h.k),ok=cevapli(S,h.k),d=de(h.k),ters=!!d&&D.mod==='de',da=!!d&&deAcik.has(h.k),m=ters?d.de:h.s[0];
 return`<li class="an-s${ac?' ac':''}${ok?' ok':''}" data-k="${h.k}"${h.s[3]?.m?` data-m="${h.s[3].m.join(' ')}"`:''}><button type="button" class="an-q" aria-expanded="${ac}">${ek}<span><span${ters?' lang="de"':''}>${h.g.soz?(ters?`„${esc(m)}“`:`“${esc(m)}”`):esc(m)}</span>${ok&&!ac?`<small class="an-oz">${esc(yanitMetni(h.k,y))}</small>`:''}</span></button>${d?`<button type="button" class="an-de" data-de aria-expanded="${da}" aria-label="${ters?'Türkçesini':'Almancasını'} göster">${ters?'TR':'DE'}</button>`:''}${da?deH(h.k,ters?h.s[0]:d.de,ters):''}${ac?kartH(h,y):''}</li>`};
let acikS=new Set(),deAcik=new Set();

// ---- Almanca: önce kendin söyle, sonra DE'ye dokun; cümleyi ve iki alternatifini dinle ----
const KD='ftr-anamnez-de';let D={mod:'tr',b:{}};
const okuD=()=>{try{const j=JSON.parse(localStorage.getItem(KD));D={mod:j?.mod==='de'?'de':'tr',b:j?.b&&typeof j.b==='object'?j.b:{},ezber:!!j?.ezber}}catch{D={mod:'tr',b:{}}}};
const yazD=()=>{try{localStorage.setItem(KD,JSON.stringify(D))}catch{}};
const SS=globalThis.speechSynthesis;try{SS?.getVoices()}catch{}
function soyle(k,alt){const d=de(k),m=alt==null||alt===''?d?.de:deAlt(k)?.[+alt];if(!m||!SS)return;const l=SS.getVoices(),v=l.find(x=>/^de[-_]DE/i.test(x.lang))||l.find(x=>/^de/i.test(x.lang));
 if(l.length&&!v)bildir('Bu cihazda Almanca ses kurulu değil; okuma bozuk çıkabilir.');
 SS.cancel();const u=new SpeechSynthesisUtterance(m);u.lang='de-DE';u.rate=.88;if(v)u.voice=v;SS.speak(u)}
/** Açılan Almanca şeridi: cümle (kip tersse Türkçesi) ve yanında hoparlör simgesi, bir kelime notu, aynı sorunun gündelik Almancayla iki alternatifi (her biri seslendirilir). */
const SES_I='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.6v12.8l-4.8-3.9H4z"/><path class="d" d="M15.3 9.2a4 4 0 0 1 0 5.6M17.9 6.6a7.6 7.6 0 0 1 0 10.8"/></svg>';
const sesDg=(k,ad,alt)=>SS?`<button type="button" class="an-ses" data-oku="${k}"${alt==null?'':` data-alt="${alt}"`} aria-label="${ad}" title="${ad}">${SES_I}</button>`:'';
const deH=(k,metin,ters)=>{const d=de(k),[w,...a]=d.soz.split(' = '),alt=deAlt(k),baslik=/\?$/.test(d.de)?'Başka nasıl sorarım?':alt&&/\?$/.test(alt[0])?'Hastaya şöyle sorarım':'Hasta şöyle de diyebilir';
 return`<div class="an-dz"><p class="an-dc"><span${ters?'':' lang="de"'}>${ters?esc(metin):`„${esc(metin)}“`}</span>${sesDg(k,ters?'Almancasını dinle':'Dinle')}</p>${d.soz?`<p class="an-dw">${a.length?`<b lang="de">${esc(w)}</b> = ${esc(a.join(' = '))}`:esc(d.soz)}</p>`:''}${alt?`<div class="an-alt"><b>${baslik}</b><ul>${alt.map((x,i)=>`<li><span lang="de">„${esc(x)}“</span>${sesDg(k,'Dinle',i)}</li>`).join('')}</ul></div>`:''}</div>`};

// ---- hafıza kartları: mekanizma, lokomotor, nöroloji, romatoloji ve kırmızı bayrak bölümleri (data/anamnez.js KART) ----
// Her satır eski soru satırının aynısıdır (li.an-s): soruya dokununca bilgi kartı açılır, DE düğmesi Almancasını gösterir.
// Eklenen: kısa etiket, Var / Yok / ? hızlı yanıtı, küme başlığında yanıt noktaları, hafıza kuralı şeridi, Ezber modu (cümle gizlenir, önce kendin söyle).
const IK={yuk:'<path d="M3 9v6M6.5 6.5v11M17.5 6.5v11M21 9v6M6.5 12h11"/>',saat:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 2"/>',simsek:'<path d="M13.5 2.5 5 13.5h6l-1.5 8L19 10.5h-6z"/>',
 goz:'<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',oklar:'<path d="M4 8h15l-3.5-3.5M20 16H5l3.5 3.5"/>',tara:'<path d="M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4"/>',
 his:'<circle cx="12" cy="12" r="3"/><path d="M12 3v4.5M12 16.5V21M3 12h4.5M16.5 12H21M5.6 5.6l3 3M15.4 15.4l3 3M18.4 5.6l-3 3M8.6 15.4l-3 3"/>',guc:'<path d="M5 19.5c-.3-4 .7-6.6 3-8.5V6.2a2.1 2.1 0 0 1 4.2 0V9c3.6 0 7.3 2 7.3 5.8 0 3.2-2.4 4.7-5.5 4.7z"/><path d="M8 11c1.6-.6 3.2-.4 4.4.8"/>',
 adim:'<circle cx="13" cy="4.2" r="1.8"/><path d="M12.5 8.5 9 12.8l3.4 2.4V21M12.5 8.5l3 3.2 3 .8M9.6 13.4 7 20.5"/>',seyir:'<path d="M3 17.5l6-6 4 4 8-8.5M15 7h6v6"/>',
 eklem:'<path d="M8 3c0 3.4 1.2 5.5 4 5.5S16 6.4 16 3M8 21c0-3.4 1.2-5.5 4-5.5s4 2.1 4 5.5M9.5 12h5"/>',omurga:'<rect x="9" y="2.5" width="6" height="3.4" rx="1"/><rect x="8" y="7.7" width="8" height="3.4" rx="1"/><rect x="8" y="12.9" width="8" height="3.4" rx="1"/><rect x="9" y="18.1" width="6" height="3.4" rx="1"/>',
 kalkan:'<path d="M12 3l7 3v5.2c0 4.8-3 7.9-7 9.8-4-1.9-7-5-7-9.8V6z"/>',kemik:'<path d="M8.3 15.7l7.4-7.4"/><circle cx="6.2" cy="15.2" r="2.1"/><circle cx="8.8" cy="17.8" r="2.1"/><circle cx="15.2" cy="6.2" r="2.1"/><circle cx="17.8" cy="8.8" r="2.1"/>',
 kontrol:'<path d="M12 3s6 6.6 6 11.2a6 6 0 0 1-12 0C6 9.600 12 3 12 3z"/>',mikrop:'<circle cx="12" cy="12" r="5"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.9 2.9M15.5 15.5l2.9 2.9M18.4 5.6l-2.9 2.9M8.5 15.5l-2.9 2.9"/><circle cx="10.5" cy="11" r=".6"/><circle cx="13.6" cy="13.2" r=".6"/>',
 pano:'<rect x="5" y="4.5" width="14" height="16.5" rx="2"/><path d="M9 4.500V3h6v1.500M8.500 10h7M8.500 13.500h7M8.500 17h4"/>',uyari:'<path d="M12 3.500 2.500 20h19z"/><path d="M12 10v4.500M12 17.200v.2"/>'};
const ikon=n=>`<svg class="hz-ik" viewBox="0 0 24 24" aria-hidden="true">${IK[n]}</svg>`;
const HZ=[['var','Var'],['yok','Yok'],['belirsiz','?']];
/** Hızlı yanıt: Var / Yok / belirsiz. Aynısına ikinci dokunuş geri alır. Karttan seçilmiş aynı yöndeki ayrıntılar ve hastanın sözü kalır. */
export function hizliYanit(S,k,v){const y=S.y[k]??={};if(y.v===v){y.v='';y.s=[]}else{const l=bilgi(k)?.yanit||[];y.s=(y.s||[]).filter(j=>l[j]?.v===v);y.v=v}return y}
let ezGor=new Set();
const hzOrtak=(h,ek='')=>{const y=S.y[h.k]||{},ac=acikS.has(h.k),d=de(h.k),ters=!!d&&D.mod==='de',da=!!d&&deAcik.has(h.k),giz=!!D.ezber&&!ezGor.has(h.k)&&!ac;
 return{y,ac,d,ters,da,giz,m:ters?d.de:h.s[0],sinif:`an-s${ek}${ac?' ac':''}${cevapli(S,h.k)?' ok':''}${y.v?' v-'+y.v:''}${giz?' giz':''}`,mm:h.s[3]?.m?` data-m="${h.s[3].m.join(' ')}"`:'',
  son:`${d?`<button type="button" class="an-de" data-de aria-expanded="${da}" aria-label="${ters?'Türkçesini':'Almancasını'} göster">${ters?'TR':'DE'}</button>`:''}${da?deH(h.k,ters?h.s[0]:d.de,ters):''}${ac?kartH(h,y):''}`}};
const hzSatir=(h,ad,o,ipucu)=>{const x=hzOrtak(h,' an-hz'),y=x.y;
 return`<li class="${x.sinif}" data-k="${h.k}"${x.mm}><button type="button" class="an-q hz-q" aria-expanded="${x.ac}"><b class="hz-ad">${esc(ad||h.s[1])}</b><span class="hz-so"><span${x.ters&&!x.giz?' lang="de"':''}>${x.giz?'Soruyu kendin söyle, sonra dokun.':esc(x.m)}</span>${ipucu&&h.s[2]&&!x.giz?`<i>${esc(h.s[2])}</i>`:''}</span><i class="hz-i" aria-hidden="true">i</i></button>
 <div class="hz-yn">${o?.yazi?`<input type="text" data-th value="${esc(y.t||'')}" placeholder="${esc(o.yazi)}" aria-label="${esc(h.s[1])}" autocomplete="off">`:`<span class="hz-seg" role="group" aria-label="${esc(h.s[1])}, hızlı yanıt">${HZ.map(([v,a])=>`<button type="button" data-hz="${v}" aria-pressed="${y.v===v}"${v==='belirsiz'?' aria-label="Belirsiz"':''}>${a}</button>`).join('')}</span>`}${o?.dk?`<label class="hz-dk"><input type="number" inputmode="numeric" min="0" max="999" data-th data-dk value="${parseInt(y.t)||''}" aria-label="${esc(h.s[1])}, dakika"><span>dk</span></label>`:''}</div>${x.son}</li>`};
const hzH=(b,[g,i])=>HER.find(h=>h.k===`${b.id}.${g}.${i}`);
function hzKart(c,b,K){const l=c.s.map(s=>[hzH(b,s),s[2],s[3]]),n=l.filter(([h])=>cevapli(S,h.k)).length,vr=b.id==='bayrak'?l.filter(([h])=>S.y[h.k]?.v==='var').map(([h])=>h):[],g=b.grup[c.s[0][0]];
 return`<section class="hz-k${vr.length?' alarm':''}" style="--kc:var(--${c.renk})" data-kart="${c.kisa}"><header><span class="hz-ikon">${ikon(c.ik)}</span><h3>${c.ad}<small>${esc(c.alt)} · ${l.length} soru</small></h3><span class="hz-nk" role="img" aria-label="${l.length} sorudan ${n} tanesi yanıtlandı">${l.map(([h])=>`<i class="${S.y[h.k]?.v||(cevapli(S,h.k)?'var':'')}"></i>`).join('')}</span></header>
 ${vr.length?`<p class="an-alarm${g.acil?' acil':''}" role="alert">${esc([...new Set(vr.map(h=>h.s[3]?.u||g.uyari))].join(' '))}</p>`:''}<ul class="an-l">${l.map(([h,ad,o])=>hzSatir(h,ad,o,K.ipucu)).join('')}</ul></section>`}
/** "Hasta böyle derse": hastanın cümlesi → ne araştırırım → hangi muayeneyle bakarım. Ezber modunda sağ iki sütun gizlidir. */
function hzTablo(b,t){const g=b.grup[t.grup];
 return`<section class="hz-t"><h3>${ikon('pano')}${esc(g.ad)}</h3><div class="hz-th" aria-hidden="true"><span>Hasta sözü</span><span>Araştır</span><span>Hedefli muayene</span></div><ul class="an-l">${HER.filter(h=>h.g===g).map((h,i)=>{const x=hzOrtak(h,' an-tz');
  return`<li class="${x.sinif}" data-k="${h.k}"><button type="button" class="an-q tz-q" aria-expanded="${x.ac}"><span class="tz-s"${x.ters?' lang="de"':''}>${x.ters?`„${esc(x.m)}“`:`“${esc(x.m)}”`}</span><span class="tz-a">${esc(h.s[2]||'')}</span><span class="tz-m">${esc(t.muayene[i]||'')}</span></button>${x.son}</li>`}).join('')}</ul></section>`}
function kartlarH(b){const K=KART[b.id],tum=K.kart.flatMap(c=>c.s.map(s=>hzH(b,s).k)),yan=tum.filter(k=>cevapli(S,k)).length,vn=tum.filter(k=>S.y[k]?.v==='var').length,etiketli=K.kart.every(c=>c.s.every(s=>s[2]));
 return`<div class="hz hz-${b.id}${D.ezber?' ezber':''}"><div class="hz-ust"><p class="hz-ray">${K.kart.map(c=>c.kisa).join(' • ')}</p>${K.say?`<p class="hz-dur${vn?' kirmizi':yan===tum.length?' temiz':''}" role="status"><b>Taranan: ${yan}/${tum.length}</b><span>${vn?`${vn} kırmızı bayrak`:yan===tum.length?'“Var” yanıtı yok':yan?'Tarama sürüyor':'Yanıt bekliyor'}</span></p>`:''}<button type="button" class="hz-ez" role="switch" aria-checked="${!!D.ezber}" data-ezber title="Soru cümleleri gizlenir: önce kendin söyle, sonra satıra dokun."><span>Ezber modu</span><i></i></button></div>
 <div class="hz-g hz-s${K.sutun||3}">${K.kart.map(c=>hzKart(c,b,K)).join('')}</div>${K.tablo?hzTablo(b,K.tablo):''}
 ${K.uyari?`<p class="hz-uy${(K.uyariK||(K.say?tum:[])).some(k=>S.y[k]?.v==='var')?' aktif':''}">${ikon('uyari')}<b>${esc(K.uyari)}</b>${K.not?`<span>${esc(K.not)}</span>`:''}</p>`:''}
 <footer class="hz-kural"><b>${K.kart.map(c=>c.s.length).join('–')} hafıza kuralı</b><p>${K.kart.map(c=>`<span style="--kc:var(--${c.renk})">${etiketli?c.s.map(s=>{const k=hzH(b,s).k;return`<button type="button" data-git="${k}" class="${S.y[k]?.v?'v-'+S.y[k].v:''}">${esc(s[2])}</button>`}).join(''):`<button type="button" data-git-kart="${c.kisa}" class="${c.s.every(s=>cevapli(S,hzH(b,s).k))?'v-var':''}">${c.kisa}</button>`}</span>`).join('<i>/</i>')}</p>${!K.uyari&&K.not?`<small>${esc(K.not)}</small>`:''}</footer></div>`}

// ---- romatoloji sistem haritası: beden üzerinde 11 işaret, seçili işaretin hareketli çizimi (vitrin), aynı kümeden Var denenleri birleştiren çizgi ----
// Soru, ipucu ve yanıtlar hafıza kartlarıyla aynı veridir (KART.romato); burası yalnız görsel katmandır. Yer: [x, y, etiket yanı, etiket y] (js/beden.js silüeti, ön yüz).
const RM_YER={0:[21.5,99,'l',92],1:[26.5,62,'l',58],2:[80,105,'r',108],3:[40,203,'l',200],4:[46.5,12,'l',8],5:[52,80,'r',78],6:[57,19,'r',24],7:[18.5,109,'l',118],8:[50,20.5,'l',28],9:[54,14,'r',6],10:[70,40,'r',44]};
const RM_V={
0:'<g class="rv-el"><path d="M44 72V48q0-6 6-6h20q6 0 6 6v24z"/><path class="f" d="M49 42V22"/><path class="f" d="M57 42V17"/><path class="f" d="M65 42V18"/><path class="f" d="M73 42V24"/><path d="M44 58 33 46"/></g><g class="rv-gun"><circle class="k" cx="98" cy="30" r="7"/></g><path class="ince" d="M84 38h28"/>',
1:'<path d="M14 26q22-8 40 8t52 6"/><path d="M14 60q24-4 40 4t52 2"/><ellipse class="k dolu rv-plak" cx="46" cy="42" rx="13" ry="8"/><ellipse class="k dolu rv-plak b" cx="76" cy="48" rx="9" ry="6"/><g class="k"><circle class="rv-pul" cx="40" cy="52" r="1.6"/><circle class="rv-pul b" cx="52" cy="54" r="1.6"/><circle class="rv-pul c" cx="74" cy="57" r="1.6"/><circle class="rv-pul d" cx="82" cy="56" r="1.6"/></g>',
2:'<rect x="26" y="22" width="12" height="50" rx="6"/><rect x="82" y="22" width="12" height="50" rx="6"/><rect class="k dolu rv-sos" x="52" y="12" width="16" height="60" rx="8"/><path class="ince" d="M54 30h12M54 48h12"/>',
3:'<path d="M40 10v32q0 6-4 10t-2 10q2 6 10 6h52q8 0 8-6t-10-8L70 46V10"/><g class="k"><circle class="rv-hal" cx="42" cy="60" r="12"/><circle class="rv-hal b" cx="42" cy="60" r="12"/><circle class="dolu" cx="42" cy="60" r="3.5"/></g>',
4:'<g class="rv-goz"><path d="M18 42Q60 10 102 42Q60 74 18 42z"/><circle cx="60" cy="42" r="13"/><circle class="dolu" cx="60" cy="42" r="5"/><g class="k rv-damar"><path d="M26 42q10-4 18-2M94 42q-10-4-18-2M30 50q8 0 14-3M90 50q-8 0-14-3"/></g></g><g class="k rv-isin"><path d="M96 8l-7 9M108 16l-10 6M84 4l-3 10"/></g>',
5:'<path class="rv-bag" d="M20 20h70a8 8 0 0 1 0 16H30a8 8 0 0 0 0 16h60a8 8 0 0 1 0 16H40"/><path class="k dolu rv-damla" d="M30 60s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>',
6:'<path class="rv-kuru" d="M60 12s18 20 18 34a18 18 0 0 1-36 0c0-14 18-34 18-34z"/><g class="k rv-catlak"><path d="M22 68l8-6 6 5 9-7M76 66l7-5 7 6 8-5"/></g><g class="ince rv-buhar"><path d="M92 30q-4-5 0-10M102 34q-4-5 0-10"/></g>',
7:'<g><rect x="24" y="30" width="13" height="42" rx="6.5"/><rect x="44" y="20" width="13" height="52" rx="6.5"/><rect x="64" y="22" width="13" height="50" rx="6.5"/><rect x="84" y="32" width="13" height="40" rx="6.5"/></g><g class="rv-uc"><rect x="24" y="30" width="13" height="16" rx="6.5"/><rect x="44" y="20" width="13" height="18" rx="6.5"/><rect x="64" y="22" width="13" height="18" rx="6.5"/><rect x="84" y="32" width="13" height="15" rx="6.5"/></g><path class="ince" d="M104 10v14M97 17h14M99 12l10 10M109 12 99 22"/>',
8:'<path d="M20 42Q60 14 100 42Q60 72 20 42z"/><path class="ince" d="M24 42q36 10 72 0"/><g class="k dolu"><circle class="rv-yara" cx="44" cy="50" r="4"/><circle class="rv-yara b" cx="68" cy="34" r="3.4"/><circle class="rv-yara c" cx="78" cy="52" r="3"/></g>',
9:'<g class="rv-don"><circle cx="26" cy="24" r="8"/><path d="M26 6v6M26 36v6M8 24h6M38 24h6M13 11l4.5 4.5M34.5 32.5l4.5 4.5M39 11l-4.5 4.5M17.5 32.5l-4.5 4.5"/></g><circle cx="78" cy="46" r="26"/><path class="ince" d="M68 38h.5M88 38h.5M70 60q8 5 16 0"/><path class="k dolu rv-kelebek" d="M58 46q10-9 20 0q10-9 20 0q-5 11-20 4q-15 7-20-4z"/>',
10:'<path class="ince" d="M34 74V48h30M64 74V48M30 30v18"/><g class="rv-kalk"><circle cx="50" cy="14" r="6"/><path d="M50 20v24"/><path d="M50 26l14 8"/><path class="k" d="M50 44h22"/><path d="M72 44v28"/></g><path class="k rv-ok" d="M92 40V20M86 26l6-6 6 6"/>'};
let rmSec=null,rmOto=true,rmZ=0;
const rmListe=()=>KART.romato.kart.flatMap(c=>c.s.map(s=>({k:`romato.${s[0]}.${s[1]}`,i:s[1],ad:s[2],c})));
function rmVitrin(it){const h=HER.find(x=>x.k===it.k),y=S.y[it.k]||{},d=de(it.k),ters=!!d&&D.mod==='de';
 return`<div class="rm-sp" style="--kc:var(--${it.c.renk})" data-rm-sp="${it.k}"><svg class="rm-v" viewBox="0 0 120 80" aria-hidden="true">${RM_V[it.i]}</svg><p class="rm-kume">${it.c.kisa} kümesi</p><h3>${esc(it.ad)}</h3><p class="rm-so"${ters?' lang="de"':''}>${esc(ters?d.de:h.s[0])}</p><p class="rm-ip">${D.ezber?'İlişkili hastalığı kendin söyle, sonra soruya git.':esc(h.s[2]||'')}</p>
 <div class="rm-alt"><span class="hz-seg" role="group" aria-label="${esc(h.s[1])}, hızlı yanıt">${HZ.map(([v,a])=>`<button type="button" data-hz="${v}" data-k="${it.k}" aria-pressed="${y.v===v}"${v==='belirsiz'?' aria-label="Belirsiz"':''}>${a}</button>`).join('')}</span><button type="button" class="rm-git" data-git="${it.k}">Soruya git</button></div></div>`}
function rmHarita(){const l=rmListe(),sec=l.find(x=>x.k===rmSec)||l[0],kume=KART.romato.kart.map(c=>({c,v:l.filter(x=>x.c===c&&S.y[x.k]?.v==='var')})).filter(x=>x.v.length>1);
 return`<section class="rm" data-rm-kok aria-label="Sistem haritası"><svg class="rm-map" viewBox="-54 -6 212 220" role="group" aria-label="İşaretlerin bedendeki yeri">${siluet(0)}
 ${kume.map(x=>`<polyline class="rm-bag" pathLength="1" style="--kc:var(--${x.c.renk})" points="${x.v.map(n=>RM_YER[n.i].slice(0,2).join(',')).join(' ')}"/>`).join('')}
 ${l.map(n=>{const[x,y,yan,ly]=RM_YER[n.i],sol=yan==='l',v=S.y[n.k]?.v;return`<g class="rm-n${v?' v-'+v:''}${n===sec?' sec':''}" data-rm="${n.k}" style="--kc:var(--${n.c.renk})" role="button" tabindex="0" aria-pressed="${n===sec}" aria-label="${esc(n.ad)}${v?': '+v:''}"><rect class="al" x="${sol?-54:92}" y="${ly-8}" width="${sol?62:66}" height="16"/><line x1="${x}" y1="${y}" x2="${sol?9:91}" y2="${ly-3}"/><circle class="hl" cx="${x}" cy="${y}" r="8"/><circle class="al" cx="${x}" cy="${y}" r="7"/><circle class="nk" cx="${x}" cy="${y}" r="3"/><text x="${sol?6:94}" y="${ly}" text-anchor="${sol?'end':'start'}">${esc(n.ad)}</text></g>`}).join('')}</svg>
 <div class="rm-yan">${rmVitrin(sec)}<p class="rm-not" role="status">${kume.length?kume.map(x=>`<b>${x.c.kisa}</b> kümesinde ${x.v.length} işaret birlikte`).join(', ')+'.':'“Var” dediğin işaret haritada yanar; aynı kümeden ikisi çizgiyle birleşir.'}</p></div></section>`}
/** Haritada seçimi yeniden çizmeden değiştirir (dokunma, klavye ve kendiliğinden gezinme). */
function rmGoster(kok,k){const el=$('[data-rm-kok]',kok),it=rmListe().find(x=>x.k===k);if(!el||!it)return;rmSec=k;for(const g of $$('[data-rm]',el)){const s=g.dataset.rm===k;g.classList.toggle('sec',s);g.setAttribute('aria-pressed',s)}$('[data-rm-sp]',el).outerHTML=rmVitrin(it)}
/** Gövde her çizildiğinde: kullanıcı bir işaret seçene kadar vitrin işaretleri sırayla gezer (harita üstündeyken ve hareket azaltılmışken durur). */
function rmKur(kok){clearInterval(rmZ);const el=$('[data-rm-kok]',kok);if(!el||!rmOto||ucAz())return;
 rmZ=setInterval(()=>{if(!el.isConnected||!rmOto)return clearInterval(rmZ);if(document.hidden||el.matches(':hover')||el.contains(document.activeElement))return;const l=rmListe(),i=l.findIndex(x=>x.k===(rmSec||l[0].k));rmGoster(kok,l[(i+1)%l.length].k)},3800)}

function bolumH(b){const hs=g=>HER.filter(h=>h.g===g);let ic='';
 if(b.id==='socrates'){ic=`<ol class="an-soc">${hs(b.grup[0]).map((h,i)=>soruH(h,`<b class="an-harf">${HARF[i][0]}</b><i>${HARF[i][2]}${D.mod==='de'?`<small lang="de">${HARF_DE[i]}</small>`:`<small lang="en">${HARF[i][1]}</small>`}</i>`)).join('')}</ol>
  <fieldset class="an-agri"><legend>Ağrı şiddeti, üç ayrı durumda</legend>${[['ist','İstirahatte'],['har','Hareketle'],['gece','Gece']].map(([k,ad])=>`<label>${ad}<input type="range" min="0" max="10" step="1" value="${S.agri[k]??0}" data-agri="${k}"><output>${S.agri[k]??'–'}</output></label>`).join('')}</fieldset>`}
 else if(b.id==='bolge'){const g=b.grup.find(x=>x.id===S.bolge)||b.grup[0];
  ic=`<div class="an-bolge"><div class="an-fig"><svg viewBox="-4 -4 208 216" role="group" aria-label="Bölge seç">${siluet(0)}${siluet(100)}${b.grup.map(x=>{const[a,c]=YER[x.yer];return`<g class="an-n${x===g?' sec':''}" data-bolge="${x.id}" transform="translate(${a} ${c})"><title>${x.ad}</title><circle r="9" class="al"/><circle r="4.4"/></g>`}).join('')}</svg></div>
  <div><div class="an-bs" role="group" aria-label="Bölge">${b.grup.map(x=>`<button type="button" class="cip" data-bolge="${x.id}" aria-pressed="${x===g}">${x.ad}</button>`).join('')}</div><h3>${g.ad}</h3><ul class="an-l">${hs(g).map(h=>soruH(h)).join('')}</ul>
  <p class="satir"><a class="dg ikincil" href="#/poliklinik/${g.id}">${g.ad} hastası gör</a><a class="dg ikincil" href="#/bolge/${g.id}">Testlerine geç</a></p></div></div>`}
 else if(KART[b.id])ic=(b.id==='mekanizma'?ucgen(mekSay(S)):b.id==='romato'?rmHarita():'')+kartlarH(b);
 else ic=`<div class="an-grup${b.grup.length>1?' cok':''}">${b.grup.map(g=>{const var_=b.id==='bayrak'?hs(g).filter(h=>S.y[h.k]?.v==='var'):[];
   return`<section class="${var_.length?'alarm':''}">${b.grup.length>1?`<h3>${g.ad}</h3>`:''}${var_.length?`<p class="an-alarm${g.acil?' acil':''}" role="alert">${esc([...new Set(var_.map(h=>h.s[3]?.u||g.uyari))].join(' '))}</p>`:''}<ul class="an-l">${hs(g).map(h=>soruH(h)).join('')}</ul></section>`}).join('')}</div>`;
 const i=BOLUM.indexOf(b),son=BOLUM[i+1];
 return`<header><h2 tabindex="-1">${b.ad}</h2><p>${b.giris}</p></header>${ic}${b.son?`<p class="an-son">${b.son}</p>`:''}<footer class="an-ayak">${son?`<a class="dg" href="#/anamnez/${son.id}">Sıradaki: ${son.ad}</a>`:'<a class="dg" href="#/anamnez/vaka">Şimdi bir vakada dene</a>'}</footer>`}

function rehber(k,bid){oku();okuD();acikS=new Set();deAcik=new Set();const b=BOLUM.find(x=>x.id===bid)||BOLUM[0];let sec=PARMAK.find(p=>p.git===b.id)?.id||'yapi';
 k.innerHTML=`<div class="an"><section class="an-sahne"><div class="an-el" data-el></div><div class="an-bas"><h1>Beş parmak, beş soru</h1><p class="an-ozet">İyi bir anamnezin sonunda, elini hastaya koymadan bu beş soruyu büyük ölçüde yanıtlayabilmelisin. <b>Bir parmağa dokun:</b> ne anlama geldiği ve onu dolduran sorular açılır.</p><p class="an-eylem"><a class="dg an-ana" href="#/anamnez/vaka">Vakada çalış</a><button type="button" class="dg an-ik" data-yeni>Yeni hasta</button><button type="button" class="dg an-ik an-dm" data-demod aria-pressed="false" title="Sorular Almanca görünür; yanındaki TR düğmesi Türkçesini açar.">Almanca vizite</button></p></div><div class="an-pd" data-pd></div></section>
  <nav class="an-ray" aria-label="Anamnez bölümleri"><span class="an-mini" data-mini aria-hidden="true"></span><ol>${BOLUM.map(x=>`<li><a href="#/anamnez/${x.id}" ${x===b?'aria-current="page"':''}>${x.ad}<small data-say="${x.id}"></small></a></li>`).join('')}</ol></nav>
  <div class="an-iki"><article class="an-kagit" data-govde></article><div class="an-yan"><aside class="an-not" aria-label="Anamnez notu"><h2>Anamnez notu</h2><p class="kucuk">Yanıtladıkların buraya düzenli not olarak düşer. Yalnız bu cihazda durur; hasta adı yazma.</p><pre data-not></pre><button type="button" class="dg" data-kopya>Notu kopyala</button></aside><section class="an-hst" data-hst aria-label="Hastalıklar"></section></div></div></div>`;hastaKur($('[data-hst]',k),{besHtml});
 const govde=$('[data-govde]',k);
 const cevre=yaziliyor=>{const o=doluluk(S),pd=$('[data-pd]',k);$('[data-el]',k).innerHTML=elSvg(o,{tikla:true,sec,say:true});$('[data-mini]',k).innerHTML=elSvg(o,{yazi:false});
  const p=PARMAK.find(x=>x.id===sec);/* panelde yazılırken kutu yeniden çizilmez: odak kaybolmasın */
  if(yaziliyor)$('[data-ilk]',pd).innerHTML=ilkH(p,Math.round(o[p.id]*p.hedef),o[p.id]>=1);else pd.innerHTML=parmakH(p,o);
  for(const x of BOLUM){const h=HER.filter(y=>y.b===x),n=h.filter(y=>cevapli(S,y.k)).length;$(`[data-say="${x.id}"]`,k).textContent=n?`${n} yanıt`:''}
  const dm=$('[data-demod]',k);dm.setAttribute('aria-pressed',D.mod==='de');
  const m=notMetni(S);$('[data-not]',k).textContent=m||'Henüz yanıt yok. Bir soruyu aç ve hastanın yanıtına dokun.';$('[data-kopya]',k).disabled=!m};
 let alan=govde;const govdeCiz=()=>{govde.innerHTML=bolumH(b);ucKur(govde);rmKur(govde)},ciz=odak=>{govdeCiz();cevre();if(odak)$(odak,alan)?.focus({preventScroll:true})};
 const parmakSec=(id,klavye)=>{sec=id;cevre();if(klavye)$(`[data-el] [data-p="${id}"]`,k)?.focus();else $('[data-pd]',k).scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
 k.onclick=async e=>{const q=e.target.closest('.an-q'),li=e.target.closest('.an-s'),v=e.target.closest('[data-yn]'),p=e.target.closest('[data-el] [data-p]'),bo=e.target.closest('[data-bolge]');
  alan=e.target.closest('[data-pd]')||govde;const sp=e.target.closest('[data-parmak]');if(sp)return parmakSec(sp.dataset.parmak);
  if(p)return parmakSec(p.dataset.p);
  const ok=e.target.closest('[data-oku]');if(ok)return soyle(ok.dataset.oku,ok.dataset.alt);
  const ut=e.target.closest('[data-uc-t]'),uc=e.target.closest('[data-uc-c]');if(ut)return ucOdakla(govde,ut.dataset.ucT);if(e.target.closest('[data-uc-oyna]'))return ucOyna($('[data-uc-kok]',govde));
  if(uc){if($('[data-uc-kok]',govde).classList.contains('oyun'))return;const id=uc.dataset.ucC;ucCip(S,id);yazK();alan=govde;return ciz(`[data-uc-c="${id}"]`)}
  if(e.target.closest('[data-demod]')){D.mod=D.mod==='de'?'tr':'de';yazD();deAcik=new Set();alan=govde;ciz();return bildir(D.mod==='de'?'Almanca vizite açık: sorular Almanca, TR düğmesi Türkçesini gösterir.':'Türkçe sorular; DE düğmesi Almancasını gösterir.')}
  if(e.target.closest('[data-de]')){const id=li.dataset.k;deAcik.has(id)?deAcik.delete(id):deAcik.add(id);return ciz(`[data-k="${id}"] [data-de]`)}
  const rm=e.target.closest('[data-rm]');if(rm){rmOto=false;return rmGoster(govde,rm.dataset.rm)}
  const hz=e.target.closest('[data-hz]');if(hz){const id=hz.dataset.k||li.dataset.k;if(id.startsWith('romato.')){rmSec=id;rmOto=false}hizliYanit(S,id,hz.dataset.hz);yazK();return ciz(`[data-k="${id}"] [data-hz="${hz.dataset.hz}"]`)}
  if(e.target.closest('[data-ezber]')){D.ezber=!D.ezber;ezGor=new Set();yazD();alan=govde;ciz('[data-ezber]');return bildir(D.ezber?'Ezber modu: cümleler gizli. Önce kendin söyle, sonra satıra dokun.':'Ezber modu kapalı.')}
  const gt=e.target.closest('[data-git],[data-git-kart]');if(gt){const r=gt.dataset.git?$(`.an-hz[data-k="${gt.dataset.git}"]`,govde):$(`[data-kart="${gt.dataset.gitKart}"]`,govde);if(!r)return;r.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});r.classList.remove('parla');void r.offsetWidth;r.classList.add('parla');return}
  if(q&&D.ezber&&li.matches('.an-hz,.an-tz')&&!ezGor.has(li.dataset.k)&&!acikS.has(li.dataset.k)){ezGor.add(li.dataset.k);return ciz(`[data-k="${li.dataset.k}"] .an-q`)}
  if(q){const id=li.dataset.k;acikS.has(id)?acikS.delete(id):acikS.add(id);return ciz(`[data-k="${id}"] .an-q`)}
  if(v){const id=li.dataset.k,y=S.y[id]??={};yanitSec(id,y,+v.dataset.yn);yazK();ciz(`[data-k="${id}"] [data-yn="${v.dataset.yn}"]`);return}
  if(bo){S.bolge=bo.dataset.bolge;yazK();return ciz(`button[data-bolge="${S.bolge}"]`)}
  if(e.target.closest('[data-yeni]')){if(notMetni(S)&&!confirm('Defterdeki yanıtlar silinsin mi?'))return;S=bos();acikS=new Set();yazK();ciz();return cevre()}
  if(e.target.closest('[data-kopya]')){try{await navigator.clipboard.writeText(notMetni(S));bildir('Anamnez notu kopyalandı.')}catch{bildir('Kopyalanamadı. Metni seçip elle kopyala.')}}};
 k.onkeydown=e=>{const p=e.target.closest?.('[data-el] [data-p]'),ut=e.target.closest?.('[data-uc-t]'),rm=e.target.closest?.('[data-rm]');if((p||ut||rm)&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(rm){rmOto=false;rmGoster(govde,rm.dataset.rm);return $(`[data-rm="${rm.dataset.rm}"]`,govde)?.focus()}p?parmakSec(p.dataset.p,true):ucOdakla(govde,ut.dataset.ucT)}};
 k.oninput=e=>{const t=e.target;if(t.matches('[data-th]')){const li=t.closest('.an-s'),id=li.dataset.k;(S.y[id]??={}).t=t.dataset.dk!=null?(t.value?`${+t.value} dk`:''):t.value;li.classList.toggle('ok',cevapli(S,id));yazK();return cevre(true)}if(t.matches('[data-t]')){const li=t.closest('.an-s'),id=li.dataset.k;(S.y[id]??={}).t=t.value;acikS.add(id);li.classList.toggle('ok',cevapli(S,id));if(li.closest('[data-pd]'))govdeCiz()}else if(t.matches('[data-bsec]')){S.bolge=t.value;yazK();alan=$('[data-pd]',k);ciz('[data-bsec]');return}else if(t.matches('[data-agri]')){S.agri[t.dataset.agri]=+t.value;t.nextElementSibling.textContent=t.value}else return;yazK();cevre(!!t.closest('[data-pd]'))};
 ciz();cevre();const ak=$('.an-ray [aria-current]',k),ol=$('.an-ray ol',k);ol.scrollLeft=ak.offsetLeft-ol.offsetLeft-60;
 if(bid)requestAnimationFrame(()=>$('.an-ray',k)?.scrollIntoView({block:'start'}));}

// ---- vakada anamnez ----
const tAd=x=>T[x]?.ad||x;
/** Beş sorunun bu vakadaki yanıtı. Poliklinik değerlendirmesi de aynı listeyi gösterir. */
export function besYanit(b,s,p){const isl=p.anamnez.filter(a=>etiketle(a).parmak.includes('islev')),m=vakaMekanizma(`${b}/${s.id}`),y=p.bayrak;
 const ACIL={yok:'Sevk, ileri tetkik (günler içinde)',ayni_gun:'Sevk, aynı gün değerlendirme',acil:'Acil sevk'};
 return{yapi:esc(s.lokalizasyon.yapilar.join(', ')),mek:`<b>${m.m.map(x=>MEK[x][0]).join(' + ')}.</b> ${esc(m.n)}`,acil:`<b>${y.karar==='devam'?'Kırmızı bayrak yok, muayeneye devam.':ACIL[y.acil]+'.'}</b> ${esc(y.neden)}`,
  islev:isl.length?isl.slice(0,2).map(a=>`${esc(a.s)} <q>${esc(a.y)}</q>`).join('<br>'):'Bu dosyada işlev sorusu yok. Sen eklerdin: “Şikâyetiniz yüzünden günlük hayatta neyi yapamıyorsunuz?”',
  hedef:s.testler.filter(x=>p.bulgu[x]?.[0]!=='x').map(x=>esc(tAd(x))).join(', ')||'Bu hastada provokasyon testi yapılmaz; öncelik sevktir.'}}
export const besHtml=(b,s,p)=>{const y=besYanit(b,s,p);return`<ol class="an-bes">${PARMAK.map(x=>`<li><b>${x.ad}</b><span>${y[x.id]}</span></li>`).join('')}</ol>`};
export const mekSecim=(key,sec,ad='mek')=>{const m=vakaMekanizma(key),ok=m.m.includes(sec);return`<div class="an-mek"><div role="group" aria-label="Ağrı mekanizması">${Object.entries(MEK).map(([k,v])=>`<button type="button" class="an-mb${sec?(m.m.includes(k)?' dogru':k===sec?' yanlis':''):''}" data-${ad}="${k}" aria-pressed="${k===sec}" ${sec?'disabled':''}>${v[0]}<small>${v[1]}</small></button>`).join('')}</div>${sec?`<p class="an-mn" role="status"><b>${ok?'Doğru yön.':'Yeniden düşün.'}</b> ${m.m.map(x=>MEK[x][0]).join(' + ')}: ${esc(m.n)}</p>`:''}</div>`};

async function vaka(k,b,id){const git=async()=>{const x=SENARYO_BOLGE[Math.floor(Math.random()*SENARYO_BOLGE.length)],m=await import(`../data/senaryo-${x}.js`);return`#/anamnez/vaka/${x}/${m.SENARYO[Math.floor(Math.random()*m.SENARYO.length)].id}`};
 if(!SENARYO_BOLGE.includes(b)||!id){history.replaceState(null,'',await git());[,,,b,id]=location.hash.split('/')}
 const[sm,pm,ss]=await Promise.all([import(`../data/senaryo-${b}.js`),import(`../data/poliklinik-${b}.js`),import('../data/poliklinik-ses.js')]),n=sm.SENARYO.findIndex(x=>x.id===id),s=sm.SENARYO[n],p=pm.POLIKLINIK[id];
 if(!s||!p){k.innerHTML='<h1>Bu vaka bulunamadı</h1><a class="dg" href="#/anamnez/vaka">Başka vaka aç</a>';return}
 const key=`${b}/${id}`,kayit=ss.SES[key],ses=new Audio(),E=p.anamnez.map(etiketle),soc=BOLUM.find(x=>x.id==='socrates').grup[0].s;let acik=new Set(),bayrakA=false,mek=null,ac=new Set(),vde=new Set();okuD();
 const ciz=()=>{const y=besYanit(b,s,p),o={};PARMAK.forEach(x=>o[x.id]=ac.has(x.id)?1:0);
  const qa=l=>l.map(a=>`<div class="an-qa"><p>${esc(a.s)}</p><blockquote>${esc(a.y)}</blockquote></div>`).join('');
  k.innerHTML=`<div class="an an-v"><section class="an-sahne"><div class="an-el" data-el>${elSvg(o,{tikla:true})}</div><div class="an-bas"><p class="an-kim">${s.hasta.yas} yaş, ${s.hasta.cins==='K'?'kadın':'erkek'}, ${esc(s.hasta.meslek.toLocaleLowerCase('tr'))}. ${esc(BOLGEAD[b])}</p><h1 class="an-soz">“${esc(s.sikayet.soz)}”</h1><p class="an-eylem">${kayit?'<button type="button" class="dg an-ana" data-dinle>Hastayı dinle</button>':''}<button type="button" class="dg an-ik" data-baska>Başka vaka</button></p></div></section>
  <article class="an-kagit"><header><h2>SOCRATES ile sor</h2><p>Önce soruyu kendin kur, sonra harfe dokun: hastanın yanıtı açılır. Kesik çerçeveli harf bu görüşmede hiç sorulmamış.</p></header>
   <div class="an-harfler" role="group" aria-label="SOCRATES harfleri">${HARF.map((h,i)=>`<button type="button" data-h="${i}" aria-pressed="${acik.has(i)}" class="${E.some(e=>e.harf.includes(i))?'':'yok'}"><b>${h[0]}</b><small>${h[2]}</small></button>`).join('')}<button type="button" data-h="b" class="bay" aria-pressed="${bayrakA}"><b>!</b><small>Kırmızı bayraklar</small></button></div>
   <div class="an-acik" aria-live="polite">${[...acik].map(i=>{const l=p.anamnez.filter((_,j)=>E[j].harf.includes(i)),bl=bilgi(`socrates.0.${i}`);return`<section><h3 class="an-h3de">${HARF[i][2]}<small lang="de">${HARF_DE[i]}</small><button type="button" class="an-de" data-vde="${i}" aria-expanded="${vde.has(i)}" aria-label="Bu harfin sorusunu Almanca göster">DE</button></h3>${vde.has(i)?deH(`socrates.0.${i}`,de(`socrates.0.${i}`).de,false):''}<div class="an-kart an-kv"><p class="an-neden"><b>Neden soruyorum?</b>${esc(bl.neden)}</p><p class="an-kaz"><b>Kazanımım</b>${esc(bl.kazanim)}</p></div>${l.length?qa(l):`<p>Bu görüşmede sorulmamış. Sen sorardın: “${esc(soc[i][0])}”</p>`}</section>`}).join('')}${bayrakA?`<section><h3>Kırmızı bayrak taraması</h3>${qa(p.anamnez.filter(a=>a.bayrak))}</section>`:''}</div></article>
  <article class="an-kagit"><header><h2>Hangi mekanizma öndedir?</h2><p>Öyküye bakıp karar ver.</p></header>${mekSecim(key,mek)}</article>
  <article class="an-kagit"><header><h2>Beş soruyu yanıtla</h2><p>Her birini önce kendin söyle, sonra buradan ya da yukarıdaki elden parmağı aç. Beşini de açınca olası tanı görünür.</p></header><ol class="an-bes kapali">${PARMAK.map(x=>`<li><button type="button" data-ac="${x.id}" aria-expanded="${ac.has(x.id)}"><b>${x.ad}</b>${esc(x.s)}</button>${ac.has(x.id)?`<span>${y[x.id]}</span>`:''}</li>`).join('')}</ol>
   ${ac.size===5?`<p class="an-son">Olası tanı: <b>${esc(s.patoloji.olasi)}</b></p>`:''}<footer class="an-ayak"><a class="dg" href="#/poliklinik/${b}/${id}">Bu hastayı poliklinikte muayene et</a><a class="dg ikincil" href="#/senaryo/${b}/${n+1}">Şikâyetten teste</a><a class="dg ikincil" href="#/anamnez">Anamnez rehberi</a></footer></article></div>`};
 const yenile=q=>{ciz();$(q,k)?.focus({preventScroll:true})};
 k.onclick=async e=>{const t=q=>e.target.closest(q);let x;
  if(x=t('[data-el] [data-p]')){ac.add(x.dataset.p);yenile(`[data-ac="${x.dataset.p}"]`);return $(`[data-ac="${x.dataset.p}"]`,k).scrollIntoView({block:'center'})}
  if(x=t('[data-h]')){const h=x.dataset.h;if(h==='b')bayrakA=!bayrakA;else acik.has(+h)?acik.delete(+h):acik.add(+h);return yenile(`[data-h="${h}"]`)}
  if(x=t('[data-oku]'))return soyle(x.dataset.oku,x.dataset.alt);
  if(x=t('[data-vde]')){const i=+x.dataset.vde;vde.has(i)?vde.delete(i):vde.add(i);return yenile(`[data-vde="${i}"]`)}
  if(x=t('[data-mek]')){mek=x.dataset.mek;ciz();return}
  if(x=t('[data-ac]')){const a=x.dataset.ac;ac.has(a)?ac.delete(a):ac.add(a);return yenile(`[data-ac="${a}"]`)}
  if(t('[data-dinle]')){ses.src='assets/poliklinik/ses/'+kayit.f;return ses.play().catch(()=>bildir('Ses çalınamadı.'))}
  if(t('[data-baska]'))location.hash=await git()};
 k.onkeydown=e=>{const p=e.target.closest?.('[data-el] [data-p]');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();p.dispatchEvent(new MouseEvent('click',{bubbles:true}))}};
 ciz();return()=>{ses.pause();SS?.cancel()}}

export function anamnez(k,a,b,id){cssYukle('css/anamnez.css');return a==='vaka'?vaka(k,b,id):rehber(k,a)}
