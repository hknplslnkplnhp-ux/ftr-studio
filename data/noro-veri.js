// FTR STUDIO — İnteraktif Klinik Nöroloji & Lokalizasyon Stüdyosu Veri Katmanı.
// Kaynak ilkeleri: ISNCSCI / ASIA anahtar miyotom-dermatom standartları, Medical Research Council (MRC 0–5),
// Bohannon & Smith Modifiye Ashworth Ölçeği (0–4), Brunnstrom Motor İyileşme Evreleri (I–VI) ve klasik klinik nöro-anatomi.
// Sayısal duyarlılık/özgüllük uydurulmaz; yalnızca doğrulanmış anatomik yolaklar ve muayene bulguları yer alır.

export const KOK_ATLAS=[
 // ======================== ÜST EKSTREMİTE (C4 – T1) ========================
 {
  id:'C4',kod:'C4',ekstremite:'ust',bolgeler:['servikal','omuz'],
  disk:'C3–C4 diski / forameni',
  kural:'Servikal kökler kendi numaralı omurunun ÜSTÜNDEKİ foramenden çıkar (C4 kökü C3–C4 aralığından).',
  miyotom:'Omuz silkme (skapula elevasyonu) ve diyafram solunumu (C3–C5: n. phrenicus)',
  kaslar:['Diyafram (n. phrenicus, C3–C5 — ana katkı C4)','M. trapezius (CN XI + C3–C4 propriosepsiyon)','M. levator scapulae (n. dorsalis scapulae ve doğrudan dallar, C3–C5)','Mm. rhomboidei (n. dorsalis scapulae, C4–C5)','Mm. scaleni (C3–C8)'],
  dermatom:'Omuz başı ("apolet / rütbe alanı") ve klavikula üstü suklaviküler bölge',
  otonomNokta:'Akromiyoklaviküler eklem üzeri apolet derisi',
  refleks:'Belirgin izole ekstremite DTR yok',
  tarama:'Hastadan iki omzunu kulaklarına doğru güçlüce kaldırmasını ve dirence karşı tutmasını iste.',
  uyari:'Üst servikal travma veya C4 üstü kord basısında diyafram tutulumu nedeniyle paradoksal solunum ve solunum yetmezliği gelişebilir.',
  ayirici:{
   taklit:'Akromiyoklaviküler eklem patolojisi veya N. accessorius (CN XI) lezyonu',
   ortak:'Omuz üstünde ağrı veya omuz silkme güçsüzlüğü',
   kokLehine:['Boyun hareketiyle (Spurling) apolet alanına yayılan radiküler ağrı','Klavikula üstü/apolet dermatomunda hipoestezi'],
   tuzakLehine:['Arka servikal üçgen biyopsisi sonrası kanat skapula + omuz düşüklüğü, duyu TAMAMEN normal (saf CN XI)','Cross-body addüksiyon ve AK eklem palpasyonuyla lokal eklem ağrısı'],
   kilit:'Duyu muayenesi + sternokleidomastoid (CN XI) gücü: CN XI felcinde SCM ve üst trapez zayıftır ama deri duyusu bozulmaz.'
  },
  testler:['spurling','distraksiyon','cross'],
  kavramlar:['servikal_radikulopati','ak_patoloji'],
  yapilar:['trapez_ust','kok_servikal','ak_eklem']
 },
 {
  id:'C5',kod:'C5',ekstremite:'ust',bolgeler:['servikal','omuz'],
  disk:'C4–C5 diski / forameni',
  kural:'C4–C5 posterolateral disk fıtığı veya unkovertebral osteofit C5 kökünü sıkıştırır.',
  miyotom:'Omuz abdüksiyonu ve dış rotasyonu; dirsek fleksiyonuna başlangıç katkısı',
  kaslar:['M. deltoideus & M. teres minor (n. axillaris, C5–C6)','M. supraspinatus & M. infraspinatus (n. suprascapularis, C5–C6)','M. biceps brachii, M. brachialis & M. coracobrachialis (n. musculocutaneus, C5–C7)','Mm. rhomboidei & M. levator scapulae (n. dorsalis scapulae, C5 — kök düzeyini pleksustan ayırır!)','M. serratus anterior (n. thoracicus longus, C5–C7)','M. subscapularis & M. teres major (nn. subscapulares, C5–C6)','M. brachioradialis (n. radialis, C5–C6)','M. pectoralis major klaviküler baş (n. pectoralis lateralis, C5–C7)','M. subclavius (n. subclavius, C5–C6)','Diyafram (n. phrenicus, C3–C5)'],
  dermatom:'Deltoid dış yüzü ("alay rozeti / aşı yeri") ve üst kol anterolateral yüzü',
  otonomNokta:'Deltoid tüberkül üzeri lateral kol derisi',
  refleks:'Biseps refleksi (C5–C6, ana katkı C5)',
  tarama:'Dirsekler 90° bükülüyken kolları yana 90° açtır (deltoid) ve dirsekler yanda dış rotasyona direnç ver (infraspinatus).',
  uyari:'Ağrısız ani kol kaldıramama varsa tam kat rotator manşet yırtığı ile akut C5 radikülopati / Parsonage-Turner (brakiyal nörit) mutlaka ayrılmalıdır.',
  ayirici:{
   taklit:'N. axillaris hasarı (omuz çıkığı sonrası) veya Rotator manşet yırtığı',
   ortak:'Omuz abdüksiyon ve dış rotasyon güçsüzlüğü',
   kokLehine:['Biseps refleksinde azalma ve dirsek fleksiyonunda eşlik eden güçsüzlük','Romboid kas zayıflığı (skapula retraksiyonu — n. dorsalis scapulae doğrudan C5 kökünden çıkar!)','Boyun ekstansiyon/rotasyonuyla (Spurling) kola yayılan ağrı'],
   tuzakLehine:['Yalnız deltoid + teres minör zayıf ve yalnızca "aşı yeri" uyuşuk; biseps ve supraspinatus TAM güçlü (N. axillaris)','Duyu ve biseps refleksi normal; pasif hareket tam iken Jobe/Drop Arm pozitif (Manşet yırtığı)'],
   kilit:'Biseps gücü/refleksi + Romboidler: N. axillaris lezyonunda biseps ve romboidler tamamen sağlamdır; C5 kök lezyonunda etkilenir.'
  },
  testler:['spurling','distraksiyon','bakody','jobe','er','drop'],
  kavramlar:['servikal_radikulopati','manset_yirtigi'],
  yapilar:['deltoid_orta','supraspinatus','infraspinatus','n_axillaris','kok_servikal']
 },
 {
  id:'C6',kod:'C6',ekstremite:'ust',bolgeler:['servikal','dirsek','el'],
  disk:'C5–C6 diski / forameni (servikalde 2. en sık radikülopati)',
  kural:'C5–C6 aralığından çıkan C6 kökü, dejeneratif spondilozun en sık daralttığı foramenlerden biridir.',
  miyotom:'El bileği ekstansiyonu (ISNCSCI anahtar miyotomu) ve dirsek fleksiyonu / önkol supinasyonu',
  kaslar:['M. extensor carpi radialis longus & brevis (n. radialis, C6–C7)','M. brachioradialis (n. radialis, C5–C6)','M. biceps brachii & M. brachialis (n. musculocutaneus, C5–C6)','M. pronator teres & M. flexor carpi radialis (n. medianus, C6–C7)','M. supinator (n. radialis derin dalı, C6–C7)','M. deltoideus & M. teres minor (n. axillaris, C5–C6)','M. supraspinatus & M. infraspinatus (n. suprascapularis, C5–C6)','M. subscapularis & M. teres major (nn. subscapulares, C5–C6)','M. serratus anterior (n. thoracicus longus, C5–C7)','M. latissimus dorsi (n. thoracodorsalis, C6–C8)','M. pectoralis major (nn. pectorales, C5–T1)'],
  dermatom:'Önkol lateral (radial) kenarı, başparmak ve işaret parmağı radial yarısı',
  otonomNokta:'Başparmak distal falanks dorsal/palmar yüzü',
  refleks:'Brakioradialis (stiloradyal) refleksi (C6) ve Biseps refleksi (C5–C6)',
  tarama:'Önkol nötral (başparmak yukarı) pozisyonda dirsek fleksiyonuna (brakioradialis) ve yumruk yapılmış el bileği ekstansiyonuna direnç ver.',
  uyari:'C5–C6 santral basıda brakioradialis refleksi azalırken aynı vuruşla parmakların bükülmesi ("ters radyal refleks") servikal miyelopati işaretidir!',
  ayirici:{
   taklit:'Karpal Tünel Sendromu (N. medianus bilek tuzağı)',
   ortak:'Başparmak ve işaret parmağında uyuşma / karıncalanma',
   kokLehine:['El bileği ekstansiyonu (ECRL/B) ve brakioradialis zayıf; stiloradyal refleks azalmış','Önkol dış kenarı VE tenar kabarıklık derisinde duyu azalması','Boyun distraksiyonu veya elin baş üstüne konmasıyla (Bakody) rahatlama'],
   tuzakLehine:['Gece eli sallamakla geçen ilk 3,5 parmak uyuşması; Phalen/Durkan pozitif','TENAR DERİ DUYUSU KORUNUR (palmar kutanöz dal karpal tünelin üstünden geçer!)','El bileği ekstansiyonu ve brakioradialis refleksi tamamen normaldir'],
   kilit:'Tenar deri duyusu + El bileği ekstansiyonu: Karpal tünelde tenar deri ve bilek ekstansiyonu sağlamdır; C6 radikülopatide bozulur.'
  },
  testler:['spurling','distraksiyon','bakody','ultt','phalen','durkan'],
  kavramlar:['servikal_radikulopati','karpal_tunel','servikal_miyelopati'],
  yapilar:['biseps_uzun','n_medianus','kok_servikal','foramen']
 },
 {
  id:'C7',kod:'C7',ekstremite:'ust',bolgeler:['servikal','dirsek','el'],
  disk:'C6–C7 diski / forameni (EN SIK servikal radikülopati düzeyi)',
  kural:'Servikal radikülopatilerin en büyük kısmı C6–C7 disk/foramen düzeyinde C7 kökünü tutar.',
  miyotom:'Dirsek ekstansiyonu (ISNCSCI anahtar miyotomu), el bileği fleksiyonu ve parmak (MKF) ekstansiyonu',
  kaslar:['M. triceps brachii & M. anconeus (n. radialis, C6–C8 — ana katkı C7)','M. flexor carpi radialis & M. pronator teres (n. medianus, C6–C7)','M. extensor digitorum & M. extensor carpi ulnaris (PIN / n. radialis, C7–C8)','M. extensor carpi radialis longus & brevis (n. radialis, C6–C7)','M. latissimus dorsi (n. thoracodorsalis, C6–C8)','M. serratus anterior (n. thoracicus longus, C5–C7)','M. pectoralis major sternokostal baş (nn. pectorales, C6–T1)','M. flexor digitorum superficialis (n. medianus, C7–T1)','M. flexor carpi ulnaris (n. ulnaris, C7–T1)'],
  dermatom:'Orta parmak (3. parmak) ve önkol-el sırtı orta hattı',
  otonomNokta:'Orta parmak (3. parmak) pulpası ve sırtı',
  refleks:'Triseps refleksi (C7 — en güvenilir tek-kök reflekslerinden biri)',
  tarama:'Omuz 90° fleksiyonda veya yanda iken hastadan dirseğini tam açmasını iste; yerçekimi etkisini unutma.',
  uyari:'Yatarak tavana doğru kol uzatma sırasında hastanın dirseğini kilitlemesine izin verme; kilitli dirsek triseps zayıflığını gizler (90° fleksiyonda test et).',
  ayirici:{
   taklit:'N. radialis spiral oluk felci ("Cumartesi gecesi felci") veya PIN sendromu',
   ortak:'Parmak veya dirsek ekstansiyon güçsüzlüğü',
   kokLehine:['TRİSEPS kas gücü ve triseps refleksi belirgin azalmış','El bileği FLEKSİYONU (FCR — n. medianus!) da zayıflamış (tek sinirle açıklanamaz!)','Orta parmak palmar ve dorsal yüzünde hipoestezi, skapula iç kenarına vuran boyun ağrısı'],
   tuzakLehine:['Spiral olukta ("koltuk değneği / sandalye arkası") düşük el var ama triseps uzun başı çoğu kez korunur; duyu yalnız 1. dorsal web aralığındadır','PIN (supinator tünel) tuzaklanmasında parmak MKF ekstansiyonu düşer ama bilek radial tarafa kalkar (ECRL sağlam) ve DUYU KAYBI YOKTUR'],
   kilit:'El bileği fleksiyonu (FCR, median sinir) + Triseps refleksi: Hem radial (triseps) hem median (FCR) C7 kası birlikte zayıfsa lezyon periferik sinirde değil C7 kökündedir!'
  },
  testler:['spurling','distraksiyon','bakody','ultt','hoffmann'],
  kavramlar:['servikal_radikulopati','radyal_tunel'],
  yapilar:['triseps_uzun','kok_servikal','disk_servikal']
 },
 {
  id:'C8',kod:'C8',ekstremite:'ust',bolgeler:['servikal','dirsek','el'],
  disk:'C7–T1 diski / forameni (7 servikal omur ama 8 servikal kök vardır!)',
  kural:'C8 kökü C7 omuru ile T1 omuru arasından çıkar; T1’den itibaren kökler kendi numaralı omurunun ALTINDAN çıkar.',
  miyotom:'Uzun parmak fleksiyonu (distal falanks bükülmesi — ISNCSCI anahtar miyotomu) ve başparmak IP fleksiyonu',
  kaslar:['M. flexor digitorum profundus (median + ulnar sinir, C8–T1)','M. flexor pollicis longus & M. pronator quadratus (AİN / median sinir, C8–T1)','M. extensor indicis, M. extensor pollicis longus & brevis, M. abductor pollicis longus (PIN / n. radialis, C7–C8)','M. extensor digitorum & M. extensor carpi ulnaris (PIN / n. radialis, C7–C8)','M. flexor digitorum superficialis (n. medianus, C7–T1)','M. flexor carpi ulnaris (n. ulnaris, C7–T1)','M. abductor pollicis brevis & M. opponens pollicis (n. medianus rekürren dalı, C8–T1)','Mm. interossei, M. adductor pollicis & hipotenar kaslar (n. ulnaris derin dalı, C8–T1)','M. triceps brachii (n. radialis, C6–C8)','M. latissimus dorsi (n. thoracodorsalis, C6–C8)'],
  dermatom:'Küçük parmak (5.), yüzük parmağı (4.) ve elin ulnar kenarı',
  otonomNokta:'Küçük parmak (5. parmak) distal falanksı',
  refleks:'Parmak fleksör refleksi (C8–T1; normalde hafif, abartılıysa Hoffmann/Trömner = ÜMN)',
  tarama:'Hastanın orta falankslarını sabitleyip işaret ve küçük parmak uçlarını (DİF eklemi) sana karşı bükmesini iste ("OK" halkası = FPL + FDP2).',
  uyari:'Gece boyun ağrısı olmaksızın kol yukarı kalkınca artan C8–T1 uyuşması ve el içi erimede nörojenik Torasik Çıkış (servikal kot) veya Pancoast tümörünü unutma.',
  ayirici:{
   taklit:'Kubital Tünel / Guyon Kanalı Sendromu (N. ulnaris tuzaklanması)',
   ortak:'4–5. parmaklarda uyuşma ve el kavrama güçsüzlüğü',
   kokLehine:['Başparmak uç bükülmesi (FPL) ve işaret parmağı DİF bükülmesi (AİN / median sinir!) de zayıf','Yüzük parmağının (4. parmak) TAMAMI uyuşuk olabilir (ulnar tuzakta genellikle 4. parmak ortadan ikiye bölünür!)','Dirsekte Tinel negatif, boyun hareketleri ve ULTT pozitif'],
   tuzakLehine:['4. parmak yarım-elma gibi ulnar/radial olarak keskin ikiye ayrılır (splitting of ring finger)','Başparmak FPL (median/AİN) tamamen güçlüdür; Froment pozitif (adduktor pollisis zayıf)','Dirsek medial epikondil arkasında Kubital Tinel ve dirsek fleksiyon testi pozitif'],
   kilit:'Başparmak IP fleksiyonu (FPL — median sinir): Ulnar sinir felcinde FPL 5/5 güçlüdür; C8 kök veya alt trunkus lezyonunda FPL de zayıflar!'
  },
  testler:['spurling','ultt','kubital_tinel','dirsek_fleksiyon','froment'],
  kavramlar:['servikal_radikulopati','kubital_tunel','ulnar_motor_froment'],
  yapilar:['el_n_ulnaris','el_fpl','el_add_pollicis','kok_servikal']
 },
 {
  id:'T1',kod:'T1',ekstremite:'ust',bolgeler:['servikal','torakal','el'],
  disk:'T1–T2 diski / forameni veya 1. kaburga / akciğer apeksi komşuluğu',
  kural:'T1 kökü T1 pedikülünün altından çıkar ve C8 ile birleşerek brakiyal pleksusun alt trunkusunu oluşturur.',
  miyotom:'Parmak abdüksiyonu ve addüksiyonu (intrinsik el kasları — ISNCSCI anahtar miyotomu)',
  kaslar:['Mm. interossei dorsales & palmares (n. ulnaris derin dalı, C8–T1 — ana katkı T1)','M. abductor digiti minimi & öbür hipotenar kaslar (n. ulnaris, C8–T1)','M. abductor pollicis brevis & M. opponens pollicis (n. medianus rekürren dalı, C8–T1 — hem tenar hem hipotenar erime!)','M. adductor pollicis (n. ulnaris derin dalı, C8–T1)','Mm. lumbricales I–II (n. medianus, C8–T1)','Mm. lumbricales III–IV (n. ulnaris derin dalı, C8–T1)','M. flexor digitorum profundus (median + ulnar sinir, C8–T1)'],
  dermatom:'Önkol medial yüzü (dirsek içinden bileğe kadar) ve kol iç-alt kısmı',
  otonomNokta:'Medial epikondil önü / önkol medial yüzü (n. cutaneus antebrachii medialis)',
  refleks:'İzole tendon refleksi yok',
  tarama:'Parmakları yelpaze gibi sonuna kadar açtır; işaret ve küçük parmağı dıştan merkeze doğru iterek 1. dorsal interosseöz ve ADM gücünü karşılaştır.',
  uyari:'KIRMIZI BAYRAK — T1 güçsüzlüğü/önkol iç uyuşması + aynı gözde ptoz, miyozis, anhidroz (Horner sendromu) = Akciğer apeksi (Pancoast) tümörü aksi kanıtlanana dek dışlanmalıdır!',
  ayirici:{
   taklit:'Nörojenik Torasik Çıkış Sendromu (Gilliatt-Sumner eli) veya Ulnar Nöropati',
   ortak:'El içi (interosseöz) kaslarda incelme ve parmak açma güçsüzlüğü',
   kokLehine:['Aynı tarafta Horner triadı (preganglionik sempatik lifler T1 köküne çok yakındır)','Üst torakal spinöz çıkıntı hassasiyeti ve gece istirahat ağrısı'],
   tuzakLehine:['Ulnar tuzakta ÖNKOL İÇ YÜZ DUYUSU NORMALDİR (medial antebrakiyal kutanöz sinir doğrudan medial korddan ayrılır) ve tenar APB kası sağlamdır!','Nörojenik TOS’ta hem tenar (APB) hem interosseöz atrofi + önkol iç uyuşması vardır; Roos testi semptomu doğurur'],
   kilit:'Önkol iç yüz duyusu + APB (tenar) gücü: Kubital tünelde ikisi de sağlamdır; T1 / alt trunkus lezyonunda ikisi de tutulur!'
  },
  testler:['roos','adson','froment','kubital_tinel'],
  kavramlar:['torasik_cikis','ulnar_motor_froment','kirmizi_bayrak'],
  yapilar:['pleksus','kot1','el_n_ulnaris','el_add_pollicis']
 },

 // ======================== ALT EKSTREMİTE & SAKRAL (L2 – S4) ========================
 {
  id:'L2',kod:'L2',ekstremite:'alt',bolgeler:['lomber','kalca'],
  disk:'L1–L2 veya L2–L3 foraminal sıkışma / retroperitoneal psoas komşuluğu',
  kural:'Lomber omurgada posterolateral disk bir ALTTAKİ (geçen) kökü, uzak lateral/foraminal disk ise aynı seviyedeki (çıkan) kökü basar.',
  miyotom:'Kalça fleksiyonu (ISNCSCI anahtar miyotomu)',
  kaslar:['M. psoas major (L1–L3, ana katkı L2)','M. iliacus, M. sartorius & M. pectineus (n. femoralis, L2–L3)','M. quadriceps femoris (n. femoralis, L2–L4)','M. adductor longus & brevis, M. gracilis (n. obturatorius, L2–L4)'],
  dermatom:'Üst-ön ve iç uyluk (kasık bağının hemen altından uyluk ortasına)',
  otonomNokta:'Ön-iç uyluk orta noktası',
  refleks:'Kremaster refleksi (L1–L2) / belirgin derin tendon refleksi yok',
  tarama:'Hasta otururken dizini 90° bükülü tutup uyluğunu göğsüne doğru kaldırmasını iste, diz üstünden aşağı direnç uygula.',
  uyari:'Antikoagülan kullanan hastada akut kasık ağrısı, kalça fleksiyon kısıtlılığı (psoas işareti) ve ön uyluk uyuşmasında retroperitoneal iliopsoas hematomu acildir!',
  ayirici:{
   taklit:'Meralgia Paresthetica (N. cutaneus femoris lateralis) veya İntraartiküler Kalça Patolojisi',
   ortak:'Kasık / üst uyluk ağrısı veya merdiven çıkmada bacak kaldırma güçlüğü',
   kokLehine:['Gerçek iliopsoas ve kalça addüksiyon motor güçsüzlüğü','Femoral sinir germe (yüzüstü diz bükme) ile uyluk önüne yayılan radiküler ağrı'],
   tuzakLehine:['Meralgia paresthetica’da YALNIZ uyluk dış-yan yüzünde yanıcı uyuşma vardır; MOTOR GÜÇ %100 TAMDIR (saf duyusal sinir!)','Kalça eklem patolojisinde FADIR/log roll ağrılı ve iç rotasyon kısıtlıdır; duyu kusuru yoktur'],
   kilit:'Motor güç kontrolü: Meralgia paresthetica saf duyusal bir tuzaktır — tek bir kas bile zayıfsa L2–L3 kök veya lomber pleksus ara!'
  },
  testler:['femoral','thomas','fadir','stinchfield'],
  kavramlar:['lomber_radikulopati','iliopsoas_tendinopati'],
  yapilar:['kalca_iliopsoas','lomber_n_femoralis','kok_lomber']
 },
 {
  id:'L3',kod:'L3',ekstremite:'alt',bolgeler:['lomber','kalca','diz'],
  disk:'L2–L3 posterolateral diski veya L3–L4 uzak lateral (foraminal) diski',
  kural:'Üst lomber radikülopatilerde (L2–L4) klasik SLR (Lasègue) NEGATİFTİR; Femoral Sinir Germe testi pozitiftir!',
  miyotom:'Diz ekstansiyonu (ISNCSCI anahtar miyotomu — L4 ile birlikte) ve kalça addüksiyonu',
  kaslar:['M. quadriceps femoris (n. femoralis, L2–L4 — ana katkı L3–L4)','M. adductor longus, brevis & magnus, M. gracilis (n. obturatorius, L2–L4)','M. iliacus, M. sartorius & M. pectineus (n. femoralis, L2–L3)','M. psoas major (L1–L3)','M. obturatorius externus (n. obturatorius, L3–L4)'],
  dermatom:'Alt-ön uyluktan diz kapağı üzerinden medial femoral kondile uzanan şerit',
  otonomNokta:'Medial femoral kondil üzeri (diz iç-üst yanı)',
  refleks:'Patella (kuadriseps) refleksi (L3–L4) ve Addüktör refleks (L2–L4)',
  tarama:'Tek bacak yarım çömelme ("diz boşalması var mı?") ve otururken tam diz ekstansiyonuna direnç + iki diz arasına konan yumruğu sıkma (addüksiyon).',
  uyari:'Hasta "merdiven İNERKEN dizim aniden boşalıyor" diyorsa diz bağı kadar kuadriseps (L3–L4 / n. femoralis) motor yetmezliğini mutlaka düşün!',
  ayirici:{
   taklit:'N. femoralis nöropatisi (pelvik cerrahi / diyabetik amiyotrofi / kasık kateteri)',
   ortak:'Kuadriseps güçsüzlüğü ("diz boşalması"), patella refleksi kaybı ve ön-iç uyluk/diz uyuşması',
   kokLehine:['KALÇA ADDÜKSİYONU (n. obturatorius!) DA ZAYIFTIR','Bel ekstansiyonu/lateral fleksiyonu (Kemp) ve yüzüstü femoral germe belden dize yayılır'],
   tuzakLehine:['Kuadriseps felçli ve patella refleksi kayıp olmasına rağmen KALÇA ADDÜKTÖRLERİ 5/5 TAM GÜÇLÜDÜR (n. obturatorius pelvis içinde farklı yoldan gider!)'],
   kilit:'Kalça addüksiyonu (N. obturatorius): Kuadriseps zayıf bir hastada kalça addüksiyonu da zayıfsa lezyon femoral sinirde değil L3 (veya L2–L4) kökündedir!'
  },
  testler:['femoral','ely','kemp','slump'],
  kavramlar:['lomber_radikulopati'],
  yapilar:['lomber_n_femoralis','kalca_rektus_femoris','kok_lomber','disk_lomber']
 },
 {
  id:'L4',kod:'L4',ekstremite:'alt',bolgeler:['lomber','diz','ayak'],
  disk:'L3–L4 posterolateral diski veya L4–L5 foraminal (uzak lateral) diski',
  kural:'L4 kökü hem femoral sinire (kuadriseps + safen duyu) hem derin peroneal sinire (tibialis anterior) lif verir — üst ve alt bacağı birleştiren köprüdür!',
  miyotom:'Ayak bileği dorsifleksiyonu (ISNCSCI anahtar miyotomu) ve diz ekstansiyonu',
  kaslar:['M. tibialis anterior (n. fibularis profundus, L4–L5)','M. quadriceps femoris (n. femoralis, L2–L4)','M. adductor magnus & longus (n. obturatorius, L2–L4)','M. tibialis posterior (n. tibialis, L4–L5)','M. gluteus medius & minimus, M. tensor fasciae latae (n. gluteus superior, L4–S1)'],
  dermatom:'Diz önünden tibia ön-iç (medial) yüzü boyunca medial malleol ve ayak iç kenarına inen şerit (n. saphenus alanı)',
  otonomNokta:'Medial malleol üzeri deri',
  refleks:'Patella (kuadriseps) refleksi (L4 ana refleksi!)',
  tarama:'Hastayı topukları üzerinde yürüt (tibialis anterior) ve patella refleksini karşı taraf ile kıyasla.',
  uyari:'Medial diz ve tibia iç yüz ağrısı sıklıkla pes anserinus bursiti veya medial gonartroz sanılır; patella refleksini vurmadan diz odasından hastayı çıkarma!',
  ayirici:{
   taklit:'N. saphenus tuzaklanması veya Medial Gonartroz / Menisküs',
   ortak:'Diz iç yüzünden iç malleole inen ağrı veya uyuşma',
   kokLehine:['Patella refleksinde asimetrik azalma','Topuk üzerinde yürümede (tibialis anterior) veya çömelip kalkmada (kuadriseps) güçsüzlük','Femoral sinir germe ve Kemp testi pozitif, pasif diz hareketleri ağrısız'],
   tuzakLehine:['Safen sinir hasarında (artroskopi/greft sonrası) yalnız medial bacakta duyu kaybı vardır; patella refleksi ve tüm kas güçleri normaldir','Gonartroz/menisküste eklem hattı hassasiyeti, efüzyon ve Thessaly/McMurray pozitiftir'],
   kilit:'Patella refleksi + Topuk yürüyüşü: Safen sinir saf duyusaldır; refleks kaybı ve dorsifleksiyon/ekstansiyon zayıflığı doğrudan L4 kökünü gösterir.'
  },
  testler:['femoral','slump','slr','thessaly'],
  kavramlar:['lomber_radikulopati','gonartroz'],
  yapilar:['lomber_n_femoralis','kok_lomber','disk_lomber']
 },
 {
  id:'L5',kod:'L5',ekstremite:'alt',bolgeler:['lomber','kalca','ayak'],
  disk:'L4–L5 posterolateral diski (lomber radikülopatinin EN SIK iki seviyesinden biri)',
  kural:'L4–L5 posterolateral disk hernisi tekal keseden yeni ayrılan L5 kökünü sıkıştırır; SLR (Lasègue) 30–70° arasında tipik olarak pozitiftir.',
  miyotom:'Başparmak uzun ekstansiyonu (ISNCSCI anahtar miyotomu), ayak dorsifleksiyonu, ayak İNVERSİYONU ve kalça ABDÜKSİYONU!',
  kaslar:['M. extensor hallucis longus — EHL (n. fibularis profundus, L5 en özgül kas!)','M. tibialis anterior (n. fibularis profundus, L4–L5)','M. extensor digitorum longus & brevis (n. fibularis profundus, L5–S1)','M. tibialis posterior (n. tibialis, L4–L5 — peroneal felçten ayırır!)','M. gluteus medius & minimus, M. tensor fasciae latae (n. gluteus superior, L4–S1 — Trendelenburg!)','Mm. fibulares longus & brevis (n. fibularis superficialis, L5–S1)','M. gluteus maximus (n. gluteus inferior, L5–S2)','Hamstringler: M. semitendinosus, M. semimembranosus, M. biceps femoris (n. ischiadicus, L5–S2)','M. flexor digitorum longus (n. tibialis, L5–S2)'],
  dermatom:'Bacak anterolateral yüzü, ayak sırtı tamamı ve 1.–2. parmak arası (1. dorsal web aralığı)',
  otonomNokta:'Ayak sırtı orta hattı ve 1. dorsal web aralığı (3. MTF eklem sırtı)',
  refleks:'Güvenilir rutin DTR yok (medial hamstring refleksi L5 asimetrisinde yardımcı olabilir; patella ve aşil NORMALDİR!)',
  tarama:'Topuk yürüyüşü + dirence karşı başparmağı tavana kaldırma (EHL) + ayak inversiyonu + tek ayak üstünde Trendelenburg kontrolü!',
  uyari:'Akut ilerleyici düşük ayak (MRC ≤ 3/5) cerrahi konsültasyon gerektiren motor defisittir; aynı seansta eyer duyusu ve mesane sorgusu zorunludur.',
  ayirici:{
   taklit:'Fibula Başı Peroneal Sinir Tuzaklanması (N. fibularis communis — bacak bacak üstüne atma / alçı / çömelme)',
   ortak:'Düşük ayak (stepaj yürüyüşü), EHL zayıflığı ve ayak sırtı / 1. web uyuşması',
   kokLehine:['AYAK İNVERSİYONU (M. tibialis posterior — tibial sinir dalı!) ZAYIFTIR','KALÇA ABDÜKSİYONU (M. gluteus medius — üst gluteal sinir!) ZAYIFTIR (Trendelenburg +)','Belden kalçaya inen siyatalji ve SLR / Çapraz SLR pozitif'],
   tuzakLehine:['Ayak dorsifleksiyonu ve EVERSİYONU (fibularis longus/brevis) zayıf ama AYAK İNVERSİYONU (tibialis posterior) 5/5 TAM GÜÇLÜDÜR!','Kalça abdüksiyonu sağlam, SLR negatif, fibula başı boynunda Tinel pozitif'],
   kilit:'M. tibialis posterior (Ayak İNVERSİYONU) + M. gluteus medius: İkisi de L5 miyotomudur ama peroneal sinirden beslenmez! İkisi zayıfsa L5 kökü, sağlamsa peroneal sinirdir.'
  },
  testler:['slr','capraz_slr','slump','trendelenburg'],
  kavramlar:['lomber_radikulopati','btas_trendelenburg'],
  yapilar:['ayak_tibialis_post','kalca_gluteus_medius','lomber_n_ischiadicus','kok_lomber','disk_lomber']
 },
 {
  id:'S1',kod:'S1',ekstremite:'alt',bolgeler:['lomber','kalca','ayak'],
  disk:'L5–S1 posterolateral diski (L5 ile birlikte en sık lomber radikülopati düzeyi)',
  kural:'L5–S1 posterolateral disk fıtığı S1 kökünü sıkıştırır; SLR ve Çapraz SLR (yüksek özgüllük!) tipik radiküler germe testleridir.',
  miyotom:'Ayak bileği plantar fleksiyonu (ISNCSCI anahtar miyotomu), ayak eversiyonu ve kalça ekstansiyonu',
  kaslar:['M. gastrocnemius & M. soleus — Triseps surae (n. tibialis, S1–S2)','Mm. fibulares longus & brevis (n. fibularis superficialis, L5–S1)','M. gluteus maximus (n. gluteus inferior, L5–S2)','Hamstringler: M. semitendinosus, M. semimembranosus, M. biceps femoris (n. ischiadicus, L5–S2)','M. flexor hallucis longus & M. flexor digitorum longus (n. tibialis, L5–S2)','M. gluteus medius & minimus, M. tensor fasciae latae (n. gluteus superior, L4–S1)','M. extensor digitorum brevis (n. fibularis profundus, L5–S1)','İntrinsik ayak kasları (n. plantaris medialis ve lateralis, S1–S3)'],
  dermatom:'Uyluk-baldır arka yüzü, dış malleol arkası, topuk dış yanı, ayak dış kenarı (5. parmak) ve ayak tabanı',
  otonomNokta:'Lateral malleol arkası / topuk dış kenarı ve 5. parmak dışı',
  refleks:'Aşil (kalkaneal) refleksi (S1 — klinik nörolojinin en sadık kök reflekslerinden biri!)',
  tarama:'Triseps surae çok güçlü olduğu için yatakta elle direnç vermek hafif S1 kaybını KAÇIRIR: hastaya tek ayak üstünde arka arkaya 5–10 kez parmak ucunda yükselme yaptır!',
  uyari:'Bilateral S1 ağrısı, iki yanlı aşil refleks kaybı ve idrar/gaita değişikliği büyük santral L5–S1 disk hernisine bağlı Kauda Ekuina başlangıcı olabilir!',
  ayirici:{
   taklit:'Tarsal Tünel Sendromu (N. tibialis bilek içi tuzağı) veya Aşil Tendon Rüptürü',
   ortak:'Ayak tabanında yanma/uyuşma veya parmak ucuna yükselememe',
   kokLehine:['AŞİL REFLEKSİ azalmış veya kaybolmuş','Ayak EVERSİYONU (fibularis kasları) ve kalça ekstansiyonu (gluteus maksimus) da zayıflamış','SLR (Lasègue) ve Slump testi belden topuğa elektrik gibi vurur'],
   tuzakLehine:['Tarsal tünelde yalnız ayak tabanı/parmaklarda yanıcı parestezi ve iç malleol arkasında Tinel vardır; AŞİL REFLEKSİ VE BALDIR GÜCÜ TAMDIR','Aşil rüptüründe Thompson sıkma testi pozitiftir (ayak plantar fleksiyona gitmez) ve duyu normaldir'],
   kilit:'Aşil refleksi + Tek ayak parmak ucu yükselme + Thompson: Tarsal tünelde aşil refleksi sağlamdır; aşil rüptüründe Thompson pozitiftir; S1 kökünde refleks söner ve SLR pozitiftir.'
  },
  testler:['slr','capraz_slr','slump','topuk_yukselme','thompson','tarsal_tinel'],
  kavramlar:['lomber_radikulopati','tarsal_tunel','asil_rupturu'],
  yapilar:['ayak_triseps_surae','ayak_akilles','ayak_n_tibialis','lomber_n_ischiadicus','kok_lomber']
 },
 {
  id:'S2_4',kod:'S2–S4',ekstremite:'alt',bolgeler:['lomber','si'],
  disk:'Büyük santral L4–L5 veya L5–S1 disk sekestrasyonu / kitle / kırık (Kauda Ekuina)',
  kural:'Omurilik erişkinde L1–L2 (konus medullaris) hizasında biter; bunun altındaki spinal kanalda L2–S4 kök demeti ("at kuyruğu" = kauda ekuina) yüzer.',
  miyotom:'Anal sfinkter istemli tonusu (S2–S4), pelvik taban, mesane detrüsör kasılması (parasempatik S2–S4) ve intrinsik ayak kasları (S2–S3)',
  kaslar:['M. sphincter ani externus & M. sphincter urethrae externus (n. pudendus, S2–S4)','M. bulbospongiosus & M. ischiocavernosus (n. pudendus, S2–S4)','M. levator ani & M. coccygeus (S3–S4)','Mesane detrüsörü (pelvik splanik parasempatikler, S2–S4)','İntrinsik ayak kasları (n. plantaris medialis ve lateralis, S1–S3)','M. gastrocnemius & M. soleus (n. tibialis, S1–S2)'],
  dermatom:'EYER BÖLGESİ (perianal bölge, perine, skrotum/labia ve uyluk en iç-arka şeridi)',
  otonomNokta:'Perianal deri halkası (S4–S5) ve uyluk arka-iç üst yüzü (S2–S3)',
  refleks:'Bulbokavernöz refleks (S2–S4) ve Anal göz kırpma ("anal wink") refleksi (S4–S5)',
  tarama:'HER bel/bacak ağrılı hastada sor: 1) İdrar başlatmada zorluk, tam boşaltamama veya taşma kaçırması? 2) Tuvalet kâğıdını/oturduğun yeri hissetmeme (eyer uyuşması)? 3) İki bacağa birden vuran ağrı/güçsüzlük?',
  uyari:'CERRAHİ ACİL (KIRMIZI BAYRAK!) — Kauda Ekuina Sendromu şüphesinde provokasyonla vakit kaybedilmez; ACİL lomber MRG ve nöroşirürji/omurga cerrahisi dekompresyonu kalıcı felç ve inkontinansı önler!',
  ayirici:{
   taklit:'Konus Medullaris Sendromu (T12–L1–L2 omurilik ucu lezyonu)',
   ortak:'Sfinkter kusuru, eyer bölgesi duyu kaybı ve alt ekstremite güçsüzlüğü',
   kokLehine:['KAUDA EKUİNA (Saf AMN — kökler): Asimetrik bacak ağrısı/güçsüzlüğü ön planda, DTR’ler (patella/aşil) KAYIP, flask paralizi, Babinski NEGATİF','Sfinkter kusuru ağrıdan biraz daha geç veya asimetrik başlayabilir'],
   tuzakLehine:['KONUS MEDULLARİS (Omurilik ucu — ÜMN + AMN mikst): Ani, SİMETRİK ve ERKEN mesane/bağırsak/seksüel kusur; bel ağrısı hafif, patella korunurken aşil kaybolabilir ve BABİNSKİ POZİTİF olabilir!'],
   kilit:'Simetri + Babinski: Kauda Ekuina saf periferik KÖK (AMN) tablosudur — asimetrik, gevşek, arefleksik ve Babinski negatiftir; Konus ise kord ucu olduğu için simetrik erken sfinkter ve Babinski (+) verebilir.'
  },
  testler:['slr','capraz_slr'],
  kavramlar:['kauda_ekuina','kirmizi_bayrak','lomber_radikulopati'],
  yapilar:['dura_lomber','kok_lomber','disk_lomber']
 }
];

