// Görselli Klinik Kavram, Patoloji ve Anatomik Yapı Popup Stüdyosu (js/kavram-popup.js)
// - Tüm 11 bölgedeki önemli klinik bilgiler, lezyonlar, sendromlar, tanı kümeleri, kırmızı bayraklar ve anatomik yapılar
//   tıklandığında çoklu görsel sekmeli (Patoloji Şeması + Gerçek Radyoloji/Anatomi + 3B Muayene Karesi) zengin popup açar.
import {KAVRAM,KAVRAM_TUR,KAVRAM_TERIM,kavramBul} from '../data/kavramlar.js';
import {T,TESTLER,BOLGEAD,GRUP} from '../data/testler.js';
import {YAPI,TERIM,KISALTMA} from '../data/yapilar.js';
import {YAPI_GORSEL} from '../data/anatomi-harita.js';
import {ANATOMI_GORSEL} from '../data/anatomi-gorsel.js';
import {GORSEL} from '../data/gorseller.js';
import {RADYO} from '../data/radyoloji.js';
import {DURUM} from '../data/sema-durum.js';
import {SAHNE} from './sema.js';
import {CIZ as LUPA_CIZ,LUPA} from './lupa.js';
import {$,$$,esc,kare,terimli} from './ortak.js';

const C={kemik:'#efe6d2',kemikC:'#8b7d63',tendon:'#d9b65c',tendonC:'#8a6d1f',bursa:'#86c3e0',bursaC:'#2f6f8f',kas:'#c0594f',kasC:'#7a2a24',sinir:'#e3b505',sinirC:'#7a5e00',damar:'#d6334a',pato:'#b3164f',kuvvet:'#c9420b',caba:'#0b7285',iyi:'#1c6b45',ortu:'#0d2b26'};
const et=(x,y,t,bg=C.ortu,a='middle')=>{const w=t.length*6.1+12,x0=a==='middle'?x-w/2:a==='end'?x-w:x;return`<g><rect x="${x0.toFixed(1)}" y="${(y-12).toFixed(1)}" width="${w.toFixed(1)}" height="16.5" rx="4" fill="${bg}" opacity=".93"/><text x="${(x0+6).toFixed(1)}" y="${y.toFixed(1)}" font-size="10.5" font-weight="700" fill="#fff">${esc(t)}</text></g>`};

