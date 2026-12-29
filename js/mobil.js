// Telefon uygulaması (PWA): Android "Uygulamayı yükle" istemi, kurulum yönergesi, dar ekran ayarı.
// Statik (internetteki) sürümde index.html'e <meta name="ftr-statik"> eklenir; yerel sunucu yoktur.
export const STATIK=!!document.querySelector('meta[name="ftr-statik"]');
export const ADRES=document.querySelector('meta[name="ftr-adres"]')?.content||'';
// Testlerdeki sade DOM taklidinde matchMedia/addEventListener eksik olabilir: hepsi korumalı.
const mq=q=>{try{return globalThis.matchMedia?.(q)}catch{return null}};
const kurulu=()=>!!mq('(display-mode: standalone)')?.matches||globalThis.navigator?.standalone===true;
let istem=null;
function tazele(){document.querySelectorAll?.('[data-pwa-kur]').forEach(b=>{b.hidden=!istem})}
if(typeof globalThis.addEventListener==='function'){
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();istem=e;tazele()});
 addEventListener('appinstalled',()=>{istem=null;tazele()})}
document.addEventListener?.('click',async e=>{if(!e.target?.closest?.('[data-pwa-kur]')||!istem)return;const s=istem;istem=null;tazele();s.prompt();try{await s.userChoice}catch{}});
// Dar ekranda arama kutusunun yazısı sığsın
const dar=mq('(max-width:520px)'),ara=()=>{const i=document.getElementById?.('ara');if(!i||!dar)return;i.dataset.uzun??=i.placeholder;i.placeholder=dar.matches?'Ara…':i.dataset.uzun};
dar?.addEventListener?.('change',ara);ara();
export function mobilHtml(){
 const durum=kurulu()?'<p><b>Bu cihazda uygulama olarak açık.</b> İnternetsiz de çalışır; ilk açılıştan sonra dersler, 3B modeller ve hasta sesleri telefona iner.</p>':'';
 const adres=STATIK?location.href.replace(/#.*$/,''):ADRES;
 return `<section class="pwa-kutu"><h2>Telefon uygulaması</h2>${durum}
 <button class="dg" data-pwa-kur ${istem?'':'hidden'}>Uygulamayı bu cihaza yükle</button>
 ${STATIK?`<p>Android (Chrome) için:</p><ol><li>Bu sayfayı telefonda Chrome ile aç.</li><li>Sağ üstteki <b>⋮</b> menüsünden <b>Uygulamayı yükle</b> (ya da <b>Ana ekrana ekle</b>) seç.</li><li>Ana ekrandaki <b>FTR Studio</b> ikonundan aç. İlk açılışta her şey iner (yaklaşık 70 MB, Wi-Fi önerilir), sonra internetsiz çalışır.</li></ol><p class="kucuk">Adres:</p><p class="pwa-adres">${adres}</p><p class="kucuk">İlerlemen, notların ve formların telefonda ayrı saklanır. Bilgisayardaki ilerlemeyi taşımak için orada “Dışa aktar”, telefonda “İçe aktar” kullan. ElevenLabs ile yeni ses üretimi ve ses kütüphanesi yalnız bilgisayardaki sürümde çalışır. <a href="lisanslar.html">Görsel ve model lisansları</a></p>`
 :`<p>Telefonda kullanmak için uygulamanın internetteki sürümünü aç${adres?':':'. Yayınlamak için bilgisayarda <code>FTR-STUDIO\\Telefona-Yayinla.cmd</code> çalıştır.'}</p>${adres?`<p class="pwa-adres">${adres}</p><p class="kucuk">Bu adresi kendine (Telegram, WhatsApp, e-posta) gönder, telefonda Chrome ile aç, <b>⋮ › Uygulamayı yükle</b>. Uygulamadaki her commit telefona kendiliğinden yayınlanır (yaklaşık 1–2 dakika; telefonda uygulamayı kapatıp aç). Elle yayın: <code>Telefona-Yayinla.cmd</code>.</p>`:''}`}
 </section>`}

// Kurulu uygulama soğuk açılışta her zaman Pano ile başlar (Android son sayfayı geri getirse de). Ana ekran kısayolları (?kisayol) hariç;
// aynı oturumda yenileme kaldığı sayfada kalır.
export function acilisPano(){try{if(sessionStorage.getItem('ftr-acildi'))return;sessionStorage.setItem('ftr-acildi','1');
 if(kurulu()&&!new URLSearchParams(location.search).has('kisayol')&&location.hash!=='#/pano')history.replaceState(null,'','#/pano')}catch{}}
// Telefonda alt gezinme çubuğu: Pano her sayfadan bir dokunuş uzakta.
const CUBUK=[['pano','Pano','M4 11l8-7 8 7v9h-5v-6H9v6H4z'],['oda','Oda','M3 18v-7h13a4 4 0 0 1 4 4v3M3 6v14M20 18v2M7 9.5a1.6 1.6 0 1 0 0-.01'],['konu','Konular','M5 4h11l3 3v13H5zM9 4v5h6V4M8 13h8M8 16.5h5'],['anamnez','Anamnez','M7 12V6.5a1.4 1.4 0 0 1 2.8 0V11M9.8 11V4.4a1.4 1.4 0 0 1 2.8 0V11M12.6 11V5.4a1.4 1.4 0 0 1 2.8 0V12M15.4 12V8.4a1.4 1.4 0 0 1 2.8 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.6-2.2L3.4 14.6a1.4 1.4 0 0 1 2.1-1.8L7 14.2'],['poliklinik','Poliklinik','M6 3v6a4 4 0 0 0 8 0V3M10 13v3a4 4 0 0 0 8 0v-2M18 14a2 2 0 1 0 0-4a2 2 0 0 0 0 4z'],['gals','GALS','M12 3a2 2 0 1 0 0 .01M12 6v6M8 9h8M12 12l-3 8M12 12l3 8M3 4v4M3 4h4M21 20v-4M21 20h-4'],['yatis','Yatış','M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 15.5h7M9 19h4'],['tahlil','Lab','M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9']];
export function altCubuk(r){let n=document.getElementById('alt-cubuk');if(!n){n=document.createElement('nav');n.id='alt-cubuk';n.setAttribute('aria-label','Hızlı gezinme');n.innerHTML=CUBUK.map(([a,ad,d])=>`<a href="#/${a}" data-c="${a}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${ad}</a>`).join('');document.body.append(n)}
 n.querySelectorAll('a').forEach(x=>x.dataset.c===r?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'))}
