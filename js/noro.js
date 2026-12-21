// FTR STUDIO — İnteraktif Klinik Nöroloji & Lokalizasyon Stüdyosu (#/noro ve #/noro/<kök_veya_istasyon>)
// 6 İstasyon:
// 1) Kök, Dermatom, Miyotom & Tuzak Nöropati Atlası (C4–T1 Üst + L2–S4 Alt Ekstremite interaktif SVG haritası)
// 2) "Lezyon Nerede?" Nöral Yol & Yatak Başı Bulgu Çözümleyici (ÜMN / AMN / Miyelopati / Konus / Kauda / MNH)
// 3) MRC Kas Gücü (0–5) & Yerçekimi-Direnç Biyomekanik Vektör Simülatörü
// 4) Tonus Hız-Direnç Osiloskopu (Tardieu R1/R2) & Modifiye Ashworth (0–4) Eklem Yay Kadranı
// 5) Brunnstrom Motor İyileşme (I–VI), Sinerji Tablosu & Refleks Arkı Laboratuvarı
// 6) Klinik Nöroloji Meydan Okuması (14 Yatak Başı Lokalizasyon Vakası + XP / Rozet entegrasyonu)

import {T} from '../data/testler.js';
import {YAPI} from '../data/yapilar.js';
import {KAVRAM} from '../data/kavramlar.js';
import {NORON,METAFOR} from '../data/klinik.js';
import {KOK_ATLAS,SINIR_TUZAK,NORAL_YOL,SEVIYE_PRESET,MRC_DETAY,TONUS_DETAY,ASHWORTH_DETAY,BRUNNSTROM_DETAY,SINERJI_TABLO,REFLEKS_DETAY,NORO_SORULAR} from '../data/noro-veri.js';
import {$,$$,esc,karis,bildir} from './ortak.js';
import {cssYukle} from './daktilo.js';
import {cevap,odul,kaydet} from './depo.js';

const ISTASYONLAR=[
 ['hepsi','Tümü','6 istasyon'],
 ['kok','Kök & Tuzak Atlası','C4–T1 · L2–S4'],
 ['seviye','Lezyon Nerede?','ÜMN · AMN · Acil'],
 ['guc','MRC & Biyomekanik','0–5 yerçekimi'],
 ['tonus','Tonus & Ashworth','Hız eğrisi · 0–4'],
 ['evre','Brunnstrom & Refleks','Evre I–VI · DTR'],
 ['sina','Meydan Okuma','14 klinik vaka']
];

// ---- Tıklanabilir Üst Ekstremite Dermatom & Tuzak SVG Haritası (C4 – T1) ----
function ustHaritaSvg(aktifId){
 const z=(id,d,lx,ly,etiket)=> {
  const ak=aktifId===id;
  return`<g data-nr-kok="${id}" role="button" tabindex="0" aria-label="${id} dermatomu">
   <path class="nr-zon ${ak?'aktif':''}" d="${d}"/>
   <text class="nr-zon-etiket ${ak?'aktif':''}" x="${lx}" y="${ly}" text-anchor="middle">${etiket||id}</text>
  </g>`;
 };
 return`<svg class="nr-svg" viewBox="0 0 260 360" role="img" aria-label="Üst ekstremite C4-T1 interaktif dermatom haritası">
  <!-- Baş-boyun-gövde silueti referansı -->
  <path d="M40 24 Q64 14 82 28 L88 46" fill="none" stroke="rgba(244,240,230,.28)" stroke-width="1.5"/>
  <path d="M36 92 L34 230" fill="none" stroke="rgba(244,240,230,.22)" stroke-width="1.5" stroke-dasharray="3 3"/>
  <!-- C4: Omuz üstü apolet bölgesi -->
  ${z('C4','M46 46 Q92 36 138 56 Q128 74 96 76 Q64 76 44 66 Z',92,61,'C4 (Apolet)')}
  <!-- C5: Deltoid dış yüzü ve üst kol anterolateral -->
  ${z('C5','M98 76 Q138 60 156 92 L168 158 L132 162 L114 104 Z',140,122,'C5')}
  <!-- T1: Kol alt-iç ve önkol medial şeridi -->
  ${z('T1','M88 106 L113 105 L131 162 L134 244 L106 246 L94 170 Z',114,196,'T1 (İç)')}
  <!-- C6: Önkol dış (radial) kenar + başparmak ve işaret parmağı -->
  ${z('C6','M133 163 L169 159 L186 242 L214 268 Q222 278 210 286 L186 272 L192 326 Q184 334 176 324 L168 252 Z',178,224,'C6')}
  <!-- C7: Önkol orta şerit + orta parmak -->
  ${z('C7','M134 198 L156 196 L168 252 L175 326 L166 344 Q157 348 152 338 L150 256 L135 245 Z',157,294,'C7')}
  <!-- C8: El ulnar kenarı + yüzük ve küçük parmak -->
  ${z('C8','M107 247 L135 245 L150 256 L151 336 Q142 344 135 332 L133 292 L124 326 Q115 330 112 318 L108 272 Z',128,286,'C8')}
  <!-- Klinik tuzak işaretçileri -->
  <circle cx="174" cy="262" r="4" fill="#cdf03a"/><text x="196" y="252" font-size="8.5" fill="#cdf03a" font-weight="700">Tenar deri</text>
  <text x="18" y="352" font-size="8.5" fill="rgba(244,240,230,.68)">Haritada bir dermatoma tıkla → kök ve tuzak ayrımı açılır</text>
 </svg>`;
}

