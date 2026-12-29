// Pleksus dersleri (brakiyal, servikal, lomber, sakral): etkileşimli, sesli anatomi dersi. Motor tek: kur(el,V). Veri data/pleksus*.js, ağ mantığı js/pleksus-motor.js, sesler assets/pleksus*/ (tools/pleksus-ses.mjs).
// Dört kip: Anlatım (sesle birlikte kurulan şema), Keşfet (parçaya dokun: yolu ve kartı), Lezyon (kes: ne kaybolur), Sına (şemada göster).
// Anlatım bir video gibi oynar: bölümlü zaman çubuğu, 10 sn ileri/geri, hız, ses, tam ekran; klavye: boşluk/K, J/L, ok tuşları, M, F, virgül/nokta (hız), 0–9.
// Anlatımda bir sinire dokununca anlatım durur; dosyası olan sinirde (data/pleksus-dosya.js) ayrıntı penceresi açılır (js/pleksus-dosya.js).
import {BASAMAK,PARCA,BILGI,DIVIZYON,ANLATIM,SORU} from '../data/pleksus.js';import {DOSYA} from '../data/pleksus-dosya.js';
import {motor} from './pleksus-motor.js';
import {$,$$,esc,karis,oynatici} from './ortak.js';import {cssYukle} from './daktilo.js';

const KALIN={kok:18,trunkus:18,kord:18,divizyon:13,dal:15,yan:6};
const TIP0={kok:'Kök',trunkus:'Trunkus',divizyon:'Divizyon',kord:'Kord',dal:'Terminal dal',yan:'Yan dal'};
const d=p=>{if(p.yol)return p.yol;const[ax,ay]=p.a,[bx,by]=p.b,dx=bx-ax;
 if(p.tip==='yan')return`M${ax} ${ay} Q${ax+dx*.12} ${ay+(by-ay)*.62} ${bx} ${by}`;return`M${ax} ${ay} C${ax+dx*.5} ${ay} ${bx-dx*.5} ${by} ${bx} ${by}`};
