// GALS taraması (#/gals): şikâyeti yaz ya da 🎲 rastgele vaka al → Çalıştır → hızlı genel tarama, üç pozisyon,
// tek hareket–çok yapı, eklem dörtlüsü, miyotom/refleks, hedefli test, kontrol listesi, muayene notu.
// Motor (norm, analiz, benzer, rastgeleVaka) saf fonksiyondur: tests/gals.test.mjs DOM'suz dener.
import {SORU,GALS,POZ,KOMUT,DORTLU,EKLEM,MIYOTOM,REFLEKS,KURAL,BOLGE_SOZ,BAYRAK,KONTROL,NOT,VIDEO,URET,BAYRAK_EK} from '../data/gals.js';
import {T,BOLGEAD} from '../data/testler.js';
import {SENARYO_BOLGE} from '../data/senaryo-kayit.js';
import {$,$$,esc} from './ortak.js';
import {cssYukle} from './daktilo.js';

// ---- motor ----
export const norm=s=>' '+String(s??'').toLocaleLowerCase('tr').replace(/[ıİ]/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[âà]/g,'a').replace(/[îì]/g,'i').replace(/[ûù]/g,'u').replace(/[^a-z0-9]+/g,' ')+' ';
const kw=w=>norm(w).trim();
// sözcük başında arar ("bel" → "belimden" tutar, "rebel" tutmaz); sonda boşluklu anahtar tam sözcük ister
const var_=(t,w)=>{const n=kw(w);return n&&(w.endsWith(' ')?t.includes(' '+n+' '):t.includes(' '+n))};
const tutar=(t,gruplar)=>gruplar.every(g=>g.some(w=>var_(t,w)));
const UST=['servikal','omuz','dirsek','el','bas'],ALT=['lomber','si','kalca','diz','ayak'];

export function analiz(metin){
 const t=norm(metin);
 const kurallar=KURAL.filter(r=>tutar(t,r.k));
 const bayraklar=BAYRAK.filter(r=>tutar(t,r.k));
 let bolge=kurallar[0]?.b||null;
 if(!bolge){let en=0;for(const[b,l]of BOLGE_SOZ){const n=l.filter(w=>var_(t,w)).length;if(n>en){en=n;bolge=b}}}
 const kok=[...new Set(kurallar.flatMap(r=>r.kok))];
 return {metin:String(metin??'').trim(),t,kurallar,bayraklar,bolge,kok,ust:UST.includes(bolge),alt:ALT.includes(bolge)};
}

// Benzer senaryo: bölge eşleşmesi + sözcük kökü örtüşmesi (5 harfli kökler; çok kısa/sık sözcükler atılır)
const DUR=new Set(['ve','ile','bir','cok','daha','sonra','beri','zaman','bazen','oluyor','oldu','gibi','kadar','icin','ama','ben','benim','var','yok','olan']);
const kokler=s=>new Set(norm(s).trim().split(' ').filter(w=>w.length>2&&!DUR.has(w)).map(w=>w.slice(0,5)));
export function benzer(a,havuz){
 if(!havuz?.length)return null;const q=kokler(a.metin);if(!q.size)return null;let en=null,es=0;
 for(const v of havuz){const s=v.s,d=kokler([s.baslik,s.sikayet?.soz,(s.sikayet?.ipucu||[]).join(' '),s.patoloji?.olasi,s.hasta?.oyku].join(' '));
  let p=0;for(const w of q)if(d.has(w))p++;p=p/Math.sqrt(q.size)+(v.b===a.bolge?1.2:0)+(a.kurallar.some(r=>r.b===v.b)?.6:0);if(p>es){es=p;en=v}}
 return es>=1.4?en:null}

let havuzSoz=null;
export async function havuzYukle(){if(havuzSoz)return havuzSoz;const l=[];
 await Promise.all(SENARYO_BOLGE.map(async b=>{try{const {SENARYO}=await import(`../data/senaryo-${b}.js`);SENARYO.forEach((s,i)=>l.push({b,n:i+1,s}))}catch{}}));
 return havuzSoz=l.sort((x,y)=>x.b.localeCompare(y.b)||x.n-y.n)}

