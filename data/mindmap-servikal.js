// Servikal mindmap'i. Kaynak: ders kitabı / kılavuz düzeyinde genel bilgi + uygulamanın kendi testler-servikal.js metinleri. Şema: data/mindmap.js başındaki açıklama.
// Harita noktaları: js/beden.js YER adları (ya da ['on'|'arka',x,y]).
// Sayılar yalnızca okunan PubMed özetlerinden: PMID 12544957 (Wainner 2003), PMID 22131790 (Cook 2010).
export const MM={
  baslik:'Servikal muayene',alt:'Hızlı tekrar ve klinik Tipps',motto:'Boyun mu, kök mü, omurilik mi?',
  dallar:[
   {ad:'Ağrının yerinden tanıya',renk:'#ff9b54',tur:'harita',
    satir:[{yer:'Lokal boyun ağrısı, hareketle artan',tani:'Mekanik boyun ağrısı, faset',test:['Hareket açıklığı','Palpasyon'],nokta:['arka',50,32]},
     {yer:'Tek kola dermatomal yayılım',tani:'Servikal radikülopati',test:['spurling','distraksiyon','ultt'],nokta:'onkol'},
     {yer:'İki elde beceriksizlik, yürüyüş bozukluğu',tani:'Miyelopati',test:['hoffmann','lhermitte'],nokta:['on',79,101]},
     {yer:'Ense ve oksipital baş ağrısı',tani:'Servikojenik baş ağrısı',test:['frt','ccft'],nokta:'ense'},
     {yer:'Kolu kaldırınca artan el parestezisi',tani:'Torasik çıkış',test:['roos','adson'],nokta:'el'}],
    tipp:['<b>Kırmızı bayrak:</b> travma, gece ağrısı, ateş, kilo kaybı, kanser öyküsü, üst motor nöron bulguları.']},
   {ad:'Radikülopati kümesi',renk:'#6cb8ff',tur:'sayac',esik:4, // 4 bulgulu küme, LR+ 30,3: PMID 12544957
    satir:[{test:'spurling',man:'Foramen daraltılır'},{test:'distraksiyon',man:'Foramen açılır, ağrı azalır'},
     {test:'ultt',man:'Sinir gerilimi'},{test:'Etkilenen yana kısıtlı rotasyon',man:'Aktif hareket açıklığı'}],
    tipp:['Dört bulgu <b>birlikte pozitifse</b> radikülopati olasılığı belirgin artar (LR+ 30,3).', // PMID 12544957
     '<b>ULTT negatifse</b> radikülopati olasılığı azalır: dışlamada en yararlı tek test.']}, // PMID 12544957
   {ad:'Miyelopati kümesi',renk:'#ff6fa3',tur:'sayac',esik:3, // 5 bulgudan 3: LR+ 30,9; en çok 1: LR− 0,18 — PMID 22131790
    satir:[{test:'Yürüyüş bozukluğu',man:'Geniş tabanlı, dengesiz'},{test:'hoffmann',man:'Orta parmak fliklenir'},
     {test:'Ters radial refleks (ters supinator)',man:'Brakioradialis refleksinde parmak fleksiyonu'},{test:'Babinski',man:'Taban çizilir'},
     {test:'Yaş > 45',man:'Öykü'}], // yaş eşiği: PMID 22131790
    tipp:['Beş bulgudan <b>üçü pozitif</b> → miyelopati olasılığı belirgin artar; <b>en çok biri</b> pozitif → olasılık azalır.', // PMID 22131790
     'Miyelopati şüphesinde manuel tedavi yok; <b>MRG ve cerrahi değerlendirme</b> için sevk.']},
   {ad:'Kök → miyotom · refleks · dermatom',renk:'#3fd0c9',tur:'liste',
    satir:[{test:'C5',hedef:'Omuz abdüksiyonu · biseps refleksi · lateral üst kol'},
     {test:'C6',hedef:'El bileği ekstansiyonu · brakioradialis refleksi · başparmak'},
     {test:'C7',hedef:'Dirsek ekstansiyonu · triseps refleksi · orta parmak'},
     {test:'C8',hedef:'Parmak fleksiyonu · küçük parmak, ulnar ön kol'},
     {test:'T1',hedef:'Parmak abdüksiyonu · medial dirsek'}],
    tipp:['Radikülopatide refleks <b>azalır</b> (alt motor nöron); miyelopatide refleksler <b>artar</b> (üst motor nöron).']},
   {ad:'Provokasyon ve rahatlatma',renk:'#b49cff',tur:'formul',
    satir:[{test:'spurling',formul:['Ekstansiyon','Aynı yana lat. fleksiyon','Aksiyel bası'],amac:'Foramen daralır → kök ağrısı'},
     {test:'distraksiyon',formul:['Aksiyel çekme'],amac:'Foramen açılır → kol ağrısı azalır'},
     {test:'bakody',formul:['El başın üstünde'],amac:'Kök gerginliği azalır → rahatlama'},
     {test:'ultt',formul:['Abdüksiyon','Dış rot.','Bilek ekst.','Dirsek ekst.'],amac:'Median sinir ve kök gerilimi'},
     {test:'frt',formul:['Tam fleksiyon','Pasif rotasyon'],amac:'C1–C2 rotasyon kısıtlılığı'}],
    tipp:['ULTT’de kol yakınması <b>karşı yana boyun eğilmesiyle artıyorsa</b> nöral kaynak lehinedir.']},
   {ad:'Kök mü, omurilik mi?',renk:'#f2c94c',tur:'kiyas',
    ust:'Boyun hareketiyle gelen iki farklı yakınma',motto:'Kök tek kolu, omurilik bütün vücudu konuşturur.',
    sol:{test:'spurling',yer:'Tek kola, dermatoma uyan',suphe:'Sinir kökü: radikülopati'},sag:{test:'lhermitte',yer:'Fleksiyonla omurga boyunca, kol ve bacaklara elektriklenme',suphe:'Omurilik: miyelopati, MS'},
    tipp:['Lhermitte pozitifse <b>ayrıntılı nörolojik muayene</b> ve MRG gerekir; bulgu tek başına tanı koydurmaz.']},
   {ad:'Manuel tedavi öncesi güvenlik',renk:'#ff8f7a',tur:'akis',
    adim:[{ne:'Travma öyküsü',bul:'Kırık şüphesi: görüntüleme kurallarını uygula'},
     {ne:'sharp',bul:'Atlantoaksiyel instabilite: romatoid artrit, Down sendromu'},
     {ne:'Vasküler belirtiler',bul:'Servikal arter kaynağı: baş dönmesi, çift görme, düşme atağı'},
     {ne:'Üst motor nöron bulguları',bul:'Miyelopati'},
     {ne:'Gece ağrısı, ateş, kilo kaybı',bul:'Malignite ya da enfeksiyon'}],
    tipp:['Sharp-Purser’in güvenilirliği zayıftır ve <b>zarar verebilir</b>; romatoid artritte şüphe varsa görüntülemeyi öne al.'],
    denklem:{arti:['Baş dönmesi','Çift görme','Yutma / konuşma güçlüğü'],sonuc:'Manipülasyon yok, sevk'}}],
  algoritma:{ad:'Poliklinik için hızlı muayene algoritması',adim:['Ağrının yeri ve yayılımı','Kırmızı bayraklar ve travma','Postür ve aktif hareketler','Segmental palpasyon','Kas gücü, refleks, duyu','Üst motor nöron bulguları','Lokalizasyona uygun özel testler','Omuzla ayırıcı tanı','Bulguları sistematik kaydet'],yildiz:[5],uyari:[2,6]},
  not:{ad:'Örnek normal servikal muayene notu',metin:'Servikal postür doğal. Aktif boyun hareket açıklıkları tam ve ağrısız. Paravertebral hassasiyet yok. Üst ekstremite kas gücü 5/5, derin tendon refleksleri bilateral normoaktif, duyu muayenesi doğal. Spurling, distraksiyon ve ULTT1 negatif. Hoffmann negatif, yürüyüş doğal.',dip:'Gerçek hastada yalnızca uyguladığın testleri kaydet.'},
  tekrar:{ad:'Özellikle tekrar et',kart:[
   {s:'Radikülopati kümesinin dört bulgusu?',c:'Spurling, distraksiyonla rahatlama, ULTT1 ve <b>etkilenen yana kısıtlı rotasyon</b>. Dördü birlikte pozitifse olasılık belirgin artar.'},
   {s:'Radikülopati ile miyelopatiyi refleks nasıl ayırır?',c:'Radikülopati: ilgili kökte refleks <b>azalır</b>. Miyelopati: refleksler <b>artar</b>, Hoffmann ve Babinski pozitifleşebilir.'},
   {s:'Adson ve Roos neden dikkatle yorumlanır?',c:'<b>Yanlış pozitiflik</b> sağlıklılarda da sıktır; tanı öykü ve muayene kümesiyle konur.'}]},
  son:'Temel servikal muayene tamamlandı.'};
