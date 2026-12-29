// Lab masası (#/tahlil): değeri yaz, uygulama tek başına ne söylediğini, hangi değerle netleşeceğini ve FTR'deki anlamını göstersin.
// Veri: data/tahlil.js · Motor: js/tahlil-motor.js (saf işlevler). Hasta adı ya da kimlik tutulmaz; yalnız sayılar bu cihazda saklanır.
// (js/lab.js başka bir bölümdür: muayene görevleri.)
import {PARAM,GRUP,ISARET,ORNEK} from '../data/tahlil.js';
import {TEDAVI,TEDAVI_AB} from '../data/tahlil-tedavi.js';
import {P,ayristir,ayristirTam,sayiOku,yorumla,aralik,bicim,durum,yapKapisi} from './tahlil-motor.js';
import {$,$$,esc} from './ortak.js';
import {cssYukle} from './daktilo.js';
import {bagli,bagAc} from './bag.js';
import {labBanners} from './klinik-kaynak.js';
import {acilYol,supheli,SORU,KAYNAK,yanitTemizle} from '../data/acil-yol.js';

const ANAHTAR='ftr-tahlil';
const oku=()=>{try{const s=JSON.parse(localStorage.getItem(ANAHTAR));if(s&&typeof s.g==='object')return{g:s.g,cins:s.cins==='K'?'K':'E',isaret:Array.isArray(s.isaret)?s.isaret:[]}}catch{}return{g:{},cins:'E',isaret:[]}};
const yaz=s=>{try{localStorage.setItem(ANAHTAR,JSON.stringify({g:s.g,cins:s.cins,isaret:s.isaret}))}catch{}};
const sayi=(v,id)=>sayiOku(v,id); // virgül ondalık; "4.200" CK gibi parametrede binliktir; eksi ve harfli yazım kabul edilmez
const refYazi=(p,c)=>{const[lo,hi]=aralik(p,c);return lo===0?`≤ ${bicim(hi,2)}`:`${bicim(lo,2)}–${bicim(hi,2)}`};
// Cetvel: referans aralığı ortadaki %50'yi kaplar
const konum=(v,lo,hi)=>Math.max(3,Math.min(97,25+50*(v-lo)/(hi-lo)));
const cetvel=(v,lo,hi,yon)=>`<span class="lb-cetvel dolu${yon<0?' d':yon>0?' y':''}" aria-hidden="true"><i style="left:${konum(v,lo,hi).toFixed(1)}%"></i></span>`;
const TON={acil:'Acil',uyari:'Dikkat',bilgi:'Bilgi'};
// "Ne yapmalı?": amaç ve hedef, sırayla adımlar, dikkat edilecekler
// kapi (yapKapisi): Acil yol açıksa ya da böbrek/kalp koşulu varsa kartın doz adımları gösterilmez; tek doz kaynağı Acil yol'dur.
const KAPI={bobrek:'Böbrek işlevi ileri derecede bozuk görünüyor (eGFR 30’un altı ya da eGFR yokken kreatinin 2 ve üstü): bu karttaki doz adımları gösterilmedi. Dozu nefroloji ya da kıdemli hekimle belirle.',kalp:'Kalp ya da böbrek yetersizliği yanıtı “Evet”: bu karttaki sıvı ve doz adımları gösterilmedi. Hacmi kıdemli hekimle belirle.'};
const yapHtml=(t,kapi)=>t?`<section class="lb-yap"><h4>Ne yapmalı?</h4><p class="lb-amac"><b>Amaç ve hedef</b>${bagli(t.amac)}</p>${kapi?.tur==='yol'?`<p class="lb-not">Adımlar ve dozlar yukarıdaki Acil yol’da: yanıtlarına, böbrek işlevine ve öbür değerlere göre orada düzenlenir. Bu kartta ayrıca doz gösterilmedi.</p><p><button type="button" class="lb-dg" data-lb-yol="${kapi.yol}">Acil yola git →</button></p>`:kapi?`<p class="lb-not">${KAPI[kapi.tur]}</p>`:`<ol>${t.adim.map(x=>`<li>${bagli(x)}</li>`).join('')}</ol>`}<div class="lb-dikkat"><b>Nelere dikkat</b><ul>${t.dikkat.map(x=>`<li>${bagli(x)}</li>`).join('')}</ul></div></section>`:'';