// ---- Periferik Sinir & Pleksus Tuzak Atlası (Üst + Alt Ekstremite) ----
export const SINIR_TUZAK=[
 {
  id:'axillaris',ekstremite:'ust',ad:'N. axillaris',kok:'C5–C6 (Posterior kord)',
  tuzak:'Anterior omuz çıkığı, humerus cerrahi boyun kırığı veya kuadrangüler aralık',
  motor:'M. deltoideus (omuz abdüksiyonu 15–90°) ve M. teres minor (dış rotasyon)',
  korunan:'Biseps, brakioradialis, supraspinatus ve romboidler TAM güçlüdür; DTR normaldir.',
  duyu:'Deltoid üzeri küçük yuvarlak "alay rozeti / aşı yeri" alanı',
  ayir:'C5 radikülopatide biseps refleksi azalır, supraspinatus ve romboidler de zayıflar.',
  testler:['app','er','jobe'],kavramlar:['anterior_instabilite','servikal_radikulopati'],yapilar:['n_axillaris','deltoid_orta','teres_minor']
 },
 {
  id:'erb',ekstremite:'ust',ad:'Üst Trunkus (Erb-Duchenne)',kok:'C5–C6 birleşimi',
  tuzak:'Baş-omuz açısının zorla açılması (doğum, motosiklet düşmesi) veya akut brakiyal nörit',
  motor:'Deltoid, supraspinatus, infraspinatus, biseps, brakioradialis → "Bahşiş bekleyen garson eli" (kol içe dönük, önkol pronasyonda, dirsek düz)',
  korunan:'El içi kavrama ve parmak hareketleri (C8–T1) tamamen sağlamdır; serratus anterior ve romboidler korunmuşsa lezyon kökün distalinde (trunkusta) demektir!',
  duyu:'Omuz dış yüzünden başparmağa inen C5–C6 dış şeridi',
  ayir:'Kanat skapula (uzun torasik sinir, C5–C7 kök) varsa lezyon trunkusta değil çok erken KÖK/avülsiyon düzeyindedir!',
  testler:['ultt','spurling'],kavramlar:['servikal_radikulopati'],yapilar:['pleksus','deltoid_orta','biseps_uzun']
 },
 {
  id:'radialis',ekstremite:'ust',ad:'N. radialis (Spiral oluk vs PIN)',kok:'C5–T1 (Posterior kord)',
  tuzak:'1) Humerus spiral oluğu ("Cumartesi gecesi / kırık") · 2) Supinator tünel / Frohse arkı (PIN)',
  motor:'Spiral oluk: Düşük el (bilek + parmak MKF ekstansiyonu ve brakioradialis kayıp) · PIN: Yalnız parmak MKF ekstansiyonu ("düşük parmak"), bilek radial deviasyonla kalkar (ECRL sağlam!)',
  korunan:'Spiral olukta triseps uzun başı çoğu kez korunur (dalını daha yukarıda verir); PIN sendromunda DUYU %100 NORMALDİR!',
  duyu:'Yalnız el sırtı radial yarısı ve 1. dorsal web aralığı (PIN’de duyu kaybı yok)',
  ayir:'C7 kökünde triseps + bilek fleksörü (FCR, median sinir!) birlikte zayıflar ve orta parmak palmar yüzü uyuşur.',
  testler:['cozen','maudsley','ultt'],kavramlar:['radyal_tunel','lateral_epikondilit'],yapilar:['triseps_uzun']
 },
 {
  id:'medianus',ekstremite:'ust',ad:'N. medianus (Karpal Tünel vs AİN)',kok:'C6–T1 (Lateral + Medial kord)',
  tuzak:'1) Karpal tünel (fleksör retinakulum altı) · 2) Önkol AİN (anterior interosseöz dal)',
  motor:'Karpal tünel: M. abductor pollicis brevis & opponens (tenar atrofi) · AİN: FPL + FDP2 + Pronator quadratus → "OK" işareti yapamaz, uçlar düz basar ("çimdik yerine mandal")',
  korunan:'Karpal tünelde TENAR DERİ DUYUSU ve FPL korunur · AİN saf motor daldır, HİÇ DUYU KAYBI YOKTUR!',
  duyu:'Karpal tünel: Başparmak, işaret, orta ve yüzük parmağı radial yarısı (palmar yüz ve tırnak yatakları)',
  ayir:'C6 kökünde bilek ekstansiyonu + brakioradialis refleksi bozulur ve tenar/önkol derisi de uyuşur.',
  testler:['phalen','karpal_tinel','durkan'],kavramlar:['karpal_tunel','servikal_radikulopati'],yapilar:['n_medianus','el_fpl']
 },
 {
  id:'ulnaris',ekstremite:'ust',ad:'N. ulnaris (Kubital Tünel vs Guyon)',kok:'C8–T1 (Medial kord)',
  tuzak:'1) Dirsek kubital tünel (medial epikondil arkası) · 2) Bilek Guyon kanalı (bisiklet gidonu)',
  motor:'İnterosseözler (parmak açma), 4–5. lumbrikaller ("ulnar pençe el") ve M. adductor pollicis (Froment belirtisi +)',
  korunan:'Başparmak FPL (median) sağlamdır! Guyon kanalında EL SIRTI ulnar duyusu KORUNUR (dorsal kutanöz dal bilekten 5 cm önce ayrılır!).',
  duyu:'5. parmak ve 4. parmağın ulnar yarısı (4. parmak ortadan ikiye bölünür); önkol iç yüzü KORUNUR',
  ayir:'C8–T1 kök/TOS tablosunda FPL + tenar APB de zayıflar ve önkol iç yüzü (T1) uyuşur.',
  testler:['kubital_tinel','dirsek_fleksiyon','froment'],kavramlar:['kubital_tunel','ulnar_motor_froment'],yapilar:['el_n_ulnaris','el_add_pollicis']
 },
 {
  id:'tos_klumpke',ekstremite:'ust',ad:'Alt Trunkus / Nörojenik TOS',kok:'C8–T1 (Skalen üçgen / 1. kaburga)',
  tuzak:'Servikal kot veya fibröz bant üzerinde C8–T1 alt trunkusun gerilmesi',
  motor:'Gilliatt-Sumner eli: Hem tenar (APB — median) hem hipotenar/interosseöz (ulnar) kaslarda belirgin erime',
  korunan:'Omuz ve dirsek hareketleri, biseps/triseps refleksleri korunur.',
  duyu:'5. parmak ve ÖNKOL MEDİAL YÜZÜ (n. cutaneus antebrachii medialis)',
  ayir:'Tek başına ne karpal tünele ne kubital tünele sığar: tenar erime (median) + ulnar/önkol iç uyuşma kombinasyonu alt trunkus imzasıdır!',
  testler:['roos','adson','ultt'],kavramlar:['torasik_cikis'],yapilar:['pleksus','kot1','skalen_on']
 },
 {
  id:'meralgia',ekstremite:'alt',ad:'N. cutaneus femoris lateralis',kok:'L2–L3 (Saf duyusal sinir!)',
  tuzak:'İnguinal ligaman altı / SİAS hemen mediali (dar kemer, obezite, gebelik, yüzüstü yatış)',
  motor:'MOTOR LİFİ YOKTUR — kalça fleksiyonu, ekstansiyonu ve kuadriseps %100 tam güçlüdür!',
  korunan:'Tüm kas güçleri ve patella refleksi tamamen normaldir.',
  duyu:'Uyluk anterolateral yüzünde avuç içi/raket biçimli yanıcı, karıncalanmalı uyuşma (dizin altına İNMEZ!)',
  ayir:'Kas zayıflığı, patella refleks kaybı veya diz altına inen uyuşma varsa meralgia paresthetica değildir → L2–L4 kök ara!',
  testler:['femoral','thomas'],kavramlar:['lomber_radikulopati'],yapilar:['kok_lomber']
 },
 {
  id:'femoralis',ekstremite:'alt',ad:'N. femoralis',kok:'L2–L4 (Lomber pleksus posterior dallar)',
  tuzak:'İliopsoas komşuluğu (retroperitoneal hematom), pelvik cerrahi ekartörü veya kasık kateterizasyonu',
  motor:'M. quadriceps femoris (diz ekstansiyon kaybı, merdiven inerken boşalma) ± iliopsoas (lezyon pelviste yüksekse)',
  korunan:'KALÇA ADDÜKSİYONU (n. obturatorius, L2–L4!) ve ayak bileği dorsifleksiyonu (tibialis anterior, L4) TAM SAĞLAMDIR!',
  duyu:'Ön uyluk ve medial bacak/iç malleol (n. saphenus dalı)',
  ayir:'L3–L4 radikülopatide kalça addüktörleri (obturator sinir) veya tibialis anterior da birlikte etkilenir.',
  testler:['femoral','ely'],kavramlar:['lomber_radikulopati'],yapilar:['lomber_n_femoralis','kalca_iliopsoas']
 },
 {
  id:'fibularis',ekstremite:'alt',ad:'N. fibularis (peroneus) communis',kok:'L4–S2 (Siyatik sinir lateral dalı)',
  tuzak:'Fibula başı ve boynu (yüzeyel kemik tünel: bacak bacak üstüne atma, sıkı alçı, uzun çömelme, hızlı kilo kaybı)',
  motor:'DÜŞÜK AYAK: M. tibialis anterior, EHL (derin dal) ve Mm. fibulares (yüzeyel dal → ayak eversiyonu zayıf)',
  korunan:'AYAK İNVERSİYONU (M. tibialis posterior — tibial sinir!) ve KALÇA ABDÜKSİYONU (M. gluteus medius) 5/5 TAM GÜÇLÜDÜR; aşil refleksi sağlamdır!',
  duyu:'Bacak dış-ön yüzü, ayak sırtı ve 1. dorsal web aralığı (derin dal)',
  ayir:'L5 radikülopatisinden ayıran altın muayene: Ayak İNVERSİYONU! İnversiyon zayıfsa L5 kökü (veya siyatik gövde), inversiyon sağlamsa peroneal sinirdir.',
  testler:['slr','trendelenburg'],kavramlar:['lomber_radikulopati'],yapilar:['ayak_tibialis_post','lomber_n_ischiadicus']
 },
 {
  id:'tibialis',ekstremite:'alt',ad:'N. tibialis (Tarsal Tünel)',kok:'L4–S3 (Siyatik sinir medial dalı)',
  tuzak:'Medial malleol arkası fleksör retinakulum altı (tarsal tünel: pes planovalgus, kırık kallusu, ganglion)',
  motor:'Ayak intrinsik kasları (parmak abdüktör/fleksörleri); baldır gastroknemius-soleus dalları tünelden ÇOK ÖNCE ayrıldığı için korunur!',
  korunan:'AŞİL REFLEKSİ ve tek ayak parmak ucu yükselme (gastroknemius-soleus) TAMAMEN NORMALDİR; topuk duyusu (kalkaneal dal yüksek ayrılırsa) korunabilir.',
  duyu:'Ayak tabanında (medial/lateral plantar dallar) ayakta durmakla ve gece artan yanıcı ağrı-uyuşma',
  ayir:'S1 radikülopatide aşil refleksi azalır, parmak ucuna yükselme zayıflar ve SLR belden topuğa vurur.',
  testler:['tarsal_tinel','topuk_yukselme','windlass','mulder'],kavramlar:['tarsal_tunel','plantar_fasiit','morton_noromasi'],yapilar:['ayak_n_tibialis','ayak_retinakulum','ayak_triseps_surae']
 }
];

