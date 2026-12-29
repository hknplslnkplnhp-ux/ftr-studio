import {BOLGELER} from './bolge-kayit.js';
// Nöroloji içeriği ve görsel metaforlar.
export const MRC=[['0','KASILMA YOK','Görünür ya da palpe edilen kasılma yok.','Işık tamamen kapalı.'],['1','KIPIRTI','Kasılma var, hareket yok.','Düğme titriyor, lamba yanmıyor.'],['2','YER ÇEKİMSİZ','Yer çekimi elenince tam hareket.','Suda yüzen kol.'],['3','YER ÇEKİMİNİ YEN','Yer çekimine karşı tam hareket, dirence dayanamaz.','Boş kolunu kaldırır, çantayı kaldıramaz.'],['4','DİRENCE KARŞI KOY','Orta dirence dayanır; normalden zayıf.','Çantayı kaldırır ama çabuk bırakır.'],['5','TAM GÜÇ','Tam dirence karşı normal güç.','Bilek güreşinde berabere.']];
export const MASH=[['0','Tonus artışı yok.','Kapı serbest'],['1','Hareketin sonunda hafif takılma-bırakma ya da minimal direnç.','Son anda sürtüyor'],['1+','Takılma ve ardından aralığın yarısından azında minimal direnç.','Takılıp hafif direniyor'],['2','Aralığın çoğunda belirgin artış; eklem kolay hareket eder.','Baştan sona ağır kapı'],['3','Belirgin artış; pasif hareket zor.','İki elle itilen kapı'],['4','Etkilenen bölüm fleksiyon ya da ekstansiyonda rijit.','Kilitli kapı']];
export const BRUNN=[['I','FLASK','Hareket ve refleks yanıtı yok.'],['II','UYANIŞ','Spastisite başlar; zayıf sinerji, ilişkili reaksiyonlar.'],['III','SİNERJİ','İstemli sinerji kalıpları; spastisite en belirgin.'],['IV','ÇÖZÜLME','Sinerji dışı bazı hareketler; spastisite azalır.'],['V','AYRIŞMA','Sinerjiden bağımsız, daha karmaşık hareketler.'],['VI','KOORDİNASYON','İzole eklem hareketi; neredeyse normal koordinasyon.']];
export const TONUS=[['SPASTİSİTE','HIZ ↑ DİRENÇ ↑','Hıza bağlı artış; çoğu kez çakı fenomeni. Üst motor nöron.','Hız göstergesi','hiz'],['RİJİDİTE','HIZDAN BAĞIMSIZ','Her hızda ve iki yönde direnç; dişli çark eklenebilir. Ekstrapiramidal.','Dişli çark','cark'],['HİPOTONİ','DİRENÇ ↓','Azalmış direnç, gevşek uzuv. Alt motor nöron, serebellar ya da akut şok evresi.','Gevşek ip','ip']];
export const KOK=[
{k:'C5',disk:'C4–C5',der:'Omuz dış yüzü, üst kol dışı',miy:'Omuz abdüksiyonu',kas:'Deltoid',ref:'Biseps (C5–C6)',bul:'Kol kaldırma zayıf; manşet yırtığıyla karışır.'},
{k:'C6',disk:'C5–C6',der:'Önkol dışı, başparmak',miy:'El bileği ekstansiyonu, dirsek fleksiyonu',kas:'Biseps, ekstansör karpi radialis',ref:'Brakioradialis, biseps',bul:'Başparmakta uyuşma; karpal tünelden ayır.'},
{k:'C7',disk:'C6–C7',der:'Orta parmak',miy:'Dirsek ekstansiyonu',kas:'Triseps',ref:'Triseps',bul:'Orta parmakta uyuşma, triseps gücü ve refleksi azalır. Spurling pozitif olabilir.'},
{k:'C8',disk:'C7–T1',der:'Küçük parmak, el iç kenarı',miy:'Parmak fleksiyonu',kas:'Derin parmak fleksörleri',ref:'Güvenilir refleks yok',bul:'Kavrama zayıf; ulnar sinirden ayır.'},
{k:'T1',disk:'T1–T2',der:'Önkol iç yüzü',miy:'Parmak abdüksiyonu',kas:'İnterosseöz kaslar',ref:'Yok',bul:'El içi kaslarda incelme; Horner bulgusu varsa apikal akciğeri düşün.'}];
export const REFLEKS=[['Hoffmann','Orta parmak distal falanksına, tırnak üzerinden fiske.','Başparmak fleksiyonu/addüksiyonu ve işaret parmağı fleksiyonu.','tirnak'],['Trömner','Orta parmak pulpasına alttan vuruş.','Aynı parmak fleksiyon yanıtı.','pulpa'],['Babinski','Taban dış kenarından topuktan öne çizilir.','Başparmak ekstansiyonu, parmaklarda yelpazelenme.','taban'],['Klonus','Ayak bileğine ani ve sürdürülen dorsifleksiyon.','Ritmik, sürekli kasılmalar; birkaç atım sağlıklıda da görülebilir.','klonus']];
export const NORON=[['Güç','Azalır (piramidal dağılım)','Azalır (kök ya da sinir dağılımı)'],['Tonus','Artar; akut dönemde azalabilir','Azalır'],['Refleks','Artar','Azalır ya da kaybolur'],['Babinski','Ekstansör','Fleksör ya da yanıtsız'],['Atrofi','Geç ve hafif','Erken ve belirgin'],['Fasikülasyon','Yok','Olabilir'],['Örnek','İnme, servikal miyelopati','Radikülopati, pleksopati, periferik sinir']];
export const PERIFERIK=[['N. axillaris','Abdüksiyon zayıf','Omuz dış yüzü','C5: biseps de zayıf, refleks azalır'],['N. radialis','Düşük el','El sırtı dış yanı','C7: triseps zayıf; düşük el tek başına C7 değildir'],['N. medianus (bilek)','Tenar güçsüzlük','İlk 3,5 parmak, tenar deri korunur','C6: boyun ağrısı, bilek ekstansiyonu zayıf'],['N. ulnaris','Parmak abdüksiyonu zayıf','Küçük parmak ve yüzük iç yarısı','C8–T1: önkol iç yüz duyusu da tutulur'],['Üst trunkus (pleksus)','Abdüksiyon, dış rotasyon, dirsek fleksiyonu zayıf','Omuz ve kol dışı','Birden çok sinir, tek kök sınırını aşar; EMG yol gösterir']];
// Özgün SVG metaforlar (200x150). Renkler CSS currentColor + vurgu.
const A='#d9480f',I='currentColor';const g=s=>`<svg viewBox="0 0 200 150" role="img" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;
const ok=d=>`<path d="${d}" stroke="${A}" stroke-width="7"/>`;
export const METAFOR={
neer:g(`<path d="M30 18h140M60 18v120M140 18v120"/><rect x="72" y="58" width="56" height="70" fill="${I}" fill-opacity=".12"/><path d="M100 58v70"/>${ok('M100 50V28m-12 12 12-12 12 12')}`),
hawkins:g(`<path d="M40 25v95h110"/><path d="M40 92h28v28" /><path d="M150 120V40"/><path d="M122 120V92h28"/>${ok('M165 42c22 16 22 44 2 60m-2-16 2 16 16-3')}`),
arc:g(`<path d="M25 128a75 75 0 0 1 150 0M55 128a45 45 0 0 1 90 0"/><path d="M62 63a75 75 0 0 1 76 0l-15 26a45 45 0 0 0-46 0z" fill="${A}" fill-opacity=".85" stroke="${A}"/>`),
jobe:g(`<g transform="rotate(145 100 55)"><rect x="74" y="20" width="52" height="74" rx="8" fill="${I}" fill-opacity=".12"/><path d="M74 38h52M92 20h16"/></g>${ok('M72 104v10m14-4v16m16-8v18')}`),
full:g(`<rect x="70" y="36" width="60" height="92" rx="9" fill="${A}" fill-opacity=".85" stroke="${I}"/><path d="M70 56h60M90 36h20"/>${ok('M158 70V34m-12 12 12-12 12 12')}`),
drop:g(`<path d="M100 8v34M60 42h80v54H60z" fill="${I}" fill-opacity=".12"/><path d="M40 8v134M160 8v134"/>${ok('M100 104v34m-14-13 14 13 14-13')}`),
er:g(`<path d="M50 15v120h60V15z"/><path d="M110 15l52 22v112l-52-14" fill="${I}" fill-opacity=".12"/><circle cx="148" cy="92" r="4" fill="${I}"/>${ok('M124 8c24 0 42 6 54 20m-2-16 2 16-16 0')}`),
lift:g(`<path d="M45 30h90v80q0 20-45 28-45-8-45-28z" fill="${I}" fill-opacity=".12"/><path d="M45 52h90"/>${ok('M100 92h74m-14-14 14 14-14 14')}`),
belly:g(`<rect x="48" y="10" width="104" height="130" rx="4"/><circle cx="100" cy="42" r="15"/><path d="M68 128c0-40 12-58 32-58s32 18 32 58" fill="${I}" fill-opacity=".12"/><path d="M130 84 108 104" stroke="${A}" stroke-width="8"/>`),
speed:g(`<path d="M30 84h140M42 84q58 20 116 0" /><path d="M88 80V52h26v28" fill="${I}" fill-opacity=".12"/><path d="M100 98v42"/>${ok('M150 22v40m-12-12 12 12 12-12')}`),
yergason:g(`<circle cx="62" cy="78" r="26"/><path d="M88 78h84M150 78v20M168 78v16"/>${ok('M34 34a54 54 0 0 1 62 4m-2-18 2 18-18 2')}`),
cross:g(`<path d="M60 30q40 34 80 0l14 22q-54 42-108 0z" fill="${A}" fill-opacity=".85"/><path d="M128 58l14 78h-28l-4-70"/><path d="M118 136v10m12-10v10"/>`),
app:g(`<path d="M10 92h96v52" /><circle cx="84" cy="34" r="13"/><path d="M82 48l-8 26 14 18M74 74 60 92M80 56l-22-8M80 56l24 4"/>${ok('M150 46v40M150 106v2')}`),
rel:g(`<rect x="60" y="16" width="80" height="124" rx="22"/><path d="M66 30 136 122" stroke="${A}" stroke-width="13"/><path d="M66 122h70"/>`),
hiz:g(`<path d="M30 120a70 70 0 0 1 140 0"/><path d="M48 76l12 8M100 50v14M152 76l-12 8"/><path d="M100 120l44-40" stroke="${A}" stroke-width="8"/>`),
cark:g(`<circle cx="100" cy="76" r="38"/><circle cx="100" cy="76" r="12"/><path d="M100 22v16M100 114v16M46 76h16M138 76h16M62 38l11 11M127 103l11 11M138 38l-11 11M73 103l-11 11" stroke="${A}" stroke-width="12"/>`),
ip:g(`<path d="M24 24v20c0 70 30 84 50 60s20-40 40-20 12 50 62 46" stroke="${A}" stroke-width="8"/><path d="M8 24h32"/>`),
kapi:g(`<path d="M50 12h90v130H50z"/><circle cx="124" cy="80" r="5" fill="${I}"/>${ok('M12 80h26m-11-11 11 11-11 11')}`),
tirnak:g(`<path d="M20 60h110q36 0 36 22t-36 22H20"/><path d="M128 66q28 0 28 12h-28z" fill="${A}" stroke="${A}"/>${ok('M140 14v34m-11-11 11 11 11-11')}`),
pulpa:g(`<path d="M20 40h110q36 0 36 22t-36 22H20"/>${ok('M134 136v-36m-11 11 11-11 11 11')}`),
taban:g(`<path d="M76 136c-30-8-20-60-14-92 4-24 60-26 66 2 6 30-10 38-12 60-2 20-14 34-40 30z"/>${ok('M74 122c-8-30-4-54 10-66 12-8 24-6 30 2')}`),
klonus:g(`<path d="M50 14v66q0 18 18 18h84"/>${ok('M108 130l10-16 10 16 10-16 10 16 10-16')}`),
// servikal (haf benzetmeleri)
spurling:g(`<path d="M40 140V20h120v120"/><path d="M60 140V60l40-14v94" fill="${I}" fill-opacity=".12"/><path d="M100 80h60" stroke="${A}" stroke-width="7"/>${ok('M100 10v30m-11-11 11 11 11-11')}`),
distraksiyon:g(`<rect x="62" y="20" width="76" height="120" rx="6"/><path d="M62 80h76"/><rect x="76" y="34" width="48" height="34" rx="4" fill="${I}" fill-opacity=".12"/>${ok('M164 110V40m-12 12 12-12 12 12')}`),
bakody:g(`<path d="M40 70a60 50 0 0 1 120 0z" fill="${I}" fill-opacity=".12"/><path d="M100 70v60q0 10-10 10"/>${ok('M60 104q20 18 40 0t40 0')}`),
ultt:g(`<path d="M20 110h160"/><circle cx="40" cy="110" r="10"/><circle cx="160" cy="110" r="10"/><path d="M40 110q60-70 120 0" stroke="${A}" stroke-width="5"/>${ok('M150 30a18 18 0 1 1-2 26')}`),
lhermitte:g(`<path d="M30 30q50 0 60 50t60 50"/><path d="M100 70l14-20 6 16 16-20-6 30" stroke="${A}" stroke-width="7" fill="${A}"/>`),
hoffmann:g(`<path d="M40 120h40l12-20 12 20 12-20 12 20h32" />${ok('M150 60l14 14m0-14-14 14')}<path d="M60 40h50"/>`),
frt:g(`<rect x="64" y="14" width="72" height="126" rx="6"/><circle cx="100" cy="44" r="14" stroke="${A}" stroke-width="7"/><path d="M84 84h32M84 104h32M84 124h32"/><path d="M80 78l40 52M120 78l-40 52" stroke-width="3"/>`),
sharp:g(`<path d="M30 40h140v80H30z"/><rect x="50" y="56" width="120" height="48" rx="4" fill="${I}" fill-opacity=".12" transform="translate(-18 0)"/>${ok('M176 80h-40m12-12-12 12 12 12')}`),
ccft:g(`<path d="M30 120a70 70 0 0 1 140 0"/><path d="M48 76l12 8M100 50v14M152 76l-12 8"/><path d="M100 120l30-58" stroke="${A}" stroke-width="8"/><circle cx="100" cy="120" r="7" fill="${I}"/>`),
adson:g(`<path d="M20 60h60q20 0 20 20v4q0 20 20 20h60" stroke-width="12"/><path d="M84 30l20 40M116 130l-20-40" stroke="${A}" stroke-width="7"/>`),
roos:g(`<circle cx="100" cy="40" r="16"/><path d="M100 56v54M100 70H60V34M100 70h40V34M100 110l-20 30M100 110l20 30"/>${ok('M48 22l-10-10M152 22l10-10')}`)};

for(const[,m]of BOLGELER)Object.assign(METAFOR,m.METAFOR);