// ---- Özel tıbbi patoloji ve klinik güvenlik SVG çizimleri (viewBox 0 0 400 260) ----
export const OZEL_SVG={
 // 1. Bankart (saat 3-6 ön-alt labrum kopması) + Hill-Sachs (posterolateral humerus başı çökmesi)
 bankart_hs:`<svg viewBox="0 0 400 260" role="img" aria-label="Bankart ve Hill-Sachs lezyonu şeması">
  <rect width="400" height="260" rx="10" fill="#f2f6f2"/>
  <!-- Sol: Glenoid saat kadranı -->
  <g transform="translate(104 132)">
   <ellipse rx="56" ry="74" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
   <ellipse rx="42" ry="58" fill="#e2d7be" stroke="${C.kemikC}" stroke-width="1.4"/>
   <!-- Sağlam labrum halkası (saat 6 -> 12 -> 3) -->
   <path d="M0 66 A50 66 0 1 1 48 18" fill="none" stroke="#3f8f86" stroke-width="9" stroke-linecap="round"/>
   <!-- Kopuk ön-alt labrum: Bankart (saat 3-6) -->
   <path d="M53 20 Q60 52 14 73" fill="none" stroke="${C.pato}" stroke-width="9" stroke-linecap="round" stroke-dasharray="10 3"/>
   <path d="M44 22 L54 25 M37 46 L48 52 M18 62 L24 72" stroke="${C.pato}" stroke-width="2.4"/>
   <text x="0" y="-81" text-anchor="middle" font-size="10" font-weight="700" fill="#46584f">12 (Üst · Biseps)</text>
   <text x="-66" y="4" text-anchor="end" font-size="9.5" font-weight="650" fill="#46584f">Arka</text>
   <text x="64" y="4" font-size="9.5" font-weight="700" fill="${C.pato}">3 (Ön)</text>
   <text x="0" y="92" text-anchor="middle" font-size="10" font-weight="650" fill="#46584f">6 (Alt)</text>
   <text x="0" y="4" text-anchor="middle" font-size="11" font-weight="700" fill="#5b503c">Glenoid</text>
  </g>
  ${et(104,22,'GLENOİD KADRANI',C.ortu)}
  ${et(132,208,'Bankart (saat 3–6)',C.pato)}
  <!-- Sağ: Üstten aksiyel kesit (çıkık çarpışması) -->
  <g transform="translate(292 136)">
   <path d="M-78-44 L-44-44 Q-26 0 -44 44 L-78 44 Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
   <!-- Kopuk ön labrum parçası -->
   <polygon points="-40,44 -25,58 -36,64" fill="${C.pato}"/>
   <!-- Öne çıkmış humerus başı + arka-dış Hill-Sachs çentiği -->
   <path d="M-26 24 A48 48 0 1 1 -10 -22 L-24 -6 L-34 -14 Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
   <path d="M-10 -22 L-24 -6 L-34 -14" fill="none" stroke="${C.kuvvet}" stroke-width="3.5" stroke-linejoin="round"/>
   <path d="M4 -8 L24 14" stroke="${C.hareket||'#5a35b0'}" stroke-width="3.2" marker-end="url(#kvOk)"/>
  </g>
  <defs><marker id="kvOk" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="#5a35b0"/></marker></defs>
  ${et(292,22,'AKSİYEL ÇIKIK KESİTİ',C.ortu)}
  ${et(285,84,'Hill-Sachs çökmesi',C.kuvvet)}
  ${et(292,222,'Baş öne-alta kayar','#5a35b0')}
 </svg>`,

 // 2. SLAP (saat 10-2 üst labrum + biseps uzun başı ankraj yırtığı)
 slap:`<svg viewBox="0 0 400 260" role="img" aria-label="SLAP üst labrum ve biseps ankraj yırtığı">
  <rect width="400" height="260" rx="10" fill="#f2f6f2"/>
  <g transform="translate(200 148)">
   <ellipse rx="68" ry="82" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
   <ellipse rx="50" ry="64" fill="#e2d7be" stroke="${C.kemikC}" stroke-width="1.4"/>
   <!-- Sağlam alt labrum -->
   <path d="M-54-36 A59 73 0 1 0 54-36" fill="none" stroke="#3f8f86" stroke-width="10" stroke-linecap="round"/>
   <!-- Ayrılmış üst labrum (saat 10-2 SLAP) -->
   <path d="M-52-42 Q0-96 52-42" fill="none" stroke="${C.pato}" stroke-width="10" stroke-linecap="round"/>
   <path d="M-30-62 L-30-73 M0-70 L0-84 M30-62 L30-73" stroke="${C.pato}" stroke-width="2.5"/>
   <!-- Biseps uzun başı tendonu yukarı-dışa çekiyor -->
   <path d="M0-80 C4-112 52-118 96-114" fill="none" stroke="${C.tendon}" stroke-width="11" stroke-linecap="round"/>
   <text x="0" y="8" text-anchor="middle" font-size="12" font-weight="700" fill="#5b503c">Glenoid yuva</text>
   <text x="-78" y="-34" text-anchor="end" font-size="10" font-weight="700" fill="#46584f">Saat 10 (Arka)</text>
   <text x="78" y="-34" font-size="10" font-weight="700" fill="#46584f">Saat 2 (Ön)</text>
  </g>
  ${et(200,22,'SLAP: ÜST LABRUM (SAAT 10–2) + BİSEPS ANKRAJI',C.pato)}
  ${et(316,52,'Biseps uzun başı çeker',C.tendonC)}
 </svg>`,

 // 3. Donuk omuz kapsüler paterni
 kapsuler_patern:`<svg viewBox="0 0 400 260" role="img" aria-label="Donuk omuz kalınlaşmış kapsül ve kapsüler patern">
  <rect width="400" height="260" rx="10" fill="#f2f6f2"/>
  <g transform="translate(105 136)">
   <path d="M-65-55 L-30-45 Q-18 0 -30 45 L-65 55 Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.4"/>
   <circle cx="24" cy="-2" r="40" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.4"/>
   <!-- Kalınlaşmış büzüşmüş alt aksiller kapsül -->
   <path d="M-30-40 Q-2-52 18-40 M-30 42 Q-2 36 22 36" fill="none" stroke="${C.pato}" stroke-width="9" stroke-linecap="round"/>
   <text x="-4" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="${C.pato}">Büzüşmüş aksiller cep</text>
  </g>
  <!-- Sağ: Kapsüler patern bar grafiği -->
  <g transform="translate(212 52)">
   <text x="0" y="0" font-size="11.5" font-weight="800" fill="${C.ortu}">Kapsüler Patern (Aktif = Pasif)</text>
   <text x="0" y="28" font-size="10.5" font-weight="700" fill="${C.pato}">1. Pasif Dış Rotasyon (en çok kayıp)</text>
   <rect x="0" y="34" width="164" height="14" rx="4" fill="#dce4dc"/><rect x="0" y="34" width="144" height="14" rx="4" fill="${C.pato}"/>
   <text x="0" y="72" font-size="10.5" font-weight="700" fill="${C.kuvvet}">2. Pasif Abdüksiyon</text>
   <rect x="0" y="78" width="164" height="14" rx="4" fill="#dce4dc"/><rect x="0" y="78" width="112" height="14" rx="4" fill="${C.kuvvet}"/>
   <text x="0" y="116" font-size="10.5" font-weight="700" fill="${C.caba}">3. Pasif İç Rotasyon</text>
   <rect x="0" y="122" width="164" height="14" rx="4" fill="#dce4dc"/><rect x="0" y="122" width="76" height="14" rx="4" fill="${C.caba}"/>
   <rect x="0" y="154" width="168" height="36" rx="6" fill="#e2f2e9" stroke="${C.iyi}"/>
   <text x="84" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="${C.iyi}">İzometrik kas gücü: NORMAL</text>
   <text x="84" y="184" text-anchor="middle" font-size="10" font-weight="700" fill="${C.iyi}">Ön-arka omuz grafisi: NORMAL</text>
  </g>
 </svg>`,

 // 4. Kardiyak ve visseral yansıyan ağrı
 kardiyak_refere:`<svg viewBox="0 0 400 260" role="img" aria-label="Kardiyak ve visseral yansıyan omuz-sırt ağrısı">
  <rect width="400" height="260" rx="10" fill="#fff5f5"/>
  <!-- Gövde silueti -->
  <g transform="translate(130 32)">
   <circle cx="60" cy="22" r="18" fill="#e9e2d4" stroke="#7c7260" stroke-width="2"/>
   <path d="M22 54 Q60 44 98 54 L118 136 L98 140 L88 86 L88 196 L32 196 L32 86 L12 148 L-6 140 Z" fill="#e9e2d4" stroke="#7c7260" stroke-width="2"/>
   <!-- Sol omuz, iç kol ve çene yansıma alanı (sağ taraf ekran = hastanın solu) -->
   <path d="M74 44 Q102 46 114 96 L118 136 L98 140 L88 90 Q74 88 66 76 Z" fill="${C.pato}" opacity=".36"/>
   <circle cx="68" cy="92" r="16" fill="${C.damar}"/>
   <path d="M58 92 h6 l4-8 l5 16 l4-10 h6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
   <!-- Yansıma okları -->
   <path d="M74 80 Q92 62 98 62 M68 76 Q64 56 64 40" fill="none" stroke="${C.pato}" stroke-width="2.5" stroke-dasharray="4 3"/>
  </g>
  ${et(200,20,'EFORLA GELEN SOL OMUZ / SIRT AĞRISI = VİSSERAL UYARI',C.pato)}
  ${et(88,118,'C3–C5 Diyafram → Omuz tepesi',C.kuvvet)}
  ${et(304,118,'T1–T5 Kalp → Sol omuz & iç kol',C.pato)}
  ${et(200,242,'Omuz EHA ve manşet testleri normal → ACİL KARDİYAK SEVK',C.ortu)}
 </svg>`,

 // 5. Beş eksenli kırmızı bayrak güvenlik kalkanı
 kirmizi_kalkan:`<svg viewBox="0 0 400 260" role="img" aria-label="Kırmızı bayrak 5 eksenli klinik güvenlik taraması">
  <rect width="400" height="260" rx="10" fill="#fdf6f0"/>
  <path d="M200 34 L252 54 V112 C252 152 228 180 200 196 C172 180 148 152 148 112 V54 Z" fill="${C.kuvvet}" opacity=".14" stroke="${C.kuvvet}" stroke-width="3"/>
  <text x="200" y="106" text-anchor="middle" font-size="28" font-weight="800" fill="${C.kuvvet}">!</text>
  <text x="200" y="128" text-anchor="middle" font-size="11" font-weight="800" fill="${C.ortu}">ÖNCE DIŞLA</text>
  ${et(84,48,'1. Travma · Kırık · Deformite',C.kuvvet)}
  ${et(314,48,'2. Ateş · Sıcak şiş eklem (Septik)',C.pato)}
  ${et(84,196,'3. Kanser · Gece ağrısı · Kilo kaybı',C.ortu)}
  ${et(312,196,'4. Kauda · Miyelopati · İlerleyen felç',C.pato)}
  ${et(200,238,'5. Vasküler: Eforla göğüs/omuz · 5D-3N · Tek taraflı şiş baldır (DVT)',C.caba)}
 </svg>`,

 // 6. Servikal vertebral arter & 5D-3N
 vbi_arter:`<svg viewBox="0 0 400 260" role="img" aria-label="Servikal arter diseksiyonu ve 5D-3N uyarı bulguları">
  <rect width="400" height="260" rx="10" fill="#fff5f5"/>
  <g transform="translate(88 34)">
   ${[0,1,2,3,4].map(i=>`<rect x="0" y="${i*36}" width="58" height="24" rx="6" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2"/><text x="29" y="${i*36+16}" text-anchor="middle" font-size="10" font-weight="700" fill="#5b503c">C${i+1}</text>`).join('')}
   <path d="M44 190 V22 Q44 -4 72 -6" fill="none" stroke="${C.damar}" stroke-width="7" stroke-linecap="round"/>
   <circle cx="46" cy="24" r="11" fill="none" stroke="${C.pato}" stroke-width="2.5" stroke-dasharray="3 3"/>
  </g>
  <g transform="translate(185 44)" font-size="11" font-weight="700" fill="${C.ortu}">
   <text x="0" y="0" font-size="12.5" fill="${C.pato}">5D – 3N Beyin Sapı Bulguları:</text>
   <text x="0" y="24">• Baş dönmesi (Dizziness)</text>
   <text x="0" y="44">• Çift görme (Diplopia)</text>
   <text x="0" y="64">• Konuşma bozukluğu (Dysarthria)</text>
   <text x="0" y="84">• Yutma güçlüğü (Dysphagia)</text>
   <text x="0" y="104">• Düşme atağı (Drop attack)</text>
   <text x="0" y="126" fill="${C.kuvvet}">+ Bulantı · Nistagmus · Yüzde uyuşma</text>
  </g>
  ${et(200,236,'MANİPÜLASYON VE ZORLU BOYUN TESTİ YOK → ACİL SEVK',C.pato)}
 </svg>`,

 // 7. Dev hücreli (temporal) arterit
 temporal_arterit:`<svg viewBox="0 0 400 260" role="img" aria-label="Dev hücreli temporal arterit uyarı şeması">
  <rect width="400" height="260" rx="10" fill="#fff5f5"/>
  <g transform="translate(96 132)">
   <path d="M-36 74 Q-56 30 -48 -26 Q-36 -76 16 -78 Q68 -78 76 -22 L84 6 L72 14 L74 44 Q58 68 20 64 Z" fill="#efe6d2" stroke="#8b7d63" stroke-width="2.4"/>
   <circle cx="52" cy="-16" r="9" fill="#fff" stroke="#46584f" stroke-width="2"/>
   <!-- İnflame temporal ve oftalmik arter dalları -->
   <path d="M6 70 L8 10 Q10 -22 36 -38 M10 -6 Q30 -18 46 -18" fill="none" stroke="${C.pato}" stroke-width="5.5" stroke-linecap="round"/>
   <circle cx="24" cy="-28" r="14" fill="${C.pato}" opacity=".22"/>
  </g>
  <g transform="translate(198 56)" font-size="11" font-weight="700" fill="${C.ortu}">
   <text x="0" y="0" font-size="13" fill="${C.pato}">&gt;50 Yaş Vaskülit Acili:</text>
   <text x="0" y="26">1. Yeni şakak / kafa derisi ağrısı</text>
   <text x="0" y="48">2. Çiğnerken çene yorulması</text>
   <text x="0" y="70">3. Geçici görme kaybı / diplopi</text>
   <text x="0" y="92">4. İki omuz-kalça tutukluğu (PMR)</text>
  </g>
  ${et(200,234,'KALICI KÖRLÜK RİSKİ: AYNI GÜN ACİL HEKİM / STEROİD',C.pato)}
 </svg>`,

 // 8. Radyal tünel vs Lateral epikondilit
 radyal_tunel:`<svg viewBox="0 0 400 260" role="img" aria-label="Lateral epikondilit ve radyal tünel ayırıcı lokalizasyonu">
  <rect width="400" height="260" rx="10" fill="#f2f6f2"/>
  <path d="M44 96 H156 Q178 96 184 114 L346 126 L344 166 L166 164 Q142 162 134 142 H44 Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
  <!-- ECRB/Supinator kas gölgesi -->
  <path d="M162 108 Q232 96 298 126 Q234 156 164 144 Z" fill="${C.kas}" opacity=".35" stroke="${C.kasC}" stroke-width="1.6"/>
  <!-- Radial sinir -> PİN -->
  <path d="M70 120 Q156 122 214 130 L336 142" fill="none" stroke="${C.sinir}" stroke-width="5" stroke-linecap="round"/>
  <!-- Nokta 1: Lateral epikondil -->
  <circle cx="162" cy="108" r="10" fill="${C.kuvvet}" stroke="#fff" stroke-width="2"/>
  <!-- Nokta 2: 3-5 cm distal Frohse arkadı -->
  <circle cx="228" cy="131" r="12" fill="${C.pato}" stroke="#fff" stroke-width="2"/>
  <line x1="162" y1="76" x2="228" y2="76" stroke="${C.ortu}" stroke-width="2"/>
  <text x="195" y="69" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.ortu}">3–5 cm distal</text>
  ${et(118,194,'Lateral epikondilit: kemik ucunda',C.kuvvet)}
  ${et(272,224,'Radyal tünel (PİN): Frohse arkadında',C.pato)}
 </svg>`,

 // 9. Olekranon bursiti
 olekranon_bursa:`<svg viewBox="0 0 400 260" role="img" aria-label="Olekranon bursiti ve septik bursit ayrımı">
  <rect width="400" height="260" rx="10" fill="#f2f6f2"/>
  <path d="M130 34 L152 134 Q158 158 184 158 L314 158 L314 186 L160 186 Q126 184 120 148 L98 34 Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
  <!-- Şiş olekranon bursası -->
  <ellipse cx="122" cy="176" rx="28" ry="20" fill="${C.bursa}" stroke="${C.pato}" stroke-width="3"/>
  ${et(124,224,'Yüzeysel olekranon bursası',C.bursaC)}
  ${et(272,78,'Aseptik: EHA genellikle korunan şişlik',C.iyi)}
  ${et(272,112,'Ateş + Kızarıklık + Sıcaklık = SEPTİK ACİL!',C.pato)}
 </svg>`,

 // 10. Pürülan fleksör tenosinovit (Kanavel dörtlüsü)
 kanavel:`<svg viewBox="0 0 400 260" role="img" aria-label="Kanavel dörtlüsü fleksör tenosinovit acili">
  <rect width="400" height="260" rx="10" fill="#fff5f5"/>
  <!-- Yarı bükülü sosis parmak -->
  <path d="M72 190 Q122 152 168 122 Q208 98 246 116 Q266 128 252 148 Q224 140 184 158 Q140 186 96 220 Z" fill="#f4b4be" stroke="${C.pato}" stroke-width="3"/>
  <path d="M92 204 Q146 164 190 138 Q220 124 242 132" fill="none" stroke="${C.tendon}" stroke-width="9" stroke-linecap="round"/>
  <path d="M256 102 Q276 86 280 64" fill="none" stroke="${C.kuvvet}" stroke-width="3.5" marker-end="url(#kvOk2)"/>
  <defs><marker id="kvOk2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="${C.kuvvet}"/></marker></defs>
  ${et(200,22,'KANAVEL DÖRTLÜSÜ — EL CERRAHİSİ ACİLİ',C.pato)}
  ${et(112,74,'1. Simetrik sosis şişlik',C.ortu)}
  ${et(122,102,'2. Yarı-fleksiyon postürü',C.ortu)}
  ${et(292,174,'3. Kılıf boyunca hassasiyet',C.pato)}
  ${et(282,204,'4. Pasif ekstansiyonda şiddetli ağrı',C.kuvvet)}
 </svg>`,

 // 11. Vertebral kompresyon kırığı
 kompresyon_kirigi:`<svg viewBox="0 0 400 260" role="img" aria-label="Osteoporotik vertebra ön kama kompresyon kırığı">
  <rect width="400" height="260" rx="10" fill="#fdf6f0"/>
  <g transform="translate(120 32)">
   <rect x="0" y="0" width="96" height="44" rx="8" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.4"/>
   <rect x="-4" y="48" width="104" height="12" rx="5" fill="#9cc3d5"/>
   <!-- Ön kama çökme kırıklı vertebra -->
   <polygon points="8,78 96,64 96,112 8,104" fill="#f7cfd8" stroke="${C.pato}" stroke-width="3"/>
   <path d="M22 84 L48 92 L36 100 M52 78 L72 94" fill="none" stroke="${C.pato}" stroke-width="2.2"/>
   <rect x="-4" y="116" width="104" height="12" rx="5" fill="#9cc3d5"/>
   <rect x="0" y="132" width="96" height="44" rx="8" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.4"/>
   <text x="-22" y="96" text-anchor="end" font-size="11" font-weight="800" fill="${C.pato}">ÖN ÇÖKME</text>
  </g>
  ${et(200,20,'VERTEBRAL KOMPRESYON KIRIĞI (OSTEOPOROZ / STEROİD)',C.pato)}
  ${et(296,104,'Spinöz perküsyon hassas',C.kuvvet)}
  ${et(200,238,'FLEKSİYON EGZERSİZİ VE PA BASI KONTRENDİKE → GÖRÜNTÜLEME',C.ortu)}
 </svg>`,

 // 12. Kauda ekuina sendromu
 kauda:`<svg viewBox="0 0 400 260" role="img" aria-label="Kauda ekuina sendromu santral disk basısı ve acil bulgular">
  <rect width="400" height="260" rx="10" fill="#fff5f5"/>
  <g transform="translate(86 38)">
   <rect x="0" y="0" width="74" height="46" rx="8" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.4"/><text x="37" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#5b503c">L4</text>
   <rect x="0" y="84" width="74" height="46" rx="8" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.4"/><text x="37" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#5b503c">L5</text>
   <!-- Kauda ekuina kök demeti -->
   <path d="M92 -6 V156 M100 -6 V156 M108 -6 V156" stroke="${C.sinir}" stroke-width="4.5" stroke-linecap="round"/>
   <!-- Masif santral disk hernisi keseyi boğuyor -->
   <rect x="4" y="50" width="70" height="28" rx="6" fill="#9cc3d5"/>
   <ellipse cx="86" cy="64" rx="26" ry="15" fill="${C.pato}"/>
  </g>
  <g transform="translate(208 54)" font-size="11" font-weight="700" fill="${C.ortu}">
   <text x="0" y="0" font-size="13" fill="${C.pato}">ACİL CERRAHİ BULGULARI:</text>
   <text x="0" y="25">• Eyer (perine) anestezisi</text>
   <text x="0" y="47">• İdrar retansiyonu / kaçırma</text>
   <text x="0" y="69">• Fekal inkontinans / tonus kaybı</text>
   <text x="0" y="91">• İki taraflı siyatalji / düşük ayak</text>
  </g>
  ${et(200,234,'TEK BULGU BİLE YETERLİ → AYNI GÜN ACİL MRG & CERRAHİ',C.pato)}
 </svg>`,

 // 13. Gonartroz (medial daralma, osteofit ve varus)
 gonartroz:`<svg viewBox="0 0 400 260" role="img" aria-label="Medial gonartroz eklem daralması ve osteofit şeması">
  <rect width="400" height="260" rx="10" fill="#f2f6f2"/>
  <g transform="translate(200 128)">
   <!-- Distal femur -->
   <path d="M-32-96 L28-96 L36-34 Q48-6 26 2 Q4 6 0-8 Q-4 6 -28 8 Q-52 8 -40-34 Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
   <!-- Proksimal tibia (medialde femur kondiline temas + osteofit) -->
   <path d="M-46 12 L42 18 L34 36 L26 96 L-28 96 L-36 36 Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
   <!-- Medial osteofit gagaları ve skleroz -->
   <path d="M-42 4 l-11 4 l8 6 M-46 14 l-10 4 l9 5" fill="${C.pato}" stroke="${C.pato}" stroke-width="1.5"/>
   <line x1="-42" y1="10" x2="-8" y2="11" stroke="${C.pato}" stroke-width="4.5"/>
   <text x="-70" y="14" text-anchor="end" font-size="10.5" font-weight="800" fill="${C.pato}">İÇ (Medial)</text>
   <text x="64" y="14" font-size="10.5" font-weight="700" fill="#46584f">DIŞ (Lateral)</text>
  </g>
  ${et(200,20,'GONARTROZ: YÜK ALTINDA MEDİAL DARALMA + OSTEOFİT',C.ortu)}
  ${et(200,240,'Grafi mutlaka AYAKTA YÜK VEREREK çekilir · Tedavinin temeli egzersizdir',C.iyi)}
 </svg>`,

 // 14. Baker kisti vs Derin Ven Trombozu (DVT)
 baker_dvt:`<svg viewBox="0 0 400 260" role="img" aria-label="Popliteal Baker kisti ve baldır derin ven trombozu ayrımı">
  <rect width="400" height="260" rx="10" fill="#fff5f5"/>
  <!-- Sol: Baker kisti -->
  <g transform="translate(104 128)">
   <path d="M-24-82 H20 L24 82 H-20 Z" fill="#e9e2d4" stroke="#8b7d63" stroke-width="2"/>
   <ellipse cx="28" cy="-14" rx="20" ry="26" fill="${C.bursa}" stroke="${C.bursaC}" stroke-width="2.5"/>
   <path d="M28 12 Q34 42 22 62" fill="none" stroke="${C.bursaC}" stroke-width="3" stroke-dasharray="4 3"/>
  </g>
  <!-- Sağ: DVT pıhtılı derin ven -->
  <g transform="translate(296 128)">
   <path d="M-24-82 H26 Q38 0 28 82 H-20 Z" fill="#f7cfd8" stroke="${C.pato}" stroke-width="2.2"/>
   <path d="M4-80 V80" stroke="#2f6f8f" stroke-width="11" stroke-linecap="round"/>
   <rect x="-1" y="-20" width="10" height="54" rx="5" fill="${C.pato}"/>
  </g>
  ${et(104,24,'BAKER KİSTİ (± SIZINTI)',C.bursaC)}
  ${et(296,24,'DERİN VEN TROMBOZU (DVT)',C.pato)}
  ${et(200,236,'TEK TARAFLI ŞİŞ-SICAK BALDIRDA MASAJ/EGZERSİZ YOK → DOPPLER USG',C.pato)}
 </svg>`,

 // 15. Ottawa diz kuralları 5 nokta
 ottawa_diz:`<svg viewBox="0 0 400 260" role="img" aria-label="Ottawa diz kuralı 5 kriter şeması">
  <rect width="400" height="260" rx="10" fill="#f2f6f2"/>
  <g transform="translate(106 130)">
   <path d="M-26-88 H26 L30-16 Q0 0 -30-16 Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.4"/>
   <path d="M-30 12 H30 L22 88 H-20 Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.4"/>
   <rect x="28" y="24" width="13" height="64" rx="5" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2"/>
   <circle cx="0" cy="-4" r="18" fill="#f7cfd8" stroke="${C.pato}" stroke-width="3"/>
   <circle cx="34" cy="30" r="11" fill="#f7cfd8" stroke="${C.pato}" stroke-width="3"/>
  </g>
  <g transform="translate(194 50)" font-size="11" font-weight="700" fill="${C.ortu}">
   <text x="0" y="0" font-size="12.5" fill="${C.caba}">5 Kriterden 1’i Varsa Grafi:</text>
   <text x="0" y="26">1. Yaş ≥ 55</text>
   <text x="0" y="48" fill="${C.pato}">2. İzole patella hassasiyeti</text>
   <text x="0" y="70" fill="${C.pato}">3. Fibula başı hassasiyeti</text>
   <text x="0" y="92">4. Dizi 90° fleksiyona bükememe</text>
   <text x="0" y="114">5. Hemen ve muayenede 4 adım yok</text>
  </g>
  ${et(200,236,'5’İ DE NEGATİFSE KIRIK ~%100 DUYARLILIKLA DIŞLANIR',C.iyi)}
 </svg>`
};

// Radyoloji patoloji işaret katmanı (radyoloji.js ile aynı yüzde koordinat sistemi)
const RADYO_RENK={patoloji:'#ff4d8d',olcu:'#ffd43b',normal:'#69db7c'};
function radyoIsaretSvg(g,w,h){
 if(!g.isaret?.length)return'';
 const X=v=>v*w/100,Y=v=>v*h/100,R=v=>v*w/100,sw=w/210,fs=w/28;
 return g.isaret.map((m,i)=>{
  const c=RADYO_RENK[m.k||'patoloji'];let s='';
  if(m.s==='daire'||m.s==='elips')s=`<ellipse cx="${X(m.x)}" cy="${Y(m.y)}" rx="${R(m.rx??m.r)}" ry="${R(m.ry??m.r)}" fill="none" stroke="${c}" stroke-width="${sw}"/>`;
  else{
   const id='kvR'+i;
   s=`${m.s==='ok'?`<defs><marker id="${id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="${c}"/></marker></defs>`:''}<line x1="${X(m.x)}" y1="${Y(m.y)}" x2="${X(m.x2)}" y2="${Y(m.y2)}" stroke="${c}" stroke-width="${sw}" ${m.s==='ok'?`marker-end="url(#${id})"`:`stroke-dasharray="${sw*3} ${sw*2}"`}/>`;
  }
  const ex=X(m.ex??m.x),ey=Y(m.ey??(m.y-(m.ry??m.r??4)-3));
  return s+(m.e?`<text x="${ex}" y="${ey}" font-size="${fs}" fill="#fff" stroke="#000" stroke-width="${fs/5}" paint-order="stroke" text-anchor="${m.ta||'middle'}" font-weight="700">${esc(m.e)}</text>`:'');
 }).join('');
}

function semaStatikSvg(ad,durum={},vurgu=[]){
 const fn=SAHNE[ad];if(!fn)return'';
 let ic=fn(durum);
 if(vurgu.length){
  for(const v of vurgu)ic=ic.replaceAll(`data-v="${v}"`,`data-v="${v}" class="vurgu"`);
 }
 return`<div class="sema-kap kvp-sema"><div class="sema-cer"><svg viewBox="0 0 400 300" class="${vurgu.length?'vurgulu':''}" role="img">${ic}</svg></div></div>`;
}

function lupaStatikSvg(ad,k=0.9,o={}){
 const fn=LUPA_CIZ[ad];if(!fn)return'';
 return`<div class="kvp-lupa"><svg viewBox="0 0 200 200" role="img"><defs><clipPath id="kvLp"><circle cx="100" cy="100" r="96"/></clipPath></defs><circle cx="100" cy="100" r="96" fill="#f6f8f4"/><g clip-path="url(#kvLp)">${fn(k,{...o,t:0})}</g><circle cx="100" cy="100" r="96" fill="none" stroke="${C.ortu}" stroke-width="4"/></svg></div>`;
}

// Görsel tanımlayıcısını ({tur, ...}) sekme başlığı + HTML figürüne çevirir
function gorselOgeCiz(g,isaretAcik=true){
 if(g.tur==='ozel'&&OZEL_SVG[g.ad]){
  return{etiket:'Patoloji Şeması',html:`<figure class="kvp-fig"><div class="kvp-svg-kap">${OZEL_SVG[g.ad]}</div><figcaption>${esc(g.yazi||'')}<small>Şematik klinik çizim</small></figcaption></figure>`};
 }
 if(g.tur==='sema'&&SAHNE[g.ad]){
  return{etiket:'Mekanizma Şeması',html:`<figure class="kvp-fig">${semaStatikSvg(g.ad,g.durum,g.vurgu)}<figcaption>${esc(g.yazi||'')}<small>Anatomik mekanizma şeması</small></figcaption></figure>`};
 }
 if(g.tur==='lupa'&&LUPA_CIZ[g.ad]){
  return{etiket:'Kesit Büyüteci',html:`<figure class="kvp-fig">${lupaStatikSvg(g.ad,g.k,g.o)}<figcaption>${esc(g.yazi||'')}<small>Kesit mekanizma çizimi</small></figcaption></figure>`};
 }
 if(g.tur==='radyo'){
  const rv=RADYO[g.vaka]?.goruntu?.[g.idx||0],im=rv&&GORSEL[rv.img];
  if(rv&&im){
   const isr=rv.isaret?.length;
   return{etiket:`Gerçek ${rv.tur}`,html:`<figure class="kvp-fig kvp-radyo"><div class="kvp-radyo-ic" style="aspect-ratio:${im.w}/${im.h}"><img src="assets/gorsel/${rv.img}.webp" width="${im.w}" height="${im.h}" alt="${esc(rv.tur+' · '+rv.kesit)}">${isr?`<svg viewBox="0 0 ${im.w} ${im.h}" aria-hidden="true" ${isaretAcik?'':'hidden'} data-kvp-radyo-svg>${radyoIsaretSvg(rv,im.w,im.h)}</svg>`:''}</div><figcaption><div class="kvp-radyo-ust"><b>${esc(rv.tur)} · ${esc(rv.kesit)}</b>${isr?`<button type="button" class="cip" data-kvp-isaret aria-pressed="${isaretAcik}">${isaretAcik?'İşaretleri gizle':'Patolojiyi göster'}</button>`:''}</div><p>${esc(g.yazi||rv.yazi||'')}</p><small>Örnek görüntü · ${esc(im.yazar)}, <a href="${esc(im.url)}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> (${esc(im.lisans)})</small></figcaption></figure>`};
  }
 }
 if(g.tur==='anatomi'){
  const a=YAPI_GORSEL[g.yapi],im=a&&ANATOMI_GORSEL[a.img];
  if(a&&im){
   return{etiket:'3B Anatomi',html:`<figure class="kvp-fig kvp-anatomi"><div class="kvp-ak-ic"><img src="assets/anatomi/${a.img}.webp" width="${im.w}" height="${im.h}" alt="${esc(a.yazi)}"></div><figcaption>${esc(g.yazi||a.yazi)}<small>${esc(im.yazar)}, <a href="${esc(im.url)}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> (${esc(im.lisans)})</small></figcaption></figure>`};
  }
 }
 if(g.tur==='kare'&&T[g.test]){
  const t=T[g.test],adim=Math.max(0,Math.min(t.adim.length-1,g.adim??t.adim.length-1));
  return{etiket:`Muayene: ${t.ad}`,html:`<figure class="kvp-fig kvp-kare"><div class="kvp-kare-ic">${kare(g.test,adim)}</div><figcaption><b>${esc(t.ad)} (${adim+1}. adım: ${esc(t.adim[adim][0])})</b> — ${esc(g.yazi||t.adim[adim][1])}</figcaption></figure>`};
 }
 return null;
}

