// Konu çalışma: #/konu. "Bilgi triyajı": uygulama bugün neyi çalışacağına karar verir, sen yalnız başlarsın.
//  #/konu                 vizit: tek kutu (ara + bugün gördüm), günün planı, triyaj tahtası, şikâyet, masalar, eksik haritası
//  #/konu/<id>[/<sv>]     konu sayfası: cep kartı + beş derinlik (sonda)
//  #/konu/cep             vurgular: hasta başında 10 saniyelik bakış
//  #/konu/sikayet/<id>    şikâyetten konuya
//  #/konu/ayir[/<id>]     ayırıcı tanı masaları (tablo + sına)
//  #/konu/tekrar          vadesi gelen kartlar + hocanın soruları
//  #/konu/gunluk          klinik günlük, hocam sordu, istek defteri, Claude'a sor
// Veri data/konu*.js, kurallar js/konu-motor.js (saf). Durum depo içinde D().konu: yedeğe girer. Hasta kimliği saklanmaz.
import {MODUL,MODULAD,KONU as TEMEL,SIKAYET,KARSI,KARSIAD} from '../data/konu.js';
import * as M from './konu-motor.js';import {D,kaydet,odul} from './depo.js';import {$,$$,esc,bildir,karis} from './ortak.js';
import {bagDom} from './bag.js';import {ANATOMI} from '../data/anatomi.js';import {anatomiBag} from './anatomi.js';import {yatan} from './oda-motor.js';import {cssYukle} from './daktilo.js';import {norm} from '../data/arama-motor.js';import {BOLGEAD} from '../data/testler.js';

const MID=MODUL.map(m=>m.id);
const S=()=>{const d=D();if(!d.konu||!d.konu.__onarildi){d.konu=M.onarDurum(d.konu);Object.defineProperty(d.konu,'__onarildi',{value:true,enumerable:false})}
 // serviste yatan konular her okumada güncel (kaydedilmez: kaynağı D().oda)
 Object.defineProperty(d.konu,'yatan',{value:yatan(d.oda),enumerable:false,configurable:true});return d.konu};
/** Kütüphane + bu cihazdaki taslaklar (doğrulanmamış, damgalı). */
const HEPSI=()=>({...Object.fromEntries(Object.entries(S().taslak).filter(([,k])=>!M.dogrula(k,MID).length)),...TEMEL});
const tarih=z=>new Date(z).toLocaleDateString('tr-TR',{day:'numeric',month:'long'});
const gunOnce=z=>{const g=Math.floor((Date.now()-z)/M.GUN);return g<=0?'bugün':g===1?'dün':g+' gün önce'};
const V=M.vurgu,yuzde=x=>Math.round(x*100);

// ---- ortak parçalar ----
/** Triyaj etiketi: P sınıfı renkle, acil ise ünlemle. */
const etiket=(k,o)=>`<span class="kt-p p${o.p}${k.acil?' acil':''}" title="${M.PAD[o.p]}${k.acil?' · atlanması tehlikeli':''}">P${o.p}</span>`;
/** Sonda: beş çentikli derinlik ölçer. Dolu çentik = o seviyenin sorusu doğru bilindi. */
const sonda=(d,id,buyuk)=>{const tm=d.k[id]?.tm||{},n=M.seviye(d,id);return`<span class="sonda${buyuk?' buyuk':''}" role="img" aria-label="Beş seviyeden ${n} tanesi tamam">${[1,2,3,4,5].map(i=>`<i class="${tm[i]?'dolu':''}${i===5?' son':''}"></i>`).join('')}</span>`};
const konuSatir=(k,o,d)=>`<a class="kt-kon" href="#/konu/${k.id}">${etiket(k,o)}<span class="kt-ad">${esc(k.ad)}${k.durum==='taslak'?'<em class="taslak">taslak</em>':''}</span>${sonda(d,k.id)}</a>`;
const geri=(ad='Konu çalışma',yol='#/konu')=>`<a class="kt-geri" href="${yol}">‹ ${ad}</a>`;
const liste=(a,sinif='')=>`<ul class="kt-l ${sinif}">${a.map(x=>`<li>${V(x)}</li>`).join('')}</ul>`;
const cift=a=>`<dl class="kt-cift">${a.map(([x,y])=>`<div><dt>${V(x)}</dt><dd>${V(y)}</dd></div>`).join('')}</dl>`;

// ---- soru kutusu (konu sayfası + tekrar ortak) ----
const soruHtml=(k,i,acik)=>{const q=k.soru[i];return`<div class="kt-soru" data-soru="${k.id}:${i}"><p class="kt-s">${esc(q.s)}</p><div class="kt-sec">${q.sec.map((s,j)=>`<button type="button" data-sec="${j}">${esc(s)}</button>`).join('')}</div><p class="kt-neden" hidden></p>${acik||''}</div>`};
function soruYanit(kutu,j){const[id,i]=kutu.dataset.soru.split(':'),k=HEPSI()[id],q=k?.soru[+i];if(!q||kutu.dataset.bitti)return null;const dogru=j===q.d,d=S();
 M.cevapla(d,k,+i,dogru);kutu.dataset.bitti=dogru?'d':'y';$$('[data-sec]',kutu).forEach((b,n)=>{b.disabled=true;if(n===q.d)b.classList.add('dogru');else if(n===j)b.classList.add('yanlis')});
 const n=$('.kt-neden',kutu);n.hidden=false;n.innerHTML=`<b>${dogru?'Doğru.':'Yanlış.'}</b> ${esc(q.n)}${dogru?'':' <button type="button" class="kt-yine" data-yine>Yeniden dene</button>'}`;
 if(dogru)odul(`konu:${id}:${i}`,10);kaydet();return{k,q,dogru}}
const soruSifirla=kutu=>{delete kutu.dataset.bitti;$$('[data-sec]',kutu).forEach(b=>{b.disabled=false;b.className=''});$('.kt-neden',kutu).hidden=true};

