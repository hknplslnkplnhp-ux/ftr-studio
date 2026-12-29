// Yatış: #/yatis. Serviste yatan hastalıklar ve her birinin anamnezden tedaviye derin anlatımı. (Eski "Klinik dedektif"in yerini aldı.)
//  #/yatis              yatan hastalıklar (oda, yatak, hoca notuyla), sırada bekleyenler, arşiv
//  #/yatis/<id>         anlatım: derin sürüm (data/yatis-<id>.js) → yoksa cihazdaki taslak → yoksa konu kartından kısa sürüm
//  #/yatis/yeni/<tanı>  kartı olmayan tanı: Claude istemi + taslak içe aktarma
// Tasarım dili Auslander "Claudia" stilinden (stil-claudia.css): siyah zemin, tek kil rengi vurgu, DINish Cn (başlık) · Heros (metin) · Plex Mono (etiket).
// Hasta notları (oda, yatak, hoca harfi, baş harf) yalnız cihazdaki Oda kaydından okunur.
import {bagDom} from './bag.js';import * as Y from './yatis-motor.js';import * as O from './oda-motor.js';import * as M from './konu-motor.js';import {VAR,yukle} from '../data/yatis.js';import {KONU as TEMEL,KARSI} from '../data/konu.js';
import {MUFREDAT,ATLANMAZ,ONCELIK,SINIFAD,bul} from '../data/mufredat.js';import {D,kaydet,odul} from './depo.js';import {$,$$,esc,bildir} from './ortak.js';import {cssYukle} from './daktilo.js';import {BOLGEAD} from '../data/testler.js';

const S=()=>{const d=D();if(!d.yatis||!d.yatis.__ok){d.yatis=Y.onarDurum(d.yatis);Object.defineProperty(d.yatis,'__ok',{value:true,enumerable:false})}return d.yatis};
const KD=()=>M.onarDurum(D().konu),HEPSI=()=>({...KD().taslak,...TEMEL}),B=Y.bicim,iki=n=>String(n).padStart(2,'0');
const blokSay=a=>a.bolum.reduce((t,s)=>t+s.blok.length,0);
/** Anlatımın kaynağı: derin dosya → cihazdaki taslak → konu kartından kısa sürüm. */
async function getir(id){const derin=await yukle(id).catch(()=>null);if(derin&&!Y.dogrula(derin).length)return derin;const t=S().taslak[id];if(t&&!Y.dogrula(t).length)return t;const k=HEPSI()[id];return k?Y.karttan(k):null}
const tur=(id,d)=>VAR.includes(id)?'derin':d.taslak[id]?'taslak':HEPSI()[id]?'kisa':'yok';
const TURAD={derin:'Derin anlatım',taslak:'Taslak · doğrulanmadı',kisa:'Kısa sürüm · derini sırada',yok:'Anlatım yok'};