// 133 YAPI kaydının tamamı için otomatik çoklu görsel üretici (hiçbir yapı görselsiz kalmaz!)
const YAPI_RADYO={
 glenoid:['o7',2],humerus:['o7',0],ac_ligament:['o1',0],ak_eklem:['o1',0],clavicula:['o1',0],akromion:['o1',0],
 supraspinatus:['o3',0],tendon_ss:['o3',0],bursa:['o2',0],
 omurilik:['b4',0],kok_servikal:['b3',0],disk_servikal:['b2',0],foramen:['b8',0],faset_servikal:['b8',0]
};
const YAPI_SAHNE_YEDEK=[
 [/^bas_(kanal|vestibuler)/,'bas_kanal',{aci:1,oto:1,nis:1}],
 [/^bas_/,'bas_tme',{ac:0.7,cet:1}],
 [/^dirsek_ulnar/,'dirsek_tunel',{fl:0.7,bas:1}],
 [/^dirsek_biseps/,'dirsek_biseps',{sup:1,kanca:1}],
 [/^dirsek_(ukl|lkl)/,'dirsek_bag',{v:8,kv:1,bant:1,ac:90}],
 [/^dirsek_/,'dirsek_epi',{ac:90,bilek:25,ger:1,dir:1}],
 [/^el_(tk_bag|fpl)/,'el_tunel',{fl:1,b:0.8}],
 [/^el_(santral|lateral)/,'el_parmak',{tut:1,ek:1}],
 [/^el_(n_ulnaris|add|a_|ark)/,'el_el',{mod:1,kag:1}],
 [/^el_/,'el_bilek',{bp:1,dev:1,gerg:1}],
 [/^torakal_/,'torakal_segment',{kot:1}],
 [/^(kok_lomber|disk_lomber|dura_lomber|lomber_n_)/,'lomber_kok',{ua:50,g:0.8,fitik:1}],
 [/^(faset_lomber|omur_lomber|multifidus_lomber)/,'lomber_segment',{ext:1,fagri:0.8}],
 [/^si_/,'si_halka',{fh:1,mk:1}],
 [/^kalca_(gluteus|trokanter|itb)/,'kalca_on',{tek:1,gm:1}],
 [/^kalca_(iliopsoas|rektus)/,'kalca_yan',{kf:1,dz:90,kars:1}],
 [/^kalca_/,'kalca_eklem',{a:22,sik:0.8}],
 [/^diz_(menisk)/,'diz_ust',{rot:20,yuk:1}],
 [/^diz_(patella|mpfl|sinovya)/,'diz_pf',{lat:0.6}],
 [/^diz_(mkl|lkl)/,'diz_on',{v:1,fl:25,mkl:1,lkl:1}],
 [/^diz_/,'diz_yan',{fl:25,ack:1,ark:1}],
 [/^ayak_(akilles|triseps|plantar|tibialis_post)/,'ayak_arka',{sik:0.5,pf:1}],
 [/^ayak_(n_tibialis|retinakulum|interdigital)/,'ayak_sinir',{b:0,vur:1}],
 [/^ayak_sindesmoz/,'ayak_on',{er:1,ay:0.7}],
 [/^ayak_/,'ayak_yan',{dm:1,mt:1}],
 [/^(atlas|dens|lig_trans)/,'dens',{kay:0.3}],
 [/^(longus|scm)/,'dbf',{mm:26,nod:0.7}],
 [/^(skalen|pleksus|a_subclavia|v_subclavia|kot1)/,'skalen',{d:0.5,kol:1}],
 [/^(kok_servikal|foramen|disk_servikal|faset_servikal)/,'foramen',{k:0.5,fitik:1}],
 [/^omurilik/,'kord',{fl:0.4,bs:1}]
];