// ---- Tıklanabilir Alt Ekstremite & Eyer Dermatom SVG Haritası (L2 – S4) ----
function altHaritaSvg(aktifId){
 const z=(id,d,lx,ly,etiket,acil=false)=>{
  const ak=aktifId===id;
  return`<g data-nr-kok="${id}" role="button" tabindex="0" aria-label="${etiket||id} dermatomu">
   <path class="nr-zon ${acil?'acil':''} ${ak?'aktif':''}" d="${d}"/>
   <text class="nr-zon-etiket ${ak?'aktif':''}" x="${lx}" y="${ly}" text-anchor="middle">${etiket||id}</text>
  </g>`;
 };
 return`<svg class="nr-svg" viewBox="0 0 270 365" role="img" aria-label="Alt ekstremite L2-S4 interaktif dermatom haritası">
  <!-- Pelvis üst hat -->
  <path d="M36 24 Q96 14 156 26" fill="none" stroke="rgba(244,240,230,.3)" stroke-width="1.5"/>
  <!-- L2: Üst-ön uyluk -->
  ${z('L2','M48 34 L132 38 L126 102 L52 94 Z',90,68,'L2 (Üst uyluk)')}
  <!-- L3: Alt-ön uyluk ve medial diz kondili -->
  ${z('L3','M52 95 L126 103 L122 172 L56 164 Z',89,135,'L3 (Diz ön-iç)')}
  <!-- L4: Bacak medial yüzü ve iç malleol -->
  ${z('L4','M56 165 L92 169 L88 286 L62 304 L52 284 Z',72,235,'L4 (İç)')}
  <!-- L5: Bacak anterolateral + ayak sırtı + 1. web -->
  ${z('L5','M93 169 L124 172 L122 284 L142 324 L92 332 L88 286 Z',110,248,'L5')}
  <!-- S1: Baldır arkası/dış malleol + topuk ve ayak dış kenarı -->
  ${z('S1','M125 173 L146 178 L144 294 L164 330 L143 336 L122 284 Z',141,264,'S1 (Dış)')}
  <!-- Sağ üst köşe: Arka Pelvis & Eyer Bölgesi (S2-S4 Acil Kırmızı Bayrak!) -->
  <rect x="166" y="34" width="94" height="118" rx="10" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.16)"/>
  <text x="213" y="50" text-anchor="middle" font-size="8.5" font-weight="800" fill="rgba(244,240,230,.8)">ARKA · EYER ALANI</text>
  ${z('S2_4','M182 62 Q213 54 244 62 L238 128 Q213 138 188 128 Z',213,97,'S2–S4 ⚑',true)}
  <text x="213" y="144" text-anchor="middle" font-size="7.8" fill="#ff9bb8" font-weight="700">Kauda Ekuina Acili!</text>
  <!-- Fibula başı ve iç malleol işaretleri -->
  <circle cx="125" cy="182" r="3.8" fill="#cdf03a"/><text x="174" y="185" font-size="8.2" fill="#cdf03a" font-weight="700">← Fibula başı</text>
  <text x="16" y="355" font-size="8.5" fill="rgba(244,240,230,.68)">Dermatoma veya S2–S4 eyer alanına tıkla → klinik kart açılır</text>
 </svg>`;
}

function kokDetayHtml(d){
 const testCip=(d.testler||[]).filter(id=>T[id]).map(id=>`<a class="cip" href="#/test/${esc(id)}">▶ ${esc(T[id].ad)}</a>`).join('');
 const kvCip=(d.kavramlar||[]).filter(id=>KAVRAM[id]).map(id=>`<button type="button" class="cip" data-kavram="${esc(id)}">${esc(KAVRAM[id].ad)} ◧</button>`).join('');
 const ypCip=(d.yapilar||[]).filter(id=>YAPI[id]).map(id=>`<button type="button" class="cip" data-yapi="${esc(id)}">${esc(YAPI[id].ad)} ◧</button>`).join('');
 return`<div class="nr-kok-detay">
  <div class="nr-kok-baslik">
   <span class="nr-kok-dev">${esc(d.kod)}</span>
   <div>
    <h3>${esc(d.disk)}</h3>
    <p><b>Omurga–Kök Kuralı:</b> ${esc(d.kural)}</p>
   </div>
  </div>
  <div class="nr-uc-ayak">
   <article class="nr-ayak">
    <span class="nr-ayak-etiket">1. Miyotom (Motor)</span>
    <b>${esc(d.miyotom)}</b>
    <ul>${d.kaslar.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
   </article>
   <article class="nr-ayak duyu">
    <span class="nr-ayak-etiket">2. Dermatom (Duyu)</span>
    <b>${esc(d.dermatom)}</b>
    <p><b>Otonom test noktası:</b> ${esc(d.otonomNokta)}</p>
   </article>
   <article class="nr-ayak ref">
    <span class="nr-ayak-etiket">3. Refleks</span>
    <b>${esc(d.refleks)}</b>
    <p>Her zaman sağlam karşı ekstremite ile simetrik karşılaştır.</p>
   </article>
  </div>
  <div class="nr-tarama-kutu"><b>⚡ 5 Saniyelik Poliklinik Taraması:</b> ${esc(d.tarama)}</div>
  <div class="nr-uyari-kutu"><b>⚑ Klinik Uyarı &amp; Tuzak:</b> ${esc(d.uyari)}</div>
  <div class="nr-ayirici">
   <div class="nr-ayirici-ust">
    <b>🔍 Kök mü, Yoksa Tuzak / Taklit mi? — ${esc(d.kod)} vs ${esc(d.ayirici.taklit)}</b>
    <small>Ortak yakınma: ${esc(d.ayirici.ortak)}</small>
   </div>
   <div class="nr-ayirici-iki">
    <div class="nr-ayirici-kol">
     <h4>${esc(d.kod)} Kök Lezyonu Lehine</h4>
     <ul>${d.ayirici.kokLehine.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
    </div>
    <div class="nr-ayirici-kol tuzak">
     <h4>${esc(d.ayirici.taklit)} Lehine</h4>
     <ul>${d.ayirici.tuzakLehine.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
    </div>
   </div>
   <div class="nr-kilit-bar"><b>🔑 10 Saniyede Ayıran Kilit Muayene:</b> ${esc(d.ayirici.kilit)}</div>
  </div>
  ${(testCip||kvCip||ypCip)?`<div class="nr-bag-satir"><span>Bağlantılı 3B Test &amp; Kartlar:</span>${testCip}${kvCip}${ypCip}</div>`:''}
 </div>`;
}

function sinirKartHtml(s){
 const bag=[
  ...(s.testler||[]).filter(id=>T[id]).slice(0,2).map(id=>`<a class="cip" href="#/test/${esc(id)}">${esc(T[id].ad)}</a>`),
  ...(s.kavramlar||[]).filter(id=>KAVRAM[id]).slice(0,2).map(id=>`<button type="button" class="cip" data-kavram="${esc(id)}">${esc(KAVRAM[id].ad)} ◧</button>`),
  ...(s.yapilar||[]).filter(id=>YAPI[id]).slice(0,1).map(id=>`<button type="button" class="cip" data-yapi="${esc(id)}">${esc(YAPI[id].ad)} ◧</button>`)
 ].join('');
 return`<article class="nr-sinir-kart">
  <header><h4>${esc(s.ad)}</h4><small>${esc(s.kok)}</small></header>
  <p><b>Sıkışma yeri:</b> ${esc(s.tuzak)}</p>
  <p><b>Motor kayıp:</b> ${esc(s.motor)}</p>
  <p class="nr-sinir-korunan"><b>✓ Korunan kilit yapı:</b> ${esc(s.korunan)}</p>
  <p><b>Duyu:</b> ${esc(s.duyu)}</p>
  <p class="kucuk"><b>Kökten ayır:</b> ${esc(s.ayir)}</p>
  ${bag?`<div class="nr-bag-satir">${bag}</div>`:''}
 </article>`;
}

