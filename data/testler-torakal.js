// Torakal omurga ve göğüs kafesi testleri. Alanlar testler-servikal.js ile aynıdır. Sayısal değerler yalnız 18.12.2026'da NCBI E-utilities ile
// okunan PubMed özetlerinden alınmıştır (docs/torakal-arastirma.md); özette sayı yoksa sayı yazılmaz. Bu dosya hiçbir şey içe aktarmaz.
// video: [id, başlık, süre sn, gösterim başlangıcı sn] | foto: YouTube karesi no (0 = kontrol edilmedi)
const p=(id,kisa,not,ozet=true)=>({url:`https://pubmed.ncbi.nlm.nih.gov/${id}/`,kisa,not,ozet});
const y=(ad,en,katman,o)=>({ad,en,katman,test:[],...o});
const s=(t,p,v)=>({t,p,v});
const A='#d9480f',I='currentColor';const g=x=>`<svg viewBox="0 0 200 150" role="img" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${x}</svg>`;
const ok=d=>`<path d="${d}" stroke="${A}" stroke-width="7"/>`;

export const GRUP={torakal_dizilim:'Dizilim ve skolyoz',torakal_hareket:'Torakal hareketlilik',torakal_kot:'Kaburga ve göğüs kafesi'};

export const TESTLER=[
{id:'adams',ad:'Adams öne eğilme testi',diger:['Adams forward bend test','Forward bending test','Öne eğilme testi'],grup:'torakal_dizilim',tip:'Gözlem',hedef:['torakal_omur','torakal_kaburga'],
amac:'Öne eğilmede sırtta tek taraflı kabarıklık arayarak yapısal skolyozu taramak.',
mek:'Yapısal skolyozda omurlar yalnız yana kaymaz, kendi ekseninde de döner. Göğüs bölgesinde dönen omur kaburgaları arkaya iter. Hasta öne eğilince sırt yatay hale gelir ve dönmenin yarattığı kaburga kamburu bir yanda belirgin kabarıklık olarak görünür. Duruşa bağlı (fonksiyonel) eğrilikte bu kabarıklık öne eğilmede kaybolur.',
hasta:'Ayakta, ayaklar bitişik, dizler düz; sırt açık.',hekim:'Hastanın arkasında, göz hizası sırt yüksekliğinde.',eller:'Hekim dokunmaz; gerekirse skolyometre sırtın en kabarık yerine konur.',
adim:[['Dik duruş','Arkadan omuz, skapula ve bel üçgenlerinin simetrisine bak.'],['Öne eğilme','Hasta kollarını sarkıtarak, avuçları birleşik, belden yavaşça öne eğilir.'],['Arkadan bak','Sırt yataya yaklaşınca göğüs ve bel bölgesinde iki yanı karşılaştır. Bir yanda kabarıklık var mı?'],['Yandan bak','Yandan sırtın profilini izle: keskin açılanma kifoza işaret eder.']],
hareket:'Ayakta gövde fleksiyonu',kuvvet:'Yok; hasta kendisi eğilir',
poz:'Öne eğilmede bir tarafta kalıcı kaburga ya da bel kabarıklığı (gövde asimetrisi).',neg:'Öne eğilmede iki yanın simetrik olması.',
anlam:'Tarama testidir: pozitifse radyografiyle Cobb açısı ölçülmesi gerekir, tanı ve derece grafide konur. Bacak boyu farkı ya da ağrıya bağlı duruş bozukluğu da asimetri yapabilir; oturarak tekrar ayırt etmeye yardımcıdır.',
hata:['Dizleri bükük eğdirmek: pelvis eğilir, yalancı asimetri oluşur.','Yalnız göğüs bölgesine bakmak: bel eğrilikleri gözden kaçar.','Bacak boyu farkını düzeltmeden yorumlamak.'],
kontra:['Akut bel ağrısı ya da öne eğilmeyi engelleyen ağrı','Yakın zamanda omurga cerrahisi'],
sinir:'Göz kararıdır; küçük eğrilikleri kaçırabilir, şişman hastada güçleşir. Skolyometre ölçümü nesnelliği artırır.',
kanit:'Okul taramasında (Cobb ≥10°) duyarlılık %84,37, özgüllük %93,44. Başka bir çalışmada değerlendiriciler arası uyum göğüs bölgesinde iyi, bel bölgesinde zayıf bulundu; 20° ve üzeri göğüs eğriliklerinde skolyometreden daha duyarlıydı.',kay:['torakal_karachalios','torakal_cote'],
tipo:[['ÖNE EĞİL','m'],['KAMBUR?','xl'],['ARKADAN BAK','s']],haf:['Dağ sırtı','Sırt öne eğilince bir yanı dağ sırtı gibi kabarır; düz ova değilse omurlar dönmüştür.'],
benzer:['torakal_rotasyon','Adams dönmüş omurun yarattığı kalıcı şekil bozukluğuna bakar; torakal rotasyon testi hareket açıklığını ölçer.'],video:['7bfp0fcfH7E','SRS Educational Video: Scoliosis Screening Exam',235,174],foto:0,
form:'Adams: (+), öne eğilmede sağ torakal kaburga kamburu; skolyometre ölçümü ve grafi önerildi.',
yas11:'Öne eğilip ellerini aşağı sarkıtıyorsun, ben arkandan bakıyorum. Omurgan düzse sırtın iki yanı aynı yükseklikte. Omurgan kıvrılıp dönmüşse bir yan tepe gibi kabarır.',
uzman:'Oturarak öne eğilmede kabarıklığın sürmesi bacak boyu farkını dışlar. Skolyometreyle ölçülen gövde dönme açısı izlemde kullanılır; eşik değerler tarama programına göre değişir.',
soru:['Adams testinde pozitif bulgu nedir?','Öne eğilmede bir yanda kalıcı kaburga kabarıklığı',['Öne eğilirken bel ağrısı','Parmak uçlarının yere değmemesi','Dik duruşta omuzların eşit olması']]},

{id:'gogus_ekspansiyon',ad:'Göğüs ekspansiyonu ölçümü',diger:['Chest expansion','Thoracic excursion','Göğüs genişlemesi'],grup:'torakal_kot',tip:'Ölçüm',hedef:['torakal_kaburga','torakal_interkostal','torakal_kv_eklem'],
amac:'Derin soluk alıp vermede göğüs çevresi farkını ölçerek göğüs kafesi hareketliliğini değerlendirmek.',
mek:'Soluk alırken kaburgalar kostovertebral eklemler çevresinde yukarı ve dışa döner, göğüs çevresi büyür. Kostovertebral eklemler ya da kaburga-kıkırdak bağlantıları sertleştiğinde (ankilozan spondilit gibi) ya da ağrı soluğu kısıtladığında iki ölçüm arasındaki fark azalır.',
hasta:'Ayakta ya da oturur, kollar yanda, göğüs açık.',hekim:'Hastanın önünde.',eller:'İki el mezuranın uçlarını göğsün önünde tutar; mezura dördüncü kaburga aralığı hizasında çevreyi sarar.',
adim:[['Mezurayı yerleştir','Mezurayı dördüncü kaburga aralığı hizasında, yere paralel sar.'],['Tam soluk ver','Hasta soluğunu sonuna kadar verir; çevreyi oku.'],['Tam soluk al','Hasta derin ve sonuna kadar soluk alır; çevreyi yeniden oku.'],['Farkı kaydet','İki ölçüm arasındaki farkı santimetre olarak yaz; en iyisini almak için tekrarla.']],
hareket:'Derin inspirasyon ve ekspirasyon',kuvvet:'Yok; hasta soluk çabası gösterir',
poz:'Hasta yaşı ve cinsiyetine göre belirgin azalmış ekspansiyon ya da izlemde azalma.',neg:'Yaşa uygun ve simetrik göğüs genişlemesi.',
anlam:'Tanı testi değildir; göğüs kafesi hareketliliğini izlemek için kullanılır. Ankilozan spondilitte hastalık izleminin bir parçasıdır. Ölçüm yeri ve komut aynı tutulursa tekrarlanabilirliği iyidir.',
hata:['Mezurayı her ölçümde farklı yüksekliğe koymak.','Hastanın omuzlarını kaldırarak solumasına izin vermek.','Tek ölçümle yetinmek: en az iki deneme gerekir.'],
kontra:['Akut kaburga kırığı ya da şiddetli göğüs ağrısı','Ağır solunum sıkıntısı'],
sinir:'Normal değerler yaş, cinsiyet ve vücut yapısıyla değişir; obezite ve meme dokusu ölçümü zorlaştırır.',
kanit:'Tanısal doğruluk değil, ölçüm güvenirliği çalışılmıştır: mezura tekniğinde sınıf içi korelasyon 0,81–0,91.',kay:['torakal_bockenhauer'],
tipo:[['SOLUK VER','s'],['SOLUK AL','xl'],['FARK = cm','m']],haf:['Akordeon','Soluk alınca akordeonun körüğü açılır; paslı menteşeler varsa körük az açılır.'],
benzer:['kot_yaylanma','Ekspansiyon bütün göğüs kafesinin hareketini ölçer; kaburga yaylanması tek bir kaburganın eklem oyununu sınar.'],video:['SumtVr5c1Qg','Chest Expansion Test for Ankylosing Spondylitis',137,22],foto:2,
form:'Göğüs ekspansiyonu: dördüncü kaburga aralığında 2,5 cm; önceki ölçüme göre azalmış.',
yas11:'Göğsüne bir mezura sarıyorum. Önce bütün havanı veriyorsun, sonra derin nefes alıyorsun. Göğsün ne kadar genişlediğine bakıyoruz; kaburgaların paslı kapı gibi sertse az genişler.',
uzman:'Ölçüm üst (aksilla) ve alt (ksifoid) düzeyde ayrı ayrı alınabilir; izlemde aynı düzey ve aynı komut kullanılmalıdır.',
soru:['Göğüs ekspansiyonu ölçümü neyi değerlendirir?','Göğüs kafesinin soluk sırasındaki hareketliliğini',['Kaburga kırığını kesin olarak','Akciğer kapasitesini doğrudan','Skolyoz derecesini']]},

{id:'kot_yaylanma',ad:'Kaburga yaylanma testi',diger:['Rib spring test','Rib springing','Kostotransvers eklem oyunu'],grup:'torakal_kot',tip:'Pasif',hedef:['torakal_kv_eklem','torakal_kaburga'],
amac:'Tek bir kaburgaya arkadan nazik itme vererek kostotransvers eklemin hareketliliğini ve ağrısını değerlendirmek.',
mek:'Kaburga arkada omurun transvers çıkıntısıyla kostotransvers eklemi yapar. Kaburga açısına önden arkaya doğru verilen yaylanma kuvveti bu eklemi kaydırır. Eklem sertse yaylanma azalır; eklem ya da kaburga tahriş olmuşsa hastanın tanıdığı ağrı ortaya çıkar.',
hasta:'Yüzüstü, kollar yanda ya da sedyeden sarkık.',hekim:'Test edilen tarafta, hastaya dönük.',eller:'Bir elin ayası ya da başparmakları kaburga açısında, dikenin yaklaşık bir el eni yanında; öbür el üstten destekler.',
adim:[['Kaburgayı bul','Dikenden yana kayarak kaburga açısını palpe et; kaburgayı say.'],['Nazik yaylanma','Kaburga açısına önden arkaya, kaburganın yönüne uygun hafif eğik ritmik itme ver.'],['Karşılaştır','Komşu kaburgalar ve karşı tarafla yaylanma miktarını ve ağrıyı karşılaştır.']],
hareket:'Kostotransvers eklemde önden arkaya kayma',kuvvet:'Kaburga açısından aşağı (önden arkaya) ritmik itme',
poz:'Komşulara göre belirgin azalmış yaylanma ve tanıdık lokal ya da göğse yayılan ağrı.',neg:'Komşularla benzer, ağrısız yaylanma.',
anlam:'Mekanik kaburga kaynaklı ağrıyı destekler; tek başına tanı koydurmaz. Ağrı, öykü ve diğer bulgularla birlikte değerlendirilir.',
hata:['Kaburga yerine transvers çıkıntıya bastırmak.','Sert ve hızlı itme: koruyucu kasılma yapar.','Karşı tarafla karşılaştırmamak.'],
kontra:['Kaburga kırığı ya da kırık şüphesi','Osteoporoz, kemik metastazı','Akut göğüs ağrısında kardiyak ya da akciğer nedenleri dışlanmadan'],
sinir:'Elle algılanan hareketin değerlendiriciler arasında uyumu sınırlıdır; ağrı yanıtı daha tutarlı bir bulgudur.',
kanit:'Okunan özetlerde kaburga yaylanma testine özgü güvenirlik ya da doğruluk değeri bulunmadı. Torakal hareket palpasyonunda değerlendiriciler arası uyumun genelde zayıf, iki değerlendirici de eminken daha iyi olduğu bildirilmiştir.',kay:['torakal_cooperstein'],
tipo:[['KABURGA AÇISI','m'],['YAYLAN','xl'],['KOMŞUYLA KIYASLA','s']],haf:['Piyano tuşu','Tuşlara tek tek basarsın; takılan ya da ses veren tuş sorunlu olandır.'],
benzer:['torakal_pa','Kaburga yaylanması kostotransvers eklemi sınar; torakal PA yaylanma dikenden omur segmentini sınar.'],video:['5ed1fbHCxgY','Rib Joint Play | Costotransversal Joint Assessment & Mobilization',218,44],foto:2,
form:'Kaburga yaylanma: sağ 6. kaburga belirgin sert ve tanıdık ağrılı; komşu kaburgalar ve sol taraf normal.',
yas11:'Sırtındaki kaburgalara tek tek, piyano tuşu gibi hafifçe bastırıyorum. Her biri biraz esneyip geri gelmeli. Biri sıkışmışsa esnemez ya da acıtır.',
uzman:'Birinci kaburga oturarak, boyun yana eğilmiş konumda ayrı bir teknikle sınanır. Tedavide aynı tutuş derecelendirilmiş mobilizasyon olarak kullanılır.',
soru:['Kaburga yaylanma testi hangi eklemi sınar?','Kostotransvers eklem',['Sternoklaviküler eklem','Faset eklemi L5–S1','Glenohumeral eklem']]},

{id:'torakal_rotasyon',ad:'Oturarak torakal rotasyon',diger:['Seated thoracic rotation test','Thoracic rotation ROM','Gövde rotasyon testi'],grup:'torakal_hareket',tip:'Aktif',hedef:['torakal_omur','torakal_kv_eklem'],
amac:'Pelvis sabitken göğüs omurgasının iki yana dönme açıklığını ölçüp karşılaştırmak.',
mek:'Oturuşta pelvis ve bel bölgesi sabitlenir; bel omurlarının yapısı dönmeye zaten az izin verir. Bu nedenle gövdenin dönmesinin büyük bölümü göğüs omurgasından gelir. Bir yanda belirgin azalma o yandaki segmentlerin ya da kaburga eklemlerinin sertliğini düşündürür.',
hasta:'Taburede oturur, dizler bitişik, ayaklar yerde; kollar göğüste çapraz.',hekim:'Hastanın üstünden ya da arkasından görecek konumda.',eller:'Hekim pelvisi ve dizleri sabitleyebilir; açı gonyometre ya da telefon eğim ölçeriyle okunur.',
adim:[['Başlangıç','Hasta dik oturur, kolları göğüste çapraz; pelvis ve dizler sabit.'],['Sağa dönme','Hasta gövdesini sonuna kadar sağa döndürür; açıyı ve ağrıyı kaydet.'],['Sola dönme','Aynı şekilde sola döndürür; iki yanı karşılaştır.']],
hareket:'Aktif torakal rotasyon',kuvvet:'Yok; hasta kendisi döner',
poz:'Bir yanda belirgin azalmış dönme ya da dönmede tanıdık sırt ağrısı.',neg:'İki yana simetrik ve ağrısız dönme.',
anlam:'Tanı testi değil, hareket ölçümüdür. Asimetri boyun, omuz ve bel sorunlarında da torakal katkının araştırılmasına yol gösterir; tedavi izleminde kullanılır.',
hata:['Pelvisin dönmesine izin vermek: açı yanlış büyür.','Hastanın yana eğilerek dönmeyi artırması.','Başla dönmeyi gövde dönmesi sanmak.'],
kontra:['Akut omurga kırığı şüphesi','Yeni omurga ya da göğüs cerrahisi'],
sinir:'Ölçüm yöntemine göre normal değerler değişir; aynı yöntemle izlem yapılmalıdır.',
kanit:'Tanısal doğruluk değil, ölçüm güvenirliği çalışılmıştır: sağlıklı erişkinlerde beş ölçüm tekniği için değerlendiriciler arası 0,85–0,94, değerlendirici içi 0,86–0,95. Lomber kilitli rotasyon testinde boyun ağrılı hastalarda değerlendirici içi 0,99, değerlendiriciler arası 0,98.',kay:['torakal_johnson','torakal_yoshida','torakal_feijen'],
tipo:[['PELVİS SABİT','s'],['DÖN','xl'],['SAĞ = SOL?','m']],haf:['Döner kapı','Kapının alt menteşesi sabit, üst kanat döner; bir yana takılıyorsa o yandaki menteşe paslıdır.'],
benzer:['torakal_pa','Rotasyon testi bütün bölgenin hareket açıklığını ölçer; PA yaylanma hangi segmentin sert ya da ağrılı olduğunu arar.'],video:['fXd4ozI-Ojk','TPI Screen Test 12 - Seated Thoracic Rotation Test : Spine Rotational Mobility',96,0],foto:2,
form:'Oturarak torakal rotasyon: sağa 50°, sola 30° ve sol orta sırtta tanıdık ağrı.',
yas11:'Taburede oturuyorsun, kalçan kıpırdamıyor. Kollarını göğsünde çaprazlayıp gövdeni bir sağa, bir sola döndürüyorsun. İki yan aynı kadar dönmeli.',
uzman:'Dört ayak üstünde lomber kilitli rotasyon testi bel katkısını daha iyi dışlar; sporcularda (yüzme, golf) sık kullanılır.',
soru:['Oturarak torakal rotasyonda pelvis neden sabitlenir?','Dönmeyi göğüs omurgasına ayırmak için',['Kaburga kırığını aramak için','Sinir kökünü germek için','Kalça dönmesini ölçmek için']]},

{id:'torakal_pa',ad:'Torakal PA yaylanma',diger:['Thoracic PA spring test','Central PA pressure','Posteroanterior segmental mobility'],grup:'torakal_hareket',tip:'Pasif',hedef:['torakal_omur','torakal_kv_eklem'],
amac:'Diken çıkıntılarına arkadan öne nazik itmeyle sert ya da ağrılı göğüs segmentini bulmak.',
mek:'Diken çıkıntısına verilen arkadan öne kuvvet, o omuru komşularına göre öne kaydırır ve faset eklemlerle disk üzerinde küçük bir hareket yaratır. Sertleşmiş ya da tahriş olmuş segmentte yaylanma azalır ve hastanın tanıdığı ağrı ortaya çıkar.',
hasta:'Yüzüstü, kollar yanda, baş nötral.',hekim:'Hastanın yanında, test edilen segmentin üstünde.',eller:'Bir elin pisiform kemiği ya da iki başparmak diken çıkıntısında; dirsekler düz, kuvvet gövdeden gelir.',
adim:[['Dikeni bul','Diken çıkıntılarını yukarıdan aşağı say ve işaretle.'],['PA itme','Dikene arkadan öne ritmik, nazik itme ver; yaylanmayı hisset.'],['Segment segment ilerle','Komşu dikenlere geç; sertliği ve tanıdık ağrıyı karşılaştır.']],
hareket:'Segmentte önden arkaya pasif kayma',kuvvet:'Diken çıkıntısından aşağı (sedyeye doğru) ritmik itme',
poz:'Bir segmentte komşularına göre belirgin sertlik ve tanıdık ağrı.',neg:'Bütün segmentlerde benzer, ağrısız yaylanma.',
anlam:'Belirti veren segmenti bulmaya ve tedaviyi yönlendirmeye yarar. Ağrının yeniden oluşturulması, hissedilen sertlikten daha güvenilir bilgi verir.',
hata:['Parmak uçlarıyla sert bastırmak: yüzeysel ağrı yapar.','Hızlı ve büyük kuvvet: koruyucu kasılma oluşur.','Diken düzeyini yanlış saymak.'],
kontra:['Kırık, osteoporoz ya da kemik metastazı şüphesi','Kırmızı bayraklar (gece ağrısı, açıklanamayan kilo kaybı)','Akut enfeksiyon ya da enflamatuvar tutulum'],
sinir:'Değerlendiriciler arası uyum sınırlıdır; uygulayıcının güveni arttıkça uyum iyileşir.',
kanit:'PA yaylanmanın doğruluğu için özetlerde değer bulunmadı. Torakal hareket palpasyonunda değerlendiriciler arası sınıf içi korelasyon genelde 0,31; iki değerlendirici de çok eminken 0,83. Orta torakal segmentte pasif fizyolojik hareket testinde kappa 0,27–0,65.',kay:['torakal_cooperstein','torakal_brismee'],
tipo:[['DİKEN','m'],['BAS','xl'],['HANGİ BASAMAK?','s']],haf:['Merdiven','Basamaklara tek tek basarsın; gıcırdayan ya da sert olanı bulursun.'],
benzer:['kot_yaylanma','PA yaylanma diken üzerinden segmenti sınar; kaburga yaylanması kaburga açısından kostotransvers eklemi sınar.'],video:['EFkHkXrNwZY','Thoracic Segmental Mobility Assessment',295,0],foto:1,
form:'Torakal PA: T6–T7 belirgin sert ve tanıdık ağrılı; T4–T5 ve T8–T9 normal yaylanma.',
yas11:'Sırtındaki kemik çıkıntılarına sırayla hafifçe bastırıyorum, merdiven basamağı gibi. Her biri biraz esnemeli. Esnemeyen ya da acıtan basamak sorunlu olandır.',
uzman:'Tek taraflı PA (transvers çıkıntı üzerinden) dönme bileşeni ekler. Ağrı yanıtı tedavi sonrası yeniden sınanarak değişim izlenir.',
soru:['Torakal PA yaylanmada en anlamlı bulgu hangisidir?','Segmentte tanıdık ağrının ortaya çıkması',['Bütün segmentlerde eşit esneme','Bacağa yayılan elektriklenme','Göğüs çevresinde artış']]},

{id:'kot_kompresyon',ad:'Kaburga kompresyon testi',diger:['Rib compression test','Thoracic compression test','Göğüs sıkıştırma testi'],grup:'torakal_kot',tip:'Provokasyon',hedef:['torakal_kaburga','torakal_interkostal'],
amac:'Travma sonrası göğüs kafesini uzak noktalardan sıkıştırarak kaburga kırığı ya da ezilmesi şüphesini sınamak.',
mek:'Göğüs kafesi bir halkadır. Önden arkaya ya da iki yandan verilen bası halkayı büker ve gerilim kaburga boyunca dağılır. Kırık ya da çatlak kaburga, bası uygulanan yerden uzakta olsa bile kırık hattında keskin ağrı verir; yumuşak doku ezilmesinde ağrı daha çok bastırılan yerde kalır.',
hasta:'Oturur ya da sırtüstü.',hekim:'Hastanın yanında.',eller:'Önce bir el sternumda, öbürü sırtta; sonra iki el göğsün iki yan duvarında.',
adim:[['Ağrı yerini sor','Ağrılı noktayı göstermesini iste; doğrudan bastırma.'],['Önden arkaya bası','Bir el sternumda, öbür el sırtta; iki eli yavaşça birbirine yaklaştır.'],['İki yandan bası','Eller göğsün yan duvarlarında; yavaşça içe doğru sıkıştır. Uzaktaki keskin ağrıyı sor.']],
hareket:'Yok',kuvvet:'Göğüs kafesine önden arkaya, sonra iki yandan sıkıştırma',
poz:'Bası uygulanan yerden uzakta, belirli bir kaburgada keskin ağrı.',neg:'Ağrı olmaması ya da yalnız bastırılan yerde yüzeysel hassasiyet.',
anlam:'Kırık şüphesini destekler ama tanı koydurmaz. Kesin tanı görüntülemeyle konur; solunum sıkıntısı, hipoksi ya da ağır travmada test beklenmeden acil değerlendirme yapılır.',
hata:['Ağrılı noktanın üstüne bastırmak: amaç uzaktan sıkıştırmaktır.','Hızlı ve sert sıkıştırmak.','Pnömotoraks ve iç organ yaralanması bulgularını gözden kaçırmak.'],
kontra:['Belirgin göğüs deformitesi ya da yelken göğüs','Solunum sıkıntısı, hipoksi','Bilinen kırık: test gereksiz'],
sinir:'Kas yaralanmaları ve kostokondrit de sıkıştırmayla ağrı verebilir; yaşlı hastada küçük travmayla kırık olabileceği unutulmamalıdır.',
kanit:'Okunan özetlerde kompresyon testinin kırık için duyarlılık ve özgüllüğü bulunmadı. Yaşlılarda düşük enerjili göğüs travmasında yan kompresyon hassasiyeti hastaların %21,3’ünde vardı ve tek değişkenli analizde göğüs içi patolojiyle ilişkiliydi, çok değişkenli analizde bağımsız belirleyici değildi. Künt travmada palpasyon hassasiyeti ile göğüs ağrısının anlamlı göğüs içi yaralanma için duyarlılığı %90.',kay:['torakal_kurt','torakal_rodriguez'],
tipo:[['SIKIŞTIR','xl'],['UZAKTA AĞRI?','m'],['KIRIK ŞÜPHESİ','s']],haf:['Fıçı çemberi','Fıçıyı iki yandan sıkarsın; çatlak çember, eline uzak yerinden bile sızlar.'],
benzer:['gogus_ekspansiyon','Kompresyon testi dışarıdan bası verip kırık ağrısını arar; ekspansiyon ölçümü soluğun açtığı genişlemeyi ölçer.'],video:['yDYE02T4jvg','Rib Compression Test',49,0],foto:1,
form:'Kaburga kompresyon: (+), iki yandan sıkıştırmada sağ 7. kaburga yan duvarında keskin ağrı; grafi istendi.',
yas11:'Göğüs kafesin bir fıçı gibi. İki yanından hafifçe sıkıyorum. Bir kaburgan çatlaksa, elimin olmadığı yerden bile acır.',
uzman:'Yaşlılarda ve osteoporozda düşük enerjili travmada bile kırık sıktır; görüntüleme kararında öykü, solunum bulguları ve muayene birlikte değerlendirilir.',
soru:['Kaburga kompresyon testinde pozitif bulgu nedir?','Bası yerinden uzakta bir kaburgada keskin ağrı',['Bastırılan yerde hafif hassasiyet','Göğüs çevresinin artması','Kola yayılan uyuşma']]}];
for(const t of TESTLER)t.vtarih='18.12.2026';