// ---- İstasyon 2: "Lezyon Nerede?" Nöro-Anatomik Seviye Simülatörü ----
export const NORAL_YOL=[
 {id:'korteks',ad:'1. Serebral Korteks & İç Kapsül',tur:'ÜMN (Supratentoryal)',kisa:'Korteks / İç Kapsül'},
 {id:'servikal_kord',ad:'2. Servikal / Torakal Omurilik',tur:'Bası düzeyinde AMN + Altında ÜMN',kisa:'Omurilik (Miyelopati)'},
 {id:'konus',ad:'3. Konus Medullaris (L1–L2)',tur:'ÜMN + AMN Mikst · Erken Sfinkter',kisa:'Konus Medullaris'},
 {id:'on_boynuz',ad:'4. Ön Boynuz (Motor Nöron)',tur:'Saf Motor (ÜMN + AMN birlikte, Duyu Normal)',kisa:'Ön Boynuz / MNH'},
 {id:'kauda',ad:'5. Kauda Ekuina (L2 Altı Kök Demeti)',tur:'Çoklu Kök AMN · Acil Eyer + Sfinkter',kisa:'Kauda Ekuina (ACİL)'},
 {id:'kok',ad:'6. Spinal Sinir Kökü (Radikülopati)',tur:'Segmental AMN (Miyotom + Dermatom)',kisa:'Spinal Kök'},
 {id:'periferik',ad:'7. Pleksus / Periferik Sinir',tur:'Tuzak / Polinöropati (AMN)',kisa:'Periferik Sinir'},
 {id:'kas',ad:'8. Kas / Nöromüsküler Kavşak',tur:'Proksimal Miyopati / Kavşak (Duyu & DTR Korunur)',kisa:'Kas / Kavşak'}
];