// ---- asit-baz haritası: pCO₂ (x) – HCO₃ (y), eş-pH doğruları orijinden geçer: HCO₃ = 0,03 × pCO₂ × 10^(pH − 6,1) ----
function abHarita(n){const X=x=>40+(x-10)*3.25,Y=y=>218-y*4,eg=ph=>0.03*10**(ph-6.1),ust=50,sag=90;
 const dogru=ph=>{const e=eg(ph),xs=Math.min(sag,ust/e);return`M${X(10).toFixed(1)} ${Y(10*e).toFixed(1)}L${X(xs).toFixed(1)} ${Y(xs*e).toFixed(1)}`};
 const uc=ph=>{const e=eg(ph),xs=Math.min(sag,ust/e);return[X(xs),Y(xs*e)]};
 const e1=eg(7.35),e2=eg(7.45),x1=Math.min(sag,ust/e1),x2=Math.min(sag,ust/e2);
 const bant=`M${X(10)} ${Y(10*e1)}L${X(x1)} ${Y(x1*e1)}L${X(sag)} ${Y(ust)}L${X(x2)} ${Y(x2*e2)}L${X(10)} ${Y(10*e2)}Z`;
 const px=Math.max(10,Math.min(sag,n.pco2)),py=Math.max(0,Math.min(ust,n.hco3));
 return`<svg class="lb-ab-svg" viewBox="0 0 320 250" role="img" aria-label="Asit-baz haritası: pCO₂ ${bicim(n.pco2,0)}, HCO₃ ${bicim(n.hco3,1)}, pH ${bicim(n.ph,2)}">
  <defs><clipPath id="lb-ab-k"><rect x="40" y="18" width="260" height="200"/></clipPath></defs>
  <rect x="40" y="18" width="260" height="200" rx="4" class="lb-ab-zemin"/>
  <g clip-path="url(#lb-ab-k)">
   <path class="lb-ab-bant" d="${bant}"/>
   ${[7.0,7.2,7.35,7.45,7.6,7.8].map(ph=>`<path class="lb-ab-ph${ph===7.35||ph===7.45?' n':''}" d="${dogru(ph)}"/>`).join('')}
   <rect class="lb-ab-normal" x="${X(35)}" y="${Y(26)}" width="${X(45)-X(35)}" height="${Y(22)-Y(26)}" rx="2"/>
  </g>
  ${[7.0,7.2,7.6,7.8].map(ph=>{const[x,y]=uc(ph);return`<text class="lb-ab-pt" x="${Math.min(296,x-2).toFixed(1)}" y="${Math.max(27,y+(y<22?9:-3)).toFixed(1)}" text-anchor="end">${ph.toFixed(1)}</text>`}).join('')}
  <text class="lb-ab-b" x="52" y="208">Metabolik asidoz</text><text class="lb-ab-b" x="294" y="160" text-anchor="end">Solunumsal asidoz</text>
  <text class="lb-ab-b" x="190" y="46" text-anchor="middle">Metabolik</text><text class="lb-ab-b" x="190" y="56" text-anchor="middle">alkaloz</text><text class="lb-ab-b" x="46" y="112">Solunumsal</text><text class="lb-ab-b" x="46" y="122">alkaloz</text>
  ${[20,40,60,80].map(x=>`<text class="lb-ab-e" x="${X(x)}" y="232" text-anchor="middle">${x}</text>`).join('')}
  ${[10,20,30,40].map(y=>`<text class="lb-ab-e" x="34" y="${Y(y)+3}" text-anchor="end">${y}</text>`).join('')}
  <text class="lb-ab-ek" x="170" y="246" text-anchor="middle">pCO₂ (mmHg)</text><text class="lb-ab-ek" x="12" y="118" text-anchor="middle" transform="rotate(-90 12 118)">HCO₃⁻ (mmol/L)</text>
  <path class="lb-ab-iz" d="M${X(px).toFixed(1)} 218V${Y(py).toFixed(1)}H40"/>
  <g transform="translate(${X(px).toFixed(1)} ${Y(py).toFixed(1)})"><circle class="lb-ab-h" r="11"/><circle class="lb-ab-n" r="5"/></g>
 </svg>`}

