// 11 bölgenin "Poliklinik için hızlı muayene algoritması" adımlarının interaktif bilgi kartları.
// Her bölgedeki dizi sırası MINDMAP[bölge].algoritma.adim ile birebir eşleşir (toplam 100 klinik adım).
// tur: 'oyku' | 'bayrak' | 'gozlem' | 'palpasyon' | 'eha' | 'guc' | 'noro' | 'test' | 'kayit'

export const ALG_TUR={
 oyku:{ad:'Öykü & Triyaj',renk:'#ff9b54'},
 bayrak:{ad:'Güvenlik & Kırmızı Bayrak',renk:'#ff5d7a'},
 gozlem:{ad:'İnspeksiyon & Yürüyüş',renk:'#6cb8ff'},
 palpasyon:{ad:'Anatomik Landmark & Palpasyon',renk:'#3fd0c9'},
 eha:{ad:'Eklem Hareket Açıklığı (EHA)',renk:'#b49cff'},
 guc:{ad:'Dirençli Yükleme & Kas Gücü',renk:'#f2c94c'},
 noro:{ad:'Nörolojik & Komşu Bölge Taraması',renk:'#ff6fa3'},
 test:{ad:'Özel Provokasyon & Stabilite',renk:'#7ce8c3'},
 kayit:{ad:'Klinik Kayıt & Sentez',renk:'#9fe3b8'}
};