// ================= vizit (ana sayfa) =================
function vizit(k){const d=S(),H=HEPSI(),sira=M.sirala(Object.values(H),d),p=M.plan(H,d,d.sure,Date.now(),KARSI),z=M.zayif(d),v=M.vadeli(d,H).length+M.hocaVadeli(d).filter(h=>h.sn).length;
 const isSatir=(x,n)=>{const no=`<b class="kt-no">${n+1}</b>`;
  if(x.tur==='tekrar')return`<li><a href="#/konu/tekrar">${no}<span class="kt-is"><strong>Aktif tekrar</strong><small>${x.adet} kart vadesi geldi</small></span><span class="kt-dk">${x.dk} dk</span></a></li>`;
  if(x.tur==='ayir'){const g=KARSIAD[x.id];return`<li><a href="#/konu/ayir/${g.id}">${no}<span class="kt-is"><strong>${esc(g.ad)}</strong><small>Ayırıcı tanı masası · ${esc(g.hedef)}</small></span><span class="kt-dk">${x.dk} dk</span></a></li>`}
  const t=H[x.id];return`<li><a href="#/konu/${t.id}/${x.sv}">${no}<span class="kt-is"><strong>${esc(t.ad)}</strong><small>${x.svs.map(s=>M.SEVIYE[s].ad).join(' + ')}${x.neden.length?' · '+x.neden.map(esc).join(', '):''}</small></span><span class="kt-dk">${x.dk} dk</span></a></li>`};
 // aynı konunun art arda iki seviyesi tek satırda gösterilir
 const satirlar=p.is.reduce((a,x)=>{const s=a.at(-1);if(x.tur==='seviye'&&s?.tur==='seviye'&&s.id===x.id){s.svs.push(x.sv);s.dk+=x.dk}else a.push({...x,svs:[x.sv]});return a},[]);
 const ilk=p.is[0],ilkYol=!ilk?'':ilk.tur==='tekrar'?'#/konu/tekrar':ilk.tur==='ayir'?'#/konu/ayir/'+ilk.id:`#/konu/${ilk.id}/${ilk.sv}`;
 const serit=n=>{const l=sira.filter(x=>x.o.p===n);return`<section class="kt-serit p${n}"><h3><span class="kt-p p${n}">P${n}</span>${M.PAD[n]}<small>${l.filter(x=>M.seviye(d,x.k.id)>=4).length}/${l.length}</small></h3><div data-serit="${n}">${l.map(x=>`<div data-m="${x.k.modul}">${konuSatir(x.k,x.o,d)}</div>`).join('')||`<p class="kt-bos">${n===4?'Nadir konular gördükçe istek defterinden buraya eklenir.':'Bu sınıfta konu yok.'}</p>`}</div></section>`};
 const hr=M.harita(d);
 k.innerHTML=`<div class="kt">
 <header class="kt-sahne">
  <div class="kt-bas"><h1>Bugün ne çalışmalıyım?</h1><p>Her şeyi öğrenme. Hasta başında en çok işine yarayacak bilgiyle başla; gerisini sıra geldikçe açarım.</p></div>
  <div class="kt-kutu"><label for="kt-ara">Hastalık yaz: vurgularını gör ya da bugün gördüğün hasta olarak kaydet</label><input id="kt-ara" type="search" autocomplete="off" placeholder="ör. Wegener, bel ağrısı, spastisite…"><div id="kt-bul" role="region" aria-live="polite"></div></div>
  <div class="kt-plan">
   <div class="kt-plan-ust"><h2>Günün planı</h2><div class="kt-sure" role="group" aria-label="Bugün ne kadar vaktin var?">${[15,30,60].map(n=>`<button type="button" data-sure="${n}" aria-pressed="${d.sure===n}">${n} dk</button>`).join('')}</div>
    <label class="kt-rot">Rotasyon<select data-rot><option value="">Belirtmedim</option>${MODUL.map(m=>`<option value="${m.id}" ${d.rot===m.id?'selected':''}>${m.ad}</option>`).join('')}</select></label></div>
   ${p.is.length?`<ol class="kt-isler">${satirlar.map(isSatir).join('')}</ol><div class="kt-plan-alt"><a class="dg kt-basla" href="${ilkYol}">Başla</a><span>${p.toplam} dakikalık iş. Sıra: tekrar, gördüğün hasta, atlanmaması gereken, en yüksek öncelik.</span></div>`:'<p class="kt-bos">Bugünlük sıra boş: bütün konularda dört seviyeyi bitirmişsin. Ayırıcı tanı masalarına ya da 5. seviyeye bakabilirsin.</p>'}
  </div>
 </header>
 <nav class="kt-kisayol" aria-label="Konu çalışma araçları"><a href="#/konu/cep"><b>Cep</b><small>vurgular, 10 saniye</small></a><a href="#/konu/tekrar"><b>Tekrar</b><small>${v?v+' kart bekliyor':'vadesi gelen yok'}</small></a><a href="#/konu/ayir"><b>Ayırıcı tanı</b><small>${KARSI.length} masa</small></a><a href="#/oda"><b>Servis</b><small>${Object.keys(d.yatan).length?Object.keys(d.yatan).length+' yatan konu planda':'odalar ve yatan hastalar'}</small></a><a href="#/konu/gunluk"><b>Günlük</b><small>${d.gun.length} hasta · ${d.hoca.length} soru</small></a></nav>
 <section class="kt-bolum"><div class="kt-bolum-bas"><h2>Triyaj tahtası</h2><p>Konular önem sırasına dizili. Renk sınıfı, çentikler kaç seviye bitirdiğini gösterir.</p></div>
  <div class="kt-suz" role="group" aria-label="Modüle göre süz"><button type="button" class="cip" data-suz="" aria-pressed="true">Hepsi</button>${MODUL.map(m=>`<button type="button" class="cip" data-suz="${m.id}" aria-pressed="false" title="${m.acik}">${m.ad}</button>`).join('')}</div>
  <div class="kt-tahta">${[1,2,3,4].map(serit).join('')}</div></section>
 <section class="kt-bolum"><div class="kt-bolum-bas"><h2>Şikâyetle gir</h2><p>Hasta tanıyla değil şikâyetle gelir.</p></div><div class="kt-sik">${SIKAYET.map(s=>`<a href="#/konu/sikayet/${s.id}">“${esc(s.ad)}”</a>`).join('')}</div></section>
 <section class="kt-bolum kt-iki"><div><div class="kt-bolum-bas"><h2>Eksik haritam</h2><p>${z?`En zayıf alanın <b>${z.ad.toLocaleLowerCase('tr')}</b>. Plan bunu hesaba katar.`:'Soru yanıtladıkça dolar; hangi beceride eksik olduğunu gösterir.'}</p></div>
   <div class="kt-harita">${hr.map(x=>`<div class="${z?.f===x.f?'zayif':''}"><span>${x.ad}</span><i style="--o:${x.oran??0}"></i><b>${x.toplam?yuzde(x.oran)+'%':'–'}</b></div>`).join('')}</div></div>
  <div><div class="kt-bolum-bas"><h2>Son gördüklerim</h2><p>Hasta adı yazma; yalnız hastalık kaydedilir.</p></div>${d.gun.length?`<ul class="kt-gun">${d.gun.slice(0,5).map(g=>{const t=H[g.id];return`<li>${t?`<a href="#/konu/${t.id}">${esc(t.ad)}</a>`:`<span>${esc(g.ad)}</span>`}<small>${esc(g.yer||'')} · ${gunOnce(g.z)}${t?` · ${yuzde(M.ustalik(d,t))}%`:' · istek defterinde'}</small></li>`}).join('')}</ul><a class="kt-ok" href="#/konu/gunluk">Günlüğün tamamı</a>`:'<p class="kt-bos">Henüz kayıt yok. Yukarıdaki kutuya bugün gördüğün hastalığı yaz.</p>'}</div></section>
 <p class="kt-uyari">İçerik genel klinik bilgidir ve hekim kontrolü bekliyor; doz ve sayısal eşik içermez. Öncelik puanı bir çalışma sırası önerisidir, doğrulanmış klinik ölçek değildir.</p></div>`;
 const ara=$('#kt-ara',k),bul=$('#kt-bul',k);
 const bulCiz=()=>{const q=ara.value.trim(),nq=norm(q);if(nq.length<2){bul.innerHTML='';return}const d=S(),H=HEPSI(),r=Object.values(H).filter(t=>norm(t.ad+' '+(t.en||'')+' '+t.id.replace(/_/g,' ')).includes(nq)).slice(0,4);
  bul.innerHTML=(r.length?r.map(t=>{const o=M.oncelik(t,d);return`<article class="kt-sonuc">${konuSatir(t,o,d)}${liste(t.cep.slice(0,3),'cep')}<div class="kt-gordum"><span>Bugün gördüm:</span>${M.YER.map(y=>`<button type="button" data-gordum="${t.id}" data-yer="${y}">${y}</button>`).join('')}</div></article>`}).join(''):
   `<article class="kt-sonuc yok"><p><b>“${esc(q)}”</b> kütüphanede yok. Kaydedersen istek defterine düşer; oradan hazır istemle Claude’a sorup kartını ekleyebilirsin.</p><div class="kt-gordum"><span>Bugün gördüm:</span>${M.YER.map(y=>`<button type="button" data-gordum="" data-yer="${y}">${y}</button>`).join('')}</div></article>`)};
 ara.oninput=bulCiz;
 k.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=S();
  if(b.dataset.sure){d.sure=+b.dataset.sure;kaydet(true);return vizit(k)}
  if('suz'in b.dataset){$$('[data-suz]',k).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-m]',k).forEach(x=>x.hidden=!!b.dataset.suz&&x.dataset.m!==b.dataset.suz);return}
  if('gordum'in b.dataset){const ad=ara.value.trim();gordum(b.dataset.gordum,b.dataset.gordum?HEPSI()[b.dataset.gordum].ad:ad,b.dataset.yer);if(b.dataset.gordum)location.hash='#/konu/'+b.dataset.gordum;else location.hash='#/konu/gunluk'}};
 k.onchange=e=>{if(e.target.matches('[data-rot]')){S().rot=e.target.value;kaydet(true);vizit(k)}}}