function abHtml(ab){if(!ab)return`<section class="lb-kart lb-ab bos"><header><span class="lb-ust">Asit-baz istasyonu</span><h3>Kan gazını beş adımda oku</h3></header><p>pH, pCO₂ ve HCO₃ gir: birincil bozukluğu, kompanzasyonun yeterli olup olmadığını, anyon açığını ve delta oranını sırayla çıkarırım. Sodyum, klor ve albumin eklenirse okuma tamamlanır.</p><button type="button" class="lb-dg" data-lb-sekme="gaz">Kan gazı değerlerini gir →</button></section>`;
 if(!ab.tam)return`<section class="lb-kart lb-ab bos"><header><span class="lb-ust">Asit-baz istasyonu</span><h3>Okuma için eksik: ${ab.eksik.map(i=>esc(P[i].ad)).join(', ')}</h3></header><p>Üç değer birlikte olmadan birincil bozukluk ve kompanzasyon söylenemez.</p>${ab.ag?`<p><b>Anyon açığı ${bicim(ab.ag.dz??ab.ag.ag,0)} mmol/L</b>: ${ab.ag.yuksek?'yüksek. Bikarbonat düşükse anyon açığı yüksek metabolik asidoz düşün.':'normal sınırda.'}</p>`:''}<div class="lb-cipler">${ab.eksik.map(i=>`<button type="button" class="lb-cip" data-lb-git="${i}">+ ${esc(P[i].ad)}</button>`).join('')}</div></section>`;
 return`<section class="lb-kart lb-ab${ab.acil?' acil':''}"><header><span class="lb-ust">Asit-baz istasyonu · beş adım</span><h3>${esc(ab.ozet)}</h3></header>
  ${ab.uyari.map(u=>`<p class="lb-not">${esc(u)}</p>`).join('')}
  <div class="lb-ab-iki"><div class="lb-ab-sol">${abHarita(ab.nokta)}<p class="lb-kucuk">Gölgeli bant normal pH (7,35–7,45), kutu normal pCO₂ ve HCO₃. Nokta hastanın yeri; doğrular eş-pH çizgileridir.</p></div>
  <ol class="lb-adim">${ab.adim.map(([ad,sonuc,ayr],i)=>`<li><i>${i+1}</i><div><span class="lb-ust">${esc(ad)}</span><b>${esc(sonuc)}</b><p>${esc(ayr)}</p></div></li>`).join('')}</ol></div>
  ${ab.tani.map(t=>`<details class="lb-ab-tani"${ab.tani.length<3?' open':''}><summary><b>${esc(t.ad)}</b><small>nedenler ve sonraki adım</small></summary><div class="lb-iki"><div><h4>Olası nedenler</h4><ul>${t.neden.map(x=>`<li>${bagli(x)}</li>`).join('')}</ul></div><div><h4>Sonraki adım</h4><ul>${t.bak.map(x=>`<li>${bagli(x)}</li>`).join('')}</ul></div></div>${yapHtml(TEDAVI_AB[t.id])}${t.ftr?`<p class="lb-ftr"><b>FTR’de</b>${bagli(t.ftr)}</p>`:''}</details>`).join('')}
 </section>`}

