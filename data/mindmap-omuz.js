// Omuz mindmap'i. Kaynak: ders kitabı / kılavuz düzeyinde genel bilgi + uygulamanın kendi testler.js metinleri. Şema: data/mindmap.js başındaki açıklama.
// Harita noktaları: js/beden.js YER adları (ya da ['on'|'arka',x,y]).
// Sayılar yalnızca okunan PubMed özetlerinden: PMID 19887215 (Michener 2009), PMID 15995110 (Park 2005); derece değerleri testler.js 'hareket' metninden.
export const MM={
  baslik:'Omuz muayenesi',alt:'Hızlı tekrar ve klinik Tipps',motto:'Önce omuz mu boyun mu, sonra hangi yapı.',
  dallar:[
   {ad:'Ağrının yerinden tanıya',renk:'#ff9b54',tur:'harita',
    satir:[{yer:'Ön-yan omuz, deltoide yayılan',tani:'Subakromiyal ağrı / manşet',test:['hawkins','neer','arc'],nokta:'omuz_yan'},
     {yer:'Ön omuz, bisipital oluk',tani:'Biseps uzun başı',test:['speed','yergason'],nokta:'omuz_on'},
     {yer:'Omuz tepesi, tek parmakla gösterilen',tani:'AK eklem',test:['cross','Palpasyon'],nokta:'omuz_ust'},
     {yer:'Derin, “çıkacak” hissi',tani:'Anterior instabilite',test:['app','rel'],nokta:'omuz_on'},
     {yer:'Dirseğin altına inen, boyunla değişen',tani:'Servikal kök',test:['spurling'],nokta:'onkol'}],
    tipp:['Eforla gelen sol omuz ağrısı, istirahatte geçiyorsa <b>kardiyak yansıyan ağrı</b> düşün: omuz testleri normaldir, sevk et.',
     '<b>Kırmızı bayrak:</b> travma sonrası deformite, ateş + sıcak şiş eklem, kanser öyküsü, açıklanamayan kilo kaybı.']},
   {ad:'Subakromiyal ağrı kümesi',renk:'#6cb8ff',tur:'sayac',esik:3, // 5 testten ≥3 pozitif: PMID 19887215
    satir:[{test:'neer',man:'Pasif elevasyon, iç rotasyonda'},{test:'hawkins',man:'Fleksiyonda pasif iç rotasyon'},{test:'arc',man:'Abdüksiyonun orta bölümünde ağrı'},
     {test:'jobe',man:'Skapula düzleminde dirençli elevasyon'},{test:'er',man:'Kol yanda dirençli dış rotasyon'}],
    tipp:['Beş testten <b>üçü veya fazlası pozitif</b> subakromiyal sıkışmayı destekler; <b>üçten azı</b> olasılığı azaltır.', // PMID 19887215
     'Tek başına en yararlılar: ağrılı ark, dirençli dış rotasyon ve Jobe. Hiçbir tek test patognomonik değildir.']}, // PMID 19887215
   {ad:'Rotator manşet: kas → test',renk:'#ff6fa3',tur:'liste',
    satir:[{test:'jobe',hedef:'Supraspinatus (kol iç rotasyonda)'},{test:'full',hedef:'Supraspinatus, daha az ağrılı pozisyon'},
     {test:'er',hedef:'İnfraspinatus ve teres minör'},{test:'lift',hedef:'Subskapularis, el sırtta'},
     {test:'belly',hedef:'Subskapularis, kol arkaya alınamıyorsa'},{test:'drop',hedef:'Büyük / tam kat yırtık'}],
    tipp:['Ağrılı ark + Drop Arm + dirençli dış rotasyon birlikte pozitif → <b>tam kat yırtık</b> olasılığı yüksek (test sonrası %91).', // PMID 15995110
     '<b>Güçsüzlük</b> yırtığı, <b>yalnız ağrı</b> tendinopatiyi düşündürür.']},
   {ad:'Provokasyon formülleri',renk:'#b49cff',tur:'formul',
    satir:[{test:'neer',formul:['Skapula sabit','İç rot.','Pasif öne elevasyon'],amac:'Subakromiyal ağrı'},
     {test:'hawkins',formul:['90° fleksiyon','Pasif iç rot.'],amac:'Subakromiyal ağrı'}, // 90°: testler.js hawkins.hareket
     {test:'cross',formul:['Pasif horizontal addüksiyon'],amac:'AK eklem ağrısı'},
     {test:'speed',formul:['Dirsek ekst.','Supinasyon','Dirençli fleksiyon'],amac:'Biseps uzun başı'},
     {test:'yergason',formul:['Dirsek fleksiyonda','Dirençli supinasyon'],amac:'Biseps tendonu, olukta stabilite'}],
    tipp:['Pozitiflik ölçütü her zaman <b>hastanın tanıdığı ağrının yeri</b>dir: Cross Arm’da AK eklem, Speed’de bisipital oluk.']},
   {ad:'Anterior instabilite',renk:'#3fd0c9',tur:'kiyas',
    ust:'Abdüksiyon + dış rotasyon = anterior kapsül yüklenir',motto:'Ölçüt ağrı değil, endişedir.',
    sol:{test:'app',yer:'Abdüksiyon-DR’de çıkacak hissi',suphe:'Anterior instabilite'},sag:{test:'rel',yer:'Humerus başı geriye itilince endişe azalır',suphe:'Anterior instabiliteyi doğrular'},
    tipp:['Genç, travma ile çıkık öyküsü + Apprehension ve Relocation pozitif → <b>Bankart lezyonu</b> açısından değerlendir.']},
   {ad:'Omuz mu, boyun mu?',renk:'#f2c94c',tur:'kiyas',
    ust:'Omuz ağrısının bir bölümü boyundan yansır',motto:'Omuz testleri normalse boyna bak.',
    sol:{test:'arc',yer:'Omuz ve üst kol, dirsek üstünde',suphe:'Omuz kaynaklı ağrı'},sag:{test:'spurling',yer:'Dirseğin altına, dermatoma uyan',suphe:'Servikal radikülopati'},
    tipp:['Omuz hareketiyle değil <b>boyun hareketiyle</b> artan ağrı, parestezi ve refleks değişikliği → servikal muayeneyi tamamla.']},
   {ad:'Aktif–pasif hareket ayrımı',renk:'#ff8f7a',tur:'akis',
    adim:[{ne:'Aktif kısıtlı, pasif tam',bul:'Manşet yırtığı, ağrı inhibisyonu ya da sinir hasarı'},
     {ne:'Aktif ve pasif eşit kısıtlı',bul:'Kapsüler sorun: donuk omuz, artroz'},
     {ne:'Pasif dış rotasyon en çok kayıp',bul:'Kapsüler patern'},
     {ne:'Dirençli test güçsüz, ağrısız',bul:'Yırtık ya da nörolojik neden'}],
    tipp:['Donuk omuzda dirençli testler genellikle <b>normal güçtedir</b>; kısıtlılık pasif harekette de vardır.'],
    denklem:{arti:['Pasif DR kaybı','Aktif = pasif kısıtlı','Grafi normal'],sonuc:'Donuk omuz'}}],
  algoritma:{ad:'Poliklinik için hızlı muayene algoritması',adim:['Ağrının yeri ve gece ağrısı','Kırmızı bayraklar, kalp öyküsü','Boyun hareketlerini tara','İnspeksiyon ve skapula','Aktif ve pasif hareketler','Dirençli manşet testleri','Lokalizasyona uygun özel testler','Distal nörovasküler muayene','Bulguları sistematik kaydet'],yildiz:[5],uyari:[2,3]},
  not:{ad:'Örnek normal omuz muayene notu',metin:'Bilateral omuz inspeksiyonunda atrofi ve asimetri yok, skapula ritmi doğal. Aktif ve pasif eklem hareket açıklıkları tam ve ağrısız. Rotator manşet kas gücü 5/5. Neer, Hawkins-Kennedy, ağrılı ark, Speed, Cross Arm ve Apprehension negatif. Boyun hareketleri ağrısız, Spurling negatif. Üst ekstremite nörovasküler muayenesi doğal.',dip:'Gerçek hastada yalnızca uyguladığın testleri kaydet.'},
  tekrar:{ad:'Özellikle tekrar et',kart:[
   {s:'Subakromiyal ağrı kümesinde eşik kaç?',c:'Beş testten (Neer, Hawkins, ağrılı ark, Jobe, dirençli DR) <b>üç ya da fazlası</b> pozitifse destekler; üçten azı olasılığı azaltır.'},
   {s:'Apprehension’da pozitiflik ölçütü?',c:'<b>Endişe</b> (çıkacak hissi), ağrı değil. Relocation’da endişenin azalması bulguyu doğrular.'},
   {s:'Donuk omuz mu, manşet yırtığı mı?',c:'Donuk omuz: <b>pasif</b> hareket de kısıtlı, en çok dış rotasyon. Yırtık: pasif hareket korunur, <b>aktif güç</b> azalır.'}]},
  son:'Temel omuz muayenesi tamamlandı.'};