// ---- İstasyon 2: Serbest Bulgu -> Anatomik Seviye Çözümleyici ----
function bulgudanSeviyeCoz(b){
 if(b.duyu==='eyer'&&b.ozel==='sfinkter'){
  if(b.patolojik==='pozitif'||b.dtr==='mikst'||b.tonus==='mikst')return SEVIYE_PRESET.find(x=>x.id==='konus');
  return SEVIYE_PRESET.find(x=>x.id==='kauda');
 }
 if(b.duyu==='normal'&&(b.ozel==='fasikulasyon'||(b.patolojik==='pozitif'&&b.dagilim==='asimetrik_saf'))){
  return SEVIYE_PRESET.find(x=>x.id==='mnh');
 }
 if(b.dagilim==='proksimal'&&b.duyu==='normal'&&b.patolojik==='yok'){
  return SEVIYE_PRESET.find(x=>x.id==='miyopati');
 }
 if(b.tonus==='flask'&&b.dtr==='kayip'&&b.patolojik==='yok'&&(b.duyu==='seviye'||b.dagilim==='seviye'||b.dagilim==='hemi')){
  return SEVIYE_PRESET.find(x=>x.id==='sok');
 }
 if(b.dtr==='mikst'||b.duyu==='eldiven_kord'||b.ozel==='yuruyus'||(b.patolojik==='pozitif'&&b.dagilim==='seviye')){
  return SEVIYE_PRESET.find(x=>x.id==='miyelopati');
 }
 if(b.patolojik==='pozitif'||b.tonus==='spastik'||b.dtr==='hiper'||b.dagilim==='hemi'){
  return SEVIYE_PRESET.find(x=>x.id==='inme');
 }
 if(b.dagilim==='miyotom'||b.duyu==='dermatom'){
  return SEVIYE_PRESET.find(x=>x.id==='radikulopati');
 }
 return{
  id:'ozel_periferik',hedef:'periferik',ad:'Periferik Sinir Tuzaklanması / Polinöropati (AMN)',etiket:'Periferik AMN',
  ozet:'Refleks azalması/kaybı, normal veya düşük tonus, negatif Babinski ve periferik sinir (veya eldiven-çorap) duyu dağılımı alt motor nöronun periferik sinir segmentini işaret eder.',
  neden:'Omurilik dışındaki periferik akson veya miyelin kılıf etkilendiği için kortikospinal ÜMN bulgusu (spastisite, Babinski) asla gelişmez; lezyon tek sinir sınırındaysa tuzak nöropati, distal simetrikse polinöropati düşünülür.',
  tuzak:'Aynı kökten beslenen ama FARKLI periferik sinirlere giden komşu kasları mutlaka test et; onlarda da zayıflık varsa lezyon sinirde değil pleksus veya spinal köktedir!'
 };
}

// ---- İstasyon 3: MRC Biyomekanik Vektör SVG'si ----
function mrcVektorSvg(m){
 const d=+m.derece;
 const aci=d===0?0:d===1?6:d>=2?68:0;
 const yatay=d<=2;
 return`<svg viewBox="0 0 320 200" role="img" aria-label="MRC ${m.derece} biyomekanik vektör şeması">
  <rect width="320" height="200" rx="10" fill="#141817"/>
  <text x="16" y="24" font-size="11" font-weight="800" fill="#cdf03a">MRC ${esc(m.derece)} · ${yatay?'YATAY DÜZLEM (Yerçekimi Elenmiş)':'DİKEY DÜZLEM (Yerçekimine Karşı)'}</text>
  <!-- Eklem pivotu -->
  <circle cx="82" cy="134" r="9" fill="#f4f0e6"/>
  <line x1="28" y1="134" x2="82" y2="134" stroke="#a6a49b" stroke-width="8" stroke-linecap="round"/>
  <!-- Başlangıç referansı -->
  <line x1="82" y1="134" x2="220" y2="134" stroke="rgba(244,240,230,.22)" stroke-width="5" stroke-dasharray="5 4" stroke-linecap="round"/>
  <!-- Hareket eden segment -->
  <g transform="rotate(${-aci} 82 134)">
   <line x1="82" y1="134" x2="222" y2="134" stroke="${d===0?'#656562':d<=2?'#38bdf8':'#cdf03a'}" stroke-width="8" stroke-linecap="round"/>
   <circle cx="222" cy="134" r="6" fill="#fff"/>
  </g>
  ${d===1?'<path d="M116 118 l6 -8 l6 10 l6 -10 l6 8" fill="none" stroke="#ff8a5c" stroke-width="2.5"/><text x="115" y="103" font-size="9.5" fill="#ff8a5c" font-weight="700">Yalnız tendon kıpırtısı</text>':''}
  ${!yatay?'<path d="M170 46 V82 m-6 -7 l6 7 l6 -7" fill="none" stroke="#eec860" stroke-width="2.4"/><text x="182" y="64" font-size="9.5" fill="#eec860" font-weight="700">Yerçekimi (G)</text>':''}
  ${d>=4?`<path d="M214 38 V78 m-7 -8 l7 8 l7 -8" fill="none" stroke="#ff5a1f" stroke-width="${d===5?4.2:2.8}"/><text x="226" y="56" font-size="10" fill="#ff7a4d" font-weight="800">${d===5?'Maks. Hekim Direnci':'Orta Hekim Direnci'}</text>`:''}
  <!-- Güç barı -->
  <rect x="16" y="172" width="288" height="10" rx="5" fill="rgba(255,255,255,.1)"/>
  <rect x="16" y="172" width="${Math.max(8,Math.round(2.88*m.oran))}" height="10" rx="5" fill="${d>=4?'#cdf03a':d===3?'#eec860':d===2?'#38bdf8':'#ff6fa3'}"/>
 </svg>`;
}