function gordum(id,ad,yer,eksik=[]){const d=S();d.gun.unshift({id:id||'',ad,yer,eksik,z:Date.now()});d.gun.length=Math.min(d.gun.length,300);
 if(!id&&!d.istek.some(x=>norm(x.ad)===norm(ad)))d.istek.unshift({ad,z:Date.now()});kaydet();bildir(id?'Günlüğe eklendi, önceliği yükseldi.':'İstek defterine eklendi.')}

// ================= konu sayfası =================
function konuSayfa(k,id,svIstek){const H=HEPSI(),t=H[id];if(!t){k.innerHTML=`<div class="kt">${geri()}<h1>Konu bulunamadı</h1><p>Bu konu kütüphanede yok. <a href="#/konu/gunluk">İstek defterine</a> ekleyebilirsin.</p></div>`;return}
 const d=S(),o=M.oncelik(t,d),sn=M.sonraki(d,id),ac=+svIstek||sn||1,g=M.gorulme(d,id),masa=KARSI.filter(x=>x.konu?.includes(id)),sik=SIKAYET.filter(s=>s.dal.some(x=>x.konu.includes(id))),hoca=d.hoca.filter(h=>h.id===id);
 const sorular=sv=>t.soru.map((q,i)=>q.sv===sv?soruHtml(t,i):'').join('');
 const ic={1:()=>`<p class="kt-tanim">${V(t.tani.tanim)}</p><p class="kt-profil"><b>Tipik hasta</b>${V(t.tani.profil)}</p><h4>Karakteristik bulgular</h4>${liste(t.tani.uclu,'iri')}`,
  2:()=>`<div class="kt-iki"><div><h4>Hangi hastada şüphelen?</h4>${liste(t.koy.suphe)}</div><div><h4>Tanıyı destekler</h4>${liste(t.koy.destek,'arti')}</div></div><h4>Tanıyla uyumsuz</h4>${liste(t.koy.uyumsuz,'eksi')}<h4>Hangi tetkik, ne zaman?</h4>${cift(t.koy.tetkik)}<h4>Klinik tuzak</h4>${liste(t.koy.tuzak,'tuzak')}`,
  3:()=>`<p class="kt-ara-not">En çok karışanlar ve seni ayrıma götüren tek özellik.</p>${cift(t.ayir)}${masa.length?`<p class="kt-masalar">${masa.map(m=>`<a class="cip" href="#/konu/ayir/${m.id}">Masa: ${esc(m.ad)}</a>`).join('')}</p>`:''}`,
  4:()=>`<h4>İlk yaklaşım</h4>${liste(t.yonet.ilk,'sira')}<h4>Rehabilitasyon</h4>${liste(t.yonet.rehab)}${t.yonet.ilac.length?`<h4>İlaçları tanı</h4>${cift(t.yonet.ilac)}`:''}<h4>Ne zaman danış, sevk et?</h4>${liste(t.yonet.sevk)}<h4>Sık yapılan hata</h4>${liste(t.yonet.hata,'tuzak')}<h4>Dosyaya örnek not</h4><p class="kt-not">${esc(t.not)}</p>`,
  5:()=>`<p class="kt-ara-not">Şimdilik zorunlu değil. İlk dört seviye oturunca buradaki başlıkları güncel kılavuzdan çalış; bitirdiğinde işaretle.</p>${liste(t.uzman)}<button type="button" class="dg ikincil" data-uzman>${d.k[id]?.tm?.[5]?'Çalıştım ✓':'Bu başlıkları çalıştım'}</button>`};
 const kat=sv=>{const tamam=!!d.k[id]?.tm?.[sv],s=M.SEVIYE[sv];return`<details class="kt-kat${tamam?' tamam':''}${sv===5?' uzman':''}" data-sv="${sv}" ${sv===ac?'open':''}><summary><span class="kt-kat-no">${sv}</span><span class="kt-kat-ad">${s.uzun}</span><small>${sv===5?'isteğe bağlı':s.dk+' dk'}${tamam?' · tamam':sv===sn?' · sıradaki':''}</small></summary><div class="kt-kat-ic">${ic[sv]()}${sv<5?`<div class="kt-kontrol"><h4>Öğrendin mi?</h4>${sorular(sv)}</div><div class="kt-sonra" hidden></div>`:''}</div></details>`};
 k.innerHTML=`<div class="kt kt-konu">${geri()}
 <header class="kt-kbas"><div class="kt-kust">${etiket(t,o)}<span>${MODULAD[t.modul]||t.modul}</span>${t.durum==='taslak'?'<em class="taslak">taslak · doğrulanmadı</em>':''}${g?`<em class="kt-gor">${gunOnce(g.z)} gördün</em>`:''}${d.yatan[id]?`<a class="kt-gor kt-yatan" href="#/oda">${d.yatan[id].map(esc).join(', ')}: yatıyor</a>`:''}</div>
  <h1>${esc(t.ad)}</h1>${t.en?`<p class="kt-en">${esc(t.en)}</p>`:''}
  <div class="kt-kdurum">${sonda(d,id,true)}<span>${sn?`Sıradaki: <b>${M.SEVIYE[sn].uzun}</b>, ${M.SEVIYE[sn].dk} dk`:'Dört seviye tamam. Kartlar aralıklı tekrarla geri gelir.'}</span></div>
  <details class="kt-neden-p"><summary>Öncelik ${o.puan}/100 · ${o.neden.map(esc).join(', ')}</summary><div class="kt-kr">${[['sik','Karşılaşma sıklığı'],['risk','Atlanmasının riski'],['pratik','Pratikte kullanım'],['eksik','Bilgi eksiğin'],['rot','Rotasyonla ilişki']].map(([a,ad])=>`<div><span>${ad}</span><i style="--o:${o.kirilim[a]/5}"></i><b>${Math.round(o.kirilim[a])}/5</b></div>`).join('')}</div></details></header>
 <section class="kt-cep" aria-label="Cep kartı"><h2>Cep kartı</h2>${liste(t.cep,'cep')}</section>${ANATOMI.filter(a=>a.konu?.includes(t.id)).map(a=>anatomiBag(a.id)).join('')}
 <section class="kt-bayrak"><h2>Asla atlama</h2>${liste(t.bayrak)}</section>
 <div class="kt-katlar">${[1,2,3,4,5].map(kat).join('')}</div>
 <section class="kt-ftr"><h2>FTR hekimi olarak beni ne ilgilendirir?</h2>${liste(t.ftr)}</section>
 ${hoca.length?`<section class="kt-ek"><h2>Hocam bu konuda sordu</h2><ul class="kt-l">${hoca.map(h=>`<li>${esc(h.s)}${h.c?`<small> — ${esc(h.c)}</small>`:''}</li>`).join('')}</ul></section>`:''}
 <section class="kt-ek"><h2>Buradan devam et</h2><p class="kt-masalar"><a class="cip" href="#/kaynaklar/${encodeURIComponent(t.ad)}">Klinik kaynaklar</a>${sik.map(s=>`<a class="cip" href="#/konu/sikayet/${s.id}">“${esc(s.ad)}”</a>`).join('')}${masa.map(m=>`<a class="cip" href="#/konu/ayir/${m.id}">Masa: ${esc(m.ad)}</a>`).join('')}${t.bolge&&BOLGEAD[t.bolge]?`<a class="cip" href="#/bolge/${t.bolge}">${BOLGEAD[t.bolge]} testleri</a><a class="cip" href="#/mindmap/${t.bolge}">Mindmap</a><a class="cip" href="#/poliklinik/${t.bolge}">Poliklinikte hasta gör</a>`:''}</p>
  <div class="kt-gordum acik"><span>Bu hastalığı bugün gördüm:</span>${M.YER.map(y=>`<button type="button" data-gordum="${id}" data-yer="${y}">${y}</button>`).join('')}</div>
  <form class="kt-hoca" data-hoca="${id}"><label>Hocam bu konuda sordu<input name="s" required maxlength="300" placeholder="Soruyu yaz"></label><label>Yanıtı (istersen)<input name="c" maxlength="400" placeholder="Öğrendiğin yanıt"></label><button class="dg ikincil">Soru bankama ekle</button></form></section>
 <p class="kt-uyari">${t.durum==='taslak'?'Bu kart yapay zekâ taslağıdır, doğrulanmadı. Hasta kararında kullanma.':'Genel klinik bilgi; hekim kontrolü bekliyor.'} Güncelleme: ${esc(t.guncel||'–')}</p></div>`;
 bagDom(k,'.kt-cep,.kt-bayrak,.kt-kat,.kt-ftr',id);
 const katKontrol=sv=>{const kat=$(`.kt-kat[data-sv="${sv}"]`,k),hepsi=$$('.kt-soru',kat);if(!hepsi.length||!hepsi.every(x=>x.dataset.bitti==='d'))return;const d=S();if(!d.k[id]?.tm?.[sv]){M.seviyeTamam(d,id,sv);odul(`konusv:${id}:${sv}`,15);kaydet()}
  kat.classList.add('tamam');$('.kt-kdurum',k).innerHTML=`${sonda(d,id,true)}<span>${M.sonraki(d,id)?`Sıradaki: <b>${M.SEVIYE[M.sonraki(d,id)].uzun}</b>`:'Dört seviye tamam.'}</span>`;
  const p=M.plan(HEPSI(),d,d.sure,Date.now(),KARSI).is[0],sonra=$('.kt-sonra',kat),bu=sv<4?`<button type="button" class="dg" data-ac="${sv+1}">${M.SEVIYE[sv+1].uzun} (${M.SEVIYE[sv+1].dk} dk)</button>`:'';
  const plan=p&&!(p.tur==='seviye'&&p.id===id)?`<a class="dg ikincil" href="${p.tur==='tekrar'?'#/konu/tekrar':p.tur==='ayir'?'#/konu/ayir/'+p.id:`#/konu/${p.id}/${p.sv}`}">Plandaki sıradaki: ${esc(p.tur==='tekrar'?'Aktif tekrar':p.tur==='ayir'?KARSIAD[p.id].ad:HEPSI()[p.id].ad)}</a>`:'';
  sonra.hidden=false;sonra.innerHTML=`<p><b>${M.SEVIYE[sv].ad} seviyesi tamam.</b> Sorular birkaç gün sonra tekrar önüne gelecek.</p>${bu}${plan}<a class="kt-ok" href="#/konu">Plana dön</a>`};
 k.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.sec){const kutu=b.closest('.kt-soru');if(soruYanit(kutu,+b.dataset.sec))katKontrol(+kutu.closest('.kt-kat').dataset.sv);return}
  if('yine'in b.dataset)return soruSifirla(b.closest('.kt-soru'));
  if(b.dataset.ac){const kat=$(`.kt-kat[data-sv="${b.dataset.ac}"]`,k);kat.open=true;kat.scrollIntoView({block:'start',behavior:'smooth'});return}
  if('uzman'in b.dataset){M.seviyeTamam(S(),id,5);kaydet();b.textContent='Çalıştım ✓';b.closest('.kt-kat').classList.add('tamam');return}
  if('gordum'in b.dataset){gordum(id,t.ad,b.dataset.yer);b.closest('.kt-gordum').innerHTML='<span>Günlüğe eklendi. Bu konu birkaç gün öne alınacak.</span>'}};
 k.onsubmit=e=>{const f=e.target.closest('[data-hoca]');if(!f)return;e.preventDefault();hocaEkle(f.s.value,f.c.value,id);konuSayfa(k,id,svIstek)};
 if(svIstek)requestAnimationFrame(()=>$(`.kt-kat[data-sv="${ac}"]`,k)?.scrollIntoView({block:'start'}))}
