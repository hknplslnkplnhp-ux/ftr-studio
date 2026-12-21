// Görselli klinik kavram, patoloji, sendrom, tanı kümesi ve kırmızı bayrak sözlüğü (11 bölgenin tamamı + genel klinik güvenlik).
// Saf veri modülüdür (DOM'a dokunmaz); hem istemci popup motoru (js/kavram-popup.js) hem arama motoru hem de Node testleri içe aktarır.

export const KAVRAM_TUR={
 lezyon:{ad:'Patoloji · Lezyon',renk:'#c2185b'},
 sendrom:{ad:'Klinik Sendrom',renk:'#5a35b0'},
 kume:{ad:'Tanı Kümesi · Kural',renk:'#0b7285'},
 bayrak:{ad:'Kırmızı Bayrak · Acil',renk:'#c9420b'},
 ilke:{ad:'Ayırıcı Klinik İlke',renk:'#1c6b45'}
};

export const KAVRAM={
 // ==================== GENEL & GÜVENLİK ====================
 kirmizi_bayrak:{
  ad:'Kırmızı bayraklar (ciddi patoloji taraması)',
  en:'Red flags in musculoskeletal screening',
  bolge:'genel',tur:'bayrak',
  ozet:'Kas-iskelet ağrısı kılığında başvuran kırık, enfeksiyon, malignite, omurilik/kauda basısı veya vasküler acilleri provokasyon testlerinden ÖNCE yakalama taramasıdır.',
  mekanizma:'Mekanik olmayan doku yıkımı, tümör infiltrasyonu, septik eklem efüzyonu veya merkezi/otonom sinir basısı mekanik yüklenmeden bağımsız ilerler.',
  klinik:'Ateş + sıcak şiş eklem (septik artrit/bursit), kanser öyküsü + açıklanamayan kilo kaybı + dinlenmeyle geçmeyen gece ağrısı, majör travma/deformite, ilerleyici motor kayıp, eyer anestezisi veya mesane-barsak bozukluğu.',
  ayirici:'Mekanik ağrı belirli hareket ve pozisyonla değişir, dinlenme pozisyonu bulunur; ciddi patoloji ağrısı ise sıklıkla pozisyondan bağımsız ve ilerleyicidir.',
  goruntuleme:'Kırmızı bayrak pozitifliğinde beklemeden hedef görüntüleme (grafi, MRG, BT) ve laboratuvar (ESR, CRP, tam kan) için hekim/acil sevki gerekir.',
  yaklasim:'Zorlayıcı provokasyon testi ve manipülasyon yapılmaz; aciliyet derecesine göre aynı gün veya acil sevk edilir.',
  testler:['ottawa_ayak','hoffmann','sharp'],
  yapilar:['omurilik','dura_lomber'],
  gorsel:[
   {tur:'ozel',ad:'kirmizi_kalkan',yazi:'Beş temel kırmızı bayrak ekseni: kırık, enfeksiyon, malignite, nörolojik bası ve vasküler acil'},
   {tur:'radyo',vaka:'b4',idx:0,yazi:'Örnek kırmızı bayrak görüntülemesi: servikal MRG’de kanal darlığı ve omurilik basısı'}
  ],
  ara:['kırmızı bayraklar','kırmızı bayrak','ciddi patolojiyi','ciddi patoloji','septik artrit','septik bursit','malignite','spondilodiskit','kompartman sendromu']
 },

 kardiyak_yansiyan:{
  ad:'Kardiyak ve visseral yansıyan ağrı',
  en:'Cardiac & visceral referred pain',
  bolge:'omuz',tur:'bayrak',
  ozet:'Miyokard iskemisi, plevra/perikard veya diyafram irritasyonunun aynı omurilik segmentlerini (C3–C5 frenik, T1–T5 sempatik) paylaşması nedeniyle sol omuz, kol veya sırt ağrısı olarak hissedilmesidir.',
  mekanizma:'Visseral afferent lifler arka boynuzda somatik omuz ve göğüs duvarı nöronlarıyla yakınsar (konverjans-projeksiyon); beyin ağrıyı omuz/sırt derisinde algılar.',
  klinik:'Yürümek/merdiven çıkmak gibi eforla başlayan, dinlenince geçen sol omuz-kol-çene veya interskapular ağrı; nefes darlığı, terleme, bulantı eşlik edebilir. Omuz EHA ve dirençli manşet testleri normaldir.',
  ayirici:'Önemli tuzak: göğüs duvarı palpasyonu veya hareketin ağrıyı kısmen değiştirmesi visseral nedeni tek başına DIŞLAMAZ; efor-ağrı ilişkisi belirleyicidir.',
  goruntuleme:'Kas-iskelet görüntülemesi değil, acil EKG, troponin ve kardiyopulmoner değerlendirme önceliklidir.',
  yaklasim:'Muayeneyi uzatma; vital bulguları kontrol et ve acil kardiyak/tıbbi değerlendirmeye sevk et.',
  testler:['neer','torakal_pa'],
  yapilar:['torakal_kaburga','pektoral_sternal'],
  gorsel:[
   {tur:'ozel',ad:'kardiyak_refere',yazi:'Kalp (T1–T5) ve diyaframdan (C3–C5) sol omuz, iç kol ve interskapular bölgeye dermatomal yansıma'},
   {tur:'kare',test:'arc',adim:1,yazi:'Omuz hareketleri ve manşet gücü kardiyak yansıyan ağrıda tipik olarak normaldir'}
  ],
  ara:['kardiyak yansıyan ağrı','acil kardiyak değerlendirme','kardiyak değerlendirme','kardiyak iskemi','visseral nedeni dışlamaz','visseral neden']
 },

 // ==================== 1. OMUZ ====================
 bankart:{
  ad:'Bankart lezyonu (ve kemik Bankart)',
  en:'Bankart lesion & bony Bankart',
  bolge:'omuz',tur:'lezyon',
  ozet:'Travmatik ön-alt omuz çıkığında humerus başının glenoid ön-alt kenarına yüklenmesiyle ön-alt labrumun (saat 3–6) ve inferior glenohumeral bağ yapışmasının kopmasıdır.',
  mekanizma:'Abdüksiyon ve dış rotasyonda öne çıkan humerus başı glenoidin ön-alt dudağını sıyırır; kemik kenardan parça koparsa “kemik Bankart” adını alır ve eklem soketi sığlaşır.',
  klinik:'Genç hastada travmatik çıkık öyküsü, baş üstü/fırlatma pozisyonunda “omzum çıkacak” endişesi (Apprehension pozitif) ve humerus başı arkaya desteklenince rahatlama (Relocation pozitif).',
  ayirici:'Hill-Sachs lezyonu aynı çıkıkta humerus başı arka-dış yüzünde oluşan çökme kırığıdır; SLAP ise üst labrumun (saat 10–2) biseps ankraj yırtığıdır.',
  goruntuleme:'İki yönlü grafide (ön-arka + skapular Y/aksiller) kemik Bankart aranır; yumuşak doku labrum yırtığı için MR artrografi, glenoid kemik kaybı yüzdesi için BT altın standarttır.',
  yaklasim:'İlk çıkık sonrası skapular ve dinamik rotator manşet stabilizasyonu; genç/aktif hastada tekrarlayan instabilite veya >%15–20 glenoid kemik kaybında ortopedik cerrahi görüş (Bankart onarımı / Latarjet).',
  testler:['app','rel'],
  yapilar:['glenoid','humerus','subscapularis'],
  gorsel:[
   {tur:'ozel',ad:'bankart_hs',yazi:'Glenoid saat 3–6 ön-alt labrum kopması (Bankart) ve humerus başı arka-dış çökmesi (Hill-Sachs)'},
   {tur:'radyo',vaka:'o7',idx:2,yazi:'Redüksiyon sonrası gerçek omuz grafisi: ön-alt glenoidde Kemik Bankart ve üst-dışta Hill-Sachs işaretli'},
   {tur:'kare',test:'app',adim:2,yazi:'Apprehension testi: 90° abdüksiyon + dış rotasyonda ön kapsül-labrum yüklenir'}
  ],
  ara:['kemik bankart','bankart lezyonu','bankart']
 },

 hillsachs:{
  ad:'Hill-Sachs lezyonu',
  en:'Hill-Sachs impaction fracture',
  bolge:'omuz',tur:'lezyon',
  ozet:'Ön omuz çıkığı sırasında yumuşak süngerimsi humerus başının arka-dış (posterolateral) yüzünün sert ön glenoid kenarına çarparak çökmesidir.',
  mekanizma:'Humerus başı glenoidin önüne düştüğünde, başın posterosuperolateral korteksi glenoid ön dudağına saplanır ve kama biçimli bir kompresyon çentiği oluşur.',
  klinik:'Tek başına ağrıdan çok tekrarlayan ön instabiliteye eşlik eder; büyük defektler dış rotasyonda glenoid kenarına takılarak (“engaging Hill-Sachs”) yeniden çıkığı kolaylaştırır.',
  ayirici:'Bankart glenoid (yuva) tarafındaki ön-alt yırtıktır; Hill-Sachs humerus başı (top) tarafındaki arka-dış çökmedir.',
  goruntuleme:'İç rotasyonda çekilen ön-arka omuz grafisinde humerus başı üst-dış konturunda çentik; boyut ve “on-track / off-track” analizi için BT veya MRG.',
  yaklasim:'Küçük, takılmayan defektlerde dinamik stabilizasyon rehabilitasyonu; büyük/takılan defektlerde Bankart onarımına ek remplissage veya kemik blok cerrahisi.',
  testler:['app','rel'],
  yapilar:['humerus','glenoid'],
  gorsel:[
   {tur:'radyo',vaka:'o7',idx:0,yazi:'Redüksiyon sonrası ön-arka grafi: humerus başı üst-dış konturunda Hill-Sachs çökmesi'},
   {tur:'ozel',ad:'bankart_hs',yazi:'Çıkık anında glenoid ön kenarının humerus başı arka-dışında oluşturduğu kompresyon mekanizması'}
  ],
  ara:['hill-sachs lezyonu','hill-sachs defekti','hill-sachs çökmesi','hill-sachs']
 },

 slap:{
  ad:'SLAP lezyonu (üst labrum yırtığı)',
  en:'Superior Labrum Anterior to Posterior tear',
  bolge:'omuz',tur:'lezyon',
  ozet:'Glenoid üst labrumunun arkadan öne (saat 10–2) biseps uzun başı tendonu yapışma yeriyle (ankrajıyla) birlikte ayrılması veya yırtılmasıdır.',
  mekanizma:'Fırlatma sporcularında geç kurma fazında biseps tendonunun üst labrumu burarak geriye soyması (“peel-back”) veya açık el üzerine düşmede traksiyon/kompresyonla gelişir.',
  klinik:'Derin, yeri tam gösterilemeyen omuz ağrısı, baş üstü fırlatmada performans düşüşü, takılma/klik; sıklıkla manşet veya biseps tendinopatisi eşlik eder.',
  ayirici:'Tek bir fizik muayene testi SLAP tanısını kesinleştirmez; Yergason özgüllüğü yüksek (%95) ancak duyarlılığı düşüktür. 40 yaş üstünde dejeneratif labrum saçaklanması sık ve çoğu kez belirtisizdir.',
  goruntuleme:'MR artrografi (kontrastın üst labrum altına sızması); normal anatomik sublabral resesus ile karıştırılmamalıdır.',
  yaklasim:'İlk basamak skapular diskinezi düzeltimi, arka kapsül germe ve manşet güçlendirmedir; konservatif tedaviye yanıtsız genç sporcuda onarım veya biseps tenodezi düşünülür.',
  testler:['yergason','speed'],
  yapilar:['biseps_uzun','glenoid'],
  gorsel:[
   {tur:'ozel',ad:'slap',yazi:'Glenoid saat 10–2 üst labrum kuşağı ve biseps uzun başı ankrajında SLAP ayrılması'},
   {tur:'kare',test:'yergason',adim:2,yazi:'Yergason testi: dirençli supinasyonla biseps uzun başı ve üst labrum ankrajı yüklenir'}
  ],
  ara:['slap lezyonu','üst labrum yırtığı','slap']
 },

 anterior_instabilite:{
  ad:'Anterior omuz instabilitesi',
  en:'Anterior glenohumeral instability',
  bolge:'omuz',tur:'sendrom',
  ozet:'Ön kapsül-labrum kompleksinin yetersizliği nedeniyle humerus başının abdüksiyon ve dış rotasyonda glenoidin önüne-altına aşırı kayması ve çıkık endişesi yaratmasıdır.',
  mekanizma:'Statik kısıtlayıcılar (ön-alt labrum ve inferior glenohumeral bağ) gevşek veya yırtık olduğunda, kol 90° abdüksiyon ve dış rotasyona gidince humerus başı ön kapsüle yüklenir.',
  klinik:'Pozitiflik ölçütü yalnızca ağrı değil, hastanın yüzünde ve kas savunmasında beliren “şimdi çıkacak” ENDİŞESİdir (Farber 2006: endişe ölçütüyle Apprehension LR+ 20,2; Relocation LR+ 10,4).',
  ayirici:'Subakromiyal sıkışma da aynı pozisyonda arka-üst ağrı yapabilir; Relocation ile ağrının değil ENDİŞENİN azalması gerçek ön instabiliteyi ayırır.',
  goruntuleme:'Çıkık öyküsünde ön-arka + Y grafisi; tekrarlayan instabilitede MR artrografi (Bankart) ve kemik kaybı şüphesinde BT.',
  yaklasim:'Akut redüksiyon sonrası kontrollü mobilizasyon, propriosepsiyon, subskapularis ve skapula stabilizatör eğitimi; zorlu abdüksiyon + dış rotasyondan erken dönemde kaçınılır.',
  testler:['app','rel'],
  yapilar:['glenoid','humerus','subscapularis'],
  gorsel:[
   {tur:'lupa',ad:'on',k:0.95,o:{},yazi:'Üstten kesit: dış rotasyonda humerus başı öne kayarken ön kapsül hamak gibi gerilir'},
   {tur:'radyo',vaka:'o7',idx:1,yazi:'Ön-arka grafi: öne-alta omuz çıkığında humerus başı glenoid yuvasından ayrılmış'},
   {tur:'kare',test:'rel',adim:2,yazi:'Relocation testi: humerus başına arkaya destek verilince çıkık endişesi kaybolur'}
  ],
  ara:['anterior omuz instabilitesi','anterior instabilite','çıkacak hissi']
 },

 subakromiyal:{
  ad:'Subakromiyal ağrı sendromu (ve Michener kümesi)',
  en:'Subacromial pain syndrome / impingement cluster',
  bolge:'omuz',tur:'kume',
  ozet:'Akromiyon-korakoakromiyal ark ile humerus başı arasındaki dar aralıkta subakromiyal bursa ve rotator manşet tendonlarının mekanik/dejeneratif yüklenme tablosudur.',
  mekanizma:'Kol elevasyonunda özellikle 60°–120° arasında büyük tüberkül akromiyona yaklaşır; manşet yorgunluğu veya skapular diskinezi varsa bursa ve supraspinatus tendonu sıkışır.',
  klinik:'Ön-yan omuzda deltoid yapışma yerine yayılan, dirseğin altına inmeyen ağrı; yüksek rafa uzanma, saç tarama ve ağrılı omuz üzerine yatmada zorlanma.',
  ayirici:'Tek bir test tanı koydurmaz! Michener (2009) kümesi: Neer, Hawkins-Kennedy, Ağrılı Ark, Jobe ve Dirençli Dış Rotasyon testlerinden ≥3/5 pozitifliği olasılığı belirgin artırır (LR+ 2,93), <3/5 azaltır (LR− 0,34).',
  goruntuleme:'Travma veya belirgin güç kaybı yoksa ilk 6–12 hafta görüntüleme gerekmez; dirençli olguda dinamik USG veya MRG.',
  yaklasim:'Göreceli yük yönetimi, skapulotorasik motor kontrol ve ağrı-izlemli kademeli rotator manşet güçlendirme birinci basamak tedavidir.',
  testler:['hawkins','neer','arc','jobe','er'],
  yapilar:['tendon_ss','bursa','akromion','ca_ligament'],
  gorsel:[
   {tur:'lupa',ad:'sub',k:0.92,o:{},yazi:'Subakromiyal kesit: kol kalkarken akromiyon altında supraspinatus tendonu ve bursa sıkışır'},
   {tur:'radyo',vaka:'o1',idx:0,yazi:'Normal ön-arka omuz grafisinde korunmuş akromiyohumeral aralık (7–14 mm)'},
   {tur:'kare',test:'hawkins',adim:2,yazi:'Hawkins-Kennedy testi: 90° fleksiyonda pasif iç rotasyon büyük tüberkülü KA bağa yaklaştırır'}
  ],
  ara:['subakromiyal ağrı sendromu','subakromiyal ağrı / manşet','subakromiyal ağrı kümesi','subakromiyal sıkışma','subakromiyal ağrı','üçü veya fazlası pozitif','üç ya da fazlası','üçten azı']
 },

 manset_yirtigi:{
  ad:'Rotator manşet yırtığı (tam kat / parsiyel)',
  en:'Rotator cuff tear & Park triad',
  bolge:'omuz',tur:'lezyon',
  ozet:'Humerus başını glenoidde merkezleyen manşet tendonlarının (en sık supraspinatus) travmatik veya dejeneratif kısmi ya da tam kat kopmasıdır.',
  mekanizma:'Tendon bütünlüğü bozulduğunda deltoid kolu yukarı çekerken humerus başını aşağıda tutan kuvvet çifti zayıflar; aktif elevasyon düşer, pasif hareket açıklığı ise korunur.',
  klinik:'Yalnız ağrı daha çok tendinopatiyi, belirgin GÜÇSÜZLÜK ise yırtığı düşündürür. Park (2005) üçlüsü: Ağrılı Ark + Drop Arm + İnfraspinatus (dirençli DR) birlikte pozitifse tam kat yırtık olasılığı %91’e çıkar.',
  ayirici:'Donuk omuzda hem aktif hem pasif hareket kısıtlıdır; manşet yırtığında pasif hareket açıkken aktif güç kaybı vardır. C5 radikülopatisi ve aksiller/supraskapular sinir hasarı dışlanmalıdır.',
  goruntuleme:'USG ve MRG tam kat yırtığı yüksek doğrulukla gösterir; MRG ayrıca kas yağlı dejenerasyonunu (Goutallier) ve tendon retraksiyonunu ortaya koyar.',
  yaklasim:'Genç/travmatik akut tam kat yırtıkta erken ortopedik cerrahi görüş; dejeneratif ve kısmi yırtıklarda yapılandırılmış fizyoterapi ilk seçenektir.',
  testler:['drop','jobe','er','lift','belly'],
  yapilar:['supraspinatus','infraspinatus','subscapularis','teres_minor'],
  gorsel:[
   {tur:'radyo',vaka:'o3',idx:0,yazi:'Koronal yağ baskılı MRG: supraspinatus tendonunda sıvıyla dolmuş 2,4 cm tam kat yırtık boşluğu'},
   {tur:'lupa',ad:'kas',k:0.8,o:{yirtik:1,ad:'Supraspinatus'},yazi:'Tam kat yırtık mekanizması: ayrılan tendon uçları eksantrik frenlemeyi sürdüremez'},
   {tur:'radyo',vaka:'o3',idx:1,yazi:'Kronik büyük manşet yırtığı grafisi: humerus başı glenoid merkezinin üstüne kaymış'}
  ],
  ara:['rotator manşet yırtığı','manşet yırtığı','tam kat yırtık','büyük / tam kat yırtık','güçsüzlük','yalnız ağrı','aktif güç']
 },

 donuk_omuz:{
  ad:'Donuk omuz (adeziv kapsülit) ve kapsüler patern',
  en:'Frozen shoulder / adhesive capsulitis',
  bolge:'omuz',tur:'sendrom',
  ozet:'Glenohumeral eklem kapsülünün (özellikle korakohumeral bağ ve aksiller resesusun) sinovyal inflamasyonu ve fibrozisi sonucu hem aktif hem pasif hareketin küresel kısıtlanmasıdır.',
  mekanizma:'Kapsül kalınlaşıp büzüştüğü için mekanik engel oluşur; Cyriax kapsüler paternine göre en erken ve en belirgin kayıp PASİF DIŞ ROTASYONDA, ardından abdüksiyon ve iç rotasyondadır.',
  klinik:'40–65 yaş, diyabet ve tiroid hastalığıyla sık birliktelik; ağrılı donma → sertlik → çözülme evreleri. Ağrısız orta aralıkta izometrik dirençli manşet gücü genellikle NORMALDİR.',
  ayirici:'Pasif dış rotasyonu kısıtlayan tek diğer majör tablo glenohumeral artroz ve kilitli arka çıkıktır; bu nedenle donuk omuz tanısında normal ön-arka grafi şarttır.',
  goruntuleme:'Tanı kliniktir ve grafi karakteristik olarak NORMALDİR (artroz ve kalsifik tendiniti dışlar). MRG’de alt kapsül kalınlaşması görülür ama rutin istenmez.',
  yaklasim:'Evreye göre irritabilite uyumlu eğitim ve germe; yüksek irritabiliteli erken evrede eklem içi kortikosteroid enjeksiyonu ağrıyı hızla azaltır, düşük irritabilitede end-range mobilizasyon eklenir.',
  testler:['er','arc'],
  yapilar:['humerus','glenoid','subscapularis'],
  gorsel:[
   {tur:'radyo',vaka:'o2',idx:0,yazi:'Koronal MR artrografi: aksiller cepte (alt resesus) kalınlaşmış ve daralmış eklem kapsülü'},
   {tur:'ozel',ad:'kapsuler_patern',yazi:'Donuk omuz kapsüler paterni: Pasif Dış Rotasyon > Abdüksiyon > İç Rotasyon kısıtlılığı + normal grafi'}
  ],
  ara:['adeziv kapsülit','donuk omuzda','donuk omuz','kapsüler patern','kapsüler sorun','normal güçtedir']
 },

 kalsifik_tendinit:{
  ad:'Kalsifik tendinopati',
  en:'Calcific tendinopathy of rotator cuff',
  bolge:'omuz',tur:'lezyon',
  ozet:'Rotator manşet tendonları içinde (en sık supraspinatus yapışma yerinin 1–2 cm proksimalinde) kalsiyum hidroksiapatit kristallerinin birikmesi ve emilim evresinde akut şiddetli ağrı yapmasıdır.',
  mekanizma:'Hücresel metaplaziyle oluşan kalsiyum odağı, rezorpsiyon (emilim) evresinde vasküler proliferasyon ve subakromiyal bursaya açılmayla tendon içi basıncı dramatik artırır.',
  klinik:'Travma olmaksızın aniden başlayan, gece uyutmayan, kolu kımıldatmayı bile engelleyen çok şiddetli omuz ağrısı.',
  ayirici:'Akut şiddetli ağrı ve hareket kısıtlılığında ateş/kızarıklık varsa septik artrit mutlaka dışlanmalıdır.',
  goruntuleme:'Ön-arka omuz grafisinde büyük tüberkül üstünde yoğun kalsifik opasite; USG’de arkasında akustik gölge bırakan hiperekoik odak.',
  yaklasim:'Akut rezorptif alevlenmede antiinflamatuvar tedavi, subakromiyal enjeksiyon veya USG eşliğinde barbotaj/ESWT; sakin evrede manşet rehabilitasyonu.',
  testler:['arc','hawkins'],
  yapilar:['supraspinatus','bursa'],
  gorsel:[
   {tur:'radyo',vaka:'o4',idx:0,yazi:'Ön-arka omuz grafisi: büyük tüberkül üstünde supraspinatus konumunda belirgin kalsifik birikim'},
   {tur:'anatomi',yapi:'supraspinatus',yazi:'Kalsifik odakların en sık yerleştiği supraspinatus kası ve tendonu'}
  ],
  ara:['kalsifik tendinopati','kalsifik tendinit','kalsifik birikim','kalsifikasyon']
 },

 omartroz:{
  ad:'Glenohumeral artroz (omartroz)',
  en:'Glenohumeral osteoarthritis',
  bolge:'omuz',tur:'lezyon',
  ozet:'Glenohumeral eklem kıkırdağının ilerleyici kaybı, eklem aralığı daralması, subkondral skleroz ve humerus başı alt kenarında osteofit (“keçi sakalı”) oluşumudur.',
  mekanizma:'Kıkırdak kaybı ve kapsül sertleşmesi aktif ve pasif hareketi birlikte kısıtlar; özellikle arka glenoid aşınması ve pasif dış rotasyon kaybı belirgindir.',
  klinik:'İleri yaş, derin eklem ağrısı, hareketle kaba krepitasyon ve donuk omuza benzeyen aktif = pasif kısıtlılık.',
  ayirici:'Donuk omuzla klinikte çok karışır: ikisinde de pasif dış rotasyon kaybolur; ayırımı YALNIZCA ön-arka grafi (donuk omuzda normal, artrozda daralmış + osteofitli) kesinleştirir.',
  goruntuleme:'Gerçek ön-arka (Grashey) ve aksiller grafi eklem daralmasını ve alt osteofiti net gösterir.',
  yaklasim:'Eklem koruma, ağrısız aralıkta mobilite ve çevresel kas güçlendirme; ileri evre dirençli ağrıda omuz artroplastisi.',
  testler:['er','arc'],
  yapilar:['humerus','glenoid'],
  gorsel:[
   {tur:'radyo',vaka:'o8',idx:0,yazi:'Ön-arka omuz grafisi: daralmış glenohumeral aralık ve humerus başı alt kenarında büyük osteofit'},
   {tur:'ozel',ad:'kapsuler_patern',yazi:'Aktif ve pasif eşit kısıtlılıkta donuk omuz ile artrozu ayıran anahtar: direkt grafi'}
  ],
  ara:['glenohumeral artroz','manşet artropatisi','omartroz']
 },

 ak_patoloji:{
  ad:'Akromiyoklaviküler (AK) eklem patolojisi',
  en:'Acromioclavicular joint pathology',
  bolge:'omuz',tur:'lezyon',
  ozet:'Klavikula distal ucu ile akromiyon arasındaki küçük eklemin dejeneratif artrozu, ağırlık sporcularında osteolizi veya omuz üstüne düşme sonrası bağ ayrılmasıdır.',
  mekanizma:'Kol göğüs önünden karşı omuza götürüldüğünde (horizontal addüksiyon) veya 160°–180° tam elevasyon sonunda akromiyon klavikulaya basarak eklem diskini sıkıştırır.',
  klinik:'Hasta ağrıyı omuz tepesinde TEK PARMAKLA (parmak işareti) gösterir; emniyet kemeri takma veya karşı omuza uzanmada tepe ağrısı (Cross-Arm testi pozitif).',
  ayirici:'Subakromiyal ağrı deltoid dış yüzüne yayılır ve 60°–120° orta arkta belirgindir; AK ağrısı tam eklem üstünde noktasaldır ve 160°–180° yüksek arkta artar.',
  goruntuleme:'Standart ön-arka ve 10°–15° sefalik açılı Zanca grafisi; belirtisiz kişilerde de AK artrozu sık olduğundan mutlaka klinikle eşleştirilir.',
  yaklasim:'Horizontal addüksiyon ve ağır bench-press yüklerinin modifikasyonu, skapular kontrol; dirençli olguda lokal enjeksiyon.',
  testler:['cross','arc'],
  yapilar:['ac_ligament','clavicula','akromion'],
  gorsel:[
   {tur:'lupa',ad:'ak',k:0.9,o:{},yazi:'Üstten AK eklem kesiti: horizontal addüksiyonda klavikula ile akromiyon arasında eklem diski sıkışır'},
   {tur:'kare',test:'cross',adim:2,yazi:'Cross-Arm (çapraz addüksiyon) testi: yalnız AK eklem üzerindeki tanıdık ağrı pozitiftir'}
  ],
  ara:['akromiyoklaviküler eklem','distal klavikula osteolizi','ak eklem ağrısı','ak artroz','ak ayrılma','hastanın tanıdığı ağrının yeri']
 },

 biseps_tendinopati:{
  ad:'Biseps uzun başı tendinopatisi ve oluk instabilitesi',
  en:'Long head of biceps tendinopathy & pulley lesion',
  bolge:'omuz',tur:'lezyon',
  ozet:'Bisipital oluk içinde seyreden biseps uzun başı tendonunun tenosinoviti, dejenerasyonu veya biseps makarası (subskapularis/transvers bağ) hasarıyla oluktan mediale atlamasıdır.',
  mekanizma:'Biseps uzun başı eklem içinden çıkıp tüberküller arası oluğa keskin açıyla döner; makara sistemi yırtıldığında dış-iç rotasyonda tendon oluk kenarından atlar.',
  klinik:'Ön omuzda bisipital oluk üzerinde derin ağrı, dış rotasyonda kolla birlikte kayan hassasiyet, bazen atlama kliği; tam kopmada kol ortasında “Popeye” kas şişliği.',
  ayirici:'İzole biseps tendinopatisi nadirdir; çoğunlukla supraspinatus veya özellikle SUBSKAPULARİS yırtığına eşlik eder (makara komşuluğu nedeniyle Belly-Press/Lift-off mutlaka bakılır).',
  goruntuleme:'Dinamik USG tendon kılıfı sıvısını ve rotasyonla oluktan subluksasyonu gerçek zamanlı gösterir.',
  yaklasim:'Eksantrik yük kontrolü, eşlik eden manşet rehabilitasyonu; kılıf içi USG eşliğinde enjeksiyon veya cerrahi tenotomi/tenodez.',
  testler:['speed','yergason','belly'],
  yapilar:['biseps_uzun','subscapularis'],
  gorsel:[
   {tur:'lupa',ad:'oluk',k:0.9,o:{atla:1},yazi:'Bisipital oluk kesiti: gevşeyen transvers bağ/makara altında biseps uzun başı oluktan atlar'},
   {tur:'anatomi',yapi:'biseps_uzun',yazi:'Biseps brakii: uzun baş tüberküller arası oluktan geçerek üst glenoide tutunur'}
  ],
  ara:['biseps makarası','popeye','bisipital oluk']
 },

 // ==================== 2. SERVİKAL ====================
 servikal_radikulopati:{
  ad:'Servikal radikülopati (ve Wainner 4’lü kümesi)',
  en:'Cervical radiculopathy & Wainner cluster',
  bolge:'servikal',tur:'kume',
  ozet:'Servikal sinir kökünün intervertebral foramende disk fıtığı veya unkovertebral/faset osteofitiyle sıkışması ve enflamasyonu sonucu kola yayılan dermatomal ağrı ve alt motor nöron bulgularıdır.',
  mekanizma:'C5–C6 diski C6 kökünü, C6–C7 diski C7 kökünü sıkıştırır. Ekstansiyon ve aynı yana eğilme forameni daraltırken (Spurling), distraksiyon ve elin baş üstüne konması (Bakody) kök gerginliğini azaltır.',
  klinik:'Dirseğin altına inen keskin/elektrikleyici kol ağrısı, dermatomal uyuşma, miyotomal güçsüzlük ve ilgili derin tendon refleksinde AZALMA. Wainner (2003) 4’lü kümesi: Spurling + Distraksiyon + ULTT1 + etkilenen yana <60° rotasyon birlikte pozitifse LR+ 30,3! ULTT1 negatifliği dışlamada en güçlü tek testtir.',
  ayirici:'Omuz patolojisinde ağrı genellikle dirsek üstünde kalır ve omuz hareketiyle değişir; servikal miyelopatide ise refleksler ARTAR ve iki elde beceriksizlik/yürüyüş bozukluğu vardır.',
  goruntuleme:'İlerleyici motor kayıp yoksa ilk 4–6 hafta zorunlu değildir; motor defisitte veya dirençli ağrıda servikal MRG (foraminal basının klinik düzeyle uyumu şarttır).',
  yaklasim:'Sinir kökünü açan pozisyonlama, aralıklı servikal traksiyon, torakal mobilizasyon, nazik nörodinamik kaydırma ve derin boyun fleksör eğitimi; ilerleyici motor kayıpta cerrahi görüş.',
  testler:['spurling','distraksiyon','ultt','bakody'],
  yapilar:['kok_servikal','foramen','disk_servikal'],
  gorsel:[
   {tur:'sema',ad:'foramen',durum:{k:1,fitik:1},vurgu:['fitik','kok','foramen'],yazi:'Spurling mekanizması: ekstansiyon ve yana eğilmeyle daralan foramende fıtık sinir kökünü sıkıştırır'},
   {tur:'radyo',vaka:'b3',idx:0,yazi:'Sagittal T2 servikal MRG: C6–C7 düzeyinde arka disk çıkıntısı (C7 kök düzeyi)'}
  ],
  ara:['servikal radikülopati','radikülopati kümesi','servikal kök','birlikte pozitifse','ultt negatifse','etkilenen yana kısıtlı rotasyon','boyun hareketiyle','karşı yana boyun eğilmesiyle artıyorsa']
 },

 servikal_miyelopati:{
  ad:'Dejeneratif servikal miyelopati (ve Cook kümesi)',
  en:'Degenerative cervical myelopathy',
  bolge:'servikal',tur:'bayrak',
  ozet:'Spinal kanal darlığı (disk-osteofit kompleksi, ossifiye arka uzun bağ, hipertrofik lig. flavum) nedeniyle servikal OMURİLİĞİN doğrudan bası altında kalmasıdır.',
  mekanizma:'Kord basısı ve iskemisi inen kortikospinal frenleyici yolakları ve arka kordon propriosepsiyonunu bozarak üst motor nöron (ÜMN) bulguları doğurur.',
  klinik:'Düğme ilikleme/yazı yazma gibi ince el becerilerinde bozulma, geniş tabanlı dengesiz yürüyüş, hiperrefleksi, Hoffmann ve Babinski pozitifliği, boyun fleksiyonunda sırta elektriklenme (Lhermitte). Cook kümesi (yürüyüş bozukluğu, Hoffmann, ters supinator, Babinski, yaş >45): ≥3/5 pozitifliği miyelopati olasılığını belirgin artırır.',
  ayirici:'Radikülopatide tek kök düzeyinde refleks AZALIR (alt motor nöron); miyelopatide bası altındaki refleksler ARTAR (üst motor nöron) ve alt ekstremite yürüyüşü de etkilenir.',
  goruntuleme:'Öncelikli servikal MRG: omurilik çevresi parlak BOS halkasının silinmesi ve kord içinde T2 hiperintens sinyal (miyelomalazi).',
  yaklasim:'Servikal manipülasyon ve zorlu traksiyon/ekstansiyon KESİNLİKLE KONTRENDİKEDİR; beyin ve sinir cerrahisi değerlendirmesine gecikmeden sevk edilir.',
  testler:['hoffmann','lhermitte'],
  yapilar:['omurilik','disk_servikal'],
  gorsel:[
   {tur:'radyo',vaka:'b4',idx:0,yazi:'Sagittal T2 MRG: servikal kanalda belirgin daralma, omurilik çevresi BOS silinmiş'},
   {tur:'sema',ad:'kord',durum:{fl:0.4,bs:1,ark:1,fren:0},vurgu:['kord','lezyon'],yazi:'Omurilik basısında üst merkez frenlemesi kalkar; patolojik refleksler (Hoffmann/Babinski) ortaya çıkar'}
  ],
  ara:['dejeneratif servikal miyelopati','servikal miyelopati','miyelopati kümesi','miyelopati','mrg ve cerrahi değerlendirme','üst motor nöron']
 },

 servikojenik_bas_agrisi:{
  ad:'Servikojenik baş ağrısı',
  en:'Cervicogenic headache',
  bolge:'servikal',tur:'sendrom',
  ozet:'Üst servikal yapıların (C0–C3 eklemleri, diskleri, bağları ve kasları) nosiseptif uyarısının trigeminoservikal çekirdek üzerinden başa tek taraflı yansımasıdır.',
  mekanizma:'C1–C3 spinal sinir afferentleri beyin sapındaki trigeminoservikal nukleusta trigeminal liflerle yakınsar; boyun rotasyonunun %50’sini sağlayan C1–C2 segmenti kısıtlanır.',
  klinik:'Boyundan başlayıp tek taraflı oksipital-temporal-frontal bölgeye yayılan, taraf değiştirmeyen, boyun hareketi veya uzun süreli sabit postürle tetiklenen ağrı. Fleksiyon-Rotasyon Testinde (FRT) ağrılı tarafa dönüş <32°–33° kısıtlıdır; CCFT’de derin boyun fleksör dayanıklılığı düşüktür.',
  ayirici:'Migrende zonklayıcı karakter, bulantı ve fotofobi/fonofobi ön plandadır ve taraf değiştirebilir; yeni şiddetli ağrıda vasküler diseksiyon ve >50 yaşta temporal arterit dışlanmalıdır.',
  goruntuleme:'Kırmızı bayrak yoksa tanı kliniktir; görüntüleme rutin gerekmez.',
  yaklasim:'Üst servikal (C1–C2) nazik eklem mobilizasyonu ve basınç biyofeedback eşliğinde derin boyun fleksörü (longus colli/capitis) motor kontrol eğitimi en yüksek kanıta sahiptir.',
  testler:['frt','ccft'],
  yapilar:['atlas','dens','longus'],
  gorsel:[
   {tur:'sema',ad:'c1c2',durum:{d:28,kilit:1,kisit:1},vurgu:['atlas','dens'],yazi:'FRT: tam fleksiyonda alt boyun kilitlenir; C1–C2 halkasının etkilenen yana dönüşü (<32°) kısıtlıdır'},
   {tur:'sema',ad:'dbf',durum:{mm:26,nod:0.7,scm:0.2},vurgu:['longus','yastik'],yazi:'CCFT: yüzeysel SCM devreye girmeden derin boyun fleksörlerinin kademeli dayanıklılığı ölçülür'}
  ],
  ara:['servikojenik baş ağrısı']
 },

 torasik_cikis:{
  ad:'Torasik çıkış sendromu (TÇS)',
  en:'Thoracic outlet syndrome (TOS)',
  bolge:'servikal',tur:'sendrom',
  ozet:'Brakiyal pleksus (nörojenik %90+), subklavian arter veya subklavian venin skalen üçgen, kostoklaviküler aralık ya da pektoralis minör altında sıkışmasıdır.',
  mekanizma:'1. kaburga, klavikula, ön/orta skalen kaslar veya servikal kot nörovasküler demeti özellikle baş üstü kol aktivitelerinde ve omuz çöküklüğünde daraltır.',
  klinik:'Kolu yukarı kaldırarak çalışırken (saç kurutma, raf dizme) başlayan kol yorgunluğu, ağırlık hissi ve çoğunlukla C8–T1/ulnar kenara yayılan parestezi (Roos pozitif); vasküler tipte soğukluk, solukluk veya eforla kol şişliği.',
  ayirici:'Adson nabız kaybı sağlıklı bireylerde de sık yanlış pozitif verir; tanı tek nabız testine değil, yakınmaların Roos ile tıpatıp üretilmesine ve servikal radikülopati/karpal-kubital tünelin dışlanmasına dayanır.',
  goruntuleme:'Servikal kot için boyun grafisi; vasküler TÇS şüphesinde Doppler USG / BT-MR anjiyografi.',
  yaklasim:'Postüral düzeltim, skapular elevatör/serratus güçlendirme, skalen ve pektoralis minör esnekliği, 1. kaburga mobilizasyonu; akut arter/ven trombozunda acil vasküler cerrahi.',
  testler:['roos','adson'],
  yapilar:['skalen_on','skalen_orta','pleksus','a_subclavia','kot1'],
  gorsel:[
   {tur:'sema',ad:'skalen',durum:{d:0.9,kol:1,nb:0.35},vurgu:['skalen_on','skalen_orta','pleksus','a_subclavia'],yazi:'Skalen üçgen daralması: 1. kaburga üstünde brakiyal pleksus ve a. subclavia sıkışır'},
   {tur:'kare',test:'roos',adim:2,yazi:'Roos (EAST) testi: kollar baş üstünde aç-kapa yapılırken hastanın tanıdık ağırlık ve uyuşması aranır'}
  ],
  ara:['torasik çıkış sendromu','torasik çıkış','yanlış pozitiflik']
 },

 atlantoaksiyel_instabilite:{
  ad:'Atlantoaksiyel instabilite (C1–C2)',
  en:'Atlantoaxial instability',
  bolge:'servikal',tur:'bayrak',
  ozet:'Densi atlasın ön kemerine kilitleyen transvers atlas bağının gevşemesi veya yırtılması sonucu boyun fleksiyonunda C1’in öne kayarak üst servikal omuriliği sıkıştırma riskidir.',
  mekanizma:'Romatoid artrit pannusu, Down sendromu bağ gevşekliği, ankilozan spondilit, üst solunum yolu enfeksiyonu (Grisel) veya travma transvers bağı zayıflatır; ön atlantodental aralık (ADI >3 mm) açılır.',
  klinik:'Üst boyun-oksiput ağrısı, başı taşıyamama hissi, öne eğilince boğazda yumru veya dört ekstremiteye yayılan elektriklenme/uyuşma.',
  ayirici:'Sharp-Purser testi tanımlanmış olsa da duyarlılığı düşüktür ve omuriliğe ZARAR VEREBİLİR; yüksek riskli hastada klinik provokasyon yerine görüntüleme önceliklidir.',
  goruntuleme:'Kontrollü yan fleksiyon-ekstansiyon grafisi (ADI >3 mm), ince kesit BT ve omurilik için MRG.',
  yaklasim:'Üst servikal mobilizasyon, manipülasyon ve FRT/fleksiyon germe KESİNLİKLE KONTRENDİKEDİR; boyunlukla koruyup beyin cerrahisine sevk et.',
  testler:['sharp'],
  yapilar:['atlas','dens','lig_trans','omurilik'],
  gorsel:[
   {tur:'sema',ad:'dens',durum:{kay:1},vurgu:['atlas','dens','lig_trans','kord'],yazi:'Transvers bağ yetmezliğinde C1 halkası öne kayar (ADI açılır) ve dens omuriliğe yaklaşır'},
   {tur:'kare',test:'sharp',adim:1,yazi:'Sharp-Purser yüksek riskli hastada tehlikelidir; şüphede görüntüleme öne alınır'}
  ],
  ara:['atlantoaksiyel instabilite','zarar verebilir']
 },

 vbi_iskemi:{
  ad:'Servikal arter diseksiyonu / VBY (5D-3N)',
  en:'Cervical arterial dysfunction / VBI',
  bolge:'servikal',tur:'bayrak',
  ozet:'Vertebral veya internal karotis arter diseksiyonu/yetmezliğinin boyun-ense ağrısıyla başlayıp beyin sapı iskemisine (arka sistem inmesine) ilerleyebilen acil tablosudur.',
  mekanizma:'C6–C1 transvers foramenlerinden kıvrılarak geçen vertebral arterin intima yırtığı mural trombüs oluşturur; servikal manipülasyon emboliyi tetikleyebilir.',
  klinik:'Alışılmadık yeni tek taraflı keskin boyun/oksiput ağrısı + 5D-3N bulguları: baş dönmesi (Dizziness), çift görme (Diplopia), konuşma bozukluğu (Dysarthria), yutma güçlüğü (Dysphagia), düşme atağı (Drop attack), bulantı (Nausea), Nistagmus, yüz/ağız çevresi Uyuşma (Numbness).',
  ayirici:'Erken dönemde yalnızca boyun-baş ağrısı olabilir; kraniyal sinir taraması ve kan basıncı/vasküler öykü manuel tedaviden önce mutlaka sorgulanır.',
  goruntuleme:'Acil BT/MR anjiyografi ve beyin difüzyon MRG.',
  yaklasim:'MANİPÜLASYON VE ZORLU BOYUN TESTİ YOK; acil servise aynı anda sevk.',
  testler:['hit'],
  yapilar:['atlas','a_subclavia'],
  gorsel:[
   {tur:'ozel',ad:'vbi_arter',yazi:'Servikal transvers foramenlerde vertebral arter seyri ve 5D-3N beyin sapı uyarı bulguları'}
  ],
  ara:['manipülasyon yok, sevk','servikal arter','çift görme','yutma / konuşma güçlüğü']
 },

 servikal_spondiloz:{
  ad:'Servikal spondiloz, faset, whiplash ve miyofasiyal ağrı',
  en:'Cervical spondylosis, facet, WAD & myofascial pain',
  bolge:'servikal',tur:'lezyon',
  ozet:'Servikal disk/faset dejenerasyonu, ivmelenme-yavaşlama (whiplash / WAD) yumuşak doku zorlanması veya üst trapez/levator skapula miyofasiyal tetik noktalarına bağlı nörolojik kayıpsız mekanik boyun ağrısıdır.',
  mekanizma:'Ekstansiyon ve aynı yana rotasyonda arka faset eklemleri yüklenir; whiplash ve ekran başı postürde derin boyun fleksörleri inhibe olurken yüzeysel kaslarda (SCM, üst trapez) koruyucu gerginlik ve tetik nokta gelişir.',
  klinik:'Boyun hareketiyle artan lokal/paravertebral tutukluk ve omuz kuşağına yansıyan ağrı; nörolojik muayene (duyu, miyotom, refleks) normaldir. Whiplash’te Kanada C-Omurga kuralıyla önce kırık dışlanır.',
  ayirici:'40 yaş üstü belirtisiz bireylerin büyük bölümünde grafide spondiloz ve lordoz düzleşmesi görülür; tek başına yaralanma kanıtı değildir.',
  goruntuleme:'Kanada C-Omurga kuralı negatif ve nörolojik kayıp yoksa görüntüleme gerekmez.',
  yaklasim:'Uzun boyunluk kullanımından kaçınma, erken aktif hareket, derin boyun fleksör (CCFT) ve skapular dayanıklılık egzersizleri.',
  testler:['ccft','spurling'],
  yapilar:['faset_servikal','disk_servikal','longus','trapez_ust'],
  gorsel:[
   {tur:'radyo',vaka:'b8',idx:0,yazi:'Yan servikal grafide disk aralıklarında daralma, osteofitler ve lordoz kaybı (spondiloz)'},
   {tur:'radyo',vaka:'b6',idx:0,yazi:'Whiplash sonrası yan servikal grafide lordoz düzleşmesi: dört hiza çizgisi korunmuş'}
  ],
  ara:['mekanik boyun ağrısı, faset','mekanik boyun ağrısı','servikal spondiloz','spondiloz','whiplash','miyofasiyal ağrı sendromu','tetik nokta']
 },

 // ==================== 3. BAŞ · VESTİBÜLER & TME ====================
 bppv:{
  ad:'BPPV (Benign Paroksismal Pozisyonel Vertigo)',
  en:'Benign paroxysmal positional vertigo',
  bolge:'bas',tur:'sendrom',
  ozet:'Utrikülden kopan kalsiyum karbonat kristallerinin (otokonya) yarım daire kanallarına (en sık %85 arka kanal, ikinci sık yatay kanal) kaçarak baş hareketiyle saniyelik baş dönmesi üretmesidir.',
  mekanizma:'Baş yer çekimine göre konum değiştirdiğinde kanaldaki otokonyalar endolenfi sürükleyip kupulayı saptırır; kısa gecikmeyle (2–15 sn) nistagmus başlar ve <60 saniyede yorulur.',
  klinik:'Yatakta dönerken, yatıp kalkarken veya yukarı bakarken tetiklenen SANİYELİK dönme. Arka kanalda (Dix-Hallpike) yukarı vuran + torsiyonel nistagmus; yatay kanalda (Supin Roll) başın çevrildiği iki yönde de yatay yön değiştiren nistagmus görülür.',
  ayirici:'Günlerce kesintisiz süren spontan vertigoda BPPV değil akut vestibüler sendrom (vestibüler nörit ↔ inme) düşünülür; BPPV’de işitme kaybı veya nörolojik defisit olmaz.',
  goruntuleme:'Tipik pozisyonel nistagmus saptandığında beyin görüntülemesi gerekmez; atipik/yorulmayan aşağı vuran nistagmusta merkezi lezyon için MRG istenir.',
  yaklasim:'İlaç değil kanal yeniden konumlandırma manevrası küratiftir: arka kanalda Epley (veya Semont), yatay kanalda Barbecue/Gufoni manevrası.',
  testler:['dix_hallpike','supin_roll'],
  yapilar:['bas_kanal_post','bas_kanal_lat'],
  gorsel:[
   {tur:'sema',ad:'bas_kanal',durum:{aci:1,oto:1,nis:1},vurgu:['kanal','oto'],yazi:'Dix-Hallpike pozisyonunda arka yarım daire kanalında kayan otokonyalar ve karakteristik nistagmus'},
   {tur:'kare',test:'dix_hallpike',adim:2,yazi:'Dix-Hallpike testi: baş 45° yana çevrilip ~20° baş sarkıtılarak arka kanal yer çekimi düzlemine alınır'}
  ],
  ara:['arka kanal bppv','yatay kanal bppv','bppv','süre ve tetikleyici','yukarı vuran + torsiyonel','yukarı vuran ve alttaki kulağa dönen','yan yatış testi']
 },

 vestibuler_norit_inme:{
  ad:'Akut vestibüler sendrom ve HINTS protokolü (Nörit ↔ İnme)',
  en:'Acute vestibular syndrome & HINTS exam',
  bolge:'bas',tur:'bayrak',
  ozet:'Saatler-günler boyu kesintisiz süren akut vertigo, bulantı ve spontan nistagmusta periferik vestibüler nörit ile hayatı tehdit eden arka sistem (beyin sapı/serebellum) inmesini yatak başında ayırma protokolüdür.',
  mekanizma:'Periferik vestibüler sinir hasarında vestibülo-oküler refleks (VOR) bozulur ve hızlı baş itişinde göz hedeften kayıp düzeltici sakkad yapar; serebellar/beyin sapı inmesinde VOR yolu sağlam kalabileceği için HIT yanıltıcı biçimde NORMAL çıkabilir!',
  klinik:'HINTS üçlüsü (yalnız AKUT SÜREKLİ vertigo + spontan nistagmusta uygulanır!): (1) Head Impulse NORMAL olması, (2) Bakış yönüne göre yön değiştiren Nistagmus, (3) Test of Skew’da dikey kayma. Bu üç merkezi bulgudan BİRİ BİLE varsa inme kabul edilir (ilk 48 saatte erken difüzyon MRG’den bile duyarlı: %100 duyarlılık, %96 özgüllük!).',
  ayirici:'Düzeltici sakkad (anormal HIT) + tek yönlü nistagmus + skew yokluğu periferik vestibüler nörit lehinedir; buna yeni tek taraflı işitme kaybı eklenirse AICA inmesi yine dışlanmalıdır.',
  goruntuleme:'Merkezi HINTS bulgusunda veya nörolojik defisitte acil inme protokolü (BT + difüzyon MRG).',
  yaklasim:'Merkezi HINTS pozitifliğinde saniye kaybetmeden acil inme merkezine sevk; periferik vestibüler nöritte erken vestibüler rehabilitasyon (VOR adaptasyon egzersizleri).',
  testler:['hit'],
  yapilar:['bas_vestibuler_sinir'],
  gorsel:[
   {tur:'sema',ad:'bas_vor',durum:{itis:1,kay:1,sak:1},vurgu:['vor','goz'],yazi:'Baş itiş (HIT) mekanizması: periferik kayıpta düzeltici sakkad görülür; akut sürekli vertigoda NORMAL HIT merkezi inme uyarısıdır!'},
   {tur:'kare',test:'hit',adim:2,yazi:'Head Impulse Testi: hasta hekimin burnuna odaklanırken küçük (10°–15°) ve hızlı baş itişi uygulanır'}
  ],
  ara:['vestibüler nörit ↔ inme','vestibüler nörit','akut vestibüler sendrom','hints','düzeltici sakkad','skew deviasyonu']
 },

 servikojenik_bas_donmesi:{
  ad:'Servikojenik baş dönmesi',
  en:'Cervicogenic dizziness',
  bolge:'bas',tur:'sendrom',
  ozet:'Üst boyun derin kas iğciklerinden gelen hatalı proprioseptif girdinin görsel ve vestibüler sistemle uyuşmaması sonucu gelişen dengesizlik ve sersemlik tablosudur.',
  mekanizma:'Whiplash travması veya kronik servikal disfonksiyon boyun mekanoreseptörlerini bozar; baş sabitken gövde döndürüldüğünde (SPNT) pürüzsüz göz takibi bozulur.',
  klinik:'Gerçek oda dönmesinden (vertigo) çok boyun ağrısı ve boyun hareketine eşlik eden “sarhoşluk / yer kayması / sersemlik” hissi.',
  ayirici:'Bir DIŞLAMA TANISIDIR: önce vasküler nedenler (VBY/inme), BPPV (Dix-Hallpike) ve periferik vestibüler kayıp (HIT) dışlanmalıdır.',
  goruntuleme:'Travma veya nörolojik bulgu yoksa rutin görüntüleme gerekmez.',
  yaklasim:'Servikal eklem konum duyusu (lazerle hedef takibi), derin boyun fleksör eğitimi, manuel terapi ve bakış stabilizasyonu egzersizleri.',
  testler:['spnt','dix_hallpike'],
  yapilar:['bas_suboksipital','longus'],
  gorsel:[
   {tur:'sema',ad:'bas_vor',durum:{gov:1,takip:1},vurgu:['goz'],yazi:'SPNT: baş sabit tutulup gövde 45° döndürüldüğünde servikal proprioseptif bozukluk göz takibini bozar'},
   {tur:'kare',test:'spnt',adim:2,yazi:'Düz Takip Boyun Torsiyon Testi (SPNT): nötr ve gövde torsiyonundaki göz takibi karşılaştırılır'}
  ],
  ara:['servikojenik baş dönmesi','dışlama tanısıdır']
 },

 tme_disk:{
  ad:'TME disk yer değiştirmesi ve kapalı kilit',
  en:'TMJ disc displacement & closed lock',
  bolge:'bas',tur:'lezyon',
  ozet:'Temporomandibular eklem diskinin kondilin önüne kaymasıdır; ağız açılırken kondil diskin üstüne atlayabiliyorsa “redüksiyonlu (klik)”, diskin arkasında takılıp kalıyorsa “redüksiyonsuz (kapalı kilit)” oluşur.',
  mekanizma:'Redüksiyonlu tipte açmada çene etkilenen yana sapıp klikle orta hatta döner (C-tipi DEVİASYON); kapalı kilitte disk kondilin önünü tıkadığı için klik kaybolur, açıklık <35 mm’ye düşer ve çene kalıcı olarak etkilenen yana kayar (DEFLEKSİYON).',
  klinik:'Önceden çenede klik öyküsü olan hastada bir sabah aniden ağzın tam açılamaması (2 parmak zor girer), kulak önünde ağrı ve etkilenen tarafa sapma, karşı tarafa laterotrüzyon kısıtlılığı.',
  ayirici:'Ağrısız tek başına klik toplumda çok sıktır ve tedavi gerektirmez; sabah şakak/yanak yorgunluğu ve kas palpasyonunda tanıdık ağrı ise çiğneme kası miyaljisini (bruksizm) gösterir.',
  goruntuleme:'Klinik işlev (açıklık mm) takibi esastır; cerrahi veya dirençli kilitlenmede açık-kapalı ağız TME MRG diskin konumunu gösterir.',
  yaklasim:'Yumuşak diyet, diş sıkma farkındalığı, akut kapalı kilitte nazik distraksiyon/mobilizasyon, kontrollü açma ve çiğneme kasları gevşetme eğitimi.',
  testler:['tme_aciklik','tme_lateral','tme_palpasyon','tme_yukleme'],
  yapilar:['bas_disk_tme','bas_kondil','bas_masseter','bas_pterygoid_lat'],
  gorsel:[
   {tur:'sema',ad:'bas_tme',durum:{ac:0.55,kl:1,agri:1},vurgu:['disk','kondil'],yazi:'TME yan kesiti: öne kayan eklem diski kondil başının öne kaymasını engelleyerek kapalı kilit oluşturur'},
   {tur:'sema',ad:'bas_cene',durum:{ac:0.7,sapma:1,cet:1},vurgu:['cene'],yazi:'Açma yolunda orta hatta dönmeyen kalıcı sapma (defleksiyon) hipomobil/kilitli tarafı gösterir'}
  ],
  ara:['kapalı kilit şüphesi','kapalı kilit','tme artralji / disk','redüksiyonlu','redüksiyonsuz','deviasyon','defleksiyon']
 },

 dev_hucreli_arterit:{
  ad:'Dev hücreli (temporal) arterit',
  en:'Giant cell (temporal) arteritis',
  bolge:'bas',tur:'bayrak',
  ozet:'50 yaş üstünde orta-büyük kraniyal arterleri tutan, erken yüksek doz kortikosteroid başlanmazsa KALICI GÖRME KAYBINA yol açabilen vaskülit acilidir.',
  mekanizma:'Yüzeysel temporal, maksiller ve oftalmik arter duvarındaki granülomatöz inflamasyon damar lümenini daraltarak çiğneme kaslarında ve optik sinirde iskemi yapar.',
  klinik:'50 yaş üstü hastada yeni başlayan şakak/baş ağrısı, saç tararken kafa derisi hassasiyeti, çiğnerken çenede yorulma/ağrı (çene klodikasyosu), geçici çift görme veya görme bulanıklığı; sıklıkla polimiyaljiya romatika (iki omuz-kalça sabah tutukluğu) eşlik eder.',
  ayirici:'TME miyaljisiyle karıştırmak ağır hatadır: 50 yaş üstü yeni şakak ağrısı + çiğneme klodikasyosunda TME egzersizi değil, acil ESR/CRP ve hekim sevki gerekir.',
  goruntuleme:'Acil ESR ve CRP yüksekliği; temporal arter renkli Doppler USG (“halo” işareti) ve biyopsi.',
  yaklasim:'AYNI GÜN ACİL HEKİM SEVKİ (görme korunması için biyopsi beklenmeden steroid başlanır).',
  testler:['tme_palpasyon'],
  yapilar:['bas_temporal'],
  gorsel:[
   {tur:'ozel',ad:'temporal_arterit',yazi:'50 yaş üstü şakak ağrısı + çene klodikasyosu + oftalmik arter görme kaybı riski: aynı gün acil sevk'}
  ],
  ara:['dev hücreli arterit','temporal arterit']
 },

 // ==================== 4. DİRSEK ====================
 lateral_epikondilit:{
  ad:'Lateral epikondilalji (tenisçi dirseği)',
  en:'Lateral epicondylalgia / ECRB tendinopathy',
  bolge:'dirsek',tur:'lezyon',
  ozet:'El bileği ekstansörlerinin (özellikle ekstansör karpi radialis brevis — ECRB) lateral epikondil yapışma yerinde aşırı kullanıma bağlı anjiyofibroblastik dejeneratif tendinopatisidir.',
  mekanizma:'Kavrama ve tekrarlı bilek ekstansiyonu sırasında ECRB tendonu kapitellum ve lateral epikondil üzerinde sürtünme ve çekme yüküne maruz kalır; inflamasyondan çok kolajen düzensizliği vardır.',
  klinik:'Lateral epikondil ucunda ve 1–2 cm distalinde noktasal hassasiyet; çaydanlık/kupa kaldırırken veya tokalaşırken dış dirsek ağrısı. Cozen (dirençli kasılma), Mill (pasif germe) ve Maudsley (3. parmak direnci) aynı tanıdık ağrıyı üretir.',
  ayirici:'Ağrı epikondilde değil 3–5 cm distalde kas kitlesi içindeyse radyal tünel sendromunu; boyun hareketiyle değişiyorsa C6–C7 radikülopatisini düşün.',
  goruntuleme:'Tanı kliniktir; dirençli olguda USG tendon kalınlaşmasını, neovaskülarizasyonu ve kısmi yırtığı gösterir.',
  yaklasim:'Ağrı-uyumlu kavrama/yük eğitimi, izometrikten ağır-yavaş eksantrik/izotonik bilek ekstansör yüklemesine geçiş. Kortikosteroid enjeksiyonu kısa vadede rahatlatsa da uzun vadede nüksü artırdığı için rutin önerilmez.',
  testler:['cozen','mill','maudsley'],
  yapilar:['dirsek_lat_epikondil','dirsek_ecrb','dirsek_ekd'],
  gorsel:[
   {tur:'sema',ad:'dirsek_epi',durum:{ac:90,bilek:25,ger:1,dir:1,agri:1},vurgu:['epi','tendon'],yazi:'Lateral epikondil üzerinde ECRB ortak ekstansör tendonunun dirençli bilek ekstansiyonuyla yüklenmesi'},
   {tur:'kare',test:'cozen',adim:2,yazi:'Cozen testi: önkol pronasyonda yumruk yapılıp dirençli bilek ekstansiyonunda lateral ağrı aranır'}
  ],
  ara:['lateral epikondilalji','lateral epikondilit','tenisçi dirseği','dirençli kasılma','pasif germe']
 },

 medial_epikondilit:{
  ad:'Medial epikondilalji (golfçü dirseği)',
  en:'Medial epicondylalgia',
  bolge:'dirsek',tur:'lezyon',
  ozet:'Ortak fleksör-pronator tendon başlangıcının (pronator teres ve fleksör karpi radialis başta olmak üzere) medial epikondildeki aşırı yüklenme tendinopatisidir.',
  mekanizma:'Tekrarlı güçlü kavrama, el bileği fleksiyonu ve önkol pronasyonu (golf, raket sporları, marangozluk) medial tendon yapışma yerini zorlar.',
  klinik:'Medial epikondilin 5–10 mm ön-altında hassasiyet; dirençli bilek fleksiyonu ve pronasyonla ağrı.',
  ayirici:'Medial epikondilin hemen arkasından ulnar sinir geçer (%20–50 olguda kubital tünel bulguları eşlik eder: 4.–5. parmak uyuşması!). Fırlatma sporcusunda ise UKL bağ yetmezliği mutlaka ayrılmalıdır.',
  goruntuleme:'Klinik tanı esastır; UKL yırtığı veya kısmi tendon kopması şüphesinde USG veya MRG.',
  yaklasim:'Kavrama ergonomisi ve kademeli fleksör-pronator eksantrik/izotonik güçlendirme; eşlik eden ulnar sinir irritasyonu varsa aşırı dirsek fleksiyonundan kaçınma.',
  testler:['golfcu','kubital_tinel','dirsek_valgus'],
  yapilar:['dirsek_med_epikondil','dirsek_ortak_fleksor'],
  gorsel:[
   {tur:'sema',ad:'dirsek_epi',durum:{ac:90,bilek:25,ger:1,dir:1,agri:1,med:1},vurgu:['epi','tendon'],yazi:'Medial epikondilde ortak fleksör-pronator tendonun dirençli bilek fleksiyonuyla yüklenmesi'},
   {tur:'kare',test:'golfcu',adim:2,yazi:'Golfçü dirseği testi: supinasyonda el bileği ve dirsek gerilirken/dirençte medial epikondil ağrısı'}
  ],
  ara:['medial epikondilalji','medial epikondilit','golfçü dirseği']
 },

 ukl_yetmezligi:{
  ad:'Ulnar kollateral bağ (UKL) yetmezliği',
  en:'Elbow ulnar collateral ligament insufficiency',
  bolge:'dirsek',tur:'lezyon',
  ozet:'Dirseğin valgus yüküne karşı birincil dengeleyicisi olan UKL ön bandının fırlatma sporcularında kronik mikrotravma veya akut kopmayla gevşemesidir.',
  mekanizma:'Baş üstü fırlatmanın geç kurma ve hızlanma fazında dirsek iç yüzüne yüksek valgus çekme kuvveti biner; UKL ön bandı uzar ya da yırtılır.',
  klinik:'Fırlatma hızında düşüş, iç dirsekte “pop” veya ağrı; Hareketli Valgus Stres Testinde dirsek hızla ekstansiyona açılırken karakteristik olarak 70°–120° arasında en şiddetli ağrılı ark (%98 duyarlılık).',
  ayirici:'Medial epikondilitte hassasiyet kemik çıkıntının tam ön-üstündedir; UKL lezyonunda medial epikondilden ulna tüberkülüne uzanan bağ hattı boyunca ve valgus stresle artar.',
  goruntuleme:'Valgus stres altında dinamik USG veya MR artrografi (“T-işareti”).',
  yaklasim:'Fırlatma yükünün kesilmesi, fleksör-pronator dinamik koruyucu güçlendirme ve kinetik zincir (kalça-gövde-skapula) rehabilitasyonu; profesyonel fırlatıcıda tam kat yırtıkta UKL rekonstrüksiyonu (Tommy John).',
  testler:['hareketli_valgus','dirsek_valgus'],
  yapilar:['dirsek_ukl','dirsek_med_epikondil'],
  gorsel:[
   {tur:'sema',ad:'dirsek_bag',durum:{v:10,kv:1,bant:1,ac:95,agri:1,yirtik:0.7},vurgu:['ukl'],yazi:'Valgus stres altında iç eklem aralığı açılır ve UKL ön bandı 70°–120° kuşağında gerilir'},
   {tur:'kare',test:'hareketli_valgus',adim:2,yazi:'Hareketli valgus stres testi: omuz dış rotasyonda valgus torku korunarak dirsek hızla açılır'}
  ],
  ara:['ukl yetmezliği şüphesi','ukl yetmezliği','70–120°']
 },

 kubital_tunel:{
  ad:'Kubital tünel sendromu (ulnar nöropati)',
  en:'Cubital tunnel syndrome',
  bolge:'dirsek',tur:'sendrom',
  ozet:'Ulnar sinirin dirsek iç-arkasında medial epikondil arkasındaki olukta ve Osborne ligamenti altında sıkışması veya traksiyona uğramasıdır (üst ekstremitenin 2. en sık tuzak nöropatisi).',
  mekanizma:'Dirsek tam fleksiyona alındığında kubital tünel kesit alanı ~%50 daralır ve ulnar sinir medial epikondil arkasında uzayarak iç basıncı katlanır.',
  klinik:'Yüzük parmağının ulnar yarısı, küçük parmak ve elin dorsal-ulnar yüzünde (Guyon kanalından farklı olarak dorsal duyu dalı da tutulur!) uyuşma; telefon tutarken veya gece dirsek bükülü yatarken artış. İleri evrede intrinsik el atrofisi, pençeleşme ve Froment/Wartenberg pozitifliği.',
  ayirici:'C8 radikülopatisinde boyun ağrısı, Spurling pozitifliği vardır ve duyu kaybı önkol iç yüzüne de yayılır; Guyon kanalında ise el sırtı ulnar duyusu korunur.',
  goruntuleme:'Dirsek segmentini kapsayan sinir iletim çalışması (EMG) ve sinir subluksasyonu/ödemi için dinamik USG.',
  yaklasim:'Gece dirseği 30°–45° hafif fleksiyonda tutan yumuşak atel, dirseği sert zemine dayamaktan kaçınma ve ulnar sinir kaydırma; motor kayıp/atrofide cerrahi dekompresyon.',
  testler:['kubital_tinel','dirsek_fleksiyon','froment'],
  yapilar:['dirsek_ulnar_sinir','el_n_ulnaris','el_add_pollicis'],
  gorsel:[
   {tur:'sema',ad:'dirsek_tunel',durum:{fl:0.9,bas:1,uy:1},vurgu:['sinir','tunel'],yazi:'Dirsek fleksiyonu + kubital tünel basısı ulnar siniri gererek 4.–5. parmakta karıncalanma uyandırır'},
   {tur:'kare',test:'dirsek_fleksiyon',adim:2,yazi:'Dirsek fleksiyon + kompresyon testi: 30–60 sn içinde ulnar dağılımda parestezi aranır'}
  ],
  ara:['kubital tünel sendromu','kubital tünel','ulnar sinir tutulumu','bası eklemek']
 },

 radyal_tunel:{
  ad:'Radyal tünel ve posterior interosseöz sinir sendromu',
  en:'Radial tunnel & PIN syndrome',
  bolge:'dirsek',tur:'sendrom',
  ozet:'Radial sinirin derin dalının (posterior interosseöz sinir — PİN) supinator kasın fibröz kemeri (Frohse arkadı) altında sıkışmasıdır.',
  mekanizma:'Tekrarlı önkol pronasyon-supinasyonu Frohse arkadı altında PİN üzerinde dinamik bası oluşturur.',
  klinik:'“Geçmeyen tenisçi dirseği”nin en önemli taklitçisidir! Radyal tünel sendromunda ağrı lateral epikondilin 3–5 cm DİSTALİNDE önkol ekstansör kas karnı üzerindedir ve motor kayıp beklenmez; saf PİN sendromunda ise bilek dorsifleksiyonu korunurken parmak ve başparmak MTF ekstansiyonu zayıflar.',
  ayirici:'Lateral epikondilitte hassasiyet tam kemik çıkıntıdadır; radyal tünelde 3–5 cm distalde ve dirençli supinasyon + orta parmak ekstansiyonuyla (Maudsley) derinde sızlar.',
  goruntuleme:'EMG (radyal tünelde normal çıkabilir, PİN felcinde denervasyon gösterir) ve kitle/gangliyon dışlamak için MRG/USG.',
  yaklasim:'Tekrarlı zorlu supinasyon-pronasyondan kaçınma, önkol yumuşak doku gevşetme ve radial sinir nörodinamik mobilizasyonu; motor PİN kaybında cerrahi gevşetme.',
  testler:['maudsley','cozen'],
  yapilar:['dirsek_ecrb','dirsek_lat_epikondil'],
  gorsel:[
   {tur:'ozel',ad:'radyal_tunel',yazi:'Ayırıcı harita: Lateral epikondilit (kemik ucu) vs Radyal tünel / Frohse arkadı (3–5 cm distal)'},
   {tur:'kare',test:'maudsley',adim:2,yazi:'Maudsley testi: dirençli 3. parmak ekstansiyonu ECRB ve radyal tünel tavanını yükler'}
  ],
  ara:['radyal tünel sendromu','radyal tünel','posterior interosseöz','motor kayıp beklenmez']
 },

 distal_biseps_rupturu:{
  ad:'Distal biseps tendonu rüptürü',
  en:'Distal biceps tendon rupture',
  bolge:'dirsek',tur:'lezyon',
  ozet:'Biseps brakii ortak distal tendonunun radius tüberositesinden (çoğunlukla bükülü dirseğe binen ani ağır eksantrik yükle) kopmasıdır.',
  mekanizma:'Ağır yükü tutarken dirseğin zorla açılması dejeneratif distal tendonu kemik yapışma yerinden tam kat koparır; kas karnı kola doğru yukarı çekilir (“ters Popeye”).',
  klinik:'Antekübital çukurda ani “kopma” hissi, ekimoz; Hook (kanca) testinde parmak dıştan tendonun altına takılamaz. Brakialis kası dirsek fleksiyonunu kısmen sürdürebilir ama önkol SUPİNASYON gücü (~%40–50) dramatik düşer!',
  ayirici:'Proksimal uzun baş kopması yaşlıda sıktır ve çoğu kez konservatif izlenir; DİSTAL biseps tam kopması ise erken (ilk 2–3 hafta) cerrahi onarım yapılmazsa kalıcı supinasyon kaybı bırakır. Kısmi yırtıkta Hook testi negatif kalabilir!',
  goruntuleme:'Klinik şüphe sürüyorsa (özellikle kısmi yırtıkta) FABS pozisyonunda dirsek MRG veya USG.',
  yaklasim:'Tam kat kopmada gecikmeden (ilk 1–2 hafta içinde) ortopedik cerrahi onarım için yönlendir.',
  testler:['hook'],
  yapilar:['dirsek_biseps_distal','biseps_uzun'],
  gorsel:[
   {tur:'sema',ad:'dirsek_biseps',durum:{sup:1,kanca:1,kopuk:1},vurgu:['tendon','kas'],yazi:'Distal biseps tam rüptürü: radius tüberositesinden kopan tendon yukarı çekilir, kanca parmağı boşluğa düşer'},
   {tur:'kare',test:'hook',adim:3,yazi:'Hook testi: aktif 90° fleksiyon ve tam supinasyonda dıştan içe kancalanacak kordon bulunamaz'}
  ],
  ara:['distal biseps rüptürü','distal biseps','ters popeye','kısmi yırtıkta']
 },

 olekranon_bursiti:{
  ad:'Olekranon bursiti (ve septik bursit ayrımı)',
  en:'Olecranon bursitis',
  bolge:'dirsek',tur:'lezyon',
  ozet:'Olekranon çıkıntısı üzerindeki yüzeysel cilt altı bursanın tekrarlı dayama/travma (“öğrenci dirseği”), gut veya bakteriyel enfeksiyonla sıvı toplayıp şişmesidir.',
  mekanizma:'İnce cilt altındaki bursa dirsek dayamayla mikrotravmaya veya cilt sıyrığından Staphylococcus aureus girişine açıktır.',
  klinik:'Dirsek arkasında kaz yumurtası gibi sınırları belirgin flüktüan şişlik. Aseptik bursitte eklem hareket açıklığı büyük ölçüde ağrısızdır; ateş, yayılan kızarıklık, sıcaklık artışı ve şiddetli hassasiyet SEPTİK BURSİT acilidir!',
  ayirici:'Eklem içi efüzyondan farkı, olekranon bursitinde şişliğin kemik çıkıntının tam arkasında yüzeysel kalması ve pasif dirsek ekstansiyonunun korunabilmesidir.',
  goruntuleme:'Travma varsa olekranon kırığı/mahmuzu için yan grafi; septik veya gut şüphesinde aspirasyon sıvı analizi.',
  yaklasim:'Aseptikte dirsek dayamayı kesme ve koruyucu ped; septik şüphesinde sıcak-kızarık bursaya masaj yapılmaz, acil tıbbi değerlendirmeye sevk edilir.',
  testler:['cozen'],
  yapilar:['triseps_uzun'],
  gorsel:[
   {tur:'ozel',ad:'olekranon_bursa',yazi:'Dirsek arkasında yüzeysel olekranon bursa şişliği ve ateş/eritemde septik bursit uyarısı'}
  ],
  ara:['olekranon bursiti']
 },

 // ==================== 5. EL VE EL BİLEĞİ ====================
 karpal_tunel:{
  ad:'Karpal tünel sendromu (ve Wainner kümesi)',
  en:'Carpal tunnel syndrome (CTS)',
  bolge:'el',tur:'kume',
  ozet:'N. medianusun el bileği volar yüzünde transvers karpal bağ (fleksör retinakulum) altındaki kemik-fibröz tünelde sıkışmasıyla gelişen en sık üst ekstremite tuzak nöropatisidir.',
  mekanizma:'Fleksör tenosinovit, ödem, tekrarlı bilek yüklenmesi veya sistemik nedenler (gebelik, diyabet, hipotiroidi) tünel içi basıncı artırarak median sinir mikrodolaşımını bozar; tam bilek fleksiyonu (Phalen) ve doğrudan bası (Durkan) bu basıncı zirveye çıkarır.',
  klinik:'Gece uykudan uyandıran ve eli sallayınca (“flick sign”) hafifleyen ilk üç buçuk parmak uyuşması/yanması; avuç tabanı (palmar kutanöz dal tünel üstünden geçtiği için!) tipik olarak korunur. Wainner 5’li kuralı (el sallama, bilek oranı >0,67, Boston >1,9, başparmak duyu kaybı, yaş >45) birlikte pozitifse LR+ 18,3. Tenar atrofi ve APB güçsüzlüğü İLERİ EVRE bulgusudur!',
  ayirici:'C6–C7 radikülopatisinde boyun-kol ağrısı ve refleks değişikliği vardır; pronator sendromunda avuç içi (tenar deri) duyusu da azalır ve gece uyandırma nadir görülür. Çift ezilme (boyun + bilek) unutulmamalıdır.',
  goruntuleme:'Elektrodiagnostik inceleme (EMG/sinir iletim hızı) aksonal kaybı derecelendirir; yüksek çözünürlüklü USG median sinir kesit alanı artışını (>10–12 mm²) gösterir.',
  yaklasim:'Hafif-orta evrede bileği nötr (0°–5°) tutan gece ateli, aktivite modifikasyonu ve sinir/tendon kaydırma egzersizleri; tenar atrofi veya motor kayıpta beklemeden cerrahi gevşetme görüşü.',
  testler:['phalen','durkan','karpal_tinel'],
  yapilar:['n_medianus','el_tk_bag'],
  gorsel:[
   {tur:'sema',ad:'el_tunel',durum:{fl:1,b:1,par:1},vurgu:['median','bag'],yazi:'Karpal tünel kesiti: transvers karpal bağ altında median sinir sıkışır, 1.–3,5. parmakta parestezi doğar'},
   {tur:'kare',test:'durkan',adim:2,yazi:'Durkan karpal kompresyon testi: karpal tünel üzerine doğrudan başparmak basısıyla 30 sn izlem'}
  ],
  ara:['karpal tünel sendromu','karpal tünel','wainner kuralı','tenar atrofi','elektrodiagnostik','beşi de pozitifse']
 },

 de_quervain:{
  ad:'De Quervain stenozan tenosinoviti',
  en:'De Quervain tenosynovitis',
  bolge:'el',tur:'lezyon',
  ozet:'El bileği radial stiloidi üzerindeki 1. dorsal ekstansör kompartmanda abduktor pollisis longus (APL) ve ekstansör pollisis brevis (EPB) tendon kılıfının kalınlaşıp daralmasıdır.',
  mekanizma:'Tekrarlı başparmak kavrama + ulnar deviasyon (bebek kucaklama, kavanoz açma, mesaj yazma) fibro-osseöz tünel içinde tendonların kaymasını ağrılı hale getirir.',
  klinik:'Radial stiloid çıkıntısı üzerinde lokal şişlik, krepitasyon ve noktasal hassasiyet; başparmak fleksiyondayken el bileğinin ulnar deviasyonunda (Finkelstein / Eichhoff) keskin radial ağrı.',
  ayirici:'Çok sık karıştığı 1. KMK (CMC1) artrozunda hassasiyet radial stiloidde değil, 1–2 cm daha distalde başparmak tabanı eklem aralığındadır ve CMC Grind pozitiftir! Wartenberg sendromunda (yüzeysel radial sinir) ise el sırtında yanıcı uyuşma vardır.',
  goruntuleme:'Klinik tanı yeterlidir; USG kompartman içi septumu (APL-EPB ayrı tünelciklerini) ve kılıf kalınlaşmasını gösterir.',
  yaklasim:'Başparmak MTF eklemini içeren spika ateli, kavrama ergonomisi, kademeli eksantrik yükleme; dirençli olguda kılıf içi kortikosteroid enjeksiyonu.',
  testler:['finkelstein','cmc_grind'],
  yapilar:['el_apl_epb'],
  gorsel:[
   {tur:'sema',ad:'el_bilek',durum:{bp:1,dev:1,gerg:1,agR:1},vurgu:['apl'],yazi:'1. dorsal kompartman: ulnar deviasyonla radial stiloid üzerinde APL ve EPB tendonları gerilir'},
   {tur:'kare',test:'finkelstein',adim:2,yazi:'Finkelstein testi: ulnar deviasyonda yalnız radial stiloid üzerindeki tanıdık ağrı anlamlıdır'}
  ],
  ara:['de quervain tenosinoviti','de quervain','radial stiloid']
 },

 cmc1_artroz:{
  ad:'1. Karpometakarpal (CMC1 / Rizarartroz) artrozu',
  en:'First carpometacarpal (thumb basal joint) osteoarthritis',
  bolge:'el',tur:'lezyon',
  ozet:'Trapezium ile 1. metakarp tabanı arasındaki eyer eklemin özellikle postmenopozal kadınlarda sık görülen dejeneratif osteoartritidir.',
  mekanizma:'Ön oblik (beak) bağ gevşediğinde çimdikleme yükü altında 1. metakarp tabanı dorsoradiale sublukse olur, eklem kıkırdağı aşınır ve başparmak tabanı “kareleşir”.',
  klinik:'Anahtar çevirme, kavanoz açma ve yazı yazmada başparmak tabanında ağrı; CMC1 Grind testinde eksenel bası + rotasyonla eklem içi ağrı ve krepitasyon.',
  ayirici:'Finkelstein testi CMC1 artrozunda da başparmağı çektiği için yanlış pozitif ağrı yapabilir; bu yüzden önce radial stiloid ile CMC1 eklem aralığı AYRI AYRI palpe edilmelidir.',
  goruntuleme:'Başparmak ön-arka/yan (Eaton-Littler evrelemesi) grafisinde eklem daralması, osteofit ve subluksasyon.',
  yaklasim:'Kısa başparmak CMC stabilizasyon ortezi, eklem koruma (kalın saplı gereçler) ve 1. dorsal interosseöz + opozisyon dinamik stabilizasyon egzersizleri (adduktor pollisis aşırı gerilmez!).',
  testler:['cmc_grind','finkelstein'],
  yapilar:['el_cmc1'],
  gorsel:[
   {tur:'sema',ad:'el_bilek',durum:{cmcY:1,cmcD:1,agC:1},vurgu:['cmc1'],yazi:'CMC1 Grind mekanizması: 1. metakarptan trapeziuma eksenel yük ve rotasyon dejeneratif yüzleri sürter'},
   {tur:'kare',test:'cmc_grind',adim:2,yazi:'CMC1 Grind testi: ağrı ve krepitasyon radial stiloidde değil başparmak tabanında hissedilir'}
  ],
  ara:['cmc1 artrozu','rizarartroz','başparmak tabanı','stiloidi ve eklem aralığını ayrı ayrı palpe et']
 },

 tfcc_lezyonu:{
  ad:'TFCC (Triangüler fibrokartilaj kompleksi) lezyonu',
  en:'TFCC tear & fovea sign',
  bolge:'el',tur:'lezyon',
  ozet:'El bileğinin ulnar tarafında ulna başı ile karpal kemikler arasında yük emen ve distal radioulnar eklemi (DRUE) stabilize eden fibrokartilaj-bağ kompleksinin yırtığıdır.',
  mekanizma:'Pronasyondaki açık el üzerine düşme, matkap/raket gibi zorlu burulma veya pozitif ulnar varyans (uzun ulna) nedeniyle ulnokarpal sıkışma sonucu gelişir; derin lifler ulna foveasına yapışır.',
  klinik:'Ulnar taraf bilek ağrısı, kapı kolu çevirme/önkol rotasyonunda ağrılı “tık” ve yük vermede güvensizlik. Ulnar Fovea İşareti (ulnar stiloid ile FCU tendonu arasındaki yumuşak çukurda derin hassasiyet) foveal yırtık için %95 duyarlı ve %87 özgüldür.',
  ayirici:'ECU tendinopatisi/subluksasyonu, DRUE instabilitesi, lunotrikuetral bağ yaralanması ve pisotrikuetral artroz ulnar bilek ağrısında tek tek sınanmalıdır.',
  goruntuleme:'Pozitif/negatif ulnar varyans için nötr rotasyonda ön-arka bilek grafisi; yırtık için yüksek çözünürlüklü 3T MRG veya MR artrografi.',
  yaklasim:'DRUE stabilitesi korunmuşsa ulnar yükü azaltan bileklik/Muenster ortezi ve ECU/pronator kuadratus dinamik stabilizasyonu; DRUE instabiliteli foveal kopmada artroskopik onarım.',
  testler:['ulnar_fovea'],
  yapilar:['el_tfcc'],
  gorsel:[
   {tur:'sema',ad:'el_bilek',durum:{fov:1,agU:1},vurgu:['tfcc'],yazi:'Ulnar bilek: ulna başı üzerinde TFCC yastığı ve ulnar stiloid-FCU arasındaki fovea noktası'},
   {tur:'kare',test:'ulnar_fovea',adim:2,yazi:'Ulnar fovea işareti: ulnar stiloid ile FCU tendonu arasındaki yumuşak çukura derin bası'}
  ],
  ara:['tfcc fovea lezyonu şüphesi','tfcc fovea lezyonu','tfcc lezyonu','tfcc']
 },

 skafoid_skafolunat:{
  ad:'Skafoid kırığı ve skafolunat bağ instabilitesi',
  en:'Scaphoid fracture & scapholunate instability',
  bolge:'el',tur:'bayrak',
  ozet:'Açık el üzerine (dorsifleksiyon) düşme sonrası el bileğinin en sık karpal kırığı (skafoid) ve en sık karpal bağ ayrılması (skafolunat — SL bağ) tablosudur.',
  mekanizma:'Skafoidin kanlanması distalden proksimale doğru geri dönüşlü (retrograd) olduğu için atlanan bel/proksimal kutup kırıkları kaynamama ve AVASKÜLER NEKROZ (AVN) ile sonuçlanır; SL bağ koparsa skafoid fleksiyona devrilir (Watson “klunk”).',
  klinik:'Anatomik enfiye çukurunda, skafoid tüberkülünde ve 1. metakarp eksenel yüklemesinde hassasiyet; SL instabilitesinde dorsal SL aralık hassasiyeti ve Watson kayma testinde ağrılı atlama.',
  ayirici:'KRİTİK KURAL: Düşme sonrası enfiye çukuru hassas hastada İLK GÜN RÖNTGENİN NORMAL OLMASI SKAFOİD KIRIĞINI DIŞLAMAZ (%15–20 gizli kırık)!',
  goruntuleme:'4 yönlü skafoid grafisi normalse bile başparmak spika ateline alınıp erken MRG/BT veya 10–14. gün kontrol grafisi planlanır.',
  yaklasim:'Gizli kırık dışlanana dek kesinlikle zorlu el bileği germe veya Watson provokasyonu uygulanmaz; immobilizasyon ve ortopedi/el cerrahisi izlemi şarttır.',
  testler:['watson'],
  yapilar:['el_skafoid','el_sl_bag'],
  gorsel:[
   {tur:'sema',ad:'el_bilek',durum:{dev:-1,bs:0,sk:1,tik:1,agS:1},vurgu:['skafoid','sl'],yazi:'Proksimal karpal sıra: skafoid ve onu lunatuma bağlayan skafolunat (SL) bağ'},
   {tur:'kare',test:'watson',adim:2,yazi:'Watson skafoid kayma testi (yalnız skafoid kırığı dışlandıktan sonra uygulanır!)'}
  ],
  ara:['skafolunat bağ instabilitesi','skafolunat instabilite','skafoid kırığı','enfiye çukuru','dışlanmış değildir','dışlanmış değil']
 },

 santral_slip_mallet:{
  ad:'Santral slip yırtığı (Boutonnière) ve Mallet parmak',
  en:'Central slip rupture (Boutonnière) & Mallet finger',
  bolge:'el',tur:'lezyon',
  ozet:'Parmak ekstansör mekanizmasının PİP eklemi dorsalinde kopması (santral slip → tedavi edilmezse Boutonnière deformitesi) veya DİP eklemi dorsalinde kopması (terminal tendon → Mallet/çekiç parmak) tablosudur.',
  mekanizma:'Santral slip koptuğunda yan (lateral) bantlar zamanla PİP ekseninin volarine kayar; PİP fleksiyona çökerken DİP paradoksal olarak katı hiperekstansiyona kilitlenir (Elson testi bunu deformite yerleşmeden yakalar!).',
  klinik:'PİP dorsali şiş/hassas hastada masa kenarında PİP 90° bükülüyken orta falanks ekstansiyona zorlandığında PİP güçsüz kalıp DİP sertleşiyorsa Elson pozitiftir. Mallet parmakta ise aktif DİP ekstansiyonu düşüktür.',
  ayirici:'Basit “parmak burkulması” sanılıp PİP fleksiyonda bırakılırsa kalıcı düğme iliği (Boutonnière) deformitesi yerleşir.',
  goruntuleme:'Kemik avulsiyon parçası ve eklem subluksasyonu için tam yan parmak grafisi.',
  yaklasim:'Santral slip yırtığında PİP eklemi 6 hafta TAM EKSTANSİYONDA tutan atel (DİP aktif fleksiyon egzersizleri serbest bırakılır — yan bantları dorsale çeker!); Mallet parmakta DİP kesintisiz tam ekstansiyon ateli.',
  testler:['elson'],
  yapilar:['el_santral_slip','el_lateral_bant'],
  gorsel:[
   {tur:'sema',ad:'el_parmak',durum:{tut:1,ek:1,kop:1},vurgu:['santral','lat'],yazi:'Elson mekanizması: santral slip kopuksa kuvvet yan bantlara kaçarak DİP eklemini sertleştirir'},
   {tur:'kare',test:'elson',adim:3,yazi:'Elson testi: PİP 90° masa kenarında bükülüyken orta falanks ekstansiyonu ve DİP gevşekliği sınanır'}
  ],
  ara:['santral slip yırtığı','santral slip','boutonnière','mallet parmak']
 },

 ulnar_motor_froment:{
  ad:'Ulnar sinir motor tutulumu (Froment ve Wartenberg)',
  en:'Ulnar motor palsy: Froment & Wartenberg signs',
  bolge:'el',tur:'ilke',
  ozet:'Ulnar sinirin derin motor dalının zayıflamasıyla elin intrinsik kaslarının (adduktor pollisis, interosseözler, 3.–4. lumbrikaller) işlev kaybı ve karakteristik telafi bulgularıdır.',
  mekanizma:'Kâğıdı başparmak ve işaret parmağı arasında sıkıştırırken ulnar sinirli adduktor pollisis çalışmazsa, hasta median/AİN sinirli fleksör pollisis longusu (FPL) devreye sokar ve başparmak İP eklemi bükülür (Froment!).',
  klinik:'Anahtar tutmada zayıflık, 1. dorsal interosseöz çukurlaşması (atrofi), Froment bulgusu, 5. parmağın diğerlerine yanaşamayıp açık kalması (Wartenberg bulgusu: EDM çekişi karşılanamaz) ve 4.–5. parmak pençeleşmesi.',
  ayirici:'El sırtı ulnar duyusu da bozuksa lezyon dirsekte (kubital tünel) veya daha yukarıdadır; duyu tamamen normalse Guyon kanalı derin motor dal basısı veya C8–T1/motor nöron hastalığı düşünülür.',
  goruntuleme:'EMG/sinir iletim çalışması ve Guyon kanalında gangliyon/hook of hamate kırığı için USG/MRG.',
  yaklasim:'Motor kayıp/atrofi varlığı ileri evre nöropatidir; el cerrahisi/nöroloji değerlendirmesi ve pençeleşmeyi önleyen antiklaw ortezleme.',
  testler:['froment','kubital_tinel'],
  yapilar:['el_n_ulnaris','el_add_pollicis','el_fpl'],
  gorsel:[
   {tur:'sema',ad:'el_el',durum:{mod:1,kag:1,cek:1,zay:1},vurgu:['add','fpl'],yazi:'Froment bulgusu: adduktor pollisis zayıf olduğunda FPL telafisi başparmak İP eklemini büker'},
   {tur:'kare',test:'froment',adim:2,yazi:'Froment kâğıt çekme testi: sağlam ve etkilenen başparmak İP açısı aynı anda karşılaştırılır'}
  ],
  ara:['froment bulgusunda','froment','wartenberg bulgusu','ulnar sinir']
 },

 fleksor_tenosinovit:{
  ad:'Pürülan fleksör tenosinovit (Kanavel dörtlüsü)',
  en:'Pyogenic flexor tenosynovitis & Kanavel signs',
  bolge:'el',tur:'bayrak',
  ozet:'Parmak fleksör tendon kılıfı içine kapalı alan bakteriyel enfeksiyonudur; saatler içinde tendon nekrozu ve kalıcı sert parmak bırakabilen EL CERRAHİSİ ACİLİDİR.',
  mekanizma:'Küçük bir diken/delici yaralanma sonrası kapalı sinovyal kılıf içinde artan irin basıncı tendonun besleyici vincula damarlarını tıkar.',
  klinik:'Kanavel’in 4 klasik bulgusu: (1) Parmakta simetrik sosis şeklinde şişlik (fusiform ödem), (2) İstirahatte hafif yarı-fleksiyon postürü, (3) Fleksör tendon kılıfı boyunca tüm uzunlukta hassasiyet, (4) Parmağın PASİF EKSTANSİYONUNDA en erken ve en şiddetli ağrı.',
  ayirici:'Basit yüzeysel selülit veya eklem burkulmasından pasif ekstansiyonda dayanılmaz ağrı ve kılıf boyu hassasiyetle ayrılır.',
  goruntuleme:'Yabancı cisim için grafi; tedaviyi görüntüleme için geciktirme.',
  yaklasim:'ACİL EL CERRAHİSİ SEVKİ (damar içi antibiyotik ve acil cerrahi kılıf yıkaması).',
  testler:['elson'],
  yapilar:['el_fpl'],
  gorsel:[
   {tur:'ozel',ad:'kanavel',yazi:'Kanavel dörtlüsü: sosis şişlik, fleksiyon postürü, kılıf boyu hassasiyet ve pasif ekstansiyonda şiddetli ağrı'}
  ],
  ara:['pürülan fleksör tenosinovit','fleksör tenosinovit','kanavel']
 },

 // ==================== 6. TORAKAL ====================
 yapisal_skolyoz:{
  ad:'Yapısal ve fonksiyonel skolyoz ayrımı',
  en:'Structural vs functional scoliosis',
  bolge:'torakal',tur:'sendrom',
  ozet:'Omurganın koronal düzlemde ≥10° (Cobb açısı) yana eğriliğine üç boyutlu aksiyel OMUR ROTASYONUNUN eşlik etmesi (yapısal) ya da omur rotasyonu olmadan ikincil duruş/bacak boyu farkından kaynaklanmasıdır (fonksiyonel).',
  mekanizma:'Yapısal skolyozda omur cisimleri eğrinin dışbükey (konveks) tarafına döner ve arkadaki kaburgaları yukarı iterek öne eğilmede (Adams testi) tek taraflı “kaburga kamburu” (rib hump) oluşturur.',
  klinik:'Omuz, skapula ve bel üçgeni asimetrisi. Adams öne eğilme testinde skolyometre ile ≥5°–7° gövde rotasyon açısı grafi eşiğidir; oturarak Adams yapıldığında eğrilik kayboluyorsa bacak boyu farkına bağlı fonksiyonel eğriliktir!',
  ayirici:'Ağrılı skolyoz, hızlı ilerleme, SOL torakal eğri, erkek cinsiyet veya asimetrik karın derisi refleksi atipiktir → intraspinal patoloji (siringomiyeli/tümör) için MRG gerektirir.',
  goruntuleme:'Ayakta tam boy ön-arka/yan skolyoz grafisi (Cobb açısı ve Risser kemik olgunluğu).',
  yaklasim:'Büyüme çağında açıya göre gözlem, skolyoza özgü 3 boyutlu fizyoterapi egzersizleri (Schroth vb.), 20°–45° büyüme potansiyelinde korse, ileri açıda cerrahi.',
  testler:['adams','torakal_rotasyon'],
  yapilar:['torakal_omur','torakal_kaburga'],
  gorsel:[
   {tur:'sema',ad:'torakal_skolyoz',durum:{e:1,kam:1},vurgu:['omur','kambur'],yazi:'Adams öne eğilme testi: omur rotasyonu konveks taraftaki kaburgaları yükselterek kaburga kamburu yapar'},
   {tur:'kare',test:'adams',adim:2,yazi:'Adams testi: hekim hastanın arkasından teğet bakışla torakal ve lomber simetriyi karşılaştırır'}
  ],
  ara:['yapısal skolyoz','fonksiyonel eğrilik','kaburga kamburu','bacak boyu farkına','skolyoz']
 },

 aksiyel_spa:{
  ad:'Aksiyel spondiloartrit ve inflamatuvar sırt/bel ağrısı (ASAS)',
  en:'Axial spondyloarthritis & inflammatory back pain',
  bolge:'torakal',tur:'kume',
  ozet:'Sakroiliak eklemleri ve omurgayı tutan kronik inflamatuvar romatizmal hastalıktır (ankilozan spondilit ve radyografik olmayan aksiyel SpA).',
  mekanizma:'Entezit (bağ-kapsül kemik yapışma yeri inflamasyonu) sakroiliak eklemlerde, omur köşelerinde ve kostovertebral eklemlerde kemik iliği ödemi ve zamanla sindesmofit (ankiloz) oluşturur.',
  klinik:'ASAS İnflamatuvar Sırt/Bel Ağrısı Kriterleri (≥3 ay ağrıda 5’ten ≥4’ü): (1) Başlangıç yaşı <40, (2) Sinsi başlangıç, (3) Egzersizle/hareketle düzelme, (4) İstirahatle DÜZELMEME, (5) Gecenin ikinci yarısı uyandıran gece ağrısı + >30 dk sabah tutukluğu, yer değiştiren gluteal ağrı.',
  ayirici:'Mekanik bel/sırt ağrısı hareketle artar ve dinlenince hafifler; inflamatuvar ağrı TAM TERSİ davranır. Kostovertebral tutulum göğüs ekspansiyonunu (<2,5–5 cm), lomber tutulum Modifiye Schober’i (<5 cm artış) kısıtlar.',
  goruntuleme:'Pelvis ön-arka grafisi (sakroiliit); grafi normal erken evrede yağ baskılı (STIR) sakroiliak MRG ve HLA-B27 / CRP.',
  yaklasim:'Tanı gecikmesini önlemek için erken ROMATOLOJİ yönlendirmesi + düzenli omurga ekstansiyonu, göğüs ekspansiyonu/solunum ve aerobik egzersiz programı.',
  testler:['gogus_ekspansiyon','schober','thigh_thrust'],
  yapilar:['si_eklem','torakal_kv_eklem','omur_lomber'],
  gorsel:[
   {tur:'sema',ad:'torakal_kafes',durum:{ins:1,mez:1,fark:1},vurgu:['mez','kafes'],yazi:'Göğüs ekspansiyonu: 4. interkostal aralıkta maksimum ekspiryum-inspiryum çevre farkı kostovertebral hareketi ölçer'},
   {tur:'sema',ad:'lomber_schober',durum:{fl:1,m1:1,m2:1,olc:1},vurgu:['mez'],yazi:'Modifiye Schober: öne eğilmede 15 cm’lik bel işaretinin <20 cm’de kalması lomber fleksiyon kısıtını belgeler'}
  ],
  ara:['aksiyel spondiloartrit','inflamatuvar sırt ağrısı','inflamatuvar bel ağrısı','inflamatuvar sakroiliit','asas','schober','tam tersi']
 },

 kostotransvers_kostokondrit:{
  ad:'Kostotransvers eklem disfonksiyonu ve kostokondrit',
  en:'Costotransverse dysfunction & costochondritis',
  bolge:'torakal',tur:'lezyon',
  ozet:'Kaburganın arka ucundaki kostovertebral/kostotransvers eklemlerin mekanik disfonksiyonu veya önde sternum-kaburga kıkırdağı bileşkesinin (kostokondrit) ağrılı duyarlılığıdır.',
  mekanizma:'Derin inspiryum, öksürme ve gövde rotasyon-ekstansiyonu kaburga boynunu transvers çıkıntı üzerinde döndürerek arka kapsülü ya da ön kostokondral bileşkeyi yükler.',
  klinik:'Arka kaburga açısında (orta hattın 3–5 cm yanında) veya sternum kenarında derin nefesle bıçak gibi saplanan tek nokta ağrısı; kaburga yaylanma (rib springing) veya kostokondral palpasyonla hastanın tanıdık ağrısının tıpatıp üretilmesi.',
  ayirici:'Göğüs ve sırt ağrısında mekanik hassasiyet olsa bile koroner iskemi, pulmoner emboli, pnömotoraks ve zona (döküntü öncesi dermatomal yanma) mutlaka önce elenmelidir!',
  goruntuleme:'Travma veya kardiyopulmoner şüphede akciğer/kostal grafi ve EKG; izole kostokondrit klinik tanıdır.',
  yaklasim:'Kostotransvers eklem mobilizasyonu, torakal rotasyon ve diyafragmatik solunum eğitimi.',
  testler:['kot_yaylanma','torakal_pa','kot_kompresyon'],
  yapilar:['torakal_kv_eklem','torakal_kaburga','torakal_interkostal'],
  gorsel:[
   {tur:'sema',ad:'torakal_segment',durum:{kot:1,kisit:1},vurgu:['kv','kot'],yazi:'Kostotransvers eklem: orta hattın lateralinden kaburga açısına uygulanan yaylanma kuvveti eklemi seçici yükler'},
   {tur:'kare',test:'kot_yaylanma',adim:1,yazi:'Kaburga yaylanma (rib springing) testi: spinöz çıkıntı PA basısıyla kaburga açısı basısı karşılaştırılır'}
  ],
  ara:['kostotransvers eklem disfonksiyonu','kostotransvers','kostokondrit','tek noktada saplanan']
 },

 kompresyon_kirigi:{
  ad:'Vertebral kompresyon kırığı',
  en:'Vertebral compression fracture',
  bolge:'torakal',tur:'bayrak',
  ozet:'Osteoporoz, uzun süreli kortikosteroid kullanımı veya metastaz zemininde omur cisminin ön duvarının (en sık T11–L2 torakolomber bileşkede) hafif yükle ya da öksürükle bile kama şeklinde çökmesidir.',
  mekanizma:'Trabeküler kemik yoğunluğu azalan vertebra cismi, öne eğilme/kaldırma anında ön sütuna binen basma yükünü taşıyamaz ve kama kırığı oluşur.',
  klinik:'İleri yaş veya steroid kullanan hastada öne eğilme/öksürük sonrası başlayan ani kuşak tarzı sırt-bel ağrısı, ayakta durmakla artış, yatınca azalma, fokal kifoz ve ilgili spinöz çıkıntı perküsyonunda keskin hassasiyet.',
  ayirici:'Gece de geçmeyen, ateş veya kilo kaybıyla giden çökmede patolojik (metastatik/miyelom) kırık ve spondilodiskit araştırılmalıdır.',
  goruntuleme:'Yan torakolomber grafi (ön-orta-arka yükseklik kaybı); kırığın akut mu eski mi olduğunu (kemik iliği ödemi) ve kanal basısını görmek için STIR MRG.',
  yaklasim:'PA yaylanma, manipülasyon ve OMURGA FLEKSİYON egzersizleri KESİNLİKLE KONTRENDİKEDİR! Hekim/ortopedi değerlendirmesi, osteoporoz tedavisi, korseleme ve güvenli sırt ekstansör güçlendirme.',
  testler:['torakal_pa','kot_kompresyon'],
  yapilar:['torakal_omur','omur_lomber'],
  gorsel:[
   {tur:'ozel',ad:'kompresyon_kirigi',yazi:'Osteoporotik vertebra ön kama kompresyon kırığı: PA bası ve gövde fleksiyonu kesin kontrendikedir'}
  ],
  ara:['kompresyon kırığı','mekanik değildir']
 },

 kaburga_kirigi:{
  ad:'Kaburga kırığı, kontüzyon ve mekanik torakal ağrı',
  en:'Rib fracture & mechanical thoracic pain',
  bolge:'torakal',tur:'lezyon',
  ozet:'Göğüs kafesine künt travma veya şiddetli öksürük sonrası kaburga korteksinde kırık/kontüzyon gelişmesi ya da travmasız postüral/segmental mekanik sırt ağrısıdır.',
  mekanizma:'Göğüs kafesine ön-arka veya yanlardan uzak kompresyon uygulandığında (kot kompresyon testi) kırık uçları bükülerek kırık hattında keskin ağrı üretir.',
  klinik:'Kaburga kırığı: derin nefes, öksürük ve yatakta dönmeyle bıçak gibi saplanan yan göğüs ağrısı, krepitasyon ve uzak kompresyonda kırık noktasında ağrı. Mekanik torakal ağrı: uzun oturma/postürle artan orta hat ağrısı.',
  ayirici:'Kaburga travmasında nefes darlığı, taşikardi ve hipoksi varsa PNÖMOTORAKS / HEMOTORAKS; alt kaburga (9.–12.) kırıklarında karaciğer/dalak yaralanması acilen dışlanmalıdır!',
  goruntuleme:'Akciğer ve kostal grafi (pnömotoraks ve deplasman için); kıkırdak kaburga ve stres kırıklarında USG grafiden daha duyarlıdır.',
  yaklasim:'Kırık şüphesinde PA yaylanma ve göğüs sıkıştırma zorlanmaz; solunum fizyoterapisi (atelektazi/pnömoniyi önlemek için derin nefes + öksürük destekleme) esastır.',
  testler:['kot_kompresyon','torakal_pa'],
  yapilar:['torakal_kaburga','torakal_omur'],
  gorsel:[
   {tur:'sema',ad:'torakal_kafes',durum:{kirik:1,ap:1},vurgu:['kirik','kafes'],yazi:'Kot kompresyon mekanizması: göğüs kafesi önden-arkadan sıkıştırıldığında kırık kaburga yayında odak ağrı doğar'},
   {tur:'kare',test:'kot_kompresyon',adim:2,yazi:'Kaburga kompresyon testi: kırık şüphesinde nazik başlanır, şiddetli ağrı veya krepitasyonda hemen durulur'}
  ],
  ara:['kaburga kırığı, kontüzyon','kaburga kırığı','mekanik torakal ağrı']
 },

 // ==================== 7. LOMBER ====================
 lomber_radikulopati:{
  ad:'Lomber radikülopati ve disk hernisi (SLR ↔ Çapraz SLR)',
  en:'Lumbar radiculopathy & disc herniation',
  bolge:'lomber',tur:'kume',
  ozet:'Lomber disk hernisi veya foraminal darlığın sinir kökünü sıkıştırması ve kimyasal enflamasyonu sonucu dizin altına dermatomal yayılan ağrı, parestezi ve miyotom/refleks kaybıdır.',
  mekanizma:'En sık %90+ L4–L5 (L5 kökü: ayak sırtı duyusu, başparmak ekstansiyonu/topuk yürüyüşü) ve L5–S1 (S1 kökü: ayak dış kenarı, plantar fleksiyon/parmak ucu yürüyüşü, Aşil refleksi) tutulur; L2–L4 üst köklerde ise SLR değil FEMORAL sinir gerilim testi pozitiftir!',
  klinik:'SLR (Düz Bacak Kaldırma) 30°–70° arasında arka uyluk gerginliğini değil, dizin altına inen TANIDIK bacak ağrısını üretir. SLR DUYARLIDIR (0,91 — dışlamada güçlü); sağlam bacak kaldırılınca ağrılı bacakta şimşek çakan Çapraz SLR ise çok ÖZGÜLDÜR (0,88 — disk hernisini doğrulamada güçlü).',
  ayirici:'Faset, SİE ve gluteal kas ağrıları (somatik refere ağrı) genellikle dizin üstünde, sınırı belirsiz kalır ve nörolojik defisit yapmaz.',
  goruntuleme:'Kauda ekuina, ciddi/ilerleyici motor kayıp (düşük ayak) veya kırmızı bayrak yoksa ilk 4–6 hafta MRG gerekmez (disk hernilerinin çoğu kendiliğinden küçülür).',
  yaklasim:'Aktif kalma eğitimi, yön tercihi (santralizasyon) egzersizleri, nörodinamik mobilizasyon ve gövde kontrolü; ilerleyici düşük ayak veya kauda bulgusunda acil cerrahi.',
  testler:['slr','capraz_slr','slump','femoral'],
  yapilar:['kok_lomber','disk_lomber','lomber_n_ischiadicus','lomber_n_femoralis'],
  gorsel:[
   {tur:'sema',ad:'lomber_kok',durum:{ua:55,dors:1,g:0.9,fitik:1},vurgu:['fitik','kok','siyatik'],yazi:'SLR + dorsifleksiyon: L4–S1 sinir kökü fıtık üzerinden gerilerek dizin altına tanıdık dermatomal ağrı yayar'},
   {tur:'kare',test:'capraz_slr',adim:2,yazi:'Çapraz SLR: sağlam bacak kaldırıldığında dural kese kaymasıyla hasta bacakta ağrı (özgüllük 0,88)'}
  ],
  ara:['lomber radikülopati','radikülopatiyi','disk hernisi','l5 radikülopatisi','s1 radikülopatisi','l3–l4','yapısal ayrım','0,91','0,88']
 },

 santralizasyon:{
  ad:'Santralizasyon ve periferleşme (yön tercihi)',
  en:'Centralization & peripheralization (McKenzie)',
  bolge:'lomber',tur:'ilke',
  ozet:'Tekrarlı bel hareketleri (ör. tekrarlı ekstansiyon veya fleksiyon) sırasında bacağa/kalçaya yayılan ağrının kademeli olarak distalden çekilip bel orta hattına toplanmasıdır (santralizasyon).',
  mekanizma:'Yön tercihine uygun tekrarlı yükleme, disk içi nükleus yer değiştirmesini ve sinir kökü üzerindeki mekanik gerilimi azaltır; ters yönde ise ağrı bacağın daha uzağına yayılır (periferleşme).',
  klinik:'Santralizasyon belin kendi içinde anlık artsa bile bacak ağrısının silinmesi OLUMLU PROGNOZ ve doğru egzersiz yönü işaretidir (yüksek özgüllük); bacağa doğru periferleşme ve uyuşma artışı ise o hareket yönünü DURDURMA uyarısıdır.',
  ayirici:'Lomber ile sakroiliak/kalça ayrımında ilk basamaktır: tekrarlı bel hareketleri gluteal/kasık ağrısını santralize ediyorsa kaynak SİE değil lomber omurgadır!',
  goruntuleme:'Klinik sınıflama ve tedavi yanıtı rehberidir; görüntüleme gerektirmez.',
  yaklasim:'Santralizasyon sağlayan yön tercihinde düzenli ev egzersizi ve karşıt (periferleştiren) postürlerden geçici koruma.',
  testler:['santralizasyon'],
  yapilar:['disk_lomber','kok_lomber'],
  gorsel:[
   {tur:'sema',ad:'lomber_harita',durum:{dist:0.15,ekst:1,cevap:1},vurgu:['alan'],yazi:'Santralizasyon: tekrarlı yön tercihiyle baldır/uyluktaki yayılım çekilerek bel orta hattına toplanır'},
   {tur:'kare',test:'santralizasyon',adim:3,yazi:'Tekrarlı ekstansiyon sonrası ağrı haritasının proksimale çekilip çekilmediği sorgulanır'}
  ],
  ara:['santralizasyon: olumlu prognoz','santralizasyon','periferleşmesi','periferleşme']
 },

 kauda_ekuina:{
  ad:'Kauda ekuina sendromu',
  en:'Cauda equina syndrome (CES)',
  bolge:'lomber',tur:'bayrak',
  ozet:'L1–L2 altındaki lomber spinal kanalda büyük orta hat disk hernisi, tümör, hematom veya kırığın sakral/lomber kök demetini (kauda ekuina) topluca sıkıştırdığı CERRAHİ ACİLDİR.',
  mekanizma:'Alt lomber ve S2–S4 parasempatik/somatik köklerin basısı mesane, rektum ve perine duyusunu/sfinkter kontrolünü saatler içinde kalıcı olarak bozabilir.',
  klinik:'(1) EYER ANESTEZİSİ (perine, genital bölge, anüs çevresi ve iç uyluklarda uyuşma/tuvalet kâğıdını hissetmeme), (2) Yeni başlayan İDRAR RETANSİYONU veya taşma inkontinansı, (3) Fekal inkontinans / anal sfinkter tonus kaybı, (4) İki taraflı siyatalji veya ilerleyici iki bacak/ayak güçsüzlüğü, (5) Yeni cinsel işlev kaybı.',
  ayirici:'Beş bulgunun hepsinin bir arada olması beklenmez — TEK BİR BULGU ŞÜPHESİ BİLE YETERLİDİR! İdrar kaçırma gelişmişse (CES-R) prognoz daha ağırdır; retansiyon öncesi yakalamak hayati önem taşır.',
  goruntuleme:'ACİL LOMBER MRG (saatler içinde) ve işeme sonrası mesane rezidü (PVR) ölçümü.',
  yaklasim:'Fizik tedavi testiyle vakit kaybetme; AYNI GÜN ACİL SERVİS / BEYİN CERRAHİSİ SEVKİ (ilk 24–48 saatte cerrahi dekompresyon).',
  testler:['slr'],
  yapilar:['dura_lomber','kok_lomber'],
  gorsel:[
   {tur:'ozel',ad:'kauda',yazi:'Büyük santral disk hernisinin kauda ekuina kesesine basısı: eyer anestezisi + mesane/barsak = aynı gün acil cerrahi'}
  ],
  ara:['kauda ekuina sendromu','kauda ekuina','eyer anestezisi','tek bulgu yeterli','aynı gün acil sevk']
 },

 lomber_faset_instabilite:{
  ad:'Lomber faset, segmental instabilite ve spinal stenoz',
  en:'Lumbar facet pain, segmental instability & spinal stenosis',
  bolge:'lomber',tur:'sendrom',
  ozet:'Lomber arka faset eklemlerinin mekanik ağrısı, derin paraspinal kontrol eksikliği (spondilolistezis / klinik instabilite) veya ileri yaşta kanal darlığına bağlı nörojenik klaudikasyon tablosudur.',
  mekanizma:'Ekstansiyon hem fasetleri bastırır hem spinal kanalı daraltır: ayakta yürüdükçe bacaklara inen ağırlık/uyuşma öne eğilmekle (“alışveriş arabası işareti”) ve oturmakla açılıyorsa LOMBER SPİNAL STENOZ (nörojenik klaudikasyon) tipiktir!',
  klinik:'Faset/nonspesifik mekanik bel ağrısı: dizin üstünde kalan refere ağrı. Segmental instabilite: Prone instabilite testi pozitif. Spinal stenoz: >60 yaş, yürüyüşle artıp oturarak/öne eğilerek geçen iki bacak ağrısı.',
  ayirici:'Vasküler klaudikasyonda (periferik arter hastalığı) ağrı öne eğilmekle değil, ayakta dik DURMAKLA bile hızla geçer ve ayak nabızları zayıftır!',
  goruntuleme:'Kırmızı bayrak yoksa mekanik bel ağrısında görüntüleme gerekmez; dirençli nörojenik klaudikasyonda lomber MRG ve kayma için dinamik yan grafi.',
  yaklasim:'İnstabilitede kor stabilizasyon; spinal stenozda fleksiyon yönlü açıcı egzersizler, bisiklet ve yürüme kapasitesi eğitimi.',
  testler:['kemp','lomber_pa','prone_instabilite'],
  yapilar:['faset_lomber','multifidus_lomber','omur_lomber'],
  gorsel:[
   {tur:'sema',ad:'lomber_segment',durum:{ext:1,fagri:1,agri:1},vurgu:['faset'],yazi:'Lomber ekstansiyon + rotasyon arka faset eklemini ve daralmış spinal kanalı yükler'},
   {tur:'kare',test:'prone_instabilite',adim:2,yazi:'Prone instabilite testi: aktif ekstansör kasılmayla PA ağrısının kaybolması stabilizasyon yanıtını gösterir'}
  ],
  ara:['lomber spinal stenoz','nörojenik klaudikasyon','spondilolistezis','segmental instabilite','refere (somatik)','nonspesifik mekanik bel ağrısı','nonspesifik bel ağrısı','diskojenik bel ağrısı','merkezi duyarlılaşma','faset']
 },

 // ==================== 8. SAKROİLİAK EKLEM (SİE) ====================
 sie_agrisi_laslett:{
  ad:'Sakroiliak eklem ağrısı ve Laslett provokasyon kümesi',
  en:'Sacroiliac joint pain & Laslett cluster',
  bolge:'si',tur:'kume',
  ozet:'Sakrum ile ilium arasındaki yük aktarım ekleminin ve güçlü arka/ön bağlarının mekanik veya inflamatuvar ağrısı ve kanıta dayalı provokasyon kümesidir.',
  mekanizma:'Gillet, ayakta fleksiyon gibi “hareket palpasyonu” testlerinde SİE yalnızca 1°–3° oynadığı için değerlendiriciler arası güvenirlik ÇOK ZAYIFTIR; buna karşılık eklemi makaslayan/geren provokasyon kümesi yüksek tanısal değere sahiptir.',
  klinik:'Hasta ağrıyı tek parmakla PSİS’in hemen alt-içinde gösterir (Fortin parmak işareti); ağrı kalça ve arka uyluğa yansıyabilir ama genellikle dizin üstünde kalır. Laslett Kümesi (önce tekrarlı hareketle lomber santralizasyon DIŞLANDIKTAN sonra!): Distraksiyon, Thigh Thrust, Kompresyon, Sakral Thrust (ve Gaenslen) testlerinden ≥2/4 (veya ≥3/5) pozitifliği SİE olasılığını belirgin artırır (duyarlılık %88–94, özgüllük %78–79); hepsi negatifse dışlar!',
  ayirici:'Önce lomber kaynak (santralizasyon/SLR) ve kalça eklemi (FADIR / FABER kasık ağrısı) ayrılır; genç hastada sabah tutukluğu ve gece ağrısı varsa aksiyel SpA (sakroiliit) unutulmamalıdır.',
  goruntuleme:'Mekanik SİE ağrısında görüntüleme gerekmez; inflamatuvar sakroiliit şüphesinde pelvis grafisi ve STIR SİE MRG.',
  yaklasim:'Lumbopelvik motor kontrol, gluteus maksimus/medius ve derin gövde stabilizasyonu, gerektiğinde geçici pelvik kemer ve hasta eğitimi.',
  testler:['si_distraksiyon','thigh_thrust','si_kompresyon','sakral_thrust','gaenslen'],
  yapilar:['si_eklem','si_lig_arka','si_lig_uzun_dorsal'],
  gorsel:[
   {tur:'sema',ad:'si_halka',durum:{fh:1,mk:1,agri:1},vurgu:['sie','arka'],yazi:'Pelvik halka kesiti: Thigh Thrust ile femur üzerinden iletilen kuvvet iliumu arkaya iterek SİE’yi makaslar'},
   {tur:'kare',test:'si_distraksiyon',adim:2,yazi:'SİE Distraksiyon testi: iki SİAS’a dışa-arkaya basıyla ön SİE bağları gerilir ve tanıdık arka ağrı sorulur'}
  ],
  ara:['sakroiliak eklem ağrısı','laslett kümesi','tek parmakla psis','üçünün pozitif','ikisinin pozitif','en az ikisi','hepsi negatifse','hareket palpasyon','güvenirliği zayıf']
 },

 pelvik_kusak_agrisi:{
  ad:'Pelvik kuşak ağrısı (gebelik ve doğum sonrası)',
  en:'Pelvic girdle pain (PGP)',
  bolge:'si',tur:'sendrom',
  ozet:'Özellikle gebelikte ve doğum sonrasında hormonal bağ gevşekliği ve asimetrik kas kontrolü nedeniyle gövdeden bacaklara yük aktarımının (form + kuvvet kapanmasının) bozulmasıdır.',
  mekanizma:'SİE’nin kendi kilitli geometrisi (“form closure”) gevşediğinde, transversus abdominis, pelvik taban, multifidus ve gluteus maksimusun oluşturduğu dinamik sıkıştırma (“force closure”) yetersiz kalır.',
  klinik:'Arka pelviste (PSİS altı) ve/veya simfiz pubiste yürüme, yatakta dönme ve tek ayak yüklenmeyle ağrı. Aktif Düz Bacak Kaldırma (ASLR) testinde hasta bacağını “kurşun gibi ağır” hisseder; pelvis elle veya kemerle sıkıştırılınca bacağın kolayca kalkması yük aktarımı bozukluğunu doğrular (duyarlılık 0,87, özgüllük 0,94)!',
  ayirici:'Nörolojik kayıp ve dermatomal diz altı yayılım yoktur; lomber disk hernisinden SLR/nörolojik muayeneyle ayrılır.',
  goruntuleme:'Gebelikte radyasyondan kaçınılır; tanı kliniktir (ASLR + P4/Thigh Thrust + uzun dorsal bağ + simfiz palpasyonu).',
  yaklasim:'Asimetrik yüklenmeden kaçınma (yatakta dizler bitişik dönme), trokanterik pelvik destek kemeri ve transversus/gluteal/pelvik taban koordineli motor kontrol eğitimi.',
  testler:['aslr','thigh_thrust','uzun_dorsal'],
  yapilar:['si_eklem','si_lig_uzun_dorsal'],
  gorsel:[
   {tur:'sema',ad:'si_aslr',durum:{kal:1,zor:0.2,puan:1,kemer:1},vurgu:['kemer','sie'],yazi:'ASLR testi: pelvik kuşak dıştan desteklenince (kuvvet kapanması) bacağı kaldırma güçlüğü belirgin azalır'},
   {tur:'kare',test:'aslr',adim:3,yazi:'ASLR 2. aşama: iliumlar yanlardan sıkıştırılarak bacak kaldırma eforunun değişimi puanlanır'}
  ],
  ara:['pelvik kuşak ağrısı','yük aktarımı','0,87','0,94']
 },

 // ==================== 9. KALÇA ====================
 fai_cam_pincer:{
  ad:'Femoroasetabular sıkışma (FAİ: Cam ve Pincer)',
  en:'Femoroacetabular impingement (Cam & Pincer FAI)',
  bolge:'kalca',tur:'lezyon',
  ozet:'Femur baş-boyun bileşkesindeki küresellik kaybı (Cam/kam tümseği) veya asetabulumun aşırı örtücülüğü (Pincer/kıskaç) nedeniyle kalça fleksiyon ve iç rotasyonda erken kemik-labrum teması oluşmasıdır.',
  mekanizma:'Cam tipinde (genç sporcu erkeklerde sık) genişlemiş baş-boyun çıkıntısı fleksiyonda asetabulum kıkırdağını içeriden makaslar; Pincer tipinde derin/retrovert asetabulum dudağı labrumu femur boynuna karşı ezer; çoğunlukla karma (mikst) görülür.',
  klinik:'Genç-orta yaş aktif bireyde derin oturma, arabadan inme, çömelme ve yön değiştirmeyle artan derin KASIK ağrısı (“C işareti”); pasif iç rotasyon kısıtlılığı ve FADIR pozitifliği (%94–99 duyarlı, dışlamada çok güçlü!).',
  ayirici:'Belirtisiz sporcuların grafilerinde de Cam/Pincer morfolojisi çok sıktır: radyolojik şekil + klinik yakınma + FADIR birlikte olmadan “FAİ sendromu” tanısı konmaz! Koksartroz daha ileri yaşta genel dejenerasyondur.',
  goruntuleme:'Ayakta pelvis ön-arka ve 45° Dunn/kurbağa yan grafisi (alfa açısı, çaprazlaşma işareti); eşlik eden labrum ve kıkırdak hasarı için MRG / MR artrografi.',
  yaklasim:'Derin fleksiyon + iç rotasyon zorlamasının modifikasyonu, derin kalça rotatorları, gluteal ve lumbopelvik kontrol güçlendirme; konservatif tedaviye yanıtsız semptomatik olguda artroskopik osteoplasti.',
  testler:['fadir','scour','faber'],
  yapilar:['kalca_femur_boyun','kalca_labrum','kalca_eklem'],
  gorsel:[
   {tur:'sema',ad:'kalca_eklem',durum:{a:26,sik:1},vurgu:['cam','labrum'],yazi:'FAİ mekanizması: fleksiyon + addüksiyon + iç rotasyonda (FADIR) baş-boyun tümseği ön-üst labruma çarpar'},
   {tur:'kare',test:'fadir',adim:2,yazi:'FADIR testi: 90° fleksiyonda addüksiyon ve iç rotasyonla derin kasık ağrısı aranır'}
  ],
  ara:['femoroasetabular sıkışma','kemik morfolojisi','cam ve pincer','cam','pincer']
 },

 kalca_labrum_yirtigi:{
  ad:'Asetabular labrum yırtığı',
  en:'Acetabular labral tear',
  bolge:'kalca',tur:'lezyon',
  ozet:'Asetabulum yuvasını derinleştiren ve negatif basınçlı vakum contası sağlayan fibrokartilaj labrum halkasının (en sık ön-üst kadranda) yırtılmasıdır.',
  mekanizma:'Çoğunlukla altta yatan FAİ (Cam/Pincer) veya displazi zemininde tekrarlı sıkışma ve makaslama kuvvetleriyle ön-üst labrum asetabulum kenarından ayrılır.',
  klinik:'Derin kasık ağrısına ek olarak kalça dönüşlerinde AĞRILI KLİK, takılma, kilitlenme veya boşalma hissi; FADIR ve Scour testlerinde kasıkta mekanik takılma/ağrı.',
  ayirici:'Ağrısız, kasık dışında duyulan “atlayan kalça” (snapping hip) genellikle iliopsoas tendonunun veya iliotibial bandın kemik üzerinden atlamasıdır (eklem dışı) ve labrum yırtığıyla karıştırılmamalıdır.',
  goruntuleme:'3T MRG veya altın standart MR artrografi (kontrastın labrum tabanına geçişi); altta yatan FAİ/displazi kemik morfolojisi için direkt grafi.',
  yaklasim:'Kalça ve gövde nöromüsküler kontrol rehabilitasyonu, uç nokta sıkışma açılarından kaçınma; mekanik kilitlenme ve dirençli ağrıda artroskopik labrum onarımı.',
  testler:['fadir','scour','log_roll'],
  yapilar:['kalca_labrum','kalca_eklem'],
  gorsel:[
   {tur:'sema',ad:'kalca_eklem',durum:{a:24,sik:1,sup:1},vurgu:['labrum'],yazi:'Asetabulum kenarındaki fibrokartilaj labrum halkasında ön-üst yırtık ve sıkışma'},
   {tur:'kare',test:'scour',adim:2,yazi:'Kalça Scour (kadran) testi: eksenel bası altında yay çizilirken ağrılı klik ve takılma aranır'}
  ],
  ara:['asetabular labrum yırtığı','labrum yırtığı','labrum patolojisi','fibrokartilaj','takılma']
 },

 koksartroz:{
  ad:'Koksartroz (kalça osteoartriti)',
  en:'Hip osteoarthritis (coxarthrosis)',
  bolge:'kalca',tur:'lezyon',
  ozet:'Kalça eklemi hiyalin kıkırdağının ilerleyici dejenerasyonu, yük taşıyan üst-dış eklem aralığında daralma, osteofit, subkondral skleroz ve kapsül sertleşmesidir.',
  mekanizma:'Eklem kapsülü büzüştüğünde kalçanın kapsüler paternine uygun olarak İLK VE EN BELİRGİN KAYIP PASİF İÇ ROTASYONDA (<15°–20°) ve fleksiyonda gelişir.',
  klinik:'50 yaş üstü hastada yüklenmeyle artan kasık, ön uyluk ve sıklıkla DİZE YANSIYAN ağrı (diz muayenesi normal olan her diz ağrısında kalça iç rotasyonuna bak!), çorap/ayakkabı giymede zorluk ve <30–60 dk kısa sabah tutukluğu.',
  ayirici:'Büyük trokanter ağrısı kalça dış yanındadır ve iç rotasyon açıktır; lomber radikülopatide ağrı dizin altına iner ve SLR/nörolojik bulgu vardır.',
  goruntuleme:'Ayakta pelvis ön-arka grafisi (üst eklem aralığı daralması, osteofit, subkondral kist).',
  yaklasim:'Hasta eğitimi, kilo yönetimi, kara/su içi aerobik egzersiz, kalça abdüktör ve ekstansör güçlendirme, bastonu KARŞI (sağlam) elde kullanma; son evrede total kalça artroplastisi.',
  testler:['log_roll','faber','thomas'],
  yapilar:['kalca_eklem','kalca_kapsul'],
  gorsel:[
   {tur:'sema',ad:'kalca_ust',durum:{ir:1,olc:1},vurgu:['eklem'],yazi:'Kalça iç rotasyon açıklığı: koksartrozda en erken ve en belirgin kısıtlanan harekettir'},
   {tur:'kare',test:'log_roll',adim:2,yazi:'Log Roll testi: bacak uzatılmışken pasif iç-dış yuvarlama saf glenohumeral/koksofemoral kapsül ve yüzeyi sınar'}
  ],
  ara:['koksartroz','iç rotasyon kaybı','dize yansıyan ağrı','eklem dejenerasyonu']
 },

 btas_trendelenburg:{
  ad:'Büyük trokanter ağrı sendromu (BTAS) ve Trendelenburg',
  en:'Greater trochanteric pain syndrome & Trendelenburg sign',
  bolge:'kalca',tur:'sendrom',
  ozet:'Eskiden yalnızca “trokanterik bursit” sanılan, ancak temelinde gluteus medius ve minimus tendonlarının büyük trokanter yapışma yerindeki tendinopatisi (± ikincil bursit) ve iliotibial bant kompresyonunun yattığı lateral kalça ağrısıdır.',
  mekanizma:'Kalça addüksiyona düştüğünde (bacak bacak üstüne atma, yan yatma, tek ayakta pelvisin düşmesi) iliotibial bant büyük trokanter üzerinde gluteal tendonları kemik çıkıntıya karşı sıkıştırır!',
  klinik:'Gece ağrılı kalçası üzerine (ve üstteki bacak addüksiyona düştüğü için karşı tarafa bile!) yatamama, merdiven çıkma ağrısı, trokanter major palpasyon hassasiyeti ve 30 sn Tek Ayak Üzerinde Durma testinde lateral ağrı (%100 özgüllük!). Trendelenburg’da unutma: pelvisin düştüğü (havadaki) taraf değil, ÜZERİNE BASILAN tarafın gluteus mediusu zayıftır!',
  ayirici:'Kasık ağrısı ve iç rotasyon kısıtlılığı eklem içi (koksartroz/FAİ) tabloyu; uyuşma ve SLR pozitifliği L5 radikülopatisini gösterir.',
  goruntuleme:'Klinik tanı yeterlidir; dirençli güçsüzlükte gluteus medius tam kat yırtığı için USG veya MRG.',
  yaklasim:'KRİTİK: Gluteus tendonunu trokantere bastıran İTB/addüksiyon germelerinden, bacak bacak üstüne atmaktan ve kalça düşürerek durmaktan KAÇIN! Yatak bacak arasına yastık + izometrik ve ağır-yavaş kalça abdüktör yüklemesi.',
  testler:['trendelenburg','ober'],
  yapilar:['kalca_gluteus_medius','kalca_trokanter_bursa','kalca_itb'],
  gorsel:[
   {tur:'sema',ad:'kalca_on',durum:{tek:1,tilt:10,gm:0.1,pat:1},vurgu:['gm','pelvis'],yazi:'Trendelenburg mekanizması: basan taraftaki gluteus medius zayıf olduğunda karşı (havadaki) pelvis aşağı düşer'},
   {tur:'kare',test:'trendelenburg',adim:2,yazi:'Trendelenburg testi: 30 sn tek ayak duruşta hem pelvik düşme hem lateral trokanter ağrısı izlenir'}
  ],
  ara:['büyük trokanter ağrı sendromu','gluteal tendinopati, bursit','gluteal tendinopati','trokanterik bursit','düşen değil, basan taraf']
 },

 derin_gluteal_sendrom:{
  ad:'Derin gluteal (piriformis) sendromu',
  en:'Deep gluteal / piriformis syndrome',
  bolge:'kalca',tur:'sendrom',
  ozet:'Siyatik sinirin lomber omurga dışında, derin gluteal aralıkta (piriformis, gemellus-obturator internus veya hamstring proksimali çevresinde) mekanik sıkışması/irritasyonudur.',
  mekanizma:'Kalça Fleksiyon + Addüksiyon + İç Rotasyona (FAIR pozisyonu) alındığında piriformis kası gerilerek altından (veya lifleri arasından) geçen siyatik siniri sıkıştırır.',
  klinik:'Sert sandalyede uzun süre OTURMAKLA artan derin kalça ortası (kaba et) ağrısı ve arka uyluğa/bacağa yayılan siyatik benzeri sızı; siyatik çentik palpasyon hassasiyeti ve FAIR testinde tanıdık derin gluteal-siyatik ağrı.',
  ayirici:'Gerçek siyataljinin %90+ nedeni LOMBER DİSK HERNİSİ / RADİKÜLOPATİDİR; derin gluteal sendrom demeden önce tekrarlı bel hareketleri, SLR ve tam lomber nörolojik muayene (miyotom/refleks) mutlaka yapılmalıdır!',
  goruntuleme:'Lomber patolojiyi dışlamak için lomber MRG; derin gluteal kitle/anatomik varyasyon şüphesinde pelvik MR nörografi.',
  yaklasim:'Cüzdan üstüne ve sert zemine uzun oturmaktan kaçınma, siyatik sinir kaydırma (slider), kalça ekstansör/abdüktör güçlendirme ve aşırı piriformis gerilimi varsa yumuşak doku/germe dengesi.',
  testler:['fadir','slr'],
  yapilar:['lomber_n_ischiadicus','kalca_eklem'],
  gorsel:[
   {tur:'sema',ad:'kalca_ust',durum:{ir:1,tp:1},vurgu:['piriformis','siyatik'],yazi:'Derin gluteal aralık: iç rotasyonda gerilen piriformis altında siyatik sinir komşuluğu'},
   {tur:'kare',test:'fadir',adim:2,yazi:'FADIR vs FAIR ayrımı: kasık ağrısı eklem içini, derin gluteal/bacak yayılımı derin gluteal aralığı düşündürür'}
  ],
  ara:['derin gluteal sendrom','piriformis sendromu','lomber nörolojik muayeneyi']
 },

 iliopsoas_tendinopati:{
  ad:'İliopsoas tendinopatisi, bursiti ve kısalığı',
  en:'Iliopsoas tendinopathy, bursitis & contracture',
  bolge:'kalca',tur:'lezyon',
  ozet:'Kalçanın ana fleksörü olan iliopsoas kas-tendon biriminin ön asetabulum kenarı ve iliopektineal eminens üzerindeki aşırı yüklenme ağrısı, atlayan kalça (“internal snapping”) veya fleksiyon kontraktürüdür.',
  mekanizma:'Kalça fleksiyondan ekstansiyona inerken gergin iliopsoas tendonu femur başı veya iliopektineal kabartı üzerinden atlayarak derin ön kasıkta duyulur “tık” üretir; kısalığında ise Thomas testinde masada kalan uyluk yukarı kalkar.',
  klinik:'Ön kalça-kasıkta merdiven çıkma, yokuş yukarı yürüme, mekik veya bacağı düz kaldırmayla (Stinchfield dirençli SLR) artan ağrı; Thomas testinde kalça fleksiyon kontraktürü.',
  ayirici:'Stinchfield testi eklem basıncını da artırdığı için hem iliopsoas patolojisinde hem eklem içi (FAİ/koksartroz/femur boynu stres kırığı) lezyonda pozitifleşir; pasif Log Roll ağrısızsa iliopsoas olasılığı güçlenir.',
  goruntuleme:'Dinamik USG tendon atlamasını ve iliopsoas bursitini gerçek zamanlı gösterir.',
  yaklasim:'Kalça fleksör esnekliği, lumbopelvik nötr kontrol ve kademeli eksantrik/izometrik kalça fleksör + gluteal güçlendirme.',
  testler:['thomas','stinchfield'],
  yapilar:['kalca_iliopsoas','kalca_rektus_femoris'],
  gorsel:[
   {tur:'sema',ad:'kalca_yan',durum:{kf:1,dz:90,kars:1,gi:1},vurgu:['psoas','rf'],yazi:'Thomas testi: karşı uyluk göğse çekilip bel düzleştirildiğinde kısa iliopsoas masadaki uyluğu havaya kaldırır'},
   {tur:'kare',test:'stinchfield',adim:2,yazi:'Stinchfield testi: diz düz 20°–30° kaldırılmış bacağa direnç verildiğinde ön kalça/kasık ağrısı'}
  ],
  ara:['iliopsoas tendinopatisi','iliopsoas','kalça fleksiyon kontraktürü']
 },

 // ==================== 10. DİZ ====================
 ocb_yirtigi:{
  ad:'Ön çapraz bağ (ÖÇB) yırtığı ve akut hemartroz',
  en:'Anterior cruciate ligament (ACL) tear',
  bolge:'diz',tur:'lezyon',
  ozet:'Tibianın femura göre öne kaymasını ve iç rotasyonunu sınırlayan ÖÇB’nin çoğunlukla temassız sabit ayak üzerinde dönme/kesme veya sıçramadan iniş (dinamik valgus) sırasında kopmasıdır.',
  mekanizma:'ÖÇB zengin damarlı sinovyal kılıfla sarılı olduğu için koptuğunda eklem içine kanama olur ve SAATLER İÇİNDE (ilk 2–6 saat) gergin şişlik (HEMARTROZ) gelişir.',
  klinik:'Travma anında duyulan/hissedilen “POP” sesi, spora devam edememe, saatler içinde hemartroz ve sonrasında dönüşlerde dizde “boşalma” (giving way) hissi. Akut dizde en duyarlı ve en değerli test LACHMAN’dır (20°–30° fleksiyonda yumuşak son nokta); PİVOT SHİFT ise en özgül (%98) doğrulama testidir.',
  ayirici:'Akut ağrılı şiş dizde hamstring spazmı tibiayı geriye çekerek Lachman ve özellikle Ön Çekmeceyi yanlış negatif çıkarabilir (birkaç gün sonra muayeneyi tekrarla!). Menisküs yırtığında şişlik saatler içinde değil, ertesi gün ve daha hafif gelişir.',
  goruntuleme:'Segond avulsiyon kırığı ve osteokondral kırığı dışlamak için Ottawa kuralına göre grafi; ÖÇB ve eşlik eden menisküs/İYB (“mutsuz üçlü”) için diz MRG.',
  yaklasim:'Akut dönemde şişlik kontrolü, tam diz ekstansiyonunun erken kazanılması ve kuadriseps aktivasyonu; genç/dönüşlü spor yapanlarda ÖÇB rekonstrüksiyonu veya koperlarda yoğun nöromüsküler rehabilitasyon.',
  testler:['lachman','pivot','diz_on_cekmece','efuzyon'],
  yapilar:['diz_ack','diz_tibia','diz_femur'],
  gorsel:[
   {tur:'sema',ad:'diz_yan',durum:{fl:25,ack:0,on:1,it:1},vurgu:['ack','tibia'],yazi:'Lachman mekanizması (20°–30° fleksiyon): ÖÇB kopuk olduğunda tibia öne engelsiz kayar ve sert son nokta kaybolur'},
   {tur:'kare',test:'lachman',adim:2,yazi:'Lachman testi: akut dizde hamstring frenlemesinden en az etkilenen altın standart klinik ÖÇB testidir'}
  ],
  ara:['ön çapraz bağ yırtığı','öçb yırtığı şüphesi','öçb yırtığını dışlamaz','öçb yırtığını','öçb yırtığı','saatler içinde','hemartroz','doğrular']
 },

 arka_capraz_yan_bag:{
  ad:'Arka çapraz bağ ve yan bağ (İYB / DYB) yaralanmaları',
  en:'PCL, MCL & LCL / posterolateral corner injuries',
  bolge:'diz',tur:'lezyon',
  ozet:'Bükülü dizin ön yüzüne darbeyle (“torpido travması”) AÇB’nin, dıştan valgus darbesiyle İç Yan Bağın (İYB/MCL) veya içten varus kuvvetiyle Dış Yan Bağ (DYB/LCL) ve arka-dış köşenin yaralanmasıdır.',
  mekanizma:'30° fleksiyondaki valgus/varus stresi yan bağları izole sınar; TAM EKSTANSİYONDA (0°) bile eklem açılıyorsa yan bağın yanında çapraz bağlar ve arka kapsül de yırtılmış demektir! AÇB kopuğunda tibia arkaya çöker (“posterior sag”) — kontrol edilmezse öne çekiş yanlışlıkla ÖÇB yırtığı sanılabilir!',
  klinik:'Yan bağ hattında hassasiyet ve 30° stres testinde açılma/yumuşak son nokta; AÇB’de tibial tüberkül basamağının kaybolması ve Arka Çekmece pozitifliği.',
  ayirici:'Varus testi pozitifliğinde arka-dış köşe (posterolateral corner) mutlaka araştırılmalıdır: gözden kaçarsa yapılan ÖÇB/AÇB grefti erken gevşer ve başarısız olur.',
  goruntuleme:'Stres/avulsiyon kırıkları için grafi; çoklu bağ ve arka-dış köşe için diz MRG.',
  yaklasim:'İzole evre I–II İYB yırtıkları menteşeli dizlik ve erken kontrollü rehabilitasyonla çok iyi iyileşir; tam ekstansiyon açılması, DYB/arka-dış köşe ve kombine yırtıklarda ortopedik cerrahi değerlendirme.',
  testler:['diz_valgus','diz_varus','diz_arka_cekmece'],
  yapilar:['diz_ark','diz_mkl','diz_lkl'],
  gorsel:[
   {tur:'sema',ad:'diz_on',durum:{v:1,fl:25,mkl:0,it:1},vurgu:['mkl'],yazi:'Valgus stres (30° fleksiyon): iç yan bağ (İYB) kopuğunda medial eklem aralığı açılır'},
   {tur:'kare',test:'diz_arka_cekmece',adim:1,yazi:'Arka çekmeceden önce her zaman 90°’de tibianın arkaya sarkması (posterior sag) yandan kontrol edilir'}
  ],
  ara:['çapraz bağ ve kapsül','arka dış köşe','iç yan bağ yaralanması']
 },

 meniskus_yirtigi:{
  ad:'Menisküs yırtığı',
  en:'Meniscal tear',
  bolge:'diz',tur:'lezyon',
  ozet:'Femur kondilleri ile tibia platosu arasında yük dağıtan ve şok emen C-biçimli fibrokartilaj iç veya dış menisküsün gençte burulma travmasıyla, orta-ileri yaşta dejenerasyonla yırtılmasıdır.',
  mekanizma:'Daha az hareketli olduğu için İÇ (medial) menisküs daha sık yırtılır; kova sapı yırtıkta kopan parça eklem çentiğine sıkışarak dizin tam açılmasını mekanik olarak kilitler (“gerçek kilitlenme”).',
  klinik:'Yük altında dönme/çömelmeyle eklem çizgisinde batıcı ağrı, gecikmiş (12–24 saat sonra) hafif-orta efüzyon, takılma/kilitlenme. Tek test yetmez: Eklem Hattı Hassasiyeti (duyarlı) + McMurray (pasif, özgül) + Thessaly (yük altında 20° dönüş) birlikte değerlendirilir.',
  ayirici:'45–50 yaş üstü diz MRG’lerinde belirtisiz dejeneratif yatay menisküs yırtığı çok sıktır (gonartrozun doğal parçasıdır); gerçek mekanik kilitlenme yoksa ağrının nedeni çoğu kez osteoartrittir.',
  goruntuleme:'Mekanik kilitlenme veya cerrahi planlanan genç travmatik yırtıkta diz MRG; ileri yaşta önce ayakta ön-arka/yan yüklenmeli diz grafisi.',
  yaklasim:'Dejeneratif yırtıklarda egzersiz tedavisi artroskopik parsiyel menisektomi kadar etkilidir (ilk seçenek fizyoterapidir!); gerçek kilitli kova sapı yırtıkta ve genç dikilebilir (kırmızı bölge) yırtıkta artroskopik menisküs ONARIMI.',
  testler:['mcmurray','thessaly','eklem_hatti'],
  yapilar:['diz_menisk_med','diz_menisk_lat'],
  gorsel:[
   {tur:'sema',ad:'diz_ust',durum:{rot:25,yuk:1,yir:1,kon:0.4,tik:1},vurgu:['menisk','yirtik'],yazi:'Tibial plato üstten görünüm: femur kondili dönerek basarken yırtık menisküs arka boynuzu sıkışır'},
   {tur:'kare',test:'thessaly',adim:2,yazi:'Thessaly testi: tek ayak 20° fleksiyonda yük altında içe-dışa dönüşle eklem çizgisi ağrısı/takılması'}
  ],
  ara:['menisküs yırtığı','iç menisküs','dış menisküs','yüksüz, pasif','ayakta, yük altında']
 },

 patellofemoral_instabilite:{
  ad:'Patellofemoral ağrı sendromu ve patellar instabilite',
  en:'Patellofemoral pain & lateral patellar instability',
  bolge:'diz',tur:'sendrom',
  ozet:'Troklea oluğunda patellanın aşırı yüklenmesi/iz sürme bozukluğuna bağlı yaygın ön diz ağrısı (PFAS) veya medial patellofemoral bağ (MPFL) yırtığıyla patellanın dışa çıkmasıdır.',
  mekanizma:'Kalça abdüktör ve dış rotator zayıflığı femurun içe dönmesine (dinamik valgus) yol açarak patellayı dış troklea dudaklarına bastırır; patellar çıkıkların neredeyse tamamı LATERALE olur ve MPFL yırtılır.',
  klinik:'PFAS: merdiven inip çıkma, çömelme, koşma ve uzun süre diz bükülü oturmada (“sinema belirtisi”) yaygın patella arkası/çevresi ağrı. Patellar instabilite: dönerken dizkapağının dışa kayma öyküsü, hemartroz ve Patella Kaygı (Apprehension) testinde patella dışa itilince kaçınma/endişe.',
  ayirici:'Ağrı patella alt kutbunda tek parmakla gösterilen noktasal tendon üzerindeyse patellar tendinopati (“sıçrayıcı dizi”), büyüme çağında tibial tüberküldeyse Osgood-Schlatter düşünülür; çocuk/adölesan ön diz ağrısında KALÇA (epifiz kayması/Perthes) mutlaka muayene edilir!',
  goruntuleme:'PFAS klinik tanıdır; çıkık öyküsünde osteokondral kırık ve troklear displazi için ön-arka, yan (Insall-Salvati) ve tanjansiyel (Merchant) grafi + MRG.',
  yaklasim:'Kanıt düzeyi en yüksek yaklaşım HEM KUADRİSEPS HEM PROKSİMAL KALÇA ABDÜKTÖR VE DIŞ ROTATOR güçlendirmesinin birlikte uygulanması, yük yönetimi ve geçici patellar bantlamadır.',
  testler:['patella_kaygi','ober','ely'],
  yapilar:['diz_patella','diz_mpfl','diz_femur'],
  gorsel:[
   {tur:'sema',ad:'diz_pf',durum:{lat:0.85,kay:1},vurgu:['patella','mpfl'],yazi:'Aksiyel patellofemoral oluk: patella laterale itildiğinde gevşek/yırtık MPFL gerilir ve çıkık kaygısı doğar'},
   {tur:'kare',test:'patella_kaygi',adim:2,yazi:'Patella Apprehension testi: diz ~20°–30° hafif fleksiyondayken patellaya nazik lateral itiş'}
  ],
  ara:['patellofemoral ağrı · patellar instabilite','patellofemoral ağrı','patellar instabilite','patellar çıkık','kalça abdüktör ve dış rotator gücünü']
 },

 patellar_tendinopati_osgood:{
  ad:'Patellar tendinopati (sıçrayıcı dizi) ve Osgood-Schlatter',
  en:'Patellar tendinopathy & Osgood-Schlatter disease',
  bolge:'diz',tur:'lezyon',
  ozet:'Ekstansör mekanizmanın erişkinde patella alt kutbundaki aşırı yüklenme tendinopatisi (“jumper’s knee”) veya hızlı boy atan adölesanda tibial tüberkül büyüme plağındaki traksiyon apofiziti (Osgood-Schlatter) tablosudur.',
  mekanizma:'Tekrarlı sıçrama, iniş ve ani yavaşlama patellar tendona yüksek enerji depolama-boşaltma yükü bindirir.',
  klinik:'Patellar tendinopati: ağrı yaygın değildir, hasta PATELLA ALT KUTBUNU TEK PARMAKLA gösterir ve eğimli zeminde tek bacak çömelmeyle (decline squat) anında uyarılır. Osgood-Schlatter: 10–15 yaş sporcu çocukta tibial tüberkülde belirgin kemik şişlik ve diz çökme/koşma ağrısı.',
  ayirici:'Patellofemoral ağrı patella arkasında/çevresinde yaygındır; tendinopati tendon üzerinde noktasaldır ve yük arttıkça doğrusal ("doz-bağımlı") artar.',
  goruntuleme:'Tanı kliniktir; USG/MRG patella alt kutbunda derin lif kalınlaşmasını gösterir.',
  yaklasim:'Tam istirahat tendonu daha da zayıflatır! Ağrı-izlemli izometrik (45 sn × 5 kuadriseps tutma — analjezik etki) → ağır-yavaş izotonik yükleme (HSR) → enerji depolama ve spora dönüş.',
  testler:['ely','patella_kaygi'],
  yapilar:['diz_patella','diz_tibia','kalca_rektus_femoris'],
  gorsel:[
   {tur:'sema',ad:'diz_yan',durum:{fl:25,ack:1,ark:1},vurgu:['patella','tibia'],yazi:'Ekstansör hat: patella alt kutbu (patellar tendinopati) vs tibial tüberkül apofizi (Osgood-Schlatter)'},
   {tur:'kare',test:'ely',adim:2,yazi:'Ely testi: ekstansör zincirde rektus femoris gerginliğini değerlendirir'}
  ],
  ara:['patellar tendinopati','sıçrayıcı dizi','osgood-schlatter']
 },

 gonartroz:{
  ad:'Gonartroz (diz osteoartriti)',
  en:'Knee osteoarthritis (gonarthrosis)',
  bolge:'diz',tur:'lezyon',
  ozet:'Diz eklemi kıkırdağının (en sık yükün daha fazla bindiği medial tibiofemoral ve patellofemoral kompartmanda) aşınması, subkondral kemik yeniden şekillenmesi ve düşük dereceli sinovit tablosudur.',
  mekanizma:'Kıkırdak incelmesi ve menisküs ekstrüzyonu medial aralığı daraltarak zamanla varus dizilimi ve kenar osteofitleri oluşturur.',
  klinik:'45–50 yaş üstü, aktivite/merdivenle artan diz ağrısı, <30 dakika kısa sabah tutukluğu (EULAR klinik tanı kriterleri!), hareketle krepitasyon, kemik genişlemesi ve alevlenmelerde efüzyon.',
  ayirici:'Uzun (>60 dk) sabah tutukluğu, simetrik el-bilek tutulumu ve belirgin sıcaklıkta inflamatuvar artrit (RA, kristal artropati) ayrılmalıdır.',
  goruntuleme:'Tipik EULAR kriterlerini karşılayan hastada tanı için grafi şart bile değildir; çekilecekse mutlaka AYAKTA YÜK VEREREK ön-arka + yan grafi çekilmelidir (yatarak çekilen grafi daralmayı gizler!).',
  yaklasim:'Birinci basamak temel tedavi: hasta eğitimi, kilo kontrolü ve yapılandırılmış kara/su içi güçlendirme + aerobik egzersizdir (cerrahi öncesi her evrede).',
  testler:['efuzyon','eklem_hatti'],
  yapilar:['diz_femur','diz_tibia','diz_menisk_med'],
  gorsel:[
   {tur:'ozel',ad:'gonartroz',yazi:'Medial kompartman gonartrozu: yük altında daralmış iç eklem aralığı, subkondral skleroz, osteofit ve varus aksı'},
   {tur:'kare',test:'efuzyon',adim:2,yazi:'Süpürme (brush/stroke) testi: gonartroz alevlenmelerinde az-orta eklem içi efüzyonu saptar'}
  ],
  ara:['medial gonartroz','gonartroz']
 },

 itb_sendromu:{
  ad:'İliotibial bant (İTB) sendromu',
  en:'Iliotibial band syndrome',
  bolge:'diz',tur:'sendrom',
  ozet:'Uzun mesafe koşucularında ve bisikletçilerde iliotibial bandın distal ucunun dizin dış yanında lateral femoral epikondil üzerindeki yağ yastıkçığını tekrarlı sıkıştırmasıdır.',
  mekanizma:'Diz ~20°–30° fleksiyondan geçerken (ayak yere basma fazı) İTB lateral femoral epikondil üzerinde maksimum kompresyon uygular; kalça abdüktör yorgunluğu bu gerilimi artırır.',
  klinik:'Koşunun belirli bir kilometresinde başlayan, yokuş aşağı koşarken şiddetlenen, lateral eklem çizgisinin 2–3 cm ÜSTÜNDE (lateral femoral epikondilde) yanıcı dış diz ağrısı.',
  ayirici:'Dış menisküs yırtığında ağrı ve hassasiyet epikondilde değil, 2–3 cm alttaki lateral eklem hattındadır ve kilitlenme/şişlik eşlik edebilir.',
  goruntuleme:'Tanı kliniktir; atipik olguda dış menisküs/DYB ayrımı için MRG.',
  yaklasim:'Koşu hacmi/yokuş aşağı yük modifikasyonu, adım kadansını artırma ve kalça abdüktör/dış rotator (gluteus medius-maksimus) güçlendirme.',
  testler:['ober','eklem_hatti'],
  yapilar:['kalca_itb','kalca_gluteus_medius'],
  gorsel:[
   {tur:'kare',test:'ober',adim:2,yazi:'Ober testi: pelvis sabitken üstteki uyluğun masaya düşmemesi İTB-TFL gerginliğini gösterir'},
   {tur:'sema',ad:'diz_on',durum:{fl:25,lkl:1},vurgu:['lkl'],yazi:'Lateral diz ayrımı: İTB ağrısı lateral femoral epikondilde (üstte), dış menisküs ağrısı eklem çizgisindedir'}
  ],
  ara:['iliotibial bant sendromu']
 },

 baker_dvt:{
  ad:'Baker (popliteal) kisti ve Derin Ven Trombozu (DVT) ayrımı',
  en:'Baker cyst vs deep vein thrombosis (DVT)',
  bolge:'diz',tur:'bayrak',
  ozet:'Popliteal çukurda gastroknemius-semimembranosus bursasının eklem içi sıvıyla dolması (Baker kisti) ile popliteal/baldır derin toplardamarlarında pıhtı oluşmasının (DVT — pulmoner emboli riski!) kritik ayırıcı tanısıdır.',
  mekanizma:'Erişkinde Baker kisti neredeyse her zaman eklem içi bir patolojinin (menisküs yırtığı veya gonartroz) ürettiği sinovyal sıvının tek yönlü valfle arkaya kaçmasıdır. Kist patlarsa sıvı baldıra sızarak DVT’yi birebir taklit eden akut şişlik ve ağrı yapar (“psödotromboflebit”)!',
  klinik:'Baker kisti: diz arkasında dolgunluk, tam ekstansiyonda belirginleşip fleksiyonda yumuşayan (Foucher belirtisi) kitle. DVT kırmızı bayrağı: tek taraflı bütün baldırda çap artışı (>3 cm), gerginlik, sıcaklık, gode bırakan ödem ve risk öyküsü (cerrahi, immobilizasyon, uzun yolculuk, kanser, OKS).',
  ayirici:'HAYATİ KURAL: Homans belirtisi güvenilmezdir! Tek taraflı akut şiş, sıcak ve ağrılı baldırda yalnızca fizik muayeneyle rüptüre Baker kisti ile DVT ayrılmaz (ikisi aynı anda da bulunabilir!).',
  goruntuleme:'DVT şüphesinde Wells skoru + D-dimer ve ACİL VENÖZ DOPPLER USG (hem venöz pıhtıyı hem rüptüre Baker kistini aynı anda gösterir).',
  yaklasim:'DVT dışlanana kadar baldır masajı, sıcak uygulama, kompresyon veya aktif egzersiz KESİNLİKLE YAPILMAZ; aynı gün hekim/acil sevki yapılır.',
  testler:['efuzyon'],
  yapilar:['diz_sinovya'],
  gorsel:[
   {tur:'ozel',ad:'baker_dvt',yazi:'Popliteal Baker kisti (ve baldır sızıntısı) vs Derin Ven Trombozu: tek taraflı şiş-sıcak baldırda önce Doppler USG!'}
  ],
  ara:['baker kisti · dvt ayırıcı tanısı','baker kisti','derin ven trombozu','dvt']
 },

 ottawa_diz:{
  ad:'Ottawa diz kuralları',
  en:'Ottawa knee rules',
  bolge:'diz',tur:'kume',
  ozet:'Akut diz travması sonrası gereksiz röntgen çekimini azaltırken klinik açıdan anlamlı kırıkları %100’e yakın duyarlılıkla yakalayan doğrulanmış karar kuralıdır.',
  mekanizma:'Yüksek duyarlılık (~%98,5–100) sayesinde beş kriterin TAMAMI NEGATİFSE diz kırığı yüksek güvenle dışlanır (SnNout).',
  klinik:'Akut diz travmasında şu 5 kriterden HERHANGİ BİRİ varsa diz grafisi istenir: (1) Yaş ≥55, (2) İzole patella kemik hassasiyeti, (3) Fibula başı hassasiyeti, (4) Dizi 90° fleksiyona bükememe, (5) Yaralanma anında ve muayenede üst üste 4 adım yük vererek yürüyememe.',
  ayirici:'Pozitif olması “kesin kırık var” demek değildir (özgüllük ~%49), yalnızca bağ/menisküs testlerinden önce grafi çekilmesi gerektiğini söyler.',
  goruntuleme:'Kriter pozitifliğinde en az iki yönlü diz grafisi.',
  yaklasim:'Kriterlerden biri pozitifse zorlu bağ provokasyonu yapmadan önce grafi için yönlendir.',
  testler:['efuzyon','lachman'],
  yapilar:['diz_patella','diz_tibia'],
  gorsel:[
   {tur:'ozel',ad:'ottawa_diz',yazi:'Ottawa diz kuralının 5 kriteri: ≥55 yaş, izole patella, fibula başı, <90° fleksiyon, 4 adım atamama'}
  ],
  ara:['ottawa diz kuralı','herhangi biri']
 },

 // ==================== 11. AYAK VE AYAK BİLEĞİ ====================
 lateral_bag_burkulmasi:{
  ad:'Lateral ayak bileği bağ burkulması (ATFL ve CFL)',
  en:'Lateral ankle ligament sprain (ATFL & CFL)',
  bolge:'ayak',tur:'lezyon',
  ozet:'Ayak bileğinin plantar fleksiyon ve inversiyonda burkulmasıyla dış yan bağların — önce ve en sık ATFL (ön talofibular), daha şiddetli travmada CFL (kalkaneofibular) — gerilmesi veya yırtılmasıdır.',
  mekanizma:'Plantar fleksiyonda talusun dar arka kısmı mortise girdiği için kemik stabilite azalır ve yük ATFL’ye biner; Ön Çekmece talusu öne çekip ATFL’yi, Talar Tilt kalkaneusu içe devirip CFL’yi sınar.',
  klinik:'Dış malleol önünde/altında şişlik, ekimoz ve ATFL üzerinde hassasiyet (ATFL hassasiyeti yoksa yırtık olasılığı çok düşüktür!). ÖNEMLİ KANIT: İlk 48 saatte ağrı ve ödem testi gizler; travmadan 4–5 GÜN SONRA yapılan gecikmeli fizik muayene ATFL tam kat yırtığını MRG’ye yakın doğrulukla (%96 duyarlılık, %84 özgüllük) saptar!',
  ayirici:'Önce Ottawa kuralıyla kırık, ardından Kleiger/Squeeze ile sindesmoz ve 5. metatars tabanı/peroneal tendonlar taranmalıdır.',
  goruntuleme:'Ottawa ayak bileği kuralları negatifse akut grafi gerekmez.',
  yaklasim:'Uzun alçı immobilizasyonu yerine fonksiyonel yarı-rijit ayak bileği ortezi/bantlama, erken tolere edilen yük verme, dorsifleksiyon EHA, peroneal güçlendirme ve denge/propriosepsiyon eğitimi (kronik instabiliteyi ve nüksü %40–50 azaltır!).',
  testler:['ayak_on_cekmece','talar_tilt','ottawa_ayak'],
  yapilar:['ayak_atfl','ayak_cfl','ayak_talus'],
  gorsel:[
   {tur:'sema',ad:'ayak_yan',durum:{on:1,kuv:1,yirtik:1},vurgu:['atfl','cfl'],yazi:'Lateral ayak bileği: ATFL yırtığında ön çekmece manevrasıyla talus tibia altından öne kayar'},
   {tur:'kare',test:'ayak_on_cekmece',adim:2,yazi:'Ayak bileği ön çekmece testi: diz bükülü (gastroknemius gevşek) ve ~10°–20° plantar fleksiyonda uygulanır'}
  ],
  ara:['lateral bağ burkulması','lateral bağ yırtığı','lateral bağ','beşinci günde yapılan gecikmeli muayene','negatif olması tek başına dışlamaz','atfl','cfl']
 },

 sindesmoz_yaralanmasi:{
  ad:'Sindesmoz yaralanması (yüksek ayak bileği burkulması)',
  en:'Syndesmotic / high ankle sprain',
  bolge:'ayak',tur:'lezyon',
  ozet:'Distal tibia ile fibulayı bir arada tutan sindesmoz bağlarının (ön-alt tibiofibular bağ — AİTFL ve interosseöz membran) özellikle sabit ayak üzerinde DORSİFLEKSİYON + DIŞ ROTASYON travmasıyla açılmasıdır.',
  mekanizma:'Talusun daha geniş olan ön gövdesi dorsifleksiyon ve dış rotasyonda tibia-fibula çatalını (mortisi) kama gibi birbirinden ayırır.',
  klinik:'Klasik dış malleol altı burkulmadan farklı olarak ağrı ayak bileğinin ÖN-ÜSTÜNDE (AİTFL üzerinde) ve interosseöz membran boyunca yukarı uzanır, itme fazında yük vermeyi çok zorlaştırır ve iyileşme süresi normal burkulmanın ~2 katıdır! Kleiger (dış rotasyon) taramada daha duyarlı (%71), Squeeze (baldır ortası sıkma) doğrulamada daha özgüldür (%88).',
  ayirici:'Atlanmış sindesmoz diastazı mortis genişlemesine ve erken ayak bileği artrozuna yol açar; proksimal fibula kırığı (Maisonneuve kırığı!) açısından fibula boydan boya diz altına kadar palpe edilmelidir!',
  goruntuleme:'Yük altında ön-arka, mortis ve yan ayak bileği grafisi (+ Maisonneuve şüphesinde tam boy kruris grafisi); gizli instabilitede MRG veya dinamik USG.',
  yaklasim:'Mortis diastazı (instabil sindesmoz) varsa ortopedik cerrahi tespit gerekir; stabil evre I yaralanmada daha uzun korumalı yüklenme ve dorsifleksiyon/dış rotasyon zorlamasından erken kaçınma.',
  testler:['kleiger','squeeze'],
  yapilar:['ayak_sindesmoz','ayak_fibula_distal','ayak_talus'],
  gorsel:[
   {tur:'sema',ad:'ayak_on',durum:{er:1,ay:0.9,agri:1,yirtik:1},vurgu:['sindesmoz'],yazi:'Önden ayak bileği mortisi: dış rotasyonla talus fibulayı dışa iterek sindesmoz bağlarını gerer/açar'},
   {tur:'kare',test:'kleiger',adim:2,yazi:'Kleiger (dış rotasyon stres) testi: tibia sabitken ayağa dış rotasyon uygulandığında ön-üst sindesmoz ağrısı'}
  ],
  ara:['yüksek ayak bileği burkulması','sindesmoz']
 },

 asil_rupturu:{
  ad:'Aşil tendonu rüptürü ve tendinopatisi',
  en:'Achilles tendon rupture & tendinopathy',
  bolge:'ayak',tur:'lezyon',
  ozet:'Vücudun en güçlü tendonu olan Aşil’in kalkaneus yapışma yerinin 2–6 cm proksimalindeki hipovasküler kuşağında ani itme/sıçramayla kopması veya aşırı yüklenmeyle kalınlaşıp ağrımasıdır.',
  mekanizma:'Ani dorsifleksiyon + güçlü gastroknemius-soleus kasılması dejeneratif lifleri koparır; Thompson testinde baldır sıkıldığında tendon kalkaneusa bağlı olmadığı için ayak plantar fleksiyona gitmez.',
  klinik:'Rüptür: topuk arkasına “biri tekme attı / taş çarptı” hissi, “pop” sesi, parmak ucuna yükselememe, tendonda palpe edilen oluk ve POZİTİF THOMPSON (baldır sıkılınca plantar fleksiyon OLMAMASI; duyarlılık %96, özgüllük %93). Tendinopati: sabah tutukluğu ve yükle artan iğsi orta-kısım veya yapışma yeri kalınlaşması.',
  ayirici:'KRİTİK TUZAK: Yatarak hastanın ayağını aktif olarak aşağı itebilmesi Aşil rüptürünü DIŞLAMAZ! Fleksör hallusis longus, fleksör digitorum longus ve tibialis posterior yüksüz plantar fleksiyonu sürdürebilir.',
  goruntuleme:'Tanı kliniktir (Thompson + Matles + defekt palpasyonu); uçlar arası açıklığı ve kısmi yırtığı ölçmek için USG veya MRG.',
  yaklasim:'Akut tam rüptürde ayağı hemen ekin (plantar fleksiyon) pozisyonunda koruyup erken ortopedi değerlendirmesine yönlendir (fonksiyonel erken ağırlık vermeli bot protokolü veya cerrahi onarım); tendinopatide ağır-yavaş (Alfredson eksantrik/izotonik) baldır yüklemesi.',
  testler:['thompson','topuk_yukselme'],
  yapilar:['ayak_akilles','ayak_triseps_surae'],
  gorsel:[
   {tur:'sema',ad:'ayak_arka',durum:{sik:1,pf:0,kopuk:1},vurgu:['asil','baldir'],yazi:'Pozitif Thompson: baldır sıkılmasına karşın kopuk Aşil tendonu kuvveti kalkaneusa iletemez, ayak kımıldamaz'},
   {tur:'kare',test:'thompson',adim:2,yazi:'Thompson baldır sıkma testi: mutlaka karşı sağlam ayakla karşılaştırılarak yüzüstü uygulanır'}
  ],
  ara:['aşil rüptürü · aşil tendinopatisi','tam kat aşil rüptürü','aşil rüptürü','aşil tendinopatisi','plantar fleksiyon olmaması']
 },

 plantar_fasiit:{
  ad:'Plantar fasiit (plantar topuk ağrısı)',
  en:'Plantar fasciopathy / fasciitis',
  bolge:'ayak',tur:'lezyon',
  ozet:'Ayak uzunlamasına kemerini destekleyen plantar aponörozun kalkaneus medial tüberkül yapışma yerindeki aşırı yüklenme dejenerasyonudur (erişkin alt topuk ağrısının en sık nedeni).',
  mekanizma:'Başparmak MTF eklemi dorsifleksiyona gittikçe (yürüyüşün itme fazı ve Windlass testi) plantar fasya bir çıkrık ipi gibi sarılarak gerilir ve medial kalkaneal tüberküle çekme yükü bindirir.',
  klinik:'SABAH YATAKTAN KALKINCA İLK ADIMLARDA veya uzun oturduktan sonra ayağa basınca topuk alt-iç yüzünde çivi batması gibi ağrı; birkaç dakika yürüyünce hafifleyip gün sonunda uzun ayakta kalmayla yeniden artması.',
  ayirici:'Ağrıya tabana ve parmaklara yayılan YANMA, KARINCALANMA veya gece dinlenme ağrısı eşlik ediyorsa yalnız fasyaya değil tarsal tünel (tibial sinir) veya Baxter siniri sıkışmasına ve S1 köküne bak! Kalkaneus yanlardan sıkılınca (calcaneal squeeze) ağrı varsa kalkaneal stres kırığını düşün.',
  goruntuleme:'Klinik tanıdır; grafide görülen “topuk dikeni” (kalkaneal mahmuz) ağrının doğrudan nedeni değil çekmenin sonucudur. Dirençli olguda USG fasya kalınlığını (>4 mm) gösterir.',
  yaklasim:'Ayak bileği dorsifleksiyon/gastroknemius-soleus germe, plantar fasyaya özgü germe, başparmak dorsifleksiyonunda yüksek yüklü yavaş topuk kaldırma (Rathleff protokolü), silikon topukluk/ark desteği.',
  testler:['windlass','tarsal_tinel'],
  yapilar:['ayak_plantar_fasya'],
  gorsel:[
   {tur:'sema',ad:'ayak_arka',durum:{mtp:1,ag:1},vurgu:['fasya'],yazi:'Çıkrık (Windlass) mekanizması: 1. MTF dorsifleksiyonu plantar fasyayı gererek kalkaneus yapışma yerini yükler'},
   {tur:'kare',test:'windlass',adim:2,yazi:'Windlass testi: yük altında (ayakta) başparmağın pasif dorsifleksiyonu duyarlılığı artırır'}
  ],
  ara:['plantar fasiit','topuk altında ağrı']
 },

 tarsal_tunel:{
  ad:'Tarsal tünel sendromu',
  en:'Tarsal tunnel syndrome',
  bolge:'ayak',tur:'sendrom',
  ozet:'N. tibialisin (veya medial/lateral plantar uç dallarının) iç malleol arkasında fleksör retinakulum (laciniate bağ) altındaki fibro-osseöz tünelde sıkışmasıdır.',
  mekanizma:'Pes planovalgus (aşırı pronasyon tüneli gerer!), varisli damarlar, gangliyon, tenosinovit veya travma sonrası ödem retinakulum altında sinir basıncını artırır.',
  klinik:'İç malleol arkasından ayak tabanına ve parmaklara yayılan YANMA, elektriklenme, karıncalanma ve uyuşma; uzun ayakta kalmayla ve bazen gece artış. Dorsifleksiyon-Eversiyon manevrası ve tünel üzerinde Tinel pozitifliği.',
  ayirici:'Plantar fasiitte ağrı kalkaneus medial tüberkülünde noktasaldır ve duyusal parestezi yoktur; L5–S1 radikülopatisi ve polinöropati (çorap tarzı iki taraflı) dışlanmalıdır.',
  goruntuleme:'EMG/sinir iletim çalışması ve tünel içi yer kaplayan lezyon (gangliyon, tenosinovit) için MRG/USG.',
  yaklasim:'Aşırı subtalar pronasyonu sınırlayan medial kama/ortez, tibial sinir nörodinamik mobilizasyonu ve arka tibial kas destekleme; yer kaplayan kitle veya motor kayıpta cerrahi dekompresyon.',
  testler:['tarsal_tinel','windlass'],
  yapilar:['ayak_n_tibialis','ayak_retinakulum'],
  gorsel:[
   {tur:'sema',ad:'ayak_sinir',durum:{b:0,vur:1,tin:1,df:1},vurgu:['tibial','ret'],yazi:'İç malleol arkasında fleksör retinakulum altındaki tarsal tünel ve ayak tabanına dağılan plantar sinir dalları'},
   {tur:'kare',test:'tarsal_tinel',adim:2,yazi:'Tarsal tünel Tinel ve dorsifleksiyon-eversiyon provokasyonu'}
  ],
  ara:['tarsal tünel sendromu','tarsal tünel','yanma ve karıncalanma','tabana yayılan karıncalanma']
 },

 morton_noromasi:{
  ad:'Morton (interdijital) nöroması',
  en:'Morton interdigital neuroma',
  bolge:'ayak',tur:'lezyon',
  ozet:'Ortak plantar dijital sinirin (en sık %75–80 oranında 3. ve 4. metatars başları arasındaki 3. intermetatarsal aralıkta) derin transvers metatarsal bağ altında perinöral fibrozisle kalınlaşmasıdır (gerçek tümör değildir).',
  mekanizma:'Dar burunlu ve yüksek topuklu ayakkabılar ön ayağı sıkıştırıp MTF eklemlerini hiperekstansiyona zorlayarak dijital siniri bağ kenarına sürter.',
  klinik:'Ön ayakta “ayakkabının içinde çakıl taşı ya da katlanmış çorap varmış” hissi, 3.–4. parmakların birbirine bakan yüzlerine yayılan yakıcı-elektrikleyici ağrı; ayakkabıyı çıkarıp ayağı ovuşturunca rahatlama. Metatars başları yandan sıkılırken aralığa basıldığında (Mulder) ağrılı “klik” ve yayılan sızı.',
  ayirici:'Metatars stres kırığında hassasiyet aralıkta değil doğrudan metatars kemiği gövdesi/boynu üzerindedir; MTF sinovitinde ise eklem kapsülü şiş ve çekmece testi ağrılıdır.',
  goruntuleme:'Yüksek çözünürlüklü dinamik USG veya ön ayak MRG; stres kırığını dışlamak için grafi.',
  yaklasim:'Geniş parmak kutulu, alçak topuklu ayakkabı, metatars başlarının hemen proksimaline yerleştirilen metatarsal ped (başları aralar!) ve baldır esnekliği.',
  testler:['mulder'],
  yapilar:['ayak_interdigital'],
  gorsel:[
   {tur:'sema',ad:'ayak_sinir',durum:{b:1,sik:1,bas:1,klik:1},vurgu:['noroma'],yazi:'Mulder mekanizması: metatars başları yandan sıkıştırılırken plantar basıyla kalınlaşmış 3. dijital sinir atlar'},
   {tur:'kare',test:'mulder',adim:2,yazi:'Mulder klik testi: ön ayak enine kavranıp sıkılırken başparmakla 3.–4. metatars başları arasına basılır'}
  ],
  ara:['morton nöroması','interdijital (morton) nöroma','morton']
 },

 metatars_stres_kirigi:{
  ad:'Metatars stres kırığı ve 5. metatars taban kırığı',
  en:'Metatarsal stress fracture & 5th metatarsal base fracture',
  bolge:'ayak',tur:'bayrak',
  ozet:'Koşu/yürüyüş hacmini ani artıranlarda 2. veya 3. metatars boynunda gelişen yorgunluk (stres) kırığı ile inversiyon burkulmasında 5. metatars tabanında gelişen avulsiyon veya Jones kırığıdır.',
  mekanizma:'Kas yorgunluğu şok emilimini azalttığında tekrarlı bükülme yükü ince metatars korteksinde mikro-çatlak oluşturur; 5. metatars metafiz-diyafiz bileşkesi (Jones bölgesi) zayıf kanlandığı için kaynamama riski taşır!',
  klinik:'Yüklenmeyle artan, dinlenince azalan ön-üst ayak ağrısı, lokal dorsal şişlik ve intermetatarsal aralıkta değil DOĞRUDAN METATARS KEMİĞİ üzerinde noktasal palpasyon/diyapazon hassasiyeti.',
  ayirici:'Morton nöromasında hassasiyet kemikler arasındaki yumuşak aralıktadır ve parmaklara elektriklenme yayılır. İlk 2–3 haftada standart ayak grafisi stres kırıklarının %50+’sında NORMAL çıkabilir!',
  goruntuleme:'Ayak 3 yönlü grafi; ilk grafi normal ancak klinik şüphe yüksekse MRG (kemik iliği ödemini hemen gösterir) veya 2–3 hafta sonra kallus için kontrol grafisi.',
  yaklasim:'Yüksek etkili koşu/sıçrama yükünün derhal kesilmesi, sert tabanlı yürüme botu ve ortopedi değerlendirmesi (özellikle 5. metatars Jones ve navikula stres kırıklarında yük vermeme/cerrahi gerekebilir!).',
  testler:['ottawa_ayak','mulder'],
  yapilar:['ayak_mt5','ayak_navikula'],
  gorsel:[
   {tur:'sema',ad:'ayak_yan',durum:{mt:1,yuk:1},vurgu:['mt5'],yazi:'5. metatars tabanı ve ön ayak metatars boynu: stres ve avulsiyon kırıklarının tipik kemik noktaları'},
   {tur:'kare',test:'ottawa_ayak',adim:2,yazi:'Ottawa orta ayak muayenesi: 5. metatars tabanı ve navikula kemik hassasiyeti kırık grafisi gerektirir'}
  ],
  ara:['metatars stres kırığı','stres kırığı','jones kırığı']
 },

 talus_okl_ptt:{
  ad:'Talus osteokondral lezyonu ve arka tibial tendon yetersizliği',
  en:'Talus osteochondral lesion & posterior tibial tendon dysfunction',
  bolge:'ayak',tur:'lezyon',
  ozet:'“İyileşmeyen burkulma”nın arkasından sık çıkan talus kubbesi kıkırdak-altı kemik lezyonu (OKL) ile erişkin edinsel düztabanlığının en sık nedeni olan arka tibial tendon (PTT) yetersizliğidir.',
  mekanizma:'İnversiyon travmasında talus kubbesi tibia veya fibula tavanına çarparak kıkırdak kırığı (OKL) oluşturur. PTT ise ayak kemerini kaldıran ve parmak ucuna yükselirken topuğu fizyolojik İÇE (VARUSA) kilitleyen ana dinamik tendondur.',
  klinik:'Talus OKL: burkulmadan 6+ hafta sonra bile geçmeyen derin eklem ağrısı, şişlik, kilitlenme. PTT yetersizliği: iç malleol arkasında şişlik, ark çökmesi (“arkadan çok parmak belirtisi”) ve Tek Ayak Topuk Yükselme testinde topuğun VARUSA DÖNMEMESİ veya yükselememe.',
  ayirici:'Normal bir ayakta parmak ucuna kalkarken kalkaneus valgusta kalmaz, belirgin biçimde içe (varusa) döner; bu dönüşün kaybı PTT yetersizliğinin erken klinik imzasıdır.',
  goruntuleme:'Talus OKL için MRG (veya kemik kisti boyutu için BT) şarttır — standart röntgende %40–50 gözden kaçar! PTT için yüklenmeli ayak grafisi ve USG/MRG.',
  yaklasim:'Talus OKL’de lezyon evresine göre yük kısıtlaması veya artroskopik mikrokırık/greftleme; PTT yetersizliğinde erken evrede medial ark destekli ortez ve eksantrik/izotonik PTT güçlendirme.',
  testler:['topuk_yukselme','ottawa_ayak'],
  yapilar:['ayak_talus','ayak_tibialis_post','ayak_navikula'],
  gorsel:[
   {tur:'sema',ad:'ayak_arka',durum:{topuk:1,tek:1,sayi:1},vurgu:['topuk','asil'],yazi:'Tek ayak topuk yükselme: sağlıklı arka tibial tendon kalkaneusu içe (varusa) çevirerek orta ayağı kilitler'},
   {tur:'kare',test:'topuk_yukselme',adim:2,yazi:'Tek ayak topuk yükselme testi: arkadan topuğun varus dönüşü ve simetrik tekrar sayısı izlenir'}
  ],
  ara:['talus osteokondral lezyonu','osteokondral lezyon','arka tibial tendon yetersizliğini','içe (varusa) dönmüyorsa']
 },

 ottawa_ayak:{
  ad:'Ottawa ayak bileği ve orta ayak kuralları',
  en:'Ottawa ankle and midfoot rules',
  bolge:'ayak',tur:'kume',
  ozet:'Akut ayak bileği/orta ayak burkulmasında kırığı %99,4 duyarlılıkla yakalarken gereksiz röntgenleri %30–40 azaltan altın standart klinik karar kuralıdır.',
  mekanizma:'Malleollerin ÖN kenarı bağ yapışma yeridir (burkulmada her zaman ağrır!); kırık hassasiyeti ise malleollerin ARKA KENARI son 6 cm’sinde, navikulada ve 5. metatars tabanında aranır.',
  klinik:'Ayak bileği grafisi endikasyonu: dış veya iç malleol ARKA kenarı/ucu son 6 cm kemik hassasiyeti VEYA yaralanma sonrası ve muayenede 4 adım atamama. Orta ayak grafisi endikasyonu: NAVİKULA ya da 5. METATARS TABANI kemik hassasiyeti VEYA 4 adım atamama.',
  ayirici:'Özgüllüğü düşüktür (~%35): pozitif çıkması “kırık var” demek değildir, yalnızca bağ testlerine geçmeden önce grafi çekilmesi gerektiğini söyler; negatif çıkması ise kırığı güvenle dışlar.',
  goruntuleme:'İlgili bölgeye göre 3 yönlü ayak bileği (ön-arka, mortis, yan) ve/veya 3 yönlü ayak grafisi.',
  yaklasim:'Tek bir kriter bile pozitifse bağ stres testlerini zorlamadan grafiye yönlendir.',
  testler:['ottawa_ayak'],
  yapilar:['ayak_fibula_distal','ayak_navikula','ayak_mt5'],
  gorsel:[
   {tur:'sema',ad:'ayak_yan',durum:{dm:1,mt:1,yuk:1},vurgu:['dm','mt5'],yazi:'Ottawa kemik hassasiyet noktaları: dış/iç malleol arka kenarı son 6 cm, navikula ve 5. metatars tabanı'},
   {tur:'kare',test:'ottawa_ayak',adim:2,yazi:'Ottawa palpasyon sırası: bağların yapıştığı ön kenar değil, kemik arka kenarlar ve orta ayak noktaları yoklanır'}
  ],
  ara:['ottawa ayak bileği kuralları','ottawa negatif','pozitif ottawa']
 }
};

