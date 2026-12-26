// Anamnez › Hastalıklar: not kutusunun altındaki aranabilir liste ve açılan "simüle hasta anamnezi" penceresi.
// Not, 110 poliklinik vakasının kendi verisinden kurulur (data/senaryo-*.js + data/poliklinik-*.js): hastanın yanıtları, her sorunun öğretici notu,
// kırmızı bayrak kararı, ön tanı ve ayırıcı tanı. HİÇBİR hasta yanıtı burada üretilmez; vakada kaydı olmayan başlıkta "dosyada yok" denir ve
// o bölümün gerçek soruları "şunları sorarım" diye listelenir. Sıra, Anamnez rehberinin on bölümüyle aynıdır.
// İstisna: data/anamnez-hasta-ek.js'te eki olan hastada boş bölümler oradaki yazılmış soru-yanıtlarla tamamlanır ("tam not", hekim kontrolü bekler).
import {BOLUM,HARF,MEK,etiketle,vakaMekanizma} from '../data/anamnez.js';import {BOLGEAD} from '../data/testler.js';import {SENARYO_BOLGE} from '../data/senaryo-kayit.js';import {$,$$,esc} from './ortak.js';import {HASTA_EK} from '../data/anamnez-hasta-ek.js';

const duz=s=>String(s).toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
// Sorunun metnine göre başlık: sıra önemlidir (ilk tutan kazanır). Kalıplar düzleştirilmiş (aksansız, küçük harf) metinde aranır.
const KALIP=[
 ['gecmis',/ilac|ameliyat|kortizon|kan sulandir|alerji|ailenizde|ailede|sigara|alkol|seker hasta|tansiyon|kronik hasta|bilinen hasta|daha once (doktor|tedavi|fizik|boyle)|tedavi (aldi|gordu)|tetkik|film cek|emar|rontgen|igne (yap|ol)/],
 ['romato',/sabah.*tutuk|tutukluk|sedef|goz.*kizar|ishal|agiz.*kuru|sogukta|agiz.*yara|dokuntu|gunes/],
 ['noro',/uyus|karinca|elektrik|gucsuz|guc kayb|kuvvet|dusur|denge|his kayb|duyu|idrar|yurur|yuruyus|ayaginiz takil|ince is|dugme/],
 ['lokomotor',/sis(lik|iyor|ti)|kizar|isi art|sicak|kilit|takil|bosal|ses (gel|cik)|citirt|klik|kramp|kisitl|baska eklem/]];
/** Vakanın soru-yanıtlarını Anamnez rehberinin bölümlerine dağıtır. Her soru tek bir yere düşer; katkısız sorular 'bos' altında toplanır. */
export function bolumle(anamnez){const o={bos:[]};for(const b of BOLUM)o[b.id]=[];
 for(const a of anamnez){if(a.d==='bos'){o.bos.push(a);continue}const e=etiketle(a),t=duz(a.s);
  const id=a.bayrak?'bayrak':e.parmak.includes('islev')?'islev':KALIP.find(([,r])=>r.test(t))?.[0]||(e.harf.length?'socrates':'bolge');o[id].push({...a,harf:e.harf,mek:e.parmak.includes('mek')})}
 return o}
const CINS={E:'erkek',K:'kadın'};
// Aramada bölgenin gündelik adı da tutar (bel → lomber).
const ES={lomber:'bel',servikal:'boyun',torakal:'sırt göğüs',si:'leğen kalça',bas:'baş çene denge baş dönmesi',el:'el bilek parmak',ayak:'ayak bilek topuk',kalca:'kalça kasık',diz:'diz',omuz:'omuz',dirsek:'dirsek'};
let LISTE=null;
/** 110 hastalık: [{b, id, ad, bolge, kim, ara}] (bölge sırasıyla). İlk çağrıda bölge dosyaları yüklenir. */
export async function hastaListe(){if(LISTE)return LISTE;const m=await Promise.all(SENARYO_BOLGE.map(b=>import(`../data/senaryo-${b}.js`)));
 return LISTE=SENARYO_BOLGE.flatMap((b,i)=>m[i].SENARYO.map(s=>({b,id:s.id,ad:s.patoloji.olasi,tam:!!HASTA_EK[`${b}/${s.id}`],bolge:BOLGEAD[b]||b,kim:`${s.hasta.yas} yaş, ${CINS[s.hasta.cins]||''}`.replace(/, $/,''),ara:duz(`${s.patoloji.olasi} ${BOLGEAD[b]||b} ${ES[b]||''} ${s.baslik}`)})))}