export const SEVIYE_PRESET=[
 {
  id:'inme',hedef:'korteks',ad:'Kronik Kapsüler İnme (Hemiparezi)',etiket:'Klasik ÜMN',
  bulgu:{tonus:'spastik',dtr:'hiper',patolojik:'pozitif',dagilim:'hemi',duyu:'hemi',ozel:'yok'},
  ozet:'Karşı beden yarısında piramidal patern güçsüzlük (üstte ekstansörler, altta fleksörler daha zayıf), hıza bağımlı spastisite, hiperrefleksi ve Babinski (+).',
  neden:'Kortikospinal (piramidal) ve retikülospinal inen baskılayıcı yollar kesildiği için omurilik germe refleksi arkı serbest kalır; ön boynuz sağlam olduğu için erken atrofi ve fasikülasyon görülmez.',
  tuzak:'Yüzün alt yarısı da tutuluyorsa lezyon beyin sapı/pons üstündedir; konuşma (afazi) veya ihmal (neglect) eşlik ediyorsa kortikal düzeyi işaret eder.'
 },
 {
  id:'sok',hedef:'servikal_kord',ad:'Akut Spinal Şok / Akut İnme (İlk Günler)',etiket:'ÜMN ama Gevşek!',
  bulgu:{tonus:'flask',dtr:'kayip',patolojik:'yok',dagilim:'seviye',duyu:'seviye',ozel:'sfinkter'},
  ozet:'Lezyon ÜST MOTOR NÖRONDA olmasına rağmen ilk saatler/günlerde uzuvlar gevşek (hipotonik) ve DTR’ler sönüktür; gövdede keskin duyu seviyesi ve glob vezikale vardır.',
  neden:'Supraspinal kolaylaştırıcı uyarıların ani kesilmesiyle spinal nöronlar geçici olarak uyarılabilme yetisini kaybeder ("spinal/serebral şok"); haftalar içinde spastisite ve Babinski (+) gelişir.',
  tuzak:'KLİNİK TUZAK: "Flask + Arefleksi = Kesin AMN" ezberi akut dönemde yanlıştır! Gövdede yatay duyu seviyesi veya hemiparezi varsa akut ÜMN şok evresindesin!'
 },
 {
  id:'miyelopati',hedef:'servikal_kord',ad:'Servikal Spondilotik Miyelopati (C5–C6)',etiket:'Kolda AMN + Bacakta ÜMN',
  bulgu:{tonus:'spastik',dtr:'mikst',patolojik:'pozitif',dagilim:'seviye',duyu:'eldiven_kord',ozel:'yuruyus'},
  ozet:'Ellerde beceriksizlik (düğme ilikleyememe), C5–C6 düzeyinde biseps/brakioradialis refleksi AZALMIŞ iken altında triseps/patella HİPERAKTİF ("ters radyal refleks"), Hoffmann (+), Babinski (+) ve geniş tabanlı spastik-ataksik yürüyüş.',
  neden:'C5–C6’daki bası, o segmentin ön boynuzunu/kökünü ezerek lokal AMN bulgusu yapar; aynı noktadan geçen inen kortikospinal yolları ezdiği için C7 ve bacaklarda ÜMN bulgusu üretir!',
  tuzak:'İki elde uyuşma olan yaşlı hastaya "bilateral karpal tünel" tanısı koymadan önce mutlaka Hoffmann bak ve yürüyüşünü izle! Miyelopatide boyun manipülasyonu/sert traksiyon KONTRENDİKEDİR!'
 },
 {
  id:'konus',hedef:'konus',ad:'Konus Medullaris Sendromu (L1–L2)',etiket:'Mikst ÜMN + AMN',
  bulgu:{tonus:'mikst',dtr:'mikst',patolojik:'pozitif',dagilim:'bilateral_alt',duyu:'eyer',ozel:'sfinkter'},
  ozet:'Ani başlangıçlı, SİMETRİK eyer bölgesi uyuşması, çok ERKEN mesane/bağırsak/ereksiyon kusuru; bel ağrısı hafif, patella refleksi korunurken aşil kaybolabilir ve Babinski (+) eşlik edebilir.',
  neden:'L1–L2 omurilik son ucu (konus) hem sakral segment hücre gövdelerini hem de son kortikospinal lifleri barındırdığından ÜMN (Babinski +) ve AMN bulguları tek tabloda karışır.',
  tuzak:'Kauda Ekuina ile ayırıcı tanı akademiktir ama yaklaşım ikisinde de aynıdır: ACİL lomber/torakolomber MRG!'
 },
 {
  id:'kauda',hedef:'kauda',ad:'Kauda Ekuina Sendromu (L2 Altı Kökler)',etiket:'CERRAHİ ACİL · Saf AMN',
  bulgu:{tonus:'flask',dtr:'kayip',patolojik:'yok',dagilim:'asimetrik_alt',duyu:'eyer',ozel:'sfinkter'},
  ozet:'Şiddetli bel ve iki bacağa yayılan asimetrik siyatalji, asimetrik gevşek (flask) paraparezi/düşük ayak, patella/aşil refleks kaybı, Babinski NEGATİF, eyer hipoestezisi ve idrar retansiyonu/taşma inkontinansı.',
  neden:'Omurilik L1–L2’de bittiği için L2 altındaki spinal kanalda yalnızca periferik sinir KÖKLERİ vardır; bu nedenle tablo %100 ALT MOTOR NÖRON (gevşek, arefleksik) karakterindedir.',
  tuzak:'İdrar kaçırmadan ÖNCEKİ evre ağrısız mesane doluluğu ve idrar başlatma güçlüğüdür ("CES-incomplete"); bu pencerede acil dekompresyon sfinkteri kurtarır!'
 },
 {
  id:'radikulopati',hedef:'kok',ad:'Tek Kök Radikülopatisi (Örn. C7 veya L5/S1)',etiket:'Segmental AMN',
  bulgu:{tonus:'normal',dtr:'kayip',patolojik:'yok',dagilim:'miyotom',duyu:'dermatom',ozel:'yok'},
  ozet:'Boyun veya belden ekstremiteye yayılan elektrikleyici ağrı; TEK dermatomda duyu azalması, aynı kökün FARKLI periferik sinirlere dağılan kaslarında (miyotom) zayıflık ve ilgili tek DTR’de sönme.',
  neden:'İntervertebral foramende spinal kök basısı hem afferent Ia/duyu liflerini (ağrı, dermatomal hipoestezi, refleks arkı kesintisi) hem efferent motor aksonları etkiler.',
  tuzak:'Tek bir periferik sinirle açıklanamayan iki kas aynı anda zayıfsa (ör. L5’te hem tibialis anterior hem gluteus medius) lezyon periferde değil KÖKTEDİR!'
 },
 {
  id:'mnh',hedef:'on_boynuz',ad:'Ön Boynuz / Motor Nöron Paterni',etiket:'ÜMN + AMN · Duyu TAM!',
  bulgu:{tonus:'spastik',dtr:'hiper',patolojik:'pozitif',dagilim:'asimetrik_saf',duyu:'normal',ozel:'fasikulasyon'},
  ozet:'Ağrısız ilerleyici asimetrik güçsüzlük, belirgin kas erimesi (atrofi) ve dilde/ekstremitede FASİKÜLASYONLAR (AMN) ile AYNI uzuvda canlı DTR, spastisite ve Babinski/Hoffmann (+) (ÜMN) — DUYU VE SFİNKTER TAMAMEN NORMAL!',
  neden:'Hem kortikal üst motor nöronların hem de omurilik ön boynuz / bulber alt motor nöronların seçici tutulumu; duyusal yollar korunduğu için ağrı ve uyuşma yoktur.',
  tuzak:'Atrofik/zayıf bir elde reflekslerin sönük değil aksine ÇOK CANLI olması, servikal miyelopati dışlandıktan sonra motor nöron hastalığının en çarpıcı yatak başı ipucudur!'
 },
 {
  id:'miyopati',hedef:'kas',ad:'Proksimal Miyopati vs Polinöropati',etiket:'Kas vs Distal Sinir',
  bulgu:{tonus:'normal',dtr:'normal',patolojik:'yok',dagilim:'proksimal',duyu:'normal',ozel:'yok'},
  ozet:'Miyopatide merdiven çıkma, sandalyeden kalkma ve saç taramada SİMETRİK PROKSİMAL güçsüzlük vardır; duyu tamamen normaldir ve DTR’ler kas tamamen eriyene dek korunur.',
  neden:'Birincil sorun kas lifindedir; sinir iletimi ve refleks yayı sağlamdır. Buna karşılık aksonal polinöropatide en uzun aksonlar önce bozulduğu için ELDİVEN-ÇORAP uyuşma, aşil refleks kaybı ve DİSTAL güçsüzlük görülür.',
  tuzak:'Yaşlı hastada omuz+kalça kuşağı ağrısı sabah tutukluğuyla baskınsa ama gerçek kas gücü tamsa polimiyaljia romatikayı; ağrısız gerçek güç kaybı ve CK yüksekliği varsa inflamatuvar miyopatiyi düşün.'
 }
];

