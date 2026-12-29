// Çekirdek asistanlık müfredatı: 200 temel klinik konu (150 genel FTR + 50 romatoloji) ve sıralamadan bağımsız "atlanmaz" listesi.
// Kaynak: kullanıcının (FTR asistanı) 2026-12-24'te verdiği çalışma önceliği. Sıra bir görülme sıklığı ölçümü değil, çalışma önceliğidir.
// Bu dosya tek doğruluk kaynağıdır: Konu çalışmadaki P1–P4 sınıfı ve "atlanması tehlikeli" işareti buradan türetilir (data/konu.js),
// Yatış'ta derin anlatımların yazılma sırası ve kapsam panosu buna göre kurulur (js/yatis.js).
// Yazım: 'Ad' ya da 'Ad>konu_kimligi' (Konu çalışmada kartı olan konu). Aynı karta birden çok satır bağlanabilir.
const G=`Nonspesifik mekanik bel ağrısı>bel_mekanik
Gonartroz>gonartroz
Lomber disk hernisi>lomber_radikulopati
Mekanik boyun ağrısı
Servikal disk hernisi>servikal_radikulopati
Rotator manşet ilişkili omuz ağrısı>subakromiyal
Miyofasiyal ağrı sendromu>miyofasiyal_agri
Fibromiyalji>fibromiyalji
Osteoporoz>osteoporoz
Karpal tünel sendromu>karpal_tunel
Lomber radikülopati>lomber_radikulopati
Servikal radikülopati>servikal_radikulopati
Lomber spinal stenoz>spinal_stenoz
Koksartroz>koksartroz
Adeziv kapsülit>adeziv_kapsulit
Lateral epikondilalji (tenisçi dirseği)>lateral_epikondilit
Plantar fasiit>plantar_fasiit
İnme sonrası hemipleji>inme
Rotator manşet yırtığı>subakromiyal
Spastisite>spastisite
Servikal spondiloz
Lomber spondiloz
Patellofemoral ağrı sendromu>patellofemoral
Menisküs lezyonları>meniskus
Büyük trokanterik ağrı sendromu>trokanterik_agri
Aşil tendinopatisi>asil_tendinopati
De Quervain tenosinoviti>dequervain
Tetik parmak>tetik_parmak
El osteoartriti
Rizartroz (başparmak kök eklemi artrozu)
Medial epikondilalji (golfçü dirseği)
Mekanik sakroiliak eklem ağrısı
Derin gluteal sendrom
Biseps tendinopatisi
Kalsifik tendinopati
Subakromiyal bursit>subakromiyal
Pes anserin bursiti
Patellar tendinopati
Baker kisti
Morton nöroması
Halluks valgus
Ayak bileği burkulması>ayak_burkulma
Diyabetik polinöropati
Kubital tünel sendromu
Peroneal sinir lezyonu>dusuk_ayak
Diz protezi sonrası rehabilitasyon>protez_rehab
Kalça protezi sonrası rehabilitasyon>protez_rehab
Parkinson hastalığı>parkinson
Omurilik yaralanması>omurilik_yaralanmasi
Multipl skleroz>ms
Periferik fasiyal paralizi
Guillain-Barré sendromu>gbs
Travmatik beyin hasarı
Serebral palsi>serebral_palsi
Omuz instabilitesi
Akromiyoklaviküler eklem artrozu
Akromiyoklaviküler eklem yaralanması
Superior labrum anterior-posterior lezyonu (SLAP)
Olekranon bursiti
Dirsek ulnar kollateral bağ yaralanması
Radiyal tünel sendromu
Radiyal sinir paralizisi
Dupuytren kontraktürü
El bileği ganglion kisti
Triangüler fibrokartilaj kompleks lezyonu
Skafoid kırığı sonrası rehabilitasyon
Distal radius kırığı sonrası rehabilitasyon
Medial tibial stres sendromu
Ön çapraz bağ yaralanması
Arka çapraz bağ yaralanması
Medial kollateral bağ yaralanması
Lateral kollateral bağ yaralanması
Kuadriseps tendon rüptürü
Patellar instabilite
İliotibial bant sendromu
Prepatellar bursit
Osgood-Schlatter hastalığı
Femoroasetabular sıkışma sendromu
Kalça labrum lezyonu
İliopsoas tendinopatisi
Adduktor tendinopatisi
Proksimal hamstring tendinopatisi
Femur başı avasküler nekrozu
Femur boyun kırığı sonrası rehabilitasyon
Femur stres kırığı
Kronik ayak bileği instabilitesi
Tibialis posterior tendon disfonksiyonu
Peroneal tendinopati
Tarsal tünel sendromu
Halluks rigidus
Plantar plak lezyonu
Pes planus
Pes kavus
Metatarsalji
Aşil tendon rüptürü
Skolyoz>skolyoz
Hiperkifoz
Spondilolistezis
Spondilolizis
Koksigodini
Vertebral kompresyon kırığı>vertebra_kirigi
Torakal radikülopati
Servikal miyelopati>servikal_miyelopati
Kauda ekuina sendromu>kauda_ekuina
Faset eklem kaynaklı ağrı
Diskojenik bel ağrısı
Persistan spinal ağrı sendromu
Spinal füzyon sonrası rehabilitasyon
Kompleks bölgesel ağrı sendromu>kbas
Fantom ekstremite ağrısı
Alt ekstremite amputasyonu>amputasyon
Üst ekstremite amputasyonu
Üst ekstremite lenfödemi>lenfodem
Alt ekstremite lenfödemi>lenfodem
Kronik venöz yetmezlik
Periferik arter hastalığında rehabilitasyon
Kronik obstrüktif akciğer hastalığında rehabilitasyon
Miyokard enfarktüsü sonrası kardiyak rehabilitasyon
Kalp yetmezliğinde rehabilitasyon
Yoğun bakım ilişkili kas güçsüzlüğü
Dekondisyon sendromu
Geriatrik frajilite
Sarkopeni
Geriatrik denge ve düşme bozuklukları
Basınç yaralanmaları>basi_yarasi
Nörojenik disfaji
Nörojenik mesane>norojen_mesane
Nörojenik bağırsak>norojen_mesane
Otonomik disrefleksi>otonom_disrefleksi
Ortostatik hipotansiyon
Hemiplejik omuz subluksasyonu
Hemiplejik omuz ağrısı
Distoni
Herediter spastik parapleji
Amyotrofik lateral skleroz
Spinal musküler atrofi
Musküler distrofiler
Miyastenia gravis
Postpolio sendromu
Charcot-Marie-Tooth hastalığı
Brakiyal pleksus yaralanması>brakiyal_pleksus
Lumbosakral pleksopati
Meraljia parestetika
Torasik çıkış sendromu
Kemoterapi ilişkili periferik nöropati
Steroid miyopatisi
Diyabetik amiyotrofi
Pelvik taban disfonksiyonu
Kanser ilişkili yorgunluk
Temporomandibular eklem disfonksiyonu`;
const R=`Romatoid artrit>romatoid_artrit
Aksiyel spondiloartrit / Ankilozan spondilit>aksiyel_spa
Psöriyatik artrit>psoriatik_artrit
Ailesel Akdeniz ateşi
Gut>gut
Sjögren hastalığı>sjogren
Sistemik lupus eritematozus>sle
Behçet hastalığı>behcet
Reaktif artrit
Kalsiyum pirofosfat birikim hastalığı (psödogut)
Sistemik skleroz
Polimiyaljia romatika>pmr
İnflamatuvar bağırsak hastalığı ilişkili artrit
Diferansiye olmamış inflamatuvar artrit
Mikst bağ dokusu hastalığı
Antifosfolipid sendromu
Dermatomiyozit
Polimiyozit
Granülomatozis ile polianjiit (Wegener)>gpa
Dev hücreli arterit
Mikroskopik polianjiit
Eozinofilik granülomatozis ile polianjiit (Churg-Strauss)
Poliarteritis nodoza
Takayasu arteriti
İmmünoglobulin A vasküliti
Kriyoglobulinemik vaskülit
Kutanöz küçük damar vasküliti
Erişkin Still hastalığı
Palindromik romatizma
Diferansiye olmamış bağ dokusu hastalığı
Antisentetaz sendromu
İmmün aracılı nekrotizan miyopati
İnklüzyon cisimcikli miyozit
Juvenil idiyopatik artrit
Juvenil dermatomiyozit
İmmünoglobulin G4 ilişkili hastalık
Sarkoidoz ilişkili artropati
Septik artrit>septik_artrit
Viral artrit
Bruselloz ilişkili artrit
Tüberküloz artriti ve spondilodiskiti>spondilodiskit
Hemokromatozis artropatisi
Tekrarlayan polikondrit
RS3PE (remisyon gösteren seronegatif simetrik sinovit ve çukurlaşan ödem)
SAPHO (sinovit, akne, püstüloz, hiperostoz ve osteit) sendromu
Kronik nonbakteriyel osteomiyelit
Raynaud fenomeni
Hiperimmünoglobulin D sendromu
Tümör nekroz faktörü reseptörü ilişkili periyodik sendrom
Kriyopirin ilişkili periyodik sendromlar`;
// Sıklığı düşük olsa da ilk öğrenilecekler. Listede karşılığı olmayanlar ek güvenlik modülüdür (sıra 0).
const A=`Kauda ekuina sendromu>kauda_ekuina
Servikal miyelopati>servikal_miyelopati
Septik artrit>septik_artrit
Spondilodiskit>spondilodiskit
Femur boyun kırığı
Patolojik kırık ve spinal malignite
Derin ven trombozu>dvt
Organı tehdit eden vaskülit
Dev hücreli arterit
Otonomik disrefleksi>otonom_disrefleksi`;

