// Sakroiliak eklem mindmap'i (19.12.2026). Şema: data/mindmap.js başındaki açıklama. Sayılar yalnız uygulamanın kanit/kaynak alanlarındaki PubMed özetlerinden (data/kaynaklar.js).
// Harita noktaları: js/beden.js YER adları; satır sırası nokta numaralarıyla aynıdır.
export const MM={
  baslik:'Sakroiliak eklem muayenesi',alt:'Hızlı tekrar ve klinik Tipps',motto:'Tek test değil, küme konuşur.',
  dallar:[
   {ad:'Ağrının yerinden tanıya',renk:'#ff9b54',tur:'harita',
    satir:[{yer:'Kasık',tani:'SİE yansıyan ağrısı ya da kalça eklem içi',test:['faber','fadir'],nokta:'kasik'},
     {yer:'Simfiz, ön pelvis',tani:'Pelvik kuşak ağrısı (gebelik, doğum sonrası)',test:['aslr','Simfiz palpasyonu'],nokta:'pubis'},
     {yer:'Lateral kalça',tani:'Büyük trokanter ağrı sendromu (ayırıcı)',test:['trendelenburg','Dirençli abdüksiyon'],nokta:'kalca_yan'},
     {yer:'Gluteal, arka uyluk',tani:'SİE refere ağrısı · dizin altındaysa kökü ayır',test:['thigh_thrust','slr'],nokta:'gluteal'},
     {yer:'PSİS çevresi',tani:'Sakroiliak eklem ağrısı · sakroiliit',test:['Parmakla PSİS’i gösterme','uzun_dorsal','si_distraksiyon'],nokta:'si'}],
    tipp:['Hasta ağrıyı <b>tek parmakla PSİS’in hemen altında</b> gösteriyorsa SİE’yi düşün; bel orta hattında ağrı ve nörolojik bulgu varsa önce lomber kaynağı dışla.']},
   {ad:'Provokasyon: kuvvetin yönü',renk:'#b49cff',tur:'formul',
    satir:[{test:'si_distraksiyon',formul:['Sırtüstü','İki SİAS’a dışa-arkaya bası'],amac:'Ön SİE aralanır, ön bağlar gerilir'},
     {test:'thigh_thrust',formul:['Kalça fleksiyonu','Femur boyunca itme'],amac:'İlium arkaya, eklem makaslanır'},
     {test:'si_kompresyon',formul:['Yan yatış','İliak kanattan aşağı bası'],amac:'Ön eklem sıkışır, arka bağlar gerilir'},
     {test:'sakral_thrust',formul:['Yüzüstü','Sakrum ortasına dik bası'],amac:'Sakrum öne, iki SİE makaslanır'},
     {test:'gaenslen',formul:['Bir kalça fleksiyonda','Diğeri ekstansiyonda'],amac:'İliumlar ters yöne döner, eklem burulur'}],
    tipp:['Pozitif yanıt herhangi bir ağrı değil, <b>hastanın tanıdığı arka pelvik ağrıdır</b>.']},
   {ad:'Lomber mi, SİE mi, kalça mı?',renk:'#ff6fa3',tur:'liste',
    satir:[{test:'santralizasyon',hedef:'Ağrı tekrarlı hareketle bele çekiliyorsa lomber kaynak'},
     {test:'slr',hedef:'Dizin altına yayılan bacak ağrısı → kök'},
     {test:'Nörolojik tarama',hedef:'Defisit varsa önce kökü düşün'},
     {test:'fadir',hedef:'Kasık ağrısı → kalça eklem içi'},
     {test:'si_gillet',hedef:'Hareket asimetrisi; güvenirliği zayıf'}],
    tipp:['Gillet gibi <b>hareket palpasyon</b> testleri güvenilir değildir; kararı provokasyon kümesine ve öyküye dayandır.']}, // PMID 10029942, 33896601
   {ad:'Yük aktarımı · pelvik kuşak',renk:'#3fd0c9',tur:'akis',
    adim:[{ne:'aslr',bul:'Bacağı kaldırmada güçlük, ağırlık hissi'},{ne:'Pelvik kuşakla ASLR',bul:'Pelvis sıkılınca kolaylaşıyorsa yük aktarımı sorunu'},
     {ne:'thigh_thrust',bul:'Arka pelvik ağrı provokasyonu (P4)'},{ne:'uzun_dorsal',bul:'PSİS altında bağ hassasiyeti'}],
    tipp:['Doğum sonrası arka pelvik ağrıda ASLR duyarlılığı <b>0,87</b>, özgüllüğü <b>0,94</b>.'], // PMID 11413432 (Mens 2001; kanit: aslr)
    denklem:{arti:['Gebelik ya da doğum sonrası','ASLR pozitif','P4 pozitif'],sonuc:'Pelvik kuşak ağrısı'}},
   {ad:'Kırmızı bayrak · inflamatuvar',renk:'#ff8f7a',tur:'liste',
    satir:[{test:'Gece ağrısı, sabah tutukluğu',hedef:'İnflamatuvar sakroiliit → romatoloji'},
     {test:'Ateş, akut tek taraflı ağrı',hedef:'Septik sakroiliit → acil'},
     {test:'Osteoporoz, travmasız ağrı',hedef:'Sakral yetmezlik kırığı → görüntüleme'},
     {test:'Kanser öyküsü, kilo kaybı',hedef:'Metastaz → hekime yönlendir'}],
    tipp:['Genç hastada sinsi başlayan, egzersizle azalan, dinlenmeyle geçmeyen bel-kalça ağrısı → <b>aksiyel spondiloartrit</b>.']},
   {ad:'FABER · ağrının yeri',renk:'#f2c94c',tur:'kiyas',
    ust:'FABER = Fleksiyon · Abdüksiyon · Dış rotasyon',motto:'Test aynı; ayıran, ağrının yeri.',
    sol:{test:'faber',yer:'Kasık',suphe:'Kalça eklem içi patoloji'},sag:{test:'faber',yer:'Arka pelvis, PSİS çevresi',suphe:'SİE kaynaklı ağrı'},
    tipp:['FABER’de karşı pelvis sabit tutulduğu için kuvvet <b>SİE’ye de iletilir</b>; hastaya ağrıyı nerede hissettiğini mutlaka sor.']},
   {ad:'Laslett kümesi',renk:'#6cb8ff',tur:'sayac',esik:2, // 4 testten 2 pozitif: PMID 16038856 (Laslett 2005)
    satir:[{test:'si_distraksiyon',man:'İki SİAS’a bası'},{test:'thigh_thrust',man:'Femur üzerinden kuvvet'},{test:'si_kompresyon',man:'Yan yatışta pelvik kompresyon'},{test:'sakral_thrust',man:'Sakrum üzerinden kuvvet'}],
    tipp:['Dört testten <b>ikisinin pozitif</b> olması SİE ağrısı olasılığını artırır; <b>hepsi negatifse</b> SİE kaynağı büyük olasılıkla dışlanır.','Kümeden önce <b>lomber kaynağı</b> tekrarlı hareketle dışla.']}], // PMID 16038856, 12775204
  algoritma:{ad:'Poliklinik için hızlı muayene algoritması',adim:['Kırmızı bayrakları sorgula','Ağrıyı parmakla göstert','Lomber hareketler, tekrarlı hareket','Nörolojik tarama ve SLR','Kalça: FADIR ve FABER','SİE provokasyon kümesi','Gerekirse ASLR, uzun dorsal bağ','Bulguları sistematik kaydet'],yildiz:[6],uyari:[1]},
  not:{ad:'Örnek normal SİE muayene notu',metin:'Lomber hareketler tam ve ağrısız; tekrarlı hareketlerle belirti değişimi yok. Alt ekstremite nörolojik muayenesi doğal, SLR bilateral negatif. Kalça hareketleri tam, FADIR negatif; FABER’de arka pelvik ağrı yok. SİE distraksiyon, thigh thrust, kompresyon ve sakral thrust bilateral negatif. PSİS ve uzun dorsal bağ palpasyonu ağrısız.',dip:'Gerçek hastada yalnızca uyguladığın testleri kaydet.'},
  tekrar:{ad:'Özellikle tekrar et',kart:[
   {s:'Laslett kümesinde eşik nedir?',c:'Dört testten (distraksiyon, thigh thrust, kompresyon, sakral thrust) <b>en az ikisi</b> pozitif. Hepsi negatifse SİE ağrısı olasılığı belirgin düşer.'},
   {s:'FABER’de ağrı kasıktaysa ne düşünürsün?',c:'<b>Kalça eklem içi</b> patoloji. Ağrı arka pelviste, PSİS çevresindeyse → <b>SİE</b>.'},
   {s:'Gillet testi SİE tanısında güvenilir mi?',c:'Hayır. Hareket palpasyon testlerinin <b>güvenirliği zayıf</b>; karar provokasyon kümesi ve öyküyle verilir.'}]},
  son:'Temel sakroiliak eklem muayenesi tamamlandı.'};