function hocaEkle(s,c,id){s=s.trim();if(!s)return;const d=S();d.hoca.unshift({s,c:c.trim(),id:id||'',z:Date.now(),sn:Date.now()+M.GUN});d.hoca.length=Math.min(d.hoca.length,300);kaydet();bildir('Soru bankana eklendi; yarın tekrar sorulacak.')}

// ================= cep: vurgular =================
function cep(k){const H=HEPSI(),d=S(),sira=M.sirala(Object.values(H),d);
 k.innerHTML=`<div class="kt">${geri()}<header class="kt-ust"><h1>Cep</h1><p>Hasta başında on saniye. Hastalığı yaz, olmazsa olmazları ve atlanmayacakları gör.</p><input id="kt-cepara" type="search" autocomplete="off" placeholder="Hastalık ya da bulgu yaz" aria-label="Vurgularda ara"><div class="kt-suz"><button type="button" class="cip" data-cs="" aria-pressed="true">Hepsi</button><button type="button" class="cip" data-cs="acil" aria-pressed="false">Atlanması tehlikeli</button>${MODUL.map(m=>`<button type="button" class="cip" data-cs="${m.id}" aria-pressed="false">${m.ad}</button>`).join('')}</div></header>
 <div class="kt-cepler">${sira.map(({k:t,o})=>`<article data-m="${t.modul}" data-acil="${t.acil?1:''}" data-ara="${esc(norm([t.ad,t.en,...t.cep,...t.bayrak].join(' ')))}"><h2>${etiket(t,o)}<a href="#/konu/${t.id}">${esc(t.ad)}</a></h2>${liste(t.cep,'cep')}<p class="kt-cb"><b>Asla atlama:</b> ${t.bayrak.map(V).join(' · ')}</p></article>`).join('')}</div><p class="kt-bos" id="kt-cepyok" hidden>Eşleşen konu yok.</p></div>`;
 let cs='';const suz=()=>{const q=norm($('#kt-cepara',k).value.trim());let n=0;$$('.kt-cepler article',k).forEach(a=>{const g=(!q||a.dataset.ara.includes(q))&&(!cs||(cs==='acil'?a.dataset.acil:a.dataset.m===cs));a.hidden=!g;n+=g});$('#kt-cepyok',k).hidden=!!n};
 $('#kt-cepara',k).oninput=suz;k.onclick=e=>{const b=e.target.closest('[data-cs]');if(!b)return;cs=b.dataset.cs;$$('[data-cs]',k).forEach(x=>x.setAttribute('aria-pressed',x===b));suz()};$('#kt-cepara',k).focus({preventScroll:true})}