// ---- İstasyon 4: Tonus Osiloskopu & Modifiye Ashworth Eklem Yayı SVG'leri ----
function tonusOsiloskopSvg(t,hiz){
 const egri=hiz==='hizli'?t.hizliEgrisi:t.yavasEgrisi;
 return`<svg viewBox="0 0 350 190" role="img" aria-label="${esc(t.ad)} açı direnç eğrisi">
  <rect width="350" height="190" rx="10" fill="#141817"/>
  <line x1="24" y1="22" x2="24" y2="170" stroke="rgba(255,255,255,.25)" stroke-width="1.5"/>
  <line x1="24" y1="170" x2="332" y2="170" stroke="rgba(255,255,255,.25)" stroke-width="1.5"/>
  <text x="30" y="30" font-size="9" fill="#a6a49b" font-weight="700">HİSSEDİLEN DİRENÇ ↑</text>
  <text x="328" y="184" text-anchor="end" font-size="9" fill="#a6a49b" font-weight="700">PASİF EKLEM AÇISI (0° → Tam EHA) →</text>
  <!-- Karşılaştırma için diğer hızın hayalet çizgisi -->
  <path d="${hiz==='hizli'?t.yavasEgrisi:t.hizliEgrisi}" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="2" stroke-dasharray="4 4"/>
  <!-- Aktif eğri -->
  <path d="${egri}" fill="none" stroke="${hiz==='hizli'?'#ff5a1f':'#cdf03a'}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
  ${t.id==='spastisite'&&hiz==='hizli'?'<circle cx="158" cy="42" r="5" fill="#cdf03a"/><text x="166" y="38" font-size="9.5" fill="#cdf03a" font-weight="800">R1 Yakalama (Catch) → Çakı gevşemesi</text>':''}
  ${t.id==='kontraktur'?'<line x1="236" y1="24" x2="236" y2="170" stroke="#ef5fa7" stroke-width="2" stroke-dasharray="3 3"/><text x="242" y="46" font-size="9.5" fill="#ef5fa7" font-weight="800">Sabit mekanik kilit (R1 ≈ R2)</text>':''}
 </svg>`;
}

function ashworthYaySvg(a){
 const r=74,cx=125,cy=136;
 const nokta=derece=>{
  const rad=(180-derece)*Math.PI/180;
  return[cx+r*Math.cos(rad),cy-r*Math.sin(rad)];
 };
 const [xTam,yTam]=nokta(140);
 const [xBas,yBas]=nokta(a.basAci);
 const [xBit,yBit]=nokta(a.bitAci);
 const buyuk=a.bitAci-a.basAci>180?1:0;
 const direncYay=a.kod==='0'?'':`<path d="M${xBas.toFixed(1)} ${yBas.toFixed(1)} A${r} ${r} 0 ${buyuk} 1 ${xBit.toFixed(1)} ${yBit.toFixed(1)}" fill="none" stroke="${a.renk}" stroke-width="13" stroke-linecap="round"/>`;
 return`<svg viewBox="0 0 260 162" role="img" aria-label="Modifiye Ashworth ${a.kod} eklem direnç yayı">
  <rect width="260" height="162" rx="10" fill="#141817"/>
  <!-- Tam pasif ROM izi (0 -> 140 derece) -->
  <path d="M${(cx-r).toFixed(1)} ${cy} A${r} ${r} 0 0 1 ${xTam.toFixed(1)} ${yTam.toFixed(1)}" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="11" stroke-linecap="round"/>
  ${direncYay}
  <line x1="${cx}" y1="${cy}" x2="${cx-r}" y2="${cy}" stroke="#a6a49b" stroke-width="4" stroke-linecap="round"/>
  <line x1="${cx}" y1="${cy}" x2="${xBit.toFixed(1)}" y2="${yBit.toFixed(1)}" stroke="#f4f0e6" stroke-width="4.5" stroke-linecap="round"/>
  <circle cx="${cx}" cy="${cy}" r="6" fill="#cdf03a"/>
  <text x="16" y="24" font-size="11" font-weight="800" fill="#f4f0e6">MAS ${esc(a.kod)} · ${esc(a.ad)}</text>
  <text x="38" y="152" font-size="8.5" fill="#a6a49b">0° Başlangıç</text>
  <text x="206" y="96" font-size="8.5" fill="#cdf03a">${a.kod==='4'?'Kilitli (<20°)':'140° Son EHA'}</text>
 </svg>`;
}

