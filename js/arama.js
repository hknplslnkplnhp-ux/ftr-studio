// Arama ve bölge tüm-içerik sayfası (#/ara/<sorgu>):
// Bir bölge (omuz, diz, bel, boyun, kalça, el, ayak, dirsek, sırt, baş, sakroiliak) ya da konu yazıldığında
// ilgili bölge modülleri, 3B muayene testleri, poliklinik hastaları, şikâyetten teste zincirleri,
// klinik dedektif & radyoloji vakaları, mindmap dalları, gerçek muayene videoları, görsel hafıza simgeleri,
// anatomik yapılar ve nöroloji kayıtlarının tamamını tek sayfada toplar.
import {araTopla,UYGULAMA_MODULLERI,BOLGE,BOLGEAD,HAZIR,bolgeTest,GRUP,METAFOR} from '../data/arama-motor.js';
import {T} from '../data/testler.js';
import {uygulamaAra,TURAD} from '../data/uygulama-ara.js';
import './bag.js'; // [data-bag] tıklaması kavram penceresini açar
import {MINDMAP} from '../data/mindmap.js';
import {SENARYO_BOLGE} from '../data/senaryo-kayit.js';
import {VAKALAR} from '../data/vakalar.js';
import {YAPI_GORSEL} from '../data/anatomi-harita.js';
import {$,$$,esc,kare} from './ortak.js';
import {D} from './depo.js';
import {videoKarti} from './ders.js';
import {MERKEZ} from './mindmap.js';

const KATMAN_AD={kas:'Kas',kemik:'Kemik',tendon:'Tendon',ligament:'Bağ / Eklem',sinir:'Sinir',damar:'Damar',bursa:'Bursa'};
const duz=s=>String(s||'').replace(/<[^>]+>/g,'');

function bolgeModulKarti(b,s){
 const l=bolgeTest(b),ok=l.filter(t=>s.ders[t.id]?.okundu).length,ilk=l[0]?.id||'neer';
 const dedektifSayi=VAKALAR.filter(v=>(v.bolge==='boyun'?'servikal':v.bolge)===b).length;
 return`<article class="ar-bolge">
  <div class="ar-bolge-ust">
   <svg class="pn-glif ar-glif" viewBox="0 0 120 120" aria-hidden="true"><g class="pn-gi">${MERKEZ[b]||''}</g></svg>
   <div>
    <span class="ar-etiket">Bölge Merkezi</span>
    <h3><a href="#/bolge/${b}">${esc(BOLGEAD[b])}</a></h3>
    <p>${ok}/${l.length} muayene testi çalışıldı · 10 poliklinik hastası · 10 şikâyet senaryosu${MINDMAP[b]?` · ${MINDMAP[b].dallar.length} mindmap dalı`:''}</p>
   </div>
  </div>
  <div class="ar-bolge-bag">
   <a class="dg" href="#/bolge/${b}">Bölge sayfası (${l.length} test)</a>
   ${MINDMAP[b]?`<a class="dg" href="#/mindmap/${b}">✦ Mindmap</a>`:''}
   <a class="dg" href="#/poliklinik/${b}">Poliklinik (10 hasta)</a>
   ${SENARYO_BOLGE.includes(b)?`<a class="dg" href="#/senaryo/${b}">✦ Şikâyetten teste (10 vaka)</a>`:''}
   <a class="dg ikincil" href="#/kiyas/${ilk}">Testleri karşılaştır</a>
  </div>
 </article>`;
}

function uygulamaKarti(m){
 return`<a class="ar-modul" href="${m.yol}">
  <span class="ar-etiket">${esc(m.etiket)}</span>
  <h3>${esc(m.ad)}</h3>
  <p>${esc(m.aciklama)}</p>
 </a>`;
}