// Bölgeye duyarlı özel eşleştirme: Mindmap'teki kısa/bağlamsal kalın ifadelerin ("grafi", "üçü pozitif", "pasif" vb.)
// ait oldukları bölgedeki tam klinik kavrama açılmasını sağlar.
export const BOLGE_BAGLAM={
 omuz:{
  'üçü veya fazlası pozitif':'subakromiyal',
  'üçten azı':'subakromiyal',
  'üç ya da fazlası':'subakromiyal',
  'güçsüzlük':'manset_yirtigi',
  'yalnız ağrı':'manset_yirtigi',
  'aktif güç':'manset_yirtigi',
  'pasif':'donuk_omuz',
  'normal güçtedir':'donuk_omuz',
  'endişe':'anterior_instabilite',
  'hastanın tanıdığı ağrının yeri':'ak_patoloji',
  'boyun hareketiyle':'servikal_radikulopati'
 },
 servikal:{
  'birlikte pozitifse':'servikal_radikulopati',
  'ultt negatifse':'servikal_radikulopati',
  'etkilenen yana kısıtlı rotasyon':'servikal_radikulopati',
  'karşı yana boyun eğilmesiyle artıyorsa':'servikal_radikulopati',
  'azalır':'servikal_radikulopati',
  'artar':'servikal_miyelopati',
  'üçü pozitif':'servikal_miyelopati',
  'en çok biri':'servikal_miyelopati',
  'mrg ve cerrahi değerlendirme':'servikal_miyelopati',
  'ayrıntılı nörolojik muayene':'servikal_miyelopati',
  'zarar verebilir':'atlantoaksiyel_instabilite',
  'yanlış pozitiflik':'torasik_cikis'
 },
 bas:{
  'süre ve tetikleyici':'bppv',
  'yukarı vuran + torsiyonel':'bppv',
  'yatay, baş çevrilen yana göre yön değiştiren':'bppv',
  'yan yatış testi':'bppv',
  'yukarı vuran ve alttaki kulağa dönen':'bppv',
  'biri bile':'vestibuler_norit_inme',
  'pozisyonel vertigoda':'vestibuler_norit_inme',
  'normal':'vestibuler_norit_inme',
  'düzeltici sakkad':'vestibuler_norit_inme',
  'ağrı ve işlev':'tme_disk',
  'hastanın tanıdığı':'tme_disk',
  'orta hatta dönüyorsa':'tme_disk',
  'dönmüyorsa':'tme_disk',
  'klik':'tme_disk',
  'açıklık kısıtlı':'tme_disk',
  'dışlama tanısıdır':'servikojenik_bas_donmesi'
 },
 dirsek:{
  'uyuşma':'kubital_tunel',
  'bası eklemek':'kubital_tunel',
  'el ulnar kenarı':'kubital_tunel',
  'önkol iç yüzüne':'servikal_radikulopati',
  'boyun ve omzu':'servikal_radikulopati',
  'dirençli kasılma':'lateral_epikondilit',
  'pasif germe':'lateral_epikondilit',
  'dirençli':'lateral_epikondilit',
  'pasif':'lateral_epikondilit',
  'tek test tanı koydurmaz':'lateral_epikondilit',
  '70–120°':'ukl_yetmezligi',
  'motor kayıp beklenmez':'radyal_tunel',
  'kısmi yırtıkta':'distal_biseps_rupturu'
 },
 el:{
  'boyun':'servikal_radikulopati',
  'öykü + duyu + test kombinasyonu':'karpal_tunel',
  'elektrodiagnostik':'karpal_tunel',
  'beşi de pozitifse':'karpal_tunel',
  'stiloidi ve eklem aralığını ayrı ayrı palpe et':'cmc1_artroz',
  'radial stiloid':'de_quervain',
  'başparmak tabanı':'cmc1_artroz',
  'tek tek':'tfcc_lezyonu',
  'dışlanmış değildir':'skafoid_skafolunat',
  'dışlanmış değil':'skafoid_skafolunat',
  'fleksiyona':'ulnar_motor_froment',
  'ulnar sinir':'ulnar_motor_froment'
 },
 torakal:{
  'boyundan yansıyabilir':'servikal_radikulopati',
  'visseral nedeni dışlamaz':'kardiyak_yansiyan',
  'kardiyak değerlendirme':'kardiyak_yansiyan',
  'düşüktür':'kostotransvers_kostokondrit',
  'tek noktada saplanan':'kostotransvers_kostokondrit',
  'orta hat':'kostotransvers_kostokondrit',
  'kaburga açısı':'kostotransvers_kostokondrit',
  'dördü':'aksiyel_spa',
  'schober':'aksiyel_spa',
  'ağrılı':'yapisal_skolyoz',
  'bacak boyu farkına':'yapisal_skolyoz',
  'yapısal':'yapisal_skolyoz',
  'mekanik değildir':'kompresyon_kirigi'
 },
 lomber:{
  'üst lomber kök (l1–l2)':'lomber_radikulopati',
  'orta lomber kök (l3–l4) radikülopatisi':'lomber_radikulopati',
  'kalça eklemini ayır':'fai_cam_pincer',
  'trokanter ağrısını ayır':'btas_trendelenburg',
  'sie':'sie_agrisi_laslett',
  'radikülopatiyi':'lomber_radikulopati',
  'hastanın tanıdığı bacak ağrısıdır':'lomber_radikulopati',
  'yapısal ayrım':'lomber_radikulopati',
  'iki taraflı karşılaştır':'lomber_radikulopati',
  '0,91':'lomber_radikulopati',
  '0,88':'lomber_radikulopati',
  'duyarlı':'lomber_radikulopati',
  'özgül':'lomber_radikulopati',
  'l3–l4':'lomber_radikulopati',
  'refere (somatik)':'lomber_faset_instabilite',
  'periferleşmesi':'santralizasyon',
  'tam tersi':'aksiyel_spa',
  'tek bulgu yeterli':'kauda_ekuina',
  'aynı gün acil sevk':'kauda_ekuina',
  'ciddi patolojiyi':'kirmizi_bayrak'
 },
 si:{
  'sie yansıyan ağrısı ya da kalça eklem içi':'sie_agrisi_laslett',
  'sie refere ağrısı':'sie_agrisi_laslett',
  'dizin altındaysa kökü ayır':'lomber_radikulopati',
  "tek parmakla psis'in hemen altında":'sie_agrisi_laslett',
  'hastanın tanıdığı arka pelvik ağrıdır':'sie_agrisi_laslett',
  'hareket palpasyon':'sie_agrisi_laslett',
  'ikisinin pozitif':'sie_agrisi_laslett',
  'hepsi negatifse':'sie_agrisi_laslett',
  'en az ikisi':'sie_agrisi_laslett',
  'güvenirliği zayıf':'sie_agrisi_laslett',
  "sie'ye de iletilir":'sie_agrisi_laslett',
  'sie':'sie_agrisi_laslett',
  'sakroiliak eklem':'sie_agrisi_laslett',
  'sakroiliit':'aksiyel_spa',
  'lomber kaynağı':'santralizasyon',
  'kalça eklem içi':'fai_cam_pincer',
  '0,87':'pelvik_kusak_agrisi',
  '0,94':'pelvik_kusak_agrisi'
 },
 kalca:{
  'sakroiliak eklem':'sie_agrisi_laslett',
  'dize yansıyan ağrı':'koksartroz',
  'iç rotasyon kaybı':'koksartroz',
  'eklem dejenerasyonu':'koksartroz',
  'klik':'kalca_labrum_yirtigi',
  'takılma':'kalca_labrum_yirtigi',
  'fibrokartilaj':'kalca_labrum_yirtigi',
  'kemik morfolojisi':'fai_cam_pincer',
  'kasık':'fai_cam_pincer',
  'düşen değil, basan taraf':'btas_trendelenburg',
  'basan':'btas_trendelenburg',
  'masada kalan bacağı':'iliopsoas_tendinopati',
  'derin gluteal':'derin_gluteal_sendrom',
  'lomber nörolojik muayeneyi':'lomber_radikulopati',
  'üçünün pozitif':'sie_agrisi_laslett',
  'kesin tanı koydurmaz':'sie_agrisi_laslett'
 },
 diz:{
  'iyb':'arka_capraz_yan_bag',
  'dyb':'arka_capraz_yan_bag',
  'kalçayı':'koksartroz',
  'doğrular':'ocb_yirtigi',
  'öçb yırtığını dışlamaz':'ocb_yirtigi',
  'saatler içinde':'ocb_yirtigi',
  'birkaç gün sonra muayeneyi tekrarla':'ocb_yirtigi',
  'hafif fleksiyonda':'ocb_yirtigi',
  'kronik':'ocb_yirtigi',
  'kalça abdüktör ve dış rotator gücünü':'patellofemoral_instabilite',
  'çapraz bağ ve kapsül':'arka_capraz_yan_bag',
  'yüksüz, pasif':'meniskus_yirtigi',
  'ayakta, yük altında':'meniskus_yirtigi',
  'grafi':'ottawa_diz',
  'herhangi biri':'ottawa_diz'
 },
 ayak:{
  'kırık':'ottawa_ayak',
  'yanma ve karıncalanma':'tarsal_tunel',
  'tabana yayılan karıncalanma':'tarsal_tunel',
  'beşinci günde yapılan gecikmeli muayene':'lateral_bag_burkulmasi',
  'negatif olması tek başına dışlamaz':'lateral_bag_burkulmasi',
  'talus osteokondral lezyonu, peroneal tendon ve sindesmoz':'talus_okl_ptt',
  'içe (varusa) dönmüyorsa':'talus_okl_ptt',
  'plantar fleksiyon olmaması':'asil_rupturu',
  'topuk altında ağrı':'plantar_fasiit',
  'grafi':'ottawa_ayak'
 }
};