const sec=(a,r)=>a[Math.floor(r()*a.length)];
// Rastgele vaka: yarı gerçek senaryo havuzundan (110), yarı şablondan (sınırsız). r = rastgele üreteç (test için sabitlenebilir)
export function rastgeleVaka(havuz,r=Math.random){
 if(havuz?.length&&r()<.5){const v=sec(havuz,r),h=v.s.hasta||{};
  return {kaynak:'havuz',b:v.b,n:v.n,id:v.s.id,yas:h.yas,cins:h.cins,meslek:h.meslek,metin:v.s.sikayet?.soz||v.s.baslik}}
 const id=sec(Object.keys(URET),r),u=URET[id],taraf=r()<.5?'sağ':'sol',yas=u.yas[0]+Math.floor(r()*(u.yas[1]-u.yas[0]+1));
 let metin=sec(u.soz,r).replace('{t}',taraf);metin=metin[0].toLocaleUpperCase('tr')+metin.slice(1);
 const bayrakli=BAYRAK_EK[id]&&r()<.12;if(bayrakli)metin+=' '+BAYRAK_EK[id];
 return {kaynak:'uretim',kural:id,yas,cins:r()<.5?'K':'E',meslek:sec(u.meslek,r),metin,bayrakli}}

// ---- görünüm ----
const ad=x=>T[x]?.ad||x;
const testCip=(x,ek='')=>T[x]?`<a class="cip gs-test${ek}" href="#/test/${esc(x)}">${esc(T[x].ad)}</a>`:`<span class="cip gs-test gs-duz${ek}">${esc(x)}</span>`;
const isaret=(etiket,a)=>etiket==='*'||(a.bolge&&etiket.split(' ').includes(a.bolge));
const blok=(no,baslik,ic,ek='')=>`<section class="gs-blok ${ek}" style="--g:${no}"><h2><span class="gs-no">${no}</span>${baslik}</h2>${ic}</section>`;

