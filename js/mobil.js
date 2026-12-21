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
