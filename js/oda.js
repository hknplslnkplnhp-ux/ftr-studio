// Oda: #/oda. Servis krokisi + "hocam sorarsa" yanıt çubuğu + yataktan konuya, anamneze ve testlere geçiş.
// Hasta kaydı yalnız bu cihazda (D().oda; yedeğe girer, depoya ve yayına girmez). Soyadı anında baş harfe çevrilir.
// Excel çizelgesi cihazda okunur (js/oda-motor.js xlsxCizelgeOku), dosya hiçbir yere gönderilmez. Yatan hastalıklar Konu çalışma planını öne çeker.
import * as O from './oda-motor.js?v=68';import {HOCA,HOCARENK} from '../data/oda.js';import {KONU as TEMEL,KARSI} from '../data/konu.js';import * as M from './konu-motor.js';
import {D,kaydet} from './depo.js';import {$,$$,esc,bildir} from './ortak.js';import {cssYukle} from './daktilo.js';import {BOLGEAD} from '../data/testler.js';import {fotoEkrani} from './oda-foto.js';

const S=()=>{const d=D();if(!d.oda||!d.oda.__ok){d.oda=O.onarOda(d.oda);Object.defineProperty(d.oda,'__ok',{value:true,enumerable:false})}return d.oda};
const KD=()=>M.onarDurum(D().konu),HEPSI=()=>({...KD().taslak,...TEMEL});
const CINS={K:'kadın',E:'erkek'},renk=h=>HOCARENK[h]||'#777';
const rozet=h=>`<b class="od-hoca" style="--hr:${renk(h)}" title="${esc(h)} hoca">${esc(h||'?')}</b>`;
const sonda=(d,id)=>{const tm=d.k[id]?.tm||{};return`<span class="sonda" role="img" aria-label="Beş seviyeden ${M.seviye(d,id)} tanesi tamam">${[1,2,3,4,5].map(i=>`<i class="${tm[i]?'dolu':''}${i===5?' son':''}"></i>`).join('')}</span>`};
/** Bir konudan uygulamanın öbür bölümlerine geçişler. */
function baglar(t){const b=t.bolge&&BOLGEAD[t.bolge]?t.bolge:'',a=[[`#/konu/${t.id}`,'Konu kartı',1],[`#/konu/${t.id}/2`,'Tanı koy'],[`#/konu/${t.id}/4`,'Tedavi'],['#/anamnez','Anamnez rehberi'],[`#/kaynaklar/${encodeURIComponent(t.ad)}`,'Klinik kaynaklar']];
 if(b)a.push([`#/bolge/${b}`,`${BOLGEAD[b]} testleri`],[`#/senaryo/${b}`,'Şikâyetten teste'],[`#/mindmap/${b}`,'Mindmap'],[`#/poliklinik/${b}`,'Benzer hasta gör']);
 if(t.modul==='noro'||t.modul==='omurga')a.push(['#/noro','Nöroloji laboratuvarı']);
 for(const m of KARSI.filter(x=>x.konu?.includes(t.id)))a.push([`#/konu/ayir/${m.id}`,'Masa: '+m.ad]);
 return a.map(([y,ad,ana])=>`<a class="cip${ana?' ana':''}" href="${y}">${esc(ad)}</a>`).join('')}

