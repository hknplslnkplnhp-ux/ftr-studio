import {KITAPLAR,GRUPLAR,KILAVUZ,SINYAL,REHBER_TARIH,kitapAra,kitapUrl,konuSinyali,labSinyal,norm} from '../data/klinik-kaynak.js';import {uygulamaAra,TURAD} from '../data/uygulama-ara.js';import './bag.js'; // [data-bag] kavram penceresini açar
import {esc,bildir} from './ortak.js';
import {cssYukle} from './daktilo.js';
const byId=Object.fromEntries(KITAPLAR.map(k=>[k.id,k]));
const types={cep:'Cep başvurusu',klinik:'Klinik',derin:'Ayrıntılı'};
const group=id=>GRUPLAR.find(x=>x[0]===id)?.[1]||id;
const e=esc;
const eUrl=u=>e(u);
const pdfLimit=200*1024*1024;
let dbPromise,installed=false;
const objectUrls=new Set;
function db(){
 if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
  if(!globalThis.indexedDB)return reject(Error('Bu tarayıcı cihazda PDF saklamayı desteklemiyor.'));
  const r=indexedDB.open('ftr-klinik-kaynak',1);
  r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('books'))r.result.createObjectStore('books',{keyPath:'id'})};
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(Error('PDF deposu açılamadı.'));
 });
 return dbPromise;
}
async function pdfOp(mode,fn){
 const d=await db();
 return new Promise((resolve,reject)=>{
  const t=d.transaction('books',mode),q=fn(t.objectStore('books'));
  t.oncomplete=()=>resolve(q.result);t.onerror=t.onabort=()=>reject(Error('PDF işlemi tamamlanamadı. Cihaz depolama alanını kontrol edin.'));
 });
}
const getPdf=id=>pdfOp('readonly',s=>s.get(id));
const putPdf=x=>pdfOp('readwrite',s=>s.put(x));
const delPdf=id=>pdfOp('readwrite',s=>s.delete(id));
const safePage=x=>{const n=Number(x);return Number.isSafeInteger(n)&&n>=1&&n<=9999?n:1};
export async function validatePdf(file){if(!file||!file.size||file.size>pdfLimit||!/\.pdf$/i.test(file.name))return false;try{return new TextDecoder().decode(await file.slice(0,5).arrayBuffer())==='%PDF-'}catch{return false}}
function bookCard(k,mini=false){return `<article class="ks-book" data-ks-book="${k.id}">
 <div class="ks-book-top"><span class="ks-type">${e(types[k.tur])}</span><span>${e(group(k.grup))}</span></div><h3>${e(k.ad)}</h3>${k.yazar?`<small>${e(k.yazar)}</small>`:''}<p>${e(k.odak)}</p>
 <div class="ks-pdf" aria-live="polite"><span data-ks-status>Kitap metni yüklenmedi.</span><div class="ks-actions"><a href="${eUrl(kitapUrl(k))}" target="_blank" rel="noopener noreferrer">Kitabı bul ↗</a><label class="ks-attach">PDF bağla<input type="file" accept="application/pdf,.pdf" data-ks-file="${k.id}"></label></div>
 <div data-ks-linked hidden><label>PDF sayfası <input type="number" min="1" max="9999" value="1" data-ks-page="${k.id}" inputmode="numeric"></label><button type="button" data-ks-read="${k.id}">Sayfayı aç ↗</button><button type="button" data-ks-remove="${k.id}" class="ks-muted-button">Kaldır</button><div data-ks-fallback></div></div></div>
 ${mini?'':'<small>İndeks sayfası kitaba göre değişir; PDF sayfasını sen kaydedersin.</small>'}</article>`}
