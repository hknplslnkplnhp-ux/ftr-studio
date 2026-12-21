// Pano = ana sayfa (#/pano). Fikir: "muayene paftası". Üstte koyu tahta: bugünün planı + kapıdaki hasta (Poliklinik);
// ortada araç şeridi; altta vücut paftası: figürdeki 11 nokta ve yanındaki bölge kartları birbirini vurgular.
// Ağır 3B yok; tek zamanlayıcı (hasta sözü daktilosu) dönen temizlik işleviyle durur.
import {TESTLER,T,BOLGE,HAZIR,bolgeTest} from '../data/testler.js';import {MINDMAP} from '../data/mindmap.js';import {SENARYO_BOLGE} from '../data/senaryo-kayit.js';import {VAKALAR} from '../data/vakalar.js';
import {$,$$,esc,karis} from './ortak.js';import {D,seviye,seviyeXp,vadesi,karisan} from './depo.js';import {siluet,YER} from './beden.js';import {MERKEZ} from './mindmap.js';

const KISA={bas:'Baş',servikal:'Boyun',omuz:'Omuz',dirsek:'Dirsek',el:'El',torakal:'Sırt',lomber:'Bel',si:'SİE',kalca:'Kalça',diz:'Diz',ayak:'Ayak'};
// bölge → [YER adı, etiket y'si (çakışmasın diye elle)]
const NOKTA={bas:['bas',9],omuz:['omuz_on',38],dirsek:['dirsek_yan',66],el:['el_bilegi',90],kalca:['kalca_on',113],diz:['diz_on',150],ayak:['ayak_bilegi',190],servikal:['boyun',28],torakal:['torakal',56],lomber:['lomber',80],si:['si',104]};
const SV=(d,c='')=>`<svg${c?` class="${c}"`:''} viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const ARAC=[['video','Videolar','gerçek muayene','M3 5h18v14H3zM10 9l5 3-5 3z'],['hafiza','Hafıza','simge ve metafor','M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z'],['noro','Nöroloji','güç, refleks, tonus','M2 12h4l3-7 4 14 3-7h6'],['vaka','Dedektif','','M10 4a6 6 0 1 0 0 12a6 6 0 0 0 0-12zM14.5 14.5L20 20'],['boss','Boss','vizit sınavı','M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5l-5.3 2.9 1.2-6-4.5-4.1 6-.7z'],['ilerleme','İlerleme','','M4 20V11M10 20V5M16 20v-7M2 20h20'],['ses','Sesler','sesli anlatım','M4 9h4l5-4v14l-5-4H4zM17 8.5a5 5 0 0 1 0 7'],['ayarlar','Ayarlar','yazı, yedek','M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4']];
const sonlar=()=>{try{return(JSON.parse(localStorage.getItem('ftr-son'))||[]).filter(x=>T[x])}catch{return[]}};
const halka=(r,p,c)=>`<circle class="${c}-iz" r="${r}"/><circle class="${c}" r="${r}" pathLength="100" stroke-dasharray="${Math.round(p*100)} 100" transform="rotate(-90)"/>`;

function harita(du){const n=([b,[yer,ly]])=>{const[x,y]=YER[yer],arka=x>100,lx=arka?207:-7,d=du[b];
  return`<a class="pn-n${d.v?' vade':''}" href="#/bolge/${b}" data-b="${b}"><title>${esc(d.ad)}: ${d.n}/${d.t} test çalışıldı${d.v?`, ${d.v} tekrar bekliyor`:''}</title><path class="pn-ip" d="M${x+(arka?6.5:-6.5)} ${y} L${lx+(arka?-3:3)} ${ly-1.5}"/><g transform="translate(${x} ${y})"><circle class="pn-zemin" r="7.4"/>${halka(5.6,d.n/d.t,'pn-h')}<circle class="pn-nok" r="2.7"/></g><text x="${lx}" y="${ly+2.5}" text-anchor="${arka?'start':'end'}">${KISA[b]}</text></a>`};
 return`<svg class="pn-beden" viewBox="-50 -6 300 222" role="group" aria-label="Vücut paftası: bölge seç">${siluet(0)}${siluet(100)}<text class="pn-yon" x="50" y="214" text-anchor="middle">ÖN</text><text class="pn-yon" x="150" y="214" text-anchor="middle">ARKA</text>${Object.entries(NOKTA).filter(([b])=>du[b]).map(n).join('')}</svg>`}

export function pano(k){const s=D(),v=vadesi().filter(i=>T[i]),sv=seviye(),xa=seviyeXp(sv),xb=seviyeXp(sv+1),ok=t=>s.ders[t.id]?.okundu,calisilan=TESTLER.filter(ok).length,yeni=!calisilan&&!s.xp;
 const sira=v[0]||TESTLER.find(t=>!ok(t))?.id||TESTLER[0].id,t=T[sira],kr=karisan().find(x=>x.cift.every(i=>T[i])),ka=kr?.cift||['neer','hawkins'].filter(x=>T[x]),son=sonlar().find(x=>x!==sira);
 const du={};for(const[b,ad]of BOLGE){if(!HAZIR.includes(b))continue;const l=bolgeTest(b);du[b]={ad,l,t:l.length,n:l.filter(ok).length,v:v.filter(i=>T[i].bolge===b).length,sonraki:(l.find(x=>v.includes(x.id))||l.find(x=>!ok(x))||l[0]).id}}
 const cozulen=Object.keys(s.vaka||{}).length,gun=new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'});
 const baslik=yeni?'İlk muayenene hazır mısın?':v.length?`${v.length} test tekrar bekliyor.`:calisilan===TESTLER.length?'Bütün testler çalışıldı. Sıra pekiştirmede.':'Bugün ne çalışıyoruz?';
 const plan=[[`#/test/${sira}`,v.length?'Tekrar et':ok(t)?'Yeniden bak':yeni?'İlk test':'Yeni test',t.ad,v.length?'aralıklı tekrarın günü geldi':du[t.bolge]?.ad||''],['#/poliklinik','Hasta gör','Poliklinikte bir muayene','şikâyetten muayene notuna, adım adım'],ka.length===2?[`#/kiyas/${ka.join('/')}`,'Ayırt et',`${T[ka[0]].ad} / ${T[ka[1]].ad}`,kr?`${kr.n} kez karıştırdın`:'en çok karışan ikili']:['#/boss','Sına','Boss Battle','vizit soruları']];
 const aracNot={vaka:`${cozulen}/${VAKALAR.length} vaka`,ilerleme:v.length?`${v.length} tekrar`:'rozetler, yanlışlar'};
 k.innerHTML=`<div class="pn">
 <section class="pn-ust" aria-label="Bugün">
  <div class="pn-bugun"><p class="pn-el">${esc(gun)}</p><h1>${baslik}</h1>
   <ol class="pn-plan">${plan.map(([h,e,b,n],i)=>`<li><a href="${h}"><i>${i+1}</i><span><em>${e}</em><b>${esc(b)}</b><small>${esc(n)}</small></span></a></li>`).join('')}</ol>
   <p class="pn-sev"><b>Seviye ${sv}</b><span class="pn-cub" style="--p:${Math.min(1,(s.xp-xa)/(xb-xa))}"></span><span>${s.xp} XP · ${calisilan}/${TESTLER.length} test</span>${son?`<a href="#/test/${son}">Kaldığın yer: ${esc(T[son].ad)} →</a>`:''}</p></div>
  <a class="pn-pol" href="#/poliklinik"><span class="pn-etk">Poliklinik <small>hekim simülasyonu</small></span>
   <span class="pn-kapi" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="32" cy="21" r="11"/><path d="M10 60 Q12 38 32 38 Q52 38 54 60"/></svg></span>
   <span class="pn-soz"><span class="pn-yaz" data-yaz>Hasta kapıda. Şikâyetini dinle, gerisini sen yürüt.</span></span><small class="pn-kim" data-kim>Sıradaki hasta</small>
   <span class="pn-adim">${['Öykü','Kırmızı bayrak','Bakı','Test seçimi','Yorum','Not'].map((a,i)=>`<span><i>${i+1}</i>${a}</span>`).join('')}</span>
   <b class="pn-git">Hastayı içeri al <i>→</i></b></a>
 </section>
 <nav class="pn-arac" aria-label="Bölümler">${ARAC.map(([r,ad,n,d])=>`<a href="#/${r}">${SV(d)}<b>${ad}</b><small>${aracNot[r]||n}</small></a>`).join('')}<button type="button" data-pn-ara title="Test, vaka ya da bölüm ara">${SV('M10 4a6 6 0 1 0 0 12a6 6 0 0 0 0-12zM14.5 14.5L20 20M7.5 10h5')}<b>Ara</b><small>test, vaka</small></button></nav>
 <section class="pn-pafta" aria-labelledby="pn-pb"><header><h2 id="pn-pb">Vücut paftası</h2><p>Figürde bir noktaya ya da bölge kartına dokun. Halka, o bölgede çalıştığın testleri gösterir.</p></header>
  <div class="pn-pg"><div class="pn-fig">${harita(du)}</div>
  <div class="pn-kart">${Object.entries(du).map(([b,d])=>`<article class="pn-b${d.v?' vade':''}" data-b="${b}"><a class="pn-b-ust" href="#/bolge/${b}"><svg class="pn-glif" viewBox="0 0 120 120" aria-hidden="true"><g transform="translate(60 60)">${halka(55,d.n/d.t,'pn-gh')}</g><g class="pn-gi">${MERKEZ[b]||''}</g></svg><span><b>${esc(d.ad)}</b><small>${d.n}/${d.t} test${d.v?` · <mark>${d.v} tekrar</mark>`:''}</small></span></a><p><a href="#/test/${d.sonraki}" title="${esc(T[d.sonraki].ad)}">3B ders</a>${MINDMAP[b]?`<a href="#/mindmap/${b}">Mindmap</a>`:''}${SENARYO_BOLGE.includes(b)?`<a href="#/senaryo/${b}">Şikâyetten teste</a>`:''}<a href="#/kiyas/${d.l[0].id}">Kıyas</a></p></article>`).join('')}</div></div>
 </section>
 <p class="pn-ilke">Tek bir test tanı koydurmaz: öykü, hareket açıklığı, güç, nörolojik muayene ve komşu bölgeler birlikte okunur.</p></div>`;
 // figür ↔ kart eşlemesi
 const kok=$('.pn',k),sec=b=>{$$('[data-b].sec',kok).forEach(e=>e.classList.remove('sec'));if(b)$$(`[data-b="${b}"]`,kok).forEach(e=>e.classList.add('sec'))};
 const uzeri=e=>sec(e.target.closest?.('[data-b]')?.dataset.b);kok.addEventListener('pointerover',uzeri);kok.addEventListener('focusin',uzeri);
 $('[data-pn-ara]',k).onclick=()=>{location.hash='#/ara';setTimeout(()=>{const a=$('#ara');a?.focus();a?.select()},0)};
 // kapıdaki hasta: senaryolardan gerçek bir şikâyet sözü, daktilo gibi yazılır (hareket azaltılmışsa düz)
 let dur=false,zam=0;const yaz=$('[data-yaz]',k),kim=$('[data-kim]',k),sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
 (async()=>{const hav=[];for(const b of karis([...SENARYO_BOLGE]).slice(0,3)){try{const m=await import(`../data/senaryo-${b}.js`);hav.push(...karis(m.SENARYO.filter(x=>x.sikayet?.soz&&x.sikayet.soz.length<150)).slice(0,2).map(x=>[b,x]))}catch{}}
  if(dur||!hav.length)return;karis(hav);let i=0;const goster=()=>{if(dur)return;const[b,x]=hav[i++%hav.length],soz=x.sikayet.soz,h=x.hasta||{};kim.textContent=[h.yas&&h.yas+' yaş',h.cins==='K'?'kadın':h.cins==='E'?'erkek':'',h.meslek&&String(h.meslek).toLocaleLowerCase('tr')].filter(Boolean).join(' · ')+' · '+(KISA[b]||b).toLocaleLowerCase('tr');
   if(sakin){yaz.textContent='«'+soz+'»';zam=setTimeout(goster,9000);return}let n=0;yaz.classList.add('yaziyor');const tik=()=>{if(dur)return;yaz.textContent='«'+soz.slice(0,++n)+(n>=soz.length?'»':'');if(n<soz.length)zam=setTimeout(tik,26+Math.random()*30);else{yaz.classList.remove('yaziyor');zam=setTimeout(goster,6500)}};tik()};zam=setTimeout(goster,700)})();
 return()=>{dur=true;clearTimeout(zam)}}