const madde=a=>`<div class="hn-m${a.d==='kilit'?' kilit':''}"><p class="hn-s">${a.d==='kilit'?'<i>Kilit soru</i>':''}${esc(a.s)}</p><p class="hn-y">“${esc(a.y)}”</p>${a.n?`<p class="hn-n">${esc(a.n)}</p>`:''}</div>`;
const yok=(b,l)=>`<p class="hn-yok">Bu hastanın dosyasında bu başlıkta kayıt yok. Tam anamnezde şunları sorarım:</p><ul class="hn-sor">${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const sorular=(b,bolge)=>{const g=b.id==='bolge'?b.grup.find(x=>x.id===bolge)||b.grup[0]:null;return(g?g.s:b.grup.flatMap(x=>x.s)).slice(0,4).map(s=>typeof s==='string'?s:s[0])};
/** Simüle hastanın tam anamnez notu (HTML). b: bölge, s: senaryo kaydı, p: poliklinik kaydı, besHtml: beş soruluk özet (js/anamnez.js). */
export function hastaNotu(b,s,p,besHtml){const D=bolumle(p.anamnez),ek=HASTA_EK[`${b}/${s.id}`];for(const[id,l]of Object.entries(ek||{}))D[id].push(...l.map(a=>({d:'yararli',mek:false,...a,harf:a.h!=null?[a.h]:[]})));
 const m=vakaMekanizma(`${b}/${s.id}`),h=s.hasta,y=p.bayrak,ACIL={yok:'Sevk, ileri tetkik (günler içinde)',ayni_gun:'Sevk, aynı gün değerlendirme',acil:'Acil sevk'};
 const ic={
  basvuru:`<blockquote>“${esc(s.sikayet.soz)}”</blockquote><p class="hn-oyku">${esc(h.oyku)}</p>${s.sikayet.ipucu?.length?`<div class="hn-kutu"><b>Öyküden yakaladıklarım</b><ul>${s.sikayet.ipucu.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}`,
  socrates:`<dl class="hn-soc">${HARF.map((H,i)=>{const l=D.socrates.filter(a=>a.harf[0]===i),bkz=l.length?[]:BOLUM.flatMap(B=>(D[B.id]||[]).filter(a=>a.harf.includes(i)).map(a=>[a,B.ad])).slice(0,2);
   return`<div class="${l.length||bkz.length?'':'bos'}"><dt><b>${H[0]}</b>${H[2]}</dt><dd>${l.length?l.map(madde).join(''):bkz.length?bkz.map(([a,ad])=>`<div class="hn-m"><p class="hn-y">“${esc(a.y)}”</p><p class="hn-yok">Ayrıntısı: ${esc(ad)}</p></div>`).join(''):`<p class="hn-yok">Dosyada yok. Sorarım: ${esc(BOLUM.find(x=>x.id==='socrates').grup[0].s[i][0])}</p>`}</dd></div>`}).join('')}</dl>`,
  mekanizma:`<p class="hn-karar"><b>${m.m.map(x=>MEK[x][0]).join(' + ')}.</b> ${esc(m.n)}</p>${(l=>l.length?`<div class="hn-kutu"><b>Bunu gösteren yanıtlar</b><ul>${l.map(a=>`<li>“${esc(a.y)}”</li>`).join('')}</ul></div>`:'')(Object.values(D).flat().filter(a=>a.mek).slice(0,4))}<p class="hn-n">Mekanizmayı üç soru kümesi ayırır: yük (hareketle artma, dinlenmeyle rahatlama), saat (sabah tutukluğu, süresi, hareketle açılma, gecenin ikinci yarısında uyanma), sinir (elektriklenme, hafif dokunmayla ağrı).</p>`,
  bayrak:`${D.bayrak.map(madde).join('')}<p class="hn-karar ${y.karar==='devam'?'iyi':'acil'}"><b>${y.karar==='devam'?'Kırmızı bayrak yok, muayeneye devam.':(ACIL[y.acil]||'Sevk')+'.'}</b> ${esc(y.neden)}</p>${s.kirmizi?.length?`<div class="hn-kutu uyari"><b>Bu tabloda gözden kaçırmayacağım</b><ul>${s.kirmizi.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}`};
 const bolum=BOLUM.map((B,i)=>{const l=D[B.id],govde=ic[B.id]??(l.length?l.map(madde).join(''):yok(B,sorular(B,b)));
  return`<section class="hn-b" id="hn-${B.id}"><h3><b>${i+1}</b>${esc(B.ad)}</h3>${govde}</section>`}).join('');
 return`<article class="hn"><header class="hn-kim"><p class="hn-et">Simüle hasta, eğitim amaçlı${ek?' · tam not':''}</p><h2>${esc(s.patoloji.olasi)}</h2><p>${h.yas} yaşında ${CINS[h.cins]||''} hasta${h.meslek?`, ${esc(h.meslek.toLocaleLowerCase('tr'))}`:''}. Bölge: ${esc(BOLGEAD[b]||b)}.</p></header>
 <nav class="hn-ic" aria-label="Notun bölümleri">${BOLUM.map((B,i)=>`<button type="button" data-hn-git="hn-${B.id}"><b>${i+1}</b>${esc(B.ad)}</button>`).join('')}<button type="button" data-hn-git="hn-sonuc"><b>✓</b>Sonuç</button></nav>
 ${bolum}
 <section class="hn-b hn-sonuc" id="hn-sonuc"><h3><b>✓</b>Anamnezden çıkan sonuç</h3><p class="hn-n">İyi bir anamnezin sonunda, elini hastaya koymadan bu beş soruyu yanıtlayabilmelisin.</p>${besHtml(b,s,p)}
 <p class="hn-karar"><b>Ön tanı: ${esc(s.patoloji.olasi)}.</b> ${esc(s.patoloji.neden)}</p>${s.patoloji.ayirici?.length?`<div class="hn-kutu"><b>Ayırıcı tanı</b><ul>${s.patoloji.ayirici.map(x=>`<li><b>${esc(x.ad)}:</b> ${esc(x.fark)}</li>`).join('')}</ul></div>`:''}
 ${D.bos.length?`<div class="hn-kutu soluk"><b>Katkısı olmayan soru</b>${D.bos.map(a=>`<p>${esc(a.s)} ${esc(a.n||'')}</p>`).join('')}</div>`:''}</section>
 ${ek?'<p class="hn-yok">Bu hastada vaka dosyasının boş bıraktığı bölümler ayrıca yazıldı; yanıtlar kurgudur ve hekim kontrolü bekliyor.</p>':''}<footer class="hn-ayak"><a class="dg" href="#/anamnez/vaka/${b}/${s.id}">Bu hastada anamnezi kendin al</a><a class="dg ikincil" href="#/poliklinik/${b}">Poliklinikte hasta gör</a></footer></article>`}

// ---- pencere: ekranın yüzde kırkı (sağda), tam ekran yapılabilir, Esc ya da × ile kapanır ----
let pop=null,donus=null;
const kapat=()=>{if(!pop)return;pop.remove();pop=null;removeEventListener('keydown',tus);removeEventListener('hashchange',rota);donus?.isConnected&&donus.focus({preventScroll:true});donus=null};
const tus=e=>{if(e.key==='Escape'&&pop)kapat()},rota=()=>{if(!location.hash.startsWith('#/anamnez')||location.hash.startsWith('#/anamnez/vaka'))kapat()};
async function ac(x,besHtml,dg){kapat();donus=dg||null;
 pop=document.createElement('div');pop.className='hn-pop';pop.setAttribute('role','dialog');pop.setAttribute('aria-label','Simüle hasta anamnezi: '+x.ad);pop.tabIndex=-1;
 pop.innerHTML=`<div class="hn-cub"><b>${esc(x.ad)}</b><button type="button" data-hn-tam aria-pressed="false">Tam ekran</button><button type="button" class="hn-x" data-hn-kapat aria-label="Kapat">×</button></div><div class="hn-govde"><p class="hn-yok">Yükleniyor…</p></div>`;
 document.body.append(pop);addEventListener('keydown',tus);addEventListener('hashchange',rota);pop.focus({preventScroll:true});const ben=pop;
 pop.onclick=e=>{const t=e.target.closest('[data-hn-tam]'),g=e.target.closest('[data-hn-git]');if(e.target.closest('[data-hn-kapat]'))return kapat();
  if(t){const tam=pop.classList.toggle('tam');t.setAttribute('aria-pressed',tam);t.textContent=tam?'Küçült':'Tam ekran';return}
  if(g)$('#'+g.dataset.hnGit,pop)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
 try{const[sm,pm]=await Promise.all([import(`../data/senaryo-${x.b}.js`),import(`../data/poliklinik-${x.b}.js`)]);if(pop!==ben)return;
  $('.hn-govde',pop).innerHTML=hastaNotu(x.b,sm.SENARYO.find(s=>s.id===x.id),pm.POLIKLINIK[x.id],besHtml)}catch{if(pop===ben)$('.hn-govde',pop).innerHTML='<p class="hn-yok">Not yüklenemedi. Bağlantını denetleyip yeniden dokun.</p>'}}

/** Listeyi kurar: arama kutusu + kaydırılan hastalık listesi. el: boş bir kap. */
export async function hastaKur(el,{besHtml}){if(!el)return;
 el.innerHTML=`<h2>Hastalıklar</h2><p class="kucuk">Birine dokun: o hastalıkta, anamnezin on bölümüne dizilmiş örnek bir hasta notu açılır.</p><input type="search" data-hst-ara placeholder="Hastalık ya da bölge ara" aria-label="Hastalık ara" autocomplete="off"><p class="kucuk" data-hst-say role="status"></p><ul class="hst-l" data-hst-l></ul>`;
 let l;try{l=await hastaListe()}catch{$('[data-hst-say]',el).textContent='Liste yüklenemedi.';return}if(!el.isConnected)return;
 const ciz=q=>{const f=q?l.filter(x=>duz(q).split(/\s+/).filter(Boolean).every(w=>x.ara.includes(w))):l;let son='';
  $('[data-hst-say]',el).textContent=q?(f.length?`${f.length} hastalık bulundu.`:'Eşleşen hastalık yok. Bölge adıyla da arayabilirsin: bel, omuz, diz.'):`${l.length} simüle hasta, bölgeye göre sıralı.`;
  $('[data-hst-l]',el).innerHTML=f.map(x=>{const bas=x.bolge!==son?`<li class="hst-b">${esc(son=x.bolge)}</li>`:'';return`${bas}<li><button type="button" data-hst="${x.b}/${x.id}"><b>${esc(x.ad)}</b><small>${esc(x.kim)}${x.tam?'<i>tam not</i>':''}</small></button></li>`}).join('')};
 ciz('');el.oninput=e=>{if(e.target.matches('[data-hst-ara]')){e.stopPropagation();ciz(e.target.value.trim())}};
 el.onclick=e=>{const d=e.target.closest('[data-hst]');if(!d)return;e.stopPropagation();const x=l.find(y=>`${y.b}/${y.id}`===d.dataset.hst);for(const o of $$('[data-hst]',el))o.classList.toggle('sec',o===d);ac(x,besHtml,d)}}
