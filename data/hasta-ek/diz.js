// Simüle hasta notunda vaka dosyasının boş bıraktığı bölümleri tamamlayan EK soru-yanıtlar: DİZ bölgesi (js/anamnez-hasta.js birleştirir).
// Anahtar: vaka id. Değer: {bölüm id: [{s: soru, y: hastanın yanıtı, n: öğretici not, h: SOCRATES harf sırası (yalnız socrates'te)}]}.
// Yazım kuralları ve denetim: tools/hasta-ek-denetle.mjs (başındaki açıklama). Buradaki her kayıt Claude tarafından yazıldı: HEKİM KONTROLÜ BEKLİYOR.
export const EK={
'gonartroz':{
 socrates:[
  {h:2,s:'Nasıl bir ağrı? Sızı mı, batma mı, yanma mı?',y:'Künt bir sızı, derinden ağrıyor. Yanma ya da elektrik çarpması gibi bir şey yok.',n:'Künt ve derin sızı eklem ve kemik kaynaklı mekanik ağrıya uyar. Yanıcı, elektrik çarpar nitelik sinir kaynağını düşündürürdü.'},
  {h:3,s:'Ağrınız dizinizden başka bir yere yayılıyor mu?',y:'Hayır, dizimde kalıyor. Baldırıma ya da uyluğuma inmiyor.',n:'Dizde kalan ağrı eklemin kendisini gösterir. Uyluktan dize inen ağrı kalçayı, bacak boyunca inen ağrı bel kaynaklı sinir kökünü düşündürür.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, merdiven inerken ve gece ayrı ayrı söyler misiniz?',y:'Otururken 2, merdiven inerken 7. Gece ağrım olmuyor.',n:'Şiddeti üç durumda ayrı sormak mekanizmayı gösterir: yükle yükselip dinlenmeyle düşen değer mekanik ağrıdır. Aynı sayılar tedavi yanıtını izlemek için başlangıç ölçüsü olur.'}],
 lokomotor:[
  {s:'Dizinizi tam büküp tam düzeltebiliyor musunuz?',y:'Tam bükemiyorum, yerde diz üstü oturamıyorum. Tam düz de olmuyor gibi.',n:'Artrozda önce hareketin son açıları kaybolur. Hastanın günlük dildeki tarifi, muayenede ölçeceğin bükme ve düzeltme kaybını önceden haber verir.'},
  {s:'Başka eklemlerinizde ağrı ya da şişlik var mı?',y:'Yok, yalnız sağ dizim.',n:'Tek eklemle sınırlı tablo yerel mekanik nedeni destekler. Birden çok eklemin, özellikle el eklemlerinin tutulması sistemik hastalığı düşündürürdü.'}],
 noro:[
  {s:'Bacağınızda uyuşma, karıncalanma ya da güçsüzlük var mı?',y:'Hayır, uyuşma yok. Gücüm yerinde.',n:'Diz ağrısı bel kaynaklı sinir kökünden de yansıyabilir. Duyu ve güç yakınmasının olmaması ağrının kaynağını eklemde tutar.'},
  {s:'Yürürken dengenizi kaybettiğiniz ya da düştüğünüz oldu mu?',y:'Hayır, düşmedim.',n:'İleri yaşta diz ağrısı ve uyluk kası zayıflığı düşme riskini artırır. Düşme öyküsü egzersiz planını ve ev içi güvenlik önerilerini etkiler.'}],
 bayrak:[
  {s:'Daha önce kanser geçirdiniz mi? Yakın zamanda enfeksiyon geçirdiniz mi, dizinize iğne ya da başka bir girişim yapıldı mı?',y:'Hayır, hiçbiri olmadı.',n:'Kanser öyküsü kemiğe yayılımı, yakın enfeksiyon ve eklem girişimi eklem enfeksiyonunu akla getirir. Yanıtın olumsuz olması mekanik tabloyu destekler.'},
  {s:'Kemik erimesi hastalığınız var mı? Uzun süre kortizon kullandınız mı?',y:'Bildiğim kemik erimem yok. Kortizon kullanmadım.',n:'Kemik erimesi ve uzun süreli kortizon, belirgin travma olmadan da kırık ve yetmezlik kırığı riskini artırır. Yaşlı kadında bu soru atlanmaz.'}],
 romato:[
  {s:'Sedef hastalığınız, gözünüzde ağrılı kızarıklık, uzun süren ishal ya da ağız ve göz kuruluğunuz oldu mu?',y:'Hayır, hiçbiri olmadı.',n:'Diz, spondiloartrit ve bağ dokusu hastalıklarında da tutulabilir. Sistem sorgusunun temiz olması inflamatuvar artrit olasılığını azaltır.'},
  {s:'Size daha önce gut ya da romatizma tanısı kondu mu? Ayak başparmağınız hiç birden şişip kızardı mı?',y:'Hayır, öyle bir tanı konmadı. Parmağım da hiç şişmedi.',n:'Kristal artritleri ani başlayan, kızarık ve çok ağrılı ataklarla gelir ve dizi de tutabilir. Atak öyküsünün olmaması yavaş seyirli artrozla uyumludur.'}],
 bolge:[
  {s:'Çömeldiğinizde ya da alçak bir yerden kalkarken ne oluyor?',y:'Çömelmek ağrıtıyor, o yüzden pek çömelmiyorum. Kalkarken dizimin içi sızlıyor.',n:'Derin bükülmede eklem yüzeylerine binen yük artar. Çömelme güçlüğü hem dizkapağı eklemini hem iç bölmeyi düşündürür; muayenede bükmenin son açısına bakılır.'},
  {s:'Dizinizin şeklinde zamanla bir değişiklik, içe ya da dışa eğrilme fark ettiniz mi?',y:'Sağ dizim biraz dışa doğru yay gibi oldu sanki.',n:'İç bölme kıkırdağı inceldikçe diz dışa doğru yaylanır ve yük daha da içe kayar. Hastanın fark ettiği şekil değişikliği ayakta inspeksiyonla doğrulanır.'}],
 islev:[
  {s:'Ne kadar yürüyebiliyorsunuz? Baston kullanıyor musunuz?',y:'Yarım saat kadar yürüyorum, sonra dizim ağrıyınca oturuyorum. Baston kullanmıyorum.',n:'Yürüme süresi işlev kaybının basit ölçüsüdür ve izlemde yeniden sorulur. Artrozda tedavi kararını grafideki görüntü değil, ağrı ve işlev kaybı verir.'},
  {s:'Giyinirken, banyoda, tuvalette zorlanıyor musunuz?',y:'Hepsini kendim yapıyorum. Yalnız alaturka tuvalete oturamıyorum.',n:'Öz bakımda bağımsızlık korunmuş. Derin bükme isteyen işlerdeki güçlük, ev içi düzenleme önerisinin konusudur.'},
  {s:'Ev işlerinizi yapabiliyor musunuz? En çok hangisi zorluyor?',y:'Yapıyorum ama yerleri silerken, alt dolaplara eğilirken zorlanıyorum. Pazar dönüşü merdiven zor geliyor.',n:'Ev hanımında ev işi mesleki yüktür. Çömelme, diz çökme ve yük taşıyarak merdiven çıkma dizi en çok yükleyen işlerdir; aktivite düzenlemesi bunlar üzerinden anlatılır.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Komşularla sabah yürüyüşüne çıkardım, bıraktım.',n:'Hastanın vazgeçtiği etkinlik somut tedavi hedefidir. Artrozda hareketi bırakmak kası zayıflatır; hedef yürüyüşe ayarlanmış yükle geri dönmektir.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Tansiyonum var, sabahları bir tansiyon ilacı alıyorum. Başka hastalığım yok.',n:'Eşlik eden hastalıklar tedavi seçimini sınırlar: ağrı kesici yazmadan önce tansiyon, böbrek, kalp ve mide öyküsü sorulur.'},
  {s:'Kan sulandırıcı kullanıyor musunuz? İlaç alerjiniz, mide ya da böbrek rahatsızlığınız var mı?',y:'Kan sulandırıcı kullanmıyorum. Alerjim yok, midemden ve böbreklerimden şikâyetim olmadı.',n:'Kan sulandırıcı kullanımı eklem içi enjeksiyon kararını, mide ve böbrek öyküsü ağrı kesici seçimini değiştirir; her hastada sorulur.'},
  {s:'Dizinizden daha önce sakatlandınız mı? Ameliyat geçirdiniz mi?',y:'Hayır, sakatlık olmadı. Ameliyat da olmadım.',n:'Geçirilmiş menisküs ya da bağ yaralanması ve diz ameliyatı artrozu hızlandıran etkenlerdir. Olmamaları yaşa bağlı birincil artrozu düşündürür.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'Hayır, ikisini de kullanmam.',n:'Sosyal öykü her hastada kısaca alınır; ilaç seçimini ve genel sağlık önerilerini etkiler.'},
  {s:'Bu şikâyetle doktora gittiniz mi? Ne yapıldı, ne kadar fayda gördünüz?',y:'Doktora ilk kez geliyorum. Ara sıra eczaneden ağrı kesici krem alıp sürdüm, biraz rahatlattı. Film çekilmedi.',n:'Önceki tedavi ve yanıtı sonraki adımı belirler. Egzersiz ve eğitim henüz denenmemişse ilk basamak tedavi daha başlamamış demektir.'},
  {s:'Ailenizde romatizmal hastalığı olan var mı?',y:'Bildiğim yok.',n:'Ailede inflamatuvar romatizmal hastalık bulunması, eklem yakınmasında inflamatuvar nedenleri daha dikkatli aramayı gerektirir.'}]},

'patellofemoral':{
 socrates:[
  {h:2,s:'Nasıl bir ağrı? Künt mü, batıcı mı, yanıcı mı?',y:'Künt, derinden bir sızı. Yanma ya da elektriklenme yok.',n:'Künt, derin ve yeri tam gösterilemeyen ağrı dizkapağı ekleminden kaynaklanan ağrının tipik tarifidir. Yanıcı nitelik sinir kaynağını düşündürürdü.'},
  {h:3,s:'Ağrınız uyluğunuza, baldırınıza ya da kalçanıza yayılıyor mu?',y:'Hayır, dizkapağımın çevresinde kalıyor.',n:'Genç hastada diz ağrısı kalçadan ya da belden yansıyabilir. Yayılımın olmaması ve ağrının diz hareketiyle çıkması kaynağı dizde tutar.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, merdiven inerken ve gece ayrı ayrı söyler misiniz?',y:'Dinlenirken 1, uzun oturup kalkınca ve merdiven inerken 6. Gece ağrımıyor.',n:'Yükle yükselen, dinlenmeyle düşen şiddet mekanik ağrıyı gösterir. Bu sayı, koşu yükü ayarlanırken haftalık izlem ölçüsü olarak kullanılır.'}],
 lokomotor:[
  {s:'Hareket ederken dizkapağınızdan ses geliyor mu?',y:'Hayır, fark etmedim.',n:'Ağrısız eklem sesi tek başına hastalık göstermez. Ağrılı kütürtü şişlikle birlikteyse kıkırdak yüzeyi düşünülür.'},
  {s:'Başka eklemlerinizde ağrı var mı?',y:'Yok, yalnız dizlerim; sağ daha çok.',n:'Patellofemoral ağrı sıklıkla iki taraflıdır. Dizler dışında eklemlerin de tutulması sistemik bir nedeni düşündürürdü.'}],
 noro:[
  {s:'Bacağınızda uyuşma, karıncalanma ya da güçsüzlük var mı?',y:'Hayır, hiçbiri yok.',n:'Duyu ve güç yakınmasının olmaması sinir kaynaklı ağrıdan uzaklaştırır. Muayenede bulunan kalça kası zayıflığı sinir hasarı değil, kontrol ve kondisyon eksikliğidir.'}],
 bayrak:[
  {s:'İstemeden kilo verdiniz mi? Daha önce kanser geçirdiniz mi?',y:'Hayır, kilom aynı. Kanser geçirmedim.',n:'Genç hastada diz çevresi kemik tümörlerinin sık görüldüğü yerdir. Kilo kaybı ve gece ağrısı yoksa ve ağrı yükle orantılıysa bu olasılık geri planda kalır.'},
  {s:'Dizinizde kızarıklık ya da sıcaklık artışı oldu mu? Yakın zamanda enfeksiyon geçirdiniz mi?',y:'Hayır, kızarmadı, ısınmadı. Enfeksiyon da geçirmedim.',n:'Sıcak ve kızarık eklem inflamasyon ya da enfeksiyon bulgusudur. Akut sıcak, şiş ve ağrılı eklemde ateş olmasa bile eklem enfeksiyonu düşünülür.'},
  {s:'Koşarken kemiğin üstünde tek noktada, her adımda artan bir ağrınız oluyor mu? Adet düzeninizde değişiklik var mı?',y:'Öyle tek noktada bir ağrım yok. Adetlerim düzenli.',n:'Yükünü hızlı artıran koşucuda stres kırığı akla gelir. Çok koşan genç kadında yetersiz beslenme ve adet düzensizliği kemik stres kırığı riskini artırır.'}],
 romato:[
  {s:'Sabahları dizlerinizde tutukluk oluyor mu?',y:'Hayır, sabah rahat kalkıyorum.',n:'Uzun süren sabah tutukluğu ve hareketle açılma inflamatuvar eklem hastalığını düşündürür. Olmaması mekanik tabloyu destekler.'},
  {s:'Sedef hastalığınız, topuk ağrınız, gözünüzde ağrılı kızarıklık ya da uzun süren ishaliniz oldu mu?',y:'Hayır, hiçbiri olmadı.',n:'Genç erişkinde iki taraflı diz yakınmasında spondiloartrit ipuçları bir kez sorulur. Olmamaları mekanik nedeni destekler ama tek başına dışlamaz.'}],
 islev:[
  {s:'Ne kadar yürüyebiliyorsunuz? Koşabiliyor musunuz?',y:'Düz yolda istediğim kadar yürüyorum. Koşuya çıkıyorum ama ağrı yüzünden erken bırakıyorum.',n:'Yürümenin korunup koşunun kısıtlanması, sorunun yapısal hasar değil yük ile kapasite arasındaki dengesizlik olduğunu düşündürür.'},
  {s:'Giyinirken, banyoda, tuvalette zorlanıyor musunuz?',y:'Hayır, hepsini rahat yapıyorum. Yalnız yerden bir şey alırken çömelmiyorum, eğiliyorum.',n:'Öz bakım tam bağımsız. Hastanın çömelmekten kaçınması, bükülü dizde yük taşımanın ağrıyı çıkardığını gösteren günlük bir kanıttır.'},
  {s:'Derslerinize devam edebiliyor musunuz? Derste oturmak sizi nasıl etkiliyor?',y:'Devam ediyorum. Uzun derste dizimi uzatacak yer arıyorum, arada kalkıp dolaşıyorum.',n:'Uzun süre bükülü dizle oturmak dizkapağı eklemindeki basıncı sürdürür. Arada kalkmak ve dizi uzatmak basit ve etkili bir aktivite düzenlemesidir.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Hafta sonu uzun koşularımı bıraktım.',n:'Hastanın bıraktığı etkinlik tedavi hedefidir. Amaç koşuyu yasaklamak değil, ağrısız sınırda sürdürüp yükü basamak basamak geri getirmektir.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Hayır, hastalığım yok, ilaç kullanmıyorum.',n:'Genç ve sağlıklı hastada da özgeçmiş kısaca sorulur; ilaç ve hastalık öyküsü ağrı kesici seçimini ve ayırıcı tanıyı etkiler.'},
  {s:'Kan sulandırıcı ya da kortizon kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Uzun süreli kortizon kemiği zayıflatır ve stres kırığı riskini artırır. Alerji öyküsü ilaç yazmadan önce her hastada sorulur.'},
  {s:'Dizlerinizden daha önce sakatlandınız mı? Ameliyat geçirdiniz mi?',y:'Hayır, sakatlık da ameliyat da olmadı.',n:'Önceki travma ya da ameliyat eklem içi yapısal hasarı akla getirir. Olmaması, aşırı yüklenmeye bağlı işlevsel tabloyu destekler.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'Sigara içmiyorum. Alkolü arkadaş ortamında nadiren alırım.',n:'Sosyal öykü kısaca alınır; genel sağlık önerilerinin ve ilaç seçiminin parçasıdır.'},
  {s:'Bu şikâyetle doktora gittiniz mi? Ne denediniz, ne kadar fayda gördünüz?',y:'Gitmedim. Koşudan sonra buz koydum, bir iki kez ağrı kesici aldım; o an için rahatlattı. Film çekilmedi.',n:'Buz ve ağrı kesici belirtiyi geçici yatıştırır, yük ve hareket kontrolü sorununu çözmez. Görüntüleme yapılmamış olması eksiklik değildir; tanı kliniktir.'}]},

'on-capraz':{
 socrates:[
  {h:0,s:'Şu an ağrınız dizinizin neresinde?',y:'Tam bir yer gösteremiyorum, dizimin içi, derinde. Dış tarafına bastırınca biraz hassas.',n:'Eklem içi bağ yaralanmasında ağrı derin ve yaygın tarif edilir. Eklem çizgisinde hassasiyet eşlik eden menisküs hasarı için uyarıdır.'},
  {h:2,s:'Nasıl bir ağrı? Künt mü, batıcı mı, yanıcı mı?',y:'Künt bir sızı. Asıl derdim ağrı değil, dizime güvenememek.',n:'Bağ yetmezliğinde ilk haftalardan sonra ağrı geri plana düşer, öne güvensizlik ve boşalma geçer. Hastanın asıl yakınmasını ayırmak tedavi hedefini belirler.'},
  {h:3,s:'Ağrınız dizinizden başka bir yere yayılıyor mu?',y:'Hayır, yalnız dizimde.',n:'Dizle sınırlı ağrı kaynağı eklemde tutar. Baldıra yayılan ağrı ve gerginlik olsaydı, yaralanma sonrası hareketsizliğe bağlı damar sorunları da düşünülürdü.'},
  {h:6,s:'Ağrınızı ne artırıyor, ne yapınca rahatlıyorsunuz?',y:'Dönmeye çalışınca ve merdiven inerken sızlıyor. Düz yürürken, dinlenirken rahatım.',n:'Dönme ve merdiven inme, ön çapraz bağın denetlediği kayma ve dönme kuvvetlerini artırır. Düz yürümede rahatlık bu bağ yetmezliğinde beklenen bir durumdur.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, merdiven inerken ve gece ayrı ayrı söyler misiniz?',y:'Dinlenirken 1, merdiven inerken 4. Gece ağrım yok.',n:'Düşük ağrı puanı hasarın küçük olduğunu göstermez. Bağ yırtığında işlev kaybını ağrı değil boşalma belirler.'}],
 lokomotor:[
  {s:'Dizinizdeki şişlik tamamen geçti mi?',y:'Çok azaldı ama tam geçmedi, hâlâ hafif şiş.',n:'Eklemde kalan sıvı uyluk ön kasının kasılmasını refleks olarak baskılar. Şişliği yatıştırmak ön rehabilitasyonun ilk hedeflerindendir.'},
  {s:'Öbür dizinizde ya da başka bir ekleminizde şikâyet var mı?',y:'Yok. Sol dizim sağlam.',n:'Sağlam karşı diz, bağ testlerinde karşılaştırma ölçütüdür. Öne kayma miktarı ve son his her zaman iki dizde karşılaştırılarak yorumlanır.'}],
 noro:[
  {s:'Ayağınızda ya da bacağınızda uyuşma, karıncalanma var mı? Ayağınızı yukarı kaldırabiliyor musunuz?',y:'Uyuşma yok. Ayağımı rahat kaldırıyorum.',n:'Peroneal sinir fibula başının çevresinden geçer ve ciddi diz yaralanmalarında zedelenebilir. Ayağı yukarı kaldıramama ve ayak sırtında uyuşma bu sinirin hasarını gösterir.'}],
 bayrak:[
  {s:'Sakatlıktan sonra ayağınızda soğukluk, solukluk ya da morarma oldu mu?',y:'Hayır, ayağım hep normaldi.',n:'Birden çok bağın koptuğu yaralanmalarda diz çıkıp kendiliğinden yerine oturmuş olabilir ve diz arkasındaki atardamar zedelenebilir. Ayak dolaşımı bu yüzden sorulur ve muayenede nabız aranır.'},
  {s:'Ateşiniz oldu mu? Diziniz kızarıp ısındı mı? Dinlenirken de geçmeyen, giderek artan ağrınız var mı?',y:'Hayır. Ateşim olmadı, dizim kızarmadı, ağrı da giderek azaldı.',n:'Travma sonrası şiş dizde de enfeksiyon kapısı kapatılır. Ateş, kızarıklık ve giderek artan istirahat ağrısı mekanik yaralanmanın beklenen seyri değildir.'}],
 romato:[
  {s:'Sabahları dizinizde tutukluk oluyor mu? Daha önce sakatlık olmadan bir ekleminiz şişti mi?',y:'Hayır, tutukluk olmuyor. Daha önce hiçbir eklemim kendiliğinden şişmedi.',n:'Travma olmadan yineleyen eklem şişliği inflamatuvar ya da kristal artritini düşündürür. Burada şişliğin tek ve açık bir travmatik nedeni var.'}],
 islev:[
  {s:'Ne kadar yürüyebiliyorsunuz? Merdiven inip çıkabiliyor musunuz?',y:'Düz yolda istediğim kadar yürüyorum. Merdiveni çıkıyorum; inerken dizim boşalacak gibi olduğu için tutunuyorum.',n:'Düz yürüme korunurken merdiven inme ve dönmede güvensizlik, bağ yetmezliğinin günlük hayattaki karşılığıdır. İşlev sorusu boşalmanın ne kadar sık ve hangi işte olduğunu gösterir.'},
  {s:'Giyinirken, banyoda, tuvalette zorlanıyor musunuz?',y:'Hayır, hepsini kendim yapıyorum.',n:'Öz bakım tam bağımsız. Kısıtlanan alan dönme ve sıçrama içeren üst düzey etkinliklerdir.'},
  {s:'Ne iş yapıyorsunuz? İşinize devam edebiliyor musunuz?',y:'Bir spor mağazasında çalışıyorum, gün boyu ayaktayım. İşe gidiyorum ama depoya inip çıkarken dikkat ediyorum.',n:'İşin ve sporun dize yüklediği dönme ve sıçrama miktarı, konservatif tedavi ile cerrahi arasındaki tartışmanın temel verisidir.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Maçları ve antrenmanı bıraktım. Basketbola dönmek istiyorum.',n:'Dönme içeren spora dönme isteği tedavi seçimini doğrudan etkiler; hedef hastayla birlikte konuşulur. Boşalan dizle sahaya dönmek menisküs ve kıkırdağa yeni hasar ekler.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Hayır, hastalığım yok, ilaç kullanmıyorum.',n:'Özgeçmiş genç sporcuda da kısaca alınır; olası ameliyat ve ilaç kararlarında gerekir.'},
  {s:'Kan sulandırıcı ya da kortizon kullanıyor musunuz? Kolay morarma, uzun süren kanama ya da ilaç alerjiniz var mı?',y:'Hiçbiri yok.',n:'Saatler içinde şişen dizde eklem içine kanama düşünülür. Kan sulandırıcı kullanımı ya da kanama eğilimi küçük travmada da kanama yapabilir; bu yüzden sorulur.'},
  {s:'Bu dizinizden ya da öbür dizinizden daha önce sakatlandınız mı? Ameliyat geçirdiniz mi?',y:'Hayır, ilk ciddi sakatlığım. Ameliyat olmadım.',n:'Önceki diz yaralanması ve boşalma öyküsü, yırtığın yeni mi eski mi olduğunu ve eşlik eden hasar olasılığını değiştirir.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'Kullanmıyorum.',n:'Sigara doku iyileşmesini olumsuz etkiler; cerrahi seçeneği konuşulan hastada sosyal öykü bu yüzden de önemlidir.'},
  {s:'Sakatlıktan sonra doktora gittiniz mi? Ne yapıldı, ne kadar fayda gördünüz?',y:'Kulübün masörü buz ve bandaj yaptı, birkaç gün dinlendim. Şişlik azaldı ama güvensizlik geçmedi. Doktora ilk kez geliyorum, film ya da emar çekilmedi.',n:'Şişliğin geçmesi bağın iyileştiğini göstermez. Hızlı şişen ve sonrasında boşalan diz, bağ muayenesi ve gerekirse görüntüleme yapılmadan kapatılmaz.'}]},

'meniskus':{
 socrates:[
  {h:2,s:'Nasıl bir ağrı? Künt mü, batıcı mı, yanıcı mı?',y:'Çömelip dönünce keskin, batıcı bir ağrı. Diğer zamanlarda hafif bir sızı.',n:'Belli bir harekette gelen keskin, batıcı ağrı sıkışan bir yapıyı düşündürür. Menisküs yırtığında ağrı çoğu zaman bu biçimde, harekete bağlı ve anlıktır.'},
  {h:3,s:'Ağrınız dizinizden başka bir yere yayılıyor mu?',y:'Hayır, dizimin iç yanında kalıyor.',n:'Noktasal ve yayılmayan ağrı yerel yapısal kaynağı gösterir. Dizin iç yanına kalçadan da ağrı yansıyabilir; yayılım sorusu bu yüzden atlanmaz.'},
  {h:6,s:'Hangi hareket ağrıyı artırıyor? Ne yapınca rahatlıyorsunuz?',y:'Derin çömelince ve ayağım yerdeyken dönünce batıyor. Düz yürürken, dizimi zorlamayınca rahatım.',n:'Derin bükme ve yük altında dönme menisküsün arka bölümünü sıkıştırır. Ağrıyı çıkaran hareketler muayenede seçeceğin provokasyon testlerinin mantığıdır.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, çömelirken ve gece ayrı ayrı söyler misiniz?',y:'Dinlenirken 1, çömelip dönerken 7. Gece ağrım yok.',n:'Dinlenmede düşük, belirli harekette yüksek puan mekanik ağrıdır. Başlangıç değeri, konservatif tedaviye yanıtı izlemek için kaydedilir.'}],
 lokomotor:[
  {s:'Öbür dizinizde ya da başka bir ekleminizde şikâyet var mı?',y:'Yok, yalnız sol dizim.',n:'Tek eklemde, belirli bir olayla başlayan tablo yerel yapısal nedeni gösterir. Sağlam diz muayenede karşılaştırma ölçütüdür.'}],
 noro:[
  {s:'Bacağınızda ya da ayağınızda uyuşma, karıncalanma, güçsüzlük var mı?',y:'Hayır, yok.',n:'Duyu ve güç yakınması olmaması sinir kaynağından uzaklaştırır. Dizin “boşalması” ile kas güçsüzlüğü ayrı şeylerdir; hasta hangisini kastettiğini tarif etmelidir.'}],
 bayrak:[
  {s:'O gün düştünüz mü, dizinize darbe geldi mi? Sonrasında üstüne basabildiniz mi?',y:'Düşmedim, darbe almadım. O gün de sonrasında da basabildim.',n:'Düşme, doğrudan darbe ve yük verememe kırık olasılığını gündeme getirir. Kırık olasılığı provokasyon testlerinden önce değerlendirilir.'},
  {s:'İstemeden kilo verdiniz mi? Daha önce kanser geçirdiniz mi? Yakın zamanda enfeksiyon ya da dizinize girişim oldu mu?',y:'Hayır, hiçbiri olmadı.',n:'Açık bir mekanik öykü olsa da malignite ve enfeksiyon grubundan en az bir soru sorulur. “Yok” yanıtı da kayda geçen bir bulgudur.'}],
 romato:[
  {s:'Sabahları dizinizde tutukluk oluyor mu? Daha önce sakatlık olmadan bir ekleminiz şişti mi?',y:'Hayır, tutukluk olmuyor. Daha önce eklemim şişmedi.',n:'Travmasız yineleyen şişlik ve uzun sabah tutukluğu inflamatuvar artriti düşündürür. Burada şişlik tek bir olayı izlemiş ve hafif kalmış.'},
  {s:'Sedef hastalığınız, gözünüzde ağrılı kızarıklık ya da uzun süren ishaliniz oldu mu?',y:'Hayır.',n:'Tek dizde şişlik spondiloartritlerin de başvuru biçimi olabilir. Sistem sorgusunun temiz olması ve açık mekanizma, yapısal nedeni öne alır.'}],
 bolge:[
  {s:'Diziniz kilitlendiğinde hangi pozisyondaydınız, nasıl açıldı?',y:'Çömelmiş çalışıyordum, kalkarken dizim yarı bükülü kaldı. Bacağımı sallayınca açıldı.',n:'Gerçek kilitlenmede diz belli bir açıda mekanik olarak takılır ve bir manevrayla açılır. Ağrı yüzünden dizi düzeltememek ise yalancı kilitlenmedir; ayrım öyküyle yapılır.'},
  {s:'Dizinizdeki şişlik şimdi nasıl?',y:'Hafif bir şişlik hâlâ var, pek değişmiyor.',n:'Menisküs yırtığında sıvı az olur ve geç ortaya çıkar. Büyük ve hızlı gelişen şişlik bağ kopması ya da kırık yönünde düşündürürdü.'}],
 islev:[
  {s:'Ne kadar yürüyebiliyorsunuz? Merdiven çıkabiliyor musunuz?',y:'Düz yolda istediğim kadar yürüyorum, merdiveni de çıkıyorum.',n:'Düz yürüme ve merdivenin korunması, kısıtlılığın derin bükme ve dönmeye özgü olduğunu gösterir. Bu, aktivite düzenlemesinin neyi hedefleyeceğini söyler.'},
  {s:'Giyinirken, banyoda, tuvalette zorlanıyor musunuz?',y:'Hepsini kendim yapıyorum. Yalnız çömelmem gereken yerde çömelmiyorum, eğiliyorum.',n:'Öz bakım bağımsız. Hastanın kendiliğinden çömelmekten kaçınması, ağrıyı çıkaran konumu zaten bulduğunu gösterir.'},
  {s:'İşinize devam edebiliyor musunuz? Hangi iş hareketleri şikâyetinizi artırıyor?',y:'Çalışıyorum ama priz ve pano işlerinde çömelemiyorum, alçak tabureye oturarak yapıyorum. Merdivene çıkarken dikkat ediyorum.',n:'Çömelerek ve dönerek çalışma bu hastanın mesleki yüküdür. Tabure gibi basit bir düzenleme, işi bırakmadan menisküsü sıkıştıran konumu azaltır.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Hafta sonu halı sahaya giderdim, bıraktım.',n:'Dönme içeren spor yırtık menisküsü zorlar; geçici ara verilmesi uygundur. Spora dönüş, rehabilitasyonun somut hedefi olarak konuşulur.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Hayır, hastalığım yok, ilaç kullanmıyorum.',n:'Eşlik eden hastalık ve ilaçlar ağrı kesici seçimini ve olası girişim kararını etkiler; her hastada sorulur.'},
  {s:'Kan sulandırıcı ya da kortizon kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Kan sulandırıcı kullanımı eklem girişimlerinde kanama riskini artırır. Alerji öyküsü ilaç yazmadan önce her hastada sorulur.'},
  {s:'Bu dizinizde daha önce sakatlık, takılma ya da ameliyat oldu mu?',y:'Hayır, ilk kez oluyor.',n:'Önceki takılma ve sakatlık öyküsü eski bir yırtığı ya da bağ yetmezliğini düşündürürdü. İlk kez olması, tabloyu altı hafta önceki olaya bağlar.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'Kullanmıyorum.',n:'Sosyal öykü kısaca alınır; doku iyileşmesi ve genel sağlık önerileri açısından değer taşır.'},
  {s:'Bu şikâyetle doktora gittiniz mi? Ne yapıldı, ne kadar fayda gördünüz?',y:'İşyeri hekimine gösterdim; ağrı kesici ve krem verdi, biraz dinlen dedi. Ağrıyı aldı ama takılma geçmedi. Film ya da emar çekilmedi.',n:'Ağrı kesici mekanik engeli ortadan kaldırmaz. Takılma ve kilitlenme gibi mekanik belirtilerin sürmesi, yırtığın tipini görmek için görüntülemeyi anlamlı kılar.'}]},

'ic-yan-bag':{
 socrates:[
  {h:2,s:'Nasıl bir ağrı? Künt mü, keskin mi, yanıcı mı?',y:'Bastırınca ve dönünce keskin, gerilir gibi. Dinlenirken hafif bir sızı.',n:'Gerilmeyle gelen keskin ağrı zedelenmiş bağı düşündürür. Yanıcı, elektrik çarpar nitelik olsaydı sinir zedelenmesi de akla gelirdi.'},
  {h:3,s:'Ağrınız dizinizden başka bir yere yayılıyor mu?',y:'Hayır, dizimin iç kenarında kalıyor.',n:'Bağ boyunca yerel kalan ağrı yaralanan yapıyı gösterir. Baldıra inen ağrı ve gerginlik, yaralanma sonrası damar sorunları açısından ayrıca sorgulanırdı.'},
  {h:5,s:'Ağrınız sürekli mi, gelip gidiyor mu? İlk günden bu yana azaldı mı, arttı mı?',y:'Hareketle geliyor, dinlenince azalıyor. İlk günlere göre her gün biraz daha iyi. Gece ağrıyla uyanmıyorum.',n:'Günler içinde azalan, hareketle ilişkili ağrı yumuşak doku yaralanmasının beklenen seyridir. Giderek artan ya da istirahatte süren ağrı gözden kaçan bir hasarı düşündürür.'},
  {h:6,s:'Ağrınızı ne artırıyor, ne yapınca rahatlıyorsunuz?',y:'Dönerken ve dizim içe doğru zorlanınca artıyor. Dinlenince, buz koyunca azalıyor.',n:'Dizi içe açan kuvvet iç yan bağı gerer; ağrıyı çıkaran hareket yaralanma mekanizmasının küçük bir tekrarıdır. Koruyucu dizliğin mantığı da bu kuvveti kesmektir.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, dönerken ve gece ayrı ayrı söyler misiniz?',y:'Dinlenirken 2, dönerken 6. Gece ağrım yok.',n:'Başlangıç puanı kaydedilir; rehabilitasyonda yük artışı ağrının seyrine göre ayarlanır.'}],
 lokomotor:[
  {s:'O çarpışmada başka bir yeriniz, ayak bileğiniz ya da kalçanız incindi mi?',y:'Hayır, yalnız dizim.',n:'Temaslı yaralanmada komşu eklemler de sorulur. Hastanın en çok ağrıyan yere odaklanması başka bir yaralanmayı gölgede bırakabilir.'},
  {s:'İç taraftaki şişlik ilk günden beri arttı mı?',y:'İç tarafta hafif bir şişlik var, artmadı.',n:'İç yan bağ eklem dışı bir yapıdır; yaralanmasında şişlik yerel ve hafif kalır. Tüm dizi dolduran büyük şişlik eklem içi ek hasarı düşündürür.'}],
 noro:[
  {s:'Ayağınızı ve parmaklarınızı yukarı kaldırırken güçsüzlük fark ettiniz mi? Yürürken ayağınızın ucu takılıyor mu?',y:'Hayır, ayağımı rahat kaldırıyorum, takılmıyor.',n:'Peroneal sinir fibula başının çevresinde yüzeyeldir ve diz yaralanmalarında zedelenebilir. Ayak ucunun takılması bu sinirin ya da L5 kökünün tutulduğunu gösterir.'}],
 bayrak:[
  {s:'Çarpışmadan sonra dizinizde şekil bozukluğu oldu mu? Diziniz yerinden çıkıp girmiş gibi hissettiniz mi?',y:'Hayır, şekli bozulmadı, çıkma olmadı.',n:'Kendiliğinden yerine oturmuş diz çıkığı ilk bakışta sıradan bir burkulma gibi görünebilir. Şekil bozukluğu ya da çıkma tarifi varsa damar ve sinir muayenesi öne alınır.'},
  {s:'Ateşiniz oldu mu? Diziniz kızarıp belirgin biçimde ısındı mı?',y:'Hayır, ateşim olmadı. Dizim kızarmadı.',n:'Travma sonrası dizde de enfeksiyon sorusu sorulur. Akut sıcak, şiş ve ağrılı eklemde ateş olmasa bile eklem enfeksiyonu düşünülür.'}],
 romato:[
  {s:'Sabahları eklemlerinizde tutukluk olur mu? Daha önce sakatlık olmadan bir ekleminiz şişti mi?',y:'Hayır. Daha önce eklemlerimde şişme, ağrı olmadı.',n:'Travma öyküsü açık olsa da romatolojik tarama bir kez yapılır. Önceden var olan inflamatuvar hastalık, travma sonrası şişliğin yorumunu değiştirirdi.'}],
 islev:[
  {s:'Ne kadar yürüyebiliyorsunuz? Merdiven inip çıkabiliyor musunuz?',y:'Yavaş ve dikkatli yürüyorum. Merdiveni çıkıyorum, inerken tutunuyorum.',n:'Yük verebilmek ve yürüyebilmek hem kırıktan uzaklaştırır hem de erken hareket ve tolere edilen yükle başlanabileceğini gösterir.'},
  {s:'Giyinirken, banyoda, tuvalette zorlanıyor musunuz?',y:'Hayır, hepsini kendim yapıyorum.',n:'Öz bakım bağımsız. Akut yaralanmada işlev sorusu, hastanın koltuk değneği ya da yardımcı araca gereksinimini de ortaya koyar.'},
  {s:'Ne iş yapıyorsunuz? İşinize devam edebiliyor musunuz?',y:'Bankada masa başı çalışıyorum. İşe gidiyorum, otururken sorun olmuyor.',n:'İşin fiziksel yükü, işe dönüş zamanını ve dizliğin gün içinde nasıl kullanılacağını belirler. Masa başı işte çalışmayı sürdürmek çoğu zaman mümkündür.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Hafta sonu maçına çıkamadım, antrenmanı bıraktım.',n:'Spora dönüş bu hastanın hedefidir. Dönüş takvimi süreye göre değil, ağrısız hareket, güç ve yön değiştirme basamaklarının tamamlanmasına göre belirlenir.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Hayır, hastalığım yok, ilaç kullanmıyorum.',n:'Özgeçmiş kısa da olsa alınır; ağrı kesici seçimi ve olası görüntüleme kararında gerekir.'},
  {s:'Kan sulandırıcı ya da kortizon kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Kan sulandırıcı kullanan hastada travma sonrası kanama ve şişlik daha fazla olur. Alerji öyküsü ilaç yazmadan önce sorulur.'},
  {s:'Bu dizinizden daha önce sakatlandınız mı? Ameliyat geçirdiniz mi?',y:'Hayır, ilk kez sakatlanıyorum. Ameliyat olmadım.',n:'Önceki bağ yaralanması gevşekliğin eski mi yeni mi olduğunu karıştırır. İlk yaralanmada karşı dizle karşılaştırma daha güvenilirdir.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'Sigara içmiyorum. Alkolü nadiren alırım.',n:'Sosyal öykü kısaca alınır; doku iyileşmesi ve genel sağlık önerilerinin parçasıdır.'},
  {s:'Sakatlıktan sonra doktora gittiniz mi? Ne yaptınız, ne kadar fayda gördünüz?',y:'Doktora ilk kez geliyorum. Eczaneden bandaj ve ağrı kesici aldım, buz koydum; biraz rahatlattı. Film çekilmedi.',n:'Film çekilmemiş olması tek başına eksiklik değildir. Travmalı dizde grafi kararı klinik ölçütlerle verilir; ölçütler yoksa kırık olasılığı düşüktür.'}]},

'patellar-tendinopati':{
 socrates:[
  {h:2,s:'Nasıl bir ağrı? Künt mü, keskin mi, yanıcı mı?',y:'Zıplarken ve yere inerken bıçak gibi keskin. Otururken künt bir sızı.',n:'Yük anında keskin, sonrasında künt sızı tendon kaynaklı ağrının tipik tarifidir. Yanıcı ya da elektrik çarpar nitelik sinir kaynağını düşündürürdü.'},
  {h:3,s:'Ağrınız o noktadan başka bir yere yayılıyor mu?',y:'Hayır, hep aynı noktada kalıyor.',n:'Tendinopatide ağrı yerinde kalır ve yük arttıkça yayılmadan şiddetlenir. Yaygınlaşan ağrı başka bir kaynağı aramayı gerektirir.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, zıplarken ve antrenmanın ertesi günü ayrı ayrı söyler misiniz?',y:'Dinlenirken 1, zıplayıp inerken 7, antrenmanın ertesi günü 5.',n:'Tendinopatide ağrı puanı yük ayarının pusulasıdır. Yük sırasında ve ertesi gün verilen puan, tendonun o yükü kaldırıp kaldıramadığını gösterir.'}],
 lokomotor:[
  {s:'Dizinizi tam büküp tam açabiliyor musunuz?',y:'Evet, tam bükülüyor, tam açılıyor.',n:'Tendinopati eklem dışı bir sorundur; eklem hareketi tam kalır. Hareket kısıtlılığı olsaydı eklem içi bir nedeni düşündürürdü.'},
  {s:'Öbür dizinizde ya da başka bir ekleminizde ağrı var mı?',y:'Yok, sağ dizim rahat.',n:'Ağrısız karşı diz yükleme testlerinde karşılaştırma ölçütüdür. Birden çok tendonun yapışma yerinde ağrı olması sistemik bir nedeni düşündürürdü.'}],
 noro:[
  {s:'Bacağınızda uyuşma, karıncalanma ya da güçsüzlük var mı?',y:'Hayır, yok.',n:'Duyu ve güç yakınmasının olmaması sinir kaynağından uzaklaştırır. Tendinopatide güç korunur; kısıtlayan ağrıdır.'}],
 bayrak:[
  {s:'İstemeden kilo verdiniz mi? Dizinizin çevresinde giderek büyüyen bir şişlik fark ettiniz mi?',y:'Hayır, kilom aynı. Şişlik yok.',n:'Genç hastada diz çevresi kemik tümörlerinin sık yerleştiği bölgedir. Kitle, kilo kaybı ve yükten bağımsız ağrı varsa görüntüleme gerekir.'},
  {s:'Dizinize kortizon iğnesi yapıldı mı? Uzun süre kortizon ya da yakın zamanda antibiyotik kullandınız mı?',y:'Hayır, iğne yapılmadı. Kortizon da antibiyotik de kullanmadım.',n:'Kortizon ve florokinolon grubu antibiyotikler tendonu zayıflatabilir ve kopma riskini artırabilir. Tendon ağrısında ilaç öyküsü bu yüzden sorulur.'}],
 romato:[
  {s:'Sabahları dizinizde tutukluk oluyor mu?',y:'Antrenmanın ertesi sabahı ilk adımlarda o nokta sızlıyor. Tutukluk denecek bir şey olmuyor.',n:'Yükün ertesi sabahı artan ağrı tendonun o yükü fazla bulduğunu gösterir. Eklemde uzun süren sabah tutukluğu ise inflamatuvar hastalığı düşündürür.'},
  {s:'Topuğunuzda ya da başka tendonlarınızda ağrı, belinizde sabah tutukluğu ya da sedef hastalığınız var mı?',y:'Hayır, hiçbiri yok.',n:'Birden çok tendon yapışma yerinde ağrı, inflamatuvar bel ağrısı ve sedef spondiloartrit ipuçlarıdır. Tek tendonda yükle orantılı ağrı aşırı kullanımı gösterir.'}],
 bolge:[
  {s:'Çömelmekte zorlanıyor musunuz?',y:'Çömelebiliyorum ama inerken dizkapağımın altı ağrıyor.',n:'Çömelirken uyluk ön kası uzayarak kasılır ve patellar tendonu yükler. Hastanın tarifi, muayenedeki tek bacak çömelme testinin günlük karşılığıdır.'}],
 islev:[
  {s:'Yürürken ya da merdiven çıkarken zorlanıyor musunuz?',y:'Hayır, yürümede ve merdivende sorun yok.',n:'Günlük hareketlerin korunması tendonun düşük yükü kaldırabildiğini gösterir. Sorun sıçrama gibi yüksek ve hızlı yüklerde ortaya çıkar.'},
  {s:'Giyinirken, banyoda, tuvalette zorlanıyor musunuz?',y:'Hayır, hiçbirinde zorlanmıyorum.',n:'Öz bakım tam bağımsız. Genç sporcuda işlev kaybı günlük yaşamda değil spor performansında aranır.'},
  {s:'Okulunuza ve antrenmanlara devam edebiliyor musunuz?',y:'Üniversitede okuyorum, derslere gidiyorum. Antrenmana çıkıyorum ama smaçta tam sıçrayamıyorum.',n:'Tendinopatide antrenmanı tümüyle kesmek gerekmez. Hangi çalışmanın ağrıyı çıkardığını bilmek, neyin geçici azaltılacağını belirler.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Ek sıçrama çalışmalarını bıraktım.',n:'Hastanın kendiliğinden azalttığı yük, tendonun şu an taşıyamadığı yüktür. Kademeli yükleme programının hedefi o çalışmaya geri dönmektir.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Hayır, hastalığım yok, ilaç kullanmıyorum.',n:'Şeker hastalığı gibi metabolik hastalıklar tendon sağlığını etkileyebilir. Genç sporcuda da özgeçmiş kısaca sorulur.'},
  {s:'Kan sulandırıcı kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Kan sulandırıcı ve alerji öyküsü ilaç ve olası girişim kararından önce her hastada sorulur.'},
  {s:'Bu dizinizde ya da başka bir tendonunuzda daha önce benzer bir sorun oldu mu? Ameliyat geçirdiniz mi?',y:'Hayır, ilk kez oluyor. Ameliyat olmadım.',n:'Yineleyen ya da birden çok tendonu tutan sorunlar yük hatasının sürdüğünü ya da altta yatan bir yatkınlığı düşündürür.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'Kullanmıyorum.',n:'Sosyal öykü kısaca alınır; doku iyileşmesi ve genel sağlık önerilerinin parçasıdır.'},
  {s:'Bu şikâyetle doktora gittiniz mi? Ne yapıldı, ne kadar fayda gördünüz?',y:'Kulübün fizyoterapisti buz ve bant uyguladı, ağrı kesici jel sürdüm. O an rahatlatıyor, antrenmanda yine başlıyor. Film çekilmedi.',n:'Buz, bant ve jel belirtiyi geçici yatıştırır ama tendonun yük kapasitesini artırmaz. Kalıcı düzelme kademeli yüklemeyle sağlanır.'}]},

'itbs':{
 socrates:[
  {h:2,s:'Nasıl bir ağrı? Künt mü, batıcı mı, yanıcı mı?',y:'Batıcı, keskin bir ağrı. Koşmayı bırakınca hafif bir sızıya dönüyor.',n:'Her adımda yinelenen keskin, batıcı ağrı tekrarlayan bası ve sürtünmeyi düşündürür. Yanıcı ve uyuşmayla giden ağrı sinir kaynağına işaret ederdi.'},
  {h:3,s:'Ağrınız dizinizin dışından başka bir yere yayılıyor mu?',y:'Hayır, dizimin dışında kalıyor. Bacağıma inmiyor.',n:'Bacağın dış yanından aşağı inen ağrı L5 kökünü düşündürür. Dizin dış yanında yerel kalan ağrı kaynağı diz çevresinde tutar.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, koşarken ve yokuş inerken ayrı ayrı söyler misiniz?',y:'Dinlenirken 0, koşuda ağrı başlayınca 7, yokuş inerken 8.',n:'Dinlenmede sıfır, yükte yüksek puan aşırı kullanım tablosuna uyar. Ağrının başladığı mesafe ile birlikte kaydedilirse koşuya dönüşte ilerleme ölçülebilir.'}],
 lokomotor:[
  {s:'Kalçanızda, öbür dizinizde ya da başka bir ekleminizde ağrı var mı?',y:'Yok, yalnız sağ dizimin dışı.',n:'Kalça yan kaslarının yetersizliği dizin dış yanındaki yükü artırır. Kalçada ağrı olsaydı kaynak olarak kalça da değerlendirilirdi.'}],
 noro:[
  {s:'Uyluğunuzun dışında ya da bacağınızda uyuşma, yanma, karıncalanma var mı?',y:'Hayır, yok.',n:'Uyluğun dış yanında yanma ve uyuşma oradaki deri sinirinin sıkışmasını, bacağın dışına inen uyuşma L5 kökünü düşündürür. Olmamaları kaynağı kas ve bağ dokusunda tutar.'}],
 bayrak:[
  {s:'Kemiğin üstünde tek noktada, yürürken de süren bir ağrınız var mı? Adet düzeninizde değişiklik oldu mu?',y:'Hayır, yürürken ağrım olmuyor. Adetlerim düzenli.',n:'Haftalık mesafesini artıran koşucuda stres kırığı dışlanmalıdır. Yürürken de süren kemik ağrısı ve adet düzensizliği bu yönde uyarıdır.'},
  {s:'İstemeden kilo verdiniz mi? Ateşiniz oldu mu, diziniz kızarıp ısındı mı?',y:'Hayır. Kilom aynı, ateşim olmadı, dizim kızarmadı.',n:'Malignite ve enfeksiyon grubundan en az bir soru her hastada sorulur. Sistemik belirti ve sıcak, kızarık eklem olmaması mekanik tabloyu destekler.'}],
 romato:[
  {s:'Sabahları dizinizde ya da belinizde tutukluk oluyor mu?',y:'Hayır, olmuyor.',n:'Uzun süren sabah tutukluğu inflamatuvar hastalığı düşündürür. Yalnız koşuda çıkan ağrıda beklenmez; olsaydı tabloyu yeniden düşünmek gerekirdi.'},
  {s:'Sedef hastalığınız, topuk ağrınız, gözünüzde ağrılı kızarıklık ya da uzun süren ishaliniz oldu mu?',y:'Hayır, hiçbiri olmadı.',n:'Tendon ve bağ yapışma yerlerindeki ağrı spondiloartritlerde de görülür. Sistem sorgusunun temiz olması aşırı kullanım tanısını destekler.'}],
 bolge:[
  {s:'Merdiven inip çıkarken ya da çömelirken diziniz ağrıyor mu?',y:'Hayır, günlük işlerde ağrımıyor.',n:'Merdiven ve çömelmeyle ön dizde çıkan ağrı dizkapağı eklemini düşündürür. Bu hareketlerin ağrısız olması, yalnız koşuda çıkan dış yan ağrısını ondan ayırır.'}],
 islev:[
  {s:'Yürürken ya da merdiven çıkarken zorlanıyor musunuz?',y:'Hayır, yürümekte ve merdivende hiç sorun yok. Yalnız koşamıyorum.',n:'Günlük hareketlerin tam korunması eklem içi yapısal bir sorundan uzaklaştırır. Kısıtlanan tek etkinlik koşudur ve tedavi hedefi oradan kurulur.'},
  {s:'Giyinirken, banyoda, tuvalette zorlanıyor musunuz?',y:'Hayır, hiçbirinde.',n:'Öz bakım tam bağımsız. Sporcu hastada işlev kaybı spora özgü görevler üzerinden sorgulanır.'},
  {s:'Ne iş yapıyorsunuz? İşinizi etkiliyor mu?',y:'Bir şirkette muhasebeciyim, masa başı çalışıyorum. İşimi etkilemiyor.',n:'Meslek, gün içinde dize binen ek yükü ve antrenman için kalan zamanı gösterir. Koşu yükünü yeniden planlarken günlük düzen de hesaba katılır.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Hafta sonu uzun koşularımı bıraktım. Kayıt olduğum maratona yetişemeyeceğimden korkuyorum.',n:'Hastanın hedefi ve kaygısı planın parçasıdır. Koşuyu tümüyle bırakmak yerine ağrının başladığı mesafenin altında koşmak hem dokuyu yatıştırır hem kondisyonu korur.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Hayır, hastalığım yok, ilaç kullanmıyorum.',n:'Özgeçmiş sağlıklı sporcuda da kısaca alınır; ilaç seçimi ve ayırıcı tanı için gerekir.'},
  {s:'Kan sulandırıcı ya da kortizon kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Uzun süreli kortizon kemiği zayıflatır ve stres kırığı riskini artırır. Alerji öyküsü ilaç yazmadan önce sorulur.'},
  {s:'Daha önce koşuya bağlı bir sakatlık geçirdiniz mi? Ameliyat oldunuz mu?',y:'Hayır, ilk kez böyle bir şey oluyor. Ameliyat olmadım.',n:'Yineleyen aşırı kullanım sakatlıkları antrenman yükü hatasının sürdüğünü düşündürür. İlk sakatlıkta yük artışı öyküsü çoğu zaman tek başına açıklayıcıdır.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'Kullanmıyorum.',n:'Sosyal öykü kısaca alınır; genel sağlık önerilerinin parçasıdır.'},
  {s:'Bu şikâyetle doktora gittiniz mi? Ne denediniz, ne kadar fayda gördünüz?',y:'Gitmedim. Köpük ruloyla uyluğumun dışını açtım, germe yaptım. Pek değişmedi. Film çekilmedi.',n:'Germe ve rulo tek başına çoğu zaman yeterli olmaz; yük düzenlemesi ve kalça kontrolü eklenmeden sonuç alınmaz. Denenmiş tedaviyi bilmek aynı öneriyi yinelemekten korur.'}]},

'dvt-baker':{
 socrates:[
  {h:2,s:'Nasıl bir ağrı? Gerginlik mi, kramp mı, yanma mı?',y:'Gergin, dolgun bir ağrı. Baldırım içten sıkışıyor gibi. Yanma ya da elektriklenme yok.',n:'Gerginlik ve dolgunluk hissi dokuda sıvı ve basınç artışını anlatır. Bu tarif derin ven trombozuna özgü değildir ama onu dışlamaz; karar tetkikle verilir.'},
  {h:5,s:'Ağrı ve şişlik gün içinde değişiyor mu? Gece nasıl?',y:'Gün boyu var, her gün biraz daha arttı. Gece uykumu bölmüyor.',n:'Günler içinde ilerleyen, kendiliğinden gerilemeyen şişlik beklemeyi değil aynı gün değerlendirmeyi gerektirir. Zaman içindeki artış kaydedilir.'},
  {h:6,s:'Ağrıyı ne artırıyor, ne azaltıyor?',y:'Yürüyünce ve ayakta durunca artıyor. Oturup bacağımı uzatınca biraz rahatlıyorum.',n:'Ayakta artan, bacağı uzatınca hafifleyen ağrı venöz dolgunlukla uyumludur ama kas ve kist kaynaklı ağrıda da görülür. Rahatlama trombozu dışlamaz.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Otururken, yürürken ve gece ayrı ayrı söyler misiniz?',y:'Otururken 3, yürürken 6, gece 2.',n:'Derin ven trombozunda ağrı hafif olabilir; şiddet tehlikenin ölçüsü değildir. Kararı ağrı puanı değil klinik olasılık ve görüntüleme verir.'}],
 noro:[
  {s:'Ayağınızda uyuşma, karıncalanma ya da güçsüzlük var mı? Ayağınızı ve parmaklarınızı oynatabiliyor musunuz?',y:'Uyuşma yok. Ayağımı da parmaklarımı da oynatabiliyorum.',n:'Şiş ve gergin bacakta uyuşma ve güç kaybı sinirin ya da dolaşımın bası altında olduğunu düşündürür ve aciliyeti artırır. Olmamaları bu yönde rahatlatıcıdır.'}],
 bayrak:[
  {s:'Ayağınız soğudu mu, rengi soldu ya da morardı mı?',y:'Hayır, ayağım sıcak, rengi normal.',n:'Soğuk, soluk ve nabzı alınamayan ayak atardamar tıkanmasını gösterir ve acildir. Derin ven trombozunda bacak tersine sıcak ve şiş olur.'},
  {s:'Bayılma, baş dönmesi ya da kanlı balgam oldu mu?',y:'Hayır, hiçbiri olmadı.',n:'Bayılma ve kanlı balgam, nefes darlığı ve göğüs ağrısı gibi pıhtının akciğere gittiğini düşündüren belirtilerdir. Varlığında hasta bekletilmeden ambulansla acile gönderilir.'},
  {s:'Son aylarda istemeden kilo verdiniz mi? İştahsızlık ya da gece terlemesi oldu mu?',y:'Hayır, kilom aynı, iştahım yerinde. Terleme olmadı.',n:'Belirgin bir neden olmadan gelişen tromboz gizli bir kanserin ilk belirtisi olabilir. Kilo kaybı ve iştahsızlık bu yüzden sorulur.'}],
 romato:[
  {s:'Sabahları dizinizde uzun süren tutukluk oluyor mu?',y:'Hayır, uzun süren bir tutukluğum olmuyor.',n:'Uzun sabah tutukluğu inflamatuvar artriti düşündürür. İnflamatuvar artritlerde de diz arkasında kist oluşabilir; tutukluk sorusu kistin zeminini anlamaya yarar.'},
  {s:'Size gut ya da romatizma tanısı kondu mu? Diziniz hiç birden kızarıp çok ağrılı biçimde şişti mi?',y:'Hayır, öyle bir tanı konmadı. Dizim hiç öyle kızarıp şişmedi.',n:'Ani, kızarık ve çok ağrılı eklem atağı kristal artritini ya da enfeksiyonu düşündürür. Öyküde olmaması, diz arkasındaki şişliği bilinen artroza bağlamayı destekler.'}],
 bolge:[
  {s:'Ayak bileğinizin ya da topuğunuzun çevresinde morarma fark ettiniz mi?',y:'Hayır, morarma görmedim.',n:'Yırtılan kistin sıvısı aşağı süzülerek ayak bileği çevresinde morarma yapabilir. Morarma olsa da olmasa da trombozu dışlayan muayene değil görüntülemedir.'},
  {s:'Diz arkanızdaki şişlik bu günlerde büyüdü mü, küçüldü mü?',y:'Fark etmedim, her zamanki gibi.',n:'Kistin birden küçülmesi yırtılıp baldıra boşaldığını düşündürür. Kistin durumu ne olursa olsun tromboz olasılığı ayrıca değerlendirilir; ikisi birlikte bulunabilir.'}],
 islev:[
  {s:'Ne kadar yürüyebiliyorsunuz? Baston kullanıyor musunuz?',y:'Ev içinde ve yakın çevrede yürüyorum ama baldırım gerildiği için yavaşladım. Baston kullanmıyorum.',n:'İşlev düzeyi kaydedilir ancak tromboz kuşkusu varken egzersiz ve yürüyüş hedefi konmaz. Rehabilitasyon planı tanı netleştikten sonra kurulur.'},
  {s:'Giyinirken, banyoda, tuvalette zorlanıyor musunuz?',y:'Kendim yapıyorum. Yalnız sağ ayakkabım dar geliyor, zor giyiyorum.',n:'Ayakkabının dar gelmesi hastanın ödemi kendi diliyle anlatmasıdır. Öz bakımda bağımsızlığın korunması, sevk sırasında hastanın kendi başına başvurabileceğini gösterir.'},
  {s:'Günlük işlerinizi, alışverişinizi yapabiliyor musunuz?',y:'Emekliyim. Çarşıya, pazara ben giderdim; bu hafta çıkamadım.',n:'Günlük etkinliklerdeki ani düşüş yakınmanın ciddiyetini gösterir. Yalnız yaşayan ya da evin işini üstlenen hastada sevk ve izlem düzeni buna göre konuşulur.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Her sabah arkadaşlarla yürüyüşe çıkardım; beş gündür gidemiyorum.',n:'Yürüyüş bu hastanın artrozu için de değerli bir alışkanlıktır. Tanı ve tedavi netleşince güvenli biçimde geri dönmesi hedeflenir.'}],
 gecmis:[
  {s:'Bilinen hastalıklarınız, düzenli kullandığınız ilaçlar nelerdir?',y:'Tansiyonum var, bir tansiyon ilacı kullanıyorum. Bir de dizimde kireçlenme var.',n:'Eşlik eden hastalıklar ve ilaçlar hem tromboz olasılığını hesaplarken hem de olası tedaviyi seçerken gerekir. Her ilaç adıyla sorulur.'},
  {s:'Kan sulandırıcı kullanıyor musunuz? Mide kanaması, ülser ya da ilaç alerjiniz oldu mu?',y:'Kan sulandırıcı kullanmıyorum. Kanamam, ülserim olmadı. Alerjim yok.',n:'Tromboz doğrulanırsa tedavi kan sulandırıcıdır. Kanama öyküsü ve hâlen kullanılan ilaçlar, sevk notuna yazılacak temel bilgilerdir.'},
  {s:'Dizinizdeki kireçlenme için bugüne dek ne yapıldı? Dizinize iğne yapıldı mı, su alındı mı?',y:'Yıllar önce film çekildi, kireçlenme dendi. Ağrıyınca ağrı kesici alıyorum. İğne yapılmadı, su alınmadı.',n:'Artrozlu dizde eklem sıvısı diz arkasındaki kisti besler. Yakın zamanda eklem girişimi yapılmamış olması, enfeksiyon olasılığını da azaltır.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'İkisini de kullanmıyorum.',n:'Sosyal öykü kısaca alınır; damar sağlığı ve ilaç seçimi açısından değer taşır.'},
  {s:'Ailenizde bacağında ya da akciğerinde pıhtı olan var mı?',y:'Hayır, bildiğim yok.',n:'Ailede tromboz öyküsü kalıtsal pıhtılaşma yatkınlığını düşündürür. Olmaması olasılığı azaltır ama bu hastadaki kuşkuyu ortadan kaldırmaz.'},
  {s:'Bu şişlik için başka bir doktora gittiniz mi, ilaç kullandınız mı?',y:'Gitmedim. İki gün ağrı kesici aldım, geçmeyince geldim.',n:'Ağrı kesiciyle beklemek tanıyı geciktirir. Tromboz kuşkusunda sonuç gelene dek masaj, germe ve baldırı sıkan uygulamalar yapılmaz; hastaya da söylenir.'}]},

'osgood':{
 socrates:[
  {h:2,s:'Nasıl bir ağrı olduğunu anlatabilir misiniz? Sızı mı, batma mı?',y:'(Çocuk:) Koşarken ve bastırınca batıyor. Sonra sızlıyor.',n:'Çocuğa ağrıyı kendi sözcükleriyle anlattırmak değerlidir. Yükle ve basıyla gelen batma, sonrasında sızı, çekişe uğrayan yapışma yerinin mekanik ağrısına uyar.'},
  {h:3,s:'Ağrı dizin altından başka bir yere, uyluğa ya da kalçaya yayılıyor mu?',y:'(Çocuk:) Hayır, hep aynı yerde.',n:'Çocuk ve ergende kalça hastalığı ağrıyı uyluğa ve dize yansıtabilir. Ağrının tek noktada kalması ve oraya bastırınca çıkması kaynağı dizde tutar.'},
  {h:4,s:'Dizinde şişlik, kızarıklık ya da sıcaklık fark ettiniz mi?',y:'(Annesi:) Dizinin altındaki o kemik çıkıntı şiş duruyor. Kızarıklık, sıcaklık yok. Dizinin kendisi şişmedi.',n:'Eklem dışında, kemik çıkıntısıyla sınırlı şişlik apofiz kaynağını gösterir. Eklemin tümünde şişlik, kızarıklık ve sıcaklık enfeksiyon ya da inflamatuvar artrit yönünde düşündürürdü.'},
  {h:6,s:'Hangi hareketler ağrıyı en çok artırıyor? Ne iyi geliyor?',y:'(Annesi:) Şut çekince, zıplayınca ve diz çökünce artıyor. Dinlenince, buz koyunca azalıyor.',n:'Şut ve sıçramada uyluk ön kası güçlü kasılır ve tendon aracılığıyla büyüme kıkırdağını çeker. Diz çökmek ise aynı noktaya doğrudan bası yapar.'},
  {h:7,s:'Ağrıya 0 ile 10 arasında kaç puan verirsiniz? Dinlenirken ve antrenmandan sonra ayrı ayrı söyler misiniz?',y:'(Çocuk:) Otururken 1. Antrenmandan sonra 6.',n:'Ağrı puanı, sporu yasaklamadan yükü ayarlamanın ölçüsüdür. Aileye ve çocuğa, antrenman yükünün ağrıya göre azaltılıp artırılacağı bu sayı üzerinden anlatılır.'}],
 lokomotor:[
  {s:'Dizi takılıyor, kilitleniyor ya da boşalıyor mu?',y:'(Annesi:) Hayır, öyle bir şey söylemedi.',n:'Takılma, kilitlenme ve boşalma eklem içi yapısal sorunu gösterir. Apofizit eklem dışıdır; bu belirtiler beklenmez.'},
  {s:'Öbür dizinde ya da başka bir ekleminde ağrı, şişlik var mı?',y:'(Annesi:) Hayır, yalnız sağ dizi.',n:'Bu hastalık iki dizde birden de görülebilir. Dizler dışındaki eklemlerde ağrı ve şişlik ise çocukluk çağı inflamatuvar artritini düşündürürdü.'}],
 noro:[
  {s:'Bacağında uyuşma ya da güçsüzlükten yakınıyor mu? Yürürken ayağı takılıyor, sık düşüyor mu?',y:'(Annesi:) Hayır, yakınmıyor. Takılıp düştüğü yok.',n:'Çocukta sık düşme, ayak takılması ve güçsüzlük nöromüsküler bir hastalığın ilk işareti olabilir. Olmamaları tabloyu yerel ve mekanik tutar.'}],
 bayrak:[
  {s:'Yakın zamanda boğaz enfeksiyonu ya da başka bir enfeksiyon geçirdi mi? Dizi hiç birden kızarıp ısındı mı?',y:'(Annesi:) Hayır, hasta olmadı. Dizi kızarmadı, ısınmadı.',n:'Çocukta kemik ve eklem enfeksiyonu topallama ve yerel ağrıyla başlayabilir. Yakın enfeksiyon öyküsü, kızarıklık ve sıcaklık bu yönde uyarıdır.'}],
 romato:[
  {s:'Sabahları dizinde tutukluk ya da topallama oluyor mu?',y:'(Annesi:) Hayır, sabah rahat kalkıyor. Topallaması antrenmandan sonra oluyor.',n:'Çocukta sabah belirgin olup gün içinde açılan tutukluk ve topallama inflamatuvar artriti düşündürür. Etkinlikten sonra gelen topallama mekanik nedene uyar.'},
  {s:'Cildinde döküntü, gözünde kızarıklık oldu mu? Ailenizde sedef ya da romatizmal hastalık var mı?',y:'(Annesi:) Hayır, olmadı. Ailede de yok.',n:'Çocukluk çağı artritlerine döküntü ve göz tutulumu eşlik edebilir. Aile öyküsü ve sistem sorgusunun temiz olması bu olasılığı azaltır.'}],
 bolge:[
  {s:'Çömelirken ya da düz yürürken dizi ağrıyor mu?',y:'(Çocuk:) Çömelince ağrıyor. Düz yürürken ağrımıyor.',n:'Çömelme tendonu gerer ve yapışma yerini yükler; düz yürüme yüklemez. Bu ayrım, günlük hayatta neyin serbest neyin sınırlı olacağını aileye anlatmayı kolaylaştırır.'}],
 islev:[
  {s:'Yürürken ya da merdiven çıkarken zorlanıyor mu?',y:'(Annesi:) Yürürken, merdivende sorun yok. Yalnız antrenman akşamları topallıyor.',n:'Günlük hareketlerin korunması durumun iyi huylu olduğunu destekler. Topallamanın yalnız yük sonrası olması yük ayarı gerektiğini gösterir.'},
  {s:'Giyinirken, banyoda kendi işini yapabiliyor mu?',y:'(Annesi:) Hepsini kendi yapıyor. Yalnız yerde diz üstü oturamıyor.',n:'Öz bakım tam bağımsız. Diz çökmekten kaçınmak, çıkıntıya doğrudan basının ağrıyı çıkardığını gösteren günlük bir bulgudur.'},
  {s:'Okula ve beden eğitimi dersine devam edebiliyor mu?',y:'(Annesi:) Okula gidiyor. Beden eğitimi dersinde koşu ve atlamada zorlanıyor.',n:'Çocuğun “işi” okul ve oyundur. Beden eğitimi öğretmenine yazılacak kısa bir not, dersi yasaklamadan yükü ayarlamayı sağlar.'},
  {s:'Şikâyeti yüzünden bıraktığı bir şey oldu mu?',y:'(Annesi:) Mahallede arkadaşlarıyla top oynamayı azalttı.',n:'Çocuğu hareketten ve arkadaş ortamından koparmamak tedavinin amacıdır. Hedef sporu bırakmak değil, ağrıya göre ayarlanmış yükle sürdürmektir.'}],
 gecmis:[
  {s:'Bilinen bir hastalığı, düzenli kullandığı ilaç var mı?',y:'(Annesi:) Hayır, sağlıklı bir çocuk. İlaç kullanmıyor.',n:'Çocukta özgeçmiş ebeveynden alınır. Süregen hastalık ve ilaç öyküsü hem ayırıcı tanıyı hem ağrı kesici seçimini etkiler.'},
  {s:'İlaç alerjisi var mı? Uzun süre kortizon kullandı mı?',y:'(Annesi:) Alerjisi yok. Kortizon kullanmadı.',n:'Uzun süreli kortizon büyüyen kemiği etkiler ve kemik sorunlarına yatkınlık yaratır. Alerji öyküsü ilaç önermeden önce sorulur.'},
  {s:'Daha önce kırık ya da ameliyat geçirdi mi?',y:'(Annesi:) Hayır, kırığı da ameliyatı da olmadı.',n:'Önceki kırık ve ameliyat, büyüme bölgesiyle ilgili başka sorunları akla getirir. Olmamaları tabloyu büyüme dönemine özgü çekiş sorununa bağlar.'},
  {s:'Haftada kaç gün antrenman yapıyor?',y:'(Annesi:) Haftada üç gün futbol okuluna gidiyor, hafta sonu maç oluyor.',n:'Yük düzenlemesi için haftalık antrenman ve maç sayısı bilinmelidir. Öneri “sporu bırak” değil, hangi çalışmanın geçici azaltılacağıdır.'},
  {s:'Bu şikâyetle doktora gittiniz mi? Ne denediniz, ne kadar fayda gördünüz?',y:'(Annesi:) Gitmedik. Ağrıyınca buz koyduk, bir iki kez ağrı kesici şurup verdim; rahatlattı. Film çekilmedi.',n:'Tipik tabloda tanı kliniktir ve film çekilmemiş olması eksiklik değildir. Görüntüleme gece ağrısı ve sistemik belirti gibi tipik olmayan bulgularda istenir.'}]},

'patella-instabilite':{
 socrates:[
  {h:0,s:'Ağrınız dizinizin neresinde? Gösterebilir misiniz?',y:'Dizkapağımın önü ve iç kenarı. Çıktıktan sonraki günlerde iç tarafı daha çok ağrımıştı.',n:'Dizkapağı dışa çıkarken onu içeriden tutan bağ gerilir ya da yırtılır; ağrı bu yüzden iç kenarda duyulur. Ön diz ağrısı ise dizkapağı ekleminin yüklenmesini gösterir.'},
  {h:1,s:'İlk seferinde dizinize darbe geldi mi, düştünüz mü? Yoksa dönerken kendiliğinden mi oldu?',y:'Darbe almadım. Dönerken kendiliğinden kaydı, sonra yere oturdum.',n:'Darbe olmadan, sıradan bir dönme hareketiyle gelişen çıkık yapısal yatkınlığı düşündürür. Doğrudan darbeyle olan çıkık sağlam yapıda da görülebilir.'},
  {h:2,s:'Nasıl bir ağrı? Künt mü, batıcı mı, yanıcı mı?',y:'Künt bir sızı, dizkapağımın arkasında gibi. Yanma ya da elektriklenme yok.',n:'Dizkapağının arkasında duyulan künt sızı dizkapağı eklemi kaynaklı ağrının tipik tarifidir. Yineleyen çıkıklar bu eklemin kıkırdağını zorlar.'},
  {h:3,s:'Ağrınız dizinizden başka bir yere yayılıyor mu?',y:'Hayır, dizimde kalıyor.',n:'Ergende diz ağrısı kalçadan yansıyabilir. Yayılımın olmaması ve yakınmanın dizkapağı hareketiyle açıklanması kaynağı dizde tutar.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, merdiven inerken ve gece ayrı ayrı söyler misiniz?',y:'Dinlenirken 1, merdiven inerken 5. Gece ağrım yok.',n:'Bu hastada asıl yakınma ağrıdan çok güvensizliktir. Ağrı puanının yanında kayma hissinin sıklığı da kaydedilirse izlem daha anlamlı olur.'}],
 lokomotor:[
  {s:'Çıkıklar dışında diziniz takılıyor mu, içinde bir şey oynuyormuş gibi oluyor mu?',y:'Hayır, takılmıyor, öyle bir his yok.',n:'Çıkık sırasında kopan kıkırdak ve kemik parçası eklem içinde serbest dolaşıp takılma yapabilir. Takılma olmaması bu olasılığı azaltır.'},
  {s:'Öbür dizkapağınız ya da omzunuz gibi başka bir ekleminiz hiç çıktı mı?',y:'Hayır, yalnız sol dizkapağım.',n:'Genel eklem gevşekliği olan hastada başka eklemlerde de çıkık ve yarı çıkık olabilir. Tek eklemde olması, o eklemin yerel yapısını da incelemeyi gerektirir.'}],
 noro:[
  {s:'Bacağınızda uyuşma, karıncalanma ya da güçsüzlük var mı?',y:'Hayır, yok.',n:'Duyu ve güç yakınması olmaması sinir kaynağından uzaklaştırır. Dizin “güvensiz” olması ile kasın güçsüz olması ayrı şeylerdir; hastaya hangisini kastettiği sorulur.'}],
 bayrak:[
  {s:'Çıkıklardan sonra üstüne basabildiniz mi? Dizkapağınızı birinin yerine oturtması gerekti mi?',y:'Her seferinde kendiliğinden yerine girdi. Sonrasında topallayarak da olsa basabildim.',n:'Yerine oturmayan çıkık acil müdahale gerektirir. Çıkık sonrası yük verememe, kopmuş kıkırdak ve kemik parçası ya da kırık açısından grafi nedenidir.'}],
 romato:[
  {s:'Sabahları eklemlerinizde tutukluk oluyor mu? Sakatlık olmadan bir ekleminiz şişti mi?',y:'Hayır, tutukluk olmuyor. Çıkıklar dışında eklemim şişmedi.',n:'Travmasız eklem şişliği ve uzun sabah tutukluğu inflamatuvar artriti düşündürür. Bu hastada şişlik yalnız çıkık sonrası olmuş ve kısa sürmüş.'},
  {s:'Cildiniz çok esner mi, kolay morarır mısınız, yaralarınız geç mi iyileşir?',y:'Hayır, cildim normal. Kolay morarmam.',n:'Genel eklem gevşekliğine aşırı esneyen cilt, kolay morarma ve kötü yara iyileşmesi eşlik ediyorsa kalıtsal bağ dokusu hastalığı düşünülür. Yoklukları yalın eklem gevşekliğini destekler.'}],
 bolge:[
  {s:'Dizkapağınız çıkmadan da kayacakmış gibi olduğu anlar oluyor mu? Ne sıklıkta?',y:'Evet, haftada birkaç kez dönerken kayacak gibi oluyor, kendimi tutuyorum.',n:'Tam çıkık olmadan yaşanan kayma hissi yarı çıkıktır ve instabilitenin sürdüğünü gösterir. Sıklığı, rehabilitasyonun işe yarayıp yaramadığını izlemek için iyi bir ölçüdür.'}],
 islev:[
  {s:'Ne kadar yürüyebiliyorsunuz? Merdiveni nasıl inip çıkıyorsunuz?',y:'Düz yolda rahat yürüyorum. Merdiveni çıkıyorum, inerken tutunuyorum.',n:'Düz yürümede dizkapağı yuvasında güvenle kayar. Merdiven inme ve dönme gibi bükülü dizde yük taşıyan işler güvensizliği ortaya çıkarır.'},
  {s:'Giyinirken, banyoda, tuvalette zorlanıyor musunuz?',y:'Hayır, hepsini kendim yapıyorum.',n:'Öz bakım tam bağımsız. Kısıtlılık dönme ve ani duruş içeren etkinliklerde toplanır.'},
  {s:'Okula ve beden eğitimi dersine devam edebiliyor musunuz?',y:'Okula gidiyorum. Beden eğitimi dersine katılamıyorum.',n:'Ergende okul ve spor etkinliklerine katılım işlevin temel göstergesidir. Hangi etkinliğin güvenli olduğu hastaya ve aileye açıkça anlatılır.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Dans kursunu iki aydır bıraktım. Yeniden dans etmek istiyorum.',n:'Dansa dönmek bu hastanın hedefidir ve tedavi seçimi konuşulurken belirleyicidir. Hedef, çıkık korkusu olmadan dönebilen bir dizdir.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Hayır, hastalığım yok, ilaç kullanmıyorum.',n:'Özgeçmiş genç hastada da kısaca alınır; olası ameliyat ve ilaç kararlarında gerekir.'},
  {s:'Kan sulandırıcı ya da kortizon kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Kan sulandırıcı ve kanama eğilimi, çıkık sonrası eklem içine kanamanın miktarını etkiler. Alerji öyküsü ilaç yazmadan önce sorulur.'},
  {s:'Çıkıklardan sonra doktora gittiniz mi? Dizlik, alçı ya da egzersiz verildi mi?',y:'İlkinde acile gittik, dizlik verdiler, iki hafta taktım. Sonrakilerde gitmedik. Emar çekilmedi, egzersiz verilmedi.',n:'Yineleyen çıkıkta yalnız dinlenmek ve dizlik takmak yetmez. Kalça ve uyluk kaslarını güçlendiren rehabilitasyon ve yapısal etkenlerin görüntülenmesi eksik kalmış.'},
  {s:'Dizinizden ameliyat geçirdiniz mi? Sigara ya da alkol kullanıyor musunuz?',y:'Ameliyat olmadım. Sigara da alkol de kullanmıyorum.',n:'Önceki ameliyat tedavi seçeneklerini değiştirir. Sosyal öykü ergende de kısaca ve yargılamadan sorulur.'}]}
};