// "Acil yol": girilen değere ve hekimin yanıtlarına göre sırayla ilk adımlar. Yanıtlar (kilo, keton…) saklanmaz.
const YOLAD={asit:'Metabolik asidoz',alk:'Alkalemi'},yolAd=y=>YOLAD[y.id]||y.ad.replace(/[\s,]+(?:pH\s)?[\d,]+.*$/,'').trim()||y.ad; // “Potasyum 6,3 mmol/L” → “Potasyum”
const soruHtml=(id,ek,kim='')=>{const q=SORU[id],v=ek[id],k=kim?`<small class="ay-kim">${esc(kim)} için</small>`:'';return q.tur==='sayi'?`<label class="ay-s"><span>${esc(q.ad)}</span>${k}<input type="text" inputmode="decimal" autocomplete="off" data-ay-sayi="${id}" value="${v!=null?String(v).replace('.',','):''}"></label>`:`<div class="ay-s" role="group" aria-label="${esc(q.ad)}"><span>${esc(q.ad)}</span>${k}<div class="ay-sec">${q.sec.map(([d,a])=>`<button type="button" data-ay-sec="${id}:${d}" aria-pressed="${v===d}">${esc(a)}</button>`).join('')}</div></div>`};
function yolHtml(s,yol){const sp=supheli(s.g);if(!yol.length&&!sp.length)return'';
 const soru=[...new Set(yol.flatMap(y=>y.soru))],kim=q=>yol.length>1?[...new Set(yol.filter(y=>y.soru.includes(q)).map(yolAd))].join(', '):'';
 return`<section class="lb-bolum ay"><h2>Acil yol <small>şimdi ne yapmalı, sırayla</small></h2>${sp.map(x=>`<p class="ay-sup" role="alert"><b>Önce doğrula.</b> ${esc(x)}</p>`).join('')}
 ${yol.length>1?`<nav class="ay-dizin" aria-label="Açılan acil yollar"><b>${yol.length} yol açıldı</b>${yol.map(y=>`<button type="button" class="${y.ton}" data-lb-yol="${y.id}">${esc(yolAd(y))}</button>`).join('')}</nav>`:''}
 ${soru.length?`<div class="ay-sorular"><b>Yanıtla, adımlar sana göre değişsin</b><div>${soru.map(q=>soruHtml(q,s.ek,kim(q))).join('')}</div><small>Bu yanıtlar kaydedilmez, sayfadan çıkınca silinir.</small></div>`:''}
 ${yol.map(y=>`<article class="ay-kart ${y.ton}" data-ay="${y.id}"><header><span>${esc(y.ad)}</span><h3>${esc(y.karar)}</h3>${y.hesap?`<p>${esc(y.hesap)}</p>`:''}</header>
  <p class="ay-cagir">${bagli(y.cagir)}</p>${y.eksik.length?`<p class="ay-eksik"><b>Eksik:</b> ${y.eksik.map(esc).join(', ')}</p>`:''}
  <ol class="ay-adim">${y.adim.map(a=>`<li><span class="ay-z">${esc(a.z)}</span><div><b>${esc(a.b)}</b>${a.m.map(m=>`<p>${bagli(m)}</p>`).join('')}${a.k?`<a href="${esc(KAYNAK[a.k][1])}" target="_blank" rel="noopener noreferrer">${esc(KAYNAK[a.k][0])} ↗</a>`:'<small>Genel yaklaşım, kılavuz alıntısı değil</small>'}</div></li>`).join('')}</ol>
  <div class="ay-sakin"><h4>Sakın</h4><ul>${y.yanlis.map(x=>`<li>${bagli(x)}</li>`).join('')}</ul></div>
  <details class="ay-ayir"><summary><b>${esc(yolAd(y))}: neleri düşün, nasıl ayır</b><small>${y.dusun.length} olasılık</small></summary><dl class="ay-dusun">${y.dusun.map(([a,b])=>`<dt>${bagli(a)}</dt><dd>${bagli(b)}</dd>`).join('')}</dl></details>
  <div class="ay-dg"><button type="button" class="lb-dg" data-ay-sor="${esc(yolAd(y)+': '+y.karar.split(':')[0]+', acil yaklaşım ve tedavi')}">Kaynaklarla NVIDIA’ya sor →</button>${y.sinyal?`<button type="button" class="lb-dg" data-ks-open="${y.sinyal}">Kılavuz ve kitaplar →</button>`:''}</div></article>`).join('')}
 ${yol.length?'<p class="lb-kucuk">Erişkin içindir; gebelik ve çocukta kullanma. İlacı vermeden önce dozu kurum protokolü ve sorumlu hekimle doğrula.</p>':''}</section>`}