export async function noro(kap,param=''){
 cssYukle('css/noro.css');
 const pNorm=String(param||'').trim();
 const eslesenKok=KOK_ATLAS.find(x=>x.id.toLowerCase()===pNorm.toLowerCase()||x.kod.toLowerCase()===pNorm.toLowerCase());
 const eslesenIst=ISTASYONLAR.find(x=>x[0]===pNorm.toLowerCase());

 const durum={
  istasyon:eslesenIst?eslesenIst[0]:'hepsi',
  ekstremite:eslesenKok?eslesenKok.ekstremite:'ust',
  kokId:eslesenKok?eslesenKok.id:'C7',
  presetId:'miyelopati',
  bulgu:{...SEVIYE_PRESET.find(x=>x.id==='miyelopati').bulgu},
  serbestMod:false,
  mrcIdx:3,
  tonusId:'spastisite',
  germeHizi:'hizli',
  ashIdx:2,
  brunnIdx:3,
  soruKat:'hepsi',
  soruIdx:0,
  cozulen:new Set(),
  seri:0,
  yanit:null
 };

 let aktifHavuz=()=>durum.soruKat==='hepsi'?NORO_SORULAR:NORO_SORULAR.filter(s=>s.kat===durum.soruKat);
 let mevcutSoru=null,sikSirasi=[];
 function soruHazirla(ilerle=false){
  const h=aktifHavuz();
  if(ilerle)durum.soruIdx=(durum.soruIdx+1)%h.length;
  else if(durum.soruIdx>=h.length)durum.soruIdx=0;
  mevcutSoru=h[durum.soruIdx];
  sikSirasi=karis([mevcutSoru.dogru,...mevcutSoru.yanlis]);
  durum.yanit=null;
 }
 soruHazirla(false);

 function ciz(){
  const goster=id=>durum.istasyon==='hepsi'||durum.istasyon===id;
  const kok=KOK_ATLAS.find(x=>x.id===durum.kokId)||KOK_ATLAS[0];
  const eksKokler=KOK_ATLAS.filter(x=>x.ekstremite===durum.ekstremite);
  const eksSinirler=SINIR_TUZAK.filter(x=>x.ekstremite===durum.ekstremite);
  const aktifSeviye=durum.serbestMod?bulgudanSeviyeCoz(durum.bulgu):(SEVIYE_PRESET.find(x=>x.id===durum.presetId)||SEVIYE_PRESET[0]);
  const mrc=MRC_DETAY[durum.mrcIdx];
  const tonus=TONUS_DETAY.find(x=>x.id===durum.tonusId)||TONUS_DETAY[0];
  const ash=ASHWORTH_DETAY[durum.ashIdx];
  const brunn=BRUNNSTROM_DETAY[durum.brunnIdx];
  const havuz=aktifHavuz();

  kap.innerHTML=`<div class="nr">
   <header class="nr-hero">
    <div class="nr-hero-ust">
     <div>
      <span class="nr-etiket">İnteraktif Klinik Nöroloji Stüdyosu</span>
      <h1>Nörolojik Muayene &amp; Lezyon Lokalizasyonu</h1>
      <p>Belirtiden anatomik adrese git: dermatom haritasına dokunarak kök ile periferik tuzak nöropatiyi ayır, yatak başı bulgularıyla nöral yolda lezyon seviyesini bul, hız-direnç eğrisi ve biyomekanik vektörlerle kas gücü, spastisite ve motor iyileşmeyi deneyimle.</p>
     </div>
     <div class="nr-ozet-sayilar">
      <div class="nr-ozet-rozet"><b>12</b><small>Spinal kök (C4–S4)</small></div>
      <div class="nr-ozet-rozet"><b>10</b><small>Periferik tuzak</small></div>
      <div class="nr-ozet-rozet"><b>8</b><small>Nöral yol seviyesi</small></div>
      <div class="nr-ozet-rozet"><b>${durum.cozulen.size}/${NORO_SORULAR.length}</b><small>Vaka çözüldü</small></div>
     </div>
    </div>
   </header>

   <nav class="nr-istasyon-bar" aria-label="Nöroloji istasyonları">
    ${ISTASYONLAR.map(([id,ad],i)=>`<button type="button" class="nr-ist-b" data-nr-ist="${id}" aria-pressed="${durum.istasyon===id}"><i>${i===0?'★':i}</i><span>${esc(ad)}</span></button>`).join('')}
   </nav>

   ${goster('kok')?`<section class="nr-bolum" id="nr-kok">
    <header class="nr-b-bas">
     <div>
      <span class="nr-b-no">İstasyon 1 · Üç Ayak + Tuzak Dedektifi</span>
      <h2>Kök, Dermatom, Miyotom &amp; Periferik Tuzak Nöropati Atlası</h2>
      <p>Üst veya alt ekstremiteyi seç, haritadaki anatomik bölgeye ya da kök düğmesine dokun: miyotom-dermatom-refleks üçlüsü ve en sık karışan tuzak nöropatiden 10 saniyede ayıran kilit kas açılır.</p>
     </div>
     <div class="nr-eks-bar" role="group" aria-label="Ekstremite seçimi">
      <button type="button" class="nr-eks-btn" data-nr-eks="ust" aria-pressed="${durum.ekstremite==='ust'}">Üst Ekstremite (C4 – T1)</button>
      <button type="button" class="nr-eks-btn" data-nr-eks="alt" aria-pressed="${durum.ekstremite==='alt'}">Alt Ekstremite &amp; Kauda (L2 – S4)</button>
     </div>
    </header>

    <div class="nr-kok-serit" role="group" aria-label="Spinal kök düzeyi">
     ${eksKokler.map(x=>`<button type="button" class="nr-kok-hap ${x.id==='S2_4'?'acil':''}" data-nr-kok="${x.id}" aria-pressed="${x.id===kok.id}">${esc(x.kod)}</button>`).join('')}
    </div>

    <div class="nr-atlas-izgara">
     <div class="nr-harita-kutu">
      <div class="nr-harita-ust">
       <b>${durum.ekstremite==='ust'?'Üst Ekstremite Dermatomları':'Alt Ekstremite & Eyer Alanı'}</b>
       <span>Seçili: ${esc(kok.kod)}</span>
      </div>
      ${durum.ekstremite==='ust'?ustHaritaSvg(kok.id):altHaritaSvg(kok.id)}
      <p class="nr-harita-not"><b>Klinik ilke:</b> Dermatom sınırları kişiden kişiye örtüşür; bu yüzden tek başına uyuşma yeterli değildir — mutlaka <b>otonom duyu noktasını</b>, <b>miyotomu</b> ve <b>refleksi</b> birlikte doğrula.</p>
     </div>
     ${kokDetayHtml(kok)}
    </div>

    <div>
     <h3>${durum.ekstremite==='ust'?'Üst Ekstremite Pleksus & Periferik Sinir Tuzakları':'Alt Ekstremite Periferik Sinir Tuzakları'}</h3>
     <div class="nr-sinir-izgara">${eksSinirler.map(sinirKartHtml).join('')}</div>
    </div>
   </section>`:''}

   ${goster('seviye')?`<section class="nr-bolum" id="nr-seviye">
    <header class="nr-b-bas">
     <div>
      <span class="nr-b-no">İstasyon 2 · Korteksten Kas Lifine Klinik Muhakeme</span>
      <h2>“Lezyon Nerede?” İnteraktif Nöro-Anatomik Seviye Simülatörü</h2>
      <p>8 klasik klinik sendromdan birini yükle ya da yatak başı bulgularını kendin değiştir: sol nöral yol şemasında lezyonun anatomik adresi ve neden o bulguyu ürettiği canlı güncellenir.</p>
     </div>
    </header>

    <div class="nr-preset-serit" role="group" aria-label="Hazır klinik sendromlar">
     ${SEVIYE_PRESET.map(p=>`<button type="button" class="nr-preset" data-nr-preset="${p.id}" aria-pressed="${!durum.serbestMod&&durum.presetId===p.id}">${esc(p.ad)}</button>`).join('')}
    </div>

    <div class="nr-seviye-izgara">
     <div class="nr-yolak" aria-label="Nöral yol haritası">
      ${NORAL_YOL.map(d=>`<button type="button" class="nr-yolak-dugum ${aktifSeviye.hedef===d.id?'hedef':''}" data-nr-yolhedef="${d.id}">
       <b>${esc(d.ad)}</b>
       <small>${esc(d.tur)}</small>
      </button>`).join('')}
     </div>

     <div class="nr-bulgu-panel">
      <div class="nr-seciciler">
       <div class="nr-sec-grup"><label for="nr-s-tonus">Kas Tonusu</label>
        <select id="nr-s-tonus" data-nr-bulgu="tonus">
         ${[['spastik','Spastik (hıza bağımlı artış)'],['flask','Hipotonik / Flask (gevşek)'],['mikst','Üstte normal/az, altta spastik (Mikst)'],['normal','Normal fizyolojik tonus']].map(([k,a])=>`<option value="${k}" ${durum.bulgu.tonus===k?'selected':''}>${a}</option>`).join('')}
        </select>
       </div>
       <div class="nr-sec-grup"><label for="nr-s-dtr">Derin Tendon Refleksleri</label>
        <select id="nr-s-dtr" data-nr-bulgu="dtr">
         ${[['hiper','Hiperaktif (3+ / 4+ klonus)'],['kayip','Azalmış veya Kayıp (0 / 1+)'],['mikst','Bası düzeyinde az, altında artmış!'],['normal','Normal (2+ simetrik)']].map(([k,a])=>`<option value="${k}" ${durum.bulgu.dtr===k?'selected':''}>${a}</option>`).join('')}
        </select>
       </div>
       <div class="nr-sec-grup"><label for="nr-s-pato">Babinski / Hoffmann</label>
        <select id="nr-s-pato" data-nr-bulgu="patolojik">
         ${[['pozitif','Pozitif (+ ekstansör / çimdik)'],['yok','Negatif (normal fleksör)']].map(([k,a])=>`<option value="${k}" ${durum.bulgu.patolojik===k?'selected':''}>${a}</option>`).join('')}
        </select>
       </div>
       <div class="nr-sec-grup"><label for="nr-s-dag">Güçsüzlük Dağılımı</label>
        <select id="nr-s-dag" data-nr-bulgu="dagilim">
         ${[['hemi','Hemiparezi (piramidal patern)'],['seviye','Seviye altında bilateral (kord)'],['bilateral_alt','Simetrik alt ekstremite'],['asimetrik_alt','Asimetrik çoklu kök / bacak'],['miyotom','Tek miyotom (kök)'],['asimetrik_saf','Asimetrik atrofik + spastik'],['proksimal','Simetrik omuz & kalça kuşağı (proksimal)'],['sinir','Tek sinir veya eldiven-çorap']].map(([k,a])=>`<option value="${k}" ${durum.bulgu.dagilim===k?'selected':''}>${a}</option>`).join('')}
        </select>
       </div>
       <div class="nr-sec-grup"><label for="nr-s-duyu">Duyu Dağılımı</label>
        <select id="nr-s-duyu" data-nr-bulgu="duyu">
         ${[['hemi','Vücut yarısında hipoestezi'],['seviye','Gövdede yatay duyu seviyesi!'],['eldiven_kord','Ellerde uyuşma + derin duyu/ataxi'],['eyer','EYER (perianal) hipoestezisi!'],['dermatom','Tek dermatom şeridi'],['normal','Duyu %100 NORMAL!'],['periferik','Tek sinir / eldiven-çorap']].map(([k,a])=>`<option value="${k}" ${durum.bulgu.duyu===k?'selected':''}>${a}</option>`).join('')}
        </select>
       </div>
       <div class="nr-sec-grup"><label for="nr-s-ozel">Kritik Eşlikçi Bulgu</label>
        <select id="nr-s-ozel" data-nr-bulgu="ozel">
         ${[['yok','Belirgin ek özel bulgu yok'],['sfinkter','İdrar retansiyonu / sfinkter kusuru!'],['yuruyus','Geniş tabanlı spastik yürüyüş + ters refleks'],['fasikulasyon','Yaygın fasikülasyon + erken atrofi']].map(([k,a])=>`<option value="${k}" ${durum.bulgu.ozel===k?'selected':''}>${a}</option>`).join('')}
        </select>
       </div>
      </div>

      <article class="nr-cozum-kart" role="status">
       <div class="nr-cozum-ust">
        <h3>🎯 ${esc(aktifSeviye.ad)}</h3>
        <span class="nr-cozum-etiket">${esc(aktifSeviye.etiket)}</span>
       </div>
       <p><b>Klinik Tablo:</b> ${esc(aktifSeviye.ozet)}</p>
       <p><b>Nöro-anatomik Mekanizma:</b> ${esc(aktifSeviye.neden)}</p>
       <div class="nr-uyari-kutu"><b>⚠ Yatak Başı İncisi &amp; Tuzak:</b> ${esc(aktifSeviye.tuzak)}</div>
      </article>

      <div class="kaydir">
       <table>
        <thead><tr><th scope="col">Parametre</th><th scope="col">Üst Motor Nöron (ÜMN)</th><th scope="col">Alt Motor Nöron (AMN)</th></tr></thead>
        <tbody>${NORON.map(([a,b,c])=>`<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join('')}</tbody>
       </table>
      </div>
     </div>
    </div>
   </section>`:''}

   ${goster('guc')?`<section class="nr-bolum" id="nr-guc">
    <header class="nr-b-bas">
     <div>
      <span class="nr-b-no">İstasyon 3 · Yerçekimi Eşiği &amp; Manuel Kas Testi</span>
      <h2>MRC Kas Gücü (0 – 5) &amp; Biyomekanik Pozisyonlama Simülatörü</h2>
      <p>Dereceye dokun: hasta pozisyonunun neden yatay (yerçekimi elenmiş) ile dikey (yerçekimine karşı) düzlem arasında değiştiğini ve klinik fonksiyonel karşılığını incele.</p>
     </div>
    </header>

    <div class="nr-mrc-bar" role="group" aria-label="MRC kas gücü derecesi">
     ${MRC_DETAY.map((m,i)=>`<button type="button" class="nr-mrc-btn" data-nr-mrc="${i}" aria-pressed="${durum.mrcIdx===i}"><b>${esc(m.derece)}</b><small>${esc(m.baslik.split('(')[0].trim())}</small></button>`).join('')}
    </div>

    <div class="nr-mrc-sahne">
     <div class="nr-vektor-kutu">${mrcVektorSvg(mrc)}</div>
     <div class="nr-kutu-ic">
      <h3>MRC ${esc(mrc.derece)}/5 — ${esc(mrc.baslik)}</h3>
      <p><b>Tanım:</b> ${esc(mrc.klinik)}</p>
      <p><b>Doğru Muayene Pozisyonu:</b> ${esc(mrc.pozisyon)}</p>
      <p><b>Klinik &amp; Rehabilitasyon Yorumu:</b> ${esc(mrc.fonksiyon)}</p>
      <div class="nr-tarama-kutu"><b>Üç Altın Eşik:</b> <b>0 → 1</b> İlk nöral kıpırtı · <b>2 → 3</b> Yerçekimini yenme (bağımsız hareket eşiği) · <b>3 → 4/5</b> Dış yüke ve hekim direncine karşı koyma.</div>
     </div>
    </div>
   </section>`:''}

   ${goster('tonus')?`<section class="nr-bolum" id="nr-tonus">
    <header class="nr-b-bas">
     <div>
      <span class="nr-b-no">İstasyon 4 · Hız-Direnç Eğrisi &amp; Yakalama Açısı</span>
      <h2>Tonus Bozuklukları &amp; Modifiye Ashworth (0 – 4) Yay Laboratuvarı</h2>
      <p>Solda pasif germe hızını değiştirerek spastisite, rijidite ve sabit kontraktürün nasıl ayrıldığını; sağda ise çok karıştırılan Ashworth <b>1</b>, <b>1+</b> ve <b>2</b> farkını eklem yayında gör.</p>
     </div>
    </header>

    <div class="nr-tonus-iki">
     <div class="nr-kutu-ic">
      <div class="nr-sina-ust">
       <h3>Pasif Germe Osiloskopu (Tardieu İlkesi)</h3>
       <div class="sekme" style="margin:0">
        <button type="button" data-nr-hiz="yavas" aria-pressed="${durum.germeHizi==='yavas'}">🐢 Yavaş (V1 / R2)</button>
        <button type="button" data-nr-hiz="hizli" aria-pressed="${durum.germeHizi==='hizli'}">⚡ Hızlı (V3 / R1)</button>
       </div>
      </div>
      <div class="nr-preset-serit">
       ${TONUS_DETAY.map(t=>`<button type="button" class="nr-preset" data-nr-tonus="${t.id}" aria-pressed="${durum.tonusId===t.id}">${esc(t.ad.split('(')[0].trim())}</button>`).join('')}
      </div>
      <div class="nr-osiloskop">${tonusOsiloskopSvg(tonus,durum.germeHizi)}</div>
      <p><b>${esc(tonus.ad)} (${esc(tonus.yolak)}):</b> ${esc(tonus.mekanizma)}</p>
      <div class="nr-tarama-kutu"><b>💡 Klinik Ayırım:</b> ${esc(tonus.ipucu)}</div>
     </div>

     <div class="nr-kutu-ic">
      <h3>Modifiye Ashworth Ölçeği (0 → 4)</h3>
      <div class="nr-ash-bar" role="group" aria-label="Modifiye Ashworth skoru">
       ${ASHWORTH_DETAY.map((a,i)=>`<button type="button" class="nr-ash-btn" data-nr-ash="${i}" aria-pressed="${durum.ashIdx===i}">${esc(a.kod)}</button>`).join('')}
      </div>
      <div class="nr-osiloskop">${ashworthYaySvg(ash)}</div>
      <p><b>MAS ${esc(ash.kod)} — ${esc(ash.ad)}:</b> ${esc(ash.tanim)}</p>
      <div class="nr-uyari-kutu"><b>🔍 Sınav &amp; Poliklinik Farkı:</b> ${esc(ash.fark)}</div>
     </div>
    </div>
   </section>`:''}

   ${goster('evre')?`<section class="nr-bolum" id="nr-evre">
    <header class="nr-b-bas">
     <div>
      <span class="nr-b-no">İstasyon 5 · İnme Motor İyileşmesi &amp; Refleks Semiyolojisi</span>
      <h2>Brunnstrom Evreleri (I – VI), Sinerji Kalıpları &amp; Patolojik Refleksler</h2>
      <p>Evreye tıkla: spastisitenin Evre III’te zirve yapıp Evre IV–VI’da çözülüşünü, sinerji dışına çıkış testlerini ve patolojik ÜMN reflekslerini incele.</p>
     </div>
    </header>

    <div class="nr-brunn-bar" role="group" aria-label="Brunnstrom evreleri">
     ${BRUNNSTROM_DETAY.map((b,i)=>`<button type="button" class="nr-brunn-btn" data-nr-brunn="${i}" aria-pressed="${durum.brunnIdx===i}">
      <b>Evre ${esc(b.evre)}</b>
      <span>${esc(b.ad.split('·')[0].trim())}</span>
      <span class="nr-brunn-cubuk" title="Spastisite yoğunluğu"><i style="width:${b.spastisite}%"></i></span>
     </button>`).join('')}
    </div>

    <div class="nr-uc-ayak">
     <article class="nr-ayak">
      <span class="nr-ayak-etiket">Evre ${esc(brunn.evre)} · Klinik Tablo</span>
      <b>${esc(brunn.ad)}</b>
      <p>${esc(brunn.klinik)}</p>
     </article>
     <article class="nr-ayak duyu">
      <span class="nr-ayak-etiket">Yatak Başı Üst &amp; Alt Ekstremite Testi</span>
      <p><b>Üst:</b> ${esc(brunn.ustTest)}</p>
      <p><b>Alt:</b> ${esc(brunn.altTest)}</p>
     </article>
     <article class="nr-ayak ref">
      <span class="nr-ayak-etiket">Rehabilitasyon Odağı</span>
      <p>${esc(brunn.rehab)}</p>
     </article>
    </div>

    <details class="vbilgi">
     <summary>Üst ve Alt Ekstremite Fleksör / Ekstansör Sinerji Bileşenleri Tablosu <small>oraklama ve makaslama yürüyüşünün anatomisi</small></summary>
     <dl>${SINERJI_TABLO.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>
    </details>

    <div>
     <h3>Patolojik Refleksler &amp; Derin Tendon Refleksi Kuralları</h3>
     <div class="nr-refleks-izgara">
      ${REFLEKS_DETAY.map(r=>`<article class="nr-refleks-kart">
       <div class="nr-refleks-ust">
        ${METAFOR[r.metafor]?`<div class="metafor">${METAFOR[r.metafor]}</div>`:''}
        <div><h4>${esc(r.ad)}</h4><small>${esc(r.tur)} · ${esc(r.bolge)}</small></div>
       </div>
       <p><b>Nasıl uygulanır:</b> ${esc(r.uygulama)}</p>
       <p><b>Pozitif yanıt:</b> ${esc(r.pozitif)}</p>
       <p class="kucuk"><b>Dikkat / Tuzak:</b> ${esc(r.tuzak)}</p>
       ${r.testId&&T[r.testId]?`<div><a class="cip" href="#/test/${esc(r.testId)}">▶ 3B ${esc(T[r.testId].ad)} dersi</a></div>`:''}
      </article>`).join('')}
     </div>
    </div>
   </section>`:''}

   ${goster('sina')?`<section class="nr-bolum" id="nr-sina">
    <header class="nr-b-bas">
     <div>
      <span class="nr-b-no">İstasyon 6 · Yatak Başı Klinik Muhakeme Antrenörü</span>
      <h2>Klinik Nöroloji Meydan Okuması</h2>
      <p>Ezber değil, gerçek poliklinik/vizit ayrımı: 5 klinik vakayı doğru çözdüğünde <b>Nöro-lokalizatör</b> rozeti açılır.</p>
     </div>
     <div class="nr-skor-hap"><span>Çözülen: <b>${durum.cozulen.size}/${NORO_SORULAR.length}</b></span> · <span>Seri: <b>${durum.seri}</b></span></div>
    </header>

    <div class="nr-sina-ust">
     <div class="nr-preset-serit" role="group" aria-label="Soru kategorisi">
      ${[['hepsi',`Tümü (${NORO_SORULAR.length})`],['kok_tuzak','Kök vs Tuzak Ayrımı'],['seviye_acil','Miyelopati & Aciller'],['olcek_evre','MRC · Ashworth · Brunnstrom']].map(([k,a])=>`<button type="button" class="nr-preset" data-nr-skat="${k}" aria-pressed="${durum.soruKat===k}">${esc(a)}</button>`).join('')}
     </div>
     <button type="button" class="dg ikincil" data-nr-sonraki>Sonraki vaka (${durum.soruIdx+1}/${havuz.length}) →</button>
    </div>

    <article class="nr-vaka-kutu">
     <div class="nr-vaka-meta"><span>Vaka ${durum.soruIdx+1} / ${havuz.length} · ${esc(mevcutSoru.baslik)}</span><span>${durum.cozulen.has(mevcutSoru.id)?'✓ Çözüldü':''}</span></div>
     <p class="nr-vaka-soru">${esc(mevcutSoru.soru)}</p>
     <div class="nr-siklar">
      ${sikSirasi.map(sec=>{
       const bitti=durum.yanit!==null;
       const dogruMu=sec===mevcutSoru.dogru;
       const sinif=bitti?(dogruMu?'sik dogru':sec===durum.yanit?'sik yanlis':'sik'):'sik';
       return`<button type="button" class="${sinif}" data-nr-sec="${esc(sec)}" ${bitti?'disabled':''}>${esc(sec)}</button>`;
      }).join('')}
     </div>
     ${durum.yanit!==null?`<div class="nr-aciklama ${durum.yanit===mevcutSoru.dogru?'':'yanlis'}" role="status">
      <b>${durum.yanit===mevcutSoru.dogru?'✓ Doğru Lokalizasyon!':'✕ Doğru yanıt: '+esc(mevcutSoru.dogru)}</b><br>${esc(mevcutSoru.aciklama)}
     </div>`:''}
    </article>
   </section>`:''}
  </div>`;
 }

 const tik=e=>{
  const q=s=>e.target.closest(s);
  let b;
  if(b=q('[data-nr-ist]')){durum.istasyon=b.dataset.nrIst;ciz();return}
  if(b=q('[data-nr-eks]')){
   durum.ekstremite=b.dataset.nrEks;
   if(!KOK_ATLAS.some(x=>x.ekstremite===durum.ekstremite&&x.id===durum.kokId)){
    durum.kokId=durum.ekstremite==='ust'?'C7':'L5';
   }
   ciz();return;
  }
  if(b=q('[data-nr-kok]')){
   const y=KOK_ATLAS.find(x=>x.id===b.dataset.nrKok);
   if(y){durum.kokId=y.id;durum.ekstremite=y.ekstremite;ciz()}
   return;
  }
  if(b=q('[data-nr-preset]')){
   const p=SEVIYE_PRESET.find(x=>x.id===b.dataset.nrPreset);
   if(p){durum.presetId=p.id;durum.bulgu={...p.bulgu};durum.serbestMod=false;ciz()}
   return;
  }
  if(b=q('[data-nr-yolhedef]')){
   const p=SEVIYE_PRESET.find(x=>x.hedef===b.dataset.nrYolhedef);
   if(p){durum.presetId=p.id;durum.bulgu={...p.bulgu};durum.serbestMod=false;ciz()}
   return;
  }
  if(b=q('[data-nr-mrc]')){durum.mrcIdx=+b.dataset.nrMrc;ciz();return}
  if(b=q('[data-nr-hiz]')){durum.germeHizi=b.dataset.nrHiz;ciz();return}
  if(b=q('[data-nr-tonus]')){durum.tonusId=b.dataset.nrTonus;ciz();return}
  if(b=q('[data-nr-ash]')){durum.ashIdx=+b.dataset.nrAsh;ciz();return}
  if(b=q('[data-nr-brunn]')){durum.brunnIdx=+b.dataset.nrBrunn;ciz();return}
  if(b=q('[data-nr-skat]')){durum.soruKat=b.dataset.nrSkat;durum.soruIdx=0;soruHazirla(false);ciz();return}
  if(q('[data-nr-sonraki]')){soruHazirla(true);ciz();return}
  if(b=q('[data-nr-sec]')){
   if(durum.yanit!==null)return;
   const sec=b.dataset.nrSec,d=sec===mevcutSoru.dogru;
   durum.yanit=sec;
   if(d){
    durum.cozulen.add(mevcutSoru.id);
    durum.seri++;
    if(durum.cozulen.size>=5&&odul('noro',80)){kaydet();bildir('🏆 Rozet açıldı: Nöro-lokalizatör (+80 XP)!')}
   }else{durum.seri=0}
   cevap({tur:'nöro',yet:'muhakeme',dogru:d,soru:mevcutSoru.soru,secilen:sec,dogruCevap:mevcutSoru.dogru,neden:mevcutSoru.aciklama});
   ciz();
  }
 };

 const degis=e=>{
  const s=e.target.closest('[data-nr-bulgu]');
  if(!s)return;
  durum.bulgu[s.dataset.nrBulgu]=s.value;
  durum.serbestMod=true;
  ciz();
 };

 const tus=e=>{
  if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('[data-nr-kok]')){
   e.preventDefault();
   const y=KOK_ATLAS.find(x=>x.id===e.target.dataset.nrKok);
   if(y){durum.kokId=y.id;durum.ekstremite=y.ekstremite;ciz()}
  }
 };

 kap.addEventListener('click',tik);
 kap.addEventListener('change',degis);
 kap.addEventListener('keydown',tus);
 ciz();

 return()=>{
  kap.removeEventListener('click',tik);
  kap.removeEventListener('change',degis);
  kap.removeEventListener('keydown',tus);
 };
}