export function oda(k){cssYukle('css/konu.css','css/oda.css');let hoca='',soru='',geriAl=null,foto=null,acik='';
 const ciz=()=>{const d=S(),kd=KD(),H=HEPSI(),ol=O.odalar(d),dl=O.doluluk(d),oz=O.hocaOzet(d),yt=O.yatan(d);
  const yatak=y=>{const t=H[y.konu],durum=y.h?'dolu':y.rez?'rez':'bos';return`<button type="button" class="od-yatak ${durum}${y.h&&!y.tani?' eksik':''}" data-yatak="${y.k}" style="--hr:${renk(y.hoca)}" aria-label="Yatak ${y.no}: ${y.h?esc(y.h)+', '+esc(y.tani||'tanı girilmemiş'):y.rez?esc(y.rez)+' için ayrılmış':'boş, '+CINS[y.cins]}, ${esc(y.hoca)} hoca">
   <span class="od-no">${y.no}</span><span class="od-ic"><strong>${y.h?esc(y.h):y.rez?'ayrılmış':'boş'}</strong><small>${y.h?(y.tani?esc(y.tani):'tanı gir'):y.rez?esc(y.rez):CINS[y.cins]}</small></span>${t?'<i class="od-bag" title="Konu kartına bağlı"></i>':''}${rozet(y.hoca)}</button>`};
  const odaKart=o=>{const c=new Set(o.yatak.map(y=>y.cins)),ad=c.size>1?'karma':CINS[[...c][0]]||'';return`<section class="od-oda ${o.tur}" data-oda="${o.id}"><h3>${esc(o.ad)}<small>${ad} · ${o.yatak.filter(O.dolu).length}/${o.yatak.length}</small></h3>${o.yatak.map(yatak).join('')}</section>`};
  // vizite hazırlık: yatan konular ustalığa göre, en zayıf üstte
  const hazir=Object.entries(yt).filter(([id])=>H[id]).map(([id,od])=>({t:H[id],od,u:M.ustalik(kd,H[id]),sn:M.sonraki(kd,id)})).sort((a,b)=>a.u-b.u);
  const kartsiz=[...new Set(ol.flatMap(o=>o.yatak).filter(y=>y.h&&y.tani&&!H[y.konu]).map(y=>y.tani))],tanisiz=ol.flatMap(o=>o.yatak.map(y=>({...y,odaAd:o.ad}))).filter(y=>y.h&&!y.tani);
  k.innerHTML=`<div class="kt od">
  <header class="od-sahne">
   <div class="od-bas"><h1>Servis</h1><p class="od-say"><b>${dl.dolu}</b> / ${dl.toplam} yatak dolu. Boş: <b>${dl.bosK}</b> kadın, <b>${dl.bosE}</b> erkek${dl.rez?`, ${dl.rez} ayrılmış`:''}.</p>
    <p class="od-guncel">${d.guncel?'Son güncelleme: '+new Date(d.guncel).toLocaleString('tr-TR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):'Henüz hasta girilmedi. Fotoğraf ekle, çizelgeyi yükle ya da bir yatağa dokun.'}</p>
    <div class="od-foto"><label class="dg od-dosya">Fotoğraf ya da Excel ekle<input type="file" accept="image/*,.xlsx" multiple data-foto></label><button type="button" class="dg ikincil" data-yapistir>Yapıştır</button>${geriAl?'<button type="button" class="dg ikincil" data-gerial>Son yüklemeyi geri al</button>':''}<small>Birkaç fotoğraf ya da Excel çizelgesini (.xlsx) seçebilir, sürükleyip bırakabilir ya da kopyaladığın görüntüyü Yapıştır düğmesi veya Ctrl+V ile ekleyebilirsin.</small></div></div>
   <div class="od-sor"><h2>Hocam sorarsa</h2>
    <div class="od-hocalar" role="group" aria-label="Hoca seç">${oz.map(x=>`<button type="button" data-hoca="${esc(x.h)}" aria-pressed="${hoca===x.h}" style="--hr:${renk(x.h)}"><b>${esc(x.h)}</b><small>${x.dolu}/${x.toplam}</small></button>`).join('')}</div>
    <div class="od-sorular" role="group" aria-label="Soru seç"><button type="button" data-soru="K" aria-pressed="${soru==='K'}">Kadın yerim var mı?</button><button type="button" data-soru="E" aria-pressed="${soru==='E'}">Erkek yerim var mı?</button><button type="button" data-soru="hasta" aria-pressed="${soru==='hasta'}">Hastalarım kim?</button><button type="button" data-soru="ozel" aria-pressed="${soru==='ozel'}">Özelde kim yatıyor?</button><button type="button" data-soru="normal" aria-pressed="${soru==='normal'}">Normalde kim yatıyor?</button></div>
    <div class="od-yanit" id="od-yanit" role="status">${yanit(d)}</div></div>
  </header>
  <section class="od-kroki" aria-label="Servis krokisi"><div class="od-kanat"><h2>Normal odalar</h2><div class="od-odalar">${ol.filter(o=>o.tur==='normal').map(odaKart).join('')}</div></div><div class="od-koridor" aria-hidden="true"><span>koridor</span></div><div class="od-kanat ozel"><h2>Özel odalar</h2><div class="od-odalar">${ol.filter(o=>o.tur==='ozel').map(odaKart).join('')}</div></div></section>
  <section class="kt-bolum" id="od-bekleyen"><div class="kt-bolum-bas"><h2>Yatış bekleyenler</h2><p>Yatağı henüz belli olmayan hastalar. Telefon numarası saklanmaz.</p></div>
   ${d.bekleyen.length?`<ul class="od-bek">${d.bekleyen.map(b=>{const u=O.uygunYatak(d,b);return`<li><div class="od-bek-ad"><strong>${esc(b.h)}</strong><small>${[b.cins&&CINS[b.cins],b.tani].filter(Boolean).map(esc).join(' · ')||'cinsiyet yazılmamış'}</small></div>${b.hoca?rozet(b.hoca):''}<div class="od-bek-yer">${acik===b.id?(u.length?u.map(y=>`<button type="button" class="cip${y.hoca===b.hoca?' ana':''}" data-yerles="${b.id}|${y.k}">${esc(O.yer(y))} · ${CINS[y.cins]} · ${esc(y.hoca)}</button>`).join(''):'<span>Uygun boş yatak yok.</span>'):`<button type="button" class="cip" data-bekac="${b.id}">Yerleştir (${u.length} boş)</button>`}</div><button type="button" class="kt-sil" data-beksil="${b.id}" aria-label="${esc(b.h)} listeden çıkar">×</button></li>`}).join('')}</ul>`:'<p class="kt-bos">Bekleyen yok. Randevu notunun fotoğrafını ekle ya da aşağıya yaz.</p>'}
   <form class="od-bekform"><input name="h" maxlength="40" autocomplete="off" required placeholder="Ad soyad" aria-label="Hasta"><select name="hoca" aria-label="Hoca"><option value="">Hoca</option>${HOCA.map(x=>`<option>${x[0]}</option>`).join('')}</select><select name="cins" aria-label="Cinsiyet"><option value="">Cinsiyet</option><option value="K">kadın</option><option value="E">erkek</option></select><input name="tani" maxlength="120" autocomplete="off" placeholder="Tanı (istersen)" aria-label="Tanı"><button class="dg">Ekle</button></form></section>
  <section class="kt-bolum"><div class="kt-bolum-bas"><h2>Vizite hazırlık</h2><p>Serviste yatan hastalıklar Konu çalışma planında en üste alınır. En az bildiğin üstte.</p></div>
   ${hazir.length?`<ul class="od-hazir">${hazir.map(x=>`<li><a href="#/konu/${x.t.id}${x.sn?'/'+x.sn:''}"><span class="od-hz-ad"><strong>${esc(x.t.ad)}</strong><small>${x.od.map(esc).join(', ')}${x.sn?' · sıradaki: '+M.SEVIYE[x.sn].ad:' · dört seviye tamam'}</small></span>${sonda(kd,x.t.id)}<b>${Math.round(x.u*100)}%</b></a></li>`).join('')}</ul>`:'<p class="kt-bos">Bir yatağa hastalık girdiğinde, kütüphanedeki konusu buraya düşer.</p>'}
   ${kartsiz.length?`<p class="od-kartsiz">Kartı olmayan tanılar: ${kartsiz.map(t=>`<button type="button" class="cip" data-istek="${esc(t)}">${esc(t)} · istek defterine ekle</button>`).join('')}</p>`:''}
   ${tanisiz.length?`<p class="od-kartsiz">${tanisiz.length} hastanın tanısı girilmemiş: ${tanisiz.slice(0,12).map(y=>`<button type="button" class="cip" data-yatak="${y.k}">${esc(y.odaAd)} · ${esc(y.h)}</button>`).join('')}</p>`:''}</section>
  <section class="kt-bolum od-cizelge"><div class="kt-bolum-bas"><h2>Oda takip çizelgesi</h2><p>Kliniğin Excel dosyasını seç. Tüm çalışma sayfaları taranır. Dosya bu cihazda okunur, hiçbir yere gönderilmez; soyadı anında baş harfe çevrilir ve tam soyadı saklanmaz. Girdiğin tanılar korunur, yatak değiştiren hastanın tanısı peşinden gelir.</p></div>
   <div class="od-arac"><label class="dg od-dosya">Excel çizelgesini yükle<input type="file" accept=".xlsx" data-excel></label>${geriAl?'<button type="button" class="dg ikincil" data-gerial>Yüklemeyi geri al</button>':''}<button type="button" class="dg ikincil" data-bosalt>Bütün hastaları sil</button></div>
   <p class="kt-uyari">Kayıt yalnız bu cihazda durur (Ayarlar’daki yedeğe girer). Telefonla bilgisayar arasında taşımak için yedeği dışa aktarıp öbür cihazda içe aktar ya da çizelgeyi iki cihazda da yükle. Ad, oda ve tanı birlikte hastayı tanıtır: ekranını ve yedek dosyanı paylaşma.</p></section>
  <dialog class="od-pencere" id="od-pencere" aria-label="Yatak"></dialog><dialog class="od-pencere of-pencere" id="od-foto" aria-label="Fotoğraftan güncelle"></dialog></div>`;
  foto=fotoEkrani($('#od-foto',k),{durum:S,tanilar:()=>Object.values(HEPSI()).map(x=>x.ad).sort((a,b)=>a.localeCompare(b,'tr')),eslestir:t=>O.eslestir(t,HEPSI()),
   uygula:(yeni,z)=>{geriAl=JSON.parse(JSON.stringify(S()));D().oda=yeni;kaydet();bildir([z.yazilan&&`${z.yazilan} yatak güncellendi`,z.bosalan&&`${z.bosalan} yatak boşaltıldı`,z.bekleyen&&`${z.bekleyen} hasta bekleyenlere eklendi`].filter(Boolean).join(', ')+'.'||'Değişiklik yok.');ciz()}})};
 const yanit=d=>{if(soru==='ozel'||soru==='normal'){const l=O.turHastalari(d,soru);return`<p class="od-cumle">${soru==='ozel'?'Özel':'Normal'} odalarda ${l.length} hasta yatıyor.</p>${hastaListe(l)}`}
  if(!soru)return'<p class="od-ipucu">Hocayı ve soruyu seç; söyleyeceğin cümle burada çıkar.</p>';if(!hoca)return'<p class="od-ipucu">Hangi hoca soruyor? Yukarıdan harfine dokun.</p>';
  if(soru==='hasta'){const l=O.hocaHastalari(d,hoca);return`<p class="od-cumle">${hoca} hocanın ${l.length} hastası yatıyor.</p>${hastaListe(l)}`}
  const r=O.yerSor(d,hoca,soru);return`<p class="od-cumle ${r.kendi.length?'evet':'hayir'}">${esc(O.yerCumle(r))}</p><p class="od-goster">${[...r.kendi,...(r.kendi.length?[]:r.baska)].slice(0,6).map(y=>`<button type="button" class="cip" data-goster="${y.k}">${esc(O.yer(y))}${y.hoca!==hoca?' · '+esc(y.hoca):''}</button>`).join('')}</p>`};
 const hastaListe=l=>l.length?`<ul class="od-liste">${l.map(y=>`<li><button type="button" data-yatak="${y.k}"><span>${esc(y.odaAd)} · ${y.no}</span><strong>${esc(y.h)}</strong><em>${esc(y.tani||'tanı girilmemiş')}</em>${rozet(y.hoca)}</button></li>`).join('')}</ul>`:'';
 const yanitCiz=()=>{$('#od-yanit',k).innerHTML=yanit(S());$$('[data-hoca]',k).forEach(b=>b.setAttribute('aria-pressed',b.dataset.hoca===hoca));$$('[data-soru]',k).forEach(b=>b.setAttribute('aria-pressed',b.dataset.soru===soru))};

 // ---- yatak penceresi ----
 const pencere=kim=>{const d=S(),y=d.yatak[kim],p=$('#od-pencere',k);if(!y)return;const o=d.oda[kim.split('-')[0]],H=HEPSI(),t=H[y.konu],kd=KD();
  const calis=`${t?`<section class="od-calis"><h3>${esc(t.ad)}<small>${Math.round(M.ustalik(kd,t)*100)}% · ${M.sonraki(kd,t.id)?'sıradaki: '+M.SEVIYE[M.sonraki(kd,t.id)].ad:'dört seviye tamam'}</small></h3><ul class="kt-l cep">${t.cep.slice(0,4).map(x=>`<li>${M.vurgu(x)}</li>`).join('')}</ul><p class="od-atlama"><b>Asla atlama:</b> ${t.bayrak.map(M.vurgu).join(' · ')}</p><p class="od-baglar">${baglar(t)}</p></section>`:y.h&&y.tani?`<section class="od-calis yok"><p>“${esc(y.tani)}” için kütüphanede kart yok.</p><button type="button" class="cip" data-istek="${esc(y.tani)}">İstek defterine ekle</button> <a class="cip" href="#/konu/gunluk">Claude’a sor</a></section>`:''}`;
  p.innerHTML=`<header class="od-pbas"><h2>${esc(o.ad)}, yatak ${kim.split('-')[1]}${y.h?` · ${esc(y.h)}`:''}</h2><button type="button" class="kt-sil" data-kapat aria-label="Kapat">×</button></header>${calis}<form class="od-form" data-kim="${kim}">
   <label>Hasta<input name="h" value="${esc(y.h)}" maxlength="40" autocomplete="off" placeholder="ör. Selim Ö."><small>Soyadı baş harfe çevrilir, tam soyadı saklanmaz.</small></label>
   <label>Hastalığı<input name="tani" value="${esc(y.tani)}" maxlength="120" list="od-tanilar" autocomplete="off" placeholder="ör. Wegener, SVO, LDH"><small class="od-eslesme" id="od-eslesme"></small></label>
   <datalist id="od-tanilar">${Object.values(H).sort((a,b)=>a.ad.localeCompare(b.ad,'tr')).map(x=>`<option value="${esc(x.ad)}">`).join('')}</datalist>
   <div class="od-ikili"><label>Hocası<select name="hoca">${[...new Set([...HOCA.map(x=>x[0]),y.hoca].filter(Boolean))].map(h=>`<option ${h===y.hoca?'selected':''}>${esc(h)}</option>`).join('')}</select></label>
    <fieldset><legend>Yatak</legend>${['K','E'].map(c=>`<label class="kt-rd"><input type="radio" name="cins" value="${c}" ${y.cins===c?'checked':''}>${CINS[c]}</label>`).join('')}</fieldset></div>
   <label>Not (istersen)<input name="not" value="${esc(y.not)}" maxlength="300" autocomplete="off" placeholder="ör. yarın EMG, botoks planı"></label>
   <div class="od-dugme"><button class="dg">Kaydet</button>${y.h?'<button type="button" class="dg ikincil" data-taburcu>Taburcu: yatağı boşalt</button>':''}</div></form>
`;

  const es=()=>{const f=$('.od-form',p),id=O.eslestir(f.tani.value,HEPSI());$('#od-eslesme',p).innerHTML=!f.tani.value.trim()?'Yazdıkça kütüphanedeki konuyla eşleştiririm.':id?`Konu kartı: <b>${esc(HEPSI()[id].ad)}</b>`:'Kütüphanede kartı yok; yine de kaydedilir.'};es();
  $('[name=tani]',p).oninput=es;$('[name=h]',p).onchange=e=>{e.target.value=O.hastaAd(e.target.value)};
  if(!p.open)p.showModal();if(!y.h)$('[name=h]',p).focus();else if(!y.tani)$('[name=tani]',p).focus()};
 const goster=kim=>{const e=$(`.od-kroki [data-yatak="${kim}"]`,k);if(!e)return;$$('.od-yatak.vurgu',k).forEach(x=>x.classList.remove('vurgu'));e.classList.add('vurgu');e.scrollIntoView({block:'center',behavior:'smooth'})};
 const istek=ad=>{const d=D();d.konu=M.onarDurum(d.konu);if(!d.konu.istek.some(x=>O.sade(x.ad)===O.sade(ad)))d.konu.istek.unshift({ad,z:Date.now()});kaydet();bildir('İstek defterine eklendi.')};

 k.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=S();
  if(b.dataset.hoca!=null&&b.closest('.od-hocalar')){hoca=hoca===b.dataset.hoca?'':b.dataset.hoca;if(!soru||soru==='ozel'||soru==='normal')soru='hasta';return yanitCiz()}
  if(b.dataset.soru){soru=b.dataset.soru;return yanitCiz()}
  if(b.dataset.goster)return goster(b.dataset.goster);
  if(b.dataset.yatak)return pencere(b.dataset.yatak);
  if(b.dataset.istek)return istek(b.dataset.istek);
  if(b.dataset.bekac){acik=b.dataset.bekac;return ciz()}
  if(b.dataset.yerles){const[id,kim]=b.dataset.yerles.split('|');acik='';if(O.yerlestir(d,id,kim,t=>O.eslestir(t,HEPSI()))){kaydet();bildir('Yatağa yerleştirildi.')}ciz();return goster(kim)}
  if(b.dataset.beksil){O.bekleyenSil(d,b.dataset.beksil);kaydet();bildir('Listeden çıkarıldı.');return ciz()}
  if('yapistir'in b.dataset)return foto.panodan();
  if('kapat'in b.dataset)return $('#od-pencere',k).close();
  if('taburcu'in b.dataset){O.taburcu(d,b.closest('form').dataset.kim);kaydet();$('#od-pencere',k).close();bildir('Yatak boşaltıldı.');return ciz()}
  if('gerial'in b.dataset&&geriAl){D().oda=geriAl;geriAl=null;kaydet();bildir('Yükleme geri alındı.');return ciz()}
  if('bosalt'in b.dataset){if(b.dataset.emin){for(const kim of Object.keys(d.yatak))O.taburcu(d,kim);d.bekleyen=[];kaydet();bildir('Bütün hasta kayıtları silindi.');return ciz()}b.dataset.emin=1;b.textContent='Emin misin? Silmek için yeniden dokun';return}};
 k.onsubmit=e=>{const g=e.target.closest('.od-bekform');if(g){e.preventDefault();const y=O.bekleyenEkle(S(),{h:g.h.value,hoca:g.hoca.value,cins:g.cins.value,tani:g.tani.value});if(!y)return bildir('Bu hasta zaten listede ya da serviste.');kaydet();ciz();return bildir(`${y.h} bekleyenlere eklendi.`)}const f=e.target.closest('.od-form');if(!f)return;e.preventDefault();const d=S(),h=O.hastaAd(f.h.value);
  O.yatakYaz(d,f.dataset.kim,{h,tani:f.tani.value,konu:h?O.eslestir(f.tani.value,HEPSI()):'',hoca:f.hoca.value,cins:f.cins.value,not:f.not.value});kaydet();const kim=f.dataset.kim,bagli=d.yatak[kim].konu;
  ciz();if(bagli)pencere(kim);else bildir(h?'Kaydedildi.':'Yatak boş olarak kaydedildi.')};
 const excelYukle=async dosya=>{try{const okunan=await O.xlsxCizelgeOku(await dosya.arrayBuffer());if(!k.isConnected)return;const d=S(),eksik=O.eksikYataklar(d,okunan);
   if(eksik.length&&!window.confirm('Excel '+okunan.yatak.length+' yatak içeriyor. Mevcut çizelgedeki '+eksik.length+' yatak yeni dosyada yok ve kaldırılacak. Devam edilsin mi?'))return bildir('Yükleme iptal edildi; kayıtlar değişmedi.');
   const r=O.birlestir(d,okunan);
   geriAl=JSON.parse(JSON.stringify(d));D().oda=r.durum;kaydet();const z=r.ozet;bildir(`Çizelge yüklendi: ${Object.keys(r.durum.oda).length} oda, ${okunan.yatak.length} yatak. ${z.yeni} yeni hasta, ${z.cikan} çıkan${z.tasinan?', '+z.tasinan+' yatak değiştiren':''}. ${z.tanisiz} hastanın tanısı bekliyor.`);ciz()}
  catch(x){bildir(x.message||'Dosya okunamadı.')}};
 /** Tek kapı: Excel çizelgesi doğrudan işlenir, fotoğraflar onay penceresine gider. */
 const dosyaEkle=async liste=>{const l=[...liste],ex=l.filter(f=>/\.xls[xmb]?$/i.test(f.name)),g=l.filter(f=>!ex.includes(f));
  if(ex.length){if($('#od-foto',k).open)return bildir('Önce fotoğraf penceresini bitir ya da kapat, sonra Excel’i ekle.');if(ex.length>1)return bildir('Bir seferde tek Excel çizelgesi ekle.');if(!/\.xlsx$/i.test(ex[0].name))return bildir('Yalnız .xlsx okunur. Excel’de Farklı Kaydet ile .xlsx yap.');await excelYukle(ex[0])}
  if(g.length)foto.ekle(g)};
 k.onchange=async e=>{const i=e.target.closest('[data-foto],[data-excel]');if(!i||!i.files.length)return;const l=[...i.files];i.value='';dosyaEkle(l)};
 // pencerenin dışına dokununca kapanır
 k.addEventListener('click',e=>{if(e.target.id==='od-pencere')e.target.close()});
 // sürükle-bırak ve Ctrl+V; başka sayfaya geçince yapıştırma dinleyicisi kendini kaldırır
 k.ondragover=e=>{if($('.od',k)&&[...e.dataTransfer.types].includes('Files'))e.preventDefault()};
 k.ondrop=e=>{if(!$('.od',k)||!e.dataTransfer.files.length)return;e.preventDefault();dosyaEkle(e.dataTransfer.files)};
 const yapistir=e=>{if(!k.isConnected||!$('.od',k))return document.removeEventListener('paste',yapistir);const l=[...(e.clipboardData?.files||[])].filter(f=>f.type.startsWith('image/')||/\.xls[xmb]?$/i.test(f.name));if(l.length){e.preventDefault();dosyaEkle(l)}};
 if(oda.yapistir)document.removeEventListener('paste',oda.yapistir);document.addEventListener('paste',oda.yapistir=yapistir);
 ciz()}