export function yapiGorselleri(key){
 const y=YAPI[key];if(!y)return[];
 const l=[];
 if(YAPI_GORSEL[key])l.push({tur:'anatomi',yapi:key});
 if(YAPI_RADYO[key]){const[vaka,idx]=YAPI_RADYO[key];l.push({tur:'radyo',vaka,idx,yazi:`${y.ad} komşuluğunu gösteren örnek radyolojik kesit`})}
 const t0=y.test?.[0];
 if(t0&&DURUM[t0]){
  const[ad,ds]=DURUM[t0];
  l.push({tur:'sema',ad,durum:ds.at(-1),vurgu:[key.replace(/^[a-z]+_/,'')],yazi:`${T[t0].ad} sırasında ${y.ad.toLocaleLowerCase('tr')} mekanizması`});
 }else if(t0&&LUPA[t0]){
  const lk=LUPA[t0].find(Boolean);
  if(lk)l.push({tur:'lupa',ad:lk[0],k:lk[1],o:{...lk[2],ad:y.ad},yazi:`${T[t0].ad} kesitinde ${y.ad.toLocaleLowerCase('tr')}`});
 }else{
  const yd=YAPI_SAHNE_YEDEK.find(([r])=>r.test(key));
  if(yd)l.push({tur:'sema',ad:yd[1],durum:yd[2],yazi:`${y.ad} bölgesel anatomik şeması`});
  else l.push({tur:'lupa',ad:'sub',k:0.4,o:{},yazi:`${y.ad} bölgesel omuz kesiti`});
 }
 if(t0&&T[t0])l.push({tur:'kare',test:t0,adim:T[t0].adim.length-1});
 return l.slice(0,3);
}