// ---- İstasyon 3: MRC Kas Gücü (0–5) ve Biyomekanik Pozisyonlama ----
export const MRC_DETAY=[
 {derece:'0',baslik:'Kasılma Yok',oran:0,yercekimi:'Elenmiş pozisyonda test et',direnci:'Yok',
  klinik:'İstemli hareket girişiminde ne gözle görülür eklem hareketi ne de tendon/kas karnında palpe edilen titreme vardır.',
  pozisyon:'Muayene eden parmaklarını tendonun ve kas karnının üzerine koyar; hastadan hareketi hayal edip tüm gücüyle denemesini ister.',
  fonksiyon:'Tam paralizi (pleji). Fonksiyonel stabilite için ortez/askı ve eklem koruma gerekir.'},
 {derece:'1',baslik:'Kıpırtı ( İz / Eser Kasılma )',oran:12,yercekimi:'Elenmiş yatay düzlem',direnci:'Yok',
  klinik:'Kas karnında veya tendonunda gözle görülür / parmakla hissedilir kasılma (titreme) vardır, ancak eklem açısı HİÇ değişmez.',
  pozisyon:'Eklem yerçekimi elenmiş pozisyonda gevşek desteklenir (ör. önkol masada, bacak yan yatışta kaygan zeminde).',
  fonksiyon:'Reinnervasyonun veya inme sonrası uyanışın ilk müjdecisi! Aktif-yardımlı egzersiz ve EMG biyofeedback penceresidir.'},
 {derece:'2',baslik:'Yerçekimi Elenince Tam EHA',oran:34,yercekimi:'YERÇEKİMİ ELENMİŞ (Yatay düzlem)',direnci:'Yok',
  klinik:'Kas, uzvun kendi ağırlığını yerçekimine karşı kaldıramaz; ancak uzuv yerçekimine paralel (yatay) düzleme alındığında pasif açıklığın tamamını kateder.',
  pozisyon:'ÖRNEKLER: Omuz abdüksiyonu → Sırtüstü yatarak kolu yatakta yana kaydırma · Kuadriseps → Yan yatışta üst bacağı destekleyip diz açma · Tibialis anterior → Yan yatışta ayak dorsifleksiyonu.',
  fonksiyon:'2 ile 3 arasındaki eşik günlük yaşamda bağımsızlık çizgisidir (kaşığı ağza götürme, yürürken ayağı yerden kesme).'},
 {derece:'3',baslik:'Yerçekimine Karşı Tam EHA',oran:58,yercekimi:'YERÇEKİMİNE KARŞI (Dikey düzlem)',direnci:'0 (En ufak dirençte düşer)',
  klinik:'Uzuv kendi ağırlığını yerçekimine karşı mevcut pasif eklem açıklığının SONUNA kadar kaldırır, fakat hekimin tek parmak direncine bile dayanamaz.',
  pozisyon:'Hasta oturur veya ayakta (kuadriseps, deltoid, biseps) ya da yüzüstü (gluteus maksimus, hamstring) yerçekimine dik hareket yapar.',
  fonksiyon:'Klinik mihenk taşı: MRC 3 "nesnel" bir fizik eşiğidir (4 ile 5 subjektifken, yerçekimini yenip yenememek tartışmasızdır!).'},
 {derece:'4',baslik:'Orta Dirence Karşı Koyar (4− / 4 / 4+)',oran:80,yercekimi:'Yerçekimine karşı tam EHA',direnci:'Hafif (4−) · Orta (4) · Güçlü ama kırılabilir (4+)',
  klinik:'Tam hareket açıklığını yerçekimine karşı tamamlar ve hekimin uyguladığı orta düzey dirence karşı koyar; ancak sağlam karşı taraftan daha erken "kırılır".',
  pozisyon:'Proksimal eklemi mutlaka sabitle (stabilize et), direnci hareketin sonunda veya orta menzilinde (izometrik "tut, beni yenme!") uzun kaldıraç kolundan uygula.',
  fonksiyon:'Hafif radikülopatilerin çoğu MRC 4 düzeyindedir! Özellikle gastroknemius ve kuadriseps gibi dev kaslarda elle MRC 5 sanılan kas, tek ayak çömelme/parmak ucu testinde 4 olduğunu ele verir.'},
 {derece:'5',baslik:'Tam Normal Güç',oran:100,yercekimi:'Yerçekimine karşı tam EHA',direnci:'Maksimum fizyolojik dirence tam dayanır',
  klinik:'Yaş, cinsiyet ve hastanın sağlam karşı ekstremitesiyle kıyaslandığında maksimum dirence karşı kırılmadan tam güç üretir.',
  pozisyon:'Daima SAĞLAM taraftan başla ki hastanın bazal fizyolojik gücünü kalibre et ve hareketi öğret.',
  fonksiyon:'Dikkat: Ağrı nedeniyle hastanın birden gücü bırakması ("dişli bırakma / give-way weakness") gerçek nörolojik felç değildir; notta "ağrı inhibisyonlu" olarak belirtilmelidir!'}
];