function testKarti(t,s){
 const bitti=!!s.ders[t.id]?.okundu;
 return`<article class="ar-kart ar-test ${bitti?'bitti':''}">
  <a class="ar-test-gor" href="#/test/${t.id}" aria-label="${esc(t.ad)} dersini aç">${kare(t.id,t.adim.length-1,{ok:false})}</a>
  <div class="ar-test-gov">
   <p class="ar-meta"><span>${esc(BOLGEAD[t.bolge])}</span> · <span>${esc(GRUP[t.grup]||'')}</span> · <span>${esc(t.tip)} test</span>${bitti?' · <b class="ar-ok">✓ Çalışıldı</b>':''}</p>
   <h3><a href="#/test/${t.id}">${esc(t.ad)}</a></h3>
   ${t.diger?.length?`<p class="ar-diger" lang="en">${t.diger.map(esc).join(' · ')}</p>`:''}
   <p class="ar-acik">${esc(t.amac)}</p>
   <div class="ar-aks">
    <a class="dg" href="#/test/${t.id}">Video &amp; 3B ders →</a>
    ${t.benzer?.[0]&&T[t.benzer[0]]?`<a class="cip" href="#/kiyas/${t.id}/${t.benzer[0]}">Kıyas: ${esc(T[t.benzer[0]].ad)}</a>`:''}
   </div>
  </div>
 </article>`;
}

function senaryoKarti({bolge:b,sira,s,bagliTestler}){
 const h=s.hasta||{};
 const kim=[h.yas&&`${h.yas} yaş`,h.cins==='K'?'Kadın':h.cins==='E'?'Erkek':'',h.meslek].filter(Boolean).join(' · ');
 return`<article class="ar-kart ar-senaryo">
  <p class="ar-meta"><span>${esc(BOLGEAD[b])}</span> · <span>Vaka ${sira}</span> · <span>${esc(kim)}</span></p>
  <h3>“${esc(s.baslik)}”</h3>
  <p class="ar-acik">${esc(h.oyku||s.sikayet?.soz||'')}</p>
  ${s.patoloji?.olasi?`<p class="ar-tani"><b>Olası tablo:</b> ${esc(s.patoloji.olasi)}</p>`:''}
  ${bagliTestler.length?`<div class="ar-cipler">${bagliTestler.map(id=>`<a class="cip" href="#/test/${id}">${esc(T[id].ad)}</a>`).join('')}</div>`:''}
  <div class="ar-aks">
   <a class="dg" href="#/poliklinik/${b}/${s.id}">Poliklinikte muayene et</a>
   <a class="dg ikincil" href="#/senaryo/${b}/${sira}">Şikâyetten teste (7 durak)</a>
  </div>
 </article>`;
}

function vakaKarti({v,bolge:b,radyo,radyoTurler},s){
 const puan=s.vaka?.[v.id],form=s.vakaForm?.[v.id];
 const durum=puan!=null?`En iyi puan: ${puan}`:form&&(form.bak?.length||Object.keys(form.an||{}).length)?'Sürüyor':'Çözülmedi';
 return`<article class="ar-kart ar-vaka">
  <p class="ar-meta"><span>${esc(BOLGEAD[b])}</span> · <span>Klinik dedektif</span>${radyoTurler.length?` · <b class="ar-rad">${esc(radyoTurler.join(' + '))}</b>`:''} · <span>${esc(durum)}</span></p>
  <h3><a href="#/vaka/${v.id}">${esc(v.ad)}</a></h3>
  <p class="ar-acik">${v.yas} yaş, ${esc(String(v.meslek||'').toLocaleLowerCase('tr'))}. ${esc(v.sikayet)}</p>
  ${radyo?.neden?`<p class="ar-kucuk"><b>Görüntüleme notu:</b> ${esc(radyo.neden)}</p>`:''}
  <div class="ar-aks"><a class="dg" href="#/vaka/${v.id}">Vaka formunu aç →</a></div>
 </article>`;
}

function mindmapKarti({bolge:b,no,dal:d,testler}){
 const ipucu=(d.tipp||[])[0]?duz(d.tipp[0]):d.motto||d.ust||'';
 const satirlar=(d.satir||[]).slice(0,3).map(r=>r.tani||r.yer||r.hedef||r.amac||r.man||'').filter(Boolean);
 return`<article class="ar-kart ar-mm" style="--r:${esc(d.renk||'#5a35b0')}">
  <p class="ar-meta"><span>${esc(BOLGEAD[b])} Mindmap</span> · <span>Dal ${no}</span></p>
  <h3><a href="#/mindmap/${b}">${esc(d.ad)}</a></h3>
  ${satirlar.length?`<p class="ar-acik">${esc(satirlar.join(' · '))}</p>`:''}
  ${ipucu?`<p class="ar-kucuk">${esc(ipucu)}</p>`:''}
  ${testler.length?`<div class="ar-cipler">${testler.slice(0,6).map(id=>`<a class="cip" href="#/test/${id}">${esc(T[id].ad)}</a>`).join('')}</div>`:''}
  <div class="ar-aks"><a class="dg ikincil" href="#/mindmap/${b}">Mindmap’te incele →</a></div>
 </article>`;
}

