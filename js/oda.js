// Oda: #/oda. Servis krokisi + "hocam sorarsa" yanıt çubuğu + yataktan konuya, anamneze ve testlere geçiş.
// Hasta kaydı yalnız bu cihazda (D().oda; yedeğe yalnız kullanıcı isterse girer, depoya ve yayına girmez). Soyadı anında baş harfe çevrilir.
// Excel çizelgesi cihazda okunur (js/oda-motor.js xlsxCizelgeOku), dosya hiçbir yere gönderilmez. Yatan hastalıklar Konu çalışma planını öne çeker.
import * as O from './oda-motor.js';import * as P from './oda-plan.js';import {isimCins} from '../data/isim-cins.js';import {HOCA,HOCARENK} from '../data/oda.js';import {KONU as TEMEL,KARSI} from '../data/konu.js';import * as M from './konu-motor.js';
import {D,kaydet,odaIziSil} from './depo.js';import {$,$$,esc,bildir} from './ortak.js';import {cssYukle} from './daktilo.js';import {BOLGEAD} from '../data/testler.js';import {fotoEkrani} from './oda-foto.js';

const S=()=>{const d=D();if(!d.oda||!d.oda.__ok){d.oda=O.onarOda(d.oda);Object.defineProperty(d.oda,'__ok',{value:true,enumerable:false})}return d.oda};
const KD=()=>M.onarDurum(D().konu),HEPSI=()=>({...KD().taslak,...TEMEL});
const CINS={K:'kadın',E:'erkek'},renk=h=>{const r=HOCARENK[h]||'#777',[a,b,c]=[1,3,5].map(i=>{const v=parseInt(r.slice(i,i+2),16)/255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4}),L=.2126*a+.7152*b+.0722*c;return`${r};--hy:${1.05/(L+.05)>=4.5?'#fff':'#141414'}`};
const rozet=h=>`<b class="od-hoca" style="--hr:${renk(h)}" title="${esc(h)} hoca">${esc(h||'?')}</b>`;
const sonda=(d,id)=>{const tm=d.k[id]?.tm||{};return`<span class="sonda" role="img" aria-label="Beş seviyeden ${M.seviye(d,id)} tanesi tamam">${[1,2,3,4,5].map(i=>`<i class="${tm[i]?'dolu':''}${i===5?' son':''}"></i>`).join('')}</span>`};
/** Bir konudan uygulamanın öbür bölümlerine geçişler. */
function baglar(t){const b=t.bolge&&BOLGEAD[t.bolge]?t.bolge:'',a=[[`#/konu/${t.id}`,'Konu kartı',1],[`#/konu/${t.id}/2`,'Tanı koy'],[`#/konu/${t.id}/4`,'Tedavi'],['#/anamnez','Anamnez rehberi'],[`#/kaynaklar/${encodeURIComponent(t.ad)}`,'Klinik kaynaklar']];
 if(b)a.push([`#/bolge/${b}`,`${BOLGEAD[b]} testleri`],[`#/senaryo/${b}`,'Şikâyetten teste'],[`#/mindmap/${b}`,'Mindmap'],[`#/poliklinik/${b}`,'Benzer hasta gör']);
 if(t.modul==='noro'||t.modul==='omurga')a.push(['#/noro','Nöroloji laboratuvarı']);
 for(const m of KARSI.filter(x=>x.konu?.includes(t.id)))a.push([`#/konu/ayir/${m.id}`,'Masa: '+m.ad]);
 return a.map(([y,ad,ana])=>`<a class="cip${ana?' ana':''}" href="${y}">${esc(ad)}</a>`).join('')}