// ---- İstasyon 4: Tonus Tipleri & Modifiye Ashworth (0 – 4) ----
export const TONUS_DETAY=[
 {
  id:'spastisite',ad:'Spastisite (Çakı Fenomeni)',yolak:'Üst Motor Nöron (Piramidal / Kortikospinal + Retikülospinal)',
  hizBagimli:true,yon:'Tek yönlü baskın (üstte fleksörler/pronatorlar, altta ekstansörler/plantar fleksörler = Wernicke-Mann postürü)',
  mekanizma:'Germe refleksinin HIZA BAĞIMLI aşırı uyarılabilirliği: yavaş pasif harekette eklem rahat açılırken, hızlı germede belirli bir yakalama açısında (Tardieu R1) ani direnç doğar, devam edilirse Golgi tendon organı aracılığıyla çakı gibi gevşeyebilir.',
  yavasEgrisi:'M24 156 Q160 152 326 138',
  hizliEgrisi:'M24 156 L124 148 L158 42 L212 88 Q272 104 326 98',
  ipucu:'Yavaş gerdiğinde tam açılıyor (R2 = tam), hızlı gerdiğinde erken kilitleniyorsa (R1 << R2) bu DİNAMİK SPASTİSİTEDİR (germe, ortez ve botulinum toksinine çok iyi yanıt verir!).'
 },
 {
  id:'rijidite',ad:'Rijidite (Kurşun Boru / Dişli Çark)',yolak:'Ekstrapiramidal Sistem (Bazal Ganglionlar — Parkinsonizm)',
  hizBagimli:false,yon:'İki yönlü (hem agonist hem antagonist: hem fleksiyonda hem ekstansiyonda eşit direnç)',
  mekanizma:'HIZDAN BAĞIMSIZ tonus artışı: eklemi çok yavaş da hareket ettirsen hızlı da hareket ettirsen kurşun boru büküyormuş gibi sabit direnç hissedilir; üzerine istirahat tremoru binerse "dişli çark" takılması oluşur.',
  yavasEgrisi:'M24 92 L70 86 L95 96 L122 85 L150 95 L182 84 L215 95 L250 85 L286 95 L326 86',
  hizliEgrisi:'M24 88 L70 82 L95 92 L122 81 L150 91 L182 80 L215 91 L250 81 L286 91 L326 82',
  ipucu:'Froment güçlendirme manevrası: Hastaya karşı eliyle havada daire çizdirirken muayene ettiğin bilekteki rijidite ve dişli çark belirginleşir.'
 },
 {
  id:'hipotoni',ad:'Hipotoni (Flask / Gevşek Tonus)',yolak:'Alt Motor Nöron · Serebellum · Akut Spinal/Serebral Şok',
  hizBagimli:false,yon:'Her yönde azalmış pasif direnç ve aşırı eklem salınımı (sarkaç refleks)',
  mekanizma:'Refleks yayının kesilmesi (kök, pleksus, periferik sinir, ön boynuz) veya akut ÜMN şok evresinde motor nöron havuzunun uyarılabilirliğinin düşmesi.',
  yavasEgrisi:'M24 166 Q175 168 326 162',
  hizliEgrisi:'M24 164 Q175 165 326 158',
  ipucu:'Hemiplejik flask omuzda (Brunnstrom Evre I) kas tonusu humerusu glenoidde tutamadığı için inferior glenohumeral subluksasyon gelişir — kolu ASLA elinden çekerek hastayı doğrultma!'
 },
 {
  id:'kontraktur',ad:'Sabit Yumuşak Doku Kontraktürü',yolak:'Biyomekanik / Non-nöral (Kapsül, tendon ve kas kısalması)',
  hizBagimli:false,yon:'Kısalmış dokunun gerildiği yönde sabit mekanik son nokta (R1 ≈ R2)',
  mekanizma:'Uzun süreli hareketsizlik veya tedavi edilmemiş spastisite sonrası sarkomer sayısının azalması ve kolajen çapraz bağlarının sertleşmesi.',
  yavasEgrisi:'M24 154 Q140 148 214 128 L236 28',
  hizliEgrisi:'M24 150 Q135 142 208 120 L232 28',
  ipucu:'Hem yavaş hem hızlı germede eklem AYNI açıda sertçe duruyorsa (R1 ≈ R2) sorun artık yalnız nöral ateşleme değil mekanik kontraktürdür (seri alçılama / cerrahi uzatma değerlendirilir).'
 }
];

export const ASHWORTH_DETAY=[
 {kod:'0',ad:'Normal Tonus',basAci:140,bitAci:140,renk:'#2f7a2a',
  tanim:'Pasif hareket boyunca kas tonusunda hiçbir artış yoktur.',
  fark:'Tam açıklık boyunca pürüzsüz, fizyolojik pasif hareket.'},
 {kod:'1',ad:'Son Anda Takılma (Catch & Release)',basAci:118,bitAci:140,renk:'#0d7480',
  tanim:'Pasif hareket açıklığının EN SONUNDA hafif bir takılma-bırakma (catch and release) veya son birkaç derecede minimal direnç.',
  fark:'1 vs 1+ AYRIMI: Derece 1’de takılma hareketin SONUNDA olur; orta menzilde direnç yoktur!'},
 {kod:'1+',ad:'Yarıdan Azında Minimal Direnç',basAci:78,bitAci:140,renk:'#5145c9',
  tanim:'Belirgin bir takılma (catch) ve ardından kalan hareket açıklığının YARISINDAN AZINDA (<%50 ROM) süren minimal direnç.',
  fark:'1 vs 1+ AYRIMI: 1+’da takılma daha erken yakalar ve bırakmak yerine ROM’un kalan yarısından azı boyunca hafifçe sürer!'},
 {kod:'2',ad:'Çoğunda Belirgin Artış · Kolay Hareket',basAci:25,bitAci:140,renk:'#d97706',
  tanim:'Hareket açıklığının ÇOĞUNDA (>%50 ROM) daha belirgin tonus artışı vardır, ancak etkilenen kısım hâlâ KOLAYCA hareket ettirilir.',
  fark:'1+ vs 2 AYRIMI: Derece 2’de direnç ROM’un yarısından fazlasını kaplar ama hekim eklemi zorlanmadan açar.'},
 {kod:'3',ad:'Pasif Hareket Zor',basAci:8,bitAci:132,renk:'#ff5a1f',
  tanim:'Kas tonusunda belirgin artış; pasif hareket baştan sona ZORDUR (hekim belirgin efor harcar).',
  fark:'Hijyen (avuç içi temizliği, perine bakımı) ve ortez giydirme güçleşmeye başlar.'},
 {kod:'4',ad:'Rijit (Kilitli Pozisyon)',basAci:0,bitAci:18,renk:'#c4377c',
  tanim:'Etkilenen kısım fleksiyon veya ekstansiyonda RİJİTTİR; pasif hareket neredeyse olanaksızdır.',
  fark:'Bu evrede nöral spastisiteye hemen daima sabit miyostatik kontraktür eşlik eder.'}
];