const kucukTr=s=>String(s??'').toLocaleLowerCase('tr').replace(/[’‘]/g,"'").trim();

// Düz metin içi otomatik terim eşleştirme dizisi: uzun ifadeler önce eşleşir; çok genel tek kelimeler ("cam", "grafi")
// düz paragrafta yanlış pozitif üretmesin diye yalnız >=4 harfli anlamlı klinik terimler alınır.
const GENEL_ATLA=new Set(['cam','klik','pasif','aktif güç','normal','artar','azalır','dördü','grafi']);
export const KAVRAM_TERIM=Object.entries(KAVRAM)
 .flatMap(([id,k])=>[k.ad,...(k.ara||[])].map(a=>[a.replace(/\s*\([^)]*\)/g,'').trim(),id]))
 .filter(([a])=>a.length>=3&&!GENEL_ATLA.has(kucukTr(a)))
 .sort((a,b)=>b[0].length-a[0].length);

// Verilen bir kalın vurgu ya da başlık ifadesini (ör. "Bankart lezyonu", "Cam", "grafi") bölge bağlamıyla kavram kimliğine çözer
const EK_TAKMA=[
 ['çiğneme kası miyaljisi','tme_disk'],['bruksizm','tme_disk'],
 ['posterolateral rotatuar instabilite','ukl_yetmezligi'],['plri','ukl_yetmezligi'],['dirsek osteoartriti','lateral_epikondilit'],['pronator teres sendromu','karpal_tunel'],
 ['rizartroz','cmc1_artroz'],['cmc artrozu','cmc1_artroz'],
 ['herpes zoster','kostotransvers_kostokondrit'],['interkostal nevralji','kostotransvers_kostokondrit'],['segmental hipomobilite','kaburga_kirigi'],['mekanik torakal ağrı','kaburga_kirigi'],
 ['mekanik bel ağrısı','lomber_faset_instabilite'],
 ['yük aktarım bozukluğu','pelvik_kusak_agrisi'],['sie ağrısı','sie_agrisi_laslett'],['koksidini','sie_agrisi_laslett'],
 ['addüktör ilişkili kasık ağrısı','iliopsoas_tendinopati'],['proksimal hamstring','derin_gluteal_sendrom'],
 ['iç yan bağ yaralanması','arka_capraz_yan_bag'],['dış yan bağ','arka_capraz_yan_bag'],
 ['tibialis posterior','talus_okl_ptt'],['kronik lateral ayak bileği instabilitesi','lateral_bag_burkulmasi'],['aşil tendonu rüptürü','asil_rupturu']
];
export function kavramBul(ifade,bolge){
 const n=kucukTr(ifade).replace(/[:.!?]+$/,'').trim();
 if(!n)return null;
 const n2=n.replace(/\s*\([^)]*\)/g,' ').replace(/\s+/g,' ').trim();
 const bag=bolge&&BOLGE_BAGLAM[bolge];
 if(bag){
  if(bag[n])return bag[n];
  if(n2&&bag[n2])return bag[n2];
  const ham=kucukTr(ifade);
  if(bag[ham])return bag[ham];
 }
 // Tam eşleşme (ara listesi ve adlar)
 for(const [id,k] of Object.entries(KAVRAM)){
  const ka=kucukTr(k.ad),ka2=ka.replace(/\s*\([^)]*\)/g,' ').replace(/\s+/g,' ').trim();
  if(ka===n||ka2===n2&&n2)return id;
  for(const a of k.ara||[]){const aa=kucukTr(a);if(aa===n||aa===n2)return id}
 }
 for(const [ara,id] of EK_TAKMA)if(n.includes(ara)||n2.includes(ara))return id;
 // Alt ifade içerme (uzun terim önce)
 for(const [ara,id] of KAVRAM_TERIM){
  const ka=kucukTr(ara);
  if(n.includes(ka)||n2.includes(ka)||ka.length>=6&&ka.includes(n)&&n.length>=5)return id;
 }
 return null;
}