function guide(k){return `<a class="ks-guide" href="${eUrl(k.url)}" target="_blank" rel="noopener noreferrer"><span class="ks-type">${e(k.tip)}</span><b>${e(k.ad)}</b><small>${e(k.bolum)} ↗</small></a>`}
function list(items){return '<ul>'+items.map(x=>'<li>'+e(x)+'</li>').join('')+'</ul>'}
function signalChip(id){return `<button type="button" class="ks-chip" data-ks-open="${id}">${e(SINYAL[id].ad.split(' · ')[0])}</button>`}
export function labBanners(g){const signals=labSinyal(g);return signals.length?`<div class="ks-lab">${signals.map(x=>`<article class="ks-alert ${x.acil?'kritik':''}"><div><span class="ks-type">${x.acil?'Öncelikli değerlendirme':'Klinik kaynak'}</span><h3>${e(x.etiket)} ${e(String(x.deger).replace('.',','))} ${e(x.birim)}</h3><p>${e(SINYAL[x.id].once)}</p></div><button type="button" data-ks-open="${x.id}">Kılavuz ve kitaplar →</button></article>`).join('')}</div>`:''}
let dialog;
export function klinikPopup(id){
 const t=SINYAL[id];if(!t)return;kur();cssYukle('css/klinik-kaynak.css');
 if(!dialog){dialog=document.createElement('dialog');dialog.className='ks-dialog';dialog.setAttribute('aria-labelledby','ks-dialog-title');document.body.append(dialog);dialog.addEventListener('click',ev=>{if(ev.target===dialog)dialog.close()});}
 dialog.innerHTML=`<section class="ks-sheet"><header class="ks-dialog-head"><div><span class="ks-type">Klinik hızlı başvuru · doğrulanmış kaynak</span><h2 id="ks-dialog-title">${e(t.ad)}</h2></div><button type="button" data-ks-close aria-label="Kapat">×</button></header>
 <div class="ks-decision"><strong>Önce güvenlik</strong><p>${e(t.once)}</p></div>
 <div class="ks-steps"><section><h3>Ne düşünmeliyim?</h3>${list(t.dusun)}</section><section><h3>Ne kontrol edilmeli?</h3>${list(t.bak)}</section></div>
 <section class="ks-treatment"><h3>Tedavi çerçevesi</h3><p>${e(t.tedavi)}</p><small>Yalnız erişkin eğitim/başvuru desteğidir. Hasta özelinde tanı veya tedavi emri oluşturmaz; kurum protokolü ve sorumlu hekim değerlendirmesi gerekir.</small></section>
 <h3>Kılavuzda hedef bölüm</h3><div class="ks-guides">${t.kilavuz.map(x=>guide(KILAVUZ[x])).join('')}</div><small>Kaynak kontrol tarihi: ${REHBER_TARIH}</small><a href="https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(t.pubmed)}" target="_blank" rel="noopener noreferrer">PubMed'de güncel araştırmaları aç ↗</a>
 <h3>Öncelikli kitaplar</h3><div class="ks-books">${t.kitap.map(id=>bookCard(byId[id],true)).join('')}</div>
 <p class="ks-foot">Kitap metni bağlanmadıkça başlıklar yalnız okuma önerisidir. Kendi PDF dosyanı bağlayıp PDF sayfasını kaydedebilirsin.</p><a href="#/kaynaklar/${encodeURIComponent(t.ara.split(' ')[0])}" data-ks-close>Kaynak kütüphanesine geç →</a></section>`;
 if(!dialog.open)dialog.showModal();refresh(dialog);
}
async function refresh(root){
 for(const card of root.querySelectorAll('[data-ks-book]')){
  const id=card.dataset.ksBook,linked=card.querySelector('[data-ks-linked]'),status=card.querySelector('[data-ks-status]');
  try{
   const x=await getPdf(id);if(!card.isConnected)continue;
   linked.hidden=!x;status.textContent=x?'PDF cihazda bağlı · '+x.name:'Kitap metni yüklenmedi.';
   if(x)card.querySelector('[data-ks-page]').value=safePage(x.page);
  }catch{linked.hidden=true;status.textContent='Yerel PDF deposu kullanılamıyor; kitabı dış bağlantıdan bulabilirsin.'}
 }
}
const notify=m=>{try{bildir(m)}catch{}};
function refreshAll(){for(const el of document.querySelectorAll('.ks-page,.ks-dialog[open]'))refresh(el)}
function kur(){
 if(installed)return;installed=true;
 document.addEventListener('change',async ev=>{
  const input=ev.target.closest?.('[data-ks-file]');if(input){const id=input.dataset.ksFile,file=input.files?.[0];if(!byId[id]||!file)return;input.value='';
   if(!await validatePdf(file)){notify('Geçerli bir PDF dosyası seçin (en fazla 200 MB).');return}
   try{await putPdf({id,blob:file,name:file.name,page:1});notify('PDF bu cihazda kaydedildi.');refreshAll()}catch{notify('PDF kaydedilemedi; cihaz alanını kontrol edin.')}return}
  const field=ev.target.closest?.('[data-ks-page]');if(field){const id=field.dataset.ksPage,n=safePage(field.value);field.value=n;try{const p=await getPdf(id);if(p)await putPdf({...p,page:n})}catch{notify('Sayfa işareti kaydedilemedi.')}}
 });
 document.addEventListener('click',async ev=>{
  const close=ev.target.closest?.('[data-ks-close]');if(close){if(dialog?.open)dialog.close();return}
  const read=ev.target.closest?.('[data-ks-read]');if(read){const id=read.dataset.ksRead,card=read.closest('[data-ks-book]'),page=safePage(card.querySelector('[data-ks-page]').value);let win=null;try{win=window.open('about:blank','_blank');if(win)win.opener=null}catch{}
   try{const p=await getPdf(id);if(!p?.blob)throw Error();const url=URL.createObjectURL(p.blob);objectUrls.add(url);const target=url+'#page='+page;if(win)win.location.href=target;else{const a=document.createElement('a');a.href=target;a.target='_blank';a.rel='noopener';a.textContent='PDF sayfasını aç';card.querySelector('[data-ks-fallback]').replaceChildren(a)}await putPdf({...p,page});}catch{try{win?.close()}catch{}notify('PDF açılamadı. Dosyayı yeniden bağlamayı dene.')}return}
  const rem=ev.target.closest?.('[data-ks-remove]');if(rem&&confirm('Bu cihazdaki PDF bağlantısı kaldırılsın mı? Orijinal dosyan değişmez.'))try{await delPdf(rem.dataset.ksRemove);refreshAll()}catch{notify('PDF kaldırılamadı.')}
 });
 addEventListener('pagehide',()=>{for(const u of objectUrls)URL.revokeObjectURL(u);objectUrls.clear()});
}
export function kaynaklar(k,query=''){
 kur();cssYukle('css/klinik-kaynak.css');let q=query||'',g='',tur='';
 k.innerHTML=`<div class="ks-page"><header class="ks-hero"><div><span class="ks-type">Klinik başvuru</span><h1>Kaynak masası</h1><p>Hasta başında önce ilgili kılavuzu, sonra ihtiyacına göre cep kitabı veya ayrıntılı kaynak aç.</p></div><div class="ks-urgent"><span class="ks-type">Hızlı klinik rehberler</span>${Object.keys(SINYAL).map(signalChip).join('')}</div></header>
 <section class="ks-search"><label for="ks-search">Hastalık, bulgu veya kitap ara</label><input type="search" id="ks-search" autocomplete="off" placeholder="Örn. Wegener, potasyum, egzersiz, EKG" value="${e(q)}"><div class="ks-filter" role="group" aria-label="Uzmanlık alanı"><button data-ks-grup="" aria-pressed="true">Tüm alanlar</button>${GRUPLAR.map(([id,ad])=>`<button data-ks-grup="${id}" aria-pressed="false">${e(ad)}</button>`).join('')}</div><div class="ks-filter" role="group" aria-label="Okuma derinliği"><button data-ks-tur="" aria-pressed="true">Tümü</button>${Object.entries(types).map(([id,ad])=>`<button data-ks-tur="${id}" aria-pressed="false">${e(ad)}</button>`).join('')}</div></section>
 <div data-ks-context aria-live="polite"></div><section data-ks-guidesec><h2>Kılavuzlar ve açık kaynaklar</h2><div class="ks-guides" data-ks-guides></div></section>
 <section><div class="ks-list-head"><h2>Kitap kütüphanesi</h2><strong data-ks-count></strong></div><p class="ks-foot">Künye ve okuma yönlendirmesi. İzinli PDF'yi cihazında bağlayabilir, sayfa numarası kaydedebilirsin. Dosyalar sunucuya gönderilmez; depolama tarayıcıya/cihaza bağlıdır. İçerik otomatik indekslenmez.</p><div class="ks-books" data-ks-results></div></section></div>`;
 const results=k.querySelector('[data-ks-results]'),context=k.querySelector('[data-ks-context]');
 const draw=()=>{
  const hit=konuSinyali(q),target=hit?SINYAL[hit]:null,books=kitapAra(q,g,tur);
  // Sonuç kutunun hemen altında: uygulamadaki konu kartı, kavram, Yatış ve Lab + eşleşen kılavuz + kitap sayısı. (Eskiden yalnız en alttaki kitap listesi değişiyordu.)
  const s=q.trim(),ara=s.length>=2,uyg=ara?uygulamaAra(s,8):[],soz=norm(s).split(' ').filter(x=>x.length>2),kl=['kriz','ada','ukka','esc','tkd','ftr'].filter(x=>!ara||soz.some(t=>norm(KILAVUZ[x].ad+' '+KILAVUZ[x].bolum).includes(t)));
  k.querySelector('[data-ks-guides]').innerHTML=kl.map(x=>guide(KILAVUZ[x])).join('');k.querySelector('[data-ks-guidesec]').hidden=!kl.length;
  context.innerHTML=(target?`<article class="ks-alert"><div><span class="ks-type">İlgili klinik rehber</span><h3>${e(target.ad)}</h3><p>${e(target.once)}</p></div><button type="button" data-ks-open="${hit}">Rehberi aç →</button></article>`:'')+
   (ara?`<section class="ks-hit"><h2>“${e(s)}” için</h2>${uyg.length?`<div class="ks-hitlist">${uyg.map(x=>x.bag?`<button type="button" data-bag="${e(x.bag)}" aria-haspopup="dialog"><span class="ks-type">${e(TURAD[x.tur])}</span><b>${e(x.ad)}</b><small>${e(x.alt)}</small></button>`:`<a href="${e(x.yol)}"><span class="ks-type">${e(TURAD[x.tur])}</span><b>${e(x.ad)}</b><small>${e(x.alt)}</small></a>`).join('')}</div>`:'<p>Uygulamada bu adla konu kartı ya da kavram yok.</p>'}
   <p class="ks-hitsay">${kl.length?kl.length+' kılavuz':'Eşleşen kılavuz yok'} · ${books.length?books.length+' kitap aşağıda':'eşleşen kitap yok'}</p><button type="button" class="ks-sor" data-ks-sor>“${e(s)}” için kaynaklarda ara ya da NVIDIA’ya sor →</button></section>`:'');
  k.querySelector('[data-ks-count]').textContent=books.length+' kitap';
  results.innerHTML=books.length?books.map(x=>bookCard(x)).join(''):'<p class="ks-empty">Bu terimle eşleşen kitap yok. Daha genel hastalık veya uzmanlık adıyla ara.</p>';
  refresh(results);
 };
 const change=ev=>{if(ev.target.id==='ks-search'){q=ev.target.value;draw()}};
 const click=ev=>{const sr=ev.target.closest('[data-ks-sor]');if(sr){import('./kaynak-arama.js').then(m=>m.kaynakPaletiAc(k.querySelector('#ks-search'),q.trim())).catch(()=>{});return}const f=ev.target.closest('[data-ks-grup],[data-ks-tur]');if(!f)return;if(Object.hasOwn(f.dataset,'ksGrup')){g=f.dataset.ksGrup;k.querySelectorAll('[data-ks-grup]').forEach(x=>x.setAttribute('aria-pressed',x===f))}else{tur=f.dataset.ksTur;k.querySelectorAll('[data-ks-tur]').forEach(x=>x.setAttribute('aria-pressed',x===f))}draw()};
 k.addEventListener('input',change);k.addEventListener('click',click);draw();return()=>{k.removeEventListener('input',change);k.removeEventListener('click',click)}
}