export const KAYNAK={
torakal_karachalios:p(10586455,'Karachalios 1999 · Spine','Okul taramasında Adams testinin skolyoz için duyarlılık ve özgüllüğü.'),
torakal_cote:p(9563110,'Côté 1998 · Spine','Skolyometre ve Adams testinin doğruluğu ve değerlendiriciler arası uyumu.'),
torakal_bockenhauer:p(17596587,'Bockenhauer 2007 · J Am Osteopath Assoc','Mezurayla göğüs ekskürsiyonu ölçümünün güvenirliği.'),
torakal_johnson:p(22488230,'Johnson 2012 · J Athl Train','Sağlıklı erişkinlerde beş torakal rotasyon ölçüm tekniğinin güvenirliği.'),
torakal_yoshida:p(38638709,'Yoshida 2024 · Cureus','Boyun ağrılı hastalarda lomber kilitli torakal rotasyon testinin güvenirliği.'),
torakal_feijen:p(29793122,'Feijen 2018 · Phys Ther Sport','Genç yüzücülerde lomber kilitli rotasyon testinin güvenirliği.'),
torakal_cooperstein:p(22027031,'Cooperstein 2010 · J Chiropr Med','Torakal hareket palpasyonunda değerlendiriciler arası uyum ve uygulayıcı güveni.'),
torakal_brismee:p(16762664,'Brismée 2006 · J Manipulative Physiol Ther','Orta torakal segmentte pasif fizyolojik hareket testinin güvenirliği.'),
torakal_rodriguez:p(16631976,'Rodriguez 2006 · Ann Emerg Med','Künt göğüs travmasında seçici göğüs grafisi için klinik değişkenler.'),
torakal_kurt:p(42900917,'Kurt 2026 · West J Emerg Med','Yaşlılarda düşük enerjili göğüs travmasında BT endikasyonları ve muayene bulguları.')};

