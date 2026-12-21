// Torakal bölge mindmap'i. Şema: data/mindmap.js başındaki açıklama. Yapı mindmap-kalca.js ile aynı.
// Harita noktaları: js/beden.js YER adları (ya da ['on'|'arka',x,y]).
// Uygulamada 6 torakal test var; servikal ve lomber kimlikler de kullanıldı, diğerleri düz etiket. Sayılar yalnız okunmuş PubMed özetlerinden.
export const MM={
  baslik:'Torakal muayene',alt:'Hızlı tekrar ve klinik Tipps',motto:'Sırtta ağrı varsa önce göğsün içini düşün.',
  dallar:[
   {ad:'Ağrının yerinden tanıya',renk:'#ff9b54',tur:'harita',
    satir:[{yer:'Orta hat, postürle artan',tani:'Mekanik torakal ağrı',test:['torakal_pa'],nokta:'torakal'},
     {yer:'Kaburga açısı, nefesle saplanma',tani:'Kostotransvers eklem disfonksiyonu',test:['kot_yaylanma'],nokta:'kaburga_arka'},
     {yer:'Lateral göğüs, travma sonrası',tani:'Kaburga kırığı, kontüzyon',test:['kot_kompresyon'],nokta:'gogus_yan'},
     {yer:'Sternum kenarı',tani:'Kostokondrit',test:['Kostokondral palpasyon'],nokta:'sternum'},
     {yer:'Sabah tutukluğu',tani:'Aksiyel spondiloartrit',test:['gogus_ekspansiyon'],nokta:'gogus'},
     {yer:'Gövde asimetrisi',tani:'Yapısal skolyoz',test:['adams'],nokta:'skapula'},
     {yer:'İnterskapular, kola yayılım',tani:'Servikal radikülopati',test:['spurling'],nokta:'interskapular'}],
    tipp:['Kürek kemikleri arasındaki ağrı <b>boyundan yansıyabilir</b>: servikal taramayı atlama.']},
   {ad:'Önce ayırıcı tanı: visseral mi?',renk:'#ff6fa3',tur:'akis',
    adim:[{ne:'Efor–ağrı ilişkisi',bul:'Kardiyak iskemi'},{ne:'Vital bulgular',bul:'Nabız, tansiyon, SpO₂, solunum'},
     {ne:'Nefes darlığı, plöritik ağrı',bul:'Plevra, pulmoner emboli, pnömotoraks'},{ne:'Yemekle ilişki',bul:'Safra, mide, pankreas'},
     {ne:'Dermatomal yanma, döküntü',bul:'Herpes zoster'}],
    tipp:['Mekanik testin ağrıyı provoke etmesi <b>visseral nedeni dışlamaz</b>.'],
    denklem:{arti:['Eforla gelen sırt-kol ağrısı','Nefes darlığı','Terleme'],sonuc:'Önce acil kardiyak değerlendirme'}},
   {ad:'Segmental muayene',renk:'#b49cff',tur:'liste',
    satir:[{test:'torakal_pa',hedef:'Sert ya da ağrılı segment'},{test:'kot_yaylanma',hedef:'Kostotransvers eklem hareketi ve ağrısı'},
     {test:'torakal_rotasyon',hedef:'Rotasyon açıklığı ve asimetri'},{test:'Spinöz çıkıntı perküsyonu',hedef:'Kırık, enfeksiyon, tümör şüphesi'}],
    tipp:['Palpasyonla "sert segment" bulmanın değerlendiriciler arası uyumu <b>düşüktür</b>: ağrı provokasyonu ve hareket kaybıyla birlikte yorumla.']}, // PMID 22027031 (nitel)
   {ad:'Omurga mı, kaburga mı?',renk:'#f2c94c',tur:'kiyas',
    ust:'İkisi de arkadan öne nazik itme',motto:'Aynı el, farklı adres: orta hat mı, kaburga açısı mı?',
    sol:{test:'torakal_pa',yer:'Orta hat, spinöz çıkıntı',suphe:'Torakal segment, vertebra'},sag:{test:'kot_yaylanma',yer:'Orta hatın lateralı, kaburga açısı',suphe:'Kostotransvers, kostovertebral eklem'},
    tipp:['Derin nefes ve gövde rotasyonuyla <b>tek noktada saplanan</b> ağrı → kaburga eklemi.']},
   {ad:'İnflamatuvar sırt ağrısı · ASAS',renk:'#6cb8ff',tur:'sayac',esik:4, // PMID 19147614: 5 ölçütten en az 4'ü
    satir:[{test:'Egzersizle düzelme',man:'Hareketle açılır'},{test:'Gece ağrısı',man:'Gecenin ikinci yarısı'},{test:'Sinsi başlangıç',man:'Belirgin travma yok'},
     {test:'Başlangıç yaşı < 40',man:'Genç erişkin'},{test:'İstirahatle düzelmeme',man:'Dinlenince geçmez'}], // PMID 19147614
    tipp:['Kronik sırt ağrısında beşten <b>dördü</b> inflamatuvar sırt ağrısı tanımını karşılar; spondiloartrit tanısı koydurmaz.','Göğüs ekspansiyonu ve <b>Schober</b> ile hareket kısıtını belgele, romatolojiye yönlendir.']}, // PMID 19147614
   {ad:'Skolyoz taraması',renk:'#3fd0c9',tur:'liste',
    satir:[{test:'adams',hedef:'Öne eğilmede tek taraflı kaburga kamburu'},{test:'Skolyometre',hedef:'Gövde rotasyon açısı'},
     {test:'Oturarak Adams',hedef:'Bacak boyu farkının etkisini ayırır'},{test:'Bacak boyu ölçümü',hedef:'Fonksiyonel eğrilik'},{test:'Abdominal refleks',hedef:'Atipik eğride nörolojik neden'}],
    tipp:['Adams torakal eğrilerde güvenilir, belde daha zayıftır.','<b>Ağrılı</b>, hızlı ilerleyen ya da sol torakal eğri → ileri tetkik.']}, // PMID 9563110 (nitel)
   {ad:'Kırmızı bayraklar: kırık · malignite',renk:'#ff8f7a',tur:'akis',
    adim:[{ne:'Osteoporoz, steroid, ileri yaş',bul:'Kompresyon kırığı'},{ne:'kot_kompresyon',bul:'Travma sonrası kaburga kırığı'},
     {ne:'Kanser öyküsü, kilo kaybı',bul:'Metastaz'},{ne:'Ateş, immünsupresyon',bul:'Spondilodiskit'},{ne:'Duyu seviyesi, Babinski',bul:'Miyelopati'}],
    tipp:['Gece uyutan, hiçbir pozisyonda geçmeyen sırt ağrısı <b>mekanik değildir</b>.'],
    denklem:{arti:['İleri yaş, steroid','Ani sırt ağrısı','Spinöz perküsyon hassas'],sonuc:'Kompresyon kırığı → görüntüleme'}}],
  algoritma:{ad:'Poliklinik için hızlı muayene algoritması',adim:['Kırmızı bayrak ve visseral sorgu','Postür ve gövde asimetrisi','Spinöz çıkıntı perküsyonu ve palpasyon','Aktif torakal hareketler','Özellikle rotasyonu karşılaştır','Segmental PA ve kaburga yaylanma','Göğüs ekspansiyonu','Boyun taraması','Dermatom ve alt ekstremite nörolojisi','Bulguları sistematik kaydet'],yildiz:[5],uyari:[1]},
  not:{ad:'Örnek normal torakal muayene notu',metin:'Torakal postür doğal, gövde asimetrisi yok; Adams testi negatif. Spinöz çıkıntı perküsyonunda hassasiyet yok. Aktif torakal rotasyon iki yönde simetrik ve ağrısız. Segmental PA ve kaburga yaylanmada ağrı provokasyonu yok. Göğüs ekspansiyonu doğal. Gövde dermatomlarında duyu ve alt ekstremite nörolojik muayenesi doğal.',dip:'Gerçek hastada yalnızca uyguladığın testleri kaydet.'},
  tekrar:{ad:'Özellikle tekrar et',kart:[
   {s:'Sırt ağrısı + eforla nefes darlığı: ilk adım?',c:'Mekanik test değil, <b>kardiyak değerlendirme</b>. Muayene ağrıyı provoke etse bile visseral neden dışlanmış olmaz.'},
   {s:'Torakal PA ile kaburga yaylanma farkı?',c:'PA: <b>orta hat</b>, spinöz çıkıntı → segment. Kaburga yaylanma: <b>kaburga açısı</b> → kostotransvers eklem.'},
   {s:'Adams testinde kambur oturunca kayboluyor?',c:'Eğrilik <b>bacak boyu farkına</b> bağlı fonksiyonel olabilir. Oturarak da kalıyorsa <b>yapısal</b> skolyoz.'}]},
  son:'Temel torakal muayene tamamlandı.'};