function yapiKarti({key,y,bolgeler}){
 const gor=YAPI_GORSEL[key];
 const ozet=y.klinik||y.fonk||y.konum||'';
 const testler=(y.test||[]).filter(id=>T[id]);
 return`<article class="ar-kart ar-yapi">
  ${gor?`<img class="ar-yapi-img" src="assets/anatomi/${gor.img}.webp" loading="lazy" alt="${esc(gor.yazi)}">`:''}
  <p class="ar-meta"><span>${esc(KATMAN_AD[y.katman]||y.katman)}</span> · <span>${bolgeler.map(b=>esc(BOLGEAD[b])).join(', ')}</span></p>
  <h3><button type="button" class="terim ar-yapi-bas" data-yapi="${esc(key)}">${esc(y.ad)}</button></h3>
  ${y.en?`<p class="ar-diger" lang="en">${esc(y.en)}</p>`:''}
  ${ozet?`<p class="ar-kucuk">${esc(ozet)}</p>`:''}
  <div class="ar-cipler">
   <button type="button" class="cip" data-yapi="${esc(key)}">Anatomi kartı</button>
   ${testler.slice(0,4).map(id=>`<a class="cip" href="#/test/${id}">${esc(T[id].ad)}</a>`).join('')}
  </div>
 </article>`;
}

function noroKarti(n){
 return`<article class="ar-kart ar-noro">
  ${n.metafor&&METAFOR[n.metafor]?`<div class="metafor ar-noro-m">${METAFOR[n.metafor]}</div>`:''}
  <div>
   <p class="ar-meta"><span>Nöroloji</span> · <span>${esc(n.tur)}</span></p>
   <h3><a href="${n.yol}">${esc(n.baslik)}</a></h3>
   <p class="ar-acik">${esc(n.ozet)}</p>
  </div>
 </article>`;
}

function bosAramaHtml(){
 return`<div class="ar-sayfa">
  <header class="sayfa">
   <p class="yol"><a href="#/pano">Pano</a> / Arama</p>
   <h1>Tüm içeriklerde ara</h1>
   <p>Üstteki ya da sol menüdeki arama kutusuna bir <b>bölge</b> (ör. <em>omuz, diz, bel, boyun, kalça, el, ayak, dirsek, sırt, baş, sakroiliak</em>), <b>test</b>, <b>şikâyet</b>, <b>anatomik yapı</b> ya da <b>bölüm</b> yaz; ilgili tüm içerikler burada açılır.</p>
  </header>
  <section class="ar-bolum">
   <h2>Bölgelere göre tüm içerikler</h2>
   <div class="ar-cipler ar-hizli">${BOLGE.filter(([b])=>HAZIR.includes(b)).map(([b,ad])=>`<a class="dg ikincil" href="#/ara/${encodeURIComponent(b)}">${esc(ad)} (${bolgeTest(b).length} test + tüm modüller)</a>`).join('')}</div>
  </section>
  <section class="ar-bolum">
   <h2>Çalışma bölümleri</h2>
   <div class="ar-izgara ar-moduller">${UYGULAMA_MODULLERI.map(uygulamaKarti).join('')}</div>
  </section>
 </div>`;
}

function kavramKarti({id,k,tur}){
 return`<article class="ar-kart ar-kavram">
  <p class="ar-meta"><span class="ar-rozet" style="background:${esc(tur.renk)};color:#fff">${esc(tur.ad)}</span> · <span>${esc(BOLGEAD[k.bolge]||'Klinik Güvenlik')}</span> · <span>${(k.gorsel||[]).length} görsel</span></p>
  <h3><button type="button" class="terim kv-terim" data-kavram="${esc(id)}">${esc(k.ad)}</button></h3>
  ${k.en?`<p class="ar-diger" lang="en">${esc(k.en)}</p>`:''}
  <p class="ar-acik">${esc(k.ozet)}</p>
  <div class="ar-aks">
   <button type="button" class="dg" data-kavram="${esc(id)}">◧ Görselli bilgi kartını aç</button>
   ${(k.testler||[]).slice(0,2).filter(t=>T[t]).map(t=>`<a class="cip" href="#/test/${esc(t)}">${esc(T[t].ad)}</a>`).join('')}
  </div>
 </article>`;
}