export function oda(k){cssYukle('css/konu.css','css/oda.css');let hoca='',soru='',geriAl=null,foto=null,acik='',yb={K:0,E:1,tur:'normal',hoca:'',kilit:new Map,r:null};
 const kisi=(n,c)=>n?`${n} ${P.cinsAd(c)}`:'';
 const ybHtml=()=>{const r=yb.r;if(!r)return'';const kim=[kisi(yb.E,'E'),kisi(yb.K,'K')].filter(Boolean).join(' ve '),turAd=yb.tur==='ozel'?'özel':'normal';
  const kilitli=[...yb.kilit.keys()].map(q=>S().yatak[q]?.h&&`<button type="button" class="cip" data-ybac="${q}">${esc(S().yatak[q].h)} taşınmıyor · kaldır ×</button>`).filter(Boolean).join('');
  const not=(r.karma.length?`<p class="od-ybnot">Karma görünen oda: ${r.karma.map(esc).join(', ')}. Bu odadaki boş yatak önerilmez; cinsiyet kaydı yanlışsa yatağa dokunup düzelt.</p>`:'')+(kilitli?`<p class="od-goster">${kilitli}</p>`:'');
  if(r.durum==='yer')return`<p class="od-cumle evet">Var: ${kim} hasta için ${turAd} odada ${r.yerler.length} uygun yatak. Kimseyi taşımana gerek yok.</p><div class="od-goster">${r.yerler.map((y,i)=>`<button type="button" class="cip${i?'':' ana'}" data-ybgit="${y.k}">${esc(y.ad)} · ${y.bosOda?'oda tümüyle boş':'aynı cinsiyet odası'}${y.hoca?` · ${esc(y.hoca)} hocanın`:''}</button>`).join('')}</div>${not}`;
  if(r.durum==='yok'){const t=r.taburcu,z=t.filter(x=>!x.hamle),g=(z.length?z:t).slice(0,8);return`<p class="od-cumle hayir">Şu an ${turAd} odada ${kim} hastaya yer açılamıyor. ${r.bosYatak?`${r.bosYatak} boş yatak var ama hiçbir yer değişikliği yetmiyor.`:'Boş yatak yok.'}</p>${g.length?`<p class="od-ybnot">Şu hastalardan biri taburcu olursa ${z.length?'kimse taşınmadan yer açılır':`en az ${g[0].hamle} hasta taşıyarak yer açılır`}:</p><div class="od-goster">${g.map(x=>`<button type="button" class="cip" data-ybgit="${x.k}">${esc(x.h)} · ${esc(x.ad)}</button>`).join('')}</div>`:'<p class="od-ybnot">Tek taburcu da yetmiyor.</p>'}${not}`}
  return`<p class="od-cumle ${r.planlar[0].hamle.length?'hayir':'evet'}">${r.planlar[0].hamle.length?`Hazır uygun yatak yok, ama yer açılabilir. En az ${r.planlar[0].hamle.length} hasta taşınmalı.`:`Var: ${kim} hasta kimse taşınmadan yatabilir.`}</p>${not}<ol class="od-planlar">${r.planlar.map((p,i)=>`<li class="od-plan"><h3>${i+1}. seçenek<small>${p.hamle.length?p.hamle.length+' hasta taşınır':'taşıma yok'}</small></h3>
   ${p.hamle.length?`<ol>${p.hamle.map(m=>`<li><span><strong>${esc(m.h)}</strong> (${P.cinsAd(m.cins)}) ${esc(m.ad)} → <b>${esc(m.hedefAd)}</b>${m.es?' <em>eş zamanlı değişim</em>':''}</span><button type="button" class="cip" data-ybkilit="${m.k}">Taşınamaz</button></li>`).join('')}</ol>`:''}
   <p>${p.yeni.map(y=>`Yeni ${P.cinsAd(y.cins)} hasta → <b>${esc(y.ad)}</b>${yb.hoca&&y.hoca!==yb.hoca?` (${esc(y.hoca)} hocanın yatağı)`:''}`).join('<br>')}</p>
   <p class="od-ybnot">${p.don.filter(x=>x.once).map(x=>`${esc(x.ad)}: ${x.once==='X'?'karma':P.cinsAd(x.once)} → ${x.sonra?P.cinsAd(x.sonra):'boş'}. `).join('')}Sonra kalan boş: ${p.kalan.K} kadın, ${p.kalan.E} erkek${p.kalan.bosOda?`, ${p.kalan.bosOda} oda tümüyle boş (${p.kalan.bosOdaYatak} yatak)`:''}.</p>
   ${p.hamle.length?`<button type="button" class="dg" data-ybuygula="${i}">Bu yerleşimi uygula</button>`:`<div class="od-goster">${p.yeni.map(y=>`<button type="button" class="cip" data-ybgit="${y.k}">${esc(y.ad)} göster</button>`).join('')}</div>`}</li>`).join('')}</ol><p class="od-ybnot">Hesap yalnız cinsiyeti ve boş yatağı bilir. İzolasyon, yakın takip gibi nedenlerle yeri değişmemesi gereken hastada “Taşınamaz”a bas, yeniden hesaplansın. Uyguladıktan sonra Excel’i de güncelle; eski dosyayı yeniden yüklersen eski yerleşim döner.</p>`};
 const ciz=()=>{const d=S();for(const[q,h]of yb.kilit)if(d.yatak[q]?.h!==h)yb.kilit.delete(q);if(yb.r)yb.r=P.yerBul(d,{istek:{K:yb.K,E:yb.E},tur:yb.tur,hoca:yb.hoca,kilit:yb.kilit}); // servis değişti: sonuç eskimesin
  const kd=KD(),H=HEPSI(),ol=O.odalar(d),dl=O.doluluk(d),oz=O.hocaOzet(d),yt=O.yatan(d);
  const yatak=y=>{const t=H[y.konu],durum=y.h?'dolu':y.rez?'rez':'bos';return`<button type="button" class="od-yatak ${durum}${y.h&&!y.tani?' eksik':''}" data-yatak="${y.k}" style="--hr:${renk(y.hoca)}" aria-label="Yatak ${y.no}: ${y.h?esc(y.h)+', '+esc(y.tani||'tanı girilmemiş'):y.rez?esc(y.rez)+' için ayrılmış':'boş, '+CINS[y.cins]}, ${esc(y.hoca)} hoca">
   <span class="od-no">${y.no}</span><span class="od-ic"><strong>${y.h?esc(y.h):y.rez?'ayrılmış':'boş'}</strong><small>${y.h?(y.tani?esc(y.tani):'tanı gir'):y.rez?esc(y.rez):CINS[y.cins]}</small></span>${t?'<i class="od-bag" title="Konu kartına bağlı"></i>':''}${rozet(y.hoca)}</button>`};
  const odaKart=o=>{const c=new Set(o.yatak.map(y=>y.cins)),ad=c.size>1?'karma':CINS[[...c][0]]||'';return`<section class="od-oda ${o.tur}" data-oda="${o.id}"><h3>${esc(o.ad)}<small>${ad} · ${o.yatak.filter(O.dolu).length}/${o.yatak.length}</small></h3>${o.yatak.map(yatak).join('')}</section>`};
  // vizite hazırlık: yatan konular ustalığa göre, en zayıf üstte
  const hazir=Object.entries(yt).filter(([id])=>H[id]).map(([id,od])=>({t:H[id],od,u:M.ustalik(kd,H[id]),sn:M.sonraki(kd,id)})).sort((a,b)=>a.u-b.u);
  const kartsiz=[...new Set(ol.flatMap(o=>o.yatak).filter(y=>y.h&&y.tani&&!H[y.konu]).map(y=>y.tani))],tanisiz=ol.flatMap(o=>o.yatak.map(y=>({...y,odaAd:o.ad}))).filter(y=>y.h&&!y.tani);
  k.innerHTML=`<div class="kt od">
  <header class="od-sahne">
   <div class="od-bas"><h1>Servis</h1><p class="od-say"><b>${dl.dolu}</b> / ${dl.toplam} yatak dolu. Boş: <b>${dl.bosK}</b> kadın, <b>${dl.bosE}</b> erkek${dl.rez?`, ${dl.rez} ayrılmış`:''}.</p>
    <p class="od-guncel">${d.guncel?'Son güncelleme: '+new Date(d.guncel).toLocaleString('tr-TR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):'Henüz hasta girilmedi. Fotoğraf ekle, çizelgeyi yükle ya da bir yatağa dokun.'}${dl.dolu&&d.guncel&&Date.now()-d.guncel>14*864e5?' <b>14 günden eski: gerekmeyen hasta kayıtlarını sil.</b>':''}</p>
    <div class="od-foto"><label class="dg od-dosya" title="Birkaç fotoğraf ya da .xlsx seç. Sürükle-bırak ve Ctrl+V de olur.">Fotoğraf ya da Excel ekle<input type="file" accept="image/*,.xlsx" multiple data-foto></label><button type="button" class="dg ikincil" data-yapistir>Yapıştır</button>${geriAl?'<button type="button" class="dg ikincil" data-gerial>Son değişikliği geri al</button>':''}</div></div>
   <div class="od-sor"><h2>Hocam sorarsa</h2>
    <div class="od-hocalar" role="group" aria-label="Hoca seç">${oz.map(x=>`<button type="button" data-hoca="${esc(x.h)}" aria-pressed="${hoca===x.h}" style="--hr:${renk(x.h)}"><b>${esc(x.h)}</b>${[['Özel',x.ozel],['Normal',x.normal]].map(([ad,s])=>`<small><span>${ad}</span> ${s.toplam?s.dolu+'/'+s.toplam:'yok'}</small>`).join('')}</button>`).join('')}</div>
    <div class="od-sorular" role="group" aria-label="Soru seç"><button type="button" data-soru="K" aria-pressed="${soru==='K'}">Kadın yerim var mı?</button><button type="button" data-soru="E" aria-pressed="${soru==='E'}">Erkek yerim var mı?</button><button type="button" data-soru="hasta" aria-pressed="${soru==='hasta'}">Hastalarım kim?</button><button type="button" data-soru="ozel" aria-pressed="${soru==='ozel'}">Özelde kim yatıyor?</button><button type="button" data-soru="normal" aria-pressed="${soru==='normal'}">Normalde kim yatıyor?</button></div>
    <div class="od-yanit" id="od-yanit" role="status">${yanit(d)}</div></div>
  </header>
  <section class="kt-bolum" id="od-yerbul"><div class="kt-bolum-bas"><h2>Yer bul</h2><p>Kadın ve erkek aynı odaya konmadan yeni hastaya yer arar. Uygun yatak yoksa en az hasta taşıyarak nasıl yer açılacağını hesaplar.</p></div>
   <form class="od-ybform"><label>Erkek hasta<select name="E">${[0,1,2,3,4].map(n=>`<option${n===yb.E?' selected':''}>${n}</option>`).join('')}</select></label><label>Kadın hasta<select name="K">${[0,1,2,3,4].map(n=>`<option${n===yb.K?' selected':''}>${n}</option>`).join('')}</select></label><label>Oda türü<select name="tur"><option value="normal">Normal</option><option value="ozel"${yb.tur==='ozel'?' selected':''}>Özel</option></select></label><label>Hoca<select name="hoca"><option value="">Fark etmez</option>${HOCA.map(x=>`<option${x[0]===yb.hoca?' selected':''}>${x[0]}</option>`).join('')}</select></label><button class="dg">Yer bul</button></form>
   <div id="od-yb" role="status">${ybHtml()}</div></section>
  <section class="od-kroki" aria-label="Servis krokisi"><div class="od-kanat"><h2>Normal odalar</h2><div class="od-odalar">${ol.filter(o=>o.tur==='normal').map(odaKart).join('')}</div></div><div class="od-koridor" aria-hidden="true"><span>koridor</span></div><div class="od-kanat ozel"><h2>Özel odalar</h2><div class="od-odalar">${ol.filter(o=>o.tur==='ozel').map(odaKart).join('')}</div></div></section>
  <section class="kt-bolum" id="od-bekleyen"><div class="kt-bolum-bas"><h2>Yatış bekleyenler</h2><p>Yatağı henüz belli olmayan hastalar. Telefon numarası saklanmaz.</p></div>
   ${d.bekleyen.length?`<ul class="od-bek">${d.bekleyen.map(b=>{const u=O.uygunYatak(d,b);return`<li><div class="od-bek-ad"><strong>${esc(b.h)}</strong><small>${[b.cins&&CINS[b.cins],b.tani].filter(Boolean).map(esc).join(' · ')||'cinsiyet yazılmamış'}</small></div>${b.hoca?rozet(b.hoca):''}<div class="od-bek-yer">${acik===b.id?(u.length?u.map(y=>`<button type="button" class="cip${y.hoca===b.hoca?' ana':''}" data-yerles="${esc(b.id)}|${y.k}">${esc(O.yer(y))} · ${CINS[y.cins]} · ${esc(y.hoca)}</button>`).join(''):'<span>Uygun boş yatak yok.</span>'):`<button type="button" class="cip" data-bekac="${esc(b.id)}">Yerleştir (${u.length} boş)</button>`}</div><button type="button" class="kt-sil" data-beksil="${esc(b.id)}" aria-label="${esc(b.h)} listeden çıkar">×</button></li>`}).join('')}</ul>`:'<p class="kt-bos">Bekleyen yok. Randevu notunun fotoğrafını ekle ya da aşağıya yaz.</p>'}
   <form class="od-bekform"><input name="h" maxlength="40" autocomplete="off" required placeholder="Ad soyad" aria-label="Hasta"><select name="hoca" aria-label="Hoca"><option value="">Hoca</option>${HOCA.map(x=>`<option>${x[0]}</option>`).join('')}</select><select name="cins" aria-label="Cinsiyet"><option value="">Cinsiyet</option><option value="K">kadın</option><option value="E">erkek</option></select><input name="tani" maxlength="120" autocomplete="off" placeholder="Tanı (istersen)" aria-label="Tanı"><button class="dg">Ekle</button></form></section>
  <section class="kt-bolum"><div class="kt-bolum-bas"><h2>Vizite hazırlık</h2><p>Serviste yatan hastalıklar Konu çalışma planında en üste alınır. En az bildiğin üstte.</p></div>
   ${hazir.length?`<ul class="od-hazir">${hazir.map(x=>`<li><a href="#/konu/${x.t.id}${x.sn?'/'+x.sn:''}"><span class="od-hz-ad"><strong>${esc(x.t.ad)}</strong><small>${x.od.map(esc).join(', ')}${x.sn?' · sıradaki: '+M.SEVIYE[x.sn].ad:' · dört seviye tamam'}</small></span>${sonda(kd,x.t.id)}<b>${Math.round(x.u*100)}%</b></a></li>`).join('')}</ul>`:'<p class="kt-bos">Bir yatağa hastalık girdiğinde, kütüphanedeki konusu buraya düşer.</p>'}
   ${kartsiz.length?`<p class="od-kartsiz">Kartı olmayan tanılar: ${kartsiz.map(t=>`<button type="button" class="cip" data-istek="${esc(t)}">${esc(t)} · istek defterine ekle</button>`).join('')}</p>`:''}
   ${tanisiz.length?`<p class="od-kartsiz">${tanisiz.length} hastanın tanısı girilmemiş: ${tanisiz.slice(0,12).map(y=>`<button type="button" class="cip" data-yatak="${y.k}">${esc(y.odaAd)} · ${esc(y.h)}</button>`).join('')}</p>`:''}</section>
  <section class="kt-bolum od-cizelge"><div class="kt-bolum-bas"><h2>Oda takip çizelgesi</h2><p>Kliniğin Excel dosyasını seç. Tüm çalışma sayfaları taranır. Dosya bu cihazda okunur, hiçbir yere gönderilmez; soyadı anında baş harfe çevrilir ve tam soyadı saklanmaz. Girdiğin tanılar korunur, yatak değiştiren hastanın tanısı peşinden gelir.</p></div>
   <div class="od-arac"><label class="dg od-dosya" title="Birkaç fotoğraf ya da .xlsx seç. Sürükle-bırak ve Ctrl+V de olur.">Excel çizelgesini yükle<input type="file" accept=".xlsx" data-excel></label>${geriAl?'<button type="button" class="dg ikincil" data-gerial>Yüklemeyi geri al</button>':''}<button type="button" class="dg ikincil" data-bosalt>Bütün hastaları sil</button></div>
   <p class="kt-uyari">Kayıt yalnız bu cihazda durur; Ayarlar’daki yedeğe ancak sen işaretlersen girer. İki cihazda da kullanmak için çizelgeyi ikisinde de yükle. Ad, oda ve tanı birlikte hastayı tanıtır: ekranını ve yedek dosyanı paylaşma, işin bitince “Bütün hastaları sil” ile temizle, yüklediğin Excel ve fotoğrafları da cihazdan sil. Kullanımın için kurumunun iznini al.</p></section>
  <dialog class="od-pencere" id="od-pencere" aria-label="Yatak"></dialog><dialog class="od-pencere of-pencere" id="od-foto" aria-label="Fotoğraftan güncelle"></dialog></div>`;
  foto=fotoEkrani($('#od-foto',k),{durum:S,tanilar:()=>Object.values(HEPSI()).map(x=>x.ad).sort((a,b)=>a.localeCompare(b,'tr')),eslestir:t=>O.eslestir(t,HEPSI()),
   uygula:(yeni,z)=>{geriAl=JSON.parse(JSON.stringify(S()));D().oda=yeni;kaydet();bildir(([z.yazilan&&`${z.yazilan} yatak güncellendi`,z.bosalan&&`${z.bosalan} yatak boşaltıldı`,z.bekleyen&&`${z.bekleyen} hasta bekleyenlere eklendi`].filter(Boolean).join(', ')||'Değişiklik yok')+'.'+(z.karma?.length?` Dikkat: ${z.karma.join(', ')} karma görünüyor (kadın ve erkek aynı odada); cinsiyeti ya da yatağı kontrol et.`:''));ciz()}})};
 const yanit=d=>{if(soru==='ozel'||soru==='normal'){const l=O.turHastalari(d,soru);return`<p class="od-cumle">${soru==='ozel'?'Özel':'Normal'} odalarda ${l.length} hasta yatıyor.</p>${hastaListe(l)}`}
  if(!soru)return'<p class="od-ipucu">Hocayı ve soruyu seç; söyleyeceğin cümle burada çıkar.</p>';if(!hoca)return'<p class="od-ipucu">Hangi hoca soruyor? Yukarıdan harfine dokun.</p>';
  if(soru==='hasta'){const l=O.hocaHastalari(d,hoca);return`<p class="od-cumle">${esc(hoca)} hocanın ${l.length} hastası yatıyor.</p>${hastaListe(l)}`}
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
 const ybHesapla=()=>{yb.r=P.yerBul(S(),{istek:{K:yb.K,E:yb.E},tur:yb.tur,hoca:yb.hoca,kilit:yb.kilit});ybCiz()};
 const ybCiz=()=>{$('#od-yb',k).innerHTML=ybHtml()};
 const istek=ad=>{const d=D();d.konu=M.onarDurum(d.konu);if(!d.konu.istek.some(x=>O.sade(x.ad)===O.sade(ad)))d.konu.istek.unshift({ad,z:Date.now(),oda:true});kaydet();bildir('İstek defterine eklendi.')}; // oda:true = servisten geldi: hastasız yedeğe girmez, "Bütün hastaları sil" ile silinir

 k.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=S();
  if(b.dataset.hoca!=null&&b.closest('.od-hocalar')){hoca=hoca===b.dataset.hoca?'':b.dataset.hoca;if(!soru||soru==='ozel'||soru==='normal')soru='hasta';return yanitCiz()}
  if(b.dataset.ybgit)return goster(b.dataset.ybgit);
  if(b.dataset.ybkilit){yb.kilit.set(b.dataset.ybkilit,d.yatak[b.dataset.ybkilit]?.h);return ybHesapla()}
  if(b.dataset.ybac){yb.kilit.delete(b.dataset.ybac);return ybHesapla()}
  if(b.dataset.ybuygula){const p=yb.r?.planlar[+b.dataset.ybuygula];if(!p)return;try{const y=P.planUygula(d,p);geriAl=JSON.parse(JSON.stringify(d));D().oda=y;kaydet();yb.r=null;yb.kilit.clear();ciz();bildir(`${p.hamle.length} hasta taşındı, yer açıldı. Yeni hastayı yatağa yaz.`);if(p.yeni.length===1)pencere(p.yeni[0].k);else goster(p.yeni[0].k)}catch(x){bildir(x.message)}return}
  if(b.dataset.soru){soru=b.dataset.soru;return yanitCiz()}
  if(b.dataset.goster)return goster(b.dataset.goster);
  if(b.dataset.yatak)return pencere(b.dataset.yatak);
  if(b.dataset.istek)return istek(b.dataset.istek);
  if(b.dataset.bekac){acik=b.dataset.bekac;return ciz()}
  if(b.dataset.yerles){const[id,kim]=b.dataset.yerles.split('|');acik='';if(O.yerlestir(d,id,kim,t=>O.eslestir(t,HEPSI()))){geriAl=null;kaydet();bildir('Yatağa yerleştirildi.')}ciz();return goster(kim)}
  if(b.dataset.beksil){O.bekleyenSil(d,b.dataset.beksil);geriAl=null;kaydet();bildir('Listeden çıkarıldı.');return ciz()}
  if('yapistir'in b.dataset)return foto.panodan();
  if('kapat'in b.dataset)return $('#od-pencere',k).close();
  if('taburcu'in b.dataset){O.taburcu(d,b.closest('form').dataset.kim);geriAl=null;kaydet();$('#od-pencere',k).close();bildir('Yatak boşaltıldı.');return ciz()}
  if('gerial'in b.dataset&&geriAl){D().oda=geriAl;geriAl=null;kaydet();bildir('Son değişiklik geri alındı.');return ciz()}
  if('bosalt'in b.dataset){if(b.dataset.emin){for(const kim of Object.keys(d.yatak))O.taburcu(d,kim);d.bekleyen=[];odaIziSil();geriAl=null;kaydet();bildir('Bütün hasta kayıtları, servisten eklenen istekler ve Yatış notları silindi. Geri alınamaz.');return ciz()}b.dataset.emin=1;b.textContent='Emin misin? Yatış notların da silinir; yeniden dokun';return}};
 // Ad yazılınca cinsiyet kendiliğinden seçilir; hekim elle seçtiyse dokunulmaz.
 k.addEventListener('change',e=>{const f=e.target.closest('.od-form');if(f&&e.target.name==='cins')f.dataset.cinsEl='1'});
 k.addEventListener('input',e=>{const f=e.target.closest('.od-form');if(!f||e.target.name!=='h'||f.dataset.cinsEl)return;const c=isimCins(e.target.value);if(c)f.cins.value=c});
 k.onsubmit=e=>{const yf=e.target.closest('.od-ybform');if(yf){e.preventDefault();Object.assign(yb,{K:+yf.K.value,E:+yf.E.value,tur:yf.tur.value,hoca:yf.hoca.value});yb.kilit.clear();if(!yb.K&&!yb.E)return bildir('En az bir hasta seç.');return ybHesapla()}const g=e.target.closest('.od-bekform');if(g){e.preventDefault();const x={h:g.h.value,hoca:g.hoca.value,cins:g.cins.value,tani:g.tani.value},var_=O.bekleyenVar(S(),x);
   // aynı görünen ad başka bir hasta olabilir ("Ali K."): reddetmek yerine sorulur
   if(var_&&!window.confirm('Aynı ad (ve hoca) ile biri zaten listede ya da serviste görünüyor. Bu başka bir hastaysa Tamam’a bas, eklensin.'))return bildir('Eklenmedi: bu hasta zaten listede ya da serviste.');
   const y=O.bekleyenEkle(S(),x,Date.now(),var_);if(!y)return bildir('Hasta adı yazılmadı.');geriAl=null;kaydet();ciz();return bildir(`${y.h} bekleyenlere eklendi.`)}const f=e.target.closest('.od-form');if(!f)return;e.preventDefault();const d=S(),h=O.hastaAd(f.h.value);
  O.yatakYaz(d,f.dataset.kim,{h,tani:f.tani.value,konu:h?O.eslestir(f.tani.value,HEPSI()):'',hoca:f.hoca.value,cins:f.cins.value,cinsEl:!!f.dataset.cinsEl,not:f.not.value});geriAl=null;kaydet();const kim=f.dataset.kim,bagli=d.yatak[kim].konu;
  ciz();if(bagli)pencere(kim);else bildir(h?'Kaydedildi.':'Yatak boş olarak kaydedildi.')};
 const excelYukle=async dosya=>{try{const okunan=await O.xlsxCizelgeOku(await dosya.arrayBuffer());if(!k.isConnected)return;const d=S(),eksik=O.eksikYataklar(d,okunan);
   if(eksik.length&&!window.confirm('Excel '+okunan.yatak.length+' yatak içeriyor. Mevcut çizelgedeki '+eksik.length+' yatak yeni dosyada yok ve kaldırılacak. Devam edilsin mi?'))return bildir('Yükleme iptal edildi; kayıtlar değişmedi.');
   if(okunan.farkli&&!window.confirm('Excel dosyasında yatak çizelgesi olan '+okunan.sayfaSayisi+' sayfa var ve içerikleri farklı. En çok yatağı olan '+okunan.sayfa+'. sayfa ('+okunan.yatak.length+' yatak) yüklenecek. Güncel sayfa bu değilse İptal’e bas ve o sayfayı ayrı .xlsx olarak kaydet. Devam edilsin mi?'))return bildir('Yükleme iptal edildi; kayıtlar değişmedi.');
   const r=O.birlestir(d,okunan),karma=O.karmaOdalar(r.durum);
   geriAl=JSON.parse(JSON.stringify(d));D().oda=r.durum;kaydet();const z=r.ozet;bildir(`Çizelge yüklendi${okunan.sayfaSayisi>1?' ('+okunan.sayfa+'. sayfa)':''}: ${Object.keys(r.durum.oda).length} oda, ${okunan.yatak.length} yatak. ${z.yeni} yeni hasta, ${z.cikan} çıkan${z.tasinan?', '+z.tasinan+' yatak değiştiren':''}. ${z.tanisiz} hastanın tanısı bekliyor.${z.bekDusen?` ${z.bekDusen} bekleyen yatmış görünüyor, listeden çıkarıldı.`:''}${z.bekBenzer?` ${z.bekBenzer} bekleyenin adı çizelgede de var ama hocası yazmıyor: aynı kişiyse listeden sen çıkar.`:''}${karma.length?` Dikkat: ${karma.join(', ')} karma görünüyor.`:''}`);ciz()}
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
