// Anamnez › Hastalıklar: simüle hasta notunda vaka dosyasının boş bıraktığı bölümleri tamamlayan EK soru-yanıtlar (js/anamnez-hasta.js birleştirir).
// Anahtar: "bölge/vaka id". Değer: {bölüm id: [{s: soru, y: hastanın yanıtı, n: öğretici not, h: SOCRATES harf sırası (yalnız socrates'te)}]}.
// Kurallar: yanıtlar vakanın kendi öyküsü, muayenesi ve planıyla ÇELİŞMEZ (senaryo-*.js, poliklinik-*.js); notlar genel klinik ilkedir, yeni eşik sayısı
// ya da doz içermez; hastanın söylediği süre ve şiddet kurgudur. Buradaki her kayıt Claude tarafından yazıldı: HEKİM KONTROLÜ BEKLİYOR.
// Pilot: lomber/s1-radikulopati (2026-12-26). Kullanıcı onaylarsa aynı kalıpla müfredat sırasına göre sürdürülecek.
export const HASTA_EK={
'lomber/s1-radikulopati':{
 socrates:[
  {h:1,s:'Nasıl başladı? Öncesinde bir olay oldu mu?',y:'Beş hafta önce lastik değiştirirken belime bir şey saplandı. Bacağıma vurması ondan iki hafta sonra başladı.',n:'Öne eğilerek yük kaldırma disk üzerindeki yükü artırır. Önce bel ağrısı, ardından bacak ağrısının eklenmesi sürecin köke ulaştığını düşündürür.'},
  {h:2,s:'Nasıl bir ağrı? Yanıcı mı, batıcı mı, künt mü?',y:'Bacağımdaki yanıyor, bazen elektrik çarpar gibi iniyor. Belimdeki ise künt bir sızı.',n:'Yanıcı ve elektrik çarpar nitelik sinir kaynaklı ağrıyı, künt ve derin sızı disk, faset ya da kas kaynaklı ağrıyı düşündürür. İkisi aynı hastada birlikte bulunabilir.'},
  {h:5,s:'Sürekli mi, gelip gidiyor mu? Gece uyandırıyor mu?',y:'Gün içinde gelip gidiyor, oturunca artıyor. Gece dönerken uyanıyorum ama yatışımı değiştirince geçiyor.',n:'Pozisyonla değişen ağrı mekanik yüklenmeyi gösterir. Pozisyondan bağımsız, giderek artan gece ağrısı ise tümör ve enfeksiyon yönünden kırmızı bayraktır.'},
  {h:7,s:'Ağrınız 0 ile 10 arasında kaç? Dinlenirken, hareketle ve gece ayrı ayrı söyler misiniz?',y:'Otururken 8, ayakta dolaşırken 4, gece 3.',n:'Şiddeti üç durumda ayrı sormak hem mekanizmayı gösterir hem de tedavi yanıtını izleyeceğin başlangıç değerini verir.'}],
 lokomotor:[
  {s:'Hareketleriniz kısıtlandı mı?',y:'Öne eğilemiyorum. Çorabımı giyerken zorlanıyorum.',n:'Öne eğilmenin ağrılı ve kısıtlı olması disk yüklenmesiyle uyumludur; muayenede eğilirken ağrının bacağa yayılıp yayılmadığına bakılır.'},
  {s:'Başka eklemlerinizde de ağrı var mı?',y:'Yok, yalnız belim ve sağ bacağım.',n:'Tek bölgeyle sınırlı tablo yerel mekanik nedeni, birden çok eklemin tutulması sistemik hastalığı düşündürür.'}],
 noro:[
  {s:'Yürürken ayağınız takılıyor mu? Düştüğünüz oldu mu?',y:'Takılmıyor, düşmedim. Yalnız parmak ucuma basınca sağ ayağım çabuk yoruluyor.',n:'Ayak ucunun takılması ayağı yukarı kaldıran kasların (L5), parmak ucunda duramamak baldır kaslarının (S1) zayıflığını gösterir. Hastanın tarifi düzeyi muayeneden önce söyler.'}],
 bayrak:[
  {s:'İstemeden kilo verdiniz mi? Ateş, gece terlemesi oldu mu? Daha önce kanser geçirdiniz mi?',y:'Hayır. Kilom aynı, ateşim olmadı, kanser geçirmedim.',n:'Kauda ekuinanın yanında malignite ve enfeksiyon kapısını da kapatmak gerekir. Dört bayrak grubunun her birinden sormadan aciliyet sorusu yanıtlanmış sayılmaz.'},
  {s:'Düşme ya da kaza oldu mu? Uzun süre kortizon kullandınız mı?',y:'Düşmedim, kaza olmadı. Kortizon kullanmadım.',n:'Travma, kemik erimesi ve uzun süreli kortizon kırık riskini artırır. Bunların olmaması kırığı geri plana iter.'}],
 romato:[
  {s:'Sabahları belinizde tutukluk oluyor mu? Ne kadar sürüyor?',y:'Kalkınca biraz tutuk oluyorum, birkaç dakikada açılıyor.',n:'Kısa süren ve çabuk açılan tutukluk mekanik nedene uyar. Uzun süren sabah tutukluğu ve hareketle açılma inflamatuvar bel ağrısını düşündürür.'},
  {s:'Sedef hastalığınız, gözünüzde ağrılı kızarıklık, uzun süren ishal ya da topuk ağrınız oldu mu?',y:'Hayır, hiçbiri olmadı.',n:'Süregen bel ağrısında spondiloartrit ipuçlarını bir kez sormak gerekir. Olmamaları mekanik tabloyu destekler ama tek başına dışlamaz.'}],
 bolge:[
  {s:'Öne eğilince mi, geriye yaslanınca mı rahatlıyorsunuz?',y:'Öne eğilince bacağım daha çok ağrıyor. Ayakta hafif geriye yaslanınca rahatlıyorum.',n:'Öne eğilmekle kötüleşip geriye yaslanmakla rahatlama disk kaynağına uyar. Tersine, öne eğilince rahatlama dar kanalı (spinal stenoz) düşündürür.'}],
 islev:[
  {s:'Ne kadar yürüyebiliyorsunuz? Merdiven çıkabiliyor musunuz?',y:'Yürüyorum, merdiveni de çıkıyorum. Asıl oturamıyorum; yarım saatte bir kalkıp dolaşmam gerekiyor.',n:'İşlev sorusu hastanın gerçek sorununu ortaya çıkarır: bu hastada kısıtlanan yürümek değil oturmaktır ve mesleği oturmayı gerektirir.'},
  {s:'Giyinirken, banyoda, tuvalette zorlanıyor musunuz?',y:'Çorabımı ve ayakkabımı giyerken zorlanıyorum. Gerisini kendim yapıyorum.',n:'Öz bakımda bağımsızlık korunmuş. Çorap giymek belin ve kalçanın öne bükülmesini ister; izlemde basit bir işlev ölçüsü olarak kullanılabilir.'},
  {s:'İşinize devam edebiliyor musunuz? Ağır kaldırıyor musunuz?',y:'İki haftadır sefere çıkamıyorum. Normalde günde on saat direksiyondayım, yük indirmeye de yardım ederim.',n:'Uzun süre oturma, araç titreşimi ve yük kaldırma bel için mesleki yüklenmelerdir. Tedavi hedefi, işe dönüş koşullarıyla birlikte konuşulur.'},
  {s:'Şikâyetiniz yüzünden bıraktığınız bir şey oldu mu?',y:'Hafta sonları oğlumla top oynardım, bıraktım.',n:'Hastanın vazgeçtiği etkinlik, onun için anlamlı tedavi hedefidir; “ağrı azalsın” demekten daha somuttur.'}],
 gecmis:[
  {s:'Bilinen bir hastalığınız, düzenli kullandığınız ilaç var mı?',y:'Tansiyonum var, sabahları bir tansiyon ilacı alıyorum. Başka hastalığım yok.',n:'Eşlik eden hastalık ve ilaçlar tedavi seçimini sınırlar: ağrı kesici seçerken tansiyon, böbrek ve mide öyküsü sorulur.'},
  {s:'Kan sulandırıcı ya da kortizon kullanıyor musunuz? İlaç alerjiniz var mı?',y:'Kullanmıyorum. Alerjim yok.',n:'Kan sulandırıcı kullanımı enjeksiyon ve girişim kararını değiştirir; her hastada sorulur.'},
  {s:'Daha önce bel ağrınız oldu mu? Ameliyat geçirdiniz mi?',y:'Yılda bir iki kez belim tutulurdu, birkaç günde geçerdi. Bacağıma hiç vurmamıştı. Ameliyat olmadım.',n:'Yineleyen bel tutulmaları sık görülür. Bu kez farklı olan bacağa yayılım ve sinir belirtisidir; hastanın “öncekilere benzemiyor” demesi önemlidir.'},
  {s:'Sigara ya da alkol kullanıyor musunuz?',y:'Günde bir paket sigara içiyorum. Alkol kullanmam.',n:'Sigara, bel ağrısının süregenleşmesiyle ilişkilendirilen ve değiştirilebilen bir etkendir; bırakma önerisi planın parçası olabilir.'},
  {s:'Bu şikâyetle doktora gittiniz mi? Ne yapıldı, ne kadar fayda gördünüz?',y:'Aile hekimim ağrı kesici ve kas gevşetici yazdı. Biraz aldı ama geçmedi. Film ya da emar çekilmedi.',n:'Önceki tedavi ve yanıtı bir sonraki adımı belirler. Görüntüleme yapılmamış olması eksiklik değildir: kırmızı bayrak ve ilerleyen kayıp yoksa görüntüleme, sonucu kararı değiştirecekse istenir.'}]}};