// ---- Popup DOM ve Durum Yönetimi ----
// Pencereler yığındır: pencere içindeki bir kavrama ya da yapıya dokununca yenisi ÜSTE açılır ve bir alttakinden %10 küçüktür
// (alttakinin kenarı görünür kalır). ×, Esc ya da dışarı dokunmak yalnız en üsttekini kapatır; alttaki, bırakıldığı sekme ve
// kaydırma konumuyla geri gelir. kutu ve aktifDurum her zaman en üstteki katmanı gösterir; alt katmanlar yigin'da bekler.
let ortu=null,kutu=null,sonOdak=null,aktifDurum=null;const yigin=[];
const OLCEK=.9;

function kur(){
 if(ortu)return;
 ortu=document.createElement('div');
 ortu.id='kavram-ortu';
 ortu.className='kvp-ortu';
 ortu.hidden=true;
 ortu.innerHTML='<div class="kvp" role="dialog" aria-modal="true"></div>';
 document.body.append(ortu);
 kutu=$('.kvp',ortu);

 ortu.addEventListener('click',e=>{
  const q=s=>e.target.closest(s);
  let b;
  if(e.target===ortu||q('button[data-kvp-kapat]')){kavramGeri();return}
  if(q('[data-kvp-kapat]')){kavramKapat();return}
  if(b=q('[data-kvp-sek]')){
   aktifDurum.sek=+b.dataset.kvpSek;
   yenidenCiz();
   return;
  }
  if(q('[data-kvp-isaret]')){
   aktifDurum.isaret=!aktifDurum.isaret;
   yenidenCiz();
   return;
  }
  if(b=q('[data-kvp-test]')){
   const id=b.dataset.kvpTest;
   // Mindmap sayfasındaysak haritadan ayrılmadan Test Hızlı İnceleme Popup'ına da geçebilir
   if(location.hash.startsWith('#/mindmap')){
    e.preventDefault();
    kavramKapat();
    dispatchEvent(new CustomEvent('mm-test-ac',{detail:id}));
    return;
   }
   kavramKapat();
   return;
  }
  if(b=q('[data-yapi]')){
   e.preventDefault();e.stopPropagation();
   yapiDetayAc(b.dataset.yapi,b);
   return;
  }
  if(b=q('[data-kavram]')){
   e.preventDefault();e.stopPropagation();
   kavramAc(b.dataset.kavram,b);
   return;
  }
 });
}