export const ALGORITMA_DETAY={
 // =========================================================================
 // 1. KALÇA (9 adım)
 // =========================================================================
 kalca:[
  {tur:'oyku',
   amac:'Kalça çevresi ağrısında hastanın ağrıyı gösterdiği yüz (ön kasık, yan trokanter, arka gluteal) altta yatan dokuyu ilk dakikada %70 oranında daraltır.',
   nasil:[
    'Hastadan ağrının en yoğun yerini tek eliyle göstermesini iste ("C işareti" kasık + yan kalçayı kavrıyorsa eklem içi patoloji lehinedir).',
    'Başlangıç şeklini (travma, sinsi yük artışı), sabah tutukluğu süresini ve çorap/ayakkabı giyme güçlüğünü sorgula.',
    'Mekanik takılma, kilitlenme ya da "tık" sesi olup olmadığını sor.'
   ],
   yorum:[
    'Derin kasık ağrısı ve dize ön-iç yayılım → İntraartiküler kalça (koksartroz, FAİ, labrum yırtığı).',
    'Yan kalça, üzerine yatamama ve merdivende ağrı → Büyük trokanter ağrı sendromu (gluteal tendinopati).',
    'Arka kalça / kalça oluğu ve bacağa yayılım → Lomber radikülopati, SİE veya derin gluteal sendrom.'
   ],
   dikkat:'Hastaların "kalçam ağrıyor" diyerek bel ya da sakroiliak bölgeyi göstermesi çok sıktır; gerçek eklem içi kalça ağrısı en sık kasıkta hissedilir.',
   nokta:['kasik','kalca_yan','derin_gluteal'],
   kavramlar:['koksartroz','btas_trendelenburg','fai_cam_pincer']},

  {tur:'gozlem',
   amac:'Muayene masasına yatırmadan önce hastanın odaya giriş yürüyüşü ve tek ayak yük aktarımı abdüktör mekanizma ile antaljik koruma paternini çıplak gözle gösterir.',
   nasil:[
    'Adım uzunluğunu, basma fazı süresini ve gövdenin basan kalça üzerine devrilip devrilmediğini (Duchenne salınımı) izle.',
    'Pelvik krista seviyelerini ve lomber lordoz artışını (fleksiyon kontraktürü telafisi) ayakta gözle.',
    '30 saniyelik destekli/desteksiz tek ayak duruşta karşı pelvisin düşüşünü ve lateral ağrı provokasyonunu değerlendir.'
   ],
   yorum:[
    'Basma fazı kısalmış antaljik yürüyüş → Eklem içi yüklenme ağrısı veya stres kırığı şüphesi.',
    'Karşı pelvisin düşmesi / gövdenin basan tarafa yatması → Basan tarafta gluteus medius-minimus yetmezliği (Trendelenburg).'
   ],
   dikkat:'Trendelenburg bulgusunda patoloji düşen kalçada değil, YÜK TAŞIYAN (basan) kalçadadır.',
   testler:['trendelenburg'],
   yapilar:['kalca_gluteus_medius'],
   kavramlar:['btas_trendelenburg']},

  {tur:'palpasyon',
   amac:'Eklem içi kalça derinde kaldığından doğrudan palpe edilemez; yüzeyel kemik ve tendon landmarklarının palpasyonu ekstraartiküler ağrı kaynaklarını hızla ayırır.',
   nasil:[
    'Yan yatışta büyük trokanterin üst-arka fasetini (gluteus medius yapışma yeri) ve lateral yüzünü palpe et.',
    'Önde SİAS, SİAİ (rektus femoris), inguinal bağ altı femur başı önü (iliopsoas) ve pubis simfizini/addüktör origoyu yokla.',
    'Arkada PSİS, sakroiliak eklem hattı ve tuber ischiadicum (hamstring origosu) hassasiyetini kontrol et.'
   ],
   yorum:[
    'Trokanter üst-arka kenarında noktasal sıçratıcı hassasiyet → Gluteal tendinopati / trokanterik bursit.',
    'Pubis ve addüktör origoda hassasiyet → Atletik pubalji / addüktör tendinopati.',
    'Yüzeyel palpasyon tamamen sakin ama derin hareket ağrılı → Eklem içi patoloji olasılığı güçlenir.'
   ],
   dikkat:'Trokanter üzerine aşırı sert basmak sağlıklı kişide de ağrı yapar; her zaman sağlam tarafla aynı basınçta karşılaştır.',
   nokta:['kalca_yan','kasik','pubis','iskiyal'],
   yapilar:['kalca_trokanter_bursa','kalca_gluteus_medius','kalca_iliopsoas']},

  {tur:'eha',
   amac:'Kalçanın kapsüler paternini (iç rotasyon, fleksiyon, abdüksiyon kısıtlılığı) ve gizli fleksiyon kontraktürünü ortaya koymak için aktif ve pasif açıklık birlikte ölçülür.',
   nasil:[
    'Sırtüstünde aktif ve pasif fleksiyonu (karşı uyluk sabitken) ve abdüksiyon/addüksiyonu pelvis oynamadan ölç.',
    'Thomas manevrasıyla karşı kalçayı göğse çekerek lomber lordozu sıfırla; muayene edilen uyluğun masadan kalkıp kalkmadığına bak.',
    'Son hissi (sert kemiksel blok, kapsüler sertlik veya boş ağrı sonu) kaydet.'
   ],
   yorum:[
    'Her yönde pasif kısıtlılık + krepitasyon (yaş >50) → Koksartroz.',
    'Karşı kalça fleksiyona alındığında uyluğun masadan yükselmesi → İliopsoas / kalça kapsülü fleksiyon kontraktürü (Thomas +).'
   ],
   dikkat:'Pelvisi sabitlemeden ölçüm yaparsan lomber omurga hareketi kalça hareketi gibi görünür ve kısıtlılığı gizler.',
   cetvel:[['Fleksiyon','110–120°'],['Ekstansiyon','10–20°'],['Abdüksiyon','40–45°'],['Addüksiyon','25–30°']],
   testler:['thomas'],
   yapilar:['kalca_eklem','kalca_kapsul','kalca_iliopsoas'],
   kavramlar:['koksartroz']},

  {tur:'eha',
   amac:'İç rotasyon, kalça eklem kapsülünü en erken geren ve femur boynu-asetabulum sıkışmasını en erken ortaya çıkaran kilit tarama hareketidir.',
   nasil:[
    'Kalça ve diz 90° fleksiyondayken bacağı dışa çevirerek (kalça iç rotasyonu) her iki tarafı derece cinsinden karşılaştır.',
    'Ağrılı/travmalı hastada kalçayı bükmeden sırtüstü uzanmış bacağı içe-dışa yuvarlayarak (Log roll) eklem içi irritasyonu nazikçe tara.',
    'Yüzüstü dizler 90° bükülüyken Craig testiyle femoral anteversiyon farkını gözden geçir.'
   ],
   yorum:[
    '90° fleksiyonda iç rotasyonun <20° olması veya sağlam tarafa göre >10° kayıp → FAİ (özellikle Cam tipi) veya erken koksartrozun en duyarlı bulgusu.',
    'Log roll sırasında kasık ağrısı ya da klik → Saf eklem içi patoloji (çevre kas/tendon gerilmeden kapsül-labrum döner).'
   ],
   dikkat:'Kalça fleksiyondayken ayağı DIŞA götürmek kalçaya İÇ rotasyon yaptırır; yönü not ederken karıştırma.',
   cetvel:[['İç rotasyon (90° fl.)','30–40°'],['Dış rotasyon (90° fl.)','40–45°'],['Patolojik eşik','<20° veya belirgin asimetri']],
   testler:['log_roll','fadir','craig'],
   yapilar:['kalca_eklem','kalca_femur_boyun','kalca_labrum'],
   kavramlar:['fai_cam_pincer','koksartroz']},

  {tur:'guc',
   amac:'Dirençli izometrik testler, pasif harekette sessiz kalabilen kontraktil yapıları (iliopsoas, abdüktörler, rektus femoris, addüktörler) seçici olarak yükler.',
   nasil:[
    'Sırtüstü diz düz 20–30° kaldırılmışken uyluğa aşağı bastır (Stinchfield: hem iliopsoas gücünü hem eklem içi basıncı yükler).',
    'Yan yatışta kalça hafif ekstansiyondayken dirençli abdüksiyonla gluteus medius gücünü (0–5 MRC) ve yan ağrıyı ölç.',
    'Dirençli kalça fleksiyonu, addüksiyon sıkma ve diz ekstansiyonunu karşılaştırmalı değerlendir.'
   ],
   yorum:[
    'Stinchfield testinde kasık ağrısı → İliopsoas tendinopatisi veya eklem içi yüklenme (femur boynu stres kırığı dahil!).',
    'Dirençli abdüksiyonda lateral trokanterik ağrı + 4/5 güç → Gluteal tendinopati / kısmi abdüktör yırtık.'
   ],
   dikkat:'Genç koşucu veya yaşlı osteoporotik hastada Stinchfield şiddetli kasık ağrısı veriyorsa femur boynu stres kırığını dışlamadan yük bindirme.',
   testler:['stinchfield','trendelenburg'],
   yapilar:['kalca_gluteus_medius','kalca_iliopsoas','kalca_rektus_femoris'],
   kavramlar:['iliopsoas_tendinopati','btas_trendelenburg']},

  {tur:'test',
   amac:'Öykü ve lokalizasyonda kurduğun hipotezi doğrulamak veya yüksek duyarlılıklı testle dışlamak için hedefe yönelik özel test seçilir.',
   nasil:[
    'Ön kasık / sıkışma şüphesinde FADIR ve Scour uygulayarak tanıdık kasık ağrısı ya da takılmayı sorgula.',
    'FABER (4 pozisyonu) uyguladığında ağrının ÖNDE (kasık = kalça eklemi) mi, ARKADA (SİE) mı, YANDA (trokanter sıkışması) mı çıktığını mutlaka sor.',
    'Yumuşak doku gerginliği şüphesinde Ober (İTB) ve Ely (rektus femoris) testlerini ekle.'
   ],
   yorum:[
    'FADIR negatif olması genç hastada FAİ/labrum olasılığını belirgin düşürür (yüksek duyarlılık, tarama testi).',
    'FABER’de kasık ağrısı ve diz-masa mesafesi artışı → Eklem içi kalça / iliopsoas; arka çukur ağrısı → Sakroiliak eklem.'
   ],
   dikkat:'FABER testinde hastaya "ağrınız oldu mu?" demek yetmez; "NERESİ ağrıdı?" sorusu kalça ile sakroiliak eklemi ayırır.',
   testler:['fadir','faber','scour','ober','ely'],
   yapilar:['kalca_labrum','kalca_itb','kalca_rektus_femoris'],
   kavramlar:['kalca_labrum_yirtigi','fai_cam_pincer','iliopsoas_tendinopati']},

  {tur:'noro',
   amac:'L2–L4 üst lomber radikülopati kasık ve uyluk önü ağrısıyla birebir kalça hastalığını taklit eder; arka kalça ağrılarının büyük kısmı da lomber veya sakroiliak kaynaklıdır.',
   nasil:[
    'Aktif lomber hareketleri, L2–S1 miyotom/dermatomlarını, patella (L3–L4) ve Aşil (S1) reflekslerini kontrol et.',
    'Üst lomber kök için yüzüstü Femoral sinir germe (L2–L4), alt kökler için SLR (L5–S1) uygula.',
    'Derin gluteal ağrıda piriformis / siyatik sinir hassasiyetini ve SİE provokasyonunu değerlendir.'
   ],
   yorum:[
    'Kalça iç rotasyonu tam ve ağrısızken kasık/ön uyluk ağrısı + patella refleks azalması + Femoral germe (+) → L3/L4 radikülopati.',
    'Oturmakla artan arka kalça ağrısı + bacağa yayılan uyuşma + kalça EHA normal → Lomber kök veya derin gluteal sendrom.'
   ],
   dikkat:'Kalça grafisi normal çıkan kasık ağrılı hastada L3 radikülopati ve inguinal herni en sık atlanan iki komşu nedendir.',
   nokta:['lomber','si','kasik','uyluk_on'],
   testler:['femoral','slr'],
   kavramlar:['lomber_radikulopati','sie_agrisi_laslett','derin_gluteal_sendrom']},

  {tur:'kayit',
   amac:'Taraf, yürüyüş, derece cinsinden hareket açıklığı (özellikle iç rotasyon), seçilen özel testlerin ağrı lokalizasyonu ve komşu bölge taraması nesnel biçimde kayıt altına alınır.',
   nasil:[
    'Yalnızca bizzat uyguladığın manevraları sağ/sol karşılaştırmalı olarak yaz.',
    'FABER veya FADIR pozitifse hastanın tarif ettiği tam ağrı yerini (kasık / yan / arka) parantez içinde belirt.',
    'Lomber ve nörolojik taramanın temiz olduğunu ekleyerek ayırıcı tanıyı belgele.'
   ],
   yorum:[
    'Eksiksiz kayıt, takip vizitinde iç rotasyon veya Thomas açısındaki 5–10° iyileşmeyi nesnel görmeni sağlar.'
   ],
   dikkat:'"FABER (+)" gibi tek kelimelik kayıt klinik olarak belirsizdir; "FABER sağda kasık ağrısı ile (+)" şeklinde yer belirterek kaydet.'}
 ],

 // =========================================================================
 // 2. OMUZ (9 adım)
 // =========================================================================
 omuz:[
  {tur:'oyku',
   amac:'Omuz ağrısının lokalizasyonu, başlangıç mekanizması ve gece uykudan uyandırma özelliği (üzerine yatamama) subakromiyal, kapsüler ve AK eklem patolojilerini ilk adımda ayırır.',
   nasil:[
    'Ağrının deltoid dış yüzüne mi (subakromiyal/manşet), omuz tepesine mi (AK eklem), yoksa dirsek altına parmaklara mı (servikal kök!) yayıldığını sor.',
    'Travma/çıkık öyküsünü, baş üstü tekrarlı yüklenmeyi ve gece ağrısının istirahatte mi yoksa o taraf üzerine dönünce mi arttığını sorgula.',
    'Hastanın yaşını dikkate al (<35 yaş: instabilite/SLAP; 40–60 yaş: donuk omuz/kalsifik/impingement; >60 yaş: dejeneratif manşet yırtığı/omartroz).'
   ],
   yorum:[
    'Omuz tepesinde tek parmakla gösterilen ağrı → Akromioklaviküler (AK) eklem patolojisi.',
    'Deltoid yan yüzüne vuran, baş üstü uzanma ve üzerine yatmakla artan ağrı → Subakromiyal ağrı sendromu / rotator manşet.',
    'Dirsek altına ve parmaklara inen elektriklenme/uyuşma → Servikal radikülopati.'
   ],
   dikkat:'Gerçek manşet ağrısı deltoid insersiyosuna (kolun dış ortasına) yansır ama nadiren dirsek altına iner.',
   nokta:['omuz_yan','omuz_ust','omuz_on','kol_on'],
   kavramlar:['subakromiyal','manset_yirtigi','ak_patoloji']},

  {tur:'bayrak',
   amac:'Sol (veya sağ) omuz ağrısı miyokard iskemisi, Pancoast tümörü, septik artrit veya diyafram irritasyonunun (safra kesesi/dalak) ilk yansıyan belirtisi olabilir.',
   nasil:[
    'Ağrının omuz hareketinden bağımsız olup olmadığını, eforla göğüs sıkışması, nefes darlığı, terleme ya da bulantı eşlik edip etmediğini sor.',
    'Ateş, sıcak-şiş eklem, açıklanamayan kilo kaybı, sigara/malignite öyküsü ve gece dinmeyen künt ağrıyı tara.',
    'Travma sonrası deformite veya kolu hiç oynatamama varsa provokasyon testinden önce kırık/çıkık grafisi iste.'
   ],
   yorum:[
    'Omuz hareketleri tam ve ağrıyı değiştirmiyor + eforla artan sol omuz/kol ağrısı → Akut koroner sendrom dışlanana kadar acil kardiyak değerlendirme!',
    'Apikal omuz-kol ağrısı + ptozis/miyozis (Horner) + el intrinsik atrofisi → Pancoast (akciğer apeks) tümörü.'
   ],
   dikkat:'Visseral/kardiyak yansıyan omuz ağrısında pasif ve dirençli omuz hareketleri tipik olarak ağrıyı yeniden üretmez.',
   nokta:['gogus','omuz_on','kol_on'],
   kavramlar:['kardiyak_yansiyan','kirmizi_bayrak']},

  {tur:'noro',
   amac:'C5 ve C6 servikal radikülopatiler doğrudan omuz/skapula ağrısı ve abdüksiyon-dış rotasyon güçsüzlüğü yaptığından omuza dokunmadan önce boyun mutlaka taranır.',
   nasil:[
    'Aktif boyun fleksiyon, ekstansiyon, rotasyon ve lateral fleksiyonunun omuz ağrısını tetikleyip tetiklemediğine bak.',
    'Kola yayılan ağrı varsa Spurling provokasyonu ve elin baş üstüne konmasıyla ağrının azalmasını (Bakody) sorgula.',
    'C5–T1 duyu, refleks ve miyotom taramasını hızlıca tamamla.'
   ],
   yorum:[
    'Boyun ekstansiyon + aynı tarafa eğilmeyle omuzdan kola yayılan ağrı → Servikal radikülopati (Spurling +).',
    'El baş üstüne konduğunda rahatlama (Bakody +) → C4–C6 kök geriliminin azalması (manşet yırtığında baş üstü tam tersine ağrıyı artırır!).'
   ],
   dikkat:'Hem servikal spondiloz hem rotator manşet patolojisi 50 yaş üstünde birlikte bulunabilir; hangisinin baskın kaynak olduğunu hangi hareketin tanıdık ağrıyı ürettiği belirler.',
   nokta:['boyun','skapula','omuz_arka','kol_on'],
   testler:['spurling','bakody'],
   kavramlar:['servikal_radikulopati']},

  {tur:'gozlem',
   amac:'Kas atrofisi, kemik kontur asimetrisi ve skapulotorasik diskinezi ancak her iki omuz ve skapula arkadan çıplak gözle karşılaştırıldığında yakalanır.',
   nasil:[
    'Önden klavikula-AK eklem basamaklaşmasını ("apolet" veya piyano tuşu), deltoid dolgunluğunu ve Popeye şişliğini gözle.',
    'Arkadan spina skapulanın üstü (supraspinatus fossası) ve altındaki (infraspinatus fossası) çukurlaşmayı karşılaştır.',
    'Kol kaldırılıp indirilirken skapula iç kenarının kanatlanmasını (serratus anterior / uzun torasik sinir) ve skapulohumeral ritmi izle.'
   ],
   yorum:[
    'Supraspinatus/infraspinatus fossasında belirgin atrofi → Kronik tam kat manşet yırtığı veya supraskapular sinir tuzaklanması.',
    'Duvar itmede medial skapula kanatlanması → Serratus anterior paralizisi.'
   ],
   dikkat:'Kronik donuk omuz veya büyük yırtıkta hasta kolunu gövdeden değil skapulayı yukarı çekerek ("omuz silkme / shrug bulgusu") kaldırır.',
   yapilar:['scapula','supraspinatus','infraspinatus','serratus','ac_ligament']},

  {tur:'eha',
   amac:'Omuz muayenesinin en kritik yol ayrımıdır: aktif hareket kaybı ile pasif hareket kaybı tamamen farklı hastalık gruplarını gösterir.',
   nasil:[
    'Önce aktif fleksiyon, abdüksiyon (60–120° ağrılı ark!), baş arkası (dış rotasyon+abdüksiyon) ve bel arkası (iç rotasyon) hareketlerini izle.',
    'Aktif kısıtlılık varsa skapulayı elinle sabitleyerek pasif hareketi ölç; özellikle DİRSEK YANDA 90° iken pasif dış rotasyonu iki taraflı kıyasla!',
    'Kapsüler son his mi yoksa ağrı/güçsüzlük nedeniyle yarıda kalan hareket mi olduğunu ayırt et.'
   ],
   yorum:[
    'Aktif kısıtlı AMA pasif hareket TAM → Kontraktil/nörolojik sorun (tam kat manşet yırtığı, ağrı inhibisyonu veya C5/aksiller sinir paralizisi).',
    'Hem aktif HEM pasif dış rotasyon belirgin kısıtlı → Adeziv kapsülit (donuk omuz) veya glenohumeral osteoartrit (omartroz) — arka çıkığı da unutma!'
   ],
   dikkat:'Dirsek gövde yanındayken pasif dış rotasyonun kaybı donuk omuzun en erken ve en güvenilir fizik muayene bulgusudur.',
   cetvel:[['Fleksiyon / Abd.','0–180°'],['Dış rotasyon (kol yanda)','60–80°'],['Ağrılı ark','60–120°']],
   testler:['arc'],
   yapilar:['glenoid','humerus','bursa','tendon_ss'],
   kavramlar:['donuk_omuz','manset_yirtigi','omartroz']},

  {tur:'guc',
   amac:'Rotator manşetin dört kasını (supraspinatus, infraspinatus/teres minör, subskapularis) ayrı vektörlerle izometrik yükleyerek tendinopati ile tam kat yırtığı ayırır.',
   nasil:[
    'Skapula düzleminde (30° önde) 90° elevasyonda Jobe (Empty Can) ve Full Can ile supraspinatusu test et.',
    'Dirsek gövde yanında 90° bükülüyken dirençli dış rotasyon, Drop Arm ve dış rotasyon gecikmesi (ERLS) ile arka-üst manşeti sına.',
    'El bel arkasından uzaklaştırarak (Lift-off) veya karına bastırıp dirseği öne tutarak (Belly-press) subskapularisi değerlendir.'
   ],
   yorum:[
    'Ağrılı ama güçlü direnç → Rotator manşet tendinopatisi / parsiyel lezyon.',
    'Belirgin zayıflık + kolu pozisyonda tutamama (Drop arm / ERLS +) → Tam kat supraspinatus-infraspinatus yırtığı.'
   ],
   dikkat:'Şiddetli ağrı refleks inhibisyonla yalancı güçsüzlük yapabilir; pasif konumlandırılan kolu tutamama (lag sign) gerçek yırtık için çok daha özgündür.',
   testler:['jobe','full','er','drop','lift','belly'],
   yapilar:['supraspinatus','infraspinatus','teres_minor','subscapularis'],
   kavramlar:['manset_yirtigi','subakromiyal']},

  {tur:'test',
   amac:'Tek bir omuz testi tanı koydurmadığından (duyarlılık yüksek, özgüllük orta), sıkışma, AK eklem, biseps-SLAP veya instabilite testleri küme halinde yorumlanır.',
   nasil:[
    'Subakromiyal sıkışma için Michener kümesini (Ağrılı ark, Neer, Hawkins-Kennedy, Jobe, Dirençli dış rotasyon — eşik ≥3/5) birlikte değerlendir.',
    'Ön omuz oluğu ağrısında Speed ve Yergason; tepe ağrısında Cross-body addüksiyon uygula.',
    'Genç / çıkık öykülü hastada sırtüstü Apprehension (endişe ölçütü!) ve Relocation ikilisini uygula.'
   ],
   yorum:[
    'Michener kümesinde ≥3/5 pozitiflik → Subakromiyal ağrı sendromu olasılığını güçlü biçimde destekler.',
    'Apprehension’da ağrı değil "çıkacak korkusu" + Relocation ile korkunun geçmesi → Ön glenohumeral instabilite / Bankart lezyonu (LR+ >10).'
   ],
   dikkat:'Apprehension testinde hastayı korkutan sınırın ötesine zorlama; pozitif kriter ağrı değil YERİNDE DURMAYACAK ENDİŞESİDİR.',
   testler:['neer','hawkins','cross','speed','yergason','app','rel'],
   yapilar:['bursa','ca_ligament','ac_ligament','biseps_uzun','glenoid'],
   kavramlar:['subakromiyal','anterior_instabilite','bankart','slap','biseps_tendinopati']},

  {tur:'noro',
   amac:'Travma, çıkık veya baş üstü uyuşma yakınması olan her omuz hastasında aksiller sinir, brakiyal pleksus ve subklavyen damar açıklığı doğrulanmalıdır.',
   nasil:[
    'Deltoid dış yüzü ("apolet/rozet alanı") hafif dokunma duyusunu ve izometrik deltoid kasılmasını (aksiller sinir) kontrol et.',
    'Radial nabzı iki taraflı al, kapiller dolumu ve el intrinsik gücünü değerlendir.',
    'Kolda ağırlık, soğukluk ya da baş üstü çalışmada uyuşma varsa Roos (3 dk aç-kapa) ve Adson ile torasik çıkışı tara.'
   ],
   yorum:[
    'Ön omuz çıkığı/redüksiyonu sonrası apolet alanında hipoestezi → Aksiller sinir hasarı.',
    'Baş üstü pozisyonda tüm kolda yorulma, solukluk veya ulnar ağırlıklı parestezi → Torasik çıkış sendromu.'
   ],
   dikkat:'Nabız kesilmesi sağlıklı kişilerde bile pozisyonel görülebilir; Adson/Roos ancak hastanın TANIDIK yakınmasını üretiyorsa anlamlıdır.',
   testler:['roos','adson'],
   yapilar:['n_axillaris','n_suprascapularis','pleksus','a_subclavia'],
   kavramlar:['torasik_cikis']},

  {tur:'kayit',
   amac:'Aktif-pasif EHA ayrımı (özellikle kol yanda dış rotasyon), manşet MRC güçleri, pozitif/negatif test kümeleri ve boyun-nörovasküler tarama net biçimde kaydedilir.',
   nasil:[
    'Aktif ve pasif dereceleri ayrı yaz (ör. "Aktif abd. 90°, pasif 170°" ile "Aktif ve pasif dış rot. 20°" bambaşka iki tanıdır).',
    'Apprehension değerlendirmesinde ağrı mı yoksa çıkma endişesi mi oluştuğunu özellikle belirt.',
    'Servikal tarama ve aksiller duyu/radial nabız durumunu nota ekle.'
   ],
   yorum:[
    'Küme halinde yazılan muayene notu (ör. Michener 4/5 +) gereksiz MRG istemini azaltır ve rehabilitasyon takibini somutlaştırır.'
   ],
   dikkat:'Yalnızca "impingement (+)" yazmak yerine hangi spesifik testlerin (Neer, Hawkins, Ağrılı ark) pozitif olduğunu kaydet.'}
 ],

 // =========================================================================
 // 3. SERVİKAL (9 adım)
 // =========================================================================
 servikal:[
  {tur:'oyku',
   amac:'Boyun ağrısının aksiyel (faset/miyofasiyal), dermatomal radiküler (kök) veya santral kord basılı (miyelopati) paternini öyküde netleştirmek tüm muayenenin güvenliğini belirler.',
   nasil:[
    'Ağrının boyun-kürek arasında mı kaldığını (aksiyel/yansıyan), yoksa kol-önkol-belirli parmaklara şerit halinde mi indiğini (radiküler) sor.',
    'Baş ağrısının tek taraflı enseden şakak/orbita çevresine yayılıp boyun hareketiyle tetiklenip tetiklenmediğini sorgula.',
    'Ellerde sakarlık (düğme ilikleme, yazı bozulması) ve yürüyüşte dengesizlik sorularını her boyun hastasına rutin sor!'
   ],
   yorum:[
    'Kürek kemiği iç kenarı + başparmak/işaret parmağına yayılan uyuşma → C6 radikülopati; orta parmak → C7.',
    'İki elde beceri kaybı, uyuşma ve geniş tabanlı dengesiz yürüyüş → Servikal spondilotik miyelopati.'
   ],
   dikkat:'Miyelopatide boyun ağrısı çok hafif hatta hiç olmayabilir; el becerisi ve yürüme dengesini sormazsan kord basısını kaçırırsın.',
   nokta:['boyun','ense','interskapular','kol_on','parmak'],
   kavramlar:['servikal_radikulopati','servikal_miyelopati','servikojenik_bas_agrisi']},

  {tur:'bayrak',
   amac:'Üst servikal instabilite (C1–C2), odontoid kırığı veya vertebrobaziler yetmezlik varken yapılacak rotasyon/kompresyon testi kord veya beyin sapı hasarına yol açabilir.',
   nasil:[
    'Akut travma/whiplash (Canadian C-Spine kuralları), romatoid artrit, Down sendromu, ankülozan spondilit, ateş ve kanser öyküsünü sorgula.',
    'Baş-boyun hareketiyle 5D-3N bulgularını (baş dönmesi, çift görme, disfaji, dizartri, drop attack, bulantı, yüz uyuşması, nistagmus) tara.',
    'RA veya üst boyun ağrısı + boğazda yumru/baş ağırlığı hissi olan hastada dikkatli Sharp-Purser testi düşün; akut travmada zorlamadan görüntülemeye yönlendir.'
   ],
   yorum:[
    'RA hastasında boyun fleksiyonuyla elektriklenme veya C2 spinözünü sabitleyince başın geriye "klunk" diye oturması → Atlantoaksiyel instabilite.',
    'Boyun ekstansiyon-rotasyonuyla çift görme/dizartri/vertigo → Vertebrobaziler iskemi / arter diseksiyonu şüphesi (manipülasyon kesin kontrendike!).'
   ],
   dikkat:'Akut travma, RA alevlenmesi veya 5D-3N pozitifliğinde Spurling ve uç rotasyon manevraları KESİNLİKLE uygulanmaz.',
   testler:['sharp'],
   yapilar:['atlas','dens','lig_trans','omurilik'],
   kavramlar:['atlantoaksiyel_instabilite','vbi_iskemi','kirmizi_bayrak']},

  {tur:'eha',
   amac:'Aktif servikal hareket açıklığı, derin fleksör motor kontrolü ve üst servikal (C1–C2) rotasyon payı mekanik kısıtlılığın segmentini gösterir.',
   nasil:[
    'Otururken ileri baş postürünü (kraniyoservikal açı) gözle; ardından aktif fleksiyon (çene-sternum), ekstansiyon, sağ/sol rotasyon ve lateral fleksiyonu izle.',
    'Hareketin boyunda mı yoksa kolda mı ağrı/uyuşma ürettiğini (periferizasyon/santralizasyon) kaydet.',
    'Servikojenik baş ağrısı şüphesinde tam fleksiyonda C1–C2 Fleksiyon-Rotasyon Testini (FRT, normal ~44°) ve Kraniyoservikal Fleksiyon Testini (CCFT) değerlendir.'
   ],
   yorum:[
    'Tam fleksiyonda tek tarafa FRT’nin <32° kalması (≥10° fark) → C1–C2 üst servikal disfonksiyon / servikojenik baş ağrısı.',
    'Ekstansiyon ve aynı tarafa rotasyonda kola vuran ağrı → İntervertebral foramen daralması.'
   ],
   dikkat:'CCFT sırasında SCM ve skalenlerin yüzeyel kasılması derin boyun fleksörlerinin (longus colli/capitis) zayıflığını maskeler.',
   cetvel:[['Fleksiyon','45–50°'],['Ekstansiyon','55–60°'],['Rotasyon','70–80°'],['FRT (C1–C2)','~44° (<32° pozitif)']],
   testler:['frt','ccft'],
   yapilar:['atlas','faset_servikal','longus','scm'],
   kavramlar:['servikojenik_bas_agrisi','servikal_spondiloz']},

  {tur:'palpasyon',
   amac:'Orta hat kemik hassasiyeti (kırık elemesi), paravertebral faset eklem duyarlılığı ve miyofasiyal tetik noktalar palpasyonla birbirinden ayrılır.',
   nasil:[
    'C2’den T1’e spinöz çıkıntıları orta hatta yokla (akut travmada orta hat kemik hassasiyeti grafi endikasyonudur).',
    'Orta hattın 1,5–2 cm lateralinde faset eklem sütunlarını segmental PA yaylanmayla değerlendir.',
    'Üst trapez, levator skapula, suboksipital kaslar ve ön/orta skalen aralıkta yansıyan ağrı üreten tetik noktaları palpe et.'
   ],
   yorum:[
    'Suboksipital ve C2–C3 faset palpasyonuyla şakağa/göze yansıyan tanıdık baş ağrısı → Servikojenik baş ağrısı.',
    'Skalen üçgen basısıyla kola yayılan parestezi → Brakiyal pleksus / torasik çıkış irritasyonu.'
   ],
   dikkat:'Karotis sinüsüne yakın ön boyun palpasyonunu asla iki taraflı ve derin yapma.',
   nokta:['ense','boyun','interskapular'],
   yapilar:['faset_servikal','bas_suboksipital','trapez_ust','skalen_on','skalen_orta']},

  {tur:'noro',
   amac:'Kök basısının kesin düzeyi tek bir bulguyla değil, miyotom + dermatom + derin tendon refleksi üçlüsünün birbiriyle örtüşmesiyle konur.',
   nasil:[
    'C5 (omuz abd. / biseps ref. / lateral kol), C6 (bilek ekst.-dirsek fl. / brakiyoradyalis ref. / başparmak), C7 (dirsek ekst.-bilek fl. / triseps ref. / orta parmak), C8 (parmak fl. / serçe parmak) ve T1 (parmak abd.) düzeylerini iki taraflı karşılaştır.',
    'Hafif güç kaybını yakalamak için izometrik direnci en az 5 saniye sürdür (yorulabilirlik).'
   ],
   yorum:[
    'Triseps 4/5 + triseps refleksi azalmış + 3. parmakta hipoestezi → Klasik C7 radikülopati (en sık tutulan servikal kök!).',
    'Dermatom dışı eldiven tarzı uyuşma veya birden çok kökü aşan güçsüzlük → Miyelopati, pleksopati veya periferik tuzak düşün.'
   ],
   dikkat:'Refleks asimetrisi tek başına eski bir radikülopatinin izi olabilir; aktif motor kayıp ilerleyici ise cerrahi konsültasyon eşiğini düşür.',
   cetvel:[['C5','Omuz abd. · Biseps ref.'],['C6','Bilek ekst. · Brakiyorad. ref.'],['C7','Triseps · Triseps ref.'],['C8 / T1','Parmak fl. / Abd. (intrinsik)']],
   yapilar:['kok_servikal','foramen','disk_servikal'],
   kavramlar:['servikal_radikulopati']},

  {tur:'noro',
   amac:'Servikal omurilik (kord) basısı alt motor nöron kök bulgularının arkasına gizlenebilir; üst motor nöron taraması yapılmazsa geri dönüşsüz miyelopati atlanır.',
   nasil:[
    'Orta parmak distal falanksını tırnaktan çırparak başparmak/işaret parmağı fleksiyonunu (Hoffmann refleksi) iki taraflı kontrol et.',
    'Boyun fleksiyonuyla omurgadan aşağı yayılan elektrik çarpması hissini (Lhermitte bulgusu) değerlendir.',
    'Hiperrefleksi, ayak bileği klonusu, Babinski yanıtı ve tandem (topuk-burun çizgi) yürüyüşünü mutlaka ekle!'
   ],
   yorum:[
    'Hoffmann (+) + hiperrefleksi + tandem yürüyüş bozukluğu + el sakarlığı → Servikal miyelopati (Cook kümesi; acil servikal MRG endikasyonu!).',
    'Lhermitte (+) → Arka kordon gerilimi (spondilotik miyelopati, demiyelinizan plak veya B12 eksikliği).'
   ],
   dikkat:'Genç ve hiperrefleksik bireylerde iki taraflı simetrik hafif Hoffmann fizyolojik olabilir; ASİMETRİK Hoffmann veya ek ÜMN bulgusu her zaman patolojiktir.',
   testler:['hoffmann','lhermitte'],
   yapilar:['omurilik'],
   kavramlar:['servikal_miyelopati']},

  {tur:'test',
   amac:'Servikal radikülopatide Wainner tanı kümesi (Spurling, Distraksiyon, ULTT-A, aynı taraf rotasyon <60°) tek testten çok daha yüksek tanısal doğruluk sağlar.',
   nasil:[
    'Spurling (ekstansiyon + ağrılı tarafa eğilme + kademeli aksiyel bası) ile foraminal daralmayı; Distraksiyon ile kök rahatlamasını sına.',
    'Bakody (el baş üstünde rahatlama) ve yüksek duyarlılıklı ULTT-A (üst ekstremite sinir germe — dışlama testi!) uygula.',
    'Damar/pleksus sıkışması şüphesinde Roos ve Adson ile torasik çıkışı değerlendir.'
   ],
   yorum:[
    'Wainner kümesinde 4 kriterden 3’ü (+) → Servikal radikülopati olasılığı çok yüksektir (özgüllük ~%94; 4/4 ise %99).',
    'ULTT-A tamamen negatif → Servikal radikülopati olasılığını güçlü biçimde dışlar (yüksek duyarlılık).'
   ],
   dikkat:'Spurling yüksek özgüllüklü DOĞRULAMA testidir; zaten istirahatte şiddetli radiküler ağrısı veya miyelopatisi olan hastada aksiyel darbe uygulama.',
   testler:['spurling','distraksiyon','bakody','ultt','roos','adson'],
   yapilar:['foramen','kok_servikal','pleksus'],
   kavramlar:['servikal_radikulopati','torasik_cikis']},

  {tur:'eha',
   amac:'C5–C6 kök ağrısı omuza, rotator manşet ağrısı ise boyun-trapez hattına yansıdığından iki bölge aynı vizitte çapraz testlerle ayrılır.',
   nasil:[
    'Kolun baş üstüne konmasını karşılaştır: C5–C6 radikülopatide ağrıyı AZALTIR (Bakody +), subakromiyal sıkışmada ise ARTIRIR!',
    'Boyun sabitken pasif ve dirençli omuz hareketlerini (Ağrılı ark, Neer, Dirençli dış rotasyon) uygula.',
    'Periferik çift ezilme (double crush) açısından karpal ve kubital tüneli gözden geçir.'
   ],
   yorum:[
    'Omuz pasif/dirençli testleri ağrısız, boyun hareketi tanıdık omuz ağrısını üretiyor → Boyundan yansıyan ağrı.',
    'Hem Spurling hem Jobe/Hawkins tanıdık ağrı üretiyor → Eşlik eden servikal + omuz patolojisi birlikte tedavi edilmeli.'
   ],
   dikkat:'Yalnızca boyun MRG’sindeki disk taşmasına bakıp omuzu muayene etmemek, eşlik eden tam kat manşet yırtığını veya donuk omuzu atlatır.',
   testler:['bakody','arc','neer','er'],
   kavramlar:['servikal_radikulopati','subakromiyal']},

  {tur:'kayit',
   amac:'Servikal EHA, 5 kök düzeyinin motor-duyu-refleks tablosu, ÜMN taraması (Hoffmann/yürüyüş) ve Wainner kümesi bulguları açıkça belgelendirilir.',
   nasil:[
    'Motor gücü kas ve kök düzeyiyle birlikte MRC (0–5) olarak, refleksleri 0/+1/+2/+3 olarak kaydet.',
    'Hoffmann, Babinski ve yürüyüş dengesinin negatif olduğunu bile mutlaka yaz (medikolegal ve klinik güvenlik!).',
    'Omuz taramasının sonucunu ekleyerek ayırıcı tanıyı tamamla.'
   ],
   yorum:[
    'Net kök ve ÜMN kaydı, takip vizitinde ilerleyici motor kaybı dakikalar içinde fark etmeni sağlar.'
   ],
   dikkat:'"Nörolojik muayene doğal" yerine incelenen kökleri (C5–T1) ve ÜMN testlerini açıkça belirt.'}
 ],

 // =========================================================================
 // 4. BAŞ – VESTİBÜLER & TME (9 adım)
 // =========================================================================
 bas:[
  {tur:'oyku',
   amac:'Baş-boyun-kulak-çene kavşağında hastanın "başım dönüyor" ya da "kulağımın önü ağrıyor" yakınmasının gerçek vertigo mu, dengesizlik mi, yoksa temporomandibüler eklem (TME) ağrısı mı olduğunu ayırır.',
   nasil:[
    'Baş dönmesi varsa: "Oda fırıldak gibi dönüyor mu (vertigo), yoksa ayağa kalkınca göz kararması (presenkop) ya da yürürken sarhoşluk hissi mi?" diye sor.',
    'Kulak önü/şakak ağrısı varsa: çiğneme, esneme, diş sıkma (bruksizm), çenede klik ya da takılma/kilitlenme ilişkisini sorgula.',
    'İşitme kaybı, kulak çınlaması veya dolgunluk eşlik edip etmediğini not et.'
   ],
   yorum:[
    'Yatakta dönerken başlayan gerçek dönme hissi → Periferik vestibüler (en sık BPPV).',
    'Kulak önünde çiğnemeyle artan ağrı + klik/kısıtlı açıklık → Otitis değil, TME disfonksiyonu!'
   ],
   dikkat:'TME hastalarının önemli bir kısmı "kulağım ağrıyor" diye KBB polikliniğine başvurur; dış kulak yolu normalken çene hareketini sormayı unutma.',
   nokta:['kulak','cene','yuz','ense'],
   kavramlar:['bppv','tme_disk']},

  {tur:'oyku',
   amac:'Vertigo ayırıcı tanısında MRG’den bile daha yol gösterici olan iki bilgi atağın SÜRESİ ve TETİKLEYİCİSİDİR (TiTrATE yaklaşımı).',
   nasil:[
    'Atağın saniyeler (<1 dakika) mı, dakikalar-saatler mi, yoksa günlerce kesintisiz mi sürdüğünü netleştir.',
    'Yalnızca baş pozisyonu değişince mi (yatma, yatakta dönme, yukarı bakma) tetiklendiğini, yoksa baş sabitken de sürüp sürmediğini sor.',
    'Çene yakınmasında sabah şakak/yanak yorgunluğu (gece bruksizmi) ve "eskiden klik vardı, şimdi kesildi ve ağzım açılmıyor" (kapalı kilit!) öyküsünü ara.'
   ],
   yorum:[
    'Baş hareketiyle tetiklenen ve <60 sn süren epizodik vertigo → BPPV.',
    'Saatler-günler süren akut KESİNTİSİZ spontan vertigo → Akut vestibüler sendrom (vestibüler nörit ↔ arka sistem inmesi!).',
    'Klik sesinin aniden kaybolup ağız açıklığının kısıtlanması → Redüksiyonsuz anterior TME disk deplasmanı (kapalı kilit).'
   ],
   dikkat:'BPPV hastaları atak aralarındaki sersemlik yüzünden "sabahtan beri başım dönüyor" diyebilir; gerçek fırıldak dönmesinin kaç saniye sürdüğünü özellikle deş.',
   cetvel:[['<1 dakika · pozisyonel','BPPV'],['Saatler · işitme/çınlama','Meniere / Vest. migren'],['Günler · sürekli spontan','Nörit ↔ Arka sistem inmesi']],
   kavramlar:['bppv','vestibuler_norit_inme','tme_disk']},

  {tur:'bayrak',
   amac:'Arka dolaşım (serebellar/beyin sapı) inmesi ve dev hücreli (temporal) arterit, masum baş dönmesi ya da çene/şakak ağrısı kılığında başvurabilen iki acil tablodur.',
   nasil:[
    '50 yaş üstü yeni şakak/baş ağrısında çiğnerken çene yorulmasını (çene klodikasyosu!), görme bulanıklığı/kaybını, saçlı deri hassasiyetini ve temporal arter sertliğini tara.',
    'Vertigoda yeni başlayan şiddetli ense/baş ağrısı (vertebral diseksiyon!), çift görme, yutma/konuşma bozukluğu, yüz/gövde uyuşması ve desteksiz ayakta duramamayı (truncal ataxia) kontrol et.'
   ],
   yorum:[
    '>50 yaş + yeni şakak ağrısı + çene klodikasyosu → Dev hücreli arterit (kalıcı körlüğü önlemek için acil ESH/CRP ve steroid konsültasyonu!).',
    'Vertigo + fokal nörolojik bulgu veya oturamama/ayakta duramama → Arka sistem inmesi (acil nöroloji/görüntüleme).'
   ],
   dikkat:'Çiğnemeyle hemen başlayan mekanik eklem ağrısı TME’dir; 1–2 dakika çiğnedikten sonra gelen İSKEMİK yorulma ağrısı ise dev hücreli arteritin çene klodikasyosudur!',
   nokta:['bas','yuz','ense'],
   kavramlar:['dev_hucreli_arterit','vestibuler_norit_inme','vbi_iskemi']},

  {tur:'gozlem',
   amac:'Nistagmusun istirahatte varlığı, bakış yönüne göre yön değiştirip değiştirmediği ve dikey bileşeni santral ile periferik lezyonu saniyeler içinde ayırır.',
   nasil:[
    'Orta hatta spontan nistagmus olup olmadığına, ardından sağa-sola ~30° bakışta nistagmusun yönüne (Gaze testi) bak.',
    'Gözleri sırayla kapatıp açarak dikey kayma (Test of Skew / örtme testi) olup olmadığını ve düzgün izleme/sakkadları kontrol et.',
    'Kraniyal sinirleri ve parmak-burun / disdiadokokinezi serebellar testlerini uygula.'
   ],
   yorum:[
    'Sağa bakınca sağa, sola bakınca sola vuran (yön değiştiren) veya saf dikey/torsiyonel spontan nistagmus → SANTRAL (beyin sapı/serebellum) lezyon!',
    'Tek yönlü yatay-torsiyonel, fiksasyonla baskılanan ve hızlı fazın yönüne bakınca artan (Alexander yasası) nistagmus → Periferik vestibüler.'
   ],
   dikkat:'Gözleri en uç noktaya (>40°) götürürsen sağlıklı kişide de fizyolojik uç bakış nistagmusu görülür; ~30° açıda değerlendir.',
   yapilar:['bas_vestibuler_sinir'],
   kavramlar:['vestibuler_norit_inme','bppv']},

  {tur:'test',
   amac:'Epizodik pozisyonel vertigoda otokonyaların hangi semisirküler kanalda olduğunu saptamak, aynı seansta küratif yeniden konumlandırma manevrasını (Epley / Barbekü) seçtirir.',
   nasil:[
    'Akut sürekli spontan vertigo YOKSA önce arka kanal için Dix-Hallpike (baş 45° yana, sedyeden 20° sarkacak şekilde hızla sırtüstü) uygula.',
    'Dix-Hallpike negatif ama yatakta iki yana dönerken vertigo varsa yatay kanal için Supin Roll (Pagnini-McClure: baş 30° fleksiyonda 90° sağa ve sola çevirme) uygula.',
    'Latansı (2–10 sn), nistagmusun yönünü, <1 dk içinde sönmesini ve oturunca yön değiştirmesini gözle.'
   ],
   yorum:[
    'Dix-Hallpike’ta birkaç sn latanslı, yukarı-alttaki kulağa vuran (upbeating-torsiyonel), <1 dk’da yorulan nistagmus → Arka kanal BPPV (%85–90 en sık; Epley ile tedavi!).',
    'Supin Roll’da her iki yönde yatay (geotropik veya apogeotropik) nistagmus → Yatay kanal BPPV (daha şiddetli vuran taraf genellikle hasta kulaktır).'
   ],
   dikkat:'Latanssız başlayan, hiç yorulmayan veya saf aşağı vuran (downbeating) pozisyonel nistagmus BPPV DEĞİLDİR — santral arka çukur patolojisi ara!',
   testler:['dix_hallpike','supin_roll'],
   yapilar:['bas_kanal_post','bas_kanal_lat'],
   kavramlar:['bppv']},

  {tur:'test',
   amac:'Saatler-günlerdir KESİNTİSİZ süren akut vestibüler sendromda (spontan nistagmus var!) yatak başı HINTS protokolü ilk 48 saatte difüzyon MRG’den bile daha duyarlıdır.',
   nasil:[
    'HINTS üçlüsünü yalnızca AKUT SÜREKLİ SPONTAN VERTİGO + SPONTAN NİSTAGMUS varlığında uygula: (1) Head Impulse (HIT), (2) Nistagmus yönü, (3) Test of Skew.',
    'HIT sırasında hasta burnuna odaklanmışken başı küçük açıyla (10–15°) ama yüksek ivmeyle yana çevirip gözün hedeften kayıp düzeltici sakkad yapıp yapmadığına bak.'
   ],
   yorum:[
    'HIT’te düzeltici sakkad VAR (anormal/pozitif) + tek yönlü nistagmus + Skew YOK → Periferik vestibüler nörit lehine.',
    'Akut sürekli vertigoda HIT NORMAL (göz hedefte çakılı kalıyor!) VEYA yön değiştiren nistagmus VEYA Skew (+) ("INFARCT" bulgularından herhangi biri!) → Arka sistem İNMESİ!'
   ],
   dikkat:'Epizodik BPPV hastasına HINTS uygulanmaz (BPPV’de HIT zaten normal çıkar ve seni yanıltır!); HINTS yalnızca sürekli spontan nistagmuslu hastanın testidir.',
   testler:['hit'],
   yapilar:['bas_vestibuler_sinir'],
   kavramlar:['vestibuler_norit_inme']},

  {tur:'test',
   amac:'İç kulak ve santral nedenler dışlandıktan sonra boyun proprioseptörlerinden kaynaklanan servikojenik sersemlik/dengesizlik ve eşlik eden baş ağrısı değerlendirilir.',
   nasil:[
    'Baş hekim tarafından sabit tutulurken hastanın döner tabure üzerinde gövdesini 45° döndürüp düz izleme yapmasını (SPNT: Düz İzleme Boyun Torsiyon Testi) karşılaştır.',
    'Üst servikal hareketleri (FRT) ve suboksipital kas-faset duyarlılığını kontrol et.'
   ],
   yorum:[
    'Baş nötrdeyken normal olan düz izlemenin, baş sabit gövde döndüğünde (vestibüler sistem uyarılmadan!) sakkadik bozulması → Servikojenik proprioseptif bozukluk lehine.'
   ],
   dikkat:'Servikojenik baş dönmesi bir DIŞLAMA tanısıdır; gerçek dönme (vertigo) değil dengesizlik/sersemlik yapar ve önce BPPV ile santral nedenler elenmelidir.',
   testler:['spnt'],
   yapilar:['bas_suboksipital'],
   kavramlar:['servikojenik_bas_donmesi','servikojenik_bas_agrisi']},

  {tur:'test',
   amac:'TME muayenesinde milimetrik açıklık, çene ucu yörüngesi (sapma/defleksiyon), kas-eklem palpasyonu ve eklem yüklemesi miyofasiyal ağrı ile disk deplasmanını ayırır.',
   nasil:[
    'Üst-alt orta kesiciler arası ağrısız ve maksimum açıklığı cetvelle ölç (normal ≥40 mm); açılırken orta hat yörüngesini izle.',
    'Masseter, temporalis (3 demet) ve TME lateral kutbunu standart basınçla palpe edip "bu sizin tanıdık ağrınız mı?" diye sor.',
    'Kontralateral azı dişleri arasında pamuk rulo ısırtarak (dinamik yükleme) ve dirençli lateral hareketle eklem içi/kas yükünü ayır.'
   ],
   yorum:[
    'Açılırken etkilenen tarafa kayıp klikle tekrar orta hatta dönme ("S/C deviasyon") → Redüksiyonlu disk deplasmanı.',
    'Açıklık <35 mm + çenenin etkilenen tarafa kalıcı yatması (defleksiyon) + klik kaybı → Redüksiyonsuz disk deplasmanı (kapalı kilit).',
    'Açıklık normal ama masseter/temporalis palpasyonu hastanın şakak-yanak ağrısını birebir üretiyor → TME miyaljisi.'
   ],
   dikkat:'Lateral pterigoid kası ağız içinden doğrudan güvenle palpe edilemez; onun yerine dirençli protrüzyon/kontralateral lateral hareketle fonksiyonel değerlendirilir.',
   cetvel:[['Normal ağız açıklığı','≥40 mm'],['Kapalı kilit','<35 mm + etkilenen tarafa defleksiyon'],['Lateral hareket','≥7–8 mm']],
   testler:['tme_aciklik','tme_palpasyon','tme_yukleme','tme_lateral'],
   yapilar:['bas_tme','bas_disk_tme','bas_masseter','bas_temporal','bas_pterygoid_lat'],
   kavramlar:['tme_disk']},

  {tur:'kayit',
   amac:'Vertigoda süre-tetikleyici, nistagmus özellikleri ve pozisyonel/HINTS bulguları; TME’de ise mm cinsinden açıklık, yörünge ve tanıdık ağrı üreten yapı net kaydedilir.',
   nasil:[
    'Nistagmusun hızlı faz yönünü, latansını/yorulmasını veya HINTS’in üç bileşenini ayrı ayrı yaz.',
    'TME kaydında kesiciler arası açıklığı (mm), klik/krepitasyonu ve deviasyon/defleksiyon yönünü belirt.',
    'Kırmızı bayrak taramasının (nörolojik/temporal arterit) negatifliğini mutlaka ekle.'
   ],
   yorum:[
    'Milimetrik ağız açıklığı ve net nistagmus tarifi, hem manevra başarısını hem atel/egzersiz yanıtını kanıtlar.'
   ],
   dikkat:'"HIT (+)" ifadesi literatürde kafa karıştırabilir; her zaman "HIT: sağa çevirmede düzeltici sakkad var (periferik uyumlu)" veya "HIT: sakkad yok/normal" diye açık yaz!'}
 ],

 // =========================================================================
 // 5. DİRSEK (9 adım — kullanıcının ekran görüntüsündeki algoritma)
 // =========================================================================
 dirsek:[
  {tur:'oyku',
   amac:'Dirsekte dört kadran (dış, iç, ön, arka) dört farklı anatomik üniteye karşılık gelir; ağrının kadranı ve yüklenme mekanizması tanıyı daha ilk soruda çerçeveler.',
   nasil:[
    'Ağrının dışta mı (lateral epikondil/radyal tünel), içte mi (medial epikondil/UKL/ulnar sinir), önde mi (distal biseps) yoksa arkada mı (olekranon/triseps) olduğunu sor.',
    'Tekrarlı kavrama-tornavida-klavye kullanımını, baş üstü fırlatma sporunu veya eksantrik yükte (ağır koli yakalama) ani "kopma/pop" sesini sorgula.',
    '4. ve 5. parmaklarda uyuşma (ulnar sinir) ve mekanik takılma/kilitlenmeyi (serbest cisim/OKL) sor.'
   ],
   yorum:[
    'Dolu bardak/çaydanlık kaldırırken ve el sıkışırken dış dirsek ağrısı → Lateral epikondilalji (ECRB tendinopatisi).',
    'Ağır yükü tutarken ön dirsekte ani "pop" sesi + supinasyon güçsüzlüğü → Distal biseps tendon rüptürü.',
    'Fırlatma sporcusunda geç kurma fazında iç dirsek ağrısı → UKL yetmezliği.'
   ],
   dikkat:'Gece dirsek bükülü uyurken 4–5. parmakta uyuşma uyanması medial epikondilitten çok kubital tünel sendromuna işaret eder.',
   nokta:['dirsek_yan','dirsek_ic','dirsek_on','olekranon'],
   kavramlar:['lateral_epikondilit','medial_epikondilit','ukl_yetmezligi','distal_biseps_rupturu']},

  {tur:'gozlem',
   amac:'Taşıma açısı asimetrisi, antekübital ekimoz/kas retraksiyonu ve olekranon şişliği inspeksiyonla birkaç saniyede tanınan kritik görsel ipuçlarıdır.',
   nasil:[
    'Dirsekler tam açık, avuçlar öne bakarken (anatomik pozisyon) fizyolojik valgus taşıma açısını iki taraflı kıyasla.',
    'Arkada olekranon üzerinde sınırlı "kaz yumurtası" şişliği ve kızarıklığı/ısı artışını (septik vs aseptik bursit!) kontrol et.',
    'Önde antekübital çukurda ekimoz ve biseps kas karnının yukarı toplanmasını ("Ters Popeye" bulgusu) gözle.'
   ],
   yorum:[
    'Antekübital ekimoz + biseps karnının proksimale çekilmesi ("Ters Popeye") → Distal biseps rüptürü.',
    'Olekranon üzerinde fluktuasyon veren şişlik + ateş/eritem/hassasiyet → Septik olekranon bursiti dışlanmalı!',
    'Eklem üçgeninin (lateral epikondil–olekranon–medial epikondil) taşması → İntraartiküler efüzyon / radyal baş kırığı.'
   ],
   dikkat:'Olekranon bursitinde dirsek eklem hareketi çoğunlukla ağrısızdır; tüm eklem hareketleri şiddetli ağrılı ve kısıtlıysa septik artrit düşün!',
   cetvel:[['Taşıma açısı (Erkek)','5–10° fizyolojik valgus'],['Taşıma açısı (Kadın)','10–15° fizyolojik valgus'],['Artmış valgus (>15–20°)','Kubitus valgus → geç ulnar nöropati riski']],
   nokta:['dirsek_on','olekranon'],
   kavramlar:['olekranon_bursiti','distal_biseps_rupturu']},

  {tur:'palpasyon',
   amac:'Milimetrik palpasyon farkı birbirine 3–4 cm komşu olan çok farklı patolojileri (ör. lateral epikondilalji ↔ radyal tünel ↔ radyal baş; medial epikondilalji ↔ UKL ↔ ulnar oluk) kesin olarak ayırır.',
   nasil:[
    'Lateral epikondilin kendisini ve hemen ön-distalindeki ECRB yapışma noktasını; ardından 3–5 cm distalde supinatör kas tünelini (radyal tünel!) ayrı ayrı palpe et.',
    'Önkolu pasif pronasyon-supinasyona çevirirken parmağının altında dönen radyus başını ve arkadaki yumuşak üçgeni (efüzyon noktası) yokla.',
    'Medialde medial epikondil ön-alt yüzünü (ortak fleksör tendon), biraz arka-altındaki UKL ön bandını ve posteromedial oluktaki ulnar siniri (fleksiyonda subluksasyon yapıyor mu?) palpe et.'
   ],
   yorum:[
    'Tam lateral epikondil / 1 cm ön-altında hassasiyet → Lateral epikondilalji; 3–5 cm distalde mobil kas kütlesi içinde maksimum ağrı → Radyal tünel sendromu (PİS sıkışması)!',
    'Travma sonrası dönen radyus başında keskin kemik hassasiyeti → Radyus başı kırığı (grafi iste!).',
    'Dirsek bükülürken ulnar sinirin medial epikondil üzerinden öne atlaması → Ulnar sinir subluksasyonu.'
   ],
   dikkat:'"Dirençli tenisçi dirseği" denilen vakaların önemli kısmında ağrı noktası epikondilde değil 4 cm distaldeki radyal tüneldedir; bu milimetrik palpasyon adımı yüzden yıldızlıdır!',
   nokta:['dirsek_yan','dirsek_ic','olekranon','onkol'],
   yapilar:['dirsek_lat_epikondil','dirsek_med_epikondil','dirsek_ecrb','dirsek_ortak_fleksor','dirsek_ulnar_sinir'],
   kavramlar:['lateral_epikondilit','radyal_tunel','olekranon_bursiti']},

  {tur:'eha',
   amac:'Dirseğin iki eksenli hareketini (humeroulnar fleksiyon-ekstansiyon ve proksimal/distal radioulnar pronasyon-supinasyon) aktif-pasif karşılaştırmak eklem içi blokları yakalar.',
   nasil:[
    'Aktif ve pasif tam ekstansiyon (0°) ve tam fleksiyonu (~145°) karşılaştır; son hissin sert kemiksel mi, yaylanan blok mu olduğunu not et.',
    'Omuz telafisini önlemek için DİRSEKLER GÖVDEYE YAPIŞIK 90° bükülüyken pronasyon (~80°) ve supinasyonu (~85°) ölç.'
   ],
   yorum:[
    'Tam ekstansiyona son 10–20° kala sert/ağrılı blok (ekstansiyon kaybı en erken bulgudur!) → İntraartiküler patoloji (efüzyon, serbest cisim, osteoartrit, travmada radyal baş kırığı).',
    'Pronasyon-supinasyonda ağrılı krepitasyon ve takılma → Radyokapitellar eklem / OKL / radyal baş patolojisi.'
   ],
   dikkat:'Akut düşme sonrası hasta dirseğini TAM EKSTANSİYONA (0°) getiremiyorsa kırık olasılığı yüksektir; özel test zorlamadan iki yönlü dirsek grafisi iste.',
   cetvel:[['Fleksiyon','0–145° (fonksiyonel ark: 30–130°)'],['Tam ekstansiyon','0° (kaybı eklem içi alarmdır!)'],['Pronasyon / Supinasyon','75–80° / 80–85° (dirsek 90° yanda)']]},

  {tur:'guc',
   amac:'El bileği ve parmak kaslarının origosu dirsek epikondillerinde olduğundan, dirsek sabitken bilek/parmaklara verilen izometrik direnç ortak ekstansör ve fleksör tendonları doğrudan yükler.',
   nasil:[
    'Dirsek ekstansiyonda ve önkol pronasyondayken yumruk yaptırıp dirençli el bileği ekstansiyonu (Cozen) ve dirençli 3. parmak ekstansiyonu (Maudsley) uygula.',
    'Önkol supinasyondayken dirençli el bileği fleksiyonu + pronasyon ile ortak fleksör-pronator tendonu; dinamometre/iki parmakla ağrısız kavrama gücünü kıyasla.',
    'Dirsek 90° fleksiyonda dirençli supinasyon gücünü (biseps en güçlü supinatördür!) ve Hook testini kontrol et.'
   ],
   yorum:[
    'Dirençli bilek ekstansiyonuyla lateral epikondilde tanıdık ağrı + kavrama gücünde ağrı kaynaklı düşüş → Lateral epikondilalji.',
    'Dirençli 3. parmak ekstansiyonunda önkol sırtında (epikondilin 4 cm distalinde) ağrı → Radyal tünel / ECRB yüklenmesi.',
    'Supinasyon gücünde %40–50 kayıp + antekübital çukurda kanca gibi tutulacak kordonun kaybı (Hook +) → Distal biseps rüptürü.'
   ],
   dikkat:'Distal biseps tam kopsa bile brakialis sayesinde dirsek fleksiyonu oldukça güçlü kalır; tanı için fleksiyonu değil DİRENÇLİ SUPİNASYONU ve Hook testini kontrol et!',
   testler:['cozen','maudsley','golfcu','hook'],
   yapilar:['dirsek_ecrb','dirsek_ekd','dirsek_ortak_fleksor','dirsek_biseps_distal'],
   kavramlar:['lateral_epikondilit','medial_epikondilit','distal_biseps_rupturu']},

  {tur:'test',
   amac:'Kasılma provokasyonu ile pasif germe provokasyonunu eşleştirerek ilgili tendinopati veya tendon rüptürünü yüksek doğrulukla teyit eder.',
   nasil:[
    'Lateral ağrıda aktif dirençli Cozen + pasif germe Mill + Maudsley üçlüsünü uygula.',
    'Medial ağrıda Medial epikondilalji (golfçü dirseği) provokasyonunu uygula ve ağrının tam epikondilde mi yoksa UKL hattında mı çıktığını ayırt et.',
    'Ön dirsek ağrısında dirsek 90° fleksiyonda ve tam supinasyonda işaret parmağını dıştan içe biseps tendonunun altına kanca gibi takmayı dene (Hook testi).'
   ],
   yorum:[
    'Cozen (+) VE Mill (+) → Hem aktif kasılma hem pasif germe ECRB origosunda aynı ağrıyı üretiyor (lateral epikondilalji doğrulanır).',
    'Hook testinde parmağın takılacağı sert kiriş YOK → Distal biseps tam kat rüptürü (erken cerrahi penceresi 2–3 haftadır, geciktirme!).'
   ],
   dikkat:'Mill testinde önkol pronasyonda ve el bileği tam fleksiyonda tutulmadan dirsek açılırsa ECRB yeterince gerilmez ve yalancı negatif çıkar.',
   testler:['cozen','mill','maudsley','golfcu','hook'],
   yapilar:['dirsek_ecrb','dirsek_ortak_fleksor','dirsek_biseps_distal'],
   kavramlar:['lateral_epikondilit','medial_epikondilit','radyal_tunel','distal_biseps_rupturu']},

  {tur:'test',
   amac:'Dirseğin birincil koronal stabilizatörleri olan ulnar kollateral bağ (UKL — valgus) ve lateral kollateral bağ kompleksini (LUCL/LKL — varus) kemik kilidi (olekranon) dışarıdayken sınar.',
   nasil:[
    'Olekranonun fossadaki kemik kilidini açmak için dirseği TAM AÇIK DEĞİL, 20–30° FLEKSİYONA al ve humerusu dış rotasyonda/iç rotasyonda sabitle!',
    '20–30° fleksiyonda valgus stres (UKL ön bant) ve varus stres (LKL) uygulayarak hem medial/lateral ağrıyı hem karşı tarafla eklem açılmasını (laksite) hisset.',
    'Baş üstü fırlatma sporcusunda O’Driscoll Hareketli Valgus Stres Testini uygula: omuz 90° abd. + dış rotasyonda valgus stresi sürdürürken dirseği 120°’den 30°’ye hızla aç!'
   ],
   yorum:[
    '20–30° valgus streste medial açılma/ağrı + Hareketli valgus testinde 120° ile 70° arasında maksimum tanıdık medial ağrı ("shear arc") → UKL ön bant yırtığı / yetmezliği (çok yüksek duyarlılık!).',
    'Varus stres veya posterolateral rotatuvar yüklemede klik/kaygı → LKL / LUCL posterolateral instabilitesi.'
   ],
   dikkat:'Dirsek 0° tam ekstansiyondayken olekranon fossaya kilitlendiği için UKL tam kopsa bile valgus testi negatif çıkabilir; mutlaka 20–30° fleksiyonda uygula!',
   testler:['dirsek_valgus','hareketli_valgus','dirsek_varus'],
   yapilar:['dirsek_ukl','dirsek_lkl'],
   kavramlar:['ukl_yetmezligi']},

  {tur:'noro',
   amac:'Medial dirsek patolojilerine ulnar nöropati çok sık eşlik eder; dış dirsek ağrılarının önemli bir kısmı ise gerçekte C6–C7 servikal radikülopatinin dirseğe yansımasıdır!',
   nasil:[
    'Retroepikondiler oluk üzerinde nazik perküsyonla Tinel (kubital tünel) ve 60 sn tam dirsek fleksiyonu + bilek ekstansiyonuyla 4–5. parmak parestezisini sına.',
    'Ulnar motor gücü (parmakları yelpaze gibi açma — 1. dorsal interosseöz, Froment çimdiği) ve serçe parmak ulnar kenar duyusunu kontrol et!',
    'Boyun aktif hareketlerini, Spurling’i ve üst ekstremite sinir germe (ULTT) testini her inatçı epikondilalji hastasında mutlaka uygula.'
   ],
   yorum:[
    'Kubital Tinel (+) + Dirsek fleksiyon testi (+) + 4–5. parmak ve EL SIRTI ulnar yarısında uyuşma → Kubital tünel sendromu (Guyon kanalında el sırtı duyusu korunur!).',
    'İntrinsik el kas atrofisi / Froment (+) / pençeleşme → İleri aksonal ulnar motor kayıp (EMG + cerrahi dekompresyon değerlendirmesi!).',
    'Boyun hareketiyle değişen dış dirsek ağrısı + Spurling/ULTT (+) → Servikal C6/C7 radikülopati.'
   ],
   dikkat:'Tedaviye yanıt vermeyen "lateral epikondilit" hastalarında en sık gözden kaçan iki tanı C6–C7 servikal radikülopati ve radyal tünel sendromudur.',
   testler:['kubital_tinel','dirsek_fleksiyon','spurling','ultt'],
   yapilar:['dirsek_ulnar_sinir','kok_servikal'],
   kavramlar:['kubital_tunel','servikal_radikulopati']},

  {tur:'kayit',
   amac:'Taşıma açısı, tam palpasyon noktası (epikondil vs 4 cm distali), EHA (özellikle tam ekstansiyon ve pronasyon-supinasyon), kavrama gücü, bağ stabilitesi ve ulnar/servikal tarama kaydedilir.',
   nasil:[
    'Palpasyon hassasiyetinin kemik çıkıntıda mı yoksa distal kas tünelinde mi olduğunu açıkça yaz.',
    'Valgus/varus testlerinin hangi açıda (20–30°) yapıldığını ve son hissin sağlamlığını belirt.',
    'Ulnar sinir duyu/intrinsik motor gücünü ve servikal tarama sonucunu ekle.'
   ],
   yorum:[
    'Ağrısız kavrama gücü (kg) veya ekstansiyon kaybı derecesi rehabilitasyon ilerlemesinin en objektif göstergesidir.'
   ],
   dikkat:'Medial dirsek ağrılı hiçbir hastanın notunu ulnar sinir duyu ve intrinsik motor durumunu yazmadan kapatma.'}
 ],

 // =========================================================================
 // 6. EL VE EL BİLEĞİ (10 adım)
 // =========================================================================
 el:[
  {tur:'oyku',
   amac:'El ve bilekte ağrının radyal (başparmak), santral veya ulnar sütunda olması ile uyuşmanın hangi parmaklara dağıldığı hedef yapı ve siniri saniyeler içinde gösterir.',
   nasil:[
    'Uyuşma varsa hastadan uyuşan parmakları çizmesini/göstermesini iste: ilk 3,5 parmak (median), 4–5. parmak (ulnar), el sırtı 1. web (radial) veya tüm el (servikal/TOS/polinöropati).',
    'Gece uykudan uyandırıp eli sallama ("Flick bulgusu" — karpal tünel!), bebek kaldırma/başparmak kullanımı (De Quervain), kavanoz açma (1. KMK artroz) veya düşme öyküsünü sor.'
   ],
   yorum:[
    'Gece uyandıran ilk 3 parmak uyuşması + eli sallayınca rahatlama (Flick +) → Karpal tünel sendromu.',
    'Bilek başparmak kenarında keskin ağrı (bebek tutma, telefon/bez sıkma) → De Quervain tenosinoviti; 2 cm daha distalde kavanoz açma ağrısı → 1. KMK rizaroz.',
    'Önkol çevirme ve ulnar yüklenmeyle bilek serçe parmak tarafında ağrı/klik → TFCC lezyonu.'
   ],
   dikkat:'Median sinirin palmar kutanöz dalı karpal tünelin ÜSTÜNDEN geçtiği için saf KTS’de avuç içi tenar deri duyusu korunur; tenar deride de uyuşma varsa daha proksimal lezyon (pronator/C6) düşün!',
   nokta:['el_radial','el_bilegi','el_ulnar','basparmak','parmak'],
   kavramlar:['karpal_tunel','de_quervain','cmc1_artroz','tfcc_lezyonu']},

  {tur:'bayrak',
   amac:'El bileği ve parmakta masum "burkulma/kesi" sanılan skafoid kırığı (avasküler nekroz riski!) ile pürülan fleksör tenosinovit (saatler içinde tendon nekrozu!) en kritik iki kırmızı bayraktır.',
   nasil:[
    'Açık el üzerine düşme (FOOSH) öyküsünde ilk grafi normal olsa bile skafoid kırığı şüphesini canlı tut.',
    'Parmakta delici yara/ısırma sonrası sosis gibi simetrik şişlik, hafif fleksiyonda duruş, kılıf boyunca hassasiyet ve pasif ekstansiyonda şiddetli ağrı ("Kanavel dörtlüsü") tara!',
    'Soğuk-soluk/siyanotik parmak (iskemi) ve açık kesiyle birlikte tendon/sinir kaybını kontrol et.'
   ],
   yorum:[
    'FOOSH düşmesi + enfiye çukuru hassasiyeti → İlk grafi normal olsa dahi skafoid kırığı kabul et (başparmak destekli atel + 10–14 gün sonra kontrol grafisi veya erken MRG/BT!).',
    'Kanavel bulguları (+) → Akut pürülan fleksör tenosinovit (acil el cerrahisi drenajı ve İV antibiyotik!).'
   ],
   dikkat:'Normal ilk el bileği grafisi skafoid kırığını DIŞLAMAZ (%15–20 gizli kırık); atlanırsa kaynamama ve avasküler nekroz gelişir!',
   nokta:['el_radial','parmak','el'],
   yapilar:['el_skafoid','el_fpl'],
   kavramlar:['skafoid_skafolunat','fleksor_tenosinovit','kirmizi_bayrak']},

  {tur:'gozlem',
   amac:'Tenar/hipotenar/interosseöz kas erimesi ve klasik parmak deformiteleri (kuğu boynu, düğme iliği, çekiç parmak, kare el) bakmakla doğrudan tanı koydurur.',
   nasil:[
    'Avuç içinde tenar kabarıklığın düzleşmesini (median motor kayıp!) ve el sırtında 1. web aralığı/interosseöz çukurlaşmayı (ulnar motor kayıp!) iki el yan yanayken kıyasla.',
    '1. KMK tabanında "omuzlaşma / kare el" görünümünü, ganglion kistini, Heberden-Bouchard nodüllerini ve parmak dizilimini gözle.',
    'Dinlenme kaskadını kontrol et: el gevşekken parmaklar işaret parmağından serçeye doğru kademeli olarak daha fazla fleksiyonda durmalıdır.'
   ],
   yorum:[
    'Tenar atrofi → İleri evre karpal tünel sendromu (aksonal kayıp başlamıştır; konservatif bekleme yerine EMG + cerrahi değerlendirme!).',
    'PİF fleksiyon + DİF hiperekstansiyon → Santral slip kopmasına bağlı Boutonnière (düğme iliği); yalnız DİF düşük → Mallet (çekiç) parmak.'
   ],
   dikkat:'Parmak kaskadının bozulup tek bir parmağın dümdüz açık kalması fleksör tendon kesisi/rüptürünün sessiz görsel işaretidir.',
   yapilar:['el_tk_bag','el_cmc1','el_santral_slip','el_add_pollicis'],
   kavramlar:['karpal_tunel','cmc1_artroz','santral_slip_mallet','ulnar_motor_froment']},

  {tur:'palpasyon',
   amac:'El bileğinde kemik ve bağlar derinin hemen altındadır; anatomik landmarkları sıra ile palpe etmek ağrıyı milimetrik olarak ilgili karpal kemiğe veya kompartmana kilitler.',
   nasil:[
    'Radyalde: Anatomik enfiye çukuru (ulnar deviasyonda!), volar skafoid tüberkül ve 1. parmak aksiyel kompresyonu (skafoid 3’lü taraması!); radial stiloid (1. dorsal kompartman) ve 1. KMK eklem aralığını palpe et.',
    'Santral/Dorsalde: Lister tüberkülünün hemen distal çukurundaki skafolunat (SL) aralığı (bilek hafif fleksiyondayken!) yokla.',
    'Ulnarde: Ulnar stiloid ile FCU tendonu arasındaki yumuşak çukuru (Ulnar fovea bulgusu — TFCC / ulnotrikuetral bağ!) palpe et.'
   ],
   yorum:[
    'Enfiye çukuru + skafoid tüberkül + başparmak aksiyel yükleme üçlüsünün tümü negatifse skafoid kırığı neredeyse %100 dışlanır; pozitifse kırık gibi yönet!',
    'Lister tüberkülü hemen distalinde keskin hassasiyet → Skafolunat bağ yaralanması.',
    'Ulnar fovea noktasında derin hassasiyet → Foveal TFCC yırtığı (%95 duyarlılık).'
   ],
   dikkat:'De Quervain (radial stiloid ucu) ile 1. KMK artroz (enfiye çukurunun hemen distali, trapezium-1. metakarp tabanı) sadece 2 cm aralıktadır; dikkatle ayır!',
   nokta:['el_radial','el_bilegi','el_ulnar','basparmak','el_sirti'],
   testler:['ulnar_fovea'],
   yapilar:['el_skafoid','el_sl_bag','el_tfcc','el_cmc1','el_apl_epb'],
   kavramlar:['skafoid_skafolunat','tfcc_lezyonu','de_quervain','cmc1_artroz']},

  {tur:'eha',
   amac:'Bilek hareket açıklığının yanı sıra FDS ve FDP fleksör tendonlarının her parmakta ayrı ayrı bütünlüğünü ve tetik parmak takılmasını ortaya koyar.',
   nasil:[
    'Bilek fleksiyon, ekstansiyon, radyal/ulnar deviasyon ve önkol pronasyon-supinasyonunu (DRUE!) ölç.',
    'Diğer parmakları tam ekstansiyonda tutarak tek parmağı PİF’ten büktür (FDS izolasyonu); ardından PİF’i sabitleyip yalnız DİF’i büktür (FDP izolasyonu; başparmakta FPL!).',
    'Yumruk açıp kaparken A1 pulisi hizasında takılma/atlama (tetik parmak) olup olmadığını hisset.'
   ],
   yorum:[
    'DİF aktif fleksiyon kaybı (ör. yüzük parmağı forma yakalama yaralanması — "Jersey finger") → FDP avülsiyonu.',
    'Pasif PİF hareketi tamken aktif DİF/PİF uyumsuzluğu → Ekstansör mekanizma yaralanması (Elson testiyle santral slipi hemen sına!).'
   ],
   dikkat:'Akut şiş PİF yaralanmasında erken dönemde düğme iliği deformitesi henüz görünmez; Elson testi yapmazsan santral slip kopmasını basit burkulma sanırsın!',
   cetvel:[['Bilek ekst. / fleks.','70° / 75°'],['Radyal / Ulnar dev.','20° / 35°'],['Tam yumruk','Parmak uçları palmar çizgiye değer']],
   testler:['elson'],
   yapilar:['el_fpl','el_santral_slip','el_lateral_bant'],
   kavramlar:['santral_slip_mallet']},

  {tur:'guc',
   amac:'Kaba kavrama (grip), anahtar çimdiği (key pinch) ve uç-uca çimdik (OK işareti) hem eklem stabilitesini hem median/ain-ulnar motor dalların gerçek işlevini sınar.',
   nasil:[
    'Kaba kavrama gücünü iki taraflı karşılaştır.',
    'Başparmak ve işaret parmağı yan yüzü arasına kâğıt sıkıştırtıp çekerek Froment bulgusunu (addüktör pollisis = ulnar sinir!) izle.',
    'Başparmak-işaret parmağı ucuyla tam yuvarlak "O" halkası yaptır (anterior interosseöz sinir: FPL + FDP2).'
   ],
   yorum:[
    'Kâğıdı tutmak için başparmak İF ekleminin bükülmesi (FPL telafisi = Froment +) → Ulnar sinir motor dalı (addüktör pollisis) felci!',
    'Yuvarlak "O" yerine uçların düz kapanması → Anterior interosseöz sinir (AİN) veya FPL lezyonu.'
   ],
   dikkat:'Froment testinde hastanın sağlam başparmağını da aynı anda kâğıt üzerinde izle; İF bükülmesi asimetrik ve istemsiz bir telafidir.',
   testler:['froment','cmc_grind'],
   yapilar:['el_add_pollicis','el_fpl','el_cmc1'],
   kavramlar:['ulnar_motor_froment','cmc1_artroz']},

  {tur:'test',
   amac:'Palpasyonla daralttığın sütuna özgü mekanik provokasyon testini seçerek gereksiz ağrı yaratmadan hedef dokuyu doğrular.',
   nasil:[
    '1. dorsal kompartman için Finkelstein / Eichhoff (sağlam tarafla kıyaslayarak!); 1. KMK için CMC Grind (aksiyel bası + rotasyonda öğütme krepitasyonu) uygula.',
    'Skafolunat instabilite için Watson skafoid kaydırma (ulnardan radyale gelirken volar tüberküle bası → dorsal ağrılı klunk); TFCC için Ulnar fovea testi uygula.',
    'Akut PİF dorsal ağrısında PİF masa kenarında 90° bükülüyken orta falanksa direnç verip DİF’in gevşek mi sert mi kaldığına bak (Elson testi!).'
   ],
   yorum:[
    'Finkelstein’da tam radial stiloid ucunda keskin tanıdık ağrı → De Quervain tenosinoviti.',
    'Elson testinde PİF 90° iken DİF’in SERT ekstansiyona gitmesi → Santral slip kopması (lateral bantlar volar kaydığı için DİF’i kasar!).'
   ],
   dikkat:'Eichhoff manevrası (başparmağı yumruk içine alıp zorlamak) sağlıklı bilekte de ağrı yapabilir; aşamalı gerçek Finkelstein ve sağlam taraf kıyası çok daha güvenilirdir.',
   testler:['finkelstein','cmc_grind','watson','ulnar_fovea','elson'],
   yapilar:['el_apl_epb','el_cmc1','el_sl_bag','el_tfcc','el_santral_slip'],
   kavramlar:['de_quervain','cmc1_artroz','skafoid_skafolunat','tfcc_lezyonu','santral_slip_mallet']},

  {tur:'noro',
   amac:'Üç ana sinirin (median, ulnar, radial) duyu-motor haritasını, tünel kompresyon testlerini ve yüzeyel palmar ark kollateral dolaşımını doğrular.',
   nasil:[
    'Karpal tünel için en duyarlı/özgül yatak başı testi olan Durkan karpal kompresyonu (30 sn başparmaklarla doğrudan tünele bası), Phalen (60 sn) ve Tinel uygula.',
    'Özerk duyu alanlarını kontrol et: işaret/orta parmak pulpa (median), serçe parmak pulpa ve el sırtı ulnar yüz (ulnar), 1. dorsal web (radial) + abduktor pollisis brevis gücü.',
    'Girişim, travma veya soğuk intoleransında Allen testiyle radial ve ulnar arterlerin palmar arkı tek başına besleyip beslemediğini (≤5–6 sn pembeleşme) kontrol et.'
   ],
   yorum:[
    'Durkan (30 sn) + Phalen’de ilk 3,5 parmakta hastanın tanıdık uyuşması → Karpal tünel sendromu.',
    'Allen testinde arter bırakıldığında avucun >7–10 sn soluk kalması → Kollateral ark yetersizliği (o arterden kanülasyon/greft kontrendike!).'
   ],
   dikkat:'Karpal Tinel’in duyarlılığı düşüktür (~%50); negatif Tinel karpal tünel sendromunu dışlamaz — Durkan kompresyon testi çok daha üstündür.',
   testler:['durkan','phalen','karpal_tinel','froment','allen'],
   yapilar:['n_medianus','el_tk_bag','el_n_ulnaris','el_a_radialis','el_a_ulnaris','el_ark'],
   kavramlar:['karpal_tunel','ulnar_motor_froment']},

  {tur:'noro',
   amac:'Eldeki uyuşmanın gerçek kaynağı veya eşlikçisi C6–T1 servikal radikülopati ("çift ezilme / double crush"), torasik çıkış ya da dirsekte kubital tünel olabilir.',
   nasil:[
    'C6 (başparmak), C7 (orta parmak) ve C8 (serçe parmak) köklerini boyun hareketi, refleksler, Spurling ve ULTT ile tara.',
    '4–5. parmak uyuşmasında el sırtı ulnar duyusuna ve dirsekte kubital tünel Tinel/fleksiyon testine bak.'
   ],
   yorum:[
    '4–5. parmak uyuşmasına EL SIRTI ulnar yarısı uyuşması eşlik ediyorsa lezyon el bileğindeki Guyon kanalında değil, DİRSEK (kubital tünel) veya C8 kökündedir (dorsal ulnar kutanöz dal bilekten 5 cm önce ayrılır!).'
   ],
   dikkat:'KTS ameliyatı sonrası düzelmeyen uyuşmaların en sık nedenlerinden biri ameliyat öncesi atlanmış C6–C7 servikal radikülopatidir.',
   testler:['spurling','ultt','kubital_tinel'],
   kavramlar:['servikal_radikulopati','kubital_tunel','torasik_cikis']},

  {tur:'kayit',
   amac:'Baskın el, şişlik/atrofi, sütun bazlı palpasyon, EHA/tendon izolasyonu, kavrama-çimdik gücü, nörovasküler (Durkan/Allen) ve proksimal tarama sistematik yazılır.',
   nasil:[
    'Hastanın dominant elini ve mesleğini ilk cümlede mutlaka belirt.',
    'Duyu muayenesini parmak numarası ve palmar/dorsal yüz ayrımıyla; tenar/interosseöz trofisiteyi açıkça kaydet.',
    'Skafoid üçlü palpasyonunun ve Allen dolaşım testinin sonucunu ekle.'
   ],
   yorum:[
    'Dominant el ve tenar motor kayıt, konservatif atel tedavisi ile erken cerrahi dekompresyon kararının temel dayanağıdır.'
   ],
   dikkat:'FOOSH travmalı hiçbir hastada skafoid enfiye çukuru ve tüberkül palpasyonunu nota yazmadan muayeneyi sonlandırma.'}
 ],

 // =========================================================================
 // 7. TORAKAL (10 adım)
 // =========================================================================
 torakal:[
  {tur:'bayrak',
   amac:'Torakal omurga mekanik disk hernisinin en az, ancak yaşamı tehdit eden visseral yansıma, osteoporotik kırık, metastaz ve enfeksiyonun oransal olarak en sık görüldüğü omurga bölgesidir!',
   nasil:[
    'Efor/nefes/yemekle değişen ağrıyı (kalp, aort diseksiyonu, pulmoner emboli, pankreas, safra kesesi, özofagus), yırtılır tarzda ani sırt ağrısını ve nefes darlığını sorgula.',
    'Yaş >50, osteoporoz/steroid kullanımı, minör travma/öksürük sonrası ani kuşak ağrısı, malignite öyküsü, ateş ve gece terlemesini tara.',
    '40 yaş altı sinsi başlangıçlı, gece ikinci yarı uyandıran, sabah >30 dk tutukluk yapan ve egzersizle açılan sırt-bel ağrısında inflamatuvar SpA sorgula.'
   ],
   yorum:[
    'Hareketten bağımsız, efor veya solunum/yemekle ilişkili sırt ağrısı → Visseral/kardiyopulmoner kaynak dışlanana kadar mekanik tanı koyma!',
    'Yaşlı/osteoporotik hastada ani başlayan lokalize orta hat sırt ağrısı → Vertebral kompresyon kırığı (grafi iste!).'
   ],
   dikkat:'Kostokondrit veya faset ağrısı palpe edildiğinde ağrılı olsa bile, yüksek riskli hastada akut koroner sendromu veya pulmoner emboliyi tek başına DIŞLAMAZ!',
   nokta:['gogus','sternum','torakal','kaburga_arka'],
   kavramlar:['kirmizi_bayrak','kardiyak_yansiyan','kompresyon_kirigi','aksiyel_spa']},

  {tur:'gozlem',
   amac:'Koronal düzlemdeki skolyoz (kaburga kamburu) ile sagital düzlemdeki hiperkifoz (Scheuermann, osteoporotik kama kırığı, SpA) ayakta ve öne eğilirken çıplak gözle ayrılır.',
   nasil:[
    'Ayakta omuz seviyeleri, skapula simetrisi, bel üçgenleri ve yandan torakal kifoz açısını gözle.',
    'Adams Öne Eğilme Testini uygula: dizler düz, avuçlar birleşik öne eğilirken hastanın tam arkasından/önünden teğetsel bakışla kaburga kamburunu (rib hump) ara.'
   ],
   yorum:[
    'Ayakta var olan eğriliğin öne eğilince kaybolması → Fonksiyonel skolyoz (bacak boyu farkı, kas spazmı); öne eğilince belirgin kaburga kamburu çıkması → Yapısal (rotasyonlu) skolyoz (skolyometre ≥5–7° ise tüm omurga grafisi!).',
    'Keskin açılı (angüler) lokalize kifoz çıkıntısı (gibbus) → Kompresyon kırığı veya spondilodiskit.'
   ],
   dikkat:'Adams testinde hastaya yandan değil, omurgaya TEĞETSEL (tam arkadan göz hizasına inerek) bakmazsan 5–7° kaburga rotasyonunu kaçırırsın.',
   testler:['adams'],
   yapilar:['torakal_omur','torakal_kaburga','scapula'],
   kavramlar:['yapisal_skolyoz','kompresyon_kirigi']},

  {tur:'palpasyon',
   amac:'Orta hat vertebra gövdesi/spinöz hassasiyeti ile paravertebral kostotransvers eklem, kaburga şaftı ve ön kostosternal bileşke ağrısını birbirinden ayırır.',
   nasil:[
    'T1–T12 spinöz çıkıntıları parmakla ve kapalı yumrukla hafif perküsyonla yokla.',
    'Orta hattın 2–3 cm lateralinde kostotransvers eklemleri, kaburga açılarını ve önde 2–5. kostokondral bileşkeleri palpe et.',
    'Travma veya öksürük sonrası yan ağrıda ağrılı noktadan UZAKTA ön-arka/yan göğüs kafesi sıkıştırması (Kot kompresyon testi) uygula.'
   ],
   yorum:[
    'Tek bir spinöz çıkıntıda keskin perküsyon ağrısı → Kompresyon kırığı, enfeksiyon veya metastaz (görüntüleme şart!).',
    'Uzak noktadan göğüs kafesini sıkıştırınca kırık hattında bıçak saplanır ağrı → Kaburga kırığı (derin nefes/öksürük ve pnömotoraks açısından solunum seslerini dinle!).',
    'Önde 2–5. kostosternal kıkırdaklarda lokalize hassasiyet → Kostokondrit.'
   ],
   dikkat:'Şiddetli travma veya antikoagülan kullanan yaşlıda kırık şüphesi varsa kot kompresyonunu aşırı güçle yapma; solunum seslerini mutlaka oskülte et.',
   nokta:['torakal','interskapular','kaburga_arka','sternum'],
   testler:['kot_kompresyon'],
   yapilar:['torakal_omur','torakal_kv_eklem','torakal_kaburga'],
   kavramlar:['kompresyon_kirigi','kaburga_kirigi','kostotransvers_kostokondrit']},

  {tur:'eha',
   amac:'Torakal omurganın ana hareket düzlemlerini lomber ve servikal telafiyi kilitleyerek değerlendirir.',
   nasil:[
    'Oturur pozisyonda (pelvis sabit!) kollar göğüste çaprazken fleksiyon, ekstansiyon ve sağ/sol lateral fleksiyonu izle.',
    'Derin inspirasyon ve tam ekspirasyonun sırt/kaburga ağrısını tetikleyip tetiklemediğini kontrol et.'
   ],
   yorum:[
    'Derin nefes alma VE gövde hareketiyle birlikte artan yan-arka ağrı → Kostovertebral/kostotransvers eklem veya interkostal kas-kaburga kaynaklı mekanik ağrı.'
   ],
   dikkat:'Ayakta yapılan gövde hareketinin büyük kısmı lomber ve kalçadan gelir; torakal EHA mutlaka OTURURKEN değerlendirilmelidir.',
   cetvel:[['Torakal rotasyon','35–45° (oturarak, pelvis sabit)'],['Fleksiyon / Ekst.','30–40° / 20–25°']],
   testler:['torakal_rotasyon'],
   yapilar:['torakal_omur','torakal_kv_eklem']},

  {tur:'eha',
   amac:'Torakal faset eklemler koronal/frontal yönelimli olduğundan torakal omurganın EN BÜYÜK ve en ayırt edici hareketi ROTASYONDUR; faset ve kaburga eklemi kısıtlılığı en net rotasyonda yakalanır.',
   nasil:[
    'Hasta taburede dik otururken dizleri arasına blok/havlu sıkıştırtarak pelvisi sabitle, kolları omuzlarda çaprazlat.',
    'Sağ ve sol aktif rotasyonu açısal simetri ve ağrı yeri açısından kıyasla, hareket sonunda nazik pasif aşırı bası (overpressure) ile son hissi değerlendir.'
   ],
   yorum:[
    'Tek yöne belirgin rotasyon kısıtlılığı + aynı/karşı paravertebral batıcı ağrı → Torakal faset veya kostotransvers eklem disfonksiyonu.',
    'Her iki yöne simetrik sert rotasyon kaybı + düzleşmiş sırt → Aksiyel spondiloartrit (ankülozan spondilit) araştır.'
   ],
   dikkat:'Başın ve omuz kuşağının (skapula protraksiyonu) dönmesini gövde rotasyonu sanma; sternumun ortasının ne kadar döndüğüne bak!',
   testler:['torakal_rotasyon'],
   yapilar:['torakal_omur','torakal_kv_eklem'],
   kavramlar:['kostotransvers_kostokondrit','aksiyel_spa']},

  {tur:'test',
   amac:'Rotasyonda saptanan ağrılı bölgenin hangi spesifik vertebra segmentinden (faset) mi yoksa komşu kaburga ekleminden (kostotransvers) mi kaynaklandığını ayırt eder.',
   nasil:[
    'Kırık/kırmızı bayrak dışlandıysa yüzüstü yatışta tenar/pisiform çıkıntıyla T1–T12 spinözlerine kademeli posteriyor-anteriyor (Torakal PA) yaylanma uygula.',
    'Ardından orta hattın 2–3 cm dışındaki kaburga açılarına ekspirasyon sonunda hafif yaylanma (Kot yaylanma testi) uygulayarak hareketliliği ve tanıdık ağrıyı kıyasla.'
   ],
   yorum:[
    'Orta hat PA sakin ama 3 cm lateralde kaburga açısı yaylanması sert ve derin nefes ağrısını birebir üretiyor → Kostotransvers / kostovertebral eklem disfonksiyonu.',
    'Belirli bir spinöz düzeyde hipomobilite + tanıdık lokal ağrı → Segmental torakal faset kaynaklı ağrı.'
   ],
   dikkat:'Osteoporoz, steroid kullanımı, travma veya metastaz şüphesi olan hiçbir hastada kırık dışlanmadan PA yaylanma testi UYGULANMAZ!',
   testler:['torakal_pa','kot_yaylanma'],
   yapilar:['torakal_omur','torakal_kv_eklem','torakal_kaburga'],
   kavramlar:['kostotransvers_kostokondrit']},

  {tur:'test',
   amac:'Kostovertebral eklemlerin inflamatuvar tutulumunu (ankülozan spondilit / aksiyel SpA) ve solunum mekaniğini mezurayla milimetrik ve nesnel ölçer.',
   nasil:[
    'Eller baş arkasında/gevşekken esnemeyen mezurayı 4. interkostal aralık hizasından (erkekte meme başı çizgisi, kadında meme altı kıvrımı) yatay sar.',
    'Önce maksimum ekspirasyon sonundaki çevreyi, hemen ardından maksimum inspirasyon sonundaki çevreyi oku; iki ölçüm arasındaki farkı (cm) en az iki denemenin en iyisi olarak yaz.'
   ],
   yorum:[
    'Genç erişkinde ≥5 cm normaldir; yaş ve cinsiyet normallerinin altında (<2,5 cm — Modifiye New York kriteri!) kalması → Kostovertebral eklem tutulumu / Aksiyel SpA.'
   ],
   dikkat:'Mezuranın arkada skapula alt ucuna takılıp eğik durmamasına ve hastanın karnını şişirmek yerine göğüs kafesini genişletmesine dikkat et.',
   cetvel:[['Normal ekspansiyon','≥5 cm (genç erişkin)'],['Mod. New York sınırı','≤2,5 cm (kostovertebral kısıtlılık)']],
   testler:['gogus_ekspansiyon'],
   yapilar:['torakal_interkostal','torakal_kaburga'],
   kavramlar:['aksiyel_spa']},

  {tur:'noro',
   amac:'Kürek kemikleri arasındaki (interskapular) ağrıların en sık kaynağı torakal omurgadan çok alt servikal (C5–C8) disk ve faset eklemlerin Cloward yansıma alanlarıdır!',
   nasil:[
    'Torakal hareketler ağrıyı üretmiyorsa aktif boyun hareketlerini (özellikle ekstansiyon ve rotasyon) uygula.',
    'Spurling ve servikal distraksiyon manevralarının kürek arası ağrıyı artırıp azaltmadığına bak.'
   ],
   yorum:[
    'Torakal muayene normalken boyun ekstansiyonuyla kürek kemiği iç kenarında hastanın tanıdık ağrısının uyanması → Alt servikal kaynaklı yansıyan ağrı / radikülopati.'
   ],
   dikkat:'"Kulunç / kürek arası ağrı" şikâyetiyle gelen hastada boynu muayene etmezsen asıl kaynak olan C5–C7 disk/faset patolojisini kaçırırsın.',
   nokta:['boyun','interskapular','skapula'],
   testler:['spurling','distraksiyon'],
   kavramlar:['servikal_radikulopati']},

  {tur:'noro',
   amac:'Torakal kanal dar olduğundan torakal disk hernisi, kırık veya kitle kuşak tarzı dermatomal ağrı (interkostal nevralji) yanında hızla alt ekstremite spastik paraparezisi (torakal miyelopati!) yapabilir.',
   nasil:[
    'Gövdede kuşak tarzı hipoestezi/allodini düzeyini (T4 meme başı, T7 ksifoid, T10 göbek, T12 kasık) iğne/pamukla haritala ve zona vezikülleri için deriyi çıplak gözle kontrol et!',
    'Alt ekstremite kas gücünü, patella-Aşil reflekslerini (hiperrefleksi?), klonusu, Babinski yanıtını ve tandem yürüyüşünü değerlendir.'
   ],
   yorum:[
    'Tek taraflı dermatomal yakıcı kuşak ağrısı → Zona (döküntü ağrıdan 3–5 gün sonra çıkabilir!) veya torakal radikülopati.',
    'Göbek hizasında duyu seviyesi + bacaklarda hiperrefleksi/Babinski (+) + yürüme dengesizliği → Torakal omurilik (kord) basısı — ACİL MRG!'
   ],
   dikkat:'Sırt ağrılı hastada bacak reflekslerine ve Babinski’ye bakmamak torakal kord basısını atlatan en tehlikeli eksikliktir.',
   cetvel:[['T4 dermatomu','Meme başı çizgisi'],['T7 / T10 dermatomu','Ksifoid / Göbek (umbilikus)'],['Kord basısı alarmı','Duyu seviyesi + Babinski (+) + klonus']],
   kavramlar:['kompresyon_kirigi','kirmizi_bayrak']},

  {tur:'kayit',
   amac:'Visseral/kırmızı bayrak sorgusu, Adams asimetrisi, perküsyon/palpasyon, oturarak rotasyon simetrisi, cm cinsinden göğüs ekspansiyonu ve boyun + alt ekstremite ÜMN taraması kaydedilir.',
   nasil:[
    'Göğüs ekspansiyonunu hem ekspirasyon/inspirasyon değerleri hem de fark (cm) olarak yaz.',
    'Torakal PA/yaylanma uygulanan tam vertebra düzeylerini (ör. T5–T6) belirt.',
    'Boyun taraması, gövde dermatomu ve Babinski/yürüyüş sonucunu mutlaka nota ekle.'
   ],
   yorum:[
    'Mezurayla ölçülmüş göğüs ekspansiyonu ve negatif ÜMN kaydı, hem SpA takibinde hem güvenlik belgelemesinde altın standarttır.'
   ],
   dikkat:'Kırmızı bayrak taramasını (travma, ateş, kanser, nefes/efor ilişkisi) notun ilk satırında açıkça belgele.'}
 ],

 // =========================================================================
 // 8. LOMBER (9 adım)
 // =========================================================================
 lomber:[
  {tur:'bayrak',
   amac:'Bel ağrılarının %90’ı mekaniktir ancak ilk dakikada taranması zorunlu olan Kauda Ekuina Sendromu saatler içinde kalıcı idrar-gaita inkontinansı ve felç bırakan gerçek bir cerrahi acildir!',
   nasil:[
    'Her bel hastasına utanmadan açıkça sor: (1) İdrar yapamama (retansiyon/taşma) veya yeni kaçırma, (2) Makat-apış arasında (eyer bölgesi) uyuşma, (3) İki bacakta ilerleyici güçsüzlük.',
    'Yaş >50 + travma/osteoporoz/steroid (kırık), kanser öyküsü + açıklanamayan kilo kaybı + dinmeyen gece ağrısı, ateş/İV ilaç/immünsüpresyon (spondilodiskit/epidural apse) ve karın pulsasyonu (abdominal aort anevrizması!) sorgula.'
   ],
   yorum:[
    'Eyer tarzı perianal hipoestezi + idrar retansiyonu/kaçırma + bilateral siyatalji → KAUDA EKUİNA SENDROMU (acil lomber MRG ve acil cerrahi dekompresyon!).',
    'Ateş + şiddetli gece bel ağrısı + spinöz perküsyon hassasiyeti → Enfeksiyöz spondilodiskit / spinal epidural apse.'
   ],
   dikkat:'Kauda ekuinada en erken ve en sinsi bulgu idrar kaçırmadan ÖNCE gelişen ağrısız İDRAR RETANSİYONU (mesaneyi tam boşaltamama hissi) ve eyer uyuşmasıdır!',
   yapilar:['dura_lomber','omur_lomber'],
   kavramlar:['kauda_ekuina','kompresyon_kirigi','kirmizi_bayrak']},

  {tur:'oyku',
   amac:'Ağrının bel-kalça üstünde kalması (aksiyel/yansıyan) ile dizin altına ayağa şerit halinde inmesi (radiküler) ve yürümeyle/oturmayla davranışı klinik sendromu doğrudan ayırır.',
   nasil:[
    'Baskın ağrının belde mi yoksa bacakta (diz altı/ayak!) mı olduğunu sor.',
    'Öne eğilme-oturma-öksürmeyle mi (disk/kök basısı), yoksa ayakta durma-yokuş aşağı yürüme ile artıp market arabasına eğilip oturunca mı geçtiğini (nörojenik klodikasyo — spinal stenoz!) sorgula.'
   ],
   yorum:[
    'Bacak ağrısı > bel ağrısı + diz altına dermatomal yayılım + öksürmekle/ıkınmakla şimşek çakması → Lomber disk hernisi / radikülopati.',
    'Yaş >60 + yürümekle iki bacakta ağırlık-uyuşma + öne eğilip oturunca birkaç dakikada açılma → Lomber spinal stenoz (vasküler klodikasyoda sadece durmak bile yetiyorken stenozda ÖNE EĞİLMEK/OTURMAK gerekir!).'
   ],
   dikkat:'Somatik yansıyan ağrı (faset, SİE, kas) kalça ve uyluk arkasına yayılabilir ama keskin bir şerit halinde dizin altına ve ayağa nadiren iner.',
   nokta:['lomber','gluteal','uyluk_arka','baldir','ayak_on'],
   kavramlar:['lomber_radikulopati','lomber_faset_instabilite']},

  {tur:'gozlem',
   amac:'Antaljik lateral kayma (list), lordoz düzleşmesi ve topuk/parmak ucu yürüyüşü tek bakışta hem disk yönünü hem L5–S1 motor gücünü ortaya koyar.',
   nasil:[
    'Ayakta lomber lordozu ve gövdenin ağrıdan kaçmak için yana kaymasını (lateral shift) gözle.',
    'Hastayı birkaç adım TOPUKLARI üzerinde (L4–L5 ayak bileği dorsifleksiyonu!) ve PARMAK UÇLARI üzerinde (S1 gastroknemius-soleus; tek ayakta bile vücut ağırlığını kaldırabilmeli!) yürüt.'
   ],
   yorum:[
    'Topuk yürüyüşünde ayağın şap diye düşmesi (düşük ayak / foot drop!) → L4–L5 kök basısı (veya fibula başında peroneal sinir — kalça abdüksiyonu/inversiyon da zayıfsa L5 köküdür!).',
    'Parmak ucuna yükselememe → S1 radikülopati (sedye üstü el direnci S1’in hafif zayıflığını kaçırır; tek ayak parmak ucu yükselme şarttır!).'
   ],
   dikkat:'Akut düşük ayak (MRC ≤3/5) ilerleyici motor defisit kırmızı bayrağıdır; gecikmeden görüntüleme ve cerrahi görüş gerektirir.',
   cetvel:[['Topuk yürüyüşü','L4–L5 (tibialis anterior / EHL)'],['Tek ayak parmak ucu','S1 (triseps surae — el direncinden üstün!)']],
   kavramlar:['lomber_radikulopati','aksiyel_spa']},

  {tur:'eha',
   amac:'Fleksiyon ve ekstansiyon yön tercihini saptar; inflamatuvar şüphesinde Modifiye Schober ile gerçek lomber omurga açılmasını kalça hareketinden bağımsız ölçer.',
   nasil:[
    'Aktif fleksiyon, ekstansiyon ve lateral fleksiyonları izle; hareket sırasında omurgada ani takılma/sapma ("instabilite yakalanması") olup olmadığına bak.',
    'Modifiye Schober: PSİS orta hattının (Venüs gamzeleri) 5 cm altını ve 10 cm üstünü (toplam 15 cm) işaretle; tam öne eğilmede iki nokta arasının ≥20 cm’ye (≥5 cm artış) uzayıp uzamadığını ölç.',
    'Arka elemanları yüklemek için ekstansiyon + lateral fleksiyon + rotasyon (Kemp kadran manevrası) değerlendir.'
   ],
   yorum:[
    'Modifiye Schober artışının <5 cm kalması (genç + sabah tutukluğu) → Aksiyel spondiloartrit lehine.',
    'Kemp manevrasında yalnız lokal bel ağrısı → Faset eklem yüklenmesi (özgüllüğü sınırlıdır, tek başına kesin tanı koydurmaz); aynı tarafa bacağa yayılan radiküler ağrı → Foraminal stenoz.'
   ],
   dikkat:'Parmakların yere değmesi lomber hareketin tam olduğunu GÖSTERMEZ — ankülozan spondilitli hasta kalçaları çok esnekse beli hiç bükülmeden yere dokunabilir; bu yüzden Schober şarttır!',
   cetvel:[['Mod. Schober artışı','≥5 cm (15 cm → ≥20 cm)'],['Lomber ekstansiyon','20–30°']],
   testler:['schober','kemp'],
   yapilar:['omur_lomber','faset_lomber'],
   kavramlar:['aksiyel_spa','lomber_faset_instabilite']},

  {tur:'test',
   amac:'Tekrarlı uç açıklık hareketleriyle bacak/kalça ağrısının orta hatta bele doğru çekilip çekilmediğini (McKenzie Santralizasyon fenomeni) saptamak doğrudan egzersiz yönünü ve prognozu belirler!',
   nasil:[
    'Önce ağrının en distal sınırını kaydet (ör. sağ baldır ortası).',
    'Ardından 10 tekrar yüzüstü pasif bel ekstansiyonu (veya hastanın yön tercihine göre fleksiyon/yan kaydırma) yaptırıp ağrının daha proksimale (uyluğa → bele) toplanıp toplanmadığını sor.'
   ],
   yorum:[
    'Distal bacak ağrısının tekrarlı ekstansiyonla azalması/kaybolup belde toplanması (SANTRALİZASYON) → Mekanik yön tercihi var; iyi konservatif prognoz ve o yönde egzersiz reçetesi!',
    'Ağrının bacağın daha aşağısına inmesi ve uyuşmanın artması (PERİFERİZASYON) → Kök basısı artıyor; o hareketi hemen durdur!'
   ],
   dikkat:'Santralizasyon sırasında belin ortasındaki ağrı geçici olarak biraz artabilir; bacak/ayak ağrısı çekildiği sürece bu olumlu bir yanıttır.',
   testler:['santralizasyon'],
   yapilar:['disk_lomber','kok_lomber'],
   kavramlar:['santralizasyon']},

  {tur:'noro',
   amac:'Alt ekstremite miyotom, dermatom ve refleks haritasıyla L2’den S1’e kadar tutulan kök düzeyini kesinleştirir ve periferik tuzaklardan ayırır.',
   nasil:[
    'L2 (kalça fl. — iliopsoas), L3 (diz ekst. — kuadriseps), L4 (ayak bileği dorsifl. — tibialis ant. + Patella refleksi + iç malleol duyusu).',
    'L5 (başparmak ekstansiyonu — EHL + kalça abdüksiyonu + ayak sırtı/1. web duyusu).',
    'S1 (ayak plantar fl. + eversiyon + Aşil refleksi + ayak dış kenarı/taban duyusu).'
   ],
   yorum:[
    'EHL (başparmak ekstansiyonu) zayıflığı + ayak sırtı uyuşması (refleks çoğu kez normaldir!) → Klasik L5 radikülopati (L4–L5 disk hernisi).',
    'Aşil refleksi kaybı/azalması + parmak ucu yürüyememe + ayak dış kenarı uyuşması → Klasik S1 radikülopati (L5–S1 disk hernisi).',
    'Patella refleksi azalması + kuadriseps zayıflığı + diz önü/iç bacak ağrısı → L3 veya L4 radikülopati.'
   ],
   dikkat:'L5 kökünün pratikte rutin bakılan güvenilir bir derin tendon refleksi YOKTUR; refleksler simetrik diye L5 radikülopatisini sakın dışlama — EHL gücüne mutlaka bak!',
   cetvel:[['L4','Tibialis ant. · Patella ref. · İç malleol'],['L5','EHL (başparmak ekst.) · Ayak sırtı (refleks yok!)'],['S1','Triseps surae · Aşil ref. · Ayak dış kenarı']],
   yapilar:['kok_lomber','lomber_n_ischiadicus','lomber_n_femoralis'],
   kavramlar:['lomber_radikulopati']},

  {tur:'test',
   amac:'Dura ve sinir köklerini mekanik olarak gererek (alt lomber için siyatik/SLR-Slump; üst lomber için femoral germe) kök irritasyonunu hamstring gerginliğinden ayırır.',
   nasil:[
    'Sırtüstü Düz Bacak Kaldırma (SLR — L5/S1): dizi düz tutarak kaldır; 30–70° arasında diz altına yayılan tanıdık radiküler ağrıyı ve ayak bileği dorsifleksiyonu (Bragard) ile artışını kontrol et.',
    'Mutlaka SAĞLAM bacağı da kaldır (Çapraz SLR!): sağlam bacak kalktığında HASTA bacakta radiküler ağrı çıkıp çıkmadığına bak.',
    'SLR şüpheliyse oturarak dural sistemi baştan ayağa geren Slump testini (boyun serbest bırakılınca bacak ağrısı azalmalı!); ön uyluk ağrısında yüzüstü Femoral sinir germeyi (L2–L4) uygula.'
   ],
   yorum:[
    'İpsilateral SLR yüksek duyarlılıklıdır (~%91 — negatifse alt lomber disk hernisi olasılığı düşer); Çapraz SLR ise çok yüksek ÖZGÜLLÜKLÜDÜR (~%88–90 — pozitifse geniş/santral-aksiller disk hernisini güçlü doğrular!).',
    'Slump testinde diz açıkken boynu geriye kaldırınca bacak ağrısının hafiflemesi → Hamstring değil gerçek nörodinamik (dural/kök) gerilim!'
   ],
   dikkat:'70° üstünde yalnızca uyluk arkasında çekilme hissi sıkı hamstringdir, POZİTİF SLR DEĞİLDİR! Pozitif SLR 30–70° arasında hastanın radiküler ağrısını üretmelidir.',
   testler:['slr','capraz_slr','slump','femoral'],
   yapilar:['lomber_n_ischiadicus','lomber_n_femoralis','dura_lomber','kok_lomber'],
   kavramlar:['lomber_radikulopati']},

  {tur:'test',
   amac:'Alt bel-kalça kuşağı ağrılarının %15–30’u sakroiliak eklemden, önemli bir kısmı da kalça eklemi veya segmental lomber instabiliteden kaynaklandığı için komşu halkalar aynı seansta ayrılır.',
   nasil:[
    'Kalça eklemi için iç rotasyon, FADIR ve FABER; sakroiliak eklem için PSİS altı ağrı (Fortin) varsa Thigh thrust / Distraksiyon uygula.',
    'Genç-orta yaş mekanik bel ağrısında yüzüstü Segmental Lomber PA yaylanma ve ayaklar yerde ağrı varken bacakları kaldırıp ekstansörleri kasınca ağrının geçmesi (Prone İnstabilite testi) ile motor kontrol ihtiyacını değerlendir.'
   ],
   yorum:[
    'Lomber PA ile ağrı varken bacaklar yerden kaldırılıp multifidus/ekstansörler kasılınca ağrının kaybolması (Prone instabilite +) → Lomber stabilizasyon (motor kontrol) egzersizlerinden yüksek yarar görecek hasta grubu!'
   ],
   dikkat:'Yaşlı hastada kalça artrozu ile lomber stenoz çok sık birlikte bulunur ("Kalça-Omurga / Hip-Spine sendromu"); kalça iç rotasyonuna bakmadan lomber tanı koyma.',
   testler:['lomber_pa','prone_instabilite','fadir','faber','thigh_thrust'],
   yapilar:['multifidus_lomber','kalca_eklem','si_eklem'],
   kavramlar:['lomber_faset_instabilite','sie_agrisi_laslett','koksartroz']},

  {tur:'kayit',
   amac:'Kauda ekuina/kırmızı bayrak sorgusu, EHA/Schober ve santralizasyon yönü, L2–S1 nörolojik tablo, derece cinsinden SLR/Çapraz SLR ve kalça-SİE taraması eksiksiz kaydedilir.',
   nasil:[
    'İdrar/gaita kontrolü ve eyer duyusunun sorgulanıp normal bulunduğunu İLK satıra yaz!',
    'SLR pozitifse kaç derecede ve nereye yayılan ağrıyla pozitif olduğunu (ör. "SLR sağda 45°’de sağ dış ayağa yayılan ağrıyla +, Çapraz SLR −") belirt.',
    'Santralizasyon/yön tercihini ve EHL/topuk-parmak yürüyüşü gücünü ekle.'
   ],
   yorum:[
    'SLR açısı (45° → 75°) ve ağrının baldırdan bele santralize olması iyileşmenin en somut klinik kanıtıdır.'
   ],
   dikkat:'Hiçbir bel ağrısı muayene notunu kauda ekuina sorgusunu yazmadan kapatma — hem hasta güvenliği hem medikolegal açıdan vazgeçilmezdir.'}
 ],

 // =========================================================================
 // 9. SAKROİLİAK EKLEM — SİE (8 adım)
 // =========================================================================
 si:[
  {tur:'bayrak',
   amac:'Sakroiliak eklem, hem sinsi başlayan aksiyel spondiloartritin (sakroiliit) birincil hedefi hem de nadir ama yıkıcı septik sakroiliit, pelvik kırık ve tümörlerin yerleşim yeridir.',
   nasil:[
    '<45 yaş, >3 ay süren, sabah >30 dk tutukluk yapan, hareketle açılıp istirahatte artan, sağ-sol yer değiştiren (alternan) kaba et ağrısını, gece ikinci yarı uyanmayı, üveit/psoriasis/İBH ve aile öyküsünü sorgula.',
    'Ateş, İV ilaç kullanımı, postpartum/travma öyküsü, üstüne hiç basamama ve kauda ekuina belirtilerini tara.'
   ],
   yorum:[
    'Alternan gluteal ağrı + inflamatuvar bel ağrısı kriterleri → Aksiyel spondiloartrit / sakroiliit (HLA-B27, CRP ve sakroiliak MRG düşün).',
    'Akut ateş + tek taraflı dayanılmaz gluteal ağrı + üstüne basamama → Septik sakroiliit (acil!).'
   ],
   dikkat:'Sakroiliak provokasyon testleri hem mekanik SİE disfonksiyonunda hem de inflamatuvar sakroiliitte POZİTİF çıkar; mekanik ile inflamatuvar ayrımını test değil ÖYKÜ yapar!',
   kavramlar:['aksiyel_spa','kauda_ekuina','kirmizi_bayrak']},

  {tur:'palpasyon',
   amac:'Mekanik SİE ağrısının en karakteristik yerleşimi PSİS’in hemen alt-iç çukurudur (Fortin parmak bulgusu); L5 üstü ağrılar SİE’den uzaklaştırır.',
   nasil:[
    'Hastadan ayakta ağrının en yoğun yerini TEK PARMAĞIYLA iki kez göstermesini iste (Fortin parmak testi).',
    'PSİS’in hemen inferomedialindeki eklem oluğunu ve uzun dorsal sakroiliak bağ hattını palpe et.'
   ],
   yorum:[
    'Hastanın tek parmakla PSİS’in 1–2 cm alt-iç çukurunu tutarlı biçimde göstermesi (Fortin +) → SİE kaynaklı ağrı lehine değerli başlangıç ipucu.',
    'Ağrı L5 spinözü ve iliak kristanın ÜSTÜNDE yerleşiyorsa → Neredeyse hiçbir zaman SİE değildir; lomber omurgaya odaklan!'
   ],
   dikkat:'SİE eklemi yalnızca milimetreler (1–3° / 1–2 mm) hareket eder; ayakta PSİS simetrisine veya palpasyonla "eklem kaymış/yerinden çıkmış" iddialarına güvenme (güvenilirliği çok düşüktür!).',
   nokta:['si','gluteal','lomber','kasik'],
   yapilar:['si_eklem','si_lig_uzun_dorsal','si_ilium'],
   kavramlar:['sie_agrisi_laslett']},

  {tur:'eha',
   amac:'Laslett klinik karar kuralına göre SİE provokasyon kümesinin özgüllüğü (%88!), ÖNCE McKenzie tekrarlı lomber hareketlerle diskojenik santralizasyon dışlandığında bu yüksek değere ulaşır!',
   nasil:[
    'Aktif lomber fleksiyon, ekstansiyon ve lateral fleksiyonları değerlendir.',
    'Tekrarlı lomber ekstansiyon/fleksiyon uygulayarak gluteal ağrının bele doğru SANTRALİZE olup olmadığına bak.'
   ],
   yorum:[
    'Tekrarlı lomber hareketlerle gluteal ağrı santralize oluyorsa kaynak SİE değil LOMBER DİSKTİR (SİE testleri faset/disk yüklemesiyle yalancı pozitif verebilir!).',
    'Tekrarlı lomber hareketler ağrıyı santralize ETMİYORSA SİE provokasyon kümesi adımına geç.'
   ],
   dikkat:'Önce lomber santralizasyonu dışlamadan doğrudan SİE testlerine atlamak, lomber disk hastasına yanlışlıkla "sakroiliak disfonksiyon" tanısı koydurur.',
   testler:['santralizasyon','kemp','schober'],
   kavramlar:['santralizasyon','sie_agrisi_laslett']},

  {tur:'noro',
   amac:'SİE ağrısı uyluk arkasına (bazen baldır üstüne) yansıyabildiği için gerçek L5–S1 kök basısından nörolojik muayene ve nörodinamik germe ile ayrılır.',
   nasil:[
    'L4–S1 motor güç, dermatomal duyu ve patella/Aşil reflekslerini kontrol et.',
    'SLR ve gerekirse Slump testiyle dural/kök irritasyonunu sına.'
   ],
   yorum:[
    'Dermatomal hipoestezi, EHL/plantar fleksiyon zayıflığı, Aşil refleks kaybı veya 30–60° radiküler SLR (+) → SİE değil, lomber radikülopati.'
   ],
   dikkat:'Mekanik SİE ağrısı bacağa yansısa bile asla gerçek dermatomal duyu kaybı, refleks kaybı veya miyotom felci yapmaz!',
   testler:['slr','slump'],
   yapilar:['lomber_n_ischiadicus','kok_lomber'],
   kavramlar:['lomber_radikulopati']},

  {tur:'test',
   amac:'Kalça eklemi patolojileri gluteal/kasık kuşağına yansıyabilir ve aynı pelvik halkayı paylaştığından SİE kümesinden önce kalça eklemi temizlenmelidir.',
   nasil:[
    'Pasif kalça iç-dış rotasyon simetrisini ve FADIR testini uygula (saf kalça testi).',
    'FABER (Patrick) testinde pelvis karşı SİAS’tan sabitlenirken ağrının ÖNDE (kasık = kalça) mi yoksa ARKADA (PSİS altı = SİE) mı çıktığını sor.'
   ],
   yorum:[
    'FADIR (+) ve iç rotasyon kısıtlı, FABER’de kasık ağrısı → Kalça eklemi patolojisi (FAİ / labrum / koksartroz).',
    'Kalça iç rotasyonu ve FADIR tamamen ağrısız, FABER’de hastanın tanıdık ARKA çukur ağrısı (+) → Sakroiliak eklem lehine.'
   ],
   dikkat:'Thigh thrust ve Gaenslen testleri kalça eklemini de büktüğü için ağır kalça artrozu olan hastada önce kalçayı kontrol etmezsen ağrıyı karıştırırsın.',
   testler:['fadir','faber'],
   yapilar:['kalca_eklem','si_eklem'],
   kavramlar:['fai_cam_pincer','koksartroz','sie_agrisi_laslett']},

  {tur:'test',
   amac:'Hiçbir tekil SİE testi tanı koydurmaz; kanıta dayalı altın standart yatak başı yöntemi Laslett SİE Provokasyon Kümesidir (5 testten ≥3’ünün hastanın TANIDIK ağrısını üretmesi).',
   nasil:[
    'En yüksek tanısal değerli ilk 2 testi önce uygula: (1) SİE Distraksiyon (ön SİE bağlarını gerer) ve (2) Thigh Thrust / Femoral makaslama (en duyarlı tekil test!).',
    'Ardından (3) Yan yatışta SİE Kompresyon, (4) Yüzüstü Sakral Thrust ve gerekirse (5) Gaenslen burulma testini tamamla.',
    'Her testte hastaya mutlaka "Bu sizin günlük tanıdık ağrınız mı ve tam olarak nerede?" diye sor.'
   ],
   yorum:[
    'Santralizasyon yokken 5 provokasyon testinden ≥3’ü (+) → SİE kaynaklı ağrı yüksek doğrulukla desteklenir (duyarlılık ~%91–94, özgüllük ~%78–88, LR+ ~4–6).',
    'İlk 4 stres testinin tamamı negatifse Gaenslen’e gerek bile kalmadan SİE ağrısı büyük oranda dışlanır.'
   ],
   dikkat:'Hareket palpasyonu testleri (Gillet leylek testi, ayakta eğilme simetrisi) gözlemciler arası güvenilirliği düşük olduğu için tanı kümesine DAHİL EDİLMEZ; tanı AĞRI PROVOKASYON kümesiyle konur!',
   cetvel:[['Laslett pozitif eşiği','≥3 / 5 provokasyon testi (+)'],['En duyarlı tekil test','Thigh thrust (arka makaslama)'],['Dışlama gücü','0–1 / 5 pozitifse SİE olası değil']],
   testler:['si_distraksiyon','thigh_thrust','si_kompresyon','sakral_thrust','gaenslen'],
   yapilar:['si_eklem','si_lig_on','si_lig_arka'],
   kavramlar:['sie_agrisi_laslett']},

  {tur:'test',
   amac:'Özellikle gebelik/postpartum pelvik kuşak ağrısında (PGP) yük aktarım yetmezliğini (kuvvet kapanması) ve karşı nutasyon gerilimini (uzun dorsal bağ) değerlendirir.',
   nasil:[
    'Aktif Düz Bacak Kaldırma (ASLR): Sırtüstü düz bacağı yerden 20 cm kaldırtıp hastaya ağrıyı değil "bacak ne kadar ağır/zor kalktı (0–5)?" diye sor; ardından iliak kanatları ellerinle birbirine sıkıştırarak (pelvik kemer simülasyonu!) aynı hareketi tekrarlat.',
    'PSİS hemen altındaki uzun dorsal sakroiliak bağı palpe et; Gillet hareket gözlemini yalnızca tamamlayıcı fonksiyon notu olarak değerlendir.'
   ],
   yorum:[
    'ASLR’de bacağın ağır kalkması VE pelvik kompresyonla (ellerle iliakları sıkınca) bacağın aniden hafiflemesi → Kuvvet kapanması / motor kontrol yetmezliği (pelvik kemer ve kor stabilizasyonundan büyük fayda görür!).',
    'Uzun dorsal bağda belirgin lokal hassasiyet → Sakrum karşı nutasyon (counternutation) yüklenmesi.'
   ],
   dikkat:'SLR pasif bir sinir germe testidir ve ağrı arar; ASLR ise AKTİF bir pelvik yük aktarım testidir ve "ağırlık/efor zorluğu + pelvik basıyla rahatlama" arar — ikisini karıştırma!',
   testler:['aslr','uzun_dorsal','si_gillet'],
   yapilar:['si_lig_uzun_dorsal','si_sakrum','si_ilium'],
   kavramlar:['pelvik_kusak_agrisi','sie_agrisi_laslett']},

  {tur:'kayit',
   amac:'İnflamatuvar/kırmızı bayrak sorgusu, Fortin lokalizasyonu, lomber santralizasyon ve nörolojik/kalça dışlaması ile Laslett kümesindeki kaç testin (+/−) çıktığı açıkça yazılır.',
   nasil:[
    'Laslett kümesini pay/payda şeklinde ve hangi testlerin pozitif olduğunu adlarıyla kaydet (ör. "Laslett SİE kümesi 4/5 +: Distraksiyon +, Thigh thrust +, Kompresyon +, Sakral thrust +").',
    'Lomber tekrarlı hareketlerde santralizasyon görülmediğini ve FADIR/nörolojinin negatif olduğunu ekle.'
   ],
   yorum:[
    'Sistematik dışlama + küme skoru kaydı, gerekirse floroskopik tanısal SİE blokajı veya hedefe yönelik pelvik stabilizasyon kararını sağlam temele oturtur.'
   ],
   dikkat:'Yalnızca "Gillet (+)" ya da "sağ ilium anterior dönük" gibi güvenilirliği kanıtlanmamış osteopatik etiketlerle SİE tanısı kaydetme; provokasyon kümesi skorunu yaz.'}
 ],

 // =========================================================================
 // 10. DİZ (9 adım)
 // =========================================================================
 diz:[
  {tur:'oyku',
   amac:'Dizde yaralanma mekanizması (sabit ayak üzerinde burkulma + "pop" sesi, torpido darbesi, çömelme, merdiven inme) ve şişliğin kaç saatte geliştiği hedef yapıyı daha masaya oturmadan ele verir!',
   nasil:[
    'Travma varsa: yön değiştirirken sabit ayakta valgus-rotasyon + duyulan "pop" sesi (ÖÇB!), bükülü dize önden darbe (AÇB!), dıştan darbe (MKL) veya patellanın dışa kayma hissi.',
    'Şişliğin SÜRESİNİ mutlaka sor: ilk 2 saat içinde hızla geren şişlik = HEMARTROZ (ÖÇB yırtığı, osteokondral kırık veya periferik menisküs/MPFL); 12–24 saat sonra yavaş şişlik = sinovit (menisküs/OA).',
    'Gerçek mekanik KİLİTLENME (dizin tam açılamaması — kova sapı menisküs/serbest cisim) ile ağrı yüzünden bükememe ("yalancı kilitlenme") farkını ayır.'
   ],
   yorum:[
    'Sabit ayakta dönüş + "pop" sesi + ilk 2 saatte koca şişlik (hemartroz) + boşalma hissi → %70–75 Ön Çapraz Bağ (ÖÇB) rüptürü!',
    'Sinema/merdiven inişinde diz kapağı arkası ağrı (kilitlenme yok) → Patellofemoral ağrı sendromu.',
    'Derin çömelip kalkarken eklem çizgisinde batma + ertesi sabah şişlik + takılma → Menisküs yırtığı.'
   ],
   dikkat:'Akut travma sonrası 2 saat içinde şişen hemartrozlu dizde kırık ve bağ/menisküs hasarı dışlanmadan spora dönüş izni asla verilmez.',
   nokta:['diz_on','patella_alti','diz_ic','diz_yan','diz_arka'],
   kavramlar:['ocb_yirtigi','meniskus_yirtigi','patellofemoral_instabilite']},

  {tur:'bayrak',
   amac:'Akut travmada kırığı (Ottawa diz kuralları!), çoklu bağ çıkığını (popliteal arter yaralanması!), ateşli şiş dizde septik artriti ve diz arkası/baldır şişliğinde DVT’yi öncelikle dışlar.',
   nasil:[
    'Ottawa Diz Kurallarının 5 maddesini tara: (1) Yaş ≥55, (2) İzole patella hassasiyeti, (3) Fibula başı hassasiyeti, (4) 90° fleksiyona ulaşamama, (5) Olay anında ve muayenede 4 adım atamama — HERHANGİ BİRİ varsa önce diz grafisi!',
    'Yüksek enerjili travma / kendiliğinden yerine oturmuş diz çıkığı şüphesinde dorsalis pedis ve tibialis posterior nabzını + peroneal siniri (ayak dorsifleksiyonu) kontrol et!',
    'Ateş + kırmızı-sıcak-şiş, en küçük harekete bile izin vermeyen diz (septik artrit / kristal artrit) ve popliteal şişlik + baldır çap artışı (rüptüre Baker kisti ↔ DVT!) tara.'
   ],
   yorum:[
    'Ottawa 5 kriterinden 1’i bile (+) → Kırık için diz grafisi (duyarlılık ~%98–100; tümü negatifse güvenle grafisiz izlenebilir).',
    'Diz arkası ağrı ve baldıra inen şişlik/kızarıklık → Baker kisti rüptürü DVT ile birebir karışır (ve birlikte olabilir); Doppler USG ile DVT dışla!'
   ],
   dikkat:'Çoklu bağ yaralanmasında (ÖÇB+AÇB+köşe) diz kendiliğinden yerine oturmuş bir DİZ ÇIKIĞI olabilir; distal nabız alınsa bile popliteal intima yırtığı açısından ABI (<0,9 ise BT anjiyo!) şarttır.',
   yapilar:['diz_patella','diz_tibia'],
   kavramlar:['ottawa_diz','baker_dvt','kirmizi_bayrak']},

  {tur:'gozlem',
   amac:'Yük altında dizilim (varus/valgus/rekurvatum), kuadriseps (VMO) atrofisi ve dinamik tek bacak çömelme kontrolü biyomekanik yüklenmeyi çıplak gözle gösterir.',
   nasil:[
    '4 adım yük vererek yürüyüşü (antaljik topallama, ekstansiyon kısıtlılığı/bükük diz yürüyüşü, varus thrust) izle.',
    'Ayakta koronal dizilimi (genu varum / genu valgum), patella yüksekliğini/yönelimini ve uyluk çevresi kuadriseps atrofisini kıyasla.',
    'Kronik ön diz ağrısında küçük tek bacak çömelmede dizin içe devrilmesini (dinamik valgus — kalça abdüktör/dış rotator zayıflığı!) gözle.'
   ],
   yorum:[
    'Basma fazında dizin hızla dışa yaylanması (varus thrust) → Medial kompartman gonartrozu / posterolateral köşe yükü.',
    'Kuadriseps hızlı refleks atrofisi → İntraartiküler efüzyonun artrojenik kas inhibisyonu.'
   ],
   dikkat:'Kuadriseps atrofisi en erken patella üst kutbundan 5–10 cm proksimalde uyluk çevresi mezura ölçümüyle yakalanır.',
   cetvel:[['Ottawa yük kriteri','Üst üste 4 tam adım'],['Dinamik valgus','Kalça abdüktör/DR kontrol açığı']],
   kavramlar:['gonartroz','ottawa_diz']},

  {tur:'test',
   amac:'Eklem içi sıvı (efüzyon) ile eklem dışı bursit şişliğini ayırır; az miktardaki sıvıyı süpürme (stroke/brush) ile, bol sıvıyı patellar ballottement ile yakalar.',
   nasil:[
    'Diz tam açık ve kuadriseps gevşekken iç parapatellar çukurdan sıvıyı suprapatellar keseye doğru yukarı sıvazla, ardından dış yüzden aşağı bastırarak iç çukurdaki sıvı dalgasını izle (Süpürme/Fırça testi — 5–10 mL sıvıyı bile yakalar!).',
    'Belirgin şişlikte bir elinle suprapatellar keseyi aşağı sağarken diğer elinle patellayı femura doğru tıkla (Patellar şok / Ballottement).'
   ],
   yorum:[
    'İntraartiküler efüzyon (+) → Kapsül içi patoloji (travmada hemartroz: ÖÇB/kırık/menisküs; travmasızda OA alevlenmesi, inflamatuvar/kristal veya septik artrit!).',
    'Şişlik yalnızca patellanın ÖNÜNDE deri altında sınırlı ve süpürme negatif → Prepatellar bursit ("hizmetçi dizi").'
   ],
   dikkat:'Efüzyon kuadrisepsi refleks inhibe eder ve derin fleksiyonu kısıtlar; yoğun gergin hemartrozda hasta kaslarını kastığı için Lachman yalancı negatifleşebilir.',
   testler:['efuzyon'],
   yapilar:['diz_sinovya','diz_patella'],
   kavramlar:['ocb_yirtigi','gonartroz']},

  {tur:'palpasyon',
   amac:'Diz hafif fleksiyondayken (90°) eklem aralığı açılır; anatomik noktaların sistematik palpasyonu eklem hattı, tendon, bağ ve kemik hassasiyetini keskin biçimde ayırır.',
   nasil:[
    'Diz 90° bükülüyken medial ve lateral eklem çizgisini önden arkaya boydan boya palpe et (Eklem hattı hassasiyeti!).',
    'Patella fasetlerini, patella alt kutbunu (patellar tendinopati), tuberositas tibiayı (Osgood-Schlatter) ve eklem çizgisinin 4–5 cm alt-içindeki pes anserinus bursasını yokla.',
    'Lateralde femur dış epikondilini (İTB sürtünmesi: eklem çizgisinin 2–3 cm ÜSTÜ!) ve fibula başını (Ottawa + LKL + peroneal sinir!) palpe et.'
   ],
   yorum:[
    'Medial/lateral eklem çizgisi üzerinde noktasal hassasiyet → Menisküs yırtığının EN DUYARLI fizik muayene bulgusu (~%75–85)!',
    'Koşucuda eklem çizgisinde değil 2–3 cm üstündeki lateral femoral epikondilde (~30° fleksiyonda) hassasiyet → İliotibial bant (İTB) sendromu.',
    'Adölesanda tuberositas tibiada şişlik ve hassasiyet → Osgood-Schlatter apofiziti.'
   ],
   dikkat:'Pes anserinus (eklem çizgisinin 4 cm altı) ve İTB (eklem çizgisinin 2–3 cm üstü) hassasiyetini menisküs eklem çizgisi hassasiyetiyle karıştırma!',
   nokta:['diz_ic','diz_yan','patella_alti','diz_on','diz_arka'],
   testler:['eklem_hatti'],
   yapilar:['diz_menisk_med','diz_menisk_lat','diz_mkl','diz_lkl','diz_patella'],
   kavramlar:['meniskus_yirtigi','patellar_tendinopati_osgood','itb_sendromu']},

  {tur:'eha',
   amac:'Kilitli diz (yaylanan ekstansiyon bloğu!), Ottawa 90° fleksiyon eşiği ve ekstansör mekanizma bütünlüğü (düz bacak kaldırma!) bu adımda kesinleşir.',
   nasil:[
    'Topukları yan yana avuç içine alarak pasif tam ekstansiyonu ve hiperekstansiyon simetrisini milimetrik kıyasla (5° ekstansiyon kaybı bile çok önemlidir!).',
    'Aktif ve pasif fleksiyonu (normal 135–140°; Ottawa için ≥90° şart!) ve krepitasyonu değerlendir.',
    'Travma sonrası hastanın dizini aktif olarak düz tutup yerden kaldırabildiğini (kuadriseps tendonu – patella – patellar tendon ekstansör zinciri!) doğrula.'
   ],
   yorum:[
    'Tam ekstansiyona son 10–20° kala yaylanan (springy) mekanik blok → Deplase kova sapı menisküs yırtığı veya serbest cisim (zorlayarak açmaya çalışma, erken MRG/ortopedi!).',
    'Aktif düz bacak kaldıramama / aktif ekstansiyon kaybı → Patella kırığı, kuadriseps veya patellar tendon tam rüptürü!'
   ],
   dikkat:'Kova sapı menisküs yırtığıyla kilitli dizi McMurray/Thessaly ile zorlamak yırtığı büyütür ve kıkırdağa zarar verir; mekanik blok varsa provokasyonu durdur!',
   cetvel:[['Tam ekstansiyon','0° (yaylanan kayıp = kova sapı menisküs!)'],['Fleksiyon','135–140° (Ottawa kırık eşiği: ≥90°)'] ],
   kavramlar:['meniskus_yirtigi','gonartroz','ottawa_diz']},

  {tur:'test',
   amac:'ÖÇB için en duyarlı yatak başı testi olan Lachman ilk sırada uygulanır; ancak ÖÇB testlerinden ÖNCE tibia sarkmasına (posterior sag) bakılmazsa AÇB yırtığı yanlışlıkla ÖÇB yırtığı sanılır!',
   nasil:[
    'ÖNCE her iki diz 90° bükülüyken yandan tuberositas tibia profiline bak (Posterior sag / Godfrey): tibia arkaya çökmüşse AÇB yırtığıdır (Arka Çekmece ile doğrula)!',
    'Diz 20–30° hafif fleksiyonda ve hamstring tamamen gevşekken Lachman uygula: hem öne kayma miktarına hem de sert duruşun kaybolmasına ("yumuşak son his / mushy end-feel") odaklan; Ön Çekmece (90°) ve rotatuvar instabilite için Pivot Shift ekle.',
    'MKL (valgus stres) ve LKL (varus stres) testlerini hem 0° tam ekstansiyonda (çapraz bağlar + arka kapsül de katılır!) hem 30° fleksiyonda (izole yan bağ!) uygula.'
   ],
   yorum:[
    '20–30° Lachman’da öne translasyon artışı + yumuşak son his → ÖÇB rüptürünün EN DUYARLI klinik testi (~%85; akut ağrılı dizde 90° Ön Çekmeceden çok üstündür!).',
    '30° valgusta açılma/ağrı var AMA 0° tam ekstansiyonda stabil → İzole MKL yaralanması; 0° tam ekstansiyonda da belirgin açılma varsa → MKL + Çapraz bağ (ÖÇB/AÇB) kombine ağır yaralanma!'
   ],
   dikkat:'AÇB kopuk dizde tibia 90°’de arkadan başladığı için öne çektiğinde normal yerine gelir ("yalancı pozitif Ön Çekmece"!) — bu yüzden her çekmeceden önce tibia basamağını yandan kontrol et!',
   testler:['lachman','diz_on_cekmece','pivot','diz_arka_cekmece','diz_valgus','diz_varus'],
   yapilar:['diz_ack','diz_ark','diz_mkl','diz_lkl'],
   kavramlar:['ocb_yirtigi','arka_capraz_yan_bag']},

  {tur:'test',
   amac:'Tek bir menisküs testi yerine Eklem Hattı Hassasiyeti + Thessaly (20° yük altında) + McMurray kombinasyonu ve patellofemoral instabilitede Patellar Apprehension uygulanır.',
   nasil:[
    'Kırık, kilitli diz ve akut bağ instabilitesi dışlandıysa ayakta 20° diz fleksiyonunda iç-dış dönüş yaptırarak Thessaly; sırtüstünde McMurray (medial için dış rotasyon+valgus, lateral için iç rotasyon+varus) uygula.',
    'Ön-iç patella çıkığı öyküsünde diz 20–30° fleksiyonda ve kuadriseps gevşekken patellayı nazikçe laterale iterek hastanın yüzündeki kaygı/koruma kasılmasını (Patella kaygı / Apprehension) gözle.'
   ],
   yorum:[
    'Eklem hattı hassasiyeti + McMurray’da ağrılı klik + Thessaly 20°’de tanıdık eklem hattı ağrısı/takılma → Menisküs yırtığı olasılığını güçlü yükseltir.',
    'Patellanın laterale itilmesiyle hastanın bacağını çekmesi / çıkacak korkusu → Patellar instabilite / MPFL yetmezliği.'
   ],
   dikkat:'Akut şiş ve bağ yaralanması şüphesi olan dizde ayakta Thessaly yaptırma; önce yatak başı Lachman ve yan bağ testleriyle stabiliteyi doğrula.',
   testler:['thessaly','mcmurray','eklem_hatti','patella_kaygi'],
   yapilar:['diz_menisk_med','diz_menisk_lat','diz_mpfl','diz_patella'],
   kavramlar:['meniskus_yirtigi','patellofemoral_instabilite']},

  {tur:'kayit',
   amac:'Obturator/femoral sinir duyusal ortaklığı nedeniyle KALÇA patolojileri (çocukta SCFE/Perthes, yaşlıda koksartroz!) çok sık yalnızca DİZ ÖNÜ-İÇİ ağrısıyla başvurur; kalça taranıp tüm bulgular kaydedilir.',
   nasil:[
    'Diz muayenesi sakin veya açıklayıcı değilse mutlaka aynı taraf kalça iç rotasyonunu, Log roll ve FADIR’i kontrol et!',
    'Ottawa kriterlerini, efüzyon derecesini, tam ekstansiyonu (0°), Lachman son hissini (sert/yumuşak), 0° vs 30° yan bağ stabilitesini ve menisküs kümesini karşılaştırmalı kaydet.'
   ],
   yorum:[
    'Dizi tamamen normal olan "diz ağrılı" çocuk/adölesanda veya yaşlıda kalça iç rotasyon kısıtlılığı → Kaymış femur başı epifizi (SCFE — acil!) veya koksartroz.'
   ],
   dikkat:'"Diz ağrısıyla gelen her hastanın kalçasını muayene et" kuralı ortopedi ve FTR’nin en çok hata önleyen altın ilkesidir!',
   testler:['log_roll','fadir'],
   kavramlar:['koksartroz']}
 ],

 // =========================================================================
 // 11. AYAK VE AYAK BİLEĞİ (9 adım)
 // =========================================================================
 ayak:[
  {tur:'oyku',
   amac:'Burkulmanın yönü (inversiyon vs dorsifleksiyon-dış rotasyon!), arkadan tekme hissi (Aşil!) veya sabah yataktan ilk adımda topuk batması (plantar fasiit!) hedef yapıyı ilk dakikada belirler.',
   nasil:[
    'Travma varsa ayağın içe mi döndüğünü (inversiyon → ATFL/CFL), yoksa sabit ayak üzerinde bacağın dışa dönüp dorsifleksiyona mı zorlandığını (yüksek ayak bileği = sindesmoz!) sor.',
    'Koşu/zıplama anında baldır arkasına biri taş/tekme atmış gibi "pop" sesi (Aşil rüptürü!), sabah ilk adımlarda topuk iç-alt ağrısı (plantar fasiit) veya dar ayakkabıyla 3–4. parmaklara vuran elektriklenme/çakıl taşı hissi (Morton nöroması) sorgula.'
   ],
   yorum:[
    'Klasik plantar fleksiyon + inversiyon burkulması → Lateral bağ kompleksi (önce ATFL, şiddetliyse + CFL).',
    'Dorsifleksiyon + dış rotasyon mekanizması + basit burkulmadan uzun süren yük verme ağrısı → Sindesmoz (yüksek ayak bileği) yaralanması!',
    'Sabah ilk 3–5 adımda çivi batması gibi topuk ağrısı → Plantar fasiit (fasiyopati).'
   ],
   dikkat:'Aşil tendonu tam kopan hasta FHL ve peroneal kaslarla sedyede ayağını boşta aşağı itebilir ("aktif plantar fleksiyon yapıyor" diye Aşil rüptürü ASLA dışlanmaz!).',
   nokta:['ayak_bilegi','bilek_on','asil','topuk','ayak_on'],
   kavramlar:['lateral_bag_burkulmasi','sindesmoz_yaralanmasi','asil_rupturu','plantar_fasiit']},

  {tur:'bayrak',
   amac:'Akut travmada kırık ve nörovasküler hasarı, baldır ağrısında DVT’yi, diyabetik hastada nöropatik Charcot ayağını/enfeksiyonu ve kompartman sendromunu öncelikle dışlar.',
   nasil:[
    'Açık kırık/deformite, soğuk-soluk ayak, orantısız dinmeyen ağrı + pasif parmak germe ağrısı (kompartman sendromu!) ve diyabetik nöropati + sıcak şiş kızarık ayak (Charcot nöroartropatisi / osteomiyelit!) tara.',
    'Baldırda şişlik, gerginlik ve ısı artışında DVT risk faktörlerini değerlendir; ani "pop" öyküsünde Aşil rüptürünü atlama.'
   ],
   yorum:[
    'Diyabetik nöropatili hastada minör travma veya travmasız sıcak, şiş, eritemli orta ayak → Akut Charcot ayağı veya derin enfeksiyon dışlanana kadar yük verdirme ve grafi/MRG iste!'
   ],
   dikkat:'Diyabetik periferik nöropatili hastada ağrı duyusu azaldığı için Ottawa kuralları GEÇERLİ DEĞİLDİR; düşük eşikle grafi çekilir!',
   kavramlar:['ottawa_ayak','baker_dvt','asil_rupturu','kirmizi_bayrak']},

  {tur:'test',
   amac:'Ottawa Ayak Bileği ve Orta Ayak Kuralları ~%98–99 duyarlılıkla klinik olarak anlamlı kırıkları yakalar, bağ testlerinden önce güvenliği sağlar ve gereksiz grafileri %30–40 azaltır.',
   nasil:[
    'Lateral ve medial malleolün ÖN yüzünü değil, ARKA KENARI ve ucunun son 6 cm’sini kemik boyunca palpe et!',
    'Orta ayakta mutlaka iki kilit kemiği palpe et: içte NAVİKULA tüberkülü ve dışta 5. METATARS TABANI (peroneus brevis avülsiyonu / Jones kırığı!).',
    'Hastanın hem yaralanma sonrası hem de muayene odasında üst üste 4 adım yük verip veremediğini gözle.'
   ],
   yorum:[
    'Arka malleol kenarı (6 cm) hassasiyeti VEYA 4 adım atamama → Ayak bileği grafisi.',
    'Navikula VEYA 5. metatars tabanı hassasiyeti VEYA 4 adım atamama → Ayak grafisi; tümü negatifse kırık ~%99 dışlanır.'
   ],
   dikkat:'Malleolün ÖN kenarındaki hassasiyet kemik kırığı değil ATFL/deltoid bağ yapışma yeridir; Ottawa palpasyonu malleolün ARKA kenarında yapılır! (Ayrıca yüksek sindesmoz şüphesinde proksimal fibulayı — Maisonneuve kırığı! — diz altına kadar palpe et!).',
   nokta:['ayak_bilegi','ayak_on'],
   testler:['ottawa_ayak'],
   yapilar:['ayak_fibula_distal','ayak_navikula','ayak_mt5'],
   kavramlar:['ottawa_ayak']},

  {tur:'gozlem',
   amac:'Şişlik/ekimoz dağılımı, kalkaneus-ön ayak dizilimi ve yük altında medial longitudinal arkın çöküp parmak ucunda düzelip düzelmediği yapısal ve dinamik bozukluğu gösterir.',
   nasil:[
    'Lateral/medial malleol çevresi hematomu, Aşil konturunda gözle görülür oluk/boşluğu ve ayakkabı aşınma paternini gözle.',
    'Hastaya tam arkadan bak: pes planus ve kalkaneal valgus var mı, karşı yan ön ayağın dışından daha çok parmak görünüyor mu ("çok fazla parmak / too many toes" bulgusu = tibialis posterior tendon yetmezliği!)?',
    'Çift ve tek ayak parmak ucuna yükselirken topuğun valgusta mı kaldığına yoksa fizyolojik VARUSA (içe) mı döndüğüne bak!'
   ],
   yorum:[
    'Arkadan bakışta "too many toes" + tek ayak topuk yükselmede topuğun varusa dönememesi/yükselememesi → Tibialis posterior tendon disfonksiyonu (erişkin edinsel düztabanlığın 1 numaralı nedeni!).'
   ],
   dikkat:'Esnek düztabanlıkta parmak ucuna kalkınca ark yeniden oluşur ve topuk varusa döner; tibialis posterior yetmezliğinde veya tarsal koalisyonda bu dönüş bozulur.',
   testler:['topuk_yukselme'],
   yapilar:['ayak_tibialis_post','ayak_plantar_fasya'],
   kavramlar:['talus_okl_ptt','lateral_bag_burkulmasi']},

  {tur:'palpasyon',
   amac:'Ottawa kemik taraması temizse yumuşak doku yapıları tek tek palpe edilerek burkulmanın derecesi veya aşırı kullanım odağı belirlenir.',
   nasil:[
    'Lateralde ATFL (dış malleol ön-altı → talus boynu), CFL (malleol ucu → kalkaneus) ve önde ön alt tibiofibular bağ (sindesmoz!); medialde deltoid bağ ve tarsal tüneli (iç malleol arkası) palpe et.',
    'Arkada Aşil tendonunu (kalkaneustan 2–6 cm yukarısı avasküler orta bölge vs kalkaneal insersiyo) ve tendon boyunca elle hissedilen boşluğu (gap!) yokla.',
    'Tabanda kalkaneus medial tüberkülünü (plantar fasya origosu!), ön ayakta 2–3. metatars şaftlarını (stres kırığı) ve 3–4. intermetatarsal aralığı palpe et.'
   ],
   yorum:[
    'Kalkaneus medial tüberkülünde noktasal bası hassasiyeti → Plantar fasiit.',
    'Aşil boyunca kalkaneustan 3–5 cm proksimalde çukur/defekt palpasyonu → Akut Aşil rüptürü; iğ biçimli ağrılı kalınlaşma → Mid-portion Aşil tendinopatisi.'
   ],
   dikkat:'Topuk grafisinde görülen "topuk dikeni (kalkaneal spur)" ağrının kendisi değil kronik traksiyonun sonucudur; asıl ağrı plantar fasya yapışma yerindeki dejenerasyondan gelir.',
   nokta:['ayak_bilegi','asil','topuk','ayak_on'],
   yapilar:['ayak_atfl','ayak_cfl','ayak_deltoid','ayak_sindesmoz','ayak_akilles','ayak_plantar_fasya'],
   kavramlar:['plantar_fasiit','metatars_stres_kirigi','asil_rupturu']},

  {tur:'eha',
   amac:'Talokrural (dorsifleksiyon-plantar fleksiyon), subtalar (inversiyon-eversiyon) ve 1. MTF (başparmak dorsifleksiyonu ≥65° itme fazı için şart!) hareket açıklığı ile kas gücünü ölçer.',
   nasil:[
    'Diz düz (gastroknemius gerili) ve diz bükülü (soleus izole — Silfverskiöld ayrımı!) dorsifleksiyonu kıyasla; özellikle diz-duvar hamle mesafesinde asimetriye bak.',
    'Dirençli dorsifleksiyon (tibialis ant. — L4), başparmak ekstansiyonu (EHL — L5), eversiyon (peronealler — S1; burkulma sonrası en sık zayıf kalan grup!) ve inversiyon (tibialis post.) gücünü ölç.'
   ],
   yorum:[
    'Dorsifleksiyonda bilek önünde sert kemiksel sıkışma ağrısı → Anterior ayak bileği sıkışması veya talus osteokondral lezyonu.',
    '1. MTF dorsifleksiyonunun sert kaybı → Halluks rigidus.'
   ],
   dikkat:'Kronik ayak bileği burkulması sonrası kazanılamayan son 5–10° dorsifleksiyon kaybı yürüyüş mekaniğini bozar ve tekrar burkulma riskini katlar.',
   cetvel:[['Dorsifleksiyon','15–20°'],['Plantar fleksiyon','45–50°'],['İnversiyon / Eversiyon','35° / 15–20°'],['1. MTF dorsifleks.','60–70° (yürüyüş itme fazı)']],
   testler:['topuk_yukselme']},

  {tur:'test',
   amac:'Kırık dışlandıktan sonra lateral bağ laksitesi, sindesmoz ayrılması, Aşil bütünlüğü, plantar fasya gerimi ve sinir sıkışmasını özgül testlerle doğrular.',
   nasil:[
    'Lateral bağlar için Ön Çekmece (10–20° plantar fleksiyonda ATFL!) ve Talar Tilt (nötralde CFL!); sindesmoz için bacak orta sıkma (Squeeze) ve dış rotasyon (Kleiger) uygula (not: akut ödemde Ön Çekmece 4–5. gün gecikmeli muayenede çok daha doğrudur!).',
    'Aşil şüphesinde yüzüstü diz 90° veya ayaklar sedyeden sarkarken baldırı sıkıp pasif plantar fleksiyon olup olmadığına bak (Thompson testi!).',
    'Topuk ağrısında yük altında 1. MTF pasif dorsifleksiyonu (Windlass); ön ayakta yanlardan sıkıp 3. web aralığına basarak ağrılı klik arayan Mulder ve iç malleol arkasında Tarsal Tinel uygula.'
   ],
   yorum:[
    'Thompson testinde baldır sıkıldığında ayakta pasif plantar fleksiyon YOK → Akut Aşil tendon rüptürü (duyarlılık ~%96, özgüllük ~%93!).',
    'Kleiger (dış rotasyon) + Squeeze ile tibiofibular bileşkede yukarı yayılan ağrı → Sindesmoz yaralanması (basit burkulmadan 2 kat uzun iyileşir, yük/stabilite dikkatle yönetilmeli!).',
    'Mulder testinde 3–4. metatars başları arasında hissedilen klik + parmaklara vuran elektriklenme → Morton interdijital nöroması.'
   ],
   dikkat:'Burkulmanın ilk 24–48 saatinde şiddetli ağrı ve kas spazmı Ön Çekmeceyi gizler; kırık yoksa 4–5 gün sonra yapılan GECİKMELİ FİZİK MUAYENE MRG kadar yüksek doğruluğa (%90+) ulaşır!',
   testler:['ayak_on_cekmece','talar_tilt','squeeze','kleiger','thompson','windlass','mulder','tarsal_tinel'],
   yapilar:['ayak_atfl','ayak_cfl','ayak_sindesmoz','ayak_akilles','ayak_plantar_fasya','ayak_interdigital','ayak_n_tibialis'],
   kavramlar:['lateral_bag_burkulmasi','sindesmoz_yaralanmasi','asil_rupturu','plantar_fasiit','morton_noromasi','tarsal_tunel']},

  {tur:'gozlem',
   amac:'Tekrarlayan burkulmaların (kronik ayak bileği instabilitesi) en büyük nedeni mekanik bağ gevşekliğinden çok peroneal refleks gecikmesi ve proprioseptif denge kaybıdır!',
   nasil:[
    'Ağrı izin veriyorsa çıplak ayakla yürüyüşün topuk vuruşu–orta duruş–parmak itiş fazlarını izle.',
    'Gözler açık ve kapalı tek ayak üzerinde durma süresini ve ayak bileği salınımını sağlam tarafla karşılaştır (akut kırık/ağır burkulmada zorlama).'
   ],
   yorum:[
    'Sağlam tarafa göre belirgin tek ayak denge kaybı ve boşalma hissi → Fonksiyonel proprioseptif defisit (rehabilitasyona mutlaka denge/propriosepsiyon ve peroneal reaksiyon egzersizleri eklenmeli!).'
   ],
   dikkat:'Bağ iyileşse bile tek ayak propriosepsiyonu normale dönmeden spora dönen hastaların yarısında ayak bileği yeniden burkulur.',
   testler:['topuk_yukselme','ottawa_ayak'],
   kavramlar:['lateral_bag_burkulmasi','talus_okl_ptt']},

  {tur:'kayit',
   amac:'Dorsalis pedis ve tibialis posterior nabızları, kapiller dolum, tarsal/peroneal/dermatomal duyu, Ottawa kriterleri ve bağ-tendon testleri sistematik olarak kaydedilir.',
   nasil:[
    'Ayak sırtında dorsalis pedis ve iç malleol arkasında tibialis posterior nabzını iki taraflı alıp kaydet.',
    'Ayak tabanı duyusunu (tibial sinir dalları / diyabette 10 g monofilaman) ve L4–S1 taramasını kontrol et.',
    'Ottawa 4 bölgesi + 4 adım sonucunu, Ön Çekmece/Kleiger/Thompson bulgularını açıkça nota yaz.'
   ],
   yorum:[
    'Tarsal tünel Tinel (+) + ayak tabanında yanıcı parestezi (topuk genellikle kalkaneal dal erken ayrılırsa korunabilir veya tutulabilir) → Tarsal tünel sendromu (L5–S1 radikülopati ve polinöropatiyle ayır!).'
   ],
   dikkat:'Alt ekstremite travma veya ayak ağrısı notunu dorsalis pedis ve tibialis posterior nabızlarını yazmadan asla kapatma!',
   testler:['tarsal_tinel'],
   yapilar:['ayak_n_tibialis','ayak_retinakulum','ayak_interdigital'],
   kavramlar:['tarsal_tunel']}
 ]
};