let istekNo=0;
export async function arama(kap,hamSorgu=''){
 const bu=++istekNo,q=String(hamSorgu||'').trim();
 if(!q){kap.innerHTML=bosAramaHtml();return}
 const R=await araTopla(q);
 if(bu!==istekNo)return;
 const s=D();
 // Konu kartı, kavram penceresi, Yatış anlatımı ve Lab değerleri (data/uygulama-ara.js)
 const U=uygulamaAra(q);R.toplam+=U.length;
 const uygKarti=x=>`<article class="ar-kart"><span class="ar-etiket">${esc(TURAD[x.tur])}</span><h3>${x.bag?`<button type="button" class="ar-bag" data-bag="${esc(x.bag)}" aria-haspopup="dialog">${esc(x.ad)}</button>`:`<a href="${esc(x.yol)}">${esc(x.ad)}</a>`}</h3><p>${esc(x.alt)}</p></article>`;

 if(!R.toplam){
  kap.innerHTML=`<div class="ar-sayfa">
   <header class="sayfa">
    <p class="yol"><a href="#/pano">Pano</a> / Arama</p>
    <h1>“${esc(R.sorgu)}” için sonuç bulunamadı</h1>
    <p>Başka bir terim dene ya da aşağıdaki bölgelerden birinin tüm içeriklerini aç:</p>
   </header>
   <div class="ar-cipler ar-hizli">${BOLGE.filter(([b])=>HAZIR.includes(b)).map(([b,ad])=>`<a class="dg ikincil" href="#/ara/${encodeURIComponent(b)}">${esc(ad)}</a>`).join('')}</div>
  </div>`;
  return;
 }

 const modSayi=R.bolgeler.length+R.uygulama.length;
 const vidSayi=R.videolar.length+R.ekVideolar.length;
 const KATEGORILER=[
  ['uyg','Konu, Kavram & Lab',U.length],
  ['modul','Bölge & Modüller',modSayi],
  ['kavram','Klinik Kavram & Patoloji',R.kavramlar.length],
  ['test','Muayene Testleri',R.testler.length],
  ['senaryo','Poliklinik & Şikâyet Vakaları',R.senaryolar.length],
  ['mindmap','Mindmap Dalları',R.mindmap.length],
  ['video','Gerçek Muayene Videoları',vidSayi],
  ['yapi','Anatomik Yapılar',R.yapilar.length],
  ['noro','Nöroloji',R.noro.length]
 ].filter(([,,n])=>n>0);

 const baslik=R.safBolge?`${esc(BOLGEAD[R.safBolge])} <small>· tüm içerikler</small>`:`“${esc(R.sorgu)}” <small>· tüm içerikler</small>`;
 const ozetParca=KATEGORILER.map(([,ad,n])=>`${n} ${ad.toLocaleLowerCase('tr')}`).join(' · ');

 kap.innerHTML=`<div class="ar-sayfa">
  <header class="ar-bas">
   <p class="yol"><a href="#/pano">Pano</a> / Arama</p>
   <h1>${baslik}</h1>
   <p class="ar-ozet"><b>${R.toplam} içerik:</b> ${esc(ozetParca)}</p>
  </header>

  <nav class="ar-sek" aria-label="İçerik türleri">
   <button type="button" class="cip" data-ar-kat="hepsi" aria-pressed="true">Tümü (${R.toplam})</button>
   ${KATEGORILER.map(([k,ad,n])=>`<button type="button" class="cip" data-ar-kat="${k}" aria-pressed="false">${esc(ad)} (${n})</button>`).join('')}
  </nav>

  ${U.length?`<section class="ar-bolum" data-kat="uyg">
   <header class="ar-b-ust"><h2>Konu kartları, kavramlar ve Lab</h2><span>${U.length}</span></header>
   <div class="ar-izgara ar-uyg">${U.map(uygKarti).join('')}</div>
  </section>`:''}

  ${modSayi?`<section class="ar-bolum" data-kat="modul">
   <header class="ar-b-ust"><h2>Bölge merkezi ve çalışma modülleri</h2><span>${modSayi}</span></header>
   ${R.bolgeler.map(b=>bolgeModulKarti(b,s)).join('')}
   ${R.uygulama.length?`<div class="ar-izgara ar-moduller">${R.uygulama.map(uygulamaKarti).join('')}</div>`:''}
  </section>`:''}

  ${R.kavramlar.length?`<section class="ar-bolum" data-kat="kavram">
   <header class="ar-b-ust"><h2>Görselli klinik kavram, patoloji ve sendrom kartları</h2><span>${R.kavramlar.length} kavram</span></header>
   <div class="ar-izgara ar-kavramlar">${R.kavramlar.map(kavramKarti).join('')}</div>
  </section>`:''}

  ${R.testler.length?`<section class="ar-bolum" data-kat="test">
   <header class="ar-b-ust"><h2>Muayene testleri ve 3B dersler</h2><span>${R.testler.length} test</span></header>
   <div class="ar-izgara ar-testler">${R.testler.map(t=>testKarti(t,s)).join('')}</div>
  </section>`:''}

  ${R.senaryolar.length?`<section class="ar-bolum" data-kat="senaryo">
   <header class="ar-b-ust"><h2>Poliklinik hastaları ve Şikâyetten teste vakaları</h2><span>${R.senaryolar.length} vaka</span></header>
   <div class="ar-izgara ar-senaryolar">${R.senaryolar.map(senaryoKarti).join('')}</div>
  </section>`:''}

  ${false&&R.vakalar.length?`<section class="ar-bolum" data-kat="vaka">
   <header class="ar-b-ust"><h2>Klinik dedektif form vakaları ve radyoloji</h2><span>${R.vakalar.length} vaka</span></header>
   <div class="ar-izgara ar-vakalar">${R.vakalar.map(v=>vakaKarti(v,s)).join('')}</div>
  </section>`:''}

  ${R.mindmap.length?`<section class="ar-bolum" data-kat="mindmap">
   <header class="ar-b-ust"><h2>Mindmap dalları ve klinik ipuçları</h2><span>${R.mindmap.length} dal</span></header>
   <div class="ar-izgara ar-mindmap">${R.mindmap.map(mindmapKarti).join('')}</div>
  </section>`:''}

  ${vidSayi?`<section class="ar-bolum" data-kat="video">
   <header class="ar-b-ust"><h2>Gerçek muayene videoları</h2><span>${vidSayi} video</span></header>
   <div class="videolar">${R.videolar.map(t=>videoKarti(t,1)).join('')}</div>
   ${R.ekVideolar.map(v=>`<p class="ar-ek-video"><b>Bütüncül muayene videosu:</b> <a target="_blank" rel="noopener noreferrer" href="${v.url}">${esc(v.ad)} ↗</a> <span class="kucuk">(${esc(v.kaynak)})</span></p>`).join('')}
  </section>`:''}

  ${R.yapilar.length?`<section class="ar-bolum" data-kat="yapi">
   <header class="ar-b-ust"><h2>Anatomik yapılar</h2><span>${R.yapilar.length} yapı</span></header>
   <div class="ar-izgara ar-yapilar">${R.yapilar.map(yapiKarti).join('')}</div>
  </section>`:''}

  ${R.noro.length?`<section class="ar-bolum" data-kat="noro">
   <header class="ar-b-ust"><h2>Nöroloji laboratuvarı</h2><span>${R.noro.length} kayıt</span></header>
   <div class="ar-izgara ar-norolar">${R.noro.map(noroKarti).join('')}</div>
  </section>`:''}
 </div>`;

 kap.onclick=e=>{
  const b=e.target.closest('[data-ar-kat]');if(!b)return;
  const kat=b.dataset.arKat;
  $$('[data-ar-kat]',kap).forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('.ar-bolum[data-kat]',kap).forEach(sec=>{sec.hidden=kat!=='hepsi'&&sec.dataset.kat!==kat});
 };
}