function sonucHtml(a,bz){
 const bAd=a.bolge?(BOLGEAD[a.bolge]||a.bolge):null;
 const ozet=`<div class="gs-ozet"><p class="gs-soz">«${esc(a.metin)}»</p><p>${bAd?`Bölge: <b>${esc(bAd)}</b>`:'Bölge çıkarılamadı: <b>tam GALS</b> yap.'}${a.kurallar.length?` · Ne düşünmeliyim: <b>${a.kurallar.map(r=>esc(r.dus)).join(' / ')}</b>`:''}</p></div>`;
 const mek=`<p class="kucuk">Taramadan önce anamnezi tamamla: <a href="#/anamnez/socrates">SOCRATES</a>, <a href="#/anamnez/bayrak">kırmızı bayraklar</a>, <a href="#/anamnez/bolge">bölgeye özgü sorular</a>.</p>`;
 const bayrak=a.bayraklar.length?`<div class="gs-bayrak" role="alert"><h3>Kırmızı bayrak: rutin tarama yerine öncelikli değerlendirme</h3><ul>${a.bayraklar.map(x=>`<li><b>${esc(x.ad)}.</b> ${esc(x.uyari)}</li>`).join('')}</ul></div>`:'';
 const g=blok(1,'GALS ön tarama <small>1–2 dakika</small>',`<ol class="gs-soru">${SORU.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><div class="gs-gals">${GALS.map(x=>{const on=a.bolge&&x.b.includes(a.bolge);
  return`<article class="gs-harf${on?' on':''}"><header><b>${x.h}</b><span>${x.ad}<i>${x.tr}</i></span>${on?'<em>şikâyetle ilgili</em>':''}</header><ul>${x.adim.map(([k,n])=>`<li><span>${esc(k)}</span><small>${esc(n)}</small></li>`).join('')}</ul></article>`}).join('')}</div><p class="kucuk">Anormal bulgu varsa o bölgenin ayrıntılı muayenesine geç.</p>`);
 const hedef=Object.fromEntries(POZ.map(p=>[p.id,a.kurallar.flatMap(r=>r.t.filter(x=>x[1]===p.id).map(x=>x[0]))]));
 const poz=blok(2,'Üç pozisyonda tamamla',`<div class="gs-poz">${POZ.map(p=>`<article><h3><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p.ikon}"/></svg>${p.ad}</h3><ul>${p.ogeler.map(([o,e])=>`<li class="${isaret(e,a)?'on':''}">${esc(o)}</li>`).join('')}</ul>${hedef[p.id].length?`<p class="gs-hedef">Hedefli: ${[...new Set(hedef[p.id])].map(x=>testCip(x)).join(' ')}</p>`:''}</article>`).join('')}</div><p class="kucuk">Hastayı sürekli kaldırıp yatırma: muayeneyi pozisyona göre grupla.</p>`);
 const komut=blok(3,'Bir hareketle birden fazla yapı',`<div class="kaydir"><table class="gs-tablo"><thead><tr><th>Hastaya komut</th><th>Aynı anda değerlendirdiğin yapılar</th></tr></thead><tbody>${KOMUT.map(([k,y,e])=>`<tr class="${isaret(e,a)?'on':''}"><td>“${esc(k)}”</td><td>${esc(y)}</td></tr>`).join('')}</tbody></table></div><p class="kucuk">Fonksiyonel taramadır; izole kas gücünü ya da tüm eklem hareket açıklığını tek başına belirlemez.</p>`);
 const e=EKLEM[a.bolge]||'dirseğini';
 const dort=blok(4,`Eklemi bitirmeden geçme: <i>${esc(a.bolge?(BOLGEAD[a.bolge]||a.bolge):'Dirsek (örnek)')}</i>`,`<ol class="gs-dort">${DORTLU.map(([m,k])=>`<li><b>${m}</b><span>${esc(k.replace('{e}',e))}</span></li>`).join('')}</ol><p class="kucuk">Uygun pozisyondayken aktif ROM, pasif ROM, güç ve tonusu arka arkaya tamamla.</p>`);
 const kokOn=k=>a.kok.includes(k);
 const tablo=(l,b)=>`<table class="gs-tablo gs-mini${b?'':' sonuk'}"><thead><tr><th>Kök</th><th>Hareket</th></tr></thead><tbody>${l.map(([k,h])=>`<tr class="${kokOn(k)?'on':''}"><td><b>${k}</b></td><td>${h}</td></tr>`).join('')}</tbody></table>`;
 const noro=blok(5,'Nörolojik tarama: miyotom ve refleks',`<div class="gs-noro"><div><h3>Üst ekstremite</h3>${tablo(MIYOTOM.ust,!a.alt||a.ust)}</div><div><h3>Alt ekstremite</h3>${tablo(MIYOTOM.alt,!a.ust||a.alt)}</div>
  <div><h3>Refleksler</h3><table class="gs-tablo gs-mini"><thead><tr><th>Refleks</th><th>Kök</th><th>Baskın</th></tr></thead><tbody>${REFLEKS.map(([r,k,bk,y])=>`<tr class="${kokOn(bk)?'on':''}${(y==='ust'&&a.alt&&!a.ust)||(y==='alt'&&a.ust&&!a.alt)?' sonuk':''}"><td>${r}</td><td>${k}</td><td><b>${bk}</b></td></tr>`).join('')}</tbody></table></div></div>
  <p class="kucuk">Anahtar kas hareketleri (ISNCSCI); her kas tek kökten innerve edilmez. Sağ ve sol tarafı karşılaştır.${a.kok.length?` Bu şikâyette öne çıkan kökler: <b>${a.kok.join(', ')}</b>.`:''}</p>`);
 const kural=a.kurallar.length?`<div class="kaydir"><table class="gs-tablo"><thead><tr><th>Şikâyet</th><th>Ne düşünmeliyim?</th><th>Hedefli testler</th><th>Amaç</th></tr></thead><tbody>${a.kurallar.map(r=>`<tr class="on"><td>${esc(r.ad)}</td><td><b>${esc(r.dus)}</b></td><td>${r.t.map(x=>testCip(x[0])).join(' ')}</td><td>${esc(r.amac)}</td></tr>`).join('')}</tbody></table></div>`
  :`<p>Şikâyet tablodaki on kalıptan birine uymadı.${bz?' En benzer FTR vakasına göre test seç:':' Bölgesel muayeneye göre test seç.'}</p>`;
 const benzerH=bz?`<article class="gs-benzer"><p class="gs-etiket">En benzer FTR vakası · ${esc(BOLGEAD[bz.b]||bz.b)}</p><h3>${esc(bz.s.baslik)}</h3><p>Olası: <b>${esc(bz.s.patoloji?.olasi||'')}</b></p><p>${(bz.s.testler||[]).map(x=>testCip(x)).join(' ')}</p><p class="satir"><a class="dg" href="#/senaryo/${esc(bz.b)}/${bz.n}">Şikâyetten teste</a><a class="dg ikincil" href="#/anamnez/vaka/${esc(bz.b)}/${esc(bz.s.id)}">Anamnezini çalış</a><a class="dg ikincil" href="#/poliklinik/${esc(bz.b)}/${esc(bz.s.id)}">Poliklinikte muayene et</a></p></article>`:'';
 const test=blok(6,'Şikâyete göre özel test',kural+benzerH+'<p class="kucuk">Her hastaya bütün özel testleri yapma. Özel testlerin hiçbirini tek başına kesin tanı koydurucu kabul etme.</p>');
 const kontrol=blok(7,'Hızlı muayene kontrol listesi',`<p class="gs-sayac"><b data-gs-say>0</b>/${KONTROL.length}</p><ul class="gs-kontrol">${KONTROL.map((x,i)=>`<li><label><input type="checkbox" data-gs-k="${i}"> ${esc(x)}</label></li>`).join('')}</ul><button class="dg ikincil" data-gs="yeni">Yeni hasta</button>`);
 const notMetin=NOT.map(([b,m])=>`${b}: ${m}`).join('\n\n');
 const notH=blok(8,'Hazır muayene notu',`<p class="kucuk">Aşağıdaki metin <b>normal bulguların tamamının gerçekten değerlendirildiği</b> bir hasta için örnektir.</p><div class="gs-not">${NOT.map(([b,m,bl])=>{const on=a.bolge&&bl.includes(a.bolge);return`<p class="${on?'on':''}"><b>${b}:</b> ${esc(m)}${on?'<em>Şikâyet bölgesi: kendi bulgunu yaz</em>':''}</p>`}).join('')}</div><p class="satir"><button class="dg" data-gs="kopyala">Örnek notu kopyala</button></p><p class="gs-uyari">Yapmadığın muayeneyi normal veya negatif olarak kaydetme.</p>`);
 const son=`<section class="gs-blok gs-son" style="--g:9"><div class="gs-video"><b>Mutlaka izle:</b> ${esc(VIDEO.ad)} — ${esc(VIDEO.not)} <a class="dg ikincil" target="_blank" rel="noopener noreferrer" href="${VIDEO.url}">Videoyu bul ↗</a></div><p class="kucuk"><b>Son Tipp:</b> GALS uluslararası bir tarama yöntemidir. Buradaki üç pozisyonlu genişletilmiş düzen Dicle Üniversitesi formuna ve FTR asistanlık pratiğine uygun hazırlanmış bir çalışma düzenidir; doğrulanmış ayrı bir standart muayene protokolü değildir. Kırık, akut nörolojik kayıp veya ciddi enfeksiyon şüphesinde rutin tarama yerine öncelikli klinik değerlendirme yapılmalıdır.</p></section>`;
 return {html:ozet+mek+bayrak+g+poz+komut+dort+noro+test+kontrol+notH+son,notMetin};
}