export const YAPI={
torakal_omur:y('Torakal omurlar (T1–T12)','thoracic vertebrae','kemik',{konum:'Boyun ile bel omurları arasında; her biri bir çift kaburgayla eklemleşir.',fonk:'Göğüs kafesinin arka direği; dönme ve yana eğilmeye izin verir, fleksiyon-ekstansiyon kaburgalarca sınırlanır.',palp:'Diken çıkıntıları sırt orta hattında; yukarıda C7’den aşağı sayılır.',klinik:'Yapısal skolyozda omurlar dönerek kaburga kamburu oluşturur; segment sertliği PA yaylanmayla aranır.',pato:'Skolyoz, Scheuermann kifozu, osteoporotik çökme kırığı',gor:'Ayakta tüm omurga grafisi (Cobb açısı), MRG.',reh:'Torakal mobilizasyon, ekstansiyon ve rotasyon egzersizleri, postür eğitimi.',test:['adams','torakal_rotasyon','torakal_pa']}),
torakal_kv_eklem:y('Kostovertebral ve kostotransvers eklemler','costovertebral and costotransverse joints','eklem',{konum:'Kaburga başının omur cisimleriyle, kaburga boynunun transvers çıkıntıyla yaptığı eklemler.',fonk:'Solunumda kaburganın yukarı-dışa dönmesine eksen olur.',klinik:'Sertleşmesi göğüs ekspansiyonunu azaltır; tahrişi sırttan göğse yayılan ağrı yapabilir.',pato:'Eklem işlev bozukluğu, ankilozan spondilitte tutulum',reh:'Kaburga mobilizasyonu, soluk egzersizleri.',test:['kot_yaylanma','gogus_ekspansiyon','torakal_rotasyon','torakal_pa']}),
torakal_kaburga:y('Kaburgalar (2–12)','ribs','kemik',{konum:'Arkada omurlardan öne sternuma ya da kıkırdak kenara uzanan kemik halkalar.',fonk:'Göğüs organlarını korur, solunum hareketine katılır.',palp:'Arkada kaburga açısı dikenin yaklaşık bir el eni yanında; yanda ve önde doğrudan ele gelir.',klinik:'Travmada kırık sık görülür; komşu akciğer ve organ yaralanması araştırılmalıdır.',pato:'Kaburga kırığı, kostokondrit, stres kırığı',gor:'Göğüs grafisi, BT; ultrason kırığı gösterebilir.',test:['kot_kompresyon','kot_yaylanma','adams','gogus_ekspansiyon']}),
torakal_interkostal:y('İnterkostal kaslar','intercostal muscles','kas',{konum:'Kaburgalar arasındaki aralıklarda, dış ve iç katman.',origo:'Üstteki kaburganın alt kenarı',insertio:'Alttaki kaburganın üst kenarı',fonk:'Soluk sırasında kaburgaları kaldırır ya da indirir, aralığı sabitler.',inn:'İnterkostal sinirler (T1–T11)',klinik:'Zorlanma ve ezilmeleri kaburga kırığına benzer ağrı verebilir.',test:['gogus_ekspansiyon','kot_kompresyon']})};