// ================= şikâyetten konuya =================
function sikayet(k,id){const s=SIKAYET.find(x=>x.id===id),H=HEPSI(),d=S();
 if(!s){k.innerHTML=`<div class="kt">${geri()}<header class="kt-ust"><h1>Şikâyetle gir</h1><p>Hastanın ilk cümlesini seç.</p></header><div class="kt-sik buyuk">${SIKAYET.map(x=>`<a href="#/konu/sikayet/${x.id}">“${esc(x.ad)}”</a>`).join('')}</div></div>`;return}
 k.innerHTML=`<div class="kt">${geri('Şikâyetler','#/konu/sikayet')}<header class="kt-ust"><h1>“${esc(s.ad)}”</h1><p class="kt-ilk"><b>Önce sor</b>${esc(s.ilk)}</p></header>
 <div class="kt-dallar">${s.dal.map(x=>`<section><h2>${esc(x.ad)}</h2>${x.konu.filter(i=>H[i]).map(i=>{const t=H[i],o=M.oncelik(t,d);return`${konuSatir(t,o,d)}<p class="kt-dal-ipucu">${V(t.cep[0])}</p>`}).join('')}</section>`).join('')}</div>
 ${s.bolge&&BOLGEAD[s.bolge]?`<p class="kt-masalar"><a class="cip" href="#/senaryo/${s.bolge}">${BOLGEAD[s.bolge]}: şikâyetten teste zincirleri</a><a class="cip" href="#/mindmap/${s.bolge}">Mindmap</a><a class="cip" href="#/poliklinik/${s.bolge}">Poliklinikte hasta gör</a></p>`:''}</div>`}