function galeriHtml(ogeler,sek){
 if(!ogeler.length)return'';
 const sec=Math.max(0,Math.min(ogeler.length-1,sek));
 return`<div class="kvp-galeri">
  ${ogeler.length>1?`<div class="kvp-sekmeler" role="tablist" aria-label="Destekleyici görseller">${ogeler.map((o,i)=>`<button type="button" role="tab" class="kvp-sek" data-kvp-sek="${i}" aria-selected="${i===sec}">${i+1}. ${esc(o.etiket)}</button>`).join('')}</div>`:''}
  <div class="kvp-sahne">${ogeler[sec].html}</div>
 </div>`;
}

function yenidenCiz(){
 if(!aktifDurum)return;
 if(aktifDurum.tip==='kavram'){
  const k=KAVRAM[aktifDurum.id],tur=KAVRAM_TUR[k.tur]||KAVRAM_TUR.lezyon;
  const ogeler=(k.gorsel||[]).map(g=>gorselOgeCiz(g,aktifDurum.isaret)).filter(Boolean);
  const bolgeAd=BOLGEAD[k.bolge]||'Klinik Güvenlik';
  const mm=location.hash.startsWith('#/mindmap');
  kutu.style.setProperty('--kv-renk',tur.renk);
  kutu.innerHTML=`<header class="kvp-bas">
   <div>
    <p class="kvp-ust"><span class="kvp-rozet">${esc(tur.ad)}</span><span>${esc(bolgeAd)}</span></p>
    <h3>${esc(k.ad)}</h3>
    ${k.en?`<p class="kvp-en" lang="en">${esc(k.en)}</p>`:''}
   </div>
   <button type="button" class="kapat kvp-kapat" data-kvp-kapat aria-label="Kapat">×</button>
  </header>
  <div class="kvp-govde">
   <div class="kvp-sol">${galeriHtml(ogeler,aktifDurum.sek)}</div>
   <div class="kvp-sag">
    <p class="kvp-ozet">${terimli(k.ozet)}</p>
    <dl class="kvp-dl">
     ${k.mekanizma?`<dt>Mekanizma</dt><dd>${terimli(k.mekanizma)}</dd>`:''}
     ${k.klinik?`<dt>Klinik bulgu</dt><dd>${terimli(k.klinik)}</dd>`:''}
     ${k.ayirici?`<dt>Ayırıcı tanı &amp; Tuzak</dt><dd class="kvp-tuzak">${terimli(k.ayirici)}</dd>`:''}
     ${k.goruntuleme?`<dt>Görüntüleme</dt><dd>${terimli(k.goruntuleme)}</dd>`:''}
     ${k.yaklasim?`<dt>Klinik yaklaşım</dt><dd>${terimli(k.yaklasim)}</dd>`:''}
    </dl>
    ${k.yapilar?.length?`<div class="kvp-bag"><span>İlgili yapılar:</span>${k.yapilar.filter(y=>YAPI[y]).map(y=>`<button type="button" class="cip kvp-yapi-cip" data-yapi="${esc(y)}">🦴 ${esc(YAPI[y].ad)}</button>`).join('')}</div>`:''}
    ${k.testler?.length?`<div class="kvp-bag"><span>İlgili muayene testleri:</span>${k.testler.filter(t=>T[t]).map(t=>`<a class="cip kvp-test-cip" href="#/test/${esc(t)}" data-kvp-test="${esc(t)}">⌕ ${esc(T[t].ad)}</a>`).join('')}</div>`:''}
   </div>
  </div>
  <footer class="kvp-alt">
   ${k.bolge&&BOLGEAD[k.bolge]?`<a class="dg ikincil" href="#/mindmap/${esc(k.bolge)}" data-kvp-kapat>${esc(BOLGEAD[k.bolge])} Mindmap</a><a class="dg ikincil" href="#/poliklinik/${esc(k.bolge)}" data-kvp-kapat>Poliklinikte hasta gör</a>`:''}
   ${k.testler?.[0]&&T[k.testler[0]]?`<a class="dg" href="#/test/${esc(k.testler[0])}" ${mm?'':`data-kvp-kapat`}>${esc(T[k.testler[0]].ad)} 3B dersine git →</a>`:''}
   <button type="button" class="dg ikincil" data-kvp-kapat>Kapat</button>
  </footer>`;
 }else if(aktifDurum.tip==='yapi'){
  const y=YAPI[aktifDurum.id];
  const ogeler=yapiGorselleri(aktifDurum.id).map(g=>gorselOgeCiz(g,aktifDurum.isaret)).filter(Boolean);
  const KAT={kas:'Kas',kemik:'Kemik',tendon:'Tendon',ligament:'Bağ · Eklem',sinir:'Sinir',damar:'Damar',bursa:'Bursa'};
  const s=(a,b)=>b?`<dt>${a}</dt><dd>${terimli(b)}</dd>`:'';
  kutu.style.setProperty('--kv-renk','#0b7285');
  kutu.innerHTML=`<header class="kvp-bas">
   <div>
    <p class="kvp-ust"><span class="kvp-rozet">Anatomik Yapı · ${esc(KAT[y.katman]||y.katman||'Yapı')}</span></p>
    <h3>${esc(y.ad)}</h3>
    ${y.en?`<p class="kvp-en" lang="en">${esc(y.en)}</p>`:''}
   </div>
   <button type="button" class="kapat kvp-kapat" data-kvp-kapat aria-label="Kapat">×</button>
  </header>
  <div class="kvp-govde">
   <div class="kvp-sol">${galeriHtml(ogeler,aktifDurum.sek)}</div>
   <div class="kvp-sag">
    <dl class="kvp-dl">
     ${s('Konum',y.konum)}${s('Origo',y.origo)}${s('İnsersiyo',y.insertio)}${s('İşlev',y.fonk)}
     ${s('İnnervasyon',y.inn)}${s('Palpasyon',y.palp)}${s('Güç testi',y.guc)}
     ${s('Klinik önem',y.klinik)}${s('Patoloji',y.pato)}${s('Görüntüleme',y.gor)}${s('Rehabilitasyon',y.reh)}
    </dl>
    ${y.test?.length?`<div class="kvp-bag"><span>Bu yapıyı yükleyen testler:</span>${y.test.filter(t=>T[t]).map(t=>`<a class="cip kvp-test-cip" href="#/test/${esc(t)}" data-kvp-test="${esc(t)}">⌕ ${esc(T[t].ad)}</a>`).join('')}</div>`:''}
   </div>
  </div>
  <footer class="kvp-alt">
   ${y.test?.[0]&&T[y.test[0]]?`<a class="dg" href="#/test/${esc(y.test[0])}">${esc(T[y.test[0]].ad)} 3B dersine git →</a>`:''}
   <button type="button" class="dg ikincil" data-kvp-kapat>Kapat</button>
  </footer>`;
 }
}

