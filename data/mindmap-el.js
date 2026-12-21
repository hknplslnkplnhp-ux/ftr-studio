// El ve el bileği mindmap'i. Şema: data/mindmap.js başındaki açıklama. Yapı mindmap-kalca.js ile aynı.
// Harita noktaları: js/beden.js YER adları (ya da ['on'|'arka',x,y]).
// Sayılar yalnız okunmuş PubMed özetlerinden; kaynak yanında yorum olarak.
export const MM={
  baslik:'El ve el bileği muayenesi',alt:'Hızlı tekrar ve klinik Tipps',motto:'Parmağın gösterdiği nokta, yapının adresidir.',
  dallar:[
   {ad:'Ağrının yerinden tanıya',renk:'#ff9b54',tur:'harita',
    satir:[{yer:'Volar bilek, 1.–3. parmak uyuşması',tani:'Karpal tünel sendromu',test:['phalen'],nokta:'el_bilegi'},
     {yer:'Radial stiloid',tani:'De Quervain tenosinoviti',test:['finkelstein'],nokta:'el_radial'},
     {yer:'Başparmak tabanı',tani:'CMC1 artrozu',test:['cmc_grind'],nokta:'basparmak'},
     {yer:'Ulnar bilek',tani:'TFCC fovea lezyonu',test:['ulnar_fovea'],nokta:'el_ulnar'},
     {yer:'Dorsal bilek, düşme sonrası',tani:'Skafolunat instabilite',test:['watson'],nokta:'el_sirti'},
     {yer:'4.–5. parmak uyuşması',tani:'Ulnar sinir tutulumu',test:['froment'],nokta:['on',25.5,106]},
     {yer:'PİP dorsali',tani:'Santral slip yırtığı',test:['elson'],nokta:['arka',78,108]}],
    tipp:['Elde uyuşma varsa yalnız bileğe bakma: <b>boyun</b> ve dirsek de aynı siniri sıkıştırabilir.']},
   {ad:'Karpal tünel provokasyonu',renk:'#b49cff',tur:'liste',
    satir:[{test:'phalen',hedef:'Bilek fleksiyonu tünel basıncını artırır'},{test:'karpal_tinel',hedef:'Tünel üzerine vurma, median dağılımda karıncalanma'},
     {test:'durkan',hedef:'Tünel üzerine doğrudan bası'},{test:'Median duyu muayenesi',hedef:'Başparmak, işaret, orta parmak'},{test:'Tenar atrofi ve APB gücü',hedef:'İleri evre motor tutulum'}],
    tipp:['Tek bir provokasyon testi tanı koydurmaz: <b>öykü + duyu + test kombinasyonu</b> birlikte yorumlanır.','Tenar atrofi = geç bulgu; beklemeden <b>elektrodiagnostik</b> değerlendirmeye yönlendir.']},
   {ad:'Karpal tünel · Wainner kuralı',renk:'#6cb8ff',tur:'sayac',esik:5,
    satir:[{test:'Elini sallayınca rahatlama',man:'Öykü sorusu'},{test:'Bilek oranı > 0,67',man:'Ön-arka / yan-yan kalınlık'}, // PMID 15827908
     {test:'Semptom şiddet skoru > 1,9',man:'Boston anketi şiddet ölçeği'}, // PMID 15827908
     {test:'Başparmakta median duyu azalması',man:'Duyu muayenesi'},{test:'Yaş > 45',man:'Demografik'}], // PMID 15827908
    tipp:['Beş bulgunun <b>beşi de pozitifse</b> pozitif olabilirlik oranı 18,3 bildirilmiştir; kural henüz geniş doğrulanmamıştır.']}, // PMID 15827908 (Wainner 2005)
   {ad:'Radial bilek · başparmak tabanı',renk:'#f2c94c',tur:'kiyas',
    ust:'İkisi de başparmak tarafında, kavramayla artan ağrı',motto:'Komşu iki adres; ayıran, palpasyonun yeri.',
    sol:{test:'finkelstein',yer:'Radial stiloid, 1. dorsal kompartman',suphe:'De Quervain tenosinoviti'},sag:{test:'cmc_grind',yer:'Başparmak tabanı, trapeziometakarpal eklem',suphe:'CMC1 artrozu'},
    tipp:['Finkelstein CMC1 artrozunda da ağrı yapabilir: önce <b>stiloidi ve eklem aralığını ayrı ayrı palpe et</b>.']},
   {ad:'Ulnar bilek ağrısı',renk:'#3fd0c9',tur:'akis',
    adim:[{ne:'ulnar_fovea',bul:'Ulnar stiloid ile FCU arası hassasiyet'},{ne:'DRUE stabilitesi',bul:'Ulna başının balotmanı'},
     {ne:'ECU tendonu',bul:'Supinasyonda kayma ve ağrı'},{ne:'Ulnokarpal stres',bul:'Ulnar deviasyon + yükleme'}],
    tipp:['Ulnar bilek ağrısında ayırıcı tanı geniş: TFCC, DRUE, ECU ve ulnokarpal sıkışmayı <b>tek tek</b> sına.'],
    denklem:{arti:['Ulnar taraflı ağrı','Rotasyonda tık','Fovea hassas'],sonuc:'TFCC fovea lezyonu şüphesi'}},
   {ad:'Travma sonrası: atlama!',renk:'#ff6fa3',tur:'liste',
    satir:[{test:'Enfiye çukuru hassasiyeti',hedef:'Skafoid kırığı şüphesi'},{test:'watson',hedef:'Skafolunat bağ instabilitesi'},
     {test:'elson',hedef:'Santral slip, boutonnière öncesi'},{test:'DİP aktif ekstansiyon',hedef:'Mallet parmak'},{test:'DİP aktif fleksiyon',hedef:'FDP avulsiyonu'}],
    tipp:['Düşme sonrası enfiye çukuru hassas ama röntgen normal: skafoid kırığı <b>dışlanmış değildir</b>, immobilize et ve ileri görüntüleme planla.']},
   {ad:'Sinir ve damar haritası',renk:'#ff8f7a',tur:'liste',
    satir:[{test:'froment',hedef:'Ulnar sinir, addüktör pollisis'},{test:'Wartenberg bulgusu',hedef:'Ulnar sinir, 5. parmak abdüksiyonda kalır'},
     {test:'Başparmak opozisyonu',hedef:'Median sinir, APB'},{test:'Bilek ve parmak ekstansiyonu',hedef:'Radial sinir'},
     {test:'allen',hedef:'Radial ve ulnar arter, palmar ark'},{test:'spurling',hedef:'Servikal radikülopatiyi ayır'}],
    tipp:['Şiş, kızarık, fleksiyonda duran ve pasif ekstansiyonda çok ağrıyan parmak → <b>fleksör tenosinovit</b>: acil cerrahi değerlendirme.']}],
  algoritma:{ad:'Poliklinik için hızlı muayene algoritması',adim:['Ağrının ya da uyuşmanın yerini belirle','Travma ve kırmızı bayrakları sorgula','İnspeksiyon: şişlik, deformite, atrofi','Landmarkları palpe et','Aktif ve pasif bilek, parmak hareketleri','Kavrama ve çimdik gücü','Lokalizasyona uygun özel testleri seç','Median, ulnar, radial sinir ve dolaşım','Boyun ve dirseği tara','Bulguları sistematik kaydet'],yildiz:[4],uyari:[2]},
  not:{ad:'Örnek normal el-el bileği muayene notu',metin:'Bilateral el bileği ve parmak aktif ve pasif eklem hareket açıklıkları doğal ve ağrısız. Kavrama ve çimdik gücü simetrik. Phalen, karpal Tinel, Finkelstein ve CMC1 grind negatif. Anatomik enfiye çukurunda hassasiyet yok. Median, ulnar ve radial sinir duyu ve motor muayenesi doğal. Allen testinde her iki arterden dolum normal.',dip:'Gerçek hastada yalnızca uyguladığın testleri kaydet.'},
  tekrar:{ad:'Özellikle tekrar et',kart:[
   {s:'Finkelstein mi, CMC1 grind mi?',c:'Finkelstein: <b>radial stiloid</b> → De Quervain. Grind: <b>başparmak tabanı</b>, eksenel yük + rotasyonla ağrı ve krepitasyon → CMC1 artrozu.'},
   {s:'Düşme sonrası enfiye çukuru hassas, röntgen normal?',c:'Skafoid kırığı <b>dışlanmış değil</b>. İmmobilize et, ileri görüntüleme ya da kontrol röntgeni planla.'},
   {s:'Froment bulgusunda ne görülür?',c:'Kâğıdı tutarken başparmak IP eklemi <b>fleksiyona</b> geçer (FPL ile telafi) → addüktör pollisis zayıf → <b>ulnar sinir</b>.'}]},
  son:'Temel el ve el bileği muayenesi tamamlandı.'};