// ================= ayırıcı tanı masaları =================
function ayir(k,id){const g=KARSIAD[id],d=S();
 if(!g){k.innerHTML=`<div class="kt">${geri()}<header class="kt-ust"><h1>Ayırıcı tanı masaları</h1><p>Tek tek ezberleme. Karışanları yan yana koy, farkı gör, sonra kendini sına.</p></header><div class="kt-masa-l">${KARSI.map(x=>`<a href="#/konu/ayir/${x.id}"><b>${esc(x.ad)}</b><small>${esc(x.hedef)}</small>${d.yildiz['ayir:'+x.id]?'<i>çalışıldı</i>':''}</a>`).join('')}</div></div>`;return}
 const tablo=()=>`<div class="kt-tablo-kap"><table class="kt-tablo"><thead><tr><th></th>${g.sutun.map(s=>`<th scope="col">${esc(s)}</th>`).join('')}</tr></thead><tbody>${g.satir.map(r=>`<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="kt-plan-alt"><button type="button" class="dg" data-sina>Kendimi sına</button><span>Tablo kapanır; bir bulgu gösterilir, hangisine ait olduğunu seçersin.</span></div>`;
 const H=HEPSI();k.innerHTML=`<div class="kt">${geri('Masalar','#/konu/ayir')}<header class="kt-ust"><h1>${esc(g.ad)}</h1><p>${esc(g.hedef)}. Tipik örüntülerdir; mutlak tanı ölçütü değildir.</p></header><div id="kt-masa">${tablo()}</div>
 <p class="kt-masalar">${(g.konu||[]).filter(i=>H[i]).map(i=>`<a class="cip" href="#/konu/${i}">${esc(H[i].ad)}</a>`).join('')}</p></div>`;
 const m=$('#kt-masa',k);let kuyruk=[],dogru=0,toplam=0;
 const sor=()=>{const s=kuyruk.pop();if(!s){S().yildiz['ayir:'+g.id]=Date.now();odul('ayir:'+g.id,20);kaydet();m.innerHTML=`<div class="kt-sina"><p class="kt-sina-son"><b>${dogru}/${toplam}</b> doğru.</p><button type="button" class="dg" data-sina>Yeniden</button> <button type="button" class="dg ikincil" data-tablo>Tabloya dön</button></div>`;return}
  m.innerHTML=`<div class="kt-sina" data-d="${s.c}"><p class="kt-sina-oz">${esc(s.oz)}</p><p class="kt-sina-deger">${esc(s.deger)}</p><div class="kt-sec">${g.sutun.map((x,i)=>`<button type="button" data-kolon="${i}">${esc(x)}</button>`).join('')}</div><p class="kt-neden" hidden></p><small>${toplam+1}. soru · kalan ${kuyruk.length}</small></div>`};
 k.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if('sina'in b.dataset){// aynı değeri birden çok sütun taşıyorsa o hücre sorulmaz (tek doğru yanıt olsun)
   kuyruk=karis(g.satir.flatMap(r=>r.slice(1).map((deger,c)=>({oz:r[0],deger,c})).filter(x=>r.slice(1).filter(y=>y===x.deger).length===1))).slice(0,8);dogru=toplam=0;return sor()}
  if('tablo'in b.dataset){m.innerHTML=tablo();return}
  if(b.dataset.kolon){const kutu=b.closest('.kt-sina'),d0=+kutu.dataset.d,ok=+b.dataset.kolon===d0;toplam++;if(ok)dogru++;$$('[data-kolon]',kutu).forEach((x,i)=>{x.disabled=true;if(i===d0)x.classList.add('dogru');else if(x===b)x.classList.add('yanlis')});
   const n=$('.kt-neden',kutu);n.hidden=false;n.innerHTML=`<b>${ok?'Doğru.':'Yanlış: '+esc(g.sutun[d0])+'.'}</b> <button type="button" class="kt-yine" data-ileri>Sıradaki</button>`;$('[data-ileri]',kutu).focus()}
  if('ileri'in b.dataset)sor()}}

// ================= tekrar =================
function tekrar(k){const H=HEPSI();let kart=M.vadeli(S(),H).map(x=>({tur:'k',...x})),hoca=M.hocaVadeli(S()).map(h=>({tur:'h',...h})),kuyruk=[...hoca,...kart].slice(0,20),n=kuyruk.length,i=0;
 const ciz=()=>{const x=kuyruk[i];if(!x){k.innerHTML=`<div class="kt">${geri()}<header class="kt-ust"><h1>Tekrar</h1><p>${n?`${n} kart bitti. Bildiklerin daha uzun aralıkla, bilemediklerin yarın geri gelir.`:'Vadesi gelen kart yok. Bir konunun seviyesini bitirdiğinde soruları buraya düşer.'}</p></header><a class="dg" href="#/konu">Plana dön</a></div>`;return}
  const ust=`${geri()}<header class="kt-ust"><h1>Tekrar</h1><p>${i+1} / ${n}</p></header>`;
  if(x.tur==='k'){const t=H[x.id];k.innerHTML=`<div class="kt">${ust}<p class="kt-tk-konu"><a href="#/konu/${t.id}">${esc(t.ad)}</a> · ${M.SEVIYE[t.soru[x.i].sv].ad}</p>${soruHtml(t,x.i)}<button type="button" class="dg" data-ileri hidden>Sıradaki</button></div>`}
  else k.innerHTML=`<div class="kt">${ust}<p class="kt-tk-konu">Hocam sordu${x.id&&H[x.id]?` · <a href="#/konu/${x.id}">${esc(H[x.id].ad)}</a>`:''}</p><div class="kt-soru hoca"><p class="kt-s">${esc(x.s)}</p><button type="button" class="dg ikincil" data-goster>Yanıtı göster</button><div class="kt-hc" hidden><p class="kt-neden">${x.c?esc(x.c):'Yanıt yazmamışsın. Bildiysen işaretle, bilemediysen konuyu aç.'}</p><div class="kt-sec yan"><button type="button" data-hoca-c="1">Bildim</button><button type="button" data-hoca-c="0">Bilemedim</button></div></div></div></div>`};
 k.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.sec){if(soruYanit(b.closest('.kt-soru'),+b.dataset.sec)){const il=$('[data-ileri]',k);il.hidden=false;il.focus()}return}
  if('yine'in b.dataset)return soruSifirla(b.closest('.kt-soru'));
  if('goster'in b.dataset){b.hidden=true;$('.kt-hc',k).hidden=false;return}
  if(b.dataset.hocaC){M.hocaCevap(S(),kuyruk[i].i,b.dataset.hocaC==='1');kaydet();i++;return ciz()}
  if('ileri'in b.dataset){i++;ciz()}};ciz()}

// ================= günlük =================
function gunluk(k){const d=S(),H=HEPSI(),sec=Object.values(H).sort((a,b)=>a.ad.localeCompare(b.ad,'tr'));
 k.innerHTML=`<div class="kt">${geri()}<header class="kt-ust"><h1>Klinik günlüğüm</h1><p>Gördüğün hasta ve hocanın sorusu müfredatını belirler. Hasta adı, protokol numarası ya da kimliği belli edecek bilgi yazma.</p></header>
 <section class="kt-bolum"><div class="kt-bolum-bas"><h2>Bugün karşılaştığım hasta</h2></div>
  <form class="kt-form" data-f="gun"><label>Hastalık ya da klinik problem<input name="ad" list="kt-konular" required maxlength="80" autocomplete="off" placeholder="ör. Sjögren, spastisite"></label><datalist id="kt-konular">${sec.map(t=>`<option value="${esc(t.ad)}">`).join('')}</datalist>
   <fieldset><legend>Nerede?</legend>${M.YER.map((y,i)=>`<label class="kt-rd"><input type="radio" name="yer" value="${y}" ${i?'':'checked'}>${y}</label>`).join('')}</fieldset>
   <fieldset><legend>Hangi konuda eksik hissettin?</legend>${Object.entries(M.YET).map(([f,ad])=>`<label class="kt-rd"><input type="checkbox" name="eksik" value="${f}">${ad}</label>`).join('')}</fieldset><button class="dg">Günlüğe ekle</button></form>
  ${d.gun.length?`<ul class="kt-gun uzun">${d.gun.slice(0,40).map(g=>{const t=H[g.id];return`<li>${t?`<a href="#/konu/${t.id}">${esc(t.ad)}</a><i class="kt-cubuk" style="--o:${M.ustalik(d,t)}"></i><b>${yuzde(M.ustalik(d,t))}%</b>`:`<span>${esc(g.ad)}</span><b>kart yok</b>`}<small>${esc(g.yer||'')} · ${tarih(g.z)}${g.eksik?.length?' · eksik: '+g.eksik.map(f=>M.YET[f]||f).join(', ').toLocaleLowerCase('tr'):''}</small></li>`}).join('')}</ul>`:'<p class="kt-bos">Henüz kayıt yok.</p>'}</section>
 <section class="kt-bolum"><div class="kt-bolum-bas"><h2>Hocam bugün ne sordu?</h2><p>Soru yarın, sonra aralıklı olarak tekrar önüne gelir.</p></div>
  <form class="kt-form" data-f="hoca"><label>Soru<input name="s" required maxlength="300" placeholder="ör. Efüzyon ile sinovit arasındaki fark nedir?"></label><label>Yanıtı (istersen)<input name="c" maxlength="400"></label><label>İlgili konu<select name="id"><option value="">Seçmedim</option>${sec.map(t=>`<option value="${t.id}">${esc(t.ad)}</option>`).join('')}</select></label><button class="dg">Soru bankama ekle</button></form>
  ${d.hoca.length?`<ul class="kt-gun uzun">${d.hoca.slice(0,40).map((h,i)=>`<li><span>${esc(h.s)}</span><button type="button" class="kt-sil" data-hsil="${i}" aria-label="Soruyu sil">×</button><small>${h.c?esc(h.c)+' · ':''}${h.id&&H[h.id]?`<a href="#/konu/${h.id}">${esc(H[h.id].ad)}</a> · `:''}${tarih(h.z)}</small></li>`).join('')}</ul>`:''}</section>
 <section class="kt-bolum"><div class="kt-bolum-bas"><h2>İstek defteri</h2><p>Kütüphanede kartı olmayan hastalıklar. İstemi kopyala, Claude’a yapıştır, gelen yanıtı aşağıya yapıştır: kart “taslak” damgasıyla eklenir. Doğrulanmış kart bir sonraki güncellemede gelir.</p></div>
  ${d.istek.length?`<ul class="kt-gun uzun">${d.istek.map((x,i)=>`<li><span>${esc(x.ad)}</span><button type="button" class="dg ikincil" data-istem="${i}">İstemi kopyala</button><button type="button" class="kt-sil" data-isil="${i}" aria-label="İsteği sil">×</button><small>${tarih(x.z)}</small></li>`).join('')}</ul>`:'<p class="kt-bos">Defter boş.</p>'}
  <form class="kt-form" data-f="taslak"><label>Claude’un yanıtını buraya yapıştır<textarea name="j" rows="5" required placeholder='{"id":"…","ad":"…", …}'></textarea></label><button class="dg">Taslak kartı ekle</button><p class="kt-hata" role="alert" hidden></p></form>
  ${Object.keys(d.taslak).length?`<h3>Taslak kartlarım</h3><ul class="kt-gun uzun">${Object.values(d.taslak).map(t=>`<li><a href="#/konu/${esc(t.id)}">${esc(t.ad)}</a><button type="button" class="kt-sil" data-tsil="${esc(t.id)}" aria-label="Taslağı sil">×</button><small>doğrulanmadı${TEMEL[t.id]?' · kütüphane kartı geldi, taslak kullanılmıyor':''}</small></li>`).join('')}</ul>`:''}</section></div>`;
 k.onsubmit=e=>{const f=e.target.closest('[data-f]');if(!f)return;e.preventDefault();const d=S();
  if(f.dataset.f==='gun'){const ad=f.ad.value.trim(),t=Object.values(HEPSI()).find(x=>norm(x.ad)===norm(ad))||Object.values(HEPSI()).find(x=>norm(x.ad+' '+(x.en||'')).includes(norm(ad))&&norm(ad).length>3);gordum(t?.id,t?t.ad:ad,f.yer.value,$$('[name=eksik]:checked',f).map(x=>x.value))}
  else if(f.dataset.f==='hoca')hocaEkle(f.s.value,f.c.value,f.id.value);
  else{const h=$('.kt-hata',f);try{const t=M.taslakOku(f.j.value,MID);d.taslak[t.id]=t;d.istek=d.istek.filter(x=>!norm(t.ad).includes(norm(x.ad))&&!norm(x.ad).includes(norm(t.ad)));d.gun.forEach(g=>{if(!g.id&&(norm(t.ad).includes(norm(g.ad))||norm(g.ad).includes(norm(t.ad))))g.id=t.id});kaydet();bildir('Taslak kart eklendi.');location.hash='#/konu/'+t.id;return}catch(x){h.hidden=false;h.textContent=x.message;return}}
  gunluk(k)};
 k.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const d=S();
  if(b.dataset.istem){const x=d.istek[+b.dataset.istem],g=d.gun.find(y=>!y.id&&norm(y.ad)===norm(x.ad)),m=M.istem(x.ad,(g?.eksik||[]).map(f=>M.YET[f]),MID);try{await navigator.clipboard.writeText(m);bildir('İstem kopyalandı. Claude’a yapıştır.')}catch{const j=$('[name=j]',k);j.value=m;j.select();bildir('Kopyalanamadı; istem aşağıdaki kutuda, oradan kopyala.')}return}
  if(b.dataset.hsil){d.hoca.splice(+b.dataset.hsil,1);kaydet();return gunluk(k)}
  if(b.dataset.isil){d.istek.splice(+b.dataset.isil,1);kaydet();return gunluk(k)}
  if(b.dataset.tsil){delete d.taslak[b.dataset.tsil];kaydet();gunluk(k)}}}

export function konu(k,a,b){cssYukle('css/konu.css');
 const yol={cep:()=>cep(k),sikayet:()=>sikayet(k,b),ayir:()=>ayir(k,b),tekrar:()=>tekrar(k),gunluk:()=>gunluk(k)};
 if(!a)vizit(k);else if(yol[a])yol[a]();else konuSayfa(k,a,b)}