function sonucHtml(y,s){const n=Object.keys(y.d).length,yol=acilYol(s.g,s.ek,s.isaret,s.cins),yolId=yol.map(x=>x.id);
 // Acil satırı: kritik değerler + tonu "acil" olan yollar (aynı parametre iki kez yazılmaz)
 const acil=[...y.acil,...yol.filter(x=>x.ton==='acil'&&!y.acil.some(a=>a.split(' ')[0]===x.ad.split(' ')[0])).map(x=>x.ad)];
 if(!n)return`<section class="lb-kart lb-bos"><span class="lb-ust">Nasıl çalışır</span><h3>Bir değer yaz, gerisini birlikte okuyalım</h3><ol><li><b>Tek değer:</b> derecesini, tek başına ne söyleyip ne söyleyemediğini, olası nedenleri ve FTR’deki anlamını veririm.</li><li><b>Eksik değer:</b> hangi sonucu eklersen yorumun netleşeceğini söylerim. Örnek: sodyumun yanına klor girersen asit-baz ipucu çıkar.</li><li><b>Birlikte okuma:</b> değerler arasındaki örüntüleri (kalsiyum + albumin + PTH, AST + CK, hemoglobin + MCV + ferritin) kendim kurarım.</li><li><b>Asit-baz:</b> pH, pCO₂ ve HCO₃ ile beş adımlı okuma ve harita.</li></ol><p class="lb-kucuk">Denemek için bir örnek seç:</p><div class="lb-cipler">${ORNEK.map(([ad],i)=>`<button type="button" class="lb-cip" data-lb-ornek="${i}">${esc(ad)}</button>`).join('')}</div></section>${abHtml(null)}`;
 const dis=y.dis.length,abGoster=y.ab||['na','cl','k'].some(i=>s.g[i]!=null);
 return`<div class="lb-ozet${acil.length?' acil':''}"><span><b>${n}</b> değer · <b>${dis}</b> aralık dışı</span>${acil.length?`<strong>Acil değerlendir: ${acil.map(esc).join(', ')}</strong>`:''}</div>
 ${yolHtml(s,yol)}${yol.some(x=>x.sinyal)?'':labBanners(s.g)}
 ${abGoster?abHtml(y.ab):''}
 ${y.oruntu.length?`<section class="lb-bolum"><h2>Birlikte okuma <small>değerler arasındaki örüntüler</small></h2>${y.oruntu.map(o=>`<article class="lb-kart lb-oruntu ${o.ton}"><span class="lb-ton">${TON[o.ton]}</span><h3>${esc(o.baslik)}</h3>${o.metin.map(m=>`<p>${bagli(m)}</p>`).join('')}</article>`).join('')}</section>`:''}
 ${y.eksik.length?`<section class="lb-bolum lb-eksik"><h2>Bunu da girersen <small>yorum netleşir</small></h2><ul>${y.eksik.map(e=>`<li><button type="button" class="lb-cip" data-lb-git="${e.id}">+ ${esc(e.ad)}</button><span>${esc(e.neden)}</span></li>`).join('')}</ul></section>`:''}
 ${y.bulgu.length?`<section class="lb-bolum"><h2>Tek tek <small>her değer kendi başına</small></h2>${y.bulgu.map((b,i)=>{const t=b.taraf,p=b.p;return`<details class="lb-kart lb-bulgu${b.kritik?' acil':''}"${i<2?' open':''}><summary><span class="lb-b-ad"><b>${esc(t.ad)}</b>${b.derece?`<em>${esc(b.derece)}</em>`:''}</span><span class="lb-b-deger"><b>${bicim(b.v,p.ond??1)}</b> ${esc(p.birim)}<small>aralık ${refYazi(p,s.cins)}</small></span>${cetvel(b.v,b.lo,b.hi,b.yon)}</summary>
   <p class="lb-tek"><b>Tek başına ne söyler?</b> ${bagli(t.tek)}</p><p class="lb-kucuk"><a href="#/kaynaklar/${encodeURIComponent(t.ad)}">Bu bulgu için kaynak ara →</a></p>
   ${yapHtml(TEDAVI[p.id]?.[b.yon<0?'dusuk':'yuksek'],yapKapisi(p.id,b.yon<0?'dusuk':'yuksek',s.g,s.ek,yolId))}
   <div class="lb-iki"><div><h4>Olası nedenler</h4><ul>${t.neden.map(x=>`<li>${bagli(x)}</li>`).join('')}</ul></div><div><h4>Başka nelere bak</h4><ul>${t.bak.map(x=>`<li>${bagli(x)}</li>`).join('')}</ul></div></div>
   ${t.ftr?`<p class="lb-ftr"><b>FTR’de</b>${bagli(t.ftr)}</p>`:''}${p.tipik?'<p class="lb-kucuk">Bu parametrenin aralığı tipik erişkin aralığıdır; kendi laboratuvarının aralığıyla karşılaştır.</p>':''}</details>`}).join('')}</section>`:dis?`<section class="lb-kart"><h3>Aralık dışı: ${y.dis.map(i=>esc(P[i].ad)).join(', ')}</h3><p>Bu değer tek başına yorumlanmaz; yukarıdaki okumaya (kan gazı için asit-baz istasyonu) ve eksik değer önerilerine bak.</p></section>`:'<section class="lb-kart"><h3>Girilen değerlerin hepsi aralıkta</h3><p>Normal bir sonuç da bilgidir: birlikte okuma ve eksik değer önerilerine bak.</p></section>'}
 ${y.hesap.length||y.ab?.hesap?.length?`<section class="lb-bolum"><h2>Hesaplananlar</h2><table class="lb-hesap"><tbody>${[...y.hesap,...(y.ab?.hesap||[])].map(([a,d])=>`<tr><th scope="row">${esc(a)}</th><td>${esc(d)}</td></tr>`).join('')}</tbody></table></section>`:''}
 ${y.normal.length?`<p class="lb-kucuk">Aralıkta: ${y.normal.map(i=>esc(P[i].ad)).join(', ')}.</p>`:''}
 <p class="lb-uyari-alt">Karar desteğidir, tanı koymaz. Dozlar erişkin için genel bilgidir; kurum protokolü, kilo ve böbrek işlevi ile doğrula. Eşikler yaygın sınıflamalardır; kliniği, öyküyü ve önceki değerleri görmez. İçerik hekim kontrolü bekliyor.</p>`}