// ---- İstasyon 5: Brunnstrom Evreleri (I – VI), Sinerjiler & Refleksler ----
export const BRUNNSTROM_DETAY=[
 {evre:'I',ad:'Flask (Gevşeklik) Evresi',spastisite:5,
  klinik:'Akut inme hemen sonrası: hiçbir istemli hareket başlatılamaz, kas tonusu flasktır ve refleksler azalmıştır.',
  ustTest:'Kol gevşek düşer; glenohumeral alt subluksasyon riski en yüksektir.',
  altTest:'Bacak dış rotasyonda gevşek yatar; aktif kalça/diz/ayak kıpırtısı yoktur.',
  rehab:'Doğru yatak pozisyonlama, hemiplejik omuz koruma (koltuk altından veya elden ÇEKME!), pasif EHA ve erken mobilizasyon.'},
 {evre:'II',ad:'Spastisite Başlangıcı & Sinerji Filizi',spastisite:45,
  klinik:'Spastisite belirmeye başlar; hasta istemli olarak veya dirençli sağlam taraf hareketiyle ("ilişkili reaksiyonlar / Raimiste") temel sinerji halkalarının ilk kasılmalarını çıkarır.',
  ustTest:'Üst ekstremitede genellikle ilk beliren halka fleksör sinerji (özellikle dirsek fleksiyonu ve pektoral/skapular kasılma) tepkisidir.',
  altTest:'Alt ekstremitede ekstansör sinerji (kuadriseps + plantar fleksiyon) ilk tonus artışını gösterir.',
  rehab:'Duyusal fasilitasyon (tapping, fırçalama, ağırlık aktarma) ile istemli ateşlemeyi başlatma; aşırı eforla patolojik ilişkili reaksiyonları azdırmaktan kaçınma.'},
 {evre:'III',ad:'İstemli Sinerji Kontrolü · Spastisite ZİRVEDE',spastisite:100,
  klinik:'Spastisite en yüksek düzeyine ulaşır! Hasta hareketi İSTEMLİ başlatır ama yalnızca KALIPLAŞMIŞ KİTLE SİNERJİSİ içinde yapabilir; tek bir eklemi diğerlerinden bağımsız oynatamaz.',
  ustTest:'Elini ağzına götürmek istediğinde omuz abdüksiyona, skapula yukarı, dirsek tam fleksiyona ve önkol supinasyona BİRLİKTE kilitlenir (Fleksör Sinerji).',
  altTest:'Ayakta dururken kalça-diz ekstansiyonu + ayak plantar fleksiyon-inversiyonu kitle halinde kasılır (oraklayarak yürüme temeli!).',
  rehab:'Spastisiteyi yönetme, gövde kontrolü ve sinerjiyi kıracak zıt kombinasyonlara (Evre IV köprü hareketlerine) zemin hazırlama.'},
 {evre:'IV',ad:'Sinerjiden Çözülme Başlar · Spastisite Azalır',spastisite:68,
  klinik:'Spastisite gerilemeye başlar; hasta fleksör ve ekstansör sinerjilerin bileşenlerini karıştıran ilk SİNERJİ DIŞI hareketleri başarır.',
  ustTest:'KLASİK 3 YATAK BAŞI TESTİ: 1) Eli bel arkasına (sakruma) götürme · 2) Dirsek TAM DÜZKEN omuzu 90° öne fleksiyona kaldırma · 3) Dirsek 90° gövde yanındayken önkol pronasyon-supinasyonu!',
  altTest:'KLASİK 2 TEST: 1) Otururken ayağı oturduğu sandalyenin altına geriye kaydırma (diz >90° fleksiyon) · 2) Otururken topuğu yerden kaldırmadan ayak bileği dorsifleksiyonu!',
  rehab:'Görev odaklı (task-specific) uzanma, kavrama-bırakma ve yürüme fazı ayrıştırma eğitimi için altın plastisite dönemi!'},
 {evre:'V',ad:'Bağımsız Karmaşık Kombinasyonlar',spastisite:34,
  klinik:'Sinerji kalıpları üzerindeki hakimiyet kaybolur; spastisite hafiftir, daha zorlu ve çok eklemli ayrışmış hareketler yapılır.',
  ustTest:'1) Dirsek tam düz ve önkol pronasyondayken kolu yana 90° abdüksiyona kaldırma · 2) Kolu baş üstüne (180° tam fleksiyon) kaldırma · 3) Silindirik/küresel kavrama ve istemli parmak açma.',
  altTest:'1) Ayakta (kalça ekstansiyondayken!) izole diz fleksiyonu · 2) Ayakta diz düzken topuk yerde izole ayak bileği dorsifleksiyonu!',
  rehab:'İnce el becerisi, kısıtlayıcı-zorunlu hareket tedavisi (CIMT), ikili görev (dual-task) ve hız-endurans çalışmaları.'},
 {evre:'VI',ad:'İzole Eklem Hareketi & Normale Yakın Koordinasyon',spastisite:10,
  klinik:'Spastisite kaybolmuştur (yalnız çok hızlı ardışık hareketlerde hafif beceriksizlik kalabilir); tek tek parmak hareketleri ve hızlı yön değiştirmeler normale yakındır.',
  ustTest:'Bireysel parmak opozisyonu (başparmağı sırayla 2–3–4–5. parmaklara hızlıca değdirme), düğme ilikleme ve yazı yazma.',
  altTest:'Normal topuk-parmak yürüyüş ritmi, merdiven inip çıkma ve hızlı adım temposu.',
  rehab:'Mesleğe/spora dönüş, ince motor hız, çeviklik ve düşme önleme.'}
];

export const SINERJI_TABLO=[
 ['Üst Ekstremite Fleksör Sinerjisi (Baskın!)','Skapula retraksiyon/elevasyon · Omuz abdüksiyon (90°) + dış rotasyon · DİRSEK FLEKSİYONU (en güçlü ve ilk dönen halka!) · Önkol supinasyon · Bilek/parmak değişken fleksiyon'],
 ['Üst Ekstremite Ekstansör Sinerjisi','Skapula protraksiyon · Omuz addüksiyon + iç rotasyon (PEKTORALİS MAJOR en güçlü halka!) · Dirsek ekstansiyonu · Önkol pronasyon'],
 ['Alt Ekstremite Fleksör Sinerjisi','Kalça fleksiyonu (EN GÜÇLÜ halka!) + abdüksiyon + dış rotasyon · Diz fleksiyonu (~90°) · Ayak bileği dorsifleksiyonu + inversiyon'],
 ['Alt Ekstremite Ekstansör Sinerjisi (Ayakta Baskın!)','Kalça ekstansiyonu + ADDÜKSİYON (makaslama yürüyüşü yapar!) + iç rotasyon · Diz ekstansiyonu (kuadriseps) · Ayak bileği PLANTAR FLEKSİYON + İNVERSİYON (ekinovarusta oraklama yürüyüşü!)']
];

export const REFLEKS_DETAY=[
 {id:'babinski',ad:'Babinski (Ekstansör Plantar Yanıt)',tur:'ÜMN Patolojik Refleks',bolge:'Ayak tabanı (L5–S1, kortikospinal yol)',
  uygulama:'Künt bir cisimle topuk dış kenarından başlayıp ayak dış yanı boyunca 5. MTF’ye ilerle ve başparmak tabanına doğru mediale kavis çiz (başparmak altına kadar inip kavrama refleksini tetikleme!).',
  pozitif:'Başparmağın (halluks) yavaş, tonik DORSİFLEKSİYONU (ekstansiyonu) ± diğer parmakların yelpaze gibi açılması.',
  tuzak:'Ayağı hızla geri çekme ("withdrawal" / gıdıklanma) gerçek Babinski değildir; dış kenardan daha nazik tekrarla. 12–18 ay altı bebeklerde miyelinizasyon tamamlanmadığı için fizyolojiktir.',
  metafor:'taban'},
 {id:'hoffmann',ad:'Hoffmann & Trömner Belirtileri',tur:'ÜMN (Servikal Kord Üstü)',bolge:'El (C7–C8–T1 refleks yayı)',
  uygulama:'Hastanın eli tamamen gevşekken orta parmağın orta falanksını tut; Hoffmann’da distal tırnağa aşağı fiske vur, Trömner’de orta parmak pulpasına alttan yukarı vur.',
  pozitif:'Başparmak IP ekleminde ani fleksiyon/addüksiyon ve işaret parmağında fleksiyon ("çimdikleme hareketi").',
  tuzak:'Anksiyeteli/hiperrefleksik sağlıklı gençlerde SİMETRİK pozitif olabilir; ancak TEK TARAFLI (asimetrik) olması veya el beceriksizliği/yürüme dengesizliğiyle birlikteliği servikal miyelopati için güçlü uyarıdır!',
  metafor:'tirnak',testId:'hoffmann'},
 {id:'klonus',ad:'Ayak Bileği Klonusu',tur:'ÜMN Hiperrefleksi (DTR 4+)',bolge:'Ayak bileği (S1–S2 germe arkı)',
  uygulama:'Diz hafif fleksiyonda (gastroknemius gevşek) desteklenirken ayak tabanından kavrayıp ani, tempolu bir dorsifleksiyon uygula ve basıncı SÜRDÜR.',
  pozitif:'Basınç sürdüğü müddetçe sönmeyen (>5 atım, sürdürülen / "sustained") ritmik plantar fleksiyon-dorsifleksiyon atımları.',
  tuzak:'2–3 atım yapıp kendiliğinden duran ("tükenebilir / unsustained") klonus sağlıklı kişilerde görülebilir; sönmeyen klonus kesin kortikospinal disinhibisyondur.',
  metafor:'klonus'},
 {id:'dtr',ad:'Derin Tendon Refleksi Derecelendirmesi (0 – 4+) & Jendrassik',tur:'Monosinaptik Germe Yayı',bolge:'Biseps C5 · Brakioradialis C6 · Triseps C7 · Patella L4 · Aşil S1',
  uygulama:'0 = Yok (Jendrassik manevrasıyla bile!) · 1+ = Azalmış (hipoaktif) · 2+ = Normal fizyolojik · 3+ = Canlı/artmış (yayılım alanı genişlemiş) · 4+ = Klonus eşlik eden patolojik hiperrefleksi.',
  pozitif:'ASİMETRİ en değerli bulgudur: Simetrik 1+ veya 3+ sağlıklı varyant olabilirken, sağ aşil 2+ iken sol aşilin 0 olması sol S1 kök/tibial sinir lezyonunu bağırır!',
  tuzak:'Alt ekstremite refleksine "0 (kayıp)" yazmadan önce hastaya iki elinin parmaklarını birbirine kenetleyip vuruş anında tüm gücüyle çekmesini söyle (Jendrassik manevrası)!',
  metafor:'hiz'}
];

