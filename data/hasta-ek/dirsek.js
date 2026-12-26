// Simüle hasta notunda vaka dosyasının boş bıraktığı bölümleri tamamlayan EK soru-yanıtlar: DİRSEK bölgesi (js/anamnez-hasta.js birleştirir).
// Anahtar: vaka id. Değer: {bölüm id: [{s: soru, y: hastanın yanıtı, n: öğretici not, h: SOCRATES harf sırası (yalnız socrates'te)}]}.
// Yazım kuralları ve denetim: tools/hasta-ek-denetle.mjs (başındaki açıklama). Buradaki her kayıt Claude tarafından yazıldı: HEKİM KONTROLÜ BEKLİYOR.
export const EK={
'lateral-epikondilalji':{
 socrates:[
  {h:2,s:'Nasıl bir ağrı? Sızı mı, batma mı, yanma mı?',y:'Dururken hafif bir sızı. Bir şey kavrayınca bıçak gibi saplanıyor. Yanma, elektriklenme olmuyor.',n:'Dinlenirken künt sızı, yük binince keskin saplanma tendon yapışma yeri ağrısına uyar. Yanıcı ya da elektrik çarpar nitelik sinir kaynağını düşündürürdü.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, iş yaparken ve gece ayrı ayrı söyler misiniz?',y:'Dinlenirken 1 ya da 2. Tornavida çevirirken 7. Gece ağrım olmuyor.',n:'Şiddeti üç durumda ayrı sormak mekanizmayı gösterir: yükle belirgin artıp dinlenmede ve gece sönen ağrı mekanik yüklenmedir. Aynı sayılar tedavi yanıtını izlemek için başlangıç değeridir.'}],
 lokomotor:[
  {s:'Dirseğinizi açıp bükerken ses geliyor mu, boşalma hissi oluyor mu?',y:'Hayır, ses gelmiyor, boşalma da olmuyor.',n:'Ses, boşalma ve güvensizlik hissi eklem içi sorunu ya da bağ yetmezliğini düşündürür. Olmamaları ağrının eklem dışı bir yapıdan, tendondan kaynaklandığını destekler.'},
  {s:'Başka eklemlerinizde ağrı ya da şişlik var mı?',y:'Yok, yalnız sağ dirseğim.',n:'Tek bölgeyle sınırlı tablo yerel mekanik nedeni, birden çok eklemin tutulması sistemik hastalığı düşündürür.'}],
 noro:[
  {s:'Elinizden eşya düşürdüğünüz oluyor mu? Kolunuzda güç kaybı fark ettiniz mi?',y:'Düşürmüyorum. Ağrı saplanınca elimdekini sıkı tutamıyorum ama kolum güçsüz değil.',n:'Ağrıya bağlı kavrama zayıflığı gerçek sinir güçsüzlüğünden ayrılmalıdır: tendon sorununda güç ağrı yüzünden düşer, kas erimesi ve duyu kaybı eşlik etmez.'}],
 bayrak:[
  {s:'İstemeden kilo verdiniz mi? Daha önce kanser geçirdiniz mi? Yakın zamanda enfeksiyon ya da dirseğe bir girişim oldu mu?',y:'Hayır. Kilom aynı, kanser geçirmedim, enfeksiyon ya da girişim de olmadı.',n:'Travma ve ateşin yanında malignite ve enfeksiyon kapısını da kapatmak gerekir. Her bayrak grubundan en az bir soru sorulmadan aciliyet sorusu yanıtlanmış sayılmaz.'},
  {s:'Kemik erimeniz var mı? Uzun süre kortizon kullandınız mı?',y:'Kemik erimem yok. Kortizon kullanmadım.',n:'Kemik erimesi ve uzun süreli kortizon kırık riskini artırır. Uzun süreli kortizon ayrıca tendon dokusunu zayıflatabilir; her tendon yakınmasında sorulur.'}],
 romato:[
  {s:'Sabahları dirseğinizde ya da ellerinizde tutukluk oluyor mu?',y:'Hayır, tutukluk olmuyor.',n:'Uzun süren sabah tutukluğu iltihaplı eklem hastalığını düşündürür. Tutukluğun olmaması ve ağrının yükle ilişkisi mekanik tabloyu destekler.'},
  {s:'Sedef hastalığınız, topuk ağrınız ya da başka yerlerde tendon yapışma yeri ağrınız oldu mu?',y:'Hayır, hiçbiri olmadı.',n:'Birden çok tendon yapışma yerinde ağrı spondiloartrit ipucu olabilir. Tek bölge ve belirgin yük öyküsü mekanik tendinopatiyi destekler.'}],
 bolge:[
  {s:'Bir şeyi avucunuz aşağı bakarken mi, yukarı bakarken mi kaldırmak daha çok ağrıtıyor?',y:'Avucum aşağı bakarken. Çaydanlığı üstten tutup kaldırmak en kötüsü.',n:'Avuç aşağı bakarken kaldırmada yükü bilek ekstansörleri taşır ve dış epikondildeki yapışma yeri zorlanır. Hastaya ağır nesneleri avuç yukarı bakarken ve gövdeye yakın taşımak öğretilir.'},
  {s:'Hangi elinizi kullanıyorsunuz?',y:'Sağ elimi. Aletleri hep sağ elimle tutarım.',n:'Baskın kol işte daha çok yüklenir. Yakınmanın baskın kolda olması hem nedeni açıklar hem de iş düzenlemesinin neden zor olacağını gösterir.'}],
 islev:[
  {s:'Yürüme, merdiven çıkma, araba kullanma gibi işlerde bir zorluğunuz var mı?',y:'Yok. Yürümem, merdivenim normal. Araba kullanırken de sorun olmuyor.',n:'Genel hareketlilik korunmuş. Üst ekstremite yakınmasında bile bir kez sormak, kısıtlılığın yalnız kolla sınırlı olduğunu kayda geçirir.'},
  {s:'Giyinirken, yemek yerken, banyoda zorlanıyor musunuz?',y:'Kendi işimi görüyorum. Yalnız dolu bardağı, çaydanlığı sol elimle kaldırıyorum.',n:'Öz bakımda bağımsızlık korunmuş. Hastanın yükü kendiliğinden öbür ele aktarması, tetikleyici hareketi tanıdığını gösterir; eğitim bunun üzerine kurulur.'},
  {s:'İşinize devam edebiliyor musunuz?',y:'Çalışıyorum ama gün sonunda tornavida çevirmek zorlaşıyor. Ara verip öyle devam ediyorum.',n:'Tendon sorununda hedef işi bıraktırmak değil yükü ayarlamaktır. İşin hangi bölümünün ağrıttığı ve ara verme olanağı planı belirler.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Hafta sonları evde tamirat işleriyle uğraşırdım, bıraktım.',n:'Hastanın vazgeçtiği etkinlik onun için anlamlı tedavi hedefidir; “ağrı azalsın” demekten daha somuttur.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Bilinen bir hastalığım yok. Düzenli ilaç kullanmıyorum.',n:'Eşlik eden hastalık ve ilaçlar tedavi seçimini sınırlar: ağrı kesici seçerken mide, böbrek ve tansiyon öyküsü sorulur.'},
  {s:'Kan sulandırıcı kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Kan sulandırıcı kullanımı enjeksiyon ve girişim kararını değiştirir; her hastada sorulur.'},
  {s:'Daha önce bu dirsekte ya da öbür dirseğinizde benzer bir ağrı oldu mu? Kolunuzdan ameliyat geçirdiniz mi?',y:'İlk kez oluyor. Ameliyat geçirmedim.',n:'Yineleyen ataklar yükün süregen biçimde tendonun kapasitesini aştığını gösterir. İlk atakta ise tetikleyen yük artışını bulup düzenlemek çoğu kez yeterlidir.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'Sigara içmiyorum. Alkol kullanmam.',n:'Sigara doku iyileşmesini olumsuz etkileyen, değiştirilebilen bir etkendir; kas iskelet yakınmalarında her hastada sorulur.'},
  {s:'Bu şikâyetle doktora gittiniz mi? Ne yapıldı, ne kadar fayda gördünüz?',y:'Aile hekimim ağrı kesici krem yazdı. Sürünce biraz rahatlıyor ama işe dönünce yine başlıyor. Film çekilmedi, iğne yapılmadı.',n:'Önceki tedavi ve yanıtı bir sonraki adımı belirler. Yük düzenlenmeden verilen ağrı kesicinin etkisi geçicidir; görüntüleme yapılmamış olması bu tabloda eksiklik değildir.'}]},

'medial-epikondilalji':{
 socrates:[
  {h:2,s:'Nasıl bir ağrı? Sızı mı, batma mı, yanma mı?',y:'Vuruşta ve kavrarken keskin bir saplanma. Sonrasında hafif bir sızı kalıyor. Yanma, elektriklenme yok.',n:'Yükle gelen keskin ağrı tendon yapışma yerini gösterir. İç dirsekte yanıcı, elektriklenen ağrı olsaydı hemen arkadan geçen ulnar sinir düşünülürdü.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, vuruşta ve gece ayrı ayrı söyler misiniz?',y:'Dinlenirken 1. Topa vururken 6 ya da 7. Gece ağrım yok.',n:'Dinlenmede düşük, yükte yüksek şiddet mekanik tendon ağrısının tipik dağılımıdır. Aynı ölçüm kontrollerde yinelenerek tedavi yanıtı izlenir.'}],
 lokomotor:[
  {s:'Dirseğiniz takılıyor, kilitleniyor ya da hareket ederken ses geliyor mu?',y:'Hayır, takılma da ses de yok.',n:'Takılma ve kilitlenme eklem içi serbest cisim ya da kıkırdak sorununu düşündürür. Olmamaları eklem dışı kaynağı destekler.'},
  {s:'Başka eklemlerinizde ağrı ya da şişlik var mı?',y:'Yok, yalnız sağ dirseğimin içi.',n:'Tek bölgeyle sınırlı tablo yerel mekanik nedeni, birden çok eklemin tutulması sistemik hastalığı düşündürür.'}],
 noro:[
  {s:'Elinizde güçsüzlük, beceriksizlik fark ettiniz mi? Elinizden eşya düşürüyor musunuz?',y:'Hayır. Elim güçlü, yazı yazarken, düğme iliklerken sorun yok.',n:'Ulnar sinir elin ince kaslarını çalıştırır. İnce beceri kaybı sinir tutulumunun motor belirtisidir; yokluğu iç dirsek ağrısında siniri geri plana iter.'}],
 bayrak:[
  {s:'İstemeden kilo verdiniz mi? Daha önce kanser geçirdiniz mi? Yakın zamanda enfeksiyon ya da girişim oldu mu?',y:'Hayır, kilom aynı. Kanser geçirmedim, enfeksiyon da olmadı.',n:'Travma ve ateş sorulduktan sonra malignite ve enfeksiyon grubunun kalan soruları tamamlanır. Hepsi olumsuzsa mekanik tablo güvenle sürdürülür.'},
  {s:'Kemik erimeniz var mı? Uzun süre kortizon kullandınız mı?',y:'Yok. Kortizon da kullanmadım.',n:'Kemik erimesi ve uzun süreli kortizon kırık riskini artırır. Uzun süreli kortizon tendon dokusunu da zayıflatabilir.'}],
 romato:[
  {s:'Sabahları dirseğinizde ya da ellerinizde tutukluk oluyor mu?',y:'Hayır, sabahları rahatım.',n:'Uzun süren sabah tutukluğu iltihaplı eklem hastalığını düşündürür. Olmaması ve ağrının yükle ilişkisi mekanik tabloya uyar.'},
  {s:'Sedef hastalığınız, topuk ağrınız ya da gözünüzde ağrılı kızarıklık oldu mu?',y:'Hayır, olmadı.',n:'Tendon yapışma yeri ağrısı spondiloartritlerin de bulgusu olabilir. Sistemik ipuçlarının yokluğu ve belirgin yük artışı öyküsü mekanik tendinopatiyi destekler.'}],
 bolge:[
  {s:'Avucunuz yukarı bakarken ağır bir şey taşımak dirseğinizin içini ağrıtıyor mu?',y:'Evet, ağır çantayı ya da poşeti öyle taşırken iç tarafı sızlıyor.',n:'Avuç yukarı bakarken taşımada yükü bilek fleksörleri karşılar ve iç epikondildeki yapışma yeri zorlanır. Dış epikondil ağrısında ise avuç aşağı bakarken kaldırmak ağrıtır.'},
  {s:'Hangi elinizi kullanıyorsunuz?',y:'Sağ elimi.',n:'Baskın kol günlük işlerde ve sporda daha çok yüklenir. Baskın kolda dinlenme sağlamak zordur; yük düzenlemesi buna göre gerçekçi planlanır.'}],
 islev:[
  {s:'Yürüme, merdiven çıkma, araba kullanma gibi işlerde bir zorluğunuz var mı?',y:'Hayır, hiçbirinde zorlanmıyorum.',n:'Genel hareketlilik korunmuş. Bir kez sormak kısıtlılığın yalnız kolla sınırlı olduğunu kayda geçirir.'},
  {s:'Giyinirken, yemek yerken, banyoda zorlanıyor musunuz?',y:'Yok, kendi işimi rahat görüyorum. Yalnız sıkı kapakları eşime açtırıyorum.',n:'Öz bakımda bağımsızlık korunmuş. Kısıtlanan şey güçlü kavrama ve çevirme isteyen işlerdir; eğitimde bunlar tek tek ele alınır.'},
  {s:'İşinizde zorlanıyor musunuz? Gün içinde kolunuzu nasıl kullanıyorsunuz?',y:'Masa başındayım, bilgisayar kullanıyorum. İşte pek ağrımıyor; evrak çantamı sol elimle taşıyorum.',n:'Meslek yükü düşükse asıl yük spordan gelir. Yükün kaynağını işle spor arasında ayırmak, neyin azaltılacağını belirler.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız ya da azalttığınız bir şey oldu mu?',y:'Golfü bırakmadım ama vuruş çalışmasını yarıda kesiyorum. Eskisi gibi tam tur oynayamıyorum.',n:'Hastanın sürdürmek istediği etkinlik tedavi hedefidir. Sporu tümüyle yasaklamak yerine sıklığı ve vuruş yükünü ayarlamak uyumu artırır.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Tansiyonum var, sabahları bir tansiyon ilacı alıyorum. Başka hastalığım yok.',n:'Eşlik eden hastalık ve ilaçlar tedavi seçimini sınırlar: ağrı kesici seçerken tansiyon, böbrek ve mide öyküsü sorulur.'},
  {s:'Kan sulandırıcı kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Kan sulandırıcı kullanımı enjeksiyon ve girişim kararını değiştirir; her hastada sorulur.'},
  {s:'Daha önce bu dirsekte benzer bir ağrı oldu mu? Kolunuzdan ameliyat geçirdiniz mi?',y:'İlk kez oluyor. Ameliyat geçirmedim.',n:'İlk atakta tetikleyen yük artışını bulup düzenlemek çoğu kez yeterlidir. Yineleyen ataklarda teknik ve donanım da gözden geçirilir.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'Sigara içmem. Arada bir, yemekte bir kadeh içerim.',n:'Sigara doku iyileşmesini olumsuz etkileyen, değiştirilebilen bir etkendir; her hastada sorulur ve kayda geçirilir.'},
  {s:'Bu şikâyetle doktora gittiniz mi? Ne yapıldı, ne kadar fayda gördünüz?',y:'Doktora ilk kez geliyorum. Kendi kendime buz koydum, eczaneden krem aldım; pek fark etmedi. Film çekilmedi.',n:'Önceki tedavi ve yanıtı bir sonraki adımı belirler. Yük sürerken uygulanan buz ve krem geçici rahatlatır; asıl tedavi yükün düzenlenmesi ve kademeli yüklemedir.'}]},

'kubital-tunel':{
 socrates:[
  {h:1,s:'Nasıl başladı? Öncesinde dirseğinize bir darbe aldınız mı, düştünüz mü?',y:'Dört ay önce yavaş yavaş başladı. Darbe almadım, düşmedim.',n:'Travmasız, sinsi başlangıç yinelenen bası ve gerilmeyle gelişen sıkışmaya uyar. Dirsek travması ya da eski kırık öyküsü olsaydı kemik yapıya bağlı sinir sıkışması aranırdı.'},
  {h:2,s:'Uyuşmaya ağrı eşlik ediyor mu? Nasıl bir his?',y:'Ağrıdan çok uyuşma ve karıncalanma. Parmaklarım iğneleniyor gibi oluyor.',n:'Karıncalanma ve iğnelenme sinirin duyu liflerinin etkilendiğini gösterir. Sinir sıkışmalarında yakınma çoğu kez ağrıdan çok his değişikliğidir.'},
  {h:3,s:'Uyuşma dirsekten yukarı, omza ya da boyna doğru çıkıyor mu? Önkolunuzun iç yüzü de uyuşuyor mu?',y:'Hayır, yalnız elimde. Önkolum uyuşmuyor, yukarı da çıkmıyor.',n:'Ulnar sinir sıkışmasında duyu kaybı elde kalır. Önkolun iç yüzünü başka bir sinir duyulandırır; orası da uyuşuyorsa kök ya da daha yukarı bir düzey düşünülür.'},
  {h:7,s:'Bu yakınma sizi 0 ile 10 arasında ne kadar rahatsız ediyor? Gündüz, telefonda ve sabah uyanınca ayrı ayrı söyler misiniz?',y:'Gündüz 3. Telefonla uzun konuşunca 6. Sabah uyanınca 5.',n:'Sinir sıkışmasında şiddeti konuma göre sormak tetikleyiciyi doğrular: dirseğin uzun süre bükülü kaldığı durumlarda artış beklenir. Bu sayılar atel ve eğitimin etkisini izlemeye yarar.'}],
 lokomotor:[
  {s:'Dirseğinizde ağrı, şişlik ya da hareket kısıtlılığı var mı?',y:'Yok. Dirseğimi tam açıp büküyorum, şişlik de olmadı.',n:'Eklem sertliği ve şişlik, sinirin eklemdeki bir hastalık yüzünden sıkıştığını düşündürürdü. Eklem yakınması yoksa sıkışma konum ve bası alışkanlığıyla açıklanır.'},
  {s:'Dirseğinizi büküp açarken iç tarafta bir şeyin atladığını ya da “tık” ettiğini hissediyor musunuz?',y:'Hayır, öyle bir şey hissetmiyorum.',n:'Bazı kişilerde ulnar sinir bükülmede oluğundan öne atlar ve sürtünmeyle tahriş olur. Atlama hissi tarif edilmiyorsa bu olasılık geri plana düşer; muayenede elle de bakılır.'}],
 bayrak:[
  {s:'Elinizdeki kaslarda incelme fark ettiniz mi? Güçsüzlük günden güne hızla mı arttı?',y:'İncelme görmedim. Beceriksizlik son haftalarda yavaş yavaş geldi, birden olmadı.',n:'Belirgin kas erimesi ve hızlı ilerleyen güçsüzlük sinir hasarının ağırlaştığını gösterir ve değerlendirmeyi öne çeker. Hasta erimeyi fark etmeyebilir; muayenede iki el karşılaştırılır.'},
  {s:'İstemeden kilo verdiniz mi? Ateş, gece terlemesi oldu mu? Daha önce kanser geçirdiniz mi?',y:'Hayır. Kilom aynı, ateşim olmadı, kanser geçirmedim.',n:'Sinir yakınmasında da malignite ve enfeksiyon grubunun soruları bir kez sorulur. Olumsuz yanıt yerel sıkışma dışındaki nedenleri geri plana iter.'}],
 romato:[
  {s:'Sabahları ellerinizde tutukluk, eklemlerinizde şişlik oluyor mu?',y:'Hayır. Sabah elim uyuşuk oluyor ama eklemlerimde tutukluk ya da şişlik yok.',n:'İltihaplı eklem hastalığında dirsekteki sinovit siniri sıkıştırabilir. Tutukluk ve eklem şişliğinin olmaması bu nedeni olası olmaktan çıkarır.'}],
 bolge:[
  {s:'Bir şey kavrarken ya da taşırken dirseğinizin iç tarafı ağrıyor mu?',y:'Hayır, kavramak ağrıtmıyor.',n:'Kavramayla gelen iç dirsek ağrısı tendon yapışma yerini gösterirdi. Ağrısız kavrama, yakınmanın tendondan değil sinirden kaynaklandığını destekler.'}],
 islev:[
  {s:'Araba kullanmak, toplu taşımada tutunmak gibi işlerde zorlanıyor musunuz?',y:'Hayır, zorlanmıyorum.',n:'Genel hareketlilik korunmuş. Kısıtlılığın el becerisiyle sınırlı olduğunu kayda geçirmek, izlemde neyin değiştiğini görmeyi kolaylaştırır.'},
  {s:'Giyinirken, yemek yerken, banyoda zorlanıyor musunuz?',y:'Düğme iliklemek uzun sürüyor. Gerisini kendim yapıyorum.',n:'Öz bakımda bağımsızlık korunmuş ama ince beceri isteyen iş yavaşlamış. Düğme ilikleme izlemde basit bir işlev ölçüsü olarak kullanılabilir.'},
  {s:'İşinize devam edebiliyor musunuz? Gününüz nasıl geçiyor?',y:'Çalışıyorum. Gün boyu telefondayım, arada bilgisayar kullanıyorum.',n:'İşin kendisi tetikleyici konumu içeriyor: uzun süre bükülü dirsek. İş bırakılmaz, konum değiştirilir; kulaklık ve masa düzeni planın parçasıdır.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Akşamları ahşap maket yapardım. Küçük parçaları tutamadığım için bıraktım.',n:'Hastanın vazgeçtiği etkinlik onun için anlamlı tedavi hedefidir ve ince beceri kaybının günlük yaşamdaki karşılığını gösterir.'}],
 gecmis:[
  {s:'Şeker hastalığınız, tiroid hastalığınız ya da bilinen başka bir hastalığınız var mı? Düzenli ilaç kullanıyor musunuz?',y:'Hayır, bilinen bir hastalığım yok. İlaç kullanmıyorum.',n:'Şeker hastalığı gibi sinirleri yaygın etkileyen durumlar siniri basıya daha duyarlı kılar ve tabloyu karıştırır. Sinir sıkışması düşünülen her hastada sorulur.'},
  {s:'Kan sulandırıcı ya da kortizon kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Kan sulandırıcı kullanımı girişim ve cerrahi kararını değiştirir; cerrahi değerlendirme olasılığı olan hastada önceden kaydedilir.'},
  {s:'Daha önce bu dirsekte kırık, çıkık ya da ameliyat oldu mu?',y:'Hayır, hiçbiri olmadı.',n:'Eski dirsek kırığı ve şekil bozukluğu yıllar sonra ulnar siniri gerebilir. Böyle bir öykünün olmaması nedeni konum ve bası alışkanlığına bağlar.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'Sigara içmiyorum. Alkol kullanmam.',n:'Uzun süreli yoğun alkol kullanımı sinirleri yaygın etkileyebilir. Sorulması, tek sinir sıkışmasını yaygın sinir hastalığından ayırmaya yardım eder.'},
  {s:'Bu şikâyetle doktora gittiniz mi? Tetkik ya da tedavi yapıldı mı?',y:'İlk kez geliyorum. Kendi kendime vitamin aldım, fayda görmedim. Sinir testi ya da film yapılmadı.',n:'Önceki tedavi ve yanıtı bir sonraki adımı belirler. Motor bulgu varken elektrodiagnostik incelemenin yapılmamış olması tamamlanması gereken bir eksiktir.'}]},

'radyal-tunel':{
 socrates:[
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, çalışırken ve gece ayrı ayrı söyler misiniz?',y:'Sabah dinlenmişken 2. Çalışırken 6. Akşam eve gelince 5 gibi sızlıyor, gece uyuyunca geçiyor.',n:'Şiddeti duruma göre sormak ağrının işle ilişkisini gösterir. İş sonrası süren ama geceyi bölmeyen ağrı yüklenmeye bağlıdır; aynı ölçüm iş düzenlemesinin etkisini izlemeye yarar.'}],
 lokomotor:[
  {s:'Dirseğinizde şişlik, hareket kısıtlılığı ya da hareketle ses oluyor mu?',y:'Hayır. Dirseğimi tam açıp büküyorum, şişlik de ses de yok.',n:'Eklem hattında ağrı, takılma ve ses radius başı ile humerus arasındaki eklemin sorununu düşündürürdü. Eklem yakınmasının olmaması kaynağı eklem dışına taşır.'},
  {s:'Başka eklemlerinizde ağrı ya da şişlik var mı?',y:'Yok, yalnız sağ önkolum.',n:'Tek bölgeyle sınırlı tablo yerel nedeni, birden çok eklemin tutulması sistemik hastalığı düşündürür.'}],
 noro:[
  {s:'Elinizden makas, tarak gibi şeyleri düşürdüğünüz oluyor mu? Şikâyetiniz giderek ilerliyor mu?',y:'Düşürmüyorum. Beş aydır aşağı yukarı aynı, kötüleşmedi.',n:'Eşya düşürme ve ilerleyen güç kaybı sinirin motor liflerinin etkilendiğini gösterir. Aylardır değişmeyen, yalnız ağrıyla seyreden tablo radyal tünel sendromuna uyar.'}],
 bayrak:[
  {s:'Daha önce kanser geçirdiniz mi? Kemik erimeniz var mı, ağızdan uzun süre kortizon kullandınız mı?',y:'Hayır, kanser geçirmedim. Kemik erimem yok, kortizon hapı kullanmadım.',n:'Aylardır süren ve tedaviye yanıt vermeyen ağrıda bayrak soruları eksiksiz tamamlanır. Kanser öyküsü ve kırık riski etkenlerinin olmaması mekanik-nöral tabloyu destekler.'}],
 romato:[
  {s:'Sabahları elinizde ya da dirseğinizde tutukluk oluyor mu?',y:'Hayır, sabahları en rahat zamanım.',n:'İltihaplı hastalıkta yakınma sabah en kötüdür ve hareketle açılır. Sabah rahat olup gün içinde işle artan ağrı mekanik yüklenmeyi gösterir.'},
  {s:'Sedef hastalığınız, topuk ağrınız ya da başka eklemlerinizde şişlik oldu mu?',y:'Hayır, hiçbiri olmadı.',n:'Uzun süren ve tedaviye yanıtsız ağrıda sistemik romatizmal ipuçları bir kez taranır. Olmamaları yerel nedeni destekler.'}],
 bolge:[
  {s:'Anahtar çevirirken ya da kavanoz kapağı açarken de aynı ağrı oluyor mu?',y:'Evet, çevirme isteyen her işte aynı yer sızlıyor; fırçayı çevirirken olduğu gibi.',n:'Önkolu dışa çevirme hareketinde supinatör kası kasılır. Ağrının çevirme işlerinin hepsinde aynı derin noktada çıkması, kaynağın bu kasın içinden geçen sinir olabileceğini düşündürür.'}],
 islev:[
  {s:'Yürüme, merdiven çıkma, araba kullanma gibi işlerde bir zorluğunuz var mı?',y:'Hayır, onlarda sorun yok.',n:'Genel hareketlilik korunmuş. Kısıtlılığın yalnız kolun iş sırasındaki kullanımıyla sınırlı olduğu kayda geçer.'},
  {s:'Giyinirken, yemek yerken, kendi saçınızı yaparken zorlanıyor musunuz?',y:'Kendi işimi görüyorum. Akşam kolum yorgunken kendi saçıma fön çekmiyorum.',n:'Öz bakımda bağımsızlık korunmuş. Hastanın yorgun kolla tetikleyici işi kendiliğinden bırakması, yük ile ağrı arasındaki ilişkiyi tanıdığını gösterir.'},
  {s:'İşinize devam edebiliyor musunuz?',y:'Çalışıyorum ama aralara mola koydum. Akşama doğru fön işlerini iş arkadaşıma bırakıyorum.',n:'İşi bıraktırmak yerine tetikleyici hareketin sıklığını azaltmak hedeflenir. Hastanın kendi bulduğu düzenlemeler planın başlangıç noktasıdır.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Akşamları örgü örerdim, bıraktım.',n:'Hastanın vazgeçtiği etkinlik onun için anlamlı tedavi hedefidir; “ağrı azalsın” demekten daha somuttur.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Bilinen bir hastalığım yok. Düzenli ilaç kullanmıyorum.',n:'Eşlik eden hastalık ve ilaçlar tedavi seçimini sınırlar. Şeker hastalığı gibi sinirleri etkileyen durumlar sinir sıkışmalarında ayrıca önem taşır.'},
  {s:'Kan sulandırıcı kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Kan sulandırıcı kullanımı ve alerji öyküsü girişim kararını değiştirir; daha önce enjeksiyon yapılmış hastada da yeniden sorulur.'},
  {s:'Yapılan iğnelerin ne olduğunu ve tam olarak nereye yapıldığını biliyor musunuz?',y:'Ne iğnesi olduğunu bilmiyorum. İkisi de dirseğimin dış kemiğinin üstüne yapıldı.',n:'Enjeksiyonun içeriği ve yeri önemlidir: hedef ağrının kaynağı değilse yanıt alınmaz. Epikondile yinelenen enjeksiyonlar tendon dokusuna zarar verebileceğinden sayısı kaydedilir.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'Sigara içmiyorum. Alkol kullanmam.',n:'Sigara doku iyileşmesini olumsuz etkileyen, değiştirilebilen bir etkendir; her hastada sorulur.'},
  {s:'Bu şikâyet için film, ultrason ya da sinir testi yapıldı mı? Kolunuzdan ameliyat geçirdiniz mi?',y:'Bir kez dirsek filmi çekildi, bir şey çıkmadı dediler. Sinir testi yapılmadı. Ameliyat olmadım.',n:'Normal grafi kemik ve eklem nedenlerini geri plana iter. Bu sendromda sinir testi de çoğu zaman normal kalır; tanıyı ağrının yeri ve provokasyon bulguları taşır.'}]},

'ukb':{
 socrates:[
  {h:0,s:'Ağrıyı tek parmağınızla gösterir misiniz?',y:'Dirseğimin iç tarafı, iç kemik çıkıntısının biraz aşağısı.',n:'İç dirsekte tendon, bağ ve sinir yan yanadır. Ağrının epikondilin kendisinde değil biraz aşağısında olması tendon yapışma yerinden uzaklaştırır ve bağı düşündürür.'},
  {h:2,s:'Nasıl bir ağrı? Keskin mi, sızı mı, yanma mı?',y:'Atış anında keskin, bir şey kopuyor gibi. Atmayınca ağrım yok.',n:'Belirli bir anda gelen keskin ağrı o anda gerilen yapıyı gösterir. Sürekli künt sızı ya da yanma daha çok tendon ve sinir kaynaklı tabloda beklenir.'},
  {h:3,s:'Ağrı önkolunuza, elinize ya da yukarı doğru yayılıyor mu?',y:'Yayılmıyor, dirseğimin içinde kalıyor. Yalnız arada küçük parmağım karıncalanıyor.',n:'Bağ ağrısı yereldir. Küçük parmağa inen karıncalanma ağrının yayılımı değil, komşu ulnar sinirin tahrişidir; ikisi ayrı kaydedilir.'},
  {h:5,s:'Ağrı sürekli mi, yalnız atışta mı? Dinlenirken ya da gece ağrınız oluyor mu?',y:'Yalnız atışta. Dinlenirken de gece de ağrımıyor.',n:'Yalnız belirli bir yükte ortaya çıkan, dinlenmede ve gece olmayan ağrı mekaniktir. Dinlenmede süren ya da gece uyandıran ağrı başka nedenleri aratırdı.'},
  {h:6,s:'Atış dışında ağrıyı çıkaran bir hareket var mı? Ne yapınca rahatlıyorsunuz?',y:'Sert atışta oluyor, başka bir hareket çıkarmıyor. Atmayınca rahatım.',n:'Ağrıyı yalnız fırlatma hareketinin çıkarması, yükün dirseği dışa açmaya zorlayan kuvvetten geldiğini gösterir. Yük kesilince rahatlama da mekanik kaynağı destekler.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, atışta ve gece ayrı ayrı söyler misiniz?',y:'Dinlenirken 0. Sert atışta 8. Gece 0.',n:'Dinlenmede ağrısız, yükte yüksek şiddet yapısal bir yetmezliğin yük altında belirti verdiğini düşündürür. Sayı tek başına yaralanmanın derecesini göstermez; işlev kaybıyla birlikte yorumlanır.'}],
 lokomotor:[
  {s:'Dirseğinizde boşalma hissi, takılma ya da kilitlenme oluyor mu?',y:'Kilitlenme, takılma olmuyor. Boşalma da yok; yalnız atışta o kopuyor hissi var.',n:'Kilitlenme eklem içinde serbest parça ya da kıkırdak yaralanmasını düşündürürdü. Yokluğu eklem içi sorunu geri plana iter, ama sporcuda görüntülemeyle ayrıca bakılır.'},
  {s:'Atış yaptığınız omzunuzda ağrı ya da kısıtlılık var mı?',y:'Hayır, omzum rahat.',n:'Fırlatmada kuvvet bacaklardan gövde ve omuz üzerinden kola aktarılır. Zincirin bir halkasındaki sorun dirseğe binen yükü artırabilir; omuz her atıcıda sorulur ve muayene edilir.'}],
 noro:[
  {s:'Karıncalanma sürekli mi, arada bir mi? Elinizde güçsüzlük ya da beceriksizlik var mı?',y:'Arada bir oluyor, sürekli değil. Elimde güçsüzlük yok.',n:'Aralıklı karıncalanma sinirin tahriş olduğunu, sürekli uyuşma ve güçsüzlük ise sinir hasarının ilerlediğini düşündürür. Başlangıç düzeyi yazılırsa değişim fark edilir.'}],
 bayrak:[
  {s:'İstemeden kilo verdiniz mi? Ateşiniz oldu mu? Dirsekte sıcaklık, kızarıklık fark ettiniz mi?',y:'Hayır. Kilom aynı, ateşim olmadı, dirseğimde sıcaklık ya da kızarıklık yok.',n:'Genç sporcuda da sistemik uyarı işaretleri bir kez sorulur. Ateş ve sıcak, kızarık eklem enfeksiyonu düşündürür; olumsuz yanıt travmatik-mekanik tabloyu korur.'},
  {s:'Daha önce bu dirsekte kırık ya da çıkık oldu mu? Uzun süre kortizon kullandınız mı?',y:'Hayır, kırık da çıkık da olmadı. Kortizon kullanmadım.',n:'Eski kırık ya da çıkık hem bağın hem kemiğin dayanımını etkiler. Uzun süreli kortizon kemik ve bağ dokusunu zayıflatabilir; kırık riski değerlendirmesinin parçasıdır.'}],
 romato:[
  {s:'Sabahları eklemlerinizde tutukluk, başka eklemlerinizde şişlik ya da uzun süren bel ağrınız oluyor mu?',y:'Hayır, hiçbiri yok.',n:'Genç hastada eklem ve tendon yakınmaları iltihaplı romatizmal hastalığın ilk belirtisi olabilir. Sabah tutukluğu ve başka eklem tutulumu yoksa tablo spor yüküyle açıklanır.'}],
 islev:[
  {s:'Koşarken, sıçrarken ya da yürürken bir sorununuz var mı?',y:'Yok. Koşarım, sıçrarım; sorun yalnız atışta.',n:'Genel hareketlilik tam. Kısıtlılığın tek bir spor hareketiyle sınırlı olması, yaralanan yapının yalnız o yükte zorlandığını gösterir.'},
  {s:'Giyinirken, yemek yerken, okulda yazı yazarken zorlanıyor musunuz?',y:'Hayır, hiçbirinde zorlanmıyorum.',n:'Öz bakım ve günlük işler etkilenmemiş. Bağ yaralanmasında günlük yaşam çoğu kez rahattır; işlev kaybı sporun kendisinde ortaya çıkar.'},
  {s:'Antrenmanlara ve maçlara devam ediyor musunuz?',y:'Takımla çalışıyorum, maçlara da çıktım. Ama sert atamıyorum, atışlarım zayıf kalıyor.',n:'Ağrıya rağmen atmayı sürdürmek yaralı bağı her atışta yeniden gerer. Sporcunun ne kadar yük verdiğini öğrenmek, yükü kesme kararının gerekçesidir.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Antrenmandan sonra kalıp ek atış çalışırdım, onu bıraktım.',n:'Sporcunun vazgeçtiği şey onun hedefidir: eski atış hızına dönmek. Tedavi planı ve dönüş ölçütleri bu hedef üzerinden konuşulur.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Hayır, hastalığım yok. İlaç kullanmıyorum.',n:'Genç ve sağlıklı sporcuda da sorulur: eşlik eden hastalık ve ilaçlar hem tedavi seçimini hem olası cerrahi hazırlığını etkiler.'},
  {s:'Kan sulandırıcı kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Kan sulandırıcı ve alerji öyküsü görüntülemede eklem içine ilaç verilmesi ve olası cerrahi öncesinde bilinmesi gereken bilgilerdir.'},
  {s:'Bu atıştan önce dirseğinizin içinde ağrınız olur muydu? Kolunuzdan ameliyat geçirdiniz mi?',y:'Hayır, öncesinde ağrım yoktu. Ameliyat geçirmedim.',n:'Atıcılarda bağ, yinelenen yükle zamanla yıpranıp tek bir atışta yırtılabilir. Önceden ağrı olmaması bunu dışlamaz; öncesi ağrısız olan sporcuda da görüntüleme gerekir.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'İkisini de kullanmıyorum.',n:'Sigara doku iyileşmesini olumsuz etkiler. Genç sporcuda sorulması hem risk kaydı hem de koruyucu danışmanlık fırsatıdır.'},
  {s:'Bu şikâyetle daha önce birine göründünüz mü? Ne yapıldı?',y:'Kulübün sağlık görevlisi buz uyguladı, birkaç gün dinlendim. Atınca yine oldu. Film çekilmedi.',n:'Kısa dinlenmeden sonra aynı yükle ağrının geri gelmesi sorunun geçici zorlanma olmadığını düşündürür. Görüntülemenin yapılmamış olması tamamlanması gereken adımdır.'}]},

'distal-biseps':{
 socrates:[
  {h:0,s:'Ağrıyı tek parmağınızla gösterir misiniz?',y:'Dirseğimin ön tarafı, tam büküldüğü çukur.',n:'Dirsek ön çukurunda ağrı distal biseps tendonunun yerini gösterir. Ağrı dışta ya da içte olsaydı epikondillere yapışan tendonlar düşünülürdü.'},
  {h:1,s:'Ağrı o an birden mi başladı? Öncesinde dirseğinizin önünde ağrınız var mıydı?',y:'O an birden başladı. Öncesinde hiçbir şikâyetim yoktu.',n:'Tendon kopması çoğu kez öncesinde belirti vermeyen tendonda, tek bir ani yükle olur. Önceden ağrı olmaması kopmayı dışlamaz; belirleyici olan mekanizma ve muayenedir.'},
  {h:2,s:'Şimdi nasıl bir ağrı var?',y:'İlk an bıçak gibiydi. Şimdi künt bir sızı var, kolumu çevirmeye çalışınca artıyor.',n:'Kopma anındaki keskin ağrının günler içinde künt sızıya dönmesi yanıltıcıdır. Ağrının hafiflemesi tendonun iyileştiğini göstermez; güç kaybı sürer.'},
  {h:3,s:'Ağrı ya da morluk nereye kadar yayılıyor?',y:'Ağrı dirseğimin önünde kalıyor. Morluk önkolumun iç yüzüne doğru indi.',n:'Kanama doku aralıklarından yerçekimi yönünde yayılır; morluk bu yüzden yaralanma yerinin aşağısında görülebilir. Ağrının yeri kaynağı, morluğun yayılımı kanamanın yolunu gösterir.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken ve kolunuzu kullanırken ayrı ayrı söyler misiniz?',y:'Dinlenirken 2. Kolumu çevirmeye çalışınca 6.',n:'Şiddet hem başlangıç değeri hem güvenlik ölçüsüdür: dinlenmede giderek artan, orantısız ağrı kompartman sendromu yönünden uyarıcıdır. Düşük ağrı ise kopmanın önemsiz olduğu anlamına gelmez.'}],
 lokomotor:[
  {s:'Dirseğinizi tam açıp bükebiliyor musunuz? Takılma ya da kilitlenme oluyor mu?',y:'Ağrıyla da olsa açıp büküyorum. Takılma, kilitlenme yok.',n:'Hareketin korunması kırık ve çıkığı geri plana iter. Dirsek bükülmesini başka kaslar da yaptığı için hareketin sürmesi biseps tendonunun sağlam olduğunu göstermez.'}],
 noro:[
  {s:'Parmaklarınızı ve bileğinizi rahat oynatabiliyor musunuz? Önkolunuzun dış yüzünde uyuşma var mı?',y:'Parmaklarımı, bileğimi rahat oynatıyorum. Uyuşma yok.',n:'Dirsek önünden geçen sinirler yaralanma ve kanamadan etkilenebilir. Sinir bulgularının başlangıçta kaydedilmesi, cerrahi öncesi ve sonrası karşılaştırma için gereklidir.'}],
 bayrak:[
  {s:'Düştünüz mü, dirseğinizi bir yere çarptınız mı?',y:'Düşmedim, çarpmadım. Yalnız dolabı tutmaya çalışırken oldu.',n:'Düşme ve doğrudan darbe kırık ya da çıkık olasılığını artırır. Darbesiz, yalnız ani yükle gelişen tablo kemikten çok tendon yaralanmasını düşündürür.'},
  {s:'Ateşiniz oldu mu? İstemeden kilo verdiniz mi, daha önce kanser geçirdiniz mi?',y:'Hayır. Ateşim olmadı, kilom aynı, kanser geçirmedim.',n:'Ani yaralanmada da malignite ve enfeksiyon grubunun soruları bir kez sorulur. Olumsuz yanıt tabloyu travmatik tendon yaralanması olarak korur; kopma şüphesi kendi başına zamana duyarlıdır.'}],
 romato:[
  {s:'Daha önce başka bir tendonunuzda kopma ya da uzun süren tendon ağrısı oldu mu? Sabahları eklemlerinizde tutukluk olur mu?',y:'Hayır, ilk kez başıma geliyor. Sabah tutukluğum yok.',n:'Birden çok tendonda sorun ya da iltihaplı romatizmal hastalık tendon dokusunun genel olarak zayıfladığını düşündürürdü. Olmamaları olayı tek bir ani yüke bağlar.'}],
 islev:[
  {s:'Yürürken, merdiven çıkarken bir sorununuz var mı?',y:'Yok, yürümem normal.',n:'Genel hareketlilik korunmuş. Kısıtlılığın yalnız yaralı kolla sınırlı olduğu kayda geçer.'},
  {s:'Giyinirken, yemek yerken, banyoda zorlanıyor musunuz? Hangi elinizi kullanırsınız?',y:'Sağ elimi kullanırım. Giyiniyorum, yemeğimi yiyorum; çevirme isteyen işleri sol elimle yapıyorum.',n:'Baskın kolda çevirme gücünün kaybı günlük yaşamı ve işi daha çok etkiler. Baskın taraf ve iş beklentisi cerrahi kararında tartılan bilgilerdir.'},
  {s:'Bu dört günde işe çıkabildiniz mi?',y:'Çıkamadım. Bu kolla yük tutamıyorum.',n:'Ağır iş yapan hastada kalıcı çevirme gücü kaybı işe dönüşü zorlaştırır. İşlevsel beklenti, onarım kararının ve sevkin aciliyetinin gerekçesidir.'},
  {s:'Şikâyetiniz yüzünden yapamadığınız, bıraktığınız bir şey oldu mu?',y:'Evde tamirat işlerini hep ben yapardım. Tornavida çeviremediğim için bıraktım.',n:'Hastanın yapamadığı iş kaybın günlük yaşamdaki karşılığını gösterir ve tedaviden beklentisini somutlaştırır.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Bilinen bir hastalığım yok. Düzenli ilaç kullanmıyorum.',n:'Cerrahi olasılığı olan hastada eşlik eden hastalıklar ve ilaçlar baştan kaydedilir; ameliyat hazırlığını ve zamanlamasını etkiler.'},
  {s:'Kan sulandırıcı kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Kan sulandırıcı hem morluğun yaygınlığını açıklayabilir hem de cerrahi planı değiştirir. Kullanmayan hastada belirgin morluk doku yırtığını daha güçlü destekler.'},
  {s:'Uzun süre kortizon, kas geliştirici ilaç ya da son aylarda antibiyotik kullandınız mı?',y:'Hayır, hiçbirini kullanmadım.',n:'Uzun süreli kortizon, kas geliştirici hormonlar ve bazı antibiyotikler tendon kopmasına yatkınlık oluşturabilir. Tendon kopmasında ilaç öyküsü bu yüzden ayrıca sorulur.'},
  {s:'Günde ne kadar sigara içiyorsunuz? Alkol kullanıyor musunuz?',y:'Günde bir paket içerim. Alkol kullanmam.',n:'Sigara tendonun beslenmesini ve onarım sonrası iyileşmeyi olumsuz etkiler. Miktarın kaydedilmesi ve bırakma önerisi cerrahi hazırlığın parçasıdır.'},
  {s:'Olaydan sonra doktora gittiniz mi? Ne yaptınız?',y:'Gitmedim, zorlanma sandım. Buz koydum, ağrı kesici aldım. Morluk geçmeyince bugün geldim.',n:'Tendon kopmaları ağrı azaldığı için sık gecikir. Başvuruya kadar geçen süre kaydedilir; onarım kararında zaman belirleyicidir ve sevk bu yüzden ertelenmez.'}]},

'plri':{
 socrates:[
  {h:0,s:'Kaymayı tam olarak nerede hissediyorsunuz? Parmağınızla gösterir misiniz?',y:'Dirseğimin dış tarafında.',n:'Yakınmanın dış yanda olması dış yan bağ kompleksini ve radius başının oturduğu eklemi gösterir. İç yanda olsaydı iç yan bağ ve ulnar sinir düşünülürdü.'},
  {h:2,s:'Kayma anında ne hissediyorsunuz: ağrı mı, güvensizlik mi?',y:'Ağrıdan çok güvensizlik. Dirseğim beni taşımayacakmış gibi oluyor. Yük vermediğim sürece ağrım pek olmuyor.',n:'İnstabilitede baskın yakınma çoğu kez ağrı değil güvensizlik ve kaygıdır. Hasta bunu ağrı olarak anlatmayabilir; “kayıyor, boşalıyor” sözcükleri özellikle sorulur.'},
  {h:3,s:'Ağrı ya da rahatsızlık önkolunuza, elinize yayılıyor mu?',y:'Hayır, dirseğimde kalıyor.',n:'Yerel kalan yakınma eklem ve bağ kaynağına uyar. Önkola ve ele yayılan ağrı ya da uyuşma sinir tutulumunu düşündürürdü.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, kayma anında ve gece ayrı ayrı söyler misiniz?',y:'Dinlenirken 0 ya da 1. Kaydığı an 4. Gece ağrım yok.',n:'Düşük ağrı puanı yakınmanın önemsiz olduğu anlamına gelmez: instabilitede işlev kaybını ağrı değil güvensizlik belirler. Şiddet, işlev sorularıyla birlikte yorumlanır.'}],
 lokomotor:[
  {s:'Dirseğinizde şişlik oluyor mu? Hareketiniz kısıtlı mı?',y:'Şişlik yok. Tam açıp büküyorum; yalnız tam açarken biraz çekiniyorum.',n:'Çıkık sonrası en sık sorun sertliktir; hareketin tam olması bunu dışlar. Son açıda çekinme ise eklemin o konumda güvensiz olduğunu düşündürür.'},
  {s:'Eklemleriniz çocukluktan beri çok esnek midir? Başka bir ekleminiz hiç çıktı mı?',y:'Hayır, özel bir esnekliğim yok. Başka eklemim çıkmadı.',n:'Yaygın eklem gevşekliği instabiliteye yatkınlık oluşturur ve tedaviyi etkiler. Gevşeklik yoksa tablo travmayla yırtılan bağın iyileşmemesine bağlanır.'}],
 noro:[
  {s:'Çıkık sırasında ya da sonrasında parmaklarınızda uyuşma oldu mu? Şimdi elinizde güçsüzlük, eşya düşürme var mı?',y:'O zaman da olmadı, şimdi de yok. Elim güçlü, eşya düşürmüyorum.',n:'Dirsek çıkığında çevredeki sinirler gerilebilir. Sinir yakınmasının hiç olmaması bunu geri plana iter; yine de başlangıç muayenesinde duyu ve güç kaydedilir.'}],
 bayrak:[
  {s:'Çıkık sırasında kırık da olduğu söylendi mi? Kemik erimeniz var mı, uzun süre kortizon kullandınız mı?',y:'Filmde kırık yok demişlerdi. Kemik erimem yok, kortizon kullanmadım.',n:'Çıkığa eşlik eden kırıklar instabiliteyi ağırlaştırır ve tedaviyi değiştirir. Kırıksız çıkıkta sorun bağ dokusundadır; yine de güncel grafiyle doğrulanır.'},
  {s:'İstemeden kilo verdiniz mi? Ateş, gece uyandıran ağrı ya da kanser öykünüz var mı?',y:'Hayır, hiçbiri yok.',n:'Travma sonrası tabloda da malignite ve enfeksiyon grubunun soruları bir kez sorulur. Olumsuz yanıt tabloyu mekanik instabilite olarak korur.'}],
 romato:[
  {s:'Sabahları eklemlerinizde tutukluk, başka eklemlerinizde ağrı ya da şişlik oluyor mu?',y:'Hayır, öbür eklemlerim iyi. Sabah tutukluğum yok.',n:'İltihaplı eklem hastalığı bağları ve eklem yüzeylerini bozarak da instabilite yapabilir. Sistemik belirti yoksa neden geçirilmiş travmadır.'}],
 bolge:[
  {s:'Kayma olduğunda dirseğiniz kendiliğinden mi yerine oturuyor, bir şey yapmanız gerekiyor mu?',y:'Kendiliğinden geri oturuyor, bir şey yapmam gerekmiyor.',n:'Kendiliğinden yerine oturan kayma yarı çıkığı gösterir. Yerine konması gereken ya da kilitli kalan eklem tam çıkıktır ve aynı gün değerlendirme gerektirir.'}],
 islev:[
  {s:'Yürürken, merdiven çıkarken ya da sandalyeden kalkarken zorlanıyor musunuz?',y:'Yürümem normal. Sandalyeden artık kollarıma dayanmadan kalkıyorum.',n:'Hasta tetikleyici hareketten kaçınmayı kendiliğinden öğrenmiş. Kaçınma davranışı instabilitenin dolaylı göstergesidir ve işlev kaybının bir parçası olarak kaydedilir.'},
  {s:'İşinize devam edebiliyor musunuz?',y:'Çalışıyorum. Hasta kaldırırken, çevirirken arkadaşlarımdan yardım istiyorum.',n:'İşin gerektirdiği yük, eklemin kaydığı yükle aynı. İş bırakılmaz; yük verme biçimi öğretilir ve ağır transferlerde yardım planlanır.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Spor salonunda şınav ve plank yapardım, bıraktım.',n:'Hastanın vazgeçtiği etkinlik onun için anlamlı tedavi hedefidir. Kolun üzerine yük binen egzersizlere dönüş, stabilite kazanıldıkça aşamalı planlanır.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Hayır, hastalığım yok. İlaç kullanmıyorum.',n:'Eşlik eden hastalık ve ilaçlar hem konservatif tedaviyi hem olası cerrahi hazırlığını etkiler; her hastada kaydedilir.'},
  {s:'Kan sulandırıcı kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Kan sulandırıcı ve alerji öyküsü girişim ve cerrahi öncesinde bilinmesi gereken bilgilerdir; ortopedi sevkinde nota eklenir.'},
  {s:'Bu dirsek daha önce de çıkmış mıydı? Kolunuzdan ameliyat geçirdiniz mi?',y:'Hayır, ilk kez altı ay önce çıktı. Ameliyat geçirmedim.',n:'Tek bir çıkıktan sonra kalan instabilite bağın iyileşmediğini gösterir. Yineleyen çıkıklar olsaydı yapısal sorun daha ağır kabul edilirdi.'},
  {s:'Alçı çıktıktan sonra fizik tedavi ya da egzersiz programı uygulandı mı?',y:'Fizik tedaviye gitmedim. Birkaç hareket gösterdiler, evde kendim yaptım.',n:'Çıkık sonrası amaç hem hareketi geri kazanmak hem eklemi kaslarla desteklemektir. Yapılandırılmış program alınmamışsa dinamik stabilizasyon bu kez planın merkezine konur.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'İkisini de kullanmıyorum.',n:'Sigara bağ ve yumuşak doku iyileşmesini olumsuz etkiler; cerrahi olasılığı olan hastada özellikle kaydedilir.'},
  {s:'Kayma şikâyeti için doktora gittiniz mi? Tetkik yapıldı mı?',y:'Alçı çıkınca kontrole gittim, film iyi dediler. Kayma için ilk kez geliyorum, başka tetkik yapılmadı.',n:'Düz grafi eklem yerindeyken normal görünebilir; normal film instabiliteyi dışlamaz. Tanı öykü ve yük altındaki testlere dayanır, bağın durumu için ortopedi değerlendirmesi istenir.'}]},

'servikal-c6':{
 socrates:[
  {h:1,s:'Nasıl başladı? Öncesinde bir kaza, düşme ya da ani bir boyun hareketi oldu mu?',y:'Altı hafta önce kendiliğinden başladı. Kaza, düşme olmadı.',n:'Travmasız başlangıç, kökün çıktığı deliğin disk ya da kemik çıkıntısıyla daralmasına uyar. Travma öyküsü olsaydı kırık ve bağ yaralanması önce dışlanırdı.'},
  {h:2,s:'Nasıl bir his? Sızı mı, yanma mı, karıncalanma mı?',y:'Sızlama ve uyuşma, parmaklarımda karıncalanma gibi. Tavana bakınca kolumdan aşağı iniyor.',n:'Uyuşma ve karıncalanmayla birlikte bir hat boyunca inen ağrı sinir kaynağını gösterir. Tendon ağrısı yereldir ve his değişikliği yapmaz.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Otururken, yukarı bakınca ve gece ayrı ayrı söyler misiniz?',y:'Otururken 4. Tavana bakınca 7. Gece 3, yatışımı değiştirince azalıyor.',n:'Boyun konumuyla belirgin değişen şiddet kaynağın boyunda olduğunu destekler. Konumla azalan gece ağrısı mekaniktir; konumdan bağımsız ve artan gece ağrısı kırmızı bayrak olurdu.'}],
 lokomotor:[
  {s:'Dirseğinizi açıp bükmek ağrıyı değiştiriyor mu? Dirsekte şişlik oldu mu?',y:'Hayır, dirseğimi oynatmak değiştirmiyor. Şişlik de olmadı.',n:'Ağrının hissedildiği eklemi oynatmak ağrıyı değiştirmiyorsa kaynak o eklem olmayabilir. Bu basit soru yansıyan ağrıyı yerel ağrıdan ayırmanın ilk adımıdır.'},
  {s:'Başka eklemlerinizde ağrı ya da şişlik var mı?',y:'Yok.',n:'Tek taraflı ve tek hat boyunca seyreden yakınma yerel bir nedeni, çok eklemli tutulum sistemik hastalığı düşündürür.'}],
 noro:[
  {s:'Elinizden eşya düşürdüğünüz oluyor mu? Bileğinizi kaldırırken zorlandığınızı fark ettiniz mi?',y:'Düşürmüyorum. Belirgin bir güçsüzlük fark etmedim.',n:'Hasta hafif güç kaybını fark etmeyebilir. Kök tutulumunda o kökün çalıştırdığı kaslar muayenede tek tek sınanır; öyküdeki “güçsüzlük yok” yanıtı muayenenin yerini tutmaz.'}],
 bayrak:[
  {s:'Daha önce kanser geçirdiniz mi? Yakın zamanda enfeksiyon ya da bir girişim geçirdiniz mi?',y:'Hayır, kanser geçirmedim. Enfeksiyon ya da girişim de olmadı.',n:'Boyun kaynaklı kol ağrısında kanser öyküsü ve yakın enfeksiyon omurgada tümör ya da enfeksiyonu akla getirir. Olumsuz yanıt bu kapıyı kapatır.'},
  {s:'Kemik erimeniz var mı? Uzun süre kortizon kullandınız mı?',y:'Bildiğim bir kemik erimem yok. Kortizon kullanmadım.',n:'Kemik erimesi ve uzun süreli kortizon, belirgin travma olmadan da omurga kırığına yol açabilir. Orta yaş ve üstü kadın hastada özellikle sorulur.'}],
 romato:[
  {s:'Sabahları boynunuzdaki tutukluk ne kadar sürüyor?',y:'Kalkınca biraz tutuk oluyor, hareket edince birkaç dakikada açılıyor.',n:'Kısa süren ve çabuk açılan tutukluk mekanik-dejeneratif nedene uyar. Uzun süren sabah tutukluğu iltihaplı omurga hastalığını düşündürürdü.'},
  {s:'Sedef hastalığınız, ellerinizde uzun süren sabah tutukluğu ya da eklem şişliği oldu mu?',y:'Hayır, hiçbiri olmadı.',n:'İltihaplı romatizmal hastalıklar boyun omurgasını da tutabilir. Sistemik ipuçlarının yokluğu tabloyu mekanik kök basısı olarak korur.'}],
 bolge:[
  {s:'Boynunuzu öne eğince sırtınıza ya da kollarınıza elektrik çarpar gibi bir his iniyor mu?',y:'Hayır, öyle bir şey olmuyor.',n:'Boynu öne eğmekle omurga boyunca inen elektriklenme omuriliğin etkilendiğini düşündürür. Olmaması, sorunun omurilikte değil tek bir kökte olduğu görüşünü destekler.'}],
 islev:[
  {s:'Yolda, toplu taşımada ya da merdivende zorlandığınız bir şey var mı?',y:'Yok, rahat gidip geliyorum.',n:'Genel hareketlilik korunmuş. Boyun hastasında hareketliliğin bozulmamış olması omurilik tutulumu olmadığı görüşüyle de uyumludur.'},
  {s:'Giyinirken, saçınızı yaparken, ev işlerinde zorlanıyor musunuz?',y:'Kendi işimi görüyorum. Üst rafa uzanırken, çamaşır asarken başımı kaldırınca kolum sızlıyor.',n:'Öz bakımda bağımsızlık korunmuş. Yakınmayı çıkaran işlerin ortak noktası başın geriye atılmasıdır; günlük yaşam eğitimi bu konumu azaltmaya yönelir.'},
  {s:'İşinize devam edebiliyor musunuz? Gününüz nasıl geçiyor?',y:'Çalışıyorum. Gün boyu bilgisayar başındayım, telefona da çok bakıyorum.',n:'Uzun süre aynı duruşta çalışmak boyun yakınmasını sürdürebilir. Çalışma düzeni ve ekran yerleşimi tedavi planının parçası olarak sorulur.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Balkondaki çiçeklerimi üst askılara asardım, yukarı bakamadığım için bıraktım.',n:'Hastanın vazgeçtiği etkinlik onun için anlamlı tedavi hedefidir ve tetikleyici konumu günlük yaşamdan bir örnekle gösterir.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Tansiyonum var, sabahları bir tansiyon ilacı alıyorum. Başka hastalığım yok.',n:'Eşlik eden hastalık ve ilaçlar tedavi seçimini sınırlar: ağrı kesici seçerken tansiyon, böbrek ve mide öyküsü sorulur.'},
  {s:'Kan sulandırıcı kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Kan sulandırıcı kullanımı özellikle omurga çevresi girişimlerde kararı değiştirir; her hastada sorulur.'},
  {s:'Daha önce boynunuz tutulur muydu? Boynunuzdan ya da kolunuzdan ameliyat geçirdiniz mi?',y:'Arada boynum tutulurdu, birkaç günde geçerdi. Koluma hiç vurmamıştı. Ameliyat olmadım.',n:'Yineleyen boyun tutulmaları sıktır. Bu kez farklı olan kola yayılım ve his değişikliğidir; hastanın “öncekilere benzemiyor” demesi kök tutulumunu düşündürür.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'Sigara içmiyorum. Alkol kullanmam.',n:'Sigara omurga yakınmalarının süregenleşmesiyle ilişkilendirilen, değiştirilebilen bir etkendir; her hastada sorulur.'},
  {s:'Bu şikâyet için hangi tetkikler yapıldı? Boyun filmi ya da emar çekildi mi?',y:'Hayır, yalnız dirseğime baktılar. Boynuma film de emar da çekilmedi.',n:'Ağrının hissedildiği yere odaklanmak kaynağı gözden kaçırtabilir. Görüntülemenin yapılmamış olması bu aşamada eksiklik değildir: kırmızı bayrak ya da ilerleyen kayıp varsa istenir.'}]},

'pronator':{
 socrates:[
  {h:2,s:'Önkolunuzdaki ağrı nasıl bir ağrı?',y:'Yorgunluk gibi, künt bir ağrı. Parmaklarımdaki ise karıncalanma.',n:'Önkolda künt, yorgunluk tarzı ağrı ile parmaklarda karıncalanmanın birlikteliği, sinirin bir kasın içinden geçerken sıkıştığını düşündürür.'},
  {h:3,s:'Ağrı dirsekten yukarı, omza ya da boyna doğru çıkıyor mu?',y:'Hayır, önkolumda kalıyor. Karıncalanma parmaklarıma iniyor, yukarı çıkmıyor.',n:'Belirtinin sıkışma noktasından aşağıya doğru inmesi periferik sinir tutulumuna uyar. Boyundan kola inen ağrı kök kaynağını düşündürürdü.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, çalışırken ve gece ayrı ayrı söyler misiniz?',y:'Dinlenirken 1. Krank çevirirken 6. Gece ağrım yok.',n:'Yinelenen çevirme işinde artıp dinlenmede sönen şiddet, kasın kasılmasıyla gelen sıkışmayı destekler. Aynı ölçüm iş düzenlemesinin etkisini izlemeye yarar.'}],
 lokomotor:[
  {s:'Dirseğinizde ya da bileğinizde şişlik, hareket kısıtlılığı var mı?',y:'Yok. İkisini de tam oynatıyorum, şişlik olmadı.',n:'Eklem şişliği ve kısıtlılık sinirin eklem hastalığı yüzünden sıkıştığını düşündürürdü. Eklem yakınması yoksa sıkışma kas ve kullanım biçimiyle açıklanır.'},
  {s:'Başka eklemlerinizde ağrı ya da şişlik var mı?',y:'Yok.',n:'Tek bölgeyle sınırlı tablo yerel nedeni, çok eklemli tutulum sistemik hastalığı düşündürür.'}],
 noro:[
  {s:'Elinizden eşya düşürdüğünüz, vida ve somun gibi küçük parçalarda beceriksizlik yaşadığınız oluyor mu? Şikâyetiniz ilerliyor mu?',y:'Düşürmüyorum, küçük parçaları da rahat tutuyorum. Üç aydır aşağı yukarı aynı.',n:'İnce beceri kaybı ve ilerleme sinirin motor liflerinin etkilendiğini gösterir. Yalnız duyu yakınmasıyla seyreden, ilerlemeyen tablo konservatif tedaviye zaman tanır.'}],
 bayrak:[
  {s:'Daha önce kanser geçirdiniz mi? Kemik erimeniz var mı, uzun süre kortizon kullandınız mı?',y:'Hayır, hiçbiri yok.',n:'Sinir sıkışmasında da bayrak grupları eksiksiz tamamlanır. Kanser öyküsü önkolda kitle olasılığını, kortizon ve kemik erimesi kırık riskini gündeme getirirdi.'}],
 romato:[
  {s:'Sabahları ellerinizde tutukluk, eklemlerinizde şişlik oluyor mu?',y:'Hayır, olmuyor.',n:'İltihaplı eklem hastalığında bilek ve dirsekteki sinovit siniri sıkıştırabilir. Tutukluk ve şişliğin olmaması bu nedeni geri plana iter.'}],
 bolge:[
  {s:'Bileğinizi uzun süre bükülü tuttuğunuzda, örneğin telefon ya da direksiyon tutarken karıncalanma artıyor mu?',y:'Hayır, bileğimin duruşuyla ilgisi yok. Çevirme işlerinde oluyor.',n:'Bileğin bükülü kalmasıyla artan uyuşma karpal tüneli düşündürür. Belirtinin bilek konumuyla değil önkolu çevirmeyle çıkması sıkışma düzeyini yukarı taşır.'}],
 islev:[
  {s:'Yürüme, merdiven çıkma, araba kullanma gibi işlerde bir zorluğunuz var mı?',y:'Hayır, hiçbirinde zorlanmıyorum.',n:'Genel hareketlilik korunmuş. Kısıtlılığın belirli bir iş hareketiyle sınırlı olduğu kayda geçer.'},
  {s:'Giyinirken, yemek yerken, banyoda zorlanıyor musunuz?',y:'Yok, kendi işimi rahat görüyorum.',n:'Öz bakım etkilenmemiş. Bu, motor tutulumun olmadığı görüşüyle uyumludur ve izlemde değişirse uyarıcı olur.'},
  {s:'İşinize devam edebiliyor musunuz?',y:'Çalışıyorum. Krank çevirirken arada durup elimi dinlendirmem gerekiyor.',n:'İşi bıraktırmak yerine tetikleyici hareketin sıklığı ve süresi azaltılır. Mola, alet değişikliği ve iş paylaşımı olanakları hastayla birlikte konuşulur.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Evde ahşap işleriyle uğraşırdım. Vida sıkarken parmaklarım karıncalandığı için bıraktım.',n:'Hastanın vazgeçtiği etkinlik onun için anlamlı tedavi hedefidir ve tetikleyici hareketin iş dışında da sürdüğünü gösterir.'}],
 gecmis:[
  {s:'Şeker hastalığınız, tiroid hastalığınız ya da bilinen başka bir hastalığınız var mı? Düzenli ilaç kullanıyor musunuz?',y:'Hayır, bilinen bir hastalığım yok. İlaç kullanmıyorum.',n:'Şeker ve tiroid hastalığı gibi durumlar sinirleri basıya daha duyarlı kılar ve sinir sıkışmalarına sık eşlik eder. Her sinir yakınmasında sorulur.'},
  {s:'Kan sulandırıcı ya da kortizon kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Kan sulandırıcı kullanımı girişim kararını değiştirir; ayrıca önkolda kendiliğinden kanama olasılığını da gündeme getirirdi.'},
  {s:'Daha önce bu kolda kırık, yaralanma ya da ameliyat oldu mu? Benzer bir şikâyet yaşadınız mı?',y:'Hayır, kırık ya da ameliyat olmadı. İlk kez oluyor.',n:'Eski kırık ve ameliyat sonrası doku değişiklikleri siniri sıkıştırabilir. Böyle bir öykünün olmaması nedeni yinelenen kullanıma bağlar.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'Sigara içmiyorum. Alkol kullanmam.',n:'Uzun süreli yoğun alkol kullanımı sinirleri yaygın etkileyebilir. Sorulması, tek sinir sıkışmasını yaygın sinir hastalığından ayırmaya yardım eder.'},
  {s:'Bu şikâyetle doktora gittiniz mi? Tetkik ya da tedavi yapıldı mı?',y:'İşyeri hekimine göründüm, ağrı kesici krem verdi. Pek fayda etmedi. Sinir testi ya da film yapılmadı.',n:'Önceki tedavi ve yanıtı bir sonraki adımı belirler. Tetikleyici hareket sürerken verilen ağrı kesicinin etkisi sınırlı kalır; asıl tedavi iş düzenlemesidir.'}]},

'dirsek-oa':{
 socrates:[
  {h:2,s:'Nasıl bir ağrı? Sızı mı, batma mı, yanma mı?',y:'Sonuna kadar zorlayınca keskin bir batma, bir yere dayanıyor gibi. Kolum rahat dururken pek ağrımıyor.',n:'Hareketin sonunda “bir yere dayanma” hissiyle gelen keskin ağrı kemik çıkıntısının çarpmasını düşündürür. İltihaplı eklemde ağrı künt, sürekli ve dinlenmede de belirgindir.'},
  {h:3,s:'Ağrı kolunuza ya da önkolunuza yayılıyor mu?',y:'Yayılmıyor, dirseğimin içinde kalıyor. Yalnız küçük parmağım uyuşuyor.',n:'Eklem ağrısı yereldir. Küçük parmaktaki uyuşma ağrının yayılımı değil, eklemin iç yanından geçen ulnar sinirin belirtisidir; ayrı bir sorun olarak kaydedilir.'},
  {h:6,s:'Ne yapınca artıyor, ne yapınca rahatlıyorsunuz?',y:'Kolumu tam açmaya ya da tam bükmeye zorlayınca artıyor. Zorlamayınca rahatım.',n:'Uç açıda zorlamayla artıp orta aralıkta rahatlayan ağrı mekanik engele uyar. Hastaya ağrısız aralıkta hareketi sürdürmesi, sona zorlamaması öğretilir.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, sonuna kadar zorlayınca ve gece ayrı ayrı söyler misiniz?',y:'Dinlenirken 1. Sonuna kadar zorlayınca 6. Gece ağrım yok.',n:'Dinlenmede ve gece düşük, zorlamada yüksek şiddet dejeneratif-mekanik tabloya uyar. Dinlenmede ve gece yüksek ağrı iltihap, enfeksiyon ya da tümörü aratırdı.'}],
 lokomotor:[
  {s:'Avucunuzu yukarı ve aşağı çevirirken zorlanıyor musunuz?',y:'Hayır, çevirmekte sorun yok. Zorlandığım açmak ve bükmek.',n:'Önkolu çevirme hareketi radius başının eklemlerinde olur. Bu hareketin korunup açma-bükmenin kısıtlanması, tutulumun humerus ile ulna arasındaki eklemde olduğunu gösterir.'},
  {s:'Dirseğinizde boşalma, yerinden oynama hissi oluyor mu?',y:'Hayır, boşalma olmuyor. Tersine, sert ve tutuk.',n:'Boşalma ve güvensizlik bağ yetmezliğini düşündürür. Artrozda beklenen bunun tersidir: sertlik, hareket kaybı ve takılma.'}],
 noro:[
  {s:'Elinizde güçsüzlük, beceriksizlik fark ettiniz mi? Elinizden eşya düşürüyor musunuz?',y:'Hayır. Düğmemi ilikliyorum, eşya düşürmüyorum. Uyuşma gelip gidiyor.',n:'İnce beceri kaybı ulnar sinirin motor liflerinin etkilendiğini gösterir. Yalnız duyu yakınması olan hastada da güç muayenede sınanır ve başlangıç düzeyi kaydedilir.'}],
 bayrak:[
  {s:'Bu dirseğin üstüne düştünüz mü, daha önce kırık ya da çıkık oldu mu? Kemik erimeniz var mı, uzun süre kortizon kullandınız mı?',y:'Hayır, düşmedim, kırık ya da çıkık olmadı. Kemik erimem yok, kortizon kullanmadım.',n:'Kırık ve çıkık öyküsü sertliği travma sonrası nedene bağlardı. Travma yoksa ve yıllarca ağır iş yapılmışsa tablo birincil artroz olarak değerlendirilir.'}],
 romato:[
  {s:'Sedef hastalığınız var mı? Herhangi bir ekleminizde ataklar hâlinde gelen şişlik, kızarıklık oldu mu?',y:'Hayır, sedefim yok. Öyle şişip kızaran eklemim olmadı.',n:'Ataklar hâlinde gelen sıcak, şiş eklem kristal artritini, sedef hastalığı psöriyatik artriti düşündürür. Olmamaları yavaş ilerleyen dejeneratif tabloyu destekler.'}],
 bolge:[
  {s:'Öbür dirseğinizde de benzer bir sertlik ya da ağrı var mı? Hangi elinizi kullanırsınız?',y:'Sol dirseğim rahat, tam açılıyor. Sağ elimi kullanırım; matkabı da hep bu kolla tuttum.',n:'Artroz en çok yüklenen kolda gelişir. Sağlam taraf, muayenede hareket açıklığını karşılaştırmak için hastanın kendi ölçüsüdür.'}],
 islev:[
  {s:'Yürürken, merdiven çıkarken bir zorluğunuz var mı? Baston kullanıyor musunuz?',y:'Yok, yürümem iyi. Baston kullanmıyorum.',n:'Genel hareketlilik korunmuş. Yaşlı hastada alt ekstremite işlevini de bir kez sormak, kolun destek için ne kadar kullanıldığını anlamaya yardım eder.'},
  {s:'Yemek yerken, tıraş olurken, giyinirken nasıl idare ediyorsunuz?',y:'Kaşığı ağzıma götürürken başımı öne eğiyorum. Tıraşı ve yakamın düğmesini sol elimle hallediyorum.',n:'Elin yüze ve ağza ulaşması dirseğin yeterince bükülmesini ister. Hastanın bulduğu telafi yolları kaybın derecesini gösterir; işlevsel uyarlamalar bunların üzerine kurulur.'},
  {s:'Emeklilikte gününüz nasıl geçiyor? Ev ve bahçe işlerini yapabiliyor musunuz?',y:'Bahçeyle uğraşıyorum. Kolumu tam açamadığım için uzanmam gereken işlerde zorlanıyorum.',n:'Emekli hastada meslek yerine günlük uğraşlar sorulur. Kısıtlanan işlerin hangi hareketi gerektirdiği, korunacak ve kazanılacak açıklığı belirler.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Oltayla balığa giderdim. Oltayı savuramadığım için bıraktım.',n:'Hastanın vazgeçtiği etkinlik onun için anlamlı tedavi hedefidir ve cerrahi seçenek konuşulurken beklentiyi somutlaştırır.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Tansiyonum var, sabahları bir tansiyon ilacı alıyorum. Başka hastalığım yok.',n:'Yaşlı hastada eşlik eden hastalık ve ilaçlar ağrı kesici seçimini doğrudan sınırlar: tansiyon, böbrek ve mide öyküsü sorulur.'},
  {s:'Kan sulandırıcı kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Kan sulandırıcı kullanımı enjeksiyon ve cerrahi kararını değiştirir; yaşlı hastada kullanım sık olduğundan mutlaka sorulur.'},
  {s:'Bu dirsekten ya da kolunuzdan ameliyat geçirdiniz mi?',y:'Hayır, ameliyat geçirmedim.',n:'Geçirilmiş cerrahi sertliğin nedenlerinden biri olabilir ve yeni girişim planını etkiler. Ameliyat öyküsünün olmaması tabloyu birincil eklem hastalığına bağlar.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'Sigara içmiyorum. Alkol kullanmam.',n:'Sigara ve alkol öyküsü her hastada kaydedilir; cerrahi seçenek gündeme gelirse iyileşme ve anestezi riski yönünden önem kazanır.'},
  {s:'Bu dirsek için daha önce doktora gittiniz mi? Film çekildi mi, tedavi aldınız mı?',y:'Gitmedim, yaşla ilgilidir diye düşündüm. Film çekilmedi, tedavi almadım.',n:'Yavaş ilerleyen sertlik hastalarca yaşa bağlanıp geç getirilir. Hiç görüntüleme yapılmamış olması, grafinin bu başvuruda istenmesinin gerekçesidir.'}]}
};