// Açık pencerenin içinden mi çağrıldı? Öyleyse yeni katman üste eklenir; değilse yığın sıfırlanıp tek pencere açılır.
function ac(durum,tetik){
 kur();
 if(ortu.hidden)sonOdak=tetik||document.activeElement;
 const icten=!ortu.hidden&&tetik&&kutu.contains?.(tetik);
 if(icten&&aktifDurum.tip===durum.tip&&aktifDurum.id===durum.id)return true; // pencere kendi konusuna bağlantı veriyorsa yeni kat açılmaz
 if(icten){
  yigin.push({el:kutu,durum:aktifDurum,odak:tetik});kutu.inert=true;kutu.classList.add('kvp-alt-kat');
  kutu=document.createElement('div');kutu.className='kvp';kutu.setAttribute('role','dialog');kutu.setAttribute('aria-modal','true');
  kutu.style.setProperty('--kv-olcek',(OLCEK**yigin.length).toFixed(4));ortu.append(kutu);
 }else altlariSil();
 aktifDurum=durum;
 yenidenCiz();
 kutu.setAttribute?.('aria-label',$('h3',kutu)?.textContent||'Kavram');
 ortu.hidden=false;
 $('.kvp-kapat',kutu)?.focus({preventScroll:true});
 return true;
}
function altlariSil(){while(yigin.length){kutu.remove();kutu=yigin.pop().el}kutu.inert=false;kutu.classList?.remove('kvp-alt-kat')}