export async function gals(k){
 cssYukle('css/gals.css');
 k.innerHTML=`<div class="gs"><header class="gs-kafa"><p class="gs-ust">Hızlı lokomotor tarama</p><h1><span>G</span><span>A</span><span>L</span><span>S</span> taraması</h1>
  <p>Tüm testleri her hastaya yapmak değil: <b>hızlı genel tarama → patolojik bulgu → hedefli muayene</b>. Şikâyeti yaz ya da rastgele vaka al, sonra çalıştır.</p></header>
  <div class="gs-giris"><p class="gs-profil" hidden></p><label for="gs-metin" class="gs-etiket">Hastanın şikâyeti</label>
  <textarea id="gs-metin" rows="3" placeholder="Örn. Belimden sol bacağıma, dizimin altına kadar ağrı iniyor."></textarea>
  <div class="gs-dugme"><button class="dg ikincil" data-gs="rastgele" title="110 gerçek FTR senaryosu + sınırsız üretilmiş vaka"><span aria-hidden="true">🎲</span> Rastgele vaka</button><button class="dg ikincil" data-gs="dinle" hidden>▶ Hastayı dinle</button><button class="dg gs-calis" data-gs="calistir">Çalıştır ▸</button></div>
  <p class="kucuk gs-havuz">Vaka kaynağı: 110 gerçek FTR senaryosu + şablondan sınırsız üretim. Üretilen vakaların bazılarında kırmızı bayrak gizli; tarama yakalamalı.</p></div>
  <div id="gs-sonuc" aria-live="polite"></div></div>`;
 const ta=$('#gs-metin',k),pr=$('.gs-profil',k),out=$('#gs-sonuc',k),dinleB=$('[data-gs="dinle"]',k);
 let vaka=null,notMetin='',yaz=0;const ses=new Audio;
 const azHareket=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const daktilo=async s=>{const my=++yaz;ta.value='';if(azHareket){ta.value=s;return}for(let i=1;i<=s.length;i++){if(my!==yaz)return;ta.value=s.slice(0,i);await new Promise(o=>setTimeout(o,14))}};
 const sesBul=async v=>{if(v?.kaynak!=='havuz')return null;try{const {SES}=await import('../data/poliklinik-ses.js');const x=SES[`${v.b}/${v.id}`];return x?'assets/poliklinik/ses/'+x.f:null}catch{return null}};
 const calistir=async()=>{const m=ta.value.trim();if(!m){ta.focus();ta.setAttribute('aria-invalid','true');return}ta.removeAttribute('aria-invalid');
  const a=analiz(m),bz=benzer(a,await havuzYukle());const r=sonucHtml(a,bz);notMetin=r.notMetin;out.innerHTML=r.html;
  if(vaka?.kaynak==='uretim'&&vaka.bayrakli&&!a.bayraklar.length)out.insertAdjacentHTML('afterbegin','<p class="gs-bayrak">Bu üretilmiş vakada gizli bir kırmızı bayrak vardı; metni yeniden oku.</p>');
  out.scrollIntoView({behavior:azHareket?'auto':'smooth',block:'start'})};
 k.onclick=async e=>{const b=e.target.closest('[data-gs]');if(!b)return;const i=b.dataset.gs;
  if(i==='calistir')return calistir();
  if(i==='rastgele'){ses.pause();out.innerHTML='';vaka=rastgeleVaka(await havuzYukle());
   pr.hidden=false;pr.innerHTML=`<b>${vaka.yas??'?'} yaş · ${vaka.cins==='K'?'kadın':'erkek'}</b>${vaka.meslek?` · ${esc(vaka.meslek)}`:''} <span class="cip">${vaka.kaynak==='havuz'?`Vaka havuzu · ${esc(BOLGEAD[vaka.b]||vaka.b)}`:'Üretilmiş vaka'}</span>`;
   const u=await sesBul(vaka);dinleB.hidden=!u;if(u){ses.src=u;ses.play().catch(()=>{})}
   await daktilo(vaka.metin);$('[data-gs="calistir"]',k).focus({preventScroll:true});return}
  if(i==='dinle'){ses.currentTime=0;ses.play().catch(()=>{});return}
  if(i==='kopyala'){try{await navigator.clipboard.writeText(notMetin);b.textContent='Kopyalandı ✓'}catch{b.textContent='Kopyalanamadı'}setTimeout(()=>b.textContent='Örnek notu kopyala',1800);return}
  if(i==='yeni'){ses.pause();vaka=null;ta.value='';pr.hidden=true;dinleB.hidden=true;out.innerHTML='';k.scrollIntoView({block:'start'});ta.focus();return}};
 k.onchange=e=>{if(!e.target.matches('[data-gs-k]'))return;const n=$$('[data-gs-k]:checked',k).length;$('[data-gs-say]',k).textContent=n};
 ta.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();calistir()}};
}