export const ANLATIM={
adams:[s('Hastanın sırtına arkadan bakıyoruz. Önce dik duruşta omuzlar, kürek kemikleri ve bel çizgileri eşit mi, ona bak.',0,['omur','egri']),s('Hasta dizlerini bükmeden, kollarını sarkıtarak öne eğiliyor. Sırt yataya yaklaştıkça kaburgalar görünür hale geliyor.',1,['omur','kaburga']),s('Yapısal skolyozda omurlar kendi ekseninde de döner ve kaburgaları arkaya iter. Bir yanda kalıcı bir tepe oluşur: kaburga kamburu.',2,['kambur','kaburga']),s('Kambur görürsen bu bir tarama bulgusudur. Eğriliğin derecesi grafide ölçülür.',3,['kambur'])],
gogus_ekspansiyon:[s('Göğsü yukarıdan, bir dilim gibi görüyoruz. Mezurayı dördüncü kaburga aralığı hizasında sar.',0,['mezura','kaburga']),s('Hasta bütün soluğunu veriyor. Kaburgalar içe ve aşağı iniyor, çevre küçülüyor. Bu sayıyı oku.',1,['kaburga','mezura']),s('Şimdi derin bir soluk alıyor. Kaburgalar omurgadaki eklemlerin çevresinde yukarı ve dışa dönüyor, çevre büyüyor.',2,['kaburga','interkostal']),s('İki ölçüm arasındaki fark göğüs kafesinin hareketliliğidir. Eklemler sertse fark küçük kalır.',3,['mezura'])],
kot_yaylanma:[s('Bir göğüs omurunu yukarıdan görüyoruz. Kaburga, arkada omurun yan çıkıntısıyla küçük bir eklem yapıyor.',0,['kt_eklem','kaburga']),s('Elini kaburga açısına koy ve önden arkaya doğru hafif, ritmik it. Kaburga eklemde biraz kayıp geri gelmeli.',1,['kaburga','kuvvet']),s('Eklem sertse kaburga az yaylanır; tahriş varsa hastanın tanıdığı ağrı çıkar. Komşu kaburgalar ve öbür yanla karşılaştır.',2,['kt_eklem']),s('Kırık şüphesi varsa bu testi yapma; önce görüntüleme gerekir.',2,['kaburga'])],
torakal_rotasyon:[s('Hasta taburede oturuyor, kolları göğsünde çapraz. Pelvis sabit kaldığı için dönme göğüs omurgasından gelecek.',0,['omur']),s('Gövdesini sağa döndürüyor. Her göğüs omuru bir öncekine göre biraz dönüyor, kaburgalar da onunla birlikte.',1,['omur','kaburga']),s('Sonra sola dönüyor. İki yanı karşılaştır. Bir yanda belirgin kısıtlılık ya da tanıdık ağrı varsa not et.',2,['omur','kt_eklem']),s('Pelvisin kaymasına ya da gövdenin yana eğilmesine izin verme; yoksa açı olduğundan büyük görünür.',2,['omur'])],
torakal_pa:[s('Hasta yüzüstü yatıyor. Bir göğüs omurunu yukarıdan görüyoruz; arkada diken çıkıntısı var.',0,['diken','omur']),s('Elinin ayasını dikene koy ve sedyeye doğru, ritmik ve nazik it. Omur komşusuna göre biraz öne kayar.',1,['diken','kuvvet']),s('Basamak basamak aşağı in. Sert ya da tanıdık ağrıyı veren segment, aradığın segmenttir.',2,['omur','faset']),s('Elle hissedilen sertlik kişiden kişiye değişebilir. Hastanın tanıdığı ağrının ortaya çıkması daha güvenilir bir ipucudur. Kuvveti hep aynı, yavaş ve ritmik tut.',2,['diken','omur'])],
kot_kompresyon:[s('Göğsü yukarıdan bir halka gibi görüyoruz. Önce hastaya ağrıyan yeri sor ama oraya bastırma.',0,['kaburga','kirik']),s('Bir elin göğüs kemiğinde, öbürü sırtta. Halkayı önden arkaya yavaşça sıkıştır.',1,['sternum','kuvvet']),s('Şimdi iki yandan sıkıştır. Halka bükülür; çatlak bir kaburga, elinin uzağında bile keskin ağrı verir.',2,['kirik','kaburga']),s('Test kırığı kesinleştirmez. Soluk darlığı ya da ağır travma varsa testi bekleme, hastayı hemen görüntülemeye ve acil değerlendirmeye yönlendir.',2,['kaburga'])]};