const azHareket=matchMedia('(prefers-reduced-motion:reduce)');
const IK={oyna:'M8 5v14l11-7z',dur:'M7 5h4v14H7zM13 5h4v14h-4z',geri:'M11 7V3L5 8l6 5V9a5 5 0 1 1-5 5H4a7 7 0 1 0 7-7z',ileri:'M13 7V3l6 5-6 5V9a5 5 0 1 0 5 5h2a7 7 0 1 1-7-7z',once:'M6 5h2v14H6zM20 5v14l-10-7z',sonra:'M16 5h2v14h-2zM4 5v14l10-7z',
 ses:'M4 9h4l5-4v14l-5-4H4zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12',sus:'M4 9h4l5-4v14l-5-4H4zM16 9l5 6M21 9l-5 6',tam:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',kucul:'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5'};
const ik=a=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[a]}"/></svg>`,HIZLAR=[.5,.75,1,1.25,1.5,2];
const dk=t=>{t=Math.max(0,Math.round(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
/** Dersi el içine kurar. V: {BASAMAK,PARCA,BILGI,DIVIZYON,ANLATIM,SORU,DOSYA,AYAR,M}. Dönen işlev sesi durdurur ve dinleyicileri kaldırır. */
function kur(el,V,ac){cssYukle('css/pleksus.css');const{BASAMAK,PARCA,BILGI,DIVIZYON={},ANLATIM,SORU,DOSYA,AYAR}=V,{S,grup,uyeler,yollar,yukari,asagi,lezyon}=V.M,{AILE,RENK,HAZIR,ET={},OZEL={},GEN=1150}=AYAR,TIP={...TIP0,...AYAR.TIP},dosyaVar=g=>!!DOSYA[g];
 const kal=p=>OZEL[p.id]||KALIN[p.tip];
 const aile=id=>Object.keys(AILE).find(a=>AILE[a].includes(id))||'';
 const etiket=p=>{if(p.tip==='kok')return`<text class="pl-kok-et" data-g="${p.id}" x="46" y="${p.a[1]+7}" text-anchor="end">${p.id.toUpperCase()}</text>`;
  if(p.tip==='dal'&&grup(p.id)===p.id&&!p.et)return`<text class="pl-et pl-et-dal${dosyaVar(p.id)?' dosyali':''}" data-g="${p.id}" x="${p.b[0]+16}" y="${p.b[1]+5}">${esc(p.etAd||p.ad)}</text>`;
  const e=p.et||ET[p.id];return e?`<text class="pl-et${p.tip==='dal'?' pl-et-dal':''}${dosyaVar(grup(p.id))?' dosyali':''}" data-g="${grup(p.id)}" x="${e[0]}" y="${e[1]}" text-anchor="${e[2]}">${esc(e[3]||p.etAd||p.ad)}</text>`:''};
 const parcaSvg=p=>`<g class="pl-p t-${p.tip}${aile(p.id)?' r-'+aile(p.id):''}" data-p="${p.id}" data-g="${grup(p.id)}" tabindex="0" role="button" aria-label="${esc(p.ad+(p.ek?', '+p.ek:''))}"><title>${esc(p.ad+(p.ek?' ('+p.ek+')':''))}</title>
  <path class="pl-golge" d="${d(p)}" stroke-width="${kal(p)}"/><path class="pl-dis" pathLength="1" d="${d(p)}" stroke-width="${kal(p)+5}"/><path class="pl-ic" pathLength="1" d="${d(p)}" stroke-width="${kal(p)}"/>
  ${(p.dugum||[]).map(([x,y])=>`<circle class="pl-dugum" cx="${x}" cy="${y}" r="5"/>`).join('')}<path class="pl-dok" d="${d(p)}" stroke-width="${Math.max(26,kal(p)+10)}"/></g>`;
 const sahne=()=>`<svg class="pl-svg" viewBox="0 -40 ${GEN} 670" role="group" aria-label="${esc(AYAR.ad)} şeması. Parçalar düğmedir.">
  <defs><filter id="pl-isik" filterUnits="userSpaceOnUse" x="0" y="-40" width="${GEN}" height="670"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  <g class="pl-basamak">${BASAMAK.map(([t,ad,x0,x1],i)=>`<g data-basamak="${t}" tabindex="0" role="button" aria-label="${ad} basamağını göster"><rect x="${x0}" y="-34" width="${x1-x0}" height="656" rx="6"/><text x="${(x0+x1)/2}" y="-14" text-anchor="middle">${i+1}. ${ad}</text></g>${i?`<line x1="${x0}" y1="-4" x2="${x0}" y2="618"/>`:''}`).join('')}</g>
  <g class="pl-kat-arka">${PARCA.filter(p=>p.kat==='arka').map(parcaSvg).join('')}</g>
  <g class="pl-kat-on">${PARCA.filter(p=>p.kat!=='arka').map(parcaSvg).join('')}</g>
  ${AYAR.susle||''}<g class="pl-etiketler">${PARCA.map(etiket).join('')}<g class="pl-kisa"></g></g><g class="pl-akis"></g><g class="pl-isaret"></g></svg>`;
 const video=()=>`<div class="pl-video"><div class="pl-altyazi"><b></b><p></p></div>
  <div class="pl-cubuk" role="slider" tabindex="0" aria-label="Anlatımda konum" aria-valuemin="0" aria-valuenow="0">${ANLATIM.map((a,i)=>`<i data-seg="${i}"><u></u></i>`).join('')}<span class="pl-cubuk-ip" hidden></span></div>
  <div class="pl-dugmeler"><button type="button" data-pl="once" aria-label="Önceki bölüm" title="Önceki bölüm">${ik('once')}</button><button type="button" data-pl="g10" aria-label="10 saniye geri" title="10 sn geri (J)">${ik('geri')}</button>
   <button type="button" class="pl-oyna" data-pl="oyna" aria-label="Oynat" title="Oynat / duraklat (boşluk)">${ik('oyna')}</button>
   <button type="button" data-pl="i10" aria-label="10 saniye ileri" title="10 sn ileri (L)">${ik('ileri')}</button><button type="button" data-pl="sonra" aria-label="Sonraki bölüm" title="Sonraki bölüm">${ik('sonra')}</button>
   <span class="pl-sure">0:00 / 0:00</span><span class="pl-bolum"></span>
   <span class="pl-hiz-kap"><button type="button" class="pl-hiz" data-pl="hiz" aria-haspopup="true" aria-expanded="false" title="Oynatma hızı (virgül ve nokta)">1×</button><span class="pl-hiz-menu" hidden>${HIZLAR.map(h=>`<button type="button" data-pl-hiz="${h}">${h}×</button>`).join('')}</span></span>
   <button type="button" data-pl="sus" aria-label="Sesi kapat" aria-pressed="false" title="Ses (M)">${ik('ses')}</button><button type="button" data-pl="tam" aria-label="Tam ekran" title="Tam ekran (F)">${ik('tam')}</button></div></div>`;
 el.innerHTML=`<div class="pl" data-kip="anlat"><div class="pl-kipler" role="tablist" aria-label="Çalışma kipi">${[['anlat','Anlatım'],['kesfet','Keşfet'],['lezyon','Lezyon'],['sina','Sına']].map(([k,a])=>`<button type="button" role="tab" data-kip="${k}" aria-selected="${k==='anlat'}">${a}</button>`).join('')}</div>
 <div class="pl-govde"><div class="pl-sol"><div class="pl-sahne"><div class="pl-kaydir">${sahne()}</div><p class="pl-ipucu" aria-hidden="true"></p>${video()}</div><div class="pl-alt"></div></div><div class="pl-yan" aria-live="polite"></div></div></div>`;
 const kok=$('.pl',el),svg=$('.pl-svg',el),yan=$('.pl-yan',el),alt=$('.pl-alt',el),ipucu=$('.pl-ipucu',el),sahneEl=$('.pl-sahne',el),cubuk=$('.pl-cubuk',el),G=Object.fromEntries($$('.pl-p',svg).map(g=>[g.dataset.p,g])),ic=id=>$('.pl-ic',G[id]);
 const ses=new Audio;ses.preload='auto';let kip='anlat',adim=0,oynuyor=false,hata=false,sec=null,kesik=null,raf=0,akisRaf=0,saat=0,sanal=0,sureler={},bitti=false,soru=null,hiz=1,bekleyen=null,yazili=-1;
 fetch(AYAR.ses+'/dizin.json').then(r=>r.ok?r.json():{}).then(j=>{sureler=j;segAyar();altCiz();arayuz()}).catch(()=>{});
 // trunkus ve kord adları parçanın ortasına yazılır
 $('.pl-kisa',svg).innerHTML=PARCA.filter(p=>p.kisa).map(p=>{const e=ic(p.id),n=e.getPointAtLength(e.getTotalLength()/2);return`<text class="pl-ic-et" data-g="${p.id}" x="${n.x.toFixed(1)}" y="${(n.y+4.5).toFixed(1)}" text-anchor="middle">${p.kisa}</text>`}).join('');

 // ---- görünüm: hangi parça açık, hangisi yanık, hangisi kayıp ----
 const sinif=(ad,kume)=>{for(const id in G)G[id].classList.toggle(ad,kume.has(id));if(ad==='yanik')$$('[data-g]',$('.pl-etiketler',svg)).forEach(t=>t.classList.toggle('yanik',kume.has(t.dataset.g)||uyeler(t.dataset.g).some(x=>kume.has(x))))};
 const hepsi=()=>new Set(PARCA.map(p=>p.id)),bos=new Set;
 const yak=kume=>{sinif('yanik',kume);kok.classList.toggle('secim-var',kume.size>0)};
 const lezGoster=id=>{const L=id?lezyon(id):{parca:{}};sinif('kayip',new Set(Object.keys(L.parca).filter(k=>L.parca[k]==='tam')));sinif('kismi',new Set(Object.keys(L.parca).filter(k=>L.parca[k]==='kismi')));
  kok.classList.toggle('lezyon-var',!!id);const g=$('.pl-isaret',svg);if(!id)return g.innerHTML='';g.innerHTML=id.split('+').map(x=>{const e=ic(x),n=e.getPointAtLength(e.getTotalLength()*.5);
  return`<g class="pl-kes" transform="translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})"><circle r="17"/><path d="M-7 -7L7 7M7 -7L-7 7"/></g>`}).join('');return L};
 // ---- akış: seçilen sinire kökten giden lif yollarında ilerleyen noktalar ----
 const akisDur=()=>{cancelAnimationFrame(akisRaf);akisRaf=0;$('.pl-akis',svg).innerHTML=''};
 function akis(idler){akisDur();if(azHareket.matches||!idler.length)return;
  const yolar=idler.flatMap(id=>yollar(id)).map(y=>{const pr=y.map(x=>{const e=ic(x.id),L=e.getTotalLength();return{e,a:x.a*L,u:(x.b-x.a)*L}}).filter(x=>x.u>0);return{pr,L:pr.reduce((n,x)=>n+x.u,0)}});
  const g=$('.pl-akis',svg),nokta=[];yolar.forEach((y,i)=>{for(let k=0;k<2;k++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r',4);g.append(c);nokta.push({c,y,f:k/2+i*.07})}});
  const t0=performance.now();const ciz=t=>{for(const n of nokta){let s=(((t-t0)/1000*150)/n.y.L+n.f)%1*n.y.L;for(const p of n.y.pr){if(s<=p.u){const q=p.e.getPointAtLength(p.a+s);n.c.setAttribute('cx',q.x);n.c.setAttribute('cy',q.y);break}s-=p.u}}akisRaf=requestAnimationFrame(ciz)};akisRaf=requestAnimationFrame(ciz)}

 // ---- kartlar ----
 const satir=(a,b)=>b?`<dt>${a}</dt><dd>${esc(b)}</dd>`:'';
 const kokCip=l=>`<span class="pl-kokler">${l.map(k=>`<i>${k}</i>`).join('')}</span>`;
 function kart(id,{lez=true}={}){const p=S[id],g=grup(id),b=BILGI[g],ana=S[g];
  if(p.tip==='divizyon')return`<article class="pl-kart"><p class="pl-tur">${TIP[p.tip]}</p><h3>${esc(p.ad)}</h3>${kokCip(p.kok)}<p>${DIVIZYON[p.yon]}</p><p class="pl-not">${DIVIZYON.ortak}</p></article>`;
  return`<article class="pl-kart"><p class="pl-tur">${TIP[ana.tip]}</p><h3>${esc(ana.ad)}</h3>${ana.tr?`<p class="pl-tr">${esc(ana.tr)}</p>`:''}${kokCip(ana.kok)}<p>${esc(b.oz)}</p>
  ${dosyaVar(g)?`<button type="button" class="dg pl-dosya-d" data-pl-dosya="${g}">Sinir dosyasını aç</button>`:''}
  <dl>${satir('Kaslar',b.kas)}${satir('Duyu',b.duyu)}${satir('Lezyonda',b.lez)}${satir('Tipik neden',b.neden)}${satir('İpucu',b.ipucu)}</dl>${lez?`<button type="button" class="dg ikincil" data-pl-kes="${g}">Burada lezyon yap</button>`:''}</article>`}
 function lezKart(tam_id){const L=lezyon(tam_id),cok=tam_id.includes('+'),id=tam_id.split('+')[0],p=S[grup(id)],b=(!cok&&BILGI[id])||BILGI[p.id]||{},tam=L.sinir.filter(s=>s.tam),kis=L.sinir.filter(s=>!s.tam);
  const li=s=>`<li><button type="button" data-pl-sec="${s.g}"><b>${esc(s.ad)}</b><small>${s.tam?'bütün lifleri':s.kayip.join(', ')+' lifleri'} · ${esc(BILGI[s.g].kas)}</small></button></li>`,ad=cok?p.ad:S[id].ad+(S[id].ek&&S[id].tip!=='kok'?' ('+S[id].ek+')':'');
  return`<article class="pl-kart lez"><p class="pl-tur">Lezyon · ${TIP[S[id].tip]}</p><h3>${esc(b.klinik||ad+' kesisi')}</h3>${b.klinik?`<p class="pl-tr">${esc(ad)}</p>`:''}${kokCip(cok?[...new Set(tam_id.split('+').flatMap(x=>S[x].kok))]:S[id].kok)}
  <p>${esc(S[id].tip==='divizyon'?DIVIZYON.ortak:b.klinik?b.lez.replace(b.klinik+': ',''):b.lez)}</p>${b.neden?`<p class="pl-not"><b>Tipik neden:</b> ${esc(b.neden)}</p>`:''}
  ${tam.length?`<h4 class="tam">Tümüyle kaybedilen (${tam.length})</h4><ul class="pl-liste">${tam.map(li).join('')}</ul>`:''}${kis.length?`<h4 class="kis">Kısmen etkilenen (${kis.length})</h4><ul class="pl-liste">${kis.map(li).join('')}</ul>`:''}
  <p class="pl-not">Şemadaki kesi tam kesi sayılır. Gerçek yaralanmalar çoğu kez kısmidir ve birden çok düzeyi tutar.</p></article>`}

 // ---- anlatım: bölümler tek zaman çizgisinde ----
 const A=()=>ANLATIM[adim],sureAdim=i=>sureler[ANLATIM[i].id]?.sure||ANLATIM[i].t.length*.068,bas=i=>{let t=0;for(let k=0;k<i;k++)t+=sureAdim(k);return t},toplam=()=>bas(ANLATIM.length);
 const sure=()=>(ses.duration&&isFinite(ses.duration)&&!hata?ses.duration:0)||sureAdim(adim);
 const icSaat=()=>hata?(oynuyor?sanal+(performance.now()-saat)/1000*hiz:sanal):bekleyen??ses.currentTime;
 const konum=()=>bitti?toplam():bas(adim)+Math.min(icSaat(),sureAdim(adim));
 const coz=l=>l.flatMap(x=>x[0]==='@'?PARCA.filter(p=>p.tip===x.slice(1)).map(p=>p.id):x[0]==='!'?[]:[x]);
 const acikKume=n=>{if(ANLATIM[n].hepsi)return hepsi();const s=new Set;for(let i=0;i<n;i++)if(!ANLATIM[i].hepsi)for(const[,l]of ANLATIM[i].sira)coz(l).forEach(x=>s.add(x));return s};
 const zaman=a=>{const t=a.t.toLocaleLowerCase('tr');return a.sira.map(([k,l])=>[Math.max(0,t.indexOf(k.toLocaleLowerCase('tr'))/t.length-.02),l])};
 function kare(oran){const a=A(),acik=acikKume(adim);let son=null,lz=null;for(const[f,l]of zaman(a)){if(f>oran)break;coz(l).forEach(x=>acik.add(x));son=l;for(const x of l)if(x[0]==='!')lz=x.slice(1)||null}
  sinif('acik',acik);const y=new Set(son?coz(son):[]);(a.odak||[]).forEach(x=>y.add(x));if(lz){lezGoster(lz);yak(bos)}else{lezGoster(null);yak(son?y:bos)}}
 const segAyar=()=>$$('[data-seg]',cubuk).forEach((s,i)=>{s.style.flexGrow=sureAdim(i).toFixed(2)});
 /** Oynatıcının görünen her şeyi: düğme, süre, çubuk, altyazı, bölüm listesi. Her karede çağrılabilir; yalnız değişeni yazar. */
 function arayuz(){const g=konum(),T=toplam(),b=$('.pl-oyna',el);if(b.dataset.d!==String(oynuyor)){b.dataset.d=oynuyor;b.innerHTML=ik(oynuyor?'dur':'oyna');b.setAttribute('aria-label',oynuyor?'Duraklat':'Oynat')}
  $('.pl-sure',el).textContent=`${dk(g)} / ${dk(T)}`;cubuk.setAttribute('aria-valuemax',Math.round(T));cubuk.setAttribute('aria-valuenow',Math.round(g));cubuk.setAttribute('aria-valuetext',`${dk(g)}, ${A().ad}`);
  $$('[data-seg]',cubuk).forEach((s,i)=>{s.firstChild.style.width=(i<adim||bitti?100:i>adim?0:Math.min(100,icSaat()/sureAdim(i)*100)).toFixed(1)+'%'});
  if(yazili!==adim){yazili=adim;$('.pl-altyazi b',el).textContent=`${adim+1}. ${A().ad}`;$('.pl-altyazi p',el).textContent=A().t;$('.pl-bolum',el).textContent=A().ad;$$('[data-pl-adim]',alt).forEach(x=>+x.dataset.plAdim===adim?x.setAttribute('aria-current','step'):x.removeAttribute('aria-current'));if(kip==='anlat')yanCiz()}}
 const dongu=()=>{cancelAnimationFrame(raf);const ad=()=>{if(!oynuyor)return;const s=sure(),t=icSaat();kare(t/s);arayuz();if(hata&&t>=s+.4)return sonraki();raf=requestAnimationFrame(ad)};raf=requestAnimationFrame(ad)};
 /** Bölümü ve bölüm içi zamanı kurar (çalmaz). */
 function yukle(i,off=0){adim=Math.max(0,Math.min(ANLATIM.length-1,i));bitti=false;off=Math.max(0,Math.min(off,sureAdim(adim)-.05));sanal=off;saat=performance.now();const src=`${AYAR.ses}/${A().id}.mp3`;
  if(!ses.src.endsWith(src)){ses.src=src;ses.defaultPlaybackRate=ses.playbackRate=hiz;bekleyen=off}else{bekleyen=null;try{ses.currentTime=off}catch{bekleyen=off}}
  akisDur();kare(off/sureAdim(adim));arayuz()}
 ses.onloadedmetadata=()=>{if(bekleyen!=null){try{ses.currentTime=bekleyen}catch{}bekleyen=null}ses.playbackRate=hiz};
 function oynat(){if(kip!=='anlat')kipAyar('anlat');if(bitti)yukle(0);oynuyor=true;if(!oynatici.paused)oynatici.pause();saat=performance.now();
  if(!ses.getAttribute('src'))yukle(adim,sanal);if(!hata)ses.play().catch(()=>{hata=true;saat=performance.now()});if(!adim&&icSaat()<1)akis(AYAR.girisAkis);arayuz();dongu()}
 function dur(){if(hata&&oynuyor)sanal=icSaat();oynuyor=false;ses.pause();cancelAnimationFrame(raf);arayuz()}
 function git(i,cal=oynuyor){const o=cal;if(oynuyor)dur();yukle(i,0);if(o)oynat()}
 function sonraki(){if(adim>=ANLATIM.length-1){dur();bitti=true;kare(1);arayuz();return}const o=oynuyor;yukle(adim+1,0);if(o)oynat()}
 /** Bütün anlatım üzerinde saniyeye atlar. */
 function atla(g){g=Math.max(0,Math.min(toplam()-.1,g));let i=0;while(i<ANLATIM.length-1&&g>=bas(i+1))i++;const o=oynuyor;if(oynuyor)dur();yukle(i,g-bas(i));if(o)oynat()}
 const hizAyar=h=>{if(hata&&oynuyor){sanal=icSaat();saat=performance.now()}hiz=h;ses.defaultPlaybackRate=ses.playbackRate=h;$('.pl-hiz',el).textContent=h+'×';$$('[data-pl-hiz]',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.plHiz===h))};
 const hizMenu=ac=>{const m=$('.pl-hiz-menu',el);m.hidden=ac===undefined?!m.hidden:!ac;$('.pl-hiz',el).setAttribute('aria-expanded',!m.hidden)};
 const sus=()=>{ses.muted=!ses.muted;const b=$('[data-pl="sus"]',el);b.innerHTML=ik(ses.muted?'sus':'ses');b.setAttribute('aria-pressed',ses.muted);b.setAttribute('aria-label',ses.muted?'Sesi aç':'Sesi kapat')};
 const tamEkran=()=>document.fullscreenElement?document.exitFullscreen():sahneEl.requestFullscreen?.().then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{});
 matchMedia('(orientation:landscape) and (max-height:560px)').addEventListener('change',e=>e.matches&&sahneEl.isConnected&&!document.fullscreenElement&&sahneEl.scrollIntoView({block:'start'}));
 const tamDegisti=()=>{const t=document.fullscreenElement===sahneEl,b=$('[data-pl="tam"]',el);b.innerHTML=ik(t?'kucul':'tam');b.setAttribute('aria-label',t?'Tam ekrandan çık':'Tam ekran')};
 ses.onended=()=>{if(oynuyor)setTimeout(()=>oynuyor&&sonraki(),450)};ses.onerror=()=>{if(ses.getAttribute('src')&&!hata){hata=true;sanal=0;saat=performance.now()}};
 // zaman çubuğu: dokun ya da sürükle
 const cubukOran=e=>{const r=cubuk.getBoundingClientRect();return Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))};
 const cubukIp=e=>{const ip=$('.pl-cubuk-ip',cubuk),o=cubukOran(e),g=o*toplam();let i=0;while(i<ANLATIM.length-1&&g>=bas(i+1))i++;ip.hidden=false;ip.textContent=`${dk(g)} · ${ANLATIM[i].ad}`;ip.style.left=(Math.max(8,Math.min(92,o*100))).toFixed(1)+'%'};
 let surukle=false;cubuk.addEventListener('pointerdown',e=>{surukle=true;cubuk.setPointerCapture(e.pointerId);if(kip!=='anlat')kipAyar('anlat');atla(cubukOran(e)*toplam())});
 cubuk.addEventListener('pointermove',e=>{cubukIp(e);if(surukle)atla(cubukOran(e)*toplam())});cubuk.addEventListener('pointerup',()=>{surukle=false});cubuk.addEventListener('pointercancel',()=>{surukle=false});cubuk.addEventListener('pointerleave',()=>{$('.pl-cubuk-ip',cubuk).hidden=true});

 // ---- alt bölüm ve yan panel ----
 function altCiz(){if(kip==='anlat')alt.innerHTML=`<ol class="pl-adimlar">${ANLATIM.map((x,i)=>`<li><button type="button" data-pl-adim="${i}" ${i===adim?'aria-current="step"':''}><small>${dk(bas(i))}</small>${esc(x.ad)}</button></li>`).join('')}</ol>
   <p class="pl-yon">Anlatımı durdurup bir sinire dokun: yolu ve kartı açılır. Sinirlerde (terminal dallar ve bütün yan dallar) kasları, duyu alanını, testleri ve klinik önemi gösteren <b>sinir dosyası</b> açılır; ${AYAR.altNot}</p>`;
  else if(kip==='kesfet')alt.innerHTML=`<p class="pl-yon">Bir parçaya dokun: kökten o sinire giden yol yanar, kartı yanda açılır. Üstteki basamak adlarına dokunursan o basamağın bütün parçaları yanar.</p>`;
  else if(kip==='lezyon')alt.innerHTML=`<p class="pl-yon">Şemada kesmek istediğin yere dokun ya da hazır bir tablo seç:</p><div class="pl-hazir">${HAZIR.map(([id,ad])=>`<button type="button" class="cip" data-pl-kes="${id}" aria-pressed="${kesik===id}">${ad}</button>`).join('')}${kesik?'<button type="button" class="cip" data-pl-kes="">Kesiyi kaldır</button>':''}</div>`;
  else alt.innerHTML=''}
 function yanCiz(){if(kip==='anlat')yan.innerHTML=`<article class="pl-kart"><p class="pl-tur">Anlatım · ${esc(AYAR.ad)}</p><h3>${esc(A().ad)}</h3><p>Anlatım ilerledikçe şema parça parça kurulur. Video gibi kullan: çubuktan istediğin yere atla, hızı değiştir, tam ekran yap.</p>
   <dl>${AYAR.ozet.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}<dt>Renkler</dt><dd class="pl-renkler">${RENK.map(([a,t])=>`<span class="r-${a||'kok'}"><i></i>${t}</span>`).join('')}</dd><dt>Klavye</dt><dd>Boşluk: oynat ve durdur · J ve L: 10 sn · ok tuşları: 5 sn · virgül ve nokta: hız · M: ses · F: tam ekran</dd></dl></article>`;
  else if(kip==='kesfet')yan.innerHTML=sec?kart(sec):`<article class="pl-kart"><p class="pl-tur">Keşfet</p><h3>Bir parça seç</h3><p>${AYAR.kesfetNot} Seçtiğin sinirin hangi köklerden lif aldığını ve hangi yoldan geldiğini görürsün.</p></article>`;
  else if(kip==='lezyon')yan.innerHTML=kesik?lezKart(kesik):`<article class="pl-kart"><p class="pl-tur">Lezyon</p><h3>Bir yeri kes</h3><p>Kesinin distalindeki her şey söner: kırmızı parçalar bütün liflerini, turuncu parçalar liflerinin bir bölümünü kaybeder. Hangi kasların gittiği yanda listelenir.</p></article>`;
  else sinaCiz()}
 // ---- sınama ----
 function sinaBasla(){soru={l:karis(SORU).slice(0,8),i:0,dogru:0,yanlis:0,bitti:false,cevap:null};sinaCiz()}
 function sinaCiz(){if(!soru)return sinaBasla();const q=soru.l[soru.i];
  yan.innerHTML=soru.bitti?`<article class="pl-kart"><p class="pl-tur">Sına · sonuç</p><h3>${soru.dogru} / ${soru.l.length} ilk denemede doğru</h3><p>${soru.dogru>=7?'Pleksus elinin altında.':soru.dogru>=4?'İyi gidiyor; yanlış yaptıklarını Keşfet kipinde bir kez daha izle.':'Anlatımı baştan dinleyip yeniden dene.'}</p><button type="button" class="dg" data-pl="sina-yeni">Yeni tur</button></article>`
  :`<article class="pl-kart"><p class="pl-tur">Sına · ${soru.i+1} / ${soru.l.length}</p><h3>${esc(q.s)}</h3>${soru.cevap?`<p class="pl-sonuc ${soru.cevap}">${soru.cevap==='dogru'?'Doğru.':soru.cevap==='goster'?`<b>Cevap: ${esc(S[q.d]?.ad||q.d)}.</b>`:'Doğrusu şemada yanıyor.'} ${esc(q.n)}</p><button type="button" class="dg" data-pl="sina-ileri">${soru.i<soru.l.length-1?'Sonraki soru':'Sonucu gör'}</button>`:`<p class="pl-not">Yanıtı şemada göster${soru.yanlis?': bir hakkın daha var.':'.'}</p><button type="button" class="dg ikincil" data-pl="sina-goster">Cevabı göster</button>`}</article>`}
 function sinaTik(id){if(!soru||soru.bitti||soru.cevap)return;const q=soru.l[soru.i],g=grup(id),dogru=g===q.d||id===q.d;
  if(dogru){if(!soru.yanlis)soru.dogru++;soru.cevap='dogru';yak(yukari(q.d));akis(uyeler(q.d))}
  else{soru.yanlis++;G[id].classList.remove('yanlis');void G[id].getBoundingClientRect();G[id].classList.add('yanlis');if(soru.yanlis>=2){soru.cevap='yanlis';yak(yukari(q.d))}}sinaCiz()}

 // ---- kipler ve seçim ----
 function kipAyar(k){if(oynuyor)dur();kip=k;kok.dataset.kip=k;$$('.pl-kipler [data-kip]',el).forEach(b=>b.setAttribute('aria-selected',b.dataset.kip===k));akisDur();lezGoster(null);yak(bos);
  if(k==='anlat'){const ilk=!adim&&!icSaat()&&!bitti;kare(bitti?1:icSaat()/sureAdim(adim));if(ilk)sinif('acik',hepsi())}else sinif('acik',hepsi());
  if(k==='lezyon'&&kesik)lezGoster(kesik);if(k==='kesfet'&&sec)secim(sec,false);if(k==='sina')soru=null;
  ipucu.textContent={anlat:'',kesfet:'Dokun: yolu izle',lezyon:'Dokun: kes',sina:'Yanıtı şemada göster'}[k];altCiz();yanCiz();arayuz()}
 function secim(id,ciz=true){sec=id;const p=S[id],g=grup(id),uc=p.tip==='dal'||p.tip==='yan';const y=uc?yukari(g):new Set([...yukari(id),...asagi(id)]);yak(y);akis(uc?uyeler(g):[id]);if(ciz)yanCiz()}
 function kes(id){kesik=id||null;if(kip!=='lezyon')kipAyar('lezyon');else{lezGoster(kesik);altCiz();yanCiz()}}
 /** Sinir dosyası: anlatım durur, yol yanar, pencere açılır. Kapanınca anlatım kaldığı karede bekler. */
 async function dosya(g,tetik){const anlatimda=kip==='anlat';if(oynuyor)dur();if(anlatimda){sinif('acik',hepsi());lezGoster(null)}yak(yukari(g));akis(uyeler(g));
  const m=await import('./pleksus-dosya.js');m.dosyaAc(g,tetik,()=>{if(!el.isConnected)return;if(anlatimda&&kip==='anlat'){akisDur();const ilk=!adim&&!icSaat()&&!bitti;kare(bitti?1:icSaat()/sureAdim(adim));if(ilk)sinif('acik',hepsi())}},{DOSYA,sekil:AYAR.sekil,pleksus:AYAR.ad})}
 function tik(id,tetik){if(kip==='sina')return sinaTik(id);if(kip==='lezyon')return kes(kesik===id?null:id);if(kip==='anlat'){if(dosyaVar(grup(id)))return dosya(grup(id),tetik);kipAyar('kesfet')}secim(id)}
 const basamak=t=>{if(kip==='sina')return;if(kip!=='kesfet')kipAyar('kesfet');sec=null;akisDur();yak(new Set(PARCA.filter(p=>p.tip===t||t==='dal'&&p.tip==='yan').map(p=>p.id)));
  yan.innerHTML=`<article class="pl-kart"><p class="pl-tur">Basamak</p><h3>${BASAMAK.find(b=>b[0]===t)[1]}</h3><p>${AYAR.basamakMetin[t]}</p></article>`};

 const tikla=e=>{const q=s=>e.target.closest(s);let b;if(!q('.pl-hiz-kap'))hizMenu(false);
  if(b=q('.pl-kipler [data-kip]'))return kipAyar(b.dataset.kip);
  if(b=q('[data-pl-dosya]'))return dosya(b.dataset.plDosya,b);
  if(b=q('[data-pl-kes]'))return kes(b.dataset.plKes);
  if(b=q('[data-pl-sec]')){kipAyar('kesfet');return secim(b.dataset.plSec)}
  if(b=q('[data-pl-adim]'))return git(+b.dataset.plAdim,true);
  if(b=q('[data-pl-hiz]')){hizAyar(+b.dataset.plHiz);return hizMenu(false)}
  if(b=q('[data-pl]')){const k=b.dataset.pl;if(k==='oyna')return oynuyor?dur():oynat();if(k==='once')return icSaat()>3?git(adim):git(adim-1);if(k==='sonra')return adim<ANLATIM.length-1?git(adim+1):0;
   if(k==='g10')return atla(konum()-10);if(k==='i10')return atla(konum()+10);if(k==='hiz')return hizMenu();if(k==='sus')return sus();if(k==='tam')return tamEkran();if(k==='sina-yeni')return sinaBasla();if(k==='sina-goster'){const q=soru.l[soru.i];soru.cevap='goster';yak(yukari(q.d));akis(uyeler(q.d));return sinaCiz()}
   if(k==='sina-ileri'){yak(bos);akisDur();soru.cevap=null;soru.yanlis=0;if(++soru.i>=soru.l.length){soru.i=soru.l.length-1;soru.bitti=true}return sinaCiz()}}
  if(b=q('.pl-p'))return tik(b.dataset.p,b);if(b=q('[data-basamak]'))return basamak(b.dataset.basamak);
  if(b=q('.pl-etiketler [data-g]'))return tik(b.dataset.g,G[b.dataset.g])};
 // klavye: şemadaki düğmeler Enter/boşlukla; oynatıcı kısayolları anlatım kipinde, yazı alanı ve açık pencere dışında
 const tus=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const h=e.target;
  if((e.key==='Enter'||e.key===' ')&&h.matches?.('.pl-p,[data-basamak]')&&el.contains(h)){e.preventDefault();return tikla(e)}
  if(kip!=='anlat'||!el.isConnected||document.querySelector('.pd-ortu,.kvp-ortu:not([hidden]),.dp,dialog[open]')||h.matches?.('input,textarea,select,[contenteditable]')||(h!==document.body&&!el.contains(h))||(h.closest?.('button,a')&&(e.key===' '||e.key==='Enter')))return;
  const k=e.key.toLowerCase(),yap=f=>{e.preventDefault();f()};
  if(k===' '||k==='k')return yap(()=>oynuyor?dur():oynat());if(k==='j')return yap(()=>atla(konum()-10));if(k==='l')return yap(()=>atla(konum()+10));if(k==='arrowleft')return yap(()=>atla(konum()-5));if(k==='arrowright')return yap(()=>atla(konum()+5));
  if(k==='m')return yap(sus);if(k==='f')return yap(tamEkran);if(k===','||k==='<')return yap(()=>hizAyar(HIZLAR[Math.max(0,HIZLAR.indexOf(hiz)-1)]));if(k==='.'||k==='>')return yap(()=>hizAyar(HIZLAR[Math.min(HIZLAR.length-1,HIZLAR.indexOf(hiz)+1)]));
  if(/^[0-9]$/.test(k))return yap(()=>atla(toplam()*+k/10))};
 el.addEventListener('click',tikla);document.addEventListener('keydown',tus);document.addEventListener('fullscreenchange',tamDegisti);const gizli=()=>{if(document.hidden&&oynuyor)dur()};document.addEventListener('visibilitychange',gizli);
 segAyar();hizAyar(1);sinif('acik',hepsi());altCiz();yanCiz();arayuz();
 if(ac?.sec&&S[ac.sec]){kipAyar('kesfet');secim(ac.sec)} // başka sayfadan açılış: Keşfet kipinde o sinirin yolu yanar
 return()=>{dur();akisDur();ses.removeAttribute('src');import('./pleksus-dosya.js').then(m=>m.dosyaKapat()).catch(()=>{});if(document.fullscreenElement===sahneEl)document.exitFullscreen().catch(()=>{});
  el.removeEventListener('click',tikla);document.removeEventListener('keydown',tus);document.removeEventListener('fullscreenchange',tamDegisti);document.removeEventListener('visibilitychange',gizli)}}
// ---- dersler ----
const BRAKIYAL={BASAMAK,PARCA,BILGI,DIVIZYON,ANLATIM,SORU,DOSYA,M:motor(PARCA),AYAR:{ad:'Brakiyal pleksus',ses:'assets/pleksus',sekil:'kol',
 // Renk ailesi: divizyondan sonra lifler üç yola ayrılır; anlatımda ve seçimde her yol kendi renginde yanar (kökler ve trunkuslar sinir sarısı kalır).
 AILE:{arka:['sp','mp','ip','kp','ax','rad','usub','td','lsub'],lat:['sa','ma','kl','mk','medl','lp'],med:['ia','km','uln','medm','pm','mbc','mabc'],mdn:['med']},
 RENK:[['','Kökler ve trunkuslar'],['lat','Ön divizyon → lateral kord'],['med','Ön divizyon → medial kord'],['arka','Arka divizyonlar → posterior kord'],['mdn','N. medianus: iki kordun birleşimi']],
 HAZIR:[['ts','Erb felci'],['ti','Klumpke felci'],['kp','Posterior kord'],['kl','Lateral kord'],['km','Medial kord'],['c5','C5 kökü'],['t1','T1 kökü']],
 OZEL:{rad:19,medl:11,medm:11,ax:13,mk:13},ET:{usub:[584,386,'end','N. subscap. sup.'],td:[644,412,'middle'],lsub:[684,386,'start','N. subscap. inf.']},girisAkis:['ax','rad','mk','med','uln'],
 ozet:[['Beş basamak','Kökler → trunkuslar → divizyonlar → kordlar → dallar'],['Akılda kalsın','5 kök, 3 trunkus, 6 divizyon, 3 kord, 5 terminal dal.']],altNot:'kök, trunkus ve kordlarda kart yanda açılır.',kesfetNot:'Köklere, trunkuslara, kordlara ya da sinirlere dokun.',
 basamakMetin:{kok:'C5–T1 spinal sinirlerinin ön dalları. Ön ve orta skalen kasların arasından çıkar.',trunkus:'Üst (C5–C6), orta (C7) ve alt (C8–T1). Boynun arka üçgenindedir.',divizyon:DIVIZYON.ortak+' '+DIVIZYON.on+' '+DIVIZYON.arka,kord:'Lateral, posterior ve medial; adlarını aksiller artere göre konumlarından alırlar.',dal:'Beş terminal dal (aksiller, radial, muskulokutanöz, median, ulnar) ve yan dallar.'}}};
export const pleksusKur=(el,ac)=>kur(el,BRAKIYAL,ac);
// Öbür pleksusların verisi ders açılınca yüklenir: data/pleksus-<ad>.js (şema, kartlar, anlatım, sorular, AYAR) + data/pleksus-<ad>-dosya.js (sinir dosyaları)
const uzak=ad=>async(el,ac)=>{const[v,d]=await Promise.all([import(`../data/pleksus-${ad}.js`),import(`../data/pleksus-${ad}-dosya.js`)]);return el.isConnected?kur(el,{...v,DOSYA:d.DOSYA,M:motor(v.PARCA)},ac):()=>{}};
export const servikalKur=uzak('servikal'),lomberKur=uzak('lomber'),sakralKur=uzak('sakral');
/** Ad ile ders kurucusu: PLEKSUS.brakiyal(el,{sec:'ax'}) dersi o sinir seçili açar. */
export const PLEKSUS={brakiyal:pleksusKur,servikal:servikalKur,lomber:lomberKur,sakral:sakralKur};
