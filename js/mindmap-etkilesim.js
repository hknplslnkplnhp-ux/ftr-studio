// İnteraktif Mindmap Stüdyosu (js/mindmap-etkilesim.js):
// - Sıfır üst ölü alan: tuval içine gömülü tek satırlık daraltılabilir cam HUD kokpit + açılır dal seçici + alt nokta rayı
// - Tam Odak (Zen) Kipi (Z tuşu): üst uygulama çubuğunu ve yan panelleri de gizleyip %100 tam ekran Mindmap sahnesi açar
// - Üç kamera açısı: Odak Kamerası (spotlight), Yakın Plan (tek dal sahnesi), Tüm Harita (yakınlaştırmalı panoramik)
// - Sayfadan ayrılmadan Test Hızlı İnceleme Popup'ı + Aktif hatırlama ("Kendini sına") + İnteraktif küme sayacı
import {T,GRUP,BOLGEAD} from '../data/testler.js';
import {YAPI} from '../data/yapilar.js';
import {METAFOR} from '../data/klinik.js';
import {KAVRAM} from '../data/kavramlar.js';
import {ALGORITMA_DETAY,ALG_TUR} from '../data/algoritma-detay.js';
import {$,$$,esc,terimli,kare,sure,bildir} from './ortak.js';
import {bedenYakin,yerBul} from './beden.js';
import {kavramAcikMi,zenginMetin} from './kavram-popup.js';

export function studyoKontrolHtml(M,b,bolgeAd){
 const ust=`<header class="mm-hud" data-mm-hud role="region" aria-label="İnteraktif Mindmap kontrolleri">
  <div class="mm-hud-satir">
   <a class="mm-h-geri" href="#/bolge/${esc(b)}" title="${esc(bolgeAd)} bölgesine dön">← ${esc(bolgeAd)}</a>

   <div class="mm-h-gezin" role="group" aria-label="Dal gezinme">
    <button type="button" class="mm-hb" data-mm-git="onceki" title="Önceki dal (←)" aria-label="Önceki dal">◀</button>
    <div class="mm-secici-kap">
     <button type="button" class="mm-secici" data-mm-menu-ac aria-expanded="false" title="Dal listesini aç">
      <i class="mm-renk-nokta" data-mm-renk style="--r:#3fd0c9"></i>
      <span data-mm-konum>1/${M.dallar.length} · ${esc(M.dallar[0]?.ad||M.baslik)}</span>
      <small>▾</small>
     </button>
     <div class="mm-menu" data-mm-menu hidden>
      <div class="mm-menu-bas"><b>${esc(M.baslik)}</b><small>${esc(M.alt)}</small></div>
      <button type="button" class="mm-m-oge" data-mm-durak="merkez"><i style="--r:#3fd0c9">◎</i><span>Merkez · Genel bakış</span></button>
      ${M.dallar.map((d,i)=>`<button type="button" class="mm-m-oge" data-mm-durak="${i}" style="--r:${esc(d.renk)}"><i>${i+1}</i><span>${esc(d.ad)}</span></button>`).join('')}
      <button type="button" class="mm-m-oge" data-mm-durak="alg" style="--r:#9fe3b8"><i>▸</i><span>${esc(M.algoritma.ad)}</span></button>
      <button type="button" class="mm-m-oge" data-mm-durak="not" style="--r:#e7ece6"><i>✎</i><span>${esc(M.not.ad)}</span></button>
      <button type="button" class="mm-m-oge" data-mm-durak="tek" style="--r:#f2c94c"><i>↻</i><span>${esc(M.tekrar.ad)}</span></button>
      <div class="mm-menu-alt">
       <a href="#/senaryo/${esc(b)}">→ Şikâyetten teste</a>
       <a href="#/poliklinik/${esc(b)}">→ Poliklinik</a>
      </div>
     </div>
    </div>
    <button type="button" class="mm-hb" data-mm-git="sonraki" title="Sonraki dal (→)" aria-label="Sonraki dal">▶</button>
   </div>

   <div class="mm-h-grup" role="group" aria-label="Kamera kipi">
    <button type="button" class="mm-hb" data-mm-kip="odak" aria-pressed="true" title="Odak kamerası: seçili dalı öne çıkarır (1)">🎯 Odak</button>
    <button type="button" class="mm-hb" data-mm-kip="yakin" aria-pressed="false" title="Yakın plan: yalnız seçili dalı büyük sahnede açar (2)">🔭 Yakın</button>
    <button type="button" class="mm-hb" data-mm-kip="harita" aria-pressed="false" title="Tüm harita: panoramik görünüm (3)">🗺️ Harita</button>
   </div>

   <div class="mm-h-grup" data-mm-zoom-kap hidden role="group" aria-label="Harita yakınlaştırma">
    <button type="button" class="mm-hb" data-mm-zoom="-1" aria-label="Uzaklaştır">−</button>
    <output class="mm-zoom-y" data-mm-zoom-y>100%</output>
    <button type="button" class="mm-hb" data-mm-zoom="1" aria-label="Yakınlaştır">+</button>
   </div>

   <div class="mm-h-arac" role="group" aria-label="Çalışma araçları">
    <button type="button" class="mm-hb" data-mm-sina aria-pressed="false" title="Aktif hatırlama: cevapları gizle ve tahmin et (S)">🧠 Sına</button>
    <button type="button" class="mm-hb" data-mm-oto aria-pressed="false" title="Dalları sakin hızda otomatik gez">▶ Gez</button>
    <button type="button" class="mm-hb" data-mm-ifsa title="Bütün dalları aç">⊞ Tümü</button>
    <button type="button" class="mm-hb mm-zen-b" data-mm-zen aria-pressed="false" title="Tam odak (Zen) kipi: üst çubuğu da gizleyip tüm ekranı Mindmap yap (Z)">⛶ Tam odak</button>
    <button type="button" class="mm-hb mm-daralt-b" data-mm-kucult aria-expanded="true" title="Üst kontrol çubuğunu daralt / genişlet">▴</button>
   </div>
  </div>
  <i class="mm-ilerle" style="--p:0"></i>
 </header>`;
 const alt=`<nav class="mm-ray" aria-label="Hızlı dal geçiş rayı">
  <button type="button" class="mm-ray-ok" data-mm-git="onceki" title="Önceki dal (←)" aria-label="Önceki dal">◀</button>
  <button type="button" class="mm-nok" data-mm-durak="merkez" style="--r:#3fd0c9" title="Merkez · ${esc(M.baslik)}">◎</button>
  ${M.dallar.map((d,i)=>`<button type="button" class="mm-nok" data-mm-durak="${i}" style="--r:${esc(d.renk)}" title="${i+1}. ${esc(d.ad)}">${i+1}</button>`).join('')}
  <button type="button" class="mm-nok" data-mm-durak="alg" style="--r:#9fe3b8" title="Algoritma · ${esc(M.algoritma.ad)}">▸</button>
  <button type="button" class="mm-nok" data-mm-durak="not" style="--r:#e7ece6" title="${esc(M.not.ad)}">✎</button>
  <button type="button" class="mm-nok" data-mm-durak="tek" style="--r:#f2c94c" title="${esc(M.tekrar.ad)}">↻</button>
  <button type="button" class="mm-ray-ok" data-mm-git="sonraki" title="Sonraki dal (→)" aria-label="Sonraki dal">▶</button>
 </nav>`;
 return{ust,alt};
}