export async function tahlil(kap){cssYukle('css/tahlil.css','css/bag.css','css/klinik-kaynak.css');const s=oku();s.ek={};let sekme='biyo',zam=0;const bilinen=new Set; // bilinen: daha önce çizilmiş kart adları (kapatılan kart kapalı kalsın, yeni kart varsayılanıyla açılsın)
 const girdiHtml=p=>{const v=s.g[p.id];return`<label class="lb-g" data-lb-kutu="${p.id}"><span class="lb-g-ad">${esc(p.ad)}</span><input type="text" inputmode="decimal" autocomplete="off" data-lb="${p.id}" value="${v!=null?String(v).replace('.',','):''}" aria-label="${esc(p.ad)}${p.birim?' ('+esc(p.birim)+')':''}"><small><span data-lb-ref="${p.id}">${refYazi(p,s.cins)}</span>${p.birim?' '+esc(p.birim):''}</small><span class="lb-cetvel" aria-hidden="true"><i></i></span></label>`};
 kap.innerHTML=`<div class="lb">
  <header class="lb-hero"><div><span class="lb-etiket">Lab masası</span><h1>Değeri yaz, birlikte okuyalım</h1><p>Kliniğin laboratuvar ekranındaki parametreler. Tek değer ne söyler, hangi değerle netleşir, ayırıcı tanıda ne var, FTR’de neden önemli.</p></div>
   <form class="lb-hizli" data-lb-form><label for="lb-hizli">Hızlı giriş</label><div><input id="lb-hizli" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="na 130, k 3,1, cl 98, ph 7,28 …"><button type="submit">Oku</button></div><small>Kısaltma ya da ad yaz, Enter’a bas. Aşağıdaki kutulara tek tek de girebilirsin.</small><small data-lb-kalan role="status"></small><a class="lb-dg" href="#/kaynaklar">Klinik kaynak masası →</a></form>
  </header>
  <div class="lb-arac"><div class="lb-secim" role="group" aria-label="Cinsiyet (referans aralığı için)"><button type="button" data-lb-cins="K" aria-pressed="${s.cins==='K'}">Kadın</button><button type="button" data-lb-cins="E" aria-pressed="${s.cins==='E'}">Erkek</button></div>
   <div class="lb-secim" role="group" aria-label="Örnek kalitesi işaretleri">${ISARET.map(([id,ad,ac])=>`<button type="button" data-lb-isaret="${id}" aria-pressed="${s.isaret.includes(id)}" title="${esc(ac)}">${esc(ad)}</button>`).join('')}</div>
   <button type="button" class="lb-temizle" data-lb-temizle>Temizle</button></div>
  <div class="lb-izgara">
   <section class="lb-giris" aria-label="Değer girişi"><div class="lb-sekme" role="tablist">${GRUP.map(([id,ad])=>`<button type="button" role="tab" data-lb-sekme="${id}" aria-selected="${id===sekme}">${esc(ad)}<em data-lb-say="${id}" hidden></em></button>`).join('')}</div>
    ${GRUP.map(([id])=>`<div class="lb-panel" data-lb-panel="${id}"${id===sekme?'':' hidden'}>${PARAM.filter(p=>p.grup===id).map(girdiHtml).join('')}</div>`).join('')}
    <p class="lb-kucuk">Yüzde formül, PCT ve PDW yoruma katılmaz; mutlak sayılar kullanılır. Hormon, sedimentasyon, hemoglobin ve kan gazı aralıkları tipik erişkin değerleridir.</p></section>
   <div class="lb-sonuc" data-lb-sonuc aria-live="polite"></div>
  </div></div>`;
 const sonuc=$('[data-lb-sonuc]',kap);
 const sekmeAc=id=>{sekme=id;$$('[data-lb-sekme][role=tab]',kap).forEach(b=>b.setAttribute('aria-selected',b.dataset.lbSekme===id));$$('[data-lb-panel]',kap).forEach(p=>p.hidden=p.dataset.lbPanel!==id)};
 const kutular=()=>{for(const p of PARAM){const k=$(`[data-lb-kutu="${p.id}"]`,kap),v=s.g[p.id],c=$('.lb-cetvel',k);if(v==null){k.removeAttribute('data-durum');c.className='lb-cetvel';continue}
   const d=durum(p,v,s.cins);k.dataset.durum=d.kritik?'acil':d.yon<0?'d':d.yon>0?'y':'n';c.className='lb-cetvel dolu'+(d.yon<0?' d':d.yon>0?' y':'');$('i',c).style.left=konum(v,d.lo,d.hi).toFixed(1)+'%'}
  for(const[id]of GRUP){const n=PARAM.filter(p=>p.grup===id&&s.g[p.id]!=null).length,e=$(`[data-lb-say="${id}"]`,kap);e.textContent=n||'';e.hidden=!n}};
 // Açık kartlar yeniden çizimde açık kalsın (yazarken kapanmasın)
 const kartAd=d=>$('summary b',d)?.textContent;
 const ciz=()=>{clearTimeout(zam);const acik=new Set($$('details[open]',sonuc).map(kartAd));$$('details',sonuc).forEach(d=>bilinen.add(kartAd(d)));kutular();sonuc.innerHTML=sonucHtml(yorumla(s.g,{cins:s.cins,isaret:s.isaret}),s);$$('details',sonuc).forEach(d=>{if(bilinen.has(kartAd(d)))d.open=acik.has(kartAd(d))});yaz(s)};
 // Değer değişince o değere bağlı durum yanıtları (EKG, belirti…) silinir
 const degerYaz=(id,v)=>{if(s.g[id]===v||(v==null&&s.g[id]==null))return;if(v==null)delete s.g[id];else s.g[id]=v;yanitTemizle(s.ek,id)};
 const doldur=g=>{for(const[id,v]of Object.entries(g)){degerYaz(id,v);const i=$(`[data-lb="${id}"]`,kap);if(i)i.value=String(v).replace('.',',')}};
 const git=id=>{const p=P[id];if(!p)return;sekmeAc(p.grup);const i=$(`[data-lb="${id}"]`,kap);i?.focus({preventScroll:true});i?.closest('.lb-g')?.scrollIntoView({block:'center',behavior:'smooth'})};

 // "140" yazılırken 1 ve 14 değerlendirilmesin: duraklayınca (450 ms) ya da kutudan çıkınca okunur. Okunamayan yazım kutuyu işaretler.
 const al=i=>{const ham=i.value.trim(),v=sayi(ham,i.dataset.lb);if(ham&&v==null){i.setAttribute('aria-invalid','true');i.title='Yalnız sayı yaz (ondalık için virgül)'}else{i.removeAttribute('aria-invalid');i.removeAttribute('title')}degerYaz(i.dataset.lb,v);ciz()};
 const giris=e=>{const i=e.target.closest('[data-lb]');if(!i)return;clearTimeout(zam);zam=setTimeout(()=>{if(kap.isConnected)al(i)},450)};
 // Değer değişmediyse yeniden çizme: kutudan çıkıp sonuçlardaki bir düğmeye basılırken tıklama kaybolmasın
 const cikis=e=>{const i=e.target.closest('[data-lb]');if(!i)return;const ham=i.value.trim(),v=sayi(ham,i.dataset.lb);if(v===(s.g[i.dataset.lb]??null)&&!(ham&&v==null)&&!i.hasAttribute('aria-invalid')){clearTimeout(zam);return}al(i)};
 const gonder=e=>{if(!e.target.matches('[data-lb-form]'))return;e.preventDefault();const a=$('#lb-hizli',kap),{g,kalan}=ayristirTam(a.value),not=$('[data-lb-kalan]',kap);
  // Okunamayan yazım kutuda kalır ve söylenir; sessizce atılmaz
  not.textContent=kalan.length?`Okunamadı: ${kalan.join(', ')}. Kutuda bıraktım; adı düzelt ya da aşağıdaki kutuya gir.${kalan.some(x=>x.startsWith('co2 '))?' pCO₂ için “pco2”, bikarbonat (total CO₂) için “hco3” yaz.':''}`:'';
  if(Object.keys(g).length){doldur(g);a.value=kalan.join(', ');const ilk=P[Object.keys(g)[0]];if(ilk)sekmeAc(ilk.grup);ciz()}else{a.classList.add('yok');setTimeout(()=>a.classList.remove('yok'),600)}};
 const tik=e=>{const q=x=>e.target.closest(x);let b;
  if(b=q('[data-bag]')){e.preventDefault();const yk=i=>$(`[data-ay="${i}"]`,kap);bagAc(b.dataset.bag,b,{g:s.g,ek:s.ek,ad:i=>P[i]?.ad,git,yolVar:i=>!!yk(i),yol:i=>yk(i)?.scrollIntoView({block:'start',behavior:'smooth'})});return}
  if(b=q('[data-lb-sekme]')){sekmeAc(b.dataset.lbSekme);if(!b.matches('[role=tab]'))git(PARAM.find(p=>p.grup===sekme).id);return}
  if(b=q('[data-lb-cins]')){s.cins=b.dataset.lbCins;$$('[data-lb-cins]',kap).forEach(x=>x.setAttribute('aria-pressed',x===b));for(const p of PARAM)if(!Array.isArray(p.ref))$(`[data-lb-ref="${p.id}"]`,kap).textContent=refYazi(p,s.cins);ciz();return}
  if(b=q('[data-lb-isaret]')){const id=b.dataset.lbIsaret,v=!s.isaret.includes(id);s.isaret=v?[...s.isaret,id]:s.isaret.filter(x=>x!==id);b.setAttribute('aria-pressed',v);ciz();return}
  if(b=q('[data-ay-sec]')){const[id,d]=b.dataset.aySec.split(':');if(s.ek[id]===d)delete s.ek[id];else s.ek[id]=d;const o=b.dataset.aySec;ciz();$(`[data-ay-sec="${o}"]`,kap)?.focus({preventScroll:true});return}
  if(b=q('[data-ay-sor]')){import('./kaynak-arama.js').then(m=>m.kaynakPaletiAc(b,b.dataset.aySor)).catch(()=>{});return}
  if(q('[data-lb-temizle]')){s.g={};s.ek={};s.isaret=[];bilinen.clear();$('[data-lb-kalan]',kap).textContent='';$$('[data-lb]',kap).forEach(i=>{i.value='';i.removeAttribute('aria-invalid')});$$('[data-lb-isaret]',kap).forEach(x=>x.setAttribute('aria-pressed','false'));sonuc.innerHTML='';ciz();return}
  if(b=q('[data-lb-ornek]')){s.g={};s.ek={};s.isaret=[];bilinen.clear();$$('[data-lb-isaret]',kap).forEach(x=>x.setAttribute('aria-pressed','false'));$$('[data-lb]',kap).forEach(i=>{i.value='';i.removeAttribute('aria-invalid')});const g=ayristir(ORNEK[+b.dataset.lbOrnek][1]);doldur(g);sekmeAc(g.ph!=null?'gaz':P[Object.keys(g)[0]].grup);sonuc.innerHTML='';ciz();return}
  if(b=q('[data-lb-yol]')){$(`[data-ay="${b.dataset.lbYol}"]`,kap)?.scrollIntoView({block:'start',behavior:'smooth'});return}
  if(b=q('[data-lb-git]')){git(b.dataset.lbGit);return}};
 const sayiDeg=e=>{const i=e.target.closest('[data-ay-sayi]');if(!i)return;const q=SORU[i.dataset.aySayi],v=sayi(i.value);let hata=null;if(v==null)delete s.ek[i.dataset.aySayi];else if(v<q.min||v>q.max){delete s.ek[i.dataset.aySayi];hata=[i.dataset.aySayi,i.value,`${q.min}–${q.max} arasında olmalı`]}else s.ek[i.dataset.aySayi]=v;
  // Aralık dışı yanıtta da yeniden çizilir: eski kiloyla hesaplanmış doz ekranda kalmaz; yazılan değer kutuda hatalı işaretiyle durur.
  setTimeout(()=>{if(!kap.isConnected)return;const o=document.activeElement?.dataset?.aySayi;ciz();if(hata){const k=$(`[data-ay-sayi="${hata[0]}"]`,kap);if(k){k.value=hata[1];k.setAttribute('aria-invalid','true');k.title=hata[2]}}if(o)$(`[data-ay-sayi="${o}"]`,kap)?.focus({preventScroll:true})})};
 kap.addEventListener('change',sayiDeg);kap.addEventListener('change',cikis);kap.addEventListener('input',giris);kap.addEventListener('submit',gonder);kap.addEventListener('click',tik);
 ciz();
 return()=>{clearTimeout(zam);kap.removeEventListener('change',sayiDeg);kap.removeEventListener('change',cikis);kap.removeEventListener('input',giris);kap.removeEventListener('submit',gonder);kap.removeEventListener('click',tik)}}