// ================= blok çizimi =================
const bas=b=>b.b?`<h3 class="yt-mono">${esc(b.b)}</h3>`:'';
const CIZ={
 tez:b=>`<p class="yt-tezb">${B(b.m)}</p>`,
 p:b=>`<p class="yt-p">${B(b.m)}</p>`,
 liste:b=>`<div class="yt-k">${bas(b)}<ul class="yt-liste">${b.m.map(x=>`<li>${B(x)}</li>`).join('')}</ul></div>`,
 adim:b=>`<div class="yt-k">${bas(b)}<ol class="yt-adim">${b.m.map(([a,c])=>`<li><strong>${B(a)}</strong><span>${B(c)}</span></li>`).join('')}</ol></div>`,
 sor:b=>`<div class="yt-k">${bas(b)}<dl class="yt-sor">${b.m.map(([s,n])=>`<div><dt>${B(s)}</dt><dd><i class="yt-mono">çünkü</i>${B(n)}</dd></div>`).join('')}</dl></div>`,
 bulgu:b=>`<div class="yt-k">${bas(b)}<dl class="yt-bulgu">${b.m.map(([x,y])=>`<div><dt>${B(x)}</dt><dd>${B(y)}</dd></div>`).join('')}</dl></div>`,
 karar:b=>`<div class="yt-k">${bas(b)}<dl class="yt-karar">${b.m.map(([x,y])=>`<div><dt><i class="yt-mono">eğer</i>${B(x)}</dt><dd><i class="yt-mono">o halde</i>${B(y)}</dd></div>`).join('')}</dl></div>`,
 tablo:b=>`<div class="yt-k">${bas(b)}<div class="yt-tablo-kap"><table class="yt-tablo"><thead><tr>${b.sutun.map(x=>`<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${b.satir.map(r=>`<tr>${r.map((c,i)=>i?`<td>${B(c)}</td>`:`<th scope="row">${B(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div></div>`,
 olcek:b=>`<div class="yt-k"><h3 class="yt-mono">${esc(b.ad)}</h3><ol class="yt-olcek">${b.m.map(([d,t])=>`<li><b>${esc(d)}</b><span>${B(t)}</span></li>`).join('')}</ol></div>`,
 ilac:b=>`<div class="yt-k">${bas(b)}<div class="yt-ilac">${b.m.map(([a,e,d])=>`<div><strong>${B(a)}</strong><span>${B(e)}</span><em><i class="yt-mono">dikkat</i>${B(d)}</em></div>`).join('')}</div></div>`,
 uyari:b=>`<aside class="yt-uyari"><h3 class="yt-mono">${esc(b.b||'Atlama')}</h3><ul>${b.m.map(x=>`<li>${B(x)}</li>`).join('')}</ul></aside>`,
 hata:b=>`<aside class="yt-hata"><h3 class="yt-mono">${esc(b.b||'Sık hata')}</h3><ul>${b.m.map(x=>`<li>${B(x)}</li>`).join('')}</ul></aside>`,
 inci:b=>`<blockquote class="yt-inci"><span class="yt-mono">Klinik inci</span><p>${B(b.m)}</p></blockquote>`,
 kendin:b=>`<details class="yt-kendin"><summary>${B(b.s)}<i class="yt-mono">yanıtı göster</i></summary><p>${B(b.c)}</p></details>`};

// ================= yazı hareketi =================
// Sözcükler tek tek sarılır (mark/b korunur); görünür olunca .gor eklenir, gerisini css/yatis.css yapar. Hareket azaltma açıksa hepsi baştan görünür.
function sozcukle(el){let n=0;const yuru=d=>{for(const c of[...d.childNodes]){if(c.nodeType===3){const f=document.createDocumentFragment();for(const p of c.textContent.split(/(\s+)/)){if(!p)continue;if(/^\s+$/.test(p)){f.append(p);continue}const w=document.createElement('span');w.className='w';w.style.setProperty('--i',n++);w.textContent=p;f.append(w)}c.replaceWith(f)}else if(c.nodeType===1)yuru(c)}};yuru(el);el.classList.add('yt-an')}
function tabela(el){const son=el?.textContent||'';if(!/^\d+$/.test(son))return;let n=0;const t=setInterval(()=>{el.textContent=n++<7?String(Math.floor(Math.random()*90)+10).slice(0,son.length).padStart(son.length,'0'):son;if(n>7)clearInterval(t)},48)}
function canlandir(k){$$('.yt-kapak h1,.yt-bh h2,.yt-tezb',k).forEach(sozcukle);$$('.yt-bloklar>*',k).forEach(b=>{$$('mark',b).forEach((m,i)=>m.style.setProperty('--m',i));$$('.yt-olcek li b',b).forEach((x,i)=>x.style.setProperty('--s',i))});
 const hedef=$$('.yt-kapak,.yt-bh,.yt-bloklar>*,.yt-an',k);if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver'in window)){hedef.forEach(e=>e.classList.add('gor'));return()=>{}}
 const g=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){e.target.classList.add('gor');g.unobserve(e.target);if(e.target.classList.contains('yt-bh'))tabela($('.yt-no',e.target))}},{root:document.getElementById('is'),rootMargin:'0px 0px -10% 0px'});hedef.forEach(e=>g.observe(e));return()=>g.disconnect()}

// ================= ana sayfa =================
function liste(k){const d=S(),H=HEPSI(),ol=O.odalar(O.onarOda(D().oda)),yt=Y.yatanlar(ol,H),hasta=yt.reduce((t,x)=>t+x.not.length,0);
 for(const x of yt)if(x.id)d.gecmis[x.id]=Date.now();kaydet(true);
 const tarih=new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
 const satir=(x,i)=>{const t=x.id?tur(x.id,d):(Object.values(d.taslak).find(a=>O.sade(a.ad).includes(O.sade(x.ad))||O.sade(x.ad).includes(O.sade(a.ad)))?'taslak':'yok'),ts=t==='taslak'&&!x.id?Object.values(d.taslak).find(a=>O.sade(a.ad).includes(O.sade(x.ad))||O.sade(x.ad).includes(O.sade(a.ad))):null,
   yol=x.id?`#/yatis/${x.id}`:ts?`#/yatis/${ts.id}`:`#/yatis/yeni/${encodeURIComponent(x.ad)}`,ok=(d.ok[x.id||ts?.id]||[]).length;
  return`<li class="yt-satir t-${t}"><a href="${yol}"><span class="yt-mono yt-sno">${iki(i+1)}</span><span class="yt-sad">${esc(x.ad)}</span><span class="yt-snot">${x.not.map(n=>`<span class="yt-mono">${esc(Y.notMetni(n))}</span>`).join('')}</span><span class="yt-mono yt-stur">${(m=>m?m.sinif+' · ':'')(x.id?[...ATLANMAZ,...MUFREDAT].find(e=>e.konu===x.id):bul(x.ad))}${TURAD[t]}${ok?` · ${ok} bölüm okundu`:''}</span></a></li>`};
 const sn=x=>{const i=ONCELIK.findIndex(e=>x.id?e.konu===x.id:e===bul(x.ad));return i<0?999:i};
 const sirada=yt.filter(x=>!x.id||tur(x.id,d)!=='derin').sort((a,b)=>sn(a)-sn(b)),arsiv=VAR.filter(id=>TEMEL[id]&&!yt.some(x=>x.id===id)).sort((a,b)=>(d.gecmis[b]||0)-(d.gecmis[a]||0));
 // müfredat kapsamı: her satırın durumu (derin anlatım / yalnız kart / yok)
 const durum=e=>e.konu&&VAR.includes(e.konu)?'derin':e.konu&&H[e.konu]?'kisa':Object.values(d.taslak).some(a=>O.sade(a.ad)===O.sade(e.ad))?'taslak':'yok',mYol=e=>durum(e)==='yok'?`#/yatis/yeni/${encodeURIComponent(e.ad)}`:durum(e)==='taslak'?`#/yatis/${Object.values(d.taslak).find(a=>O.sade(a.ad)===O.sade(e.ad)).id}`:`#/yatis/${e.konu}`;
 const derinSay=MUFREDAT.filter(e=>durum(e)==='derin').length,kartSay=MUFREDAT.filter(e=>durum(e)==='kisa').length,gorulen=new Set,yazilacak=ONCELIK.filter(e=>{if(durum(e)==='derin')return false;const a=e.konu||e.id;if(gorulen.has(a))return false;gorulen.add(a);return true}).slice(0,10);
 const grup=sn=>{const l=(sn==='A'?ATLANMAZ:MUFREDAT).filter(e=>e.sinif===sn);return`<details class="yt-mgrup" ${sn==='A'||sn==='P1'?'open':''}><summary><b>${sn==='A'?'!':sn}</b><span>${SINIFAD[sn]}</span><i class="yt-mono">${l.filter(e=>durum(e)==='derin').length} / ${l.length} derin</i></summary><ol>${l.map(e=>`<li class="m-${durum(e)}"><a href="${mYol(e)}"><span class="yt-mono">${sn==='A'?'':iki(e.sira)}</span>${esc(e.ad)}</a></li>`).join('')}</ol></details>`};
 k.innerHTML=`<div class="yt yt-ana">
 <header class="yt-kapak"><p class="yt-mono yt-ust"><span>Yatış</span><i></i><span>${tarih}</span></p><h1>Yatan hastalıklar</h1>
  <p class="yt-tez">Serviste kim hangi hastalıkla yatıyorsa, o hastalığın anamnezden tedaviye anlatımı burada. Oda’ya tanı girdikçe liste dolar.</p>
  <p class="yt-mono yt-meta"><span>${hasta} hasta</span><span>${yt.length} hastalık</span><span>${yt.filter(x=>x.id&&tur(x.id,d)==='derin').length} derin anlatım</span><a href="#/oda">Oda’ya git</a></p></header>
 ${yt.length?`<ol class="yt-satirlar">${yt.map(satir).join('')}</ol>`:`<div class="yt-bos"><p>Serviste tanısı girilmiş hasta yok.</p><a class="yt-dugme" href="#/oda">Oda’da hastalık gir</a></div>`}
 ${sirada.length?`<section class="yt-b"><header class="yt-bh"><span class="yt-mono yt-no">+</span><h2>Sırada</h2><p class="yt-soru">Bu hastalıkların derin anlatımı henüz yazılmadı. Yeni Claude oturumunda “Yatış sırasındakileri yaz” demen yeterli; ya da istemi kopyalayıp yanıtı buraya yapıştır.</p></header>
  <ul class="yt-sira">${sirada.map(x=>`<li><span>${esc(x.ad)}</span><button type="button" class="yt-dugme ince" data-istem="${esc(x.ad)}">İstemi kopyala</button></li>`).join('')}</ul>
  <form class="yt-form" data-taslak><label class="yt-mono" for="yt-j">Claude’un yanıtını yapıştır</label><textarea id="yt-j" name="j" rows="4" required placeholder='{"id":"…","ad":"…","bolum":[…]}'></textarea><button class="yt-dugme">Taslak anlatımı ekle</button><p class="yt-hata-m" role="alert" hidden></p></form></section>`:''}
 <section class="yt-b"><header class="yt-bh"><span class="yt-mono yt-no">200</span><h2>Müfredat</h2><p class="yt-soru">150 genel FTR ve 50 romatoloji konusu, senin verdiğin öncelikle. ${derinSay} konunun derin anlatımı, ${kartSay} konunun yalnız kartı var. Dolu kare derin anlatım, yarım kare kısa sürüm, boş kare henüz yok.</p></header>
  <div class="yt-k"><h3 class="yt-mono">Yazılacak sıradaki on konu</h3><ol class="yt-yazilacak">${yazilacak.map(e=>`<li><a href="${mYol(e)}"><b>${e.sinif==='A'?'!':e.sinif}</b>${esc(e.ad)}</a></li>`).join('')}</ol></div>
  <div class="yt-mufredat">${['A','P1','R1','P2','R2','P3','R3','P4','R4'].map(grup).join('')}</div></section>
 <section class="yt-b"><header class="yt-bh"><span class="yt-mono yt-no">∎</span><h2>Arşiv</h2><p class="yt-soru">Şu an yatan hastası olmayan, anlatımı hazır hastalıklar. Daha önce yatanlar üstte.</p></header>
  <ul class="yt-arsiv">${arsiv.map(id=>`<li><a href="#/yatis/${id}">${esc(TEMEL[id].ad)}${d.gecmis[id]?'<i class="yt-mono">daha önce yattı</i>':''}</a></li>`).join('')}${Object.values(d.taslak).filter(t=>!yt.some(x=>x.id===t.id)).map(t=>`<li><a href="#/yatis/${esc(t.id)}">${esc(t.ad)}<i class="yt-mono">taslak</i></a><button type="button" class="yt-dugme ince" data-tsil="${esc(t.id)}">Sil</button></li>`).join('')}</ul></section>
 <p class="yt-dip yt-mono">Genel klinik bilgi · hekim kontrolü bekliyor · ilaç dozu ve sayısal eşik içermez</p></div>`;
 liste.dur?.();liste.dur=canlandir(k);
 k.onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.istem){const m=Y.istem(b.dataset.istem);try{await navigator.clipboard.writeText(m);bildir('İstem kopyalandı. Claude’a yapıştır.')}catch{const j=$('#yt-j',k);j.value=m;j.select();bildir('Kopyalanamadı; istem kutuda, oradan kopyala.')}}
  if(b.dataset.tsil){delete S().taslak[b.dataset.tsil];kaydet();liste(k)}};
 k.onsubmit=e=>{const f=e.target.closest('[data-taslak]');if(!f)return;e.preventDefault();const h=$('.yt-hata-m',f);try{const a=Y.taslakOku(f.j.value);S().taslak[a.id]=a;kaydet();bildir('Taslak anlatım eklendi.');location.hash='#/yatis/'+a.id}catch(x){h.hidden=false;h.textContent=x.message}}}

// ================= kartı olmayan tanı =================
function yeni(k,ad){k.innerHTML=`<div class="yt yt-ana"><header class="yt-kapak"><p class="yt-mono yt-ust"><a href="#/yatis">Yatış</a><i></i><span>Anlatım yok</span></p><h1>${esc(ad)}</h1>
 <p class="yt-tez">Bu tanının kütüphanede kartı da anlatımı da yok. İstemi kopyalayıp Claude’a sor, yanıtı aşağıya yapıştır: taslak olarak eklenir. Doğrulanmış sürümü yeni oturumda yazılır.</p></header>
 <form class="yt-form" data-taslak><button type="button" class="yt-dugme" data-istem="${esc(ad)}">İstemi kopyala</button><label class="yt-mono" for="yt-j">Claude’un yanıtını yapıştır</label><textarea id="yt-j" name="j" rows="6" required></textarea><button class="yt-dugme">Taslak anlatımı ekle</button><p class="yt-hata-m" role="alert" hidden></p></form></div>`;
 k.onclick=async e=>{const b=e.target.closest('[data-istem]');if(!b)return;const m=Y.istem(ad);try{await navigator.clipboard.writeText(m);bildir('İstem kopyalandı.')}catch{$('#yt-j',k).value=m;bildir('Kopyalanamadı; istem kutuda.')}};
 k.onsubmit=e=>{e.preventDefault();const f=e.target,h=$('.yt-hata-m',f);try{const a=Y.taslakOku(f.j.value);S().taslak[a.id]=a;kaydet();location.hash='#/yatis/'+a.id}catch(x){h.hidden=false;h.textContent=x.message}}}

// ================= anlatım =================
async function oku(k,id){const a=await getir(id);if(!a){k.innerHTML=`<div class="yt yt-ana"><header class="yt-kapak"><p class="yt-mono yt-ust"><a href="#/yatis">Yatış</a></p><h1>Bulunamadı</h1><p class="yt-tez">Bu hastalığın anlatımı yok.</p></header></div>`;return}
 const d=S(),H=HEPSI(),t=H[id],notlar=Y.yatanlar(O.odalar(O.onarOda(D().oda)),H).find(x=>x.id===id)?.not||[],kd=KD(),tu=a.kisa?'kisa':a.durum==='taslak'?'taslak':'derin';
 const gec=[];if(t){gec.push([`#/konu/${id}`,'Konu kartı ve sorular']);const b=t.bolge&&BOLGEAD[t.bolge]?t.bolge:'';if(b)gec.push([`#/bolge/${b}`,`${BOLGEAD[b]} testleri`],[`#/mindmap/${b}`,'Mindmap']);if(t.modul==='noro'||t.modul==='omurga')gec.push(['#/noro','Nöroloji laboratuvarı']);for(const m of KARSI.filter(x=>x.konu?.includes(id)))gec.push([`#/konu/ayir/${m.id}`,m.ad])}
 gec.push(['#/anamnez','Anamnez rehberi'],['#/oda','Oda']);
 const okunan=()=>S().ok[id]||[];
 k.innerHTML=`<article class="yt">
 <header class="yt-kapak"><p class="yt-mono yt-ust"><a href="#/yatis">Yatış</a><i></i>${notlar.length?notlar.map(n=>`<span>${esc(Y.notMetni(n))}</span>`).join('<i></i>'):'<span>Şu an yatan hastası yok</span>'}</p>
  <h1>${esc(a.ad)}</h1><p class="yt-tez">${B(a.tez)}</p>
  <p class="yt-mono yt-meta"><span class="t-${tu}">${TURAD[tu]}</span><span>${a.bolum.length} bölüm</span><span>${blokSay(a)} blok</span><span>yaklaşık ${Y.sure(a)} dk</span>${a.guncel?`<span>güncel ${esc(a.guncel)}</span>`:''}</p>
  <p class="yt-gecis">${gec.map(([y,ad])=>`<a href="${y}">${esc(ad)}</a>`).join('')}</p></header>
 <div class="yt-govde"><nav class="yt-ray" aria-label="Bölümler"><ol>${a.bolum.map((s,i)=>`<li><a href="#" data-git="${s.id}" class="${okunan().includes(s.id)?'ok':''}"><span class="yt-mono">${iki(i+1)}</span>${Y.BOLUM[s.id]}</a></li>`).join('')}</ol><p class="yt-mono yt-oran" id="yt-oran"></p></nav>
  <div class="yt-akis">${a.bolum.map((s,i)=>`<section class="yt-b" data-b="${s.id}"><header class="yt-bh"><span class="yt-mono yt-no">${iki(i+1)}</span><h2 tabindex="-1">${Y.BOLUM[s.id]}</h2><p class="yt-soru">${B(s.soru)}</p></header><div class="yt-bloklar">${s.blok.map(b=>CIZ[b.t](b)).join('')}</div><i class="yt-son" data-son="${s.id}"></i></section>`).join('')}
   <section class="yt-b yt-notum"><header class="yt-bh"><span class="yt-mono yt-no">✎</span><h2>Benim notum</h2><p class="yt-soru">Bu hastada gördüğün, hocanın söylediği, kitapta bulamadığın. Hasta adı yazma.</p></header><textarea rows="5" data-not="yt:${esc(id)}" placeholder="Kendi cümlelerinle yaz…">${esc(D().not['yt:'+id]||'')}</textarea></section>
   <footer class="yt-kaynak"><h3 class="yt-mono">Dayanak</h3><ul>${a.kaynak.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="yt-mono">${tu==='taslak'?'Yapay zekâ taslağı · doğrulanmadı · hasta kararında kullanma':'Genel klinik bilgi · hekim kontrolü bekliyor · ilaç dozu ve sayısal eşik içermez'}</p></footer></div></div></article>`;
 bagDom(k,'.yt-b',id);
 const dur=canlandir(k);
 const oran=()=>{const n=okunan().filter(x=>a.bolum.some(s=>s.id===x)).length;$('#yt-oran',k).textContent=`${n} / ${a.bolum.length} bölüm okundu`;$$('[data-git]',k).forEach(x=>x.classList.toggle('ok',okunan().includes(x.dataset.git)))};oran();
 // bölümün sonuna gelince okundu sayılır
 const kok=document.getElementById('is'),sayac=new Map,isaretle=b=>{if(okunan().includes(b))return;Y.okundu(S(),id,b);if(okunan().length===a.bolum.length&&!a.kisa)odul('yatis:'+id,40);kaydet(true);oran()},
  // bölüm sonu en az 1,2 sn ekranda kalırsa okundu: raydan atlarken ya da hızla kaydırırken geçilen bölümler sayılmaz
  goz=new IntersectionObserver(l=>{for(const e of l){const b=e.target.dataset.son;clearTimeout(sayac.get(b));if(e.isIntersecting)sayac.set(b,setTimeout(()=>isaretle(b),1200))}},{root:kok,threshold:1});
 $$('[data-son]',k).forEach(x=>goz.observe(x));
 k.onclick=e=>{const g=e.target.closest('[data-git]');if(g){e.preventDefault();const s=$(`.yt-b[data-b="${g.dataset.git}"]`,k);s.scrollIntoView({block:'start',behavior:'smooth'});$('h2',s).focus({preventScroll:true})}};
 k.oninput=e=>{if(e.target.matches('[data-not]')){D().not[e.target.dataset.not]=e.target.value;kaydet(true)}};
 return()=>{goz.disconnect();dur();sayac.forEach(clearTimeout)}}

export async function yatis(k,a,b){cssYukle('css/yatis.css');document.body.classList.add('sayfa-yatis');let temizle;
 if(!a)liste(k);else if(a==='yeni'){yeni(k,b||'');temizle=canlandir(k)}else temizle=await oku(k,a);
 return()=>{document.body.classList.remove('sayfa-yatis');temizle?.();liste.dur?.();liste.dur=null}}