// ---- Sayfadan ayrılmadan açılan zengin Test Önizleme Popup'ı (Mindmap ve Şikâyetten Teste ortak kullanır) ----
// Varsayılan açılışta (secim === 'video' / undefined) doğrudan Gerçek Muayene Videosu öncelikli açılır;
// kullanıcı isterse yanındaki 1..N adım çipleriyle 3B uygulama karelerine geçebilir.
export function testPopupHtml(id,secim='video',kiyasAcik=false){
 const t=T[id];if(!t)return'';
 const son=t.adim.length-1,videoMu=secim===undefined||secim===null||secim==='video';
 const i=videoMu?son:Math.max(0,Math.min(son,+secim));
 const cevrimici=globalThis.navigator?.onLine!==false;
 const vidSrc=`https://www.youtube-nocookie.com/embed/${encodeURIComponent(t.video[0])}?autoplay=1&rel=0&start=${+t.video[3]||0}`;
 const medyaHtml=videoMu
  ?(cevrimici
    ?`<iframe class="mmp-iframe" src="${vidSrc}" title="${esc(t.ad)} gerçek muayene videosu" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
    :`<p class="cevrimdisi">Gerçek video için internet bağlantısı gerekir; alttaki adımlardan 3B poz karelerini açabilirsin.</p>${kare(id,son)}`)
  :kare(id,i);
 const acikHtml=videoMu
  ?`<b>▶ Gerçek muayene (${sure(t.video[2])}):</b> ${esc(t.adim[son][0])} — ${esc(t.adim[son][1])} <small class="mmp-kaynak">(Physiotutors · 3B adım kareleri için 1–${t.adim.length}. adımlara dokun)</small>`
  :`<b>${i+1}. ${esc(t.adim[i][0])}:</b> ${esc(t.adim[i][1])}`;
 const bz=t.benzer?.[0]&&T[t.benzer[0]]?T[t.benzer[0]]:null;
 return`<div class="mmp-ic" data-mmp-id="${esc(id)}" data-mmp-adim="${videoMu?'video':i}">
  <header class="mmp-bas">
   <div>
    <p class="mmp-yol">${esc(BOLGEAD[t.bolge])} · ${esc(GRUP[t.grup]||'')} · ${esc(t.tip)} test · ${sure(t.video[2])}</p>
    <h3>${esc(t.ad)}</h3>
    ${t.diger?.length?`<p class="mmp-diger" lang="en">${t.diger.map(esc).join(' · ')}</p>`:''}
   </div>
   <button type="button" class="kapat mmp-kapat" data-mmp-kapat aria-label="Kapat">×</button>
  </header>

  <div class="mmp-govde">
   <div class="mmp-sol">
    <div class="mmp-medya" data-mmp-medya>${medyaHtml}</div>
    <div class="mmp-adimlar" role="group" aria-label="Gerçek video ve uygulama adımları">
     <button type="button" class="cip mmp-vid-btn" data-mmp-video="${esc(t.video[0])}" data-mmp-bas="${t.video[3]||0}" aria-pressed="${videoMu}">▶ Gerçek video</button>
     ${t.adim.map((a,idx)=>`<button type="button" class="cip" data-mmp-adim-sec="${idx}" aria-pressed="${!videoMu&&idx===i}">${idx+1}. ${esc(a[0])}</button>`).join('')}
    </div>
    <p class="mmp-adim-acik">${acikHtml}</p>
   </div>

   <div class="mmp-sag">
    <dl class="mmp-dl">
     <dt>Amaç</dt><dd>${terimli(t.amac)}</dd>
     <dt>Pozitif bulgu</dt><dd class="mmp-poz">${terimli(t.poz)}</dd>
     <dt>Klinik yorum</dt><dd>${terimli(t.anlam)}</dd>
     <dt>Kanıt</dt><dd>${terimli(t.kanit)}</dd>
     ${t.sinir?`<dt>Dikkat / Sınır</dt><dd>${terimli(t.sinir)}</dd>`:''}
    </dl>
    <div class="mmp-hafiza">
     ${METAFOR[id]?`<div class="metafor mmp-met">${METAFOR[id]}</div>`:''}
     <div><b>💡 ${esc(t.haf[0])}</b><p>${esc(t.haf[1])}</p></div>
    </div>
    ${t.hedef?.length?`<div class="mmp-yapilar"><span>Hedef yapılar:</span>${[...new Set(t.hedef)].filter(k=>YAPI[k]).map(k=>`<button type="button" class="terim" data-yapi="${esc(k)}">${esc(YAPI[k].ad)}</button>`).join(' · ')}</div>`:''}
   </div>
  </div>

  ${bz?`<div class="mmp-kiyas-kap">
   <button type="button" class="cip" data-mmp-kiyas-ac aria-expanded="${kiyasAcik}">⇄ Benzeriyle farkı: ${esc(bz.ad)}</button>
   <div class="mmp-kiyas" ${kiyasAcik?'':'hidden'}>
    <p class="mmp-fark"><b>Ayırt ettiren fark:</b> ${esc(t.benzer[1])}</p>
    <div class="mmp-kiyas-iki">
     <div><b>${esc(t.ad)}</b><small>${esc(t.hareket)} · ${esc(t.kuvvet)}</small></div>
     <div><button type="button" class="mm-cip" data-mm-test="${esc(bz.id)}">${esc(bz.ad)} →</button><small>${esc(bz.hareket)} · ${esc(bz.kuvvet)}</small></div>
    </div>
   </div>
  </div>`:''}

  <footer class="mmp-alt">
   <a class="dg" href="#/test/${esc(id)}">Tam 3B ders ve anlatıma git →</a>
   ${bz?`<a class="dg ikincil" href="#/kiyas/${esc(id)}/${esc(bz.id)}">Yan yana kıyas sayfası</a>`:''}
   <a class="dg ikincil" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=${encodeURIComponent(t.video[0])}${t.video[3]?`&t=${t.video[3]}s`:''}">YouTube ↗</a>
   <button type="button" class="dg ikincil" data-mmp-kapat>Haritada kal</button>
  </footer>
 </div>`;
}

export function testPopupKur(k){
 const popKap=document.createElement('div');
 popKap.className='mmp-ortu';
 popKap.hidden=true;
 popKap.innerHTML='<div class="mmp" role="dialog" aria-modal="true" aria-label="Test hızlı inceleme"></div>';
 k.append(popKap);
 const pop=$('.mmp',popKap);
 let sonTetik=null;

 function ac(id,tetik,{adimNo}={}){
  const t=T[id];if(!t)return;
  sonTetik=tetik||document.activeElement;
  pop.innerHTML=testPopupHtml(id,adimNo??'video');
  popKap.hidden=false;
  $('.mmp-kapat',pop)?.focus({preventScroll:true});
 }
 function kapat(){
  if(popKap.hidden)return;
  pop.innerHTML='';
  popKap.hidden=true;
  sonTetik?.focus?.({preventScroll:true});
 }
 function tikIsle(e){
  const q=s=>e.target.closest(s);
  let b;
  if(q('[data-mmp-kapat]')||e.target===popKap){kapat();return true}
  if(b=q('[data-mmp-adim-sec]')){
   const id=$('.mmp-ic',pop)?.dataset.mmpId,kiyasAcik=!$('.mmp-kiyas',pop)?.hidden;
   if(id)pop.innerHTML=testPopupHtml(id,+b.dataset.mmpAdimSec,kiyasAcik);
   return true;
  }
  if(b=q('[data-mmp-video]')){
   const id=$('.mmp-ic',pop)?.dataset.mmpId,kiyasAcik=!$('.mmp-kiyas',pop)?.hidden;
   if(id)pop.innerHTML=testPopupHtml(id,'video',kiyasAcik);
   return true;
  }
  if(b=q('[data-mmp-kiyas-ac]')){
   const kutu=$('.mmp-kiyas',pop);if(!kutu)return true;
   kutu.hidden=!kutu.hidden;b.setAttribute('aria-expanded',String(!kutu.hidden));
   return true;
  }
  return false;
 }
 const disTestAc=e=>{if(e.detail)ac(e.detail)};
 addEventListener('mm-test-ac',disTestAc);
 return{pop,popKap,ac,kapat,acikMi:()=>!popKap.hidden,tikIsle,temizle:()=>removeEventListener('mm-test-ac',disTestAc)};
}

function dalTestListesi(d){
 if(!d)return[];
 const s=new Set(),ekle=x=>{if(T[x])s.add(x)};
 for(const r of d.satir||[])[].concat(r.test||[]).forEach(ekle);
 if(d.sol?.test)ekle(d.sol.test);if(d.sag?.test)ekle(d.sag.test);
 return[...s];
}

// ---- Poliklinik Hızlı Muayene Algoritması: Adım Bilgi Popup'ı (11 bölge, 100 adım) ----
const ALG_SVG={
 oyku:`<svg viewBox="0 0 360 210" role="img" aria-label="Klinik öykü pusulası">
  <rect width="360" height="210" rx="10" fill="#f6f8f4"/>
  <circle cx="180" cy="105" r="56" fill="#fff3e6" stroke="#d9480f" stroke-width="2"/>
  <circle cx="180" cy="105" r="22" fill="#0d2b26"/><text x="180" y="109" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">ÖYKÜ</text>
  <path d="M180 28v21M180 161v21M88 105h36M236 105h36" stroke="#d9480f" stroke-width="2.2" stroke-linecap="round"/>
  <rect x="118" y="8" width="124" height="22" rx="6" fill="#0d2b26"/><text x="180" y="23" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">1. Tam Lokalizasyon</text>
  <rect x="256" y="93" width="96" height="24" rx="6" fill="#5a35b0"/><text x="304" y="109" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">2. Mekanizma</text>
  <rect x="112" y="180" width="136" height="22" rx="6" fill="#0b7285"/><text x="180" y="195" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">3. 24 Saat Davranışı</text>
  <rect x="8" y="93" width="92" height="24" rx="6" fill="#b3164f"/><text x="54" y="109" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">4. Fonksiyon</text>
 </svg>`,
 bayrak:`<svg viewBox="0 0 360 210" role="img" aria-label="Kırmızı bayrak güvenlik kalkanı">
  <rect width="360" height="210" rx="10" fill="#fff5f7"/>
  <path d="M180 20 L254 46 V104 C254 148 220 178 180 194 C140 178 106 148 106 104 V46 Z" fill="#fde2e8" stroke="#b3164f" stroke-width="3"/>
  <text x="180" y="76" text-anchor="middle" fill="#b3164f" font-size="24" font-weight="900">⚑ ÖNCE DIŞLA</text>
  <text x="180" y="102" text-anchor="middle" fill="#521126" font-size="11" font-weight="700">Kırık / İnstabilite · Enfeksiyon</text>
  <text x="180" y="121" text-anchor="middle" fill="#521126" font-size="11" font-weight="700">Tümör · Kauda / Miyelopati</text>
  <text x="180" y="140" text-anchor="middle" fill="#521126" font-size="11" font-weight="700">Visseral / Vasküler Aciller</text>
  <text x="180" y="168" text-anchor="middle" fill="#b3164f" font-size="10" font-weight="800">Bayrak varsa provokasyon testi değil → Sevk / Görüntüleme</text>
 </svg>`,
 gozlem:`<svg viewBox="0 0 360 210" role="img" aria-label="İnspeksiyon ve simetri vizörü">
  <rect width="360" height="210" rx="10" fill="#f6f8f4"/>
  <path d="M180 22 V188" stroke="#0b7285" stroke-width="1.8" stroke-dasharray="5 4"/>
  <rect x="26" y="34" width="136" height="136" rx="10" fill="#fff" stroke="#b9c7bc"/>
  <rect x="198" y="34" width="136" height="136" rx="10" fill="#fff" stroke="#5a35b0" stroke-width="2"/>
  <text x="94" y="56" text-anchor="middle" fill="#46584f" font-size="11" font-weight="800">SAĞLAM TARAF</text>
  <text x="266" y="56" text-anchor="middle" fill="#5a35b0" font-size="11" font-weight="800">YAKINMA TARAFI</text>
  <text x="94" y="88" text-anchor="middle" fill="#10221e" font-size="10.5">• Normal eksen / açı</text>
  <text x="94" y="112" text-anchor="middle" fill="#10221e" font-size="10.5">• Doğal kas dolgunluğu</text>
  <text x="94" y="136" text-anchor="middle" fill="#10221e" font-size="10.5">• Eşit basma süresi</text>
  <text x="266" y="88" text-anchor="middle" fill="#b3164f" font-size="10.5" font-weight="700">• Dizilim / açı farkı?</text>
  <text x="266" y="112" text-anchor="middle" fill="#b3164f" font-size="10.5" font-weight="700">• Şişlik, ekimoz, atrofi?</text>
  <text x="266" y="136" text-anchor="middle" fill="#b3164f" font-size="10.5" font-weight="700">• Antaljik / dinamik kayma?</text>
  <text x="180" y="196" text-anchor="middle" fill="#0d2b26" font-size="10.5" font-weight="700">Her zaman iki tarafı çıplak gözle yan yana karşılaştır</text>
 </svg>`,
 palpasyon:`<svg viewBox="0 0 360 210" role="img" aria-label="Katmanlı anatomik palpasyon">
  <rect width="360" height="210" rx="10" fill="#f6f8f4"/>
  <rect x="24" y="24" width="312" height="34" rx="7" fill="#fff3ec" stroke="#d9480f"/><text x="38" y="45" fill="#10221e" font-size="11.5" font-weight="700">1. Deri &amp; Isı: Lokal sıcaklık artışı, eritem, fluktuasyon</text>
  <rect x="24" y="68" width="312" height="34" rx="7" fill="#eef6f4" stroke="#0d2b26"/><text x="38" y="89" fill="#10221e" font-size="11.5" font-weight="700">2. Kemik Landmark: Kırık çizgisi, eklem aralığı, apofiz</text>
  <rect x="24" y="112" width="312" height="34" rx="7" fill="#f3eeff" stroke="#5a35b0"/><text x="38" y="133" fill="#10221e" font-size="11.5" font-weight="700">3. Tendon &amp; Bağ: Yapışma noktası (entesis) vs orta gövde</text>
  <rect x="24" y="156" width="312" height="34" rx="7" fill="#fff9db" stroke="#c28a00"/><text x="38" y="177" fill="#10221e" font-size="11.5" font-weight="700">4. Sinir Tüneli: Tinel / basıyla yayılan tanıdık parestezi</text>
 </svg>`,
 eha:`<svg viewBox="0 0 360 210" role="img" aria-label="Aktif ve pasif hareket açıklığı karar şeması">
  <rect width="360" height="210" rx="10" fill="#f6f8f4"/>
  <path d="M44 150 A62 62 0 0 1 168 150" fill="#ede7fb" stroke="#5a35b0" stroke-width="2.5"/>
  <line x1="106" y1="150" x2="164" y2="150" stroke="#0d2b26" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="106" y1="150" x2="146" y2="100" stroke="#d9480f" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="106" y1="150" x2="106" y2="86" stroke="#5a35b0" stroke-width="2.5" stroke-dasharray="4 3" stroke-linecap="round"/>
  <circle cx="106" cy="150" r="5" fill="#0d2b26"/>
  <text x="106" y="174" text-anchor="middle" fill="#0d2b26" font-size="11" font-weight="800">Aktif ↔ Pasif Farkı</text>
  <rect x="184" y="28" width="158" height="72" rx="8" fill="#fff" stroke="#0b7285" stroke-width="1.8"/>
  <text x="194" y="48" fill="#0b7285" font-size="11" font-weight="800">Aktif Kısıtlı · Pasif TAM</text>
  <text x="194" y="66" fill="#10221e" font-size="10.2">→ Kas / tendon yırtığı,</text>
  <text x="194" y="81" fill="#10221e" font-size="10.2">ağrı inhibisyonu veya sinir</text>
  <rect x="184" y="112" width="158" height="72" rx="8" fill="#fff" stroke="#b3164f" stroke-width="1.8"/>
  <text x="194" y="132" fill="#b3164f" font-size="11" font-weight="800">Aktif + Pasif KISITLI</text>
  <text x="194" y="150" fill="#10221e" font-size="10.2">→ Kapsül (kapsüler patern),</text>
  <text x="194" y="165" fill="#10221e" font-size="10.2">artroz veya mekanik blok</text>
 </svg>`,
 guc:`<svg viewBox="0 0 360 210" role="img" aria-label="Cyriax izometrik direnç yorum matrisi">
  <rect width="360" height="210" rx="10" fill="#f6f8f4"/>
  <text x="180" y="22" text-anchor="middle" fill="#0d2b26" font-size="11.5" font-weight="800">DİRENÇLİ İZOMETRİK TEST YORUMU (CYRIAX)</text>
  <rect x="18" y="34" width="156" height="76" rx="8" fill="#fff3ec" stroke="#d9480f" stroke-width="1.8"/>
  <text x="28" y="54" fill="#d9480f" font-size="11" font-weight="800">GÜÇLÜ + AĞRILI</text>
  <text x="28" y="73" fill="#10221e" font-size="10.3">Tendinopati veya küçük</text>
  <text x="28" y="88" fill="#10221e" font-size="10.3">parsiyel kas-tendon lezyonu</text>
  <rect x="186" y="34" width="156" height="76" rx="8" fill="#fdeef3" stroke="#b3164f" stroke-width="1.8"/>
  <text x="196" y="54" fill="#b3164f" font-size="11" font-weight="800">ZAYIF + AĞRILI</text>
  <text x="196" y="73" fill="#10221e" font-size="10.3">Belirgin yırtık, kırık veya</text>
  <text x="196" y="88" fill="#10221e" font-size="10.3">şiddetli ağrı inhibisyonu</text>
  <rect x="18" y="120" width="156" height="76" rx="8" fill="#f3eeff" stroke="#5a35b0" stroke-width="1.8"/>
  <text x="28" y="140" fill="#5a35b0" font-size="11" font-weight="800">ZAYIF + AĞRISIZ</text>
  <text x="28" y="159" fill="#10221e" font-size="10.3">Tam kat tendon rüptürü</text>
  <text x="28" y="174" fill="#10221e" font-size="10.3">veya motor sinir/kök felci!</text>
  <rect x="186" y="120" width="156" height="76" rx="8" fill="#e6f4ec" stroke="#1c6b45" stroke-width="1.8"/>
  <text x="196" y="140" fill="#1c6b45" font-size="11" font-weight="800">GÜÇLÜ + AĞRISIZ</text>
  <text x="196" y="159" fill="#10221e" font-size="10.3">Test edilen kontraktil</text>
  <text x="196" y="174" fill="#10221e" font-size="10.3">ünite normal (eklemi ara)</text>
 </svg>`,
 noro:`<svg viewBox="0 0 360 210" role="img" aria-label="Nörolojik üç ayak ve komşu bölge taraması">
  <rect width="360" height="210" rx="10" fill="#f6f8f4"/>
  <polygon points="180,26 70,158 290,158" fill="none" stroke="#5a35b0" stroke-width="2.2" stroke-dasharray="5 3"/>
  <rect x="122" y="12" width="116" height="34" rx="8" fill="#0d2b26"/><text x="180" y="33" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">1. Miyotom (MRC)</text>
  <rect x="16" y="144" width="122" height="34" rx="8" fill="#0b7285"/><text x="77" y="165" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">2. Dermatom</text>
  <rect x="222" y="144" width="122" height="34" rx="8" fill="#b3164f"/><text x="283" y="165" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">3. Refleks &amp; ÜMN</text>
  <circle cx="180" cy="112" r="30" fill="#fff" stroke="#5a35b0" stroke-width="2"/><text x="180" y="109" text-anchor="middle" fill="#0d2b26" font-size="10" font-weight="800">KÖK vs</text><text x="180" y="123" text-anchor="middle" fill="#5a35b0" font-size="10" font-weight="800">TUZAK</text>
  <text x="180" y="198" text-anchor="middle" fill="#46584f" font-size="10.2" font-weight="700">Üst halkayı (boyun/bel) ve periferik tüneli birlikte doğrula</text>
 </svg>`,
 test:`<svg viewBox="0 0 360 210" role="img" aria-label="Tarama ve doğrulama testi hunisi">
  <rect width="360" height="210" rx="10" fill="#f6f8f4"/>
  <polygon points="36,34 324,34 268,94 92,94" fill="#e3f4f1" stroke="#0b7285" stroke-width="2"/>
  <text x="180" y="58" text-anchor="middle" fill="#0b7285" font-size="11.5" font-weight="800">1. TARAMA TESTİ (Yüksek Duyarlılık / SnNout)</text>
  <text x="180" y="76" text-anchor="middle" fill="#10221e" font-size="10.2">Negatifse tanıyı dışlamaya yardım eder, az provoke eder</text>
  <polygon points="96,104 264,104 226,164 134,164" fill="#f3eeff" stroke="#5a35b0" stroke-width="2"/>
  <text x="180" y="128" text-anchor="middle" fill="#5a35b0" font-size="11.5" font-weight="800">2. DOĞRULAMA &amp; KÜME (Özgüllük / SpPin)</text>
  <text x="180" y="146" text-anchor="middle" fill="#10221e" font-size="10.2">Pozitif küme (≥3 test) olasılığı karara taşır</text>
  <text x="180" y="192" text-anchor="middle" fill="#b3164f" font-size="10.5" font-weight="800">Her testte sor: “Bu sizin günlük tanıdık ağrınız mı?”</text>
 </svg>`
};

function algGorselSekmeler(M,bolge,d){
 const l=[];
 if(d.tur==='kayit'&&M.not?.metin){
  l.push({
   etiket:'Örnek Muayene Notu',
   html:`<div class="algp-not-kap">
    <p class="mm-kagit algp-kagit">${zenginMetin(M.not.metin,{bolge,mindmap:true})}</p>
    <p class="algp-not-dip">⚠ ${esc(M.not.dip)}</p>
    <button type="button" class="cip" data-algp-kopya="${esc(M.not.metin)}">📋 Örnek muayene notunu kopyala</button>
   </div>`
  });
 }
 if(d.nokta?.length){
  const yerAd=d.nokta.map(n=>yerBul(n)?.[2]).filter(Boolean);
  l.push({
   etiket:'Landmark & Ağrı Haritası',
   html:`<figure class="algp-fig">
    <div class="algp-harita-ic">${bedenYakin(d.nokta,{sinif:'algp-harita'})}</div>
    <figcaption>${yerAd.map((a,i)=>`<span><b>${i+1}</b> ${esc(a)}</span>`).join(' ')}</figcaption>
   </figure>`
  });
 }
 for(const tid of (d.testler||[]).filter(x=>T[x]).slice(0,3)){
  const t=T[tid],son=t.adim.length-1;
  l.push({
   etiket:`Test: ${t.ad}`,
   html:`<figure class="algp-fig">
    <div class="algp-kare-ic">${kare(tid,son)}</div>
    <figcaption>
     <b>${esc(t.ad)} (${son+1}. ${esc(t.adim[son][0])}):</b> ${esc(t.adim[son][1])}
     <div class="algp-vid-satir"><button type="button" class="dg algp-vid-ac" data-mm-test="${esc(tid)}">▶ Gerçek video &amp; test kartını aç</button></div>
    </figcaption>
   </figure>`
  });
 }
 const sema=ALG_SVG[d.tur];
 if(sema){
  l.push({
   etiket:'Klinik Karar Şeması',
   html:`<figure class="algp-fig"><div class="algp-svg-ic">${sema}</div><figcaption>${esc((ALG_TUR[d.tur]||ALG_TUR.test).ad)} — sistematik muayene ilkesi</figcaption></figure>`
  });
 }
 return l;
}

export function algoritmaPopupHtml(M,bolge,adimIdx=0,sekIdx=0,tamamSet=new Set()){
 const al=M?.algoritma,detaylar=ALGORITMA_DETAY[bolge]||[];
 if(!al||!al.adim[adimIdx])return'';
 const top=al.adim.length,i=Math.max(0,Math.min(top-1,adimIdx));
 const baslik=al.adim[i],d=detaylar[i]||{tur:'test',amac:'',nasil:[],yorum:[],dikkat:''};
 const turBil=ALG_TUR[d.tur]||ALG_TUR.test;
 const yildiz=al.yildiz.includes(i+1),uyari=al.uyari.includes(i+1),tamam=tamamSet.has(i);
 const rozet=uyari?['⚑ Güvenlik & Ayırıcı Tarama','#ff5d7a']:yildiz?['★ Kilit Ayırt Edici Adım','#f2c94c']:[turBil.ad,turBil.renk];
 const zm=s=>zenginMetin(s,{bolge,mindmap:true});
 const gorseller=algGorselSekmeler(M,bolge,d),aktifSek=Math.max(0,Math.min(gorseller.length-1,sekIdx));

 const testCipler=(d.testler||[]).filter(x=>T[x]).map(x=>`<button type="button" class="cip algp-test-cip" data-mm-test="${esc(x)}">▶ ${esc(T[x].ad)} ⌕</button>`).join('');
 const kavramCipler=(d.kavramlar||[]).filter(x=>KAVRAM[x]).map(x=>`<button type="button" class="cip algp-kv-cip" data-kavram="${esc(x)}">${esc(KAVRAM[x].ad)} ◧</button>`).join('');
 const yapiCipler=(d.yapilar||[]).filter(x=>YAPI[x]).map(x=>`<button type="button" class="cip algp-yp-cip" data-yapi="${esc(x)}">${esc(YAPI[x].ad)} ◧</button>`).join('');

 return`<div class="algp-ic" data-algp-adim="${i}" style="--alg-r:${rozet[1]}">
  <header class="algp-bas">
   <div class="algp-bas-sol">
    <p class="algp-ust">
     <span class="algp-rozet">${esc(rozet[0])}</span>
     <span>${esc(BOLGEAD[bolge]||bolge)} · ${esc(al.ad)} · Adım ${i+1}/${top}</span>
    </p>
    <h3><span class="algp-no">${i+1}</span>${esc(baslik)}</h3>
   </div>
   <button type="button" class="kapat mmp-kapat" data-algp-kapat aria-label="Kapat">×</button>
  </header>

  <nav class="algp-serit" aria-label="Algoritma adımları arasında geçiş">
   ${al.adim.map((a,idx)=>`<button type="button" class="algp-adim-b ${al.yildiz.includes(idx+1)?'yildiz':''} ${al.uyari.includes(idx+1)?'uyari':''} ${tamamSet.has(idx)?'tamam':''}" data-algp-git="${idx}" aria-current="${idx===i?'step':'false'}" title="${idx+1}. ${esc(a)}"><b>${idx+1}</b><span>${esc(a)}</span></button>`).join('')}
  </nav>

  <div class="algp-govde">
   <div class="algp-sol">
    ${gorseller.length>1?`<div class="kvp-sekmeler" role="tablist">${gorseller.map((g,gi)=>`<button type="button" role="tab" class="kvp-sek" data-algp-sek="${gi}" aria-selected="${gi===aktifSek}">${gi+1}. ${esc(g.etiket)}</button>`).join('')}</div>`:''}
    ${gorseller[aktifSek]?.html||''}
    ${d.cetvel?.length?`<div class="algp-cetvel"><h4>📏 Referans değerler &amp; klinik eşikler</h4><dl>${d.cetvel.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>`:''}
   </div>

   <div class="algp-sag">
    <p class="algp-amac"><b>🎯 Neden bu sırada?</b> ${zm(d.amac)}</p>

    <div class="algp-blok">
     <h4>👐 Nasıl uygulanır? / Neye bakılır?</h4>
     <ul class="algp-liste">${(d.nasil||[]).map(x=>`<li>${zm(x)}</li>`).join('')}</ul>
    </div>

    ${d.yorum?.length?`<div class="algp-blok">
     <h4>🔍 Bulgu → Klinik yorum</h4>
     <ul class="algp-yorum">${d.yorum.map(x=>`<li>${zm(x)}</li>`).join('')}</ul>
    </div>`:''}

    ${d.dikkat?`<div class="algp-tuzak"><b>⚠ Klinik tuzak &amp; dikkat:</b> ${zm(d.dikkat)}</div>`:''}

    ${testCipler?`<div class="kvp-bag"><span>İlgili testler (videolu):</span>${testCipler}</div>`:''}
    ${kavramCipler||yapiCipler?`<div class="kvp-bag"><span>Yapı &amp; patoloji kartları:</span>${kavramCipler}${yapiCipler}</div>`:''}
   </div>
  </div>

  <footer class="mmp-alt algp-alt">
   <button type="button" class="dg ikincil" data-algp-git="${i-1}" ${i<=0?'disabled':''}>← Önceki adım</button>
   <button type="button" class="cip algp-tamam-b" data-algp-tamam="${i}" aria-pressed="${tamam}">${tamam?'✓ Tamamlandı işaretlendi':'○ Bu adımı tamamlandı işaretle'}</button>
   ${i<top-1?`<button type="button" class="dg" data-algp-git="${i+1}">Sonraki adım (${i+2}/${top}) →</button>`:`<button type="button" class="dg" data-algp-kapat>✓ Algoritmayı bitir</button>`}
  </footer>
 </div>`;
}

export function etkilesimKur(k,tahta,{M,bolge,hatAc,ciz}){
 const is=k.closest('#is')||document.scrollingElement;
 const merkez=$('.mm-merkez',tahta),hud=$('[data-mm-hud]',k),menu=$('[data-mm-menu]',k),menuBtn=$('[data-mm-menu-ac]',k);
 const sira=['merkez',...M.dallar.map((_,i)=>String(i)),'alg','not','tek'];
 const dallar=new Map();
 $$('.mm-dal[data-dal]',tahta).forEach(d=>dallar.set(d.dataset.dal,d));

 $$('[data-tw]',tahta).forEach(el=>el.classList.add('tw-acik'));
 tahta.setAttribute('aria-busy','false');

 dallar.forEach(dal=>{
  const bas=$('.mm-dal-bas',dal);
  if(bas&&!$('.mm-tamam',bas))bas.insertAdjacentHTML('beforeend','<button type="button" class="mm-tamam" data-mm-tamam aria-pressed="false" title="Bu dalı öğrendim olarak işaretle">✓</button>');
 });

 // Küme / eşik simülatörü
 $$('.mm-dal',tahta).forEach(dal=>{
  const sayac=$('.mm-sayac',dal),liste=$('.mm-sayac-l',dal);
  if(!sayac||!liste)return;
  const noktalar=$$('i',sayac),esik=$$('i.esik',sayac).length,toplam=noktalar.length,etiket=$('b',sayac);
  sayac.insertAdjacentHTML('beforeend',`<small class="mm-sayac-ip">+ ile pozitif bulgu seç (eşik ≥${esik}/${toplam})</small>`);
  $$('li',liste).forEach((li,idx)=>li.insertAdjacentHTML('afterbegin',`<button type="button" class="mm-arti" data-mm-sayac-tik="${idx}" aria-pressed="false" title="Pozitif bulgu simüle et">+</button>`));
  dal._sayacGuncelle=()=>{
   const secili=$$('[data-mm-sayac-tik][aria-pressed="true"]',liste).length;
   noktalar.forEach((n,idx)=>{n.classList.toggle('yan',idx<secili);n.classList.toggle('esik',idx<secili&&secili>=esik)});
   etiket.textContent=secili?`${secili}/${toplam} pozitif ${secili>=esik?'✓ küme pozitif':'(eşik '+esik+')'}`:`Eşik: ≥${esik}/${toplam}`;
   dal.classList.toggle('kume-pozitif',secili>=esik);
  };
  dal._sayacGuncelle();
 });

 // Harita pini ↔ satır etkileşimi
 $$('.mm-dal',tahta).forEach(dal=>{
  const harita=$('.mm-harita',dal);if(!harita)return;
  const satirlar=$$('.mm-satir.mm-h',dal),pinler=$$('.mm-nokta',harita);
  pinler.forEach(p=>p.style.cursor='pointer');
  satirlar.forEach((sat,idx)=>{sat.dataset.pinIdx=String(idx);sat.tabIndex=0});
  if(pinler[0])pinler[0].classList.add('yan');
 });

 $$('.mm-alg li',tahta).forEach(li=>{li.title='Bu muayene adımının detaylı klinik bilgi kartını aç'});

 // Test hızlı önizleme popup'ı
 const tPop=testPopupKur(k),{pop,popKap}=tPop,popAc=tPop.ac,popKapat=tPop.kapat;

 // Algoritma adım bilgi popup'ı
 const algKap=document.createElement('div');
 algKap.className='algp-ortu';
 algKap.hidden=true;
 algKap.innerHTML='<div class="algp" role="dialog" aria-modal="true" aria-label="Muayene algoritması adım rehberi"></div>';
 k.append(algKap);
 const algEl=$('.algp',algKap);
 const algTamam=new Set();
 let algAdim=0,algSek=0,algSonTetik=null;

 function algCiz(){
  algEl.innerHTML=algoritmaPopupHtml(M,bolge,algAdim,algSek,algTamam);
 }
 function algAc(adimNo,tetik){
  algAdim=Math.max(0,Math.min((M.algoritma?.adim?.length||1)-1,adimNo));
  algSek=0;
  algSonTetik=tetik||document.activeElement;
  algCiz();
  algKap.hidden=false;
  $('[data-algp-kapat]',algEl)?.focus({preventScroll:true});
 }
 function algKapat(){
  if(algKap.hidden)return;
  algEl.innerHTML='';
  algKap.hidden=true;
  algSonTetik?.focus?.({preventScroll:true});
 }

 function menuKapat(){if(menu&&!menu.hidden){menu.hidden=true;menuBtn?.setAttribute('aria-expanded','false')}}

 // Başlangıçta doğrudan 1. dal odakta başlasın: kullanıcı açar açmaz ilk konuya net odaklanır!
 let idx=1; // sira[1] = '0' (1. dal)
 let kip='odak';
 let zoom=1;
 let sina=false;
 let hudKucuk=false;
 let otoTimer=0;
 const acilan=new Set(['merkez','0']);

 const konumEl=$('[data-mm-konum]',k),renkEl=$('[data-mm-renk]',k),ilerleEl=$('.mm-ilerle',k),zoomKap=$('[data-mm-zoom-kap]',k),zoomOut=$('[data-mm-zoom-y]',k);

 function konumBilgi(anahtar){
  if(anahtar==='merkez')return{ad:`Merkez · ${M.baslik}`,renk:'#3fd0c9',dalAd:M.baslik,ipucu:M.motto,testler:[]};
  if(anahtar==='alg')return{ad:`Algoritma · ${M.algoritma.ad}`,renk:'#9fe3b8',dalAd:M.algoritma.ad,ipucu:'Adımlara tıklayarak muayene sırasını çeklist gibi işaretleyebilirsin.',testler:[]};
  if(anahtar==='not')return{ad:`Kayıt · ${M.not.ad}`,renk:'#e7ece6',dalAd:M.not.ad,ipucu:M.not.dip,testler:[]};
  if(anahtar==='tek')return{ad:`Kartlar · ${M.tekrar.ad}`,renk:'#f2c94c',dalAd:M.tekrar.ad,ipucu:'Soru kartlarına tıklayarak arka yüzdeki cevabı çevir.',testler:[]};
  const n=+anahtar,d=M.dallar[n];
  return{ad:`${n+1}/${M.dallar.length} · ${d?.ad||''}`,renk:d?.renk||'#3fd0c9',dalAd:`${n+1}. ${d?.ad||''}`,ipucu:(d?.tipp||[])[0]||d?.motto||d?.ust||'',testler:dalTestListesi(d)};
 }

 function hatVurgula(aktif){
  $$('.mm-hat g',tahta).forEach(g=>{
   const bagli=g.dataset.dal;
   g.classList.toggle('odak-hat',aktif==='merkez'||bagli===aktif);
   g.classList.toggle('soluk-hat',kip==='odak'&&aktif!=='merkez'&&bagli!==aktif);
  });
 }

 function odakKaydir(el){
  if(!el)return;
  const r=el.getBoundingClientRect(),vr=is===document.scrollingElement?{top:0,bottom:innerHeight}:is.getBoundingClientRect();
  const ustPay=(hud?.offsetHeight||48)+16,altPay=54;
  if(r.top<vr.top+ustPay||r.bottom>vr.bottom-altPay){
   el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  }
 }

 function zenAyarla(ac){
  const yeni=ac??!document.body.classList.contains('mm-zen');
  document.body.classList.toggle('mm-zen',yeni);
  const zb=$('[data-mm-zen]',k);
  if(zb){zb.setAttribute('aria-pressed',String(yeni));zb.textContent=yeni?'✕ Odaktan çık':'⛶ Tam odak'}
  requestAnimationFrame(()=>ciz());
 }

 function guncelle({kaydir=true}={}){
  const aktif=sira[idx],bil=konumBilgi(aktif);
  acilan.add(aktif);

  tahta.dataset.kip=kip;
  tahta.style.setProperty('--mm-zoom',kip==='harita'?String(zoom):'1');
  zoomKap.hidden=kip!=='harita';
  if(zoomOut)zoomOut.textContent=Math.round(zoom*100)+'%';

  merkez.classList.toggle('odak',aktif==='merkez');
  dallar.forEach((dal,anahtar)=>{
   const acik=kip==='harita'||acilan.has(anahtar);
   const yeniAcildi=acik&&!dal.classList.contains('acik');
   dal.classList.toggle('acik',acik);
   dal.classList.toggle('odak',anahtar===aktif);
   if(acik)hatAc(dal,!yeniAcildi,1.25).then(()=>hatVurgula(aktif));
  });
  $('.mm-son',tahta)?.classList.toggle('tw-acik',acilan.size>=sira.length-1||kip==='harita');

  konumEl.textContent=bil.ad;
  renkEl?.style.setProperty('--r',bil.renk);
  $$('[data-mm-git="onceki"]',k).forEach(b=>b.disabled=idx<=0);
  $$('[data-mm-git="sonraki"]',k).forEach(b=>b.disabled=idx>=sira.length-1);
  $$('[data-mm-durak]',k).forEach(b=>{
   const d=b.dataset.mmDurak;
   b.classList.toggle('acildi',acilan.has(d)||kip==='harita');
   if(d===aktif)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
  });
  $$('[data-mm-kip]',k).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mmKip===kip)));
  ilerleEl?.style.setProperty('--p',kip==='harita'?1:(idx+1)/sira.length);

  // Sağ Eğitmen çekmecesini aktif dala göre canlı güncelle
  dispatchEvent(new CustomEvent('mm-odak',{detail:{bolge,...bil}}));

  requestAnimationFrame(()=>{
   ciz();
   hatVurgula(aktif);
   if(kaydir)odakKaydir(aktif==='merkez'?merkez:dallar.get(aktif));
  });
 }

 function git(yeniIdx,sec={}){
  menuKapat();
  idx=Math.max(0,Math.min(sira.length-1,yeniIdx));
  guncelle(sec);
 }

 function otoDurdur(){
  if(otoTimer){clearInterval(otoTimer);otoTimer=0}
  const b=$('[data-mm-oto]',k);if(b){b.setAttribute('aria-pressed','false');b.textContent='▶ Gez'}
 }
 function otoDegistir(){
  if(otoTimer){otoDurdur();return}
  if(kip==='harita')kip='odak';
  if(idx>=sira.length-1)idx=1;
  const b=$('[data-mm-oto]',k);if(b){b.setAttribute('aria-pressed','true');b.textContent='⏸ Dur'}
  guncelle();
  otoTimer=setInterval(()=>{if(idx<sira.length-1)git(idx+1);else otoDurdur()},4200);
 }
 function sinaDegistir(durum){
  sina=durum??!sina;
  tahta.classList.toggle('mm-sina',sina);
  $$('.mm-ifsa',tahta).forEach(x=>x.classList.remove('mm-ifsa'));
  const b=$('[data-mm-sina]',k);if(b){b.setAttribute('aria-pressed',String(sina));b.textContent=sina?'👁 Göster':'🧠 Sına'}
 }

 const tik=e=>{
  const q=s=>e.target.closest(s);
  let b;
  if(!q('.mm-secici-kap'))menuKapat();
  if(tPop.tikIsle(e))return;

  if(q('[data-algp-kapat]')||e.target===algKap){algKapat();return}
  if(b=q('[data-algp-git]')){
   const y=+b.dataset.algpGit;
   if(y>=0&&y<(M.algoritma?.adim?.length||0)){algAdim=y;algSek=0;algCiz()}
   return;
  }
  if(b=q('[data-algp-sek]')){algSek=+b.dataset.algpSek;algCiz();return}
  if(b=q('[data-algp-tamam]')){
   const aNo=+b.dataset.algpTamam;
   if(algTamam.has(aNo))algTamam.delete(aNo);else algTamam.add(aNo);
   tahta.querySelector(`.mm-alg li[data-alg-adim="${aNo}"]`)?.classList.toggle('tamam-adim',algTamam.has(aNo));
   algCiz();
   return;
  }
  if(b=q('[data-algp-kopya]')){
   navigator.clipboard?.writeText(b.dataset.algpKopya||'').then(()=>bildir('Örnek muayene notu kopyalandı.')).catch(()=>bildir('Kopyalama desteklenmiyor.'));
   return;
  }

  if(sina&&(b=q('.mm-tani,.mm-sonuc,.mm-tipp,.mm-kagit'))){
   if(!b.classList.contains('mm-ifsa')){e.preventDefault();e.stopPropagation();b.classList.add('mm-ifsa');return}
  }
  if(b=q('[data-mm-test]')){
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.button===1)return;
   e.preventDefault();e.stopPropagation();
   if(sina&&!pop.contains(b)&&!b.classList.contains('mm-ifsa')){b.classList.add('mm-ifsa');return}
   otoDurdur();popAc(b.dataset.mmTest,b);return;
  }
  // Kavram veya yapı vurgusu tıklandığında kart çevirmeyi ya da dal değiştirmeyi tetikleme; global popup açıcı çalışsın
  if(q('[data-kavram],[data-yapi]'))return;

  if(q('[data-mm-menu-ac]')){const ac=menu.hidden;menu.hidden=!ac;menuBtn.setAttribute('aria-expanded',String(ac));return}
  if(b=q('[data-mm-kucult]')){hudKucuk=!hudKucuk;hud.classList.toggle('kucuk',hudKucuk);b.setAttribute('aria-expanded',String(!hudKucuk));b.textContent=hudKucuk?'▾':'▴';return}
  if(q('[data-mm-zen]')){zenAyarla();return}
  if(b=q('[data-mm-git]')){otoDurdur();git(idx+(b.dataset.mmGit==='sonraki'?1:-1));return}
  if(b=q('[data-mm-durak]')){otoDurdur();const i=sira.indexOf(b.dataset.mmDurak);if(i>=0){if(kip==='harita')kip='odak';git(i)}return}
  if(b=q('[data-mm-kip]')){otoDurdur();kip=b.dataset.mmKip;if(kip==='harita')sira.forEach(a=>acilan.add(a));guncelle({kaydir:kip!=='harita'});return}
  if(b=q('[data-mm-zoom]')){zoom=Math.round(Math.max(.75,Math.min(1.35,zoom+(+b.dataset.mmZoom)*.15))*100)/100;guncelle({kaydir:false});return}
  if(q('[data-mm-sina]')){sinaDegistir();return}
  if(q('[data-mm-oto]')){otoDegistir();return}
  if(q('[data-mm-ifsa]')){otoDurdur();sira.forEach(a=>acilan.add(a));kip='harita';guncelle({kaydir:false});return}

  if(b=q('[data-mm-tamam]')){
   e.stopPropagation();
   const yeni=b.getAttribute('aria-pressed')!=='true';
   b.setAttribute('aria-pressed',String(yeni));
   const dal=b.closest('.mm-dal');dal?.classList.toggle('ogrenildi',yeni);
   if(dal)$$(`[data-mm-durak="${dal.dataset.dal}"]`,k).forEach(x=>x.classList.toggle('ogrenildi',yeni));
   return;
  }
  if(b=q('[data-mm-sayac-tik]')){
   e.stopPropagation();
   const yeni=b.getAttribute('aria-pressed')!=='true';
   b.setAttribute('aria-pressed',String(yeni));b.textContent=yeni?'✓':'+';
   b.closest('.mm-dal')?._sayacGuncelle?.();
   return;
  }
  if(b=q('.mm-nokta[data-n]')){
   const dal=b.closest('.mm-dal'),n=b.dataset.n;if(!dal)return;
   $$('.mm-nokta',dal).forEach(p=>p.classList.toggle('yan',p.dataset.n===n));
   $$('.mm-satir.mm-h',dal).forEach(s=>s.classList.toggle('secili-satir',s.dataset.pinIdx===n));
   return;
  }
  if(b=q('.mm-satir.mm-h')){
   const dal=b.closest('.mm-dal'),n=b.dataset.pinIdx;
   if(dal&&n!=null){
    $$('.mm-nokta',dal).forEach(p=>p.classList.toggle('yan',p.dataset.n===n));
    $$('.mm-satir.mm-h',dal).forEach(s=>s.classList.toggle('secili-satir',s===b));
   }
  }
  if(b=q('.mm-alg li[data-alg-adim]')){
   otoDurdur();
   algAc(+b.dataset.algAdim,b);
   return;
  }
  if(b=q('.mm-kart')){b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));return}

  if(b=q('.mm-dal[data-dal]')){
   const hedefIdx=sira.indexOf(b.dataset.dal);
   if(hedefIdx>=0&&hedefIdx!==idx){otoDurdur();git(hedefIdx,{kaydir:true})}
   return;
  }
  if(q('.mm-merkez')&&idx!==0){otoDurdur();git(0,{kaydir:true})}
 };

 const tus=e=>{
  if(e.target.closest('input,textarea,select,[contenteditable]'))return;
  if(kavramAcikMi())return;
  if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('.mm-kart,.kv-hucre,.mm-alg li[data-alg-adim]')){e.preventDefault();e.target.click();return}
  if(e.key==='Escape'){
   if(!popKap.hidden){e.preventDefault();e.stopPropagation();popKapat();return}
   if(!algKap.hidden){e.preventDefault();e.stopPropagation();algKapat();return}
   if(menu&&!menu.hidden){e.preventDefault();menuKapat();return}
   if(document.body.classList.contains('mm-zen')){e.preventDefault();zenAyarla(false);return}
   return;
  }
  if(!popKap.hidden)return;
  if(!algKap.hidden){
   const top=M.algoritma?.adim?.length||0;
   if(e.key==='ArrowRight'&&algAdim<top-1){e.preventDefault();algAdim++;algSek=0;algCiz()}
   else if(e.key==='ArrowLeft'&&algAdim>0){e.preventDefault();algAdim--;algSek=0;algCiz()}
   return;
  }
  if(e.key==='ArrowRight'){e.preventDefault();otoDurdur();git(idx+1)}
  else if(e.key==='ArrowLeft'){e.preventDefault();otoDurdur();git(idx-1)}
  else if(e.key==='z'||e.key==='Z'){e.preventDefault();zenAyarla()}
  else if(e.key==='s'||e.key==='S'){e.preventDefault();sinaDegistir()}
  else if(e.key==='1'){kip='odak';guncelle()}
  else if(e.key==='2'){kip='yakin';guncelle()}
  else if(e.key==='3'){sira.forEach(a=>acilan.add(a));kip='harita';guncelle({kaydir:false})}
 };

 k.addEventListener('click',tik);
 document.addEventListener('keydown',tus);
 guncelle({kaydir:false});

 return()=>{
  otoDurdur();
  document.body.classList.remove('mm-zen');
  tPop.temizle();
  k.removeEventListener('click',tik);
  document.removeEventListener('keydown',tus);
 };
}