export function kavramAc(id,tetik){return KAVRAM[id]?ac({tip:'kavram',id,sek:0,isaret:true},tetik):false}

export function yapiDetayAc(key,tetik){return YAPI[key]?ac({tip:'yapi',id:key,sek:0,isaret:true},tetik):false}

/** Bütün katmanları kapatır (sayfa değişimi, pencereden başka sayfaya giden bağlantı). */
export function kavramKapat(){
 if(!ortu||ortu.hidden)return false;
 altlariSil();
 ortu.hidden=true;
 kutu.innerHTML='';
 aktifDurum=null;
 sonOdak?.focus?.({preventScroll:true});
 return true;
}

/** Yalnız en üstteki pencereyi kapatır; altında pencere varsa o geri gelir (×, Esc, dışarı dokunma). */
export function kavramGeri(){
 if(!ortu||ortu.hidden)return false;
 if(!yigin.length)return kavramKapat();
 const k=yigin.pop();kutu.remove();kutu=k.el;aktifDurum=k.durum;kutu.inert=false;kutu.classList.remove('kvp-alt-kat');
 (k.odak?.isConnected?k.odak:$('.kvp-kapat',kutu))?.focus({preventScroll:true});
 return true;
}

export const kavramAcikMi=()=>!!(ortu&&!ortu.hidden);

// ---- Metin içi test + kavram + anatomik yapı vurgulayıcı (Mindmap, Şikâyetten Teste, Sağ Eğitmen vb. için) ----
const kucuk=s=>String(s??'').toLocaleLowerCase('tr');
const TEST_ADLAR=TESTLER.flatMap(t=>[[t.ad,t.id],...(t.diger||[]).filter(d=>d.length>=4).map(d=>[d,t.id])])
 .concat([
  ['Apprehension','app'],['Relocation','rel'],['Drop Arm','drop'],['Cross Arm','cross'],['Cross-Arm','cross'],
  ['Hawkins','hawkins'],['Belly Press','belly'],['Lift-off','lift'],['Ağrılı ark','arc'],['ağrılı ark','arc'],
  ['ULTT1','ultt'],['ULTT','ultt'],['Sharp-Purser','sharp'],['Dix-Hallpike','dix_hallpike'],['Supin Roll','supin_roll'],
  ['Pivot shift','pivot'],['Ön çekmece','ayak_on_cekmece'],['Talar tilt','talar_tilt'],['Thigh thrust','thigh_thrust']
 ]).sort((a,b)=>b[0].length-a[0].length);

function duzParcaZengin(metin,{bolge,mindmap=false,kullanilan}){
 let p=[{t:String(metin)}];
 const bol=(ara,yap,kelime=true)=>{
  const ka=kucuk(ara);
  for(let i=0;i<p.length;i++){
   if(p[i].h)continue;
   const a=p[i].t,k=kelime&&ara===ara.toUpperCase()?a.indexOf(ara):kucuk(a).indexOf(ka);
   if(k<0)continue;
   const once=a[k-1],son=a[k+ara.length];
   if(once&&/[\p{L}\d]/u.test(once))continue;
   if(kelime&&son&&/[\p{L}\d]/u.test(son)&&ara.length<=5)continue;
   p.splice(i,1,{t:a.slice(0,k)},{h:yap(a.slice(k,k+ara.length))},{t:a.slice(k+ara.length)});
   return true;
  }
  return false;
 };
 // 1. Klinik kavramlar
 for(const [ara,id] of KAVRAM_TERIM){
  if(kullanilan.has('k:'+id))continue;
  const k=KAVRAM[id];
  if(bolge&&k.bolge!=='genel'&&k.bolge!==bolge&&ara.length<10)continue;
  if(bol(ara,x=>`<button type="button" class="kv-ici" data-kavram="${id}" title="${esc(k.ad)} — görselli bilgi kartı">${esc(x)}</button>`,ara.length<=6))kullanilan.add('k:'+id);
 }
 // 2. Muayene test adları (ör. Tipp içindeki "Apprehension ve Relocation")
 for(const [ara,tid] of TEST_ADLAR){
  if(kullanilan.has('t:'+tid))continue;
  if(tid==='ayak_on_cekmece'&&bolge==='diz')continue;
  if(bolge&&T[tid]&&T[tid].bolge!==bolge&&!(bolge==='omuz'&&tid==='spurling')&&!(bolge==='kalca'&&tid==='slr')&&!(bolge==='si'&&(tid==='slr'||tid==='fadir'||tid==='faber')))continue;
  const yap=mindmap
   ?x=>`<button type="button" class="kv-test-ici" data-mm-test="${tid}" title="${esc(T[tid].ad)} — hızlı önizleme">${esc(x)}</button>`
   :x=>`<a class="kv-test-ici" href="#/test/${tid}">${esc(x)}</a>`;
  if(bol(ara,yap,true))kullanilan.add('t:'+tid);
 }
 // 3. Anatomik yapılar
 for(const [ara,yk] of TERIM){
  if(kullanilan.has('y:'+yk))continue;
  if(bol(ara,x=>`<button type="button" class="terim" data-yapi="${yk}">${esc(x)}</button>`,ara.length<=5))kullanilan.add('y:'+yk);
 }
 // 4. Kısaltmalar
 for(const k in KISALTMA)bol(k,x=>`<abbr tabindex="0" title="${esc(KISALTMA[k])}">${esc(x)}</abbr>`,true);
 return p.map(x=>x.h||esc(x.t)).join('');
}

// İçinde <b>...</b> bulunabilen güvenli klinik metni (Mindmap tipp, kart arkası, Senaryo ipucu vb.)
// vurgulu ve görselli popup açan etkileşimli HTML'e dönüştürür.
export function zenginMetin(ham,{bolge,mindmap=false}={}){
 const s=String(ham??''),kullanilan=new Set();
 const parcalar=s.split(/(<b>[\s\S]*?<\/b>)/gi);
 return parcalar.map(parca=>{
  const m=parca.match(/^<b>([\s\S]*?)<\/b>$/i);
  if(m){
   const ic=m[1],kid=kavramBul(ic,bolge);
   if(kid){
    kullanilan.add('k:'+kid);
    return`<button type="button" class="kv-vurgu" data-kavram="${kid}" title="${esc(KAVRAM[kid].ad)} — görselli bilgi kartını aç">${esc(ic)}</button>`;
   }
   const yBul=TERIM.find(([a])=>kucuk(ic).includes(kucuk(a)));
   if(yBul){
    kullanilan.add('y:'+yBul[1]);
    return`<button type="button" class="kv-vurgu kv-yapi" data-yapi="${yBul[1]}" title="${esc(YAPI[yBul[1]].ad)} — anatomi kartını aç">${esc(ic)}</button>`;
   }
   return`<b>${esc(ic)}</b>`;
  }
  return duzParcaZengin(parca,{bolge,mindmap,kullanilan});
 }).join('');
}

// Tanı dizgesini ("Koksartroz · labrum · femoroasetabular sıkışma") parça parça tıklanabilir kavram vurgusuna çevirir
export function taniZengin(tani,bolge){
 return String(tani??'').split(/\s*·\s*/).map(parca=>{
  const kid=kavramBul(parca,bolge);
  return kid?`<button type="button" class="kv-tani" data-kavram="${kid}" title="${esc(KAVRAM[kid].ad)} — görselli bilgi kartını aç">${esc(parca)}</button>`:esc(parca);
 }).join(' <span class="kv-nokta">·</span> ');
}