export const METAFOR={
adams:g(`<path d="M20 120h160"/><path d="M30 120c20-40 50-60 70-60s50 20 70 60"/><path d="M95 62c10-22 30-26 40-4" fill="${I}" fill-opacity=".15"/>${ok('M118 20v26m-10-10 10 10 10-10')}`),
gogus_ekspansiyon:g(`<path d="M40 40l20 70 20-70 20 70 20-70 20 70 20-70"/>${ok('M30 75H8m10-10-10 10 10 10M170 75h22m-10-10 10 10-10 10')}`),
kot_yaylanma:g(`<path d="M30 120V50h140v70M58 50v70M86 50v70M114 50v70M142 50v70"/><rect x="86" y="50" width="28" height="40" fill="${I}" fill-opacity=".15"/>${ok('M100 10v30m-10-10 10 10 10-10')}`),
torakal_rotasyon:g(`<path d="M100 20v110"/><path d="M100 40h60v70h-60"/><ellipse cx="100" cy="125" rx="60" ry="10"/>${ok('M60 30a50 18 0 1 0 80 0m-14-8 14 8-12 10')}`),
torakal_pa:g(`<path d="M20 130h40v-25h40v-25h40v-25h40"/>${ok('M120 10v35m-10-10 10 10 10-10')}`),
kot_kompresyon:g(`<ellipse cx="100" cy="75" rx="50" ry="55"/><path d="M52 55h96M52 95h96"/><path d="M128 40l8 8-6 6" stroke="${A}" stroke-width="4"/>${ok('M10 75h28m-10-10 10 10-10 10M190 75h-28m10-10-10 10 10 10')}`)};

export const DURUM={
adams:['torakal_skolyoz',[{e:0,kam:0},{e:.6,kam:.3},{e:1,kam:1},{e:1,kam:1}]],
gogus_ekspansiyon:['torakal_kafes',[{ins:.5,mez:1},{ins:0,mez:1},{ins:1,mez:1},{ins:1,mez:1,fark:1}]],
kot_yaylanma:['torakal_segment',[{kot:0},{kot:1},{kot:1,kisit:1}]],
torakal_rotasyon:['torakal_segment',[{rot:0},{rot:1},{rot:-.6,kisit:1}]],
torakal_pa:['torakal_segment',[{pa:0},{pa:1},{pa:1,kisit:1}]],
kot_kompresyon:['torakal_kafes',[{ins:.5,kirik:.4},{ins:.5,ap:1,kirik:.6},{ins:.5,yan:1,kirik:1}]]};

export const SEMA_V=['omur','egri','kaburga','kambur','mezura','interkostal','sternum','kirik','kt_eklem','diken','faset','kuvvet'];