// ---- İstasyon 6: Klinik Nöroloji Meydan Okuması (14 Yüksek Öğreticili Vaka & Lokalizasyon Sorusu) ----
export const NORO_SORULAR=[
 {
  id:'ns1',kat:'kok_tuzak',baslik:'Düşük Ayakta Kilit Kas',
  soru:'52 yaş erkek hasta sağ "düşük ayak" ile başvurdu. Sağ ayak bileği dorsifleksiyonu 2/5, başparmak ekstansiyonu (EHL) 2/5, ayak eversiyonu 3/5. Ancak AYAK İNVERSİYONU (M. tibialis posterior) 5/5 ve KALÇA ABDÜKSİYONU 5/5 tam güçlü; patella ve aşil refleksleri simetrik normal. En olası lezyon yeri neresidir?',
  dogru:'Fibula başı düzeyinde N. fibularis (peroneus) communis tuzaklanması',
  yanlis:['L5 spinal kök radikülopatisi','L4 spinal kök radikülopatisi','S1 spinal kök radikülopatisi'],
  aciklama:'ALTIN KURAL: M. tibialis posterior (ayak inversiyonu) ve M. gluteus medius (kalça abdüksiyonu) L5 miyotomundadır ama peroneal sinirden DEĞİL (tibial ve üst gluteal sinirden) beslenir. İkisi de 5/5 sağlamsa lezyon L5 kökünde değil fibula başında peroneal sinirdedir!'
 },
 {
  id:'ns2',kat:'kok_tuzak',baslik:'Başparmak Uyuşması: Boyun mu Bilek mi?',
  soru:'44 yaş kadın; sağ başparmak, işaret parmağı ve önkol dış yüzünde uyuşma tarifliyor. Tenar kabarıklık üzerindeki deride de duyu azalmış, sağ brakioradialis refleksi sönük ve el bileği ekstansiyonu 4/5. Hangi tablo önceliklidir?',
  dogru:'C6 servikal radikülopati (C5–C6 forameni)',
  yanlis:['Karpal tünel sendromu (bilekte N. medianus)','Anterior interosseöz sinir (AİN) sendromu','C8 servikal radikülopati'],
  aciklama:'Karpal tünel sendromunda palmar kutanöz dal tünelin ÜSTÜNDEN geçtiği için tenar deri duyusu korunur, ayrıca el bileği ekstansiyonu (radial sinir) ve brakioradialis refleksi etkilenmez. Bunların bozulması C6 kökünü kanıtlar.'
 },
 {
  id:'ns3',kat:'seviye_acil',baslik:'İki Elde Beceriksizlik ve Ters Refleks',
  soru:'64 yaş hasta gömlek düğmelerini ilikleyememe ve yürürken dengesizlik tarifliyor. Muayenede biseps ve brakioradialis refleksleri iki yanlı AZALMIŞ, ancak brakioradialis tendonuna vurulduğunda parmaklar hızla fleksiyona gidiyor; triseps ve patella refleksleri 3+ çok canlı, Hoffmann (+). Lezyon nerededir?',
  dogru:'C5–C6 düzeyinde servikal omurilik basısı (Servikal spondilotik miyelopati)',
  yanlis:['İki taraflı karpal tünel sendromu','L4–L5 kauda ekuina sendromu','Saf periferik aksonal polinöropati'],
  aciklama:'"Ters radyal refleks": C5–C6 basısı o segmentin refleks yayını bozarak brakioradialisi söndürür (lokal AMN), fakat inen kortikospinal yolu ezdiği için bir alt segment olan C7–C8 parmak fleksörlerini ve bacak reflekslerini hiperaktif hale getirir (ÜMN).'
 },
 {
  id:'ns4',kat:'seviye_acil',baslik:'Bel Ağrısında Kritik Gece',
  soru:'39 yaş hasta ağır kaldırdıktan sonra başlayan şiddetli bel ve iki bacağa vuran ağrıyla geldi. Sabah idrarını başlatamadığını ve perianal (eyer) bölgesini tuvalet kâğıdıyla silerken hissetmediğini söylüyor. İki yanlı aşil refleksi kayıp, Babinski negatif. İlk doğru yaklaşım nedir?',
  dogru:'Kauda Ekuina Sendromu ön tanısıyla provokasyonu bırakıp ACİL lomber MRG ve cerrahi dekompresyon sevki',
  yanlis:['Tekrarlı ekstansiyon egzersizi verip 2 hafta sonra kontrole çağırmak','Üst motor nöron lezyonu düşünerek yalnız beyin MRG istemek','Piriformis germe ve NSAİİ ile poliklinik izlemi'],
  aciklama:'Eyer tarzı hipoestezi + mesane retansiyonu/taşma kaçırması + bilateral arefleksik alt ekstremite bulguları Kauda Ekuina Sendromunun kırmızı bayrağıdır; kalıcı sfinkter felcini önlemek için saatler içinde acil MRG ve dekompresyon gerekir.'
 },
 {
  id:'ns5',kat:'kok_tuzak',baslik:'Kuadriseps Zayıf: Kök mü, Femoral Sinir mi?',
  soru:'58 yaş hastada sağ diz ekstansiyonu (kuadriseps) 3/5, sağ patella refleksi kayıp ve uyluk ön-iç yüzünde duyu azalmış. Lezyonun N. femoralis’te mi yoksa L3–L4 spinal kökünde mi olduğunu yatak başında EN HIZLI hangi kas testi ayırır?',
  dogru:'Kalça addüksiyon gücü (N. obturatorius — L2–L4)',
  yanlis:['Omuz dış rotasyon gücü (N. suprascapularis)','Parmak abdüksiyon gücü (N. ulnaris)','Gastroknemius plantar fleksiyon gücü (S1)'],
  aciklama:'Kalça addüktörleri de L2–L4 köklerinden gelir ama femoral sinirden DEĞİL, N. obturatorius’tan beslenir! Kalça addüksiyonu da zayıfsa lezyon L3–L4 kökündedir; tam güçlüyse femoral sinirdedir.'
 },
 {
  id:'ns6',kat:'olcek_evre',baslik:'Modifiye Ashworth 1 mi, 1+ mı?',
  soru:'İnmeli hastanın dirseğini pasif olarak hızla açarken hareket açıklığının ortasından hemen sonra belirgin bir takılma (catch) hissediyorsun ve kalan açıklığın yarısından azı boyunca hafif ama sürekli bir direnç devam ediyor. Modifiye Ashworth skoru kaçtır?',
  dogru:'1+',
  yanlis:['1','2','3'],
  aciklama:'Derece 1’de takılma veya minimal direnç hareketin EN SONUNDA görülür. Derece 1+’da ise takılma daha erken yakalar ve kalan hareket açıklığının yarısından azı (<%50 ROM) boyunca minimal direnç sürer; yarısından fazlasındaysa Derece 2 olur.'
 },
 {
  id:'ns7',kat:'kok_tuzak',baslik:'Küçük Parmak Uyuşması + Başparmak Ucu',
  soru:'49 yaş hastada sağ 4. ve 5. parmaklarda uyuşma, interosseöz kaslarda zayıflık VE ek olarak başparmak uç eklemini (IP fleksiyonu — M. flexor pollicis longus) bükememe saptanıyor. Önkol iç yüzünde de hipoestezi var. Lezyon kubital tünelde (N. ulnaris) olabilir mi?',
  dogru:'Hayır — FPL (median/AİN) ve önkol iç yüz duyusu tutulduğu için C8–T1 kök veya alt trunkus lezyonudur',
  yanlis:['Evet — tipik izole dirsek kubital tünel sendromudur','Evet — yalnız bilek Guyon kanalı tuzaklanmasıdır','Bu tablo saf C5 radikülopatisidir'],
  aciklama:'M. flexor pollicis longus (FPL) ulnar sinirden değil median sinirin AİN dalından (C8) beslenir; önkol iç yüz duyusu ise medial antebrakiyal kutanöz sinirdendir (T1). Ulnar + median C8–T1 alanlarının birlikte tutulumu kök veya alt trunkusu gösterir!'
 },
 {
  id:'ns8',kat:'olcek_evre',baslik:'Brunnstrom Evre Geçişi',
  soru:'Sağ hemiplejik hasta elini ağzına götürebiliyor; ayrıca bugün ilk kez elini belinin arkasına (sakruma) götürebildi ve otururken topuğunu yerden kaldırmadan ayak bileğini dorsifleksiyona çekebildi. Hasta hangi Brunnstrom evresine ulaşmıştır?',
  dogru:'Evre IV (Sinerji dışına çıkan ilk hareketler, spastisite azalmaya başlar)',
  yanlis:['Evre II (Sinerji filizleri)','Evre III (Saf kitle sinerjisi, spastisite zirvede)','Evre I (Flask dönem)'],
  aciklama:'Eli bel arkasına götürme, dirsek düzken kolu 90° öne kaldırma ve otururken topuk yerde ayak dorsifleksiyonu, kitle sinerjisinin kırıldığını gösteren klasik Brunnstrom Evre IV kriterleridir!'
 },
 {
  id:'ns9',kat:'kok_tuzak',baslik:'Uyluk Dış Yüzünde Yanma',
  soru:'41 yaş polis memuru; sıkı teçhizat kemeri takmaya başladıktan sonra sağ uyluk dış-yan yüzünde yanıcı uyuşma tarifliyor. Kalça fleksiyonu, diz ekstansiyonu, kalça addüksiyonu 5/5; patella refleksi 2+ simetrik ve uyuşma dizin altına inmiyor. Tanı nedir?',
  dogru:'Meralgia paresthetica (N. cutaneus femoris lateralis tuzaklanması)',
  yanlis:['L4 radikülopati','N. femoralis tam kesi/basısı','S1 radikülopati'],
  aciklama:'N. cutaneus femoris lateralis (L2–L3) SAF DUYUSAL bir sinirdir; SİAS yakınında inguinal ligaman altında sıkıştığında hiçbir motor kayıp veya refleks değişikliği yapmadan uyluk anterolateralinde raket şeklinde parestezi üretir.'
 },
 {
  id:'ns10',kat:'seviye_acil',baslik:'Atrofik Elde Canlı Refleks!',
  soru:'59 yaş hasta ağrısız ve uyuşmasız sağ el incelmesiyle başvurdu. Tenar ve interosseöz kaslarda belirgin atrofi ve dil/kol kaslarında fasikülasyonlar var; duyu muayenesi TAMAMEN normal, ancak sağ biseps/triseps refleksleri 3+ çok canlı ve Hoffmann (+). Hangi lokalizasyon araştırılmalıdır?',
  dogru:'Hem üst hem alt motor nöron tutulumu (Motor nöron hastalığı — servikal miyelopati MRG ile dışlanarak)',
  yanlis:['İzole karpal tünel sendromu','Diyabetik eldiven-çorap polinöropatisi','Saf miyopati (kas hastalığı)'],
  aciklama:'Aynı ekstremitede erken atrofi + fasikülasyon (AMN) ile hiperrefleksi + Hoffmann/Babinski (ÜMN) birlikteliği ve HİÇ duyu kusuru olmaması, ön boynuz + kortikospinal yolun birlikte tutulduğu motor nöron paterni için karakteristiktir.'
 },
 {
  id:'ns11',kat:'olcek_evre',baslik:'MRC 2 mi, MRC 3 mü?',
  soru:'Hasta otururken dizini yerçekimine karşı tam açamıyor (yalnız yarıya kadar kaldırabiliyor); ancak yan yatırılıp üst bacağı ağırlıksız yatay düzlemde desteklendiğinde dizini tam açıklık boyunca açabiliyor. Kuadriseps MRC kas gücü kaçtır?',
  dogru:'MRC 2 (Yerçekimi elendiğinde tam hareket açıklığı; veya yerçekimine karşı yarım hareket = 2+/3− sınırı, ana sınıf 2)',
  yanlis:['MRC 1 (Yalnız iz/kıpırtı kasılma)','MRC 3 (Yerçekimine karşı tam hareket açıklığı)','MRC 4 (Orta dirence karşı tam hareket)'],
  aciklama:'MRC 3 diyebilmek için hastanın mevcut pasif eklem açıklığının TAMAMINI yerçekimine karşı tamamlaması şarttır. Yerçekimi elenmiş yatay düzlemde tam EHA tamamlanıyorsa kas gücü MRC 2’dir.'
 },
 {
  id:'ns12',kat:'kok_tuzak',baslik:'S1 Hafif Güçsüzlüğünü Yakalamak',
  soru:'Sol belden topuğa vuran siyataljisi ve sol aşil refleks azalması olan hastada, muayene masasında yatarken elinle ayak tabanına verdiğin dirence karşı plantar fleksiyon "tam gibi" görünüyor. Gizli S1 motor kaybını ortaya çıkarmak için ne yaptırmalısın?',
  dogru:'Ayakta tek bacak üzerinde arka arkaya 5–10 kez parmak ucunda yükselme testi (sağlam tarafla kıyaslayarak)',
  yanlis:['Otururken el bileği fleksiyon testi','Yalnızca yüzeyel dokunma duyusuna bakıp motor testi bitirmek','Thompson baldır sıkma testi'],
  aciklama:'M. gastrocnemius-soleus tüm vücut ağırlığını taşıyacak güçte olduğu için hekimin el direnci %20–30’luk S1 güç kaybını yenemez; tek ayak üzerinde tekrarlı parmak ucu yükselme hafif S1 parezisini saniyeler içinde açığa çıkarır!'
 },
 {
  id:'ns13',kat:'seviye_acil',baslik:'Spastik mi, Sabit Kontraktür mü?',
  soru:'İnme sonrası 8. ayda ayak bileği ekin postüründe olan hastada; ayak bileğini ÇOK YAVAŞ gerdiğinde dorsifleksiyon +10°’ye kadar rahatça açılıyor, HIZLI gerdiğinde ise −15° plantar fleksiyonda ani takılma ve klonus ortaya çıkıyor. Bu bulgu ne anlama gelir?',
  dogru:'Hıza bağımlı dinamik spastisite baskındır (sabit eklem kontraktürü henüz gelişmemiştir; R2 − R1 farkı geniştir)',
  yanlis:['Kemik ankilozu gelişmiştir, germe ve botulinum toksini kesinlikle işe yaramaz','Ekstrapiramidal kurşun boru rijiditesidir','Alt motor nöron flask felcidir'],
  aciklama:'Tardieu ilkesi: Hızlı germedeki yakalama açısı (R1 = −15°) ile çok yavaş germedeki tam pasif açı (R2 = +10°) arasındaki geniş fark (25°), sorunun sabit kontraktür değil tedaviye açık dinamik spastisite olduğunu gösterir!'
 },
 {
  id:'ns14',kat:'kok_tuzak',baslik:'T1 + Göz Kapağı Düşüklüğü',
  soru:'61 yaş ağır sigara öykülü hastada sağ kol iç yüzünde (önkol mediali) ağrı-uyuşma, parmak açma (interosseöz) güçsüzlüğü ve sağ gözde hafif kapak düşüklüğü (ptoz) ile pupilla küçüklüğü (miyozis) fark ediliyor. Hangi odak öncelikle dışlanmalıdır?',
  dogru:'Sağ akciğer apeksi (üst sulkus / Pancoast) tümörünün C8–T1 alt trunkus ve sempatik zincir invazyonu',
  yanlis:['İzole lateral epikondilit (tenisçi dirseği)','Basit mekanik tetik parmak','Supraspinatus kalsifik tendiniti'],
  aciklama:'T1 kök/alt trunkus motor-duyu bulguları + aynı taraf Horner sendromu (ptoz, miyozis, anhidroz), sempatik zincir ile T1 kökünün akciğer apeksindeki yakın komşuluğu nedeniyle Pancoast tümörü için klasik kırmızı bayraktır!'
 }
];