const sade=s=>s.toLocaleLowerCase('tr').replace(/[ıİi̇]/g,'i').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/â/g,'a');
const kimlik=ad=>sade(ad).replace(/\(.*?\)/g,'').replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'').slice(0,40);
const oku=(metin,alan,sinif)=>metin.split('\n').map((x,i)=>{const[ad,konu='']=x.split('>');return{id:(alan==='romatoloji'?'r_':alan==='atlanmaz'?'a_':'')+kimlik(ad),ad,konu,alan,sira:i+1,sinif:sinif(i+1)}});
export const SINIFAD={P1:'İlk öğrenilecekler',P2:'Yaygın klinik hastalıklar',P3:'Klinik bilgiyi genişletme',P4:'İleri ve özel rehabilitasyon',R1:'Mutlaka bilinmeli',R2:'Üniversite hastanesi pratiği',R3:'Vaskülitler ve sistemik hastalıklar',R4:'Özel hastalıklar ve ayırıcı tanılar',A:'Atlanmaması gerekenler'};
export const GENEL=oku(G,'genel',n=>n<=20?'P1':n<=50?'P2':n<=100?'P3':'P4');
export const ROMATOLOJI=oku(R,'romatoloji',n=>n<=10?'R1':n<=20?'R2':n<=35?'R3':'R4');
export const ATLANMAZ=oku(A,'atlanmaz',()=>'A');
export const MUFREDAT=[...GENEL,...ROMATOLOJI];
/** Yazma ve çalışma sırası: önce atlanmazlar, sonra P1 ve R1 dönüşümlü, sonra P2/R2 … Aynı sınıf içinde listedeki sıra. */
export const ONCELIK=(()=>{const k=['1','2','3','4'].flatMap(n=>[...GENEL.filter(x=>x.sinif==='P'+n),...ROMATOLOJI.filter(x=>x.sinif==='R'+n)].sort((a,b)=>a.sira/(a.alan==='genel'?3:1)-b.sira/(b.alan==='genel'?3:1)));return[...ATLANMAZ,...k]})();
/** Konu kimliği → müfredattaki en iyi sınıfı (1–4) ve atlanmaz mı. */
export const KONUSINIF=(()=>{const o={};for(const x of MUFREDAT){if(!x.konu)continue;const p=+x.sinif[1];if(!o[x.konu]||p<o[x.konu].p)o[x.konu]={p,sinif:x.sinif,sira:x.sira}}for(const x of ATLANMAZ)if(x.konu)(o[x.konu]??={p:1,sinif:'A',sira:0}).acil=true;return o})();
/** Serbest yazılmış tanıyı müfredat satırına bağlar (tam ad ya da içerme); bulamazsa null. */
export function bul(tani){const s=sade(tani||'').trim();if(s.length<3)return null;const l=[...MUFREDAT,...ATLANMAZ];return l.find(x=>sade(x.ad)===s)||l.find(x=>sade(x.ad).replace(/\(.*?\)/g,'').trim()===s)||(s.length>=5?l.filter(x=>sade(x.ad).includes(s)).sort((a,b)=>a.ad.length-b.ad.length)[0]:null)||null}
