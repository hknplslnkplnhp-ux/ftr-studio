// Diz mindmap'i. Kaynak: ders kitabı düzeyinde diz muayenesi + testler-diz.js 'kanit' alanları (PubMed özetleri) + Ottawa diz kuralı özgün çalışmaları. Şema: data/mindmap.js başındaki açıklama.
// Sayılar yalnız okunmuş kaynaklardan; kaynak her sayının yanındaki // yorumunda (PMID). Harita noktaları: js/beden.js YER adları.
export const MM={
  baslik:'Diz muayenesi',alt:'Hızlı tekrar ve klinik Tipps',motto:'Önce mekanizmayı sor, sonra dize dokun.',
  dallar:[
   {ad:'Ağrının yerinden tanıya',renk:'#ff9b54',tur:'harita',
    satir:[{yer:'Ön diz',tani:'Patellofemoral ağrı · patellar instabilite',test:['patella_kaygi','efuzyon','Çömelme provokasyonu'],nokta:'diz_on'},
     {yer:'Patella altı',tani:'Patellar tendinopati · Osgood-Schlatter (adölesan)',test:['Tendon palpasyonu','Tek bacak squat'],nokta:'patella_alti'},
     {yer:'Medial diz',tani:'İç menisküs · İYB · medial gonartroz',test:['eklem_hatti','mcmurray','thessaly','diz_valgus'],nokta:'diz_ic'},
     {yer:'Lateral diz',tani:'İliotibial bant sendromu · dış menisküs · DYB',test:['ober','diz_varus','eklem_hatti'],nokta:'diz_yan'},
     {yer:'Arka diz',tani:'Baker kisti · DVT ayırıcı tanısı',test:['efuzyon','Baldır palpasyonu'],nokta:'diz_arka'}],
    tipp:['Diz muayenesi normal olan, dize yansıyan ağrıda <b>kalçayı</b> muayene et; çocuk ve adölesanda bu kural daha da önemlidir.']},
   {ad:'Çapraz ve yan bağ testleri',renk:'#b49cff',tur:'formul',
    satir:[{test:'lachman',formul:['Hafif fleksiyon','Tibia öne'],amac:'ÖÇB: klinikte en değerli test'},
     {test:'diz_on_cekmece',formul:['Diz bükük','Ayak sabit','Tibia öne'],amac:'ÖÇB, özellikle kronik dizde'},
     {test:'pivot',formul:['Valgus','İç rot.','Ekst. → fleksiyon'],amac:'ÖÇB: dönme instabilitesi'},
     {test:'diz_arka_cekmece',formul:['Önce arka sarkma','Tibia geriye'],amac:'Arka çapraz bağ'},
     {test:'diz_valgus',formul:['Ekstansiyon','Hafif fleksiyon','Valgus'],amac:'İç yan bağ'}],
    tipp:['Pivot shift çok özgüldür: pozitifse ÖÇB yırtığını <b>doğrular</b> (özgüllük %98).', // PMID 16715828 (testler-diz.js pivot.kanit)
     'Akut, şiş dizde kas savunması testi yanıltır: negatif Lachman akut dönemde <b>ÖÇB yırtığını dışlamaz</b>.']},
   {ad:'Menisküs · ÖÇB · Patellar çıkık · Gonartroz',renk:'#ff6fa3',tur:'matris',
    hucre:[{ad:'Menisküs yırtığı',glif:'menisku',etiket:'fibrokartilaj',metin:'Dönerek çömelme, takılma, kilitlenme, eklem çizgisinde ağrı'},
     {ad:'ÖÇB yırtığı',glif:'bag',etiket:'bağ',metin:'Dönme travması, "pop" sesi, hızla gelişen şişlik, boşalma hissi'},
     {ad:'Patellar çıkık',glif:'instabilite',etiket:'stabilite',metin:'Dönerken dizkapağının dışa kayması, ardından şişlik ve kaygı'},
     {ad:'Gonartroz',glif:'eklem',etiket:'dejenerasyon',metin:'İleri yaş, yükle artan ağrı, kısa sabah tutukluğu, kütürtü'}],
    tipp:['Travmadan sonra <b>saatler içinde</b> gelişen şişlik hemartrozu düşündürür (ÖÇB, patellar çıkık, osteokondral kırık); menisküste şişlik daha geç ve azdır.']},
   {ad:'Akut diz travması',renk:'#3fd0c9',tur:'akis',
    adim:[{ne:'Ottawa diz kuralı',bul:'Grafi gerekli mi?'},{ne:'efuzyon',bul:'Eklem içi sıvı · hemartroz'},
     {ne:'lachman',bul:'Ön çapraz bağ'},{ne:'diz_valgus',bul:'İç yan bağ'},{ne:'mcmurray',bul:'Menisküs'}],
    tipp:['Ağrı ve şişlik muayeneyi kısıtlıyorsa <b>birkaç gün sonra muayeneyi tekrarla</b>; ilk muayenenin negatif olması yeterli değildir.'],
    denklem:{arti:['Dönme travması','"Pop" sesi','Hızla gelişen şişlik'],sonuc:'ÖÇB yırtığı şüphesi'}},
   {ad:'Esneklik ve ön diz',renk:'#ff8f7a',tur:'liste',
    satir:[{test:'ober',hedef:'İliotibial bant ve lateral kalça yumuşak dokuları'},{test:'ely',hedef:'Rectus femoris kısalığı'},
     {test:'thomas',hedef:'Kalça fleksiyon kontraktürü'},{test:'Popliteal açı',hedef:'Hamstring esnekliği'}],
    tipp:['Patellofemoral ağrıda yalnız dize bakma: <b>kalça abdüktör ve dış rotator gücünü</b>, alt ekstremite esnekliğini de değerlendir.']},
   {ad:'Yan bağlar · Valgus ↔ Varus',renk:'#f2c94c',tur:'kiyas',
    ust:'Aynı konum, ters yönde kuvvet',motto:'Kuvvet bir yandan itilir; açılan taraf yaralıdır.',
    sol:{test:'diz_valgus',yer:'Diz içi (medial)',suphe:'İç yan bağ yaralanması'},sag:{test:'diz_varus',yer:'Diz dışı (lateral)',suphe:'DYB · arka dış köşe'},
    tipp:['Tam ekstansiyonda da açılma varsa yalnız yan bağ değil, <b>çapraz bağ ve kapsül</b> de yaralanmış olabilir.',
     'Varus pozitifse arka dış köşeyi ayrıntılı değerlendir: gözden kaçarsa çapraz bağ onarımı başarısız olabilir.']},
   {ad:'Ottawa diz kuralı',renk:'#6cb8ff',tur:'sayac',esik:1,
    satir:[{test:'Yaş',man:'55 yaş ve üzeri'}, // PMID 7574120 (Stiell 1995, kuralın türetilmesi)
     {test:'Fibula başı',man:'Fibula başında hassasiyet'},{test:'Patella',man:'İzole patella hassasiyeti'},
     {test:'Fleksiyon',man:'90° fleksiyon yapamama'}, // PMID 7574120
     {test:'Dört adım',man:'Hemen sonra ve muayenede'}], // PMID 7574120 ("four steps")
    tipp:['Tek bir kriter bile varsa <b>grafi</b> istenir. Doğrulama çalışmasında kuralın kırık için duyarlılığı 1,0; negatifse kırık olasılığı çok düşük.']}], // PMID 8594242 (Stiell 1996 JAMA)
  algoritma:{ad:'Poliklinik için hızlı muayene algoritması',adim:['Yer ve mekanizmayı sor','Kırmızı bayrakları dışla','Yürüyüş ve dizilimi gözle','Efüzyonu ara','Landmarkları palpe et','Aktif ve pasif hareketler','Bağ testleri: önce Lachman','Menisküs ve patella testleri','Kalçayı tara, kaydet'],yildiz:[7],uyari:[2]},
  not:{ad:'Örnek normal diz muayene notu',metin:'Bilateral diz inspeksiyonunda şişlik, kızarıklık ve dizilim bozukluğu yok. Efüzyon (sıvazlama testi) negatif. Aktif ve pasif eklem hareket açıklıkları tam ve ağrısız. Eklem çizgisi hassasiyeti yok. Lachman, ön ve arka çekmece, valgus ve varus stres testleri negatif. McMurray, Thessaly ve patellar kaygı negatif. Alt ekstremite nörovasküler muayenesi doğal.',dip:'Gerçek hastada yalnızca uyguladığın testleri kaydet.'},
  tekrar:{ad:'Özellikle tekrar et',kart:[
   {s:'Lachman mı, ön çekmece mi?',c:'Lachman <b>hafif fleksiyonda</b> yapılır, akut dizde daha güvenilirdir. Ön çekmecede hamstring ve menisküs kaymayı frenleyebilir; <b>kronik</b> dizde değerlidir.'},
   {s:'McMurray ile Thessaly arasındaki fark?',c:'McMurray: <b>yüksüz, pasif</b>, tam fleksiyonda. Thessaly: <b>ayakta, yük altında</b>, aktif dönmeyle. İkisi de tek başına tanı koydurmaz.'},
   {s:'Arka dizde şişlik + baldır ağrısı?',c:'Baker kisti (rüptüre olabilir) ya da <b>DVT</b>. Tek taraflı baldır şişliği ve ısı artışı varsa DVT dışlanmadan egzersiz ya da masaj yapılmaz; hekime yönlendir.'},
   {s:'Ottawa diz kuralı ne zaman grafi ister?',c:'Beş kriterden <b>herhangi biri</b> varsa: 55 yaş ve üzeri, fibula başı ya da izole patella hassasiyeti, 90° fleksiyon yapamama, dört adım atamama.'}]}, // PMID 7574120
  son:'Temel diz muayenesi tamamlandı.'};
