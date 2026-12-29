// Yatış derin anlatımı: multipl skleroz (MS) rehabilitasyonu. Anamnezden tedavi ve rehabilitasyona, serviste yatan hasta için.
// HEKİM KONTROLÜ BEKLİYOR: genel klinik bilgi; doz ve yüzde yok.
export const ANLATIM={id:'ms',ad:'Multipl skleroz (MS) rehabilitasyonu',tez:'MS’te her kötüleşme atak değildir: önce ateşi ve enfeksiyonu dışla, sonra hastayı en çok kısıtlayan belirtiyi bul ve programı onun çevresine kur.',guncel:'2026-12',durum:'hekim',
 kaynak:['NICE NG220: Multiple sclerosis in adults: management (2022)',
  'McDonald tanı ölçütleri 2017 revizyonu (Thompson ve ark., Lancet Neurology 2018)',
  'Lublin ve ark. Defining the clinical course of multiple sclerosis: the 2013 revisions (Neurology 2014)',
  'Kurtzke JF. Rating neurologic impairment in multiple sclerosis: an expanded disability status scale (Neurology 1983)',
  'Kalb ve ark. Exercise and lifestyle physical activity recommendations for people with multiple sclerosis throughout the disease course (Multiple Sclerosis Journal 2020)',
  'ECTRIMS/EAN Guideline on the pharmacological treatment of people with multiple sclerosis',
  'Braddom’s Physical Medicine and Rehabilitation',
  'DeLisa’s Physical Medicine and Rehabilitation: Principles and Practice'],
 bolum:[
 {id:'ozet',soru:'Bu hastada otuz saniyede neyi bilmeliyim?',blok:[
  {t:'tez',m:'MS rehabilitasyonu tanı koyma işi değil, ==belirti avcılığıdır==: yorgunluk, spastisite, ataksi, yürüme, mesane ve biliş tek tek bulunur, tek tek hedeflenir.'},
  {t:'liste',b:'Cepte taşı',m:[
   'Atak: ateş ve enfeksiyon yokken ==en az 24 saat süren== yeni ya da kötüleşen nörolojik bulgu',
   'Psödoatak (yalancı atak): ateş, idrar yolu enfeksiyonu ya da sıcakla eski belirtinin alevlenmesi; neden gidince hasta eski düzeyine döner',
   '**Uhthoff fenomeni**: vücut ısısı artınca geçici kötüleşme; hasar değildir, serinleyince geçer',
   'Yorgunluk en sık ve en çok kısıtlayan yakınmadır; sorulmazsa söylenmez, ölçülmezse izlenmez',
   'Egzersiz güvenlidir, atağı tetiklemez; serin ortamda ve aralıklı dinlenmeyle verilir',
   'Mesane ilacından önce ==işeme sonrası artık idrar== ölçülür']},
  {t:'uyari',b:'Aynı gün nöroloji',m:[
   'Yeni görme kaybı, çift görme ya da hızla gelişen güçsüzlük',
   'Bağışıklık baskılayıcı tedavi altında ateş ve genel durum bozukluğu',
   'Bağışıklık baskılayıcı tedavi altında günler-haftalar içinde gelişen yeni bilişsel ya da davranışsal değişiklik',
   'Yutma güçlüğü, solunum sıkıntısı, idrar retansiyonu',
   'Umutsuzluk ve intihar düşüncesi: psikiyatri ile birlikte']},
  {t:'inci',m:'Serviste MS hastası “kötüleşti” denince ilk istenecek şey MRG değil, ateş ölçümü ve tam idrar tetkikidir.'}]},

 {id:'temel',soru:'Neden olur, nasıl sınıflanır, özürlülük nasıl ölçülür?',blok:[
  {t:'p',m:'MS, merkezi sinir sisteminde bağışıklık aracılı **demiyelinizasyon** ve buna eşlik eden akson kaybıyla giden kronik bir hastalıktır. Ataklar odaksal yangıyı, sinsi ilerleme ise nörodejenerasyonu yansıtır; ikisi hastalığın başından beri birlikte yürür. Miyelini soyulmuş lifte ileti yavaşlar, ısıyla ve yorulmayla tümüyle durabilir: klinik dalgalanmanın fizyolojik temeli budur.'},
  {t:'tablo',b:'Klinik seyir tipleri',sutun:['Tip','Seyir','Rehabilitasyona yansıması'],satir:[
   ['Klinik izole sendrom','MS’i düşündüren ilk demiyelinizan olay','Çoğu kez tam düzelir; eğitim, egzersiz alışkanlığı, işte kalma'],
   ['Ataklı-düzelen (RRMS)','Ataklar ve arada tam ya da kısmi düzelme; ataklar arasında ilerleme yok','Atak sonrası kalan kaybı hedefle; yorgunluk ve katılım ön planda'],
   ['İkincil ilerleyici (SPMS)','Ataklı dönemin ardından ataktan bağımsız sinsi kötüleşme','Yürüme, spastisite, mesane; cihaz ve uyarlama gereksinimi artar'],
   ['Birincil ilerleyici (PPMS)','Başlangıçtan beri sinsi ilerleme; çoğu kez spastik paraparezi','Uzun soluklu program; işlevi korumak ve komplikasyonu önlemek']]},
  {t:'p',m:'Güncel sınıflama her tipe iki niteleyici ekler: hastalık ==etkin mi== (yeni atak ya da MRG’de yeni lezyon) ve ==ilerliyor mu== (ataktan bağımsız kötüleşme). Nöroloji ilaç kararını bu iki soruya göre verir; FTR hekimi de hedefini buna göre kurar: düzelme mi bekliyorum, korumayı mı.'},
  {t:'bulgu',b:'Lezyon nerede, hasta ne yaşar',m:[
   ['Optik sinir','Göz hareketiyle ağrılı, tek yanlı görme azalması, renk soluklaşması (optik nörit)'],
   ['Beyin sapı','Çift görme, internükleer oftalmopleji, dizartri, yutma güçlüğü, baş dönmesi'],
   ['Serebellum ve bağlantıları','Gövde ve ekstremite ataksisi, intansiyon tremoru, dengesiz geniş tabanlı yürüme'],
   ['Omurilik','Spastik paraparezi, duyu düzeyi, Lhermitte belirtisi, mesane-barsak ve cinsel işlev bozukluğu'],
   ['Hemisfer ak maddesi ve korteks','Bilişsel yavaşlama, yorgunluk, duygu durum değişikliği']]},
  {t:'bulgu',b:'Üç fenomen, üçü de atak değil',m:[
   ['Uhthoff fenomeni','Sıcak duş, ateş, egzersiz ya da sıcak havayla eski belirtinin geçici artması; demiyelinize lifte ısıya bağlı ileti bloğu, serinleyince düzelir'],
   ['Lhermitte belirtisi','Boyun fleksiyonuyla omurga boyunca ve bacaklara yayılan elektriklenme; servikal arka kordon tutulumunu gösterir'],
   ['Paroksismal belirtiler','Saniyeler-dakikalar süren, gün içinde yineleyen tonik spazm, trigeminal nevralji, dizartri-ataksi nöbetleri; kısa sürelidir, belirti tedavisine yanıt verir']]},
  {t:'olcek',ad:'Genişletilmiş Özürlülük Durum Ölçeği (EDSS, Kurtzke)',m:[
   ['0','Nörolojik muayene normal'],
   ['1,0–1,5','Özürlülük yok; bir ya da birkaç işlevsel sistemde en küçük bulgu'],
   ['2,0–2,5','Bir ya da iki işlevsel sistemde hafif özürlülük'],
   ['3,0–3,5','Orta özürlülük; yürüme tümüyle bağımsız'],
   ['4,0–4,5','Belirgin özürlülük; yardımsız ve dinlenmeden yaklaşık 500 m (4,0) ya da 300 m (4,5) yürür'],
   ['5,0–5,5','Yardımsız ve dinlenmeden yaklaşık 200 m (5,0) ya da 100 m (5,5) yürür; tam gün etkinlik kısıtlanır'],
   ['6,0','Yaklaşık 100 m yürümek için tek taraflı destek (baston, koltuk değneği) gerekir'],
   ['6,5','Yaklaşık 20 m yürümek için iki taraflı destek gerekir'],
   ['7,0','Destekle bile yaklaşık 5 m’den fazla yürüyemez; tekerlekli sandalyeyi kendi sürer, transferini kendi yapar'],
   ['7,5','Birkaç adımdan fazlasını atamaz; transferde yardım gerekebilir'],
   ['8,0–8,5','Yatağa ya da sandalyeye bağımlı; kollarını etkili kullanır (8,0) ya da kısmen kullanır (8,5)'],
   ['9,0–9,5','Yatağa bağımlı; iletişim kurar ve yer (9,0) ya da etkili iletişim kuramaz, yiyemez-yutamaz (9,5)'],
   ['10','MS’e bağlı ölüm']]},
  {t:'inci',m:'EDSS’nin mantığı üç basamaktır: 4’e kadar muayene bulgusu, 4 ile 7 arasında ==yürüme mesafesi ve destek==, 7’den sonra transfer ve öz bakım belirler; bu yüzden kol işlevini, bilişi ve yorgunluğu zayıf yansıtır, ayrıca ölçmek gerekir.'}]},

 {id:'anamnez',soru:'Hastaya ne sorarım ve yanıt bana ne söyler?',blok:[
  {t:'tez',m:'Anamnezin iki işi var: bu kötüleşmenin ==atak mı, yalancı atak mı, ilerleme mi== olduğunu ayırmak ve hastayı gününde en çok durduran belirtiyi adıyla bulmak.'},
  {t:'sor',b:'Dokuz soru',m:[
   ['Şikâyetiniz ne zaman başladı, kaç saattir ya da kaç gündür sürüyor?','24 saatten kısa süren ya da gün içinde gelip geçen yakınma atak ölçütünü karşılamaz; aylar içinde sinsi kötüleşme ilerlemeyi düşündürür'],
   ['Ateşiniz, idrarda yanma, koku, renk değişikliği, öksürük, ishal oldu mu?','Enfeksiyon eski belirtileri alevlendirir; neden bulunursa steroid değil enfeksiyon tedavi edilir'],
   ['Bu yakınma daha önce yaşadığınız bir atağın aynısı mı, yoksa hiç yaşamadığınız bir şey mi?','Eski belirtinin yeniden belirmesi yalancı atağı, yeni bir bölgenin bulgusu gerçek atağı destekler'],
   ['Sıcak duş, sıcak hava ya da eforla kötüleşip serinleyince düzeliyor mu?','Uhthoff fenomeni; hasar değildir, egzersiz yasağı gerektirmez, soğutma stratejisi gerektirir'],
   ['Gün içinde yorgunluğunuz nasıl seyrediyor; sabah mı, öğleden sonra mı kötü, dinlenince geçiyor mu?','Öğleden sonra ve sıcakta artan, emekle orantısız bitkinlik birincil MS yorgunluğudur; sabahtan beri süren bitkinlikte uyku, depresyon ve ilaç aranır'],
   ['Dinlenmeden ne kadar yürüyorsunuz, son altı ayda düştünüz mü, ayağınız takılıyor mu?','Yürüme mesafesi EDSS’nin çekirdeğidir; takılma düşük ayağı, yorulunca bozulma motor yorulabilirliği gösterir'],
   ['İdrara sıkışıyor, kaçırıyor, başlatmakta zorlanıyor ya da tam boşaltamadığınızı hissediyor musunuz?','Sıkışma depolama bozukluğunu, başlatamama ve kesik kesik işeme boşaltım bozukluğunu gösterir; çoğu hastada ikisi birliktedir'],
   ['Gece bacaklarınızda kasılma, sıçrama, sertlik oluyor mu; son günlerde arttı mı?','Spastisitedeki ani artış çoğu kez bir tetikleyiciyi haber verir: enfeksiyon, kabızlık, bası yarası, batık tırnak'],
   ['Unutkanlık, dikkat dağınıklığı, işleri yetiştirememe, isteksizlik ya da mutsuzluk var mı?','Bilişsel yavaşlama ve depresyon sıktır, işi bırakmanın önde gelen nedenlerindendir ve hasta kendiliğinden söylemez']]},
  {t:'liste',b:'Tedavi öyküsünde yaz',m:[
   'Hangi hastalık seyrini değiştiren tedaviyi, ne zamandan beri kullandığı; son doz ve son kan sayımı',
   'İlacın yakın zamanda kesilip kesilmediği ya da değiştirilip değiştirilmediği',
   'Son atağın ve son steroid tedavisinin tarihi',
   'Spastisite, mesane, ağrı ve yorgunluk için kullandığı ilaçlar ve sedasyon yapanlar',
   'Evde kullandığı cihazlar: AFO, baston, yürüteç, tekerlekli sandalye, kateter']},
  {t:'bulgu',b:'Yorgunluğun dökümü',m:[
   ['Birincil MS yorgunluğu','Emekle orantısız, ısıyla ve öğleden sonra artan bitkinlik; hastalığın kendisine bağlı'],
   ['Motor yorulabilirlik','Yürüdükçe ayağın düşmesi, adımın kısalması; dinlenince güç geri gelir'],
   ['İkincil yorgunluk','Uyku bozukluğu, noktüri, gece spazmı, depresyon, enfeksiyon, anemi, tiroit hastalığı, kondisyon kaybı'],
   ['İlaca bağlı yorgunluk','Spastisite ve ağrı ilaçlarının sedasyonu; interferon sonrası grip benzeri tablo']]},
  {t:'uyari',b:'Öyküde alarm',m:[
   'Dakikalar içinde ani başlayan kayıp: demiyelinizan atak değil, damar olayı düşün',
   'İdrarını hiç yapamama ya da sürekli damlatma',
   'Sıvı-katı gıdada öksürme, ses ıslaklığı, kilo kaybı',
   'Bağışıklık baskılayıcı tedavi altında haftalar içinde ilerleyen bilişsel, davranışsal ya da motor değişiklik']},
  {t:'inci',m:'“Sizi gün içinde en çok ne durduruyor?” sorusu hedefi belirler; yanıt çoğu kez hekimin beklediği güçsüzlük değil, yorgunluk ya da tuvalet korkusudur.'}]},

 {id:'muayene',soru:'Hangi sırayla muayene ederim, bulgu ne anlama gelir?',blok:[
  {t:'adim',b:'Muayene sırası',m:[
   ['Yaşamsal bulgular','Ateş her şeyden önce; nabız, tansiyon, gerekirse mesane globu'],
   ['Göz ve beyin sapı','Görme keskinliği, göz hareketleri, nistagmus, konuşma, yutma taraması'],
   ['Motor','Kas gücü (MRC), tonus (Modifiye Ashworth), klonus, derin tendon refleksleri, taban cildi yanıtı'],
   ['Duyu','Yüzeyel duyu, vibrasyon ve pozisyon duyusu, duyu düzeyi, Romberg'],
   ['Serebellar','Parmak-burun, topuk-diz, ardışık hareketler, gövde ataksisi'],
   ['Yürüme ve denge','Gözlem, yardımsız mesafe, zamanlı testler; yorulduktan sonra yeniden bak'],
   ['Cilt ve eklem','Bası bölgeleri, ayak bileği ve kalça fleksör kontraktürü, ödem'],
   ['Biliş ve duygu durum','Kısa tarama, depresyon sorgusu']]},
  {t:'bulgu',b:'Bulgu ve anlamı',m:[
   ['Spastisite, hiperrefleksi, Babinski','Üst motor nöron tutulumu; alt motor nöron bulgusu (arefleksi, atrofi, fasikülasyon) MS ile uyumsuzdur'],
   ['İnternükleer oftalmopleji','Bakılan yöne adduksiyon yapamayan göz ve karşı gözde nistagmus; medial longitudinal fasikül lezyonu, genç erişkinde MS’i düşündürür'],
   ['Göreli afferent pupil defekti, soluk optik disk','Geçirilmiş optik nörit'],
   ['Vibrasyon ve pozisyon duyusu kaybı, Romberg pozitif','Arka kordon tutulumu; duysal ataksi, karanlıkta ve göz kapalıyken düşme'],
   ['İntansiyon tremoru, dismetri, gövde salınımı','Serebellar tutulum; rehabilitasyona en dirençli belirti kümesi'],
   ['Yürüdükçe belirginleşen düşük ayak','Motor yorulabilirlik; dinlenmiş muayenede kaçar, mesafe testinde ortaya çıkar'],
   ['Dizde hiperekstansiyon, sirkumdüksiyon, parmak sürüme','Güçsüzlük ve spastisitenin birlikte yarattığı telafi; ortez kararının verisidir']]},
  {t:'olcek',ad:'Modifiye Ashworth Ölçeği',m:[
   ['0','Tonus artışı yok'],
   ['1','Hafif artış; hareket açıklığının sonunda takılma ve bırakma ya da en küçük direnç'],
   ['1+','Hafif artış; takılmanın ardından hareket açıklığının yarısından azında süren hafif direnç'],
   ['2','Hareket açıklığının çoğunda belirgin artış; eklem kolayca hareket ettirilir'],
   ['3','Belirgin artış; edilgen hareket güç'],
   ['4','Eklem fleksiyonda ya da ekstansiyonda sabit']]},
  {t:'tablo',b:'İşlev testleri',sutun:['Test','Ne ölçer','Ne zaman işe yarar'],satir:[
   ['Zamanlı 25 adım yürüme testi','Kısa mesafe yürüme hızı','Her kontrolde; ilaç ve ortez etkisini göstermek için'],
   ['2 ya da 6 dakika yürüme testi','Dayanıklılık, motor yorulabilirlik','Ayağı “sonradan” düşen hastada; ilk ve son dakikayı karşılaştır'],
   ['Zamanlı kalk ve yürü testi, Berg Denge Ölçeği','Dinamik denge, düşme riski','Yardımcı cihaz kararında'],
   ['Dokuz delikli peg testi','Üst ekstremite becerisi','EDSS’nin görmediği kol işlevini izlemek için'],
   ['Yorgunluk Şiddet Ölçeği, Modifiye Yorgunluk Etki Ölçeği','Yorgunluğun şiddeti ve yaşama etkisi','Enerji koruma eğitiminin öncesi ve sonrası'],
   ['Sembol Rakam Modaliteleri Testi','Bilişsel işlem hızı','İşte zorlanan, eğitimi aklında tutamayan hastada']]},
  {t:'karar',b:'Yürüme neden bozuk?',m:[
   ['Ayak salınımda yere sürtüyor, dorsifleksiyon zayıf','Düşük ayak: AFO ya da fonksiyonel elektrik stimülasyonu'],
   ['Diz sert, bacak makas gibi çapraz geliyor, klonus var','Spastisite ağırlıklı: tetikleyiciyi ara, germe, ilaç, odaksal ise botulinum toksin'],
   ['Geniş tabanlı, sağa sola savrulan yürüyüş','Ataksi: denge ve gövde stabilizasyonu, tekerlekli yürüteç, ev güvenliği'],
   ['Göz kapalıyken ve karanlıkta bozuluyor','Duysal ataksi: görsel telafi, aydınlatma, baston'],
   ['İlk dakikalar iyi, sonra bozuluyor','Motor yorulabilirlik: aralıklı yürüme, soğutma, uzun mesafe için tekerlekli araç']]},
  {t:'hata',b:'Muayenede sık hata',m:[
   'Hastayı yalnız dinlenmiş ve serin halde değerlendirip yorulunca çıkan bulguyu kaçırmak',
   'Ateş ölçmeden nörolojik muayeneye başlamak',
   'Spastisiteyi tek seferde ölçüp gün içi ve gece dalgalanmasını sormamak',
   'Kol işlevini ve bilişi hiç ölçmeden yalnız yürümeye bakmak']},
  {t:'inci',m:'Spastisite her zaman düşman değildir: kuadrisepsi zayıf hastayı ayakta tutan şey çoğu kez ekstansör tonustur; önce “bu tonus neye yarıyor” diye bak.'}]},

 {id:'tetkik',soru:'Hangi tetkiki ne zaman isterim, neyi ararım?',blok:[
  {t:'tablo',b:'Serviste tetkik',sutun:['Tetkik','Ne zaman','Ne arar'],satir:[
   ['Ateş izlemi, tam idrar, idrar kültürü','Her yeni kötüleşmede, ilk iş','Yalancı atağın en sık nedeni olan idrar yolu enfeksiyonu'],
   ['Tam kan sayımı, akut faz yanıtı, gerekirse akciğer grafisi','Kötüleşmede; bağışıklık baskılayıcı tedavide eşik düşük','Enfeksiyon, ilaca bağlı lenfopeni'],
   ['İşeme sonrası artık idrar (mesane ultrasonu ya da kateterle)','Her mesane yakınmasında, ilaçtan önce','Boşaltım bozukluğu; tedavi seçimini belirler'],
   ['Beyin ve omurilik MRG (kontrastlı)','Gerçek atak ya da beklenmeyen kötüleşmede, nöroloji ile','Yeni ya da kontrast tutan lezyon; başka neden (bası, enfeksiyon)'],
   ['Ürodinami','Tedaviye yanıtsız mesane, yüksek artık idrar, yineleyen enfeksiyon','Detrüsör aşırı etkinliği, detrüsör-sfinkter dissinerjisi'],
   ['Yutma değerlendirmesi','Öksürük, ıslak ses, kilo kaybı, yineleyen akciğer enfeksiyonu','Aspirasyon ve güvenli kıvam'],
   ['D vitamini, B12, tiroit işlevleri, kemik yoğunluğu','Yorgunluk, düşme, yineleyen steroid ve hareketsizlikte','Düzeltilebilir eşlik eden neden, osteoporoz']]},
  {t:'bulgu',b:'MRG raporunu okurken',m:[
   ['Periventriküler, kortikal-jukstakortikal, infratentoryal, omurilik lezyonları','MS için tipik yerleşimler; ==mekânda yayılım== bu bölgelerle gösterilir'],
   ['Kontrast tutan lezyon','Etkin yangı; tutan ve tutmayan lezyonun birlikteliği ==zamanda yayılımı== gösterir'],
   ['Kısa segment, kordun bir bölümünü tutan omurilik lezyonu','MS ile uyumlu; üç ve daha fazla omur boyu uzanan lezyon başka tanıyı düşündürür'],
   ['Beyin omurilik sıvısında oligoklonal bant','Tanıyı destekler; güncel ölçütlerde zamanda yayılımın yerini tutabilir'],
   ['Görsel uyarılmış potansiyelde gecikme','Klinik olarak sessiz geçirilmiş optik sinir tutulumu']]},
  {t:'karar',b:'Artık idrara göre mesane',m:[
   ['Sıkışma var, artık idrar düşük','Depolama bozukluğu: zamanlı işeme, sıvı düzeni, pelvik taban eğitimi; gerekirse antimuskarinik ya da mirabegron'],
   ['Sıkışma var, artık idrar yüksek','Boşaltım bozukluğu eşlik ediyor: önce boşaltımı sağla (temiz aralıklı kateterizasyon), sonra depolamayı tedavi et'],
   ['Yineleyen enfeksiyon, tedaviye yanıtsızlık, üst üriner sistem kuşkusu','Üroloji ve ürodinami']]},
  {t:'hata',b:'Tetkikte tuzak',m:[
   'İdrara bakmadan kötüleşmeye atak deyip steroid sürecini başlatmak',
   'Belirtisiz bakteriüriyi her seferinde tedavi etmek ya da tersine, kateterli hastada belirtili enfeksiyonu “kolonizasyon” saymak',
   'Artık idrar ölçmeden antimuskarinik başlamak',
   'MRG’de yeni lezyon görülmedi diye hastanın yakınmasını yok saymak; ilerleme MRG’siz de olur']},
  {t:'inci',m:'Tanı ölçütlerinin özü değişmez: başka açıklaması olmayan, ==zamanda ve mekânda yayılım== gösteren demiyelinizan hastalık; ölçütler güncellendikçe değişen yalnız bunun nasıl kanıtlandığıdır.'}]},

 {id:'ayirici',soru:'Bu tablo neyle karışır, nasıl ayırırım?',blok:[
  {t:'p',m:'Serviste iki ayrı ayırıcı tanı sorusu vardır. Birincisi tanının kendisi: bu gerçekten MS mi? İkincisi ve günlük olanı: tanısı kesin hastadaki bu kötüleşme nedir?'},
  {t:'tablo',b:'MS’i taklit edenler',sutun:['Hastalık','MS’ten ayıran','Ne ile doğrulanır'],satir:[
   ['Nöromiyelitis optika spektrum bozukluğu','Uzun segment miyelit, ağır ya da iki taraflı optik nörit, inatçı hıçkırık-kusma','Akuaporin-4 antikoru; tedavisi farklıdır, bazı MS ilaçları kötüleştirebilir'],
   ['MOG antikoru ilişkili hastalık','Optik nörit, miyelit, çocuk ve gençte ensefalomiyelit tablosu','MOG antikoru'],
   ['B12 vitamini eksikliği','Arka kordon ve piramidal bulgular birlikte, anemi, polinöropati','B12 düzeyi; düzeltilebilir'],
   ['Servikal spondilotik miyelopati','İleri yaş, boyun ağrısı, ellerde beceri kaybı, kolda alt motor nöron bulgusu','Servikal MRG’de bası'],
   ['Nöro-Behçet ve diğer sistemik yangısal hastalıklar','Oral-genital ülser, üveit, döküntü, artrit; beyin sapı ağırlıklı tutulum','Sistemik öykü ve muayene, romatoloji'],
   ['İnme','Dakikalar içinde ani başlangıç, damar alanına uyan kayıp','Acil görüntüleme'],
   ['İşlevsel nörolojik bozukluk','Muayenede tutarsızlık, dikkat dağılınca düzelen güçsüzlük','Pozitif muayene bulguları; MS ile birlikte de bulunabilir']]},
  {t:'karar',b:'Tanılı hastada kötüleşme',m:[
   ['Ateş ya da enfeksiyon var, eski belirtiler alevlenmiş','Yalancı atak: enfeksiyonu tedavi et, serinlet, izle; steroid gerekmez'],
   ['Ateş ve enfeksiyon yok, 24 saati aşan yeni ya da belirgin kötüleşen bulgu, önceki ataktan en az 30 gün sonra','Atak: aynı gün nöroloji'],
   ['Sıcak ortam ya da efor sonrası dakikalar-saatler içinde gelip geçiyor','Uhthoff: soğutma, programı uyarlama'],
   ['Aylar içinde sinsi, ataksız kötüleşme','İlerleme: hedefleri ve cihazları yeniden gözden geçir, nörolojiye bildir'],
   ['Yeni ilaç ya da doz artışı sonrası güçsüzlük, uyuklama','İlaç etkisi: spastisite ve ağrı ilaçlarını gözden geçir'],
   ['Uzun yatış, hareketsizlik sonrası genel güç kaybı','Kondisyon kaybı: kademeli yeniden yükleme']]},
  {t:'uyari',b:'Tanıyı yeniden düşündüren',m:[
   'Alt motor nöron bulguları: arefleksi, atrofi, fasikülasyon',
   'Belirgin sistemik bulgular: ateş, döküntü, artrit, ülser',
   'Tedaviye karşın beklenmeyen hızda kötüleşme',
   'Bağışıklık baskılayıcı tedavi altında subakut bilişsel-davranışsal değişiklik: fırsatçı beyin enfeksiyonu dışlanmadan atak denmez']},
  {t:'inci',m:'Yalancı atakta hasta “eski atağımın aynısı geri geldi” der; gerçek atakta çoğu kez “bu daha önce hiç olmamıştı” der.'}]},

 {id:'tedavi',soru:'Tedavi nasıl akar, FTR hekimi nerede durur?',blok:[
  {t:'tez',m:'Tedavinin üç katı vardır: atağı kısaltmak, hastalığın seyrini değiştirmek, belirtiyi yönetmek; ilk ikisi nörolojinindir, üçüncüsü ve ==üçünün de işleve yansıması== FTR’nindir.'},
  {t:'adim',b:'Kötüleşen hastada akış',m:[
   ['Ateş ve enfeksiyonu dışla','Ateş, tam idrar ve kültür, akciğer; bulunursa onu tedavi et'],
   ['Tetikleyicileri ara','Sıcak ortam, uykusuzluk, kabızlık, bası yarası, yeni ilaç'],
   ['Atak ölçütlerini sorgula','Süre, yenilik, işlevi bozup bozmadığı'],
   ['Nöroloji ile görüş','Atak tedavisi ve görüntüleme kararı ortak verilir'],
   ['Steroid sürecini güvenle yürüt','Kan şekeri, tansiyon, uyku ve duygu durumunu izle; mide koruması ve düşme önlemi'],
   ['Rehabilitasyonu kesme','Atak sırasında da güvenli, kısa, aralıklı seanslarla sürdür; düzelme döneminde yoğunlaştır']]},
  {t:'ilac',m:[
   ['Yüksek doz metilprednizolon (damardan ya da ağızdan)','İşlevi bozan atakta düzelmeyi hızlandırır; uzun dönem özürlülüğü değiştirmez','Önce enfeksiyon dışlanır; uykusuzluk, duygu durum değişikliği, kan şekeri ve tansiyon yükselmesi, mide yakınması; yineleyen kürlerde kemik sağlığı'],
   ['Plazma değişimi','Steroide yanıtsız ağır atakta seçilmiş hastada','Nöroloji kararı; damar yolu, tansiyon düşmesi ve pıhtılaşma izlemi nedeniyle seans saatlerini ekiple eşle']]},
  {t:'tablo',b:'Hastalık seyrini değiştiren tedaviler ve FTR’ye yansıması',sutun:['Grup','Örnek','Serviste neye bakarım'],satir:[
   ['Enjeksiyon tedavileri','İnterferon beta, glatiramer asetat','Grip benzeri yakınma ve enjeksiyon günü yorgunluk: seansı ona göre koy; enjeksiyon yeri tepkisi; interferonla spastisite geçici artabilir'],
   ['Ağızdan tedaviler','Teriflunomid, dimetil fumarat, fingolimod ve benzerleri, kladribin','Lenfopeni ve enfeksiyon; karaciğer enzimleri; fingolimod grubunda nabız yavaşlaması ve görme yakınması; ani kesilmede hastalığın şiddetle geri dönmesi'],
   ['İnfüzyon ve yüksek etkili tedaviler','Natalizumab, okrelizumab, ofatumumab, alemtuzumab','Enfeksiyona yatkınlık, infüzyon tepkisi; natalizumabda ilerleyici multifokal lökoensefalopati kuşkusu; alemtuzumabda ikincil otoimmünite']]},
  {t:'ilac',m:[
   ['Baklofen, tizanidin','Yaygın spastisiteyi azaltır','Sedasyon ve güçsüzlük; fazlası ayakta durmayı bozar; baklofen aniden kesilmez; tizanidinde tansiyon düşmesi ve karaciğer enzimleri'],
   ['Botulinum toksin','Odaksal spastisite; ayrıca dirençli detrüsör aşırı etkinliğinde mesane içine','Hedef kas ve işlev amacı önceden tanımlanır; ardından germe ve ortezle desteklenir'],
   ['İntratekal baklofen','Ağızdan tedaviye dirençli ağır yaygın spastisite','Deneme dozu ve cerrahi; pompa arızasında ani yoksunluk acildir: ateş, artan spastisite, bilinç değişikliği'],
   ['Fampridin (Fampyra)','Seçilmiş hastada yürüme hızını artırır','Yanıt zamanlı yürüme testiyle ölçülür, yanıt yoksa sürdürülmez; nöbet öyküsü ve böbrek yetmezliğinde kullanılmaz'],
   ['Antimuskarinikler, mirabegron','Aşırı aktif mesanede sıkışma ve kaçırmayı azaltır','Önce artık idrar; antimuskarinikte ağız kuruluğu, kabızlık, bilişsel etki'],
   ['Gabapentin, pregabalin, duloksetin, amitriptilin','Nöropatik ağrı ve dizestezi','Sedasyon, denge bozulması; yorgunluğu artırabilir'],
   ['Karbamazepin ve benzerleri','Trigeminal nevralji, paroksismal tonik spazm','Baş dönmesi, ataksi artışı; kan tablosu ve sodyum izlemi'],
   ['Amantadin','Yorgunlukta seçilmiş hastada','Kanıtı sınırlı; önce ikincil nedenler düzeltilir']]},
  {t:'uyari',b:'Tedavide atlanmayacak',m:[
   'Bağışıklık baskılayıcı tedavi alan hastada ateş hafife alınmaz; eşik düşük tutulur',
   'Hastalık seyrini değiştiren ilaç yatışta kendiliğinden kesilmez, atlanmaz; karar nörolojinindir',
   'Canlı aşılar ve gebelik planı nöroloji ile birlikte ele alınır',
   'Depresyon tedavi edilebilir bir belirtidir; intihar düşüncesi doğrudan sorulur']},
  {t:'hata',b:'Sık hata',m:[
   'Yalancı atağa steroid verilmesine yol açmak',
   'Spastisiteyi “sıfırlamaya” çalışıp hastanın transferini ve ayakta durmasını bozmak',
   'Sedasyon yapan üç-dört ilacı üst üste koyup sonra yorgunluğu MS’e bağlamak',
   'Atak geçirdi diye rehabilitasyonu haftalarca ertelemek']}]},

 {id:'rehab',soru:'FTR hekimi olarak bu hastada ne yaparım?',blok:[
  {t:'tez',m:'MS’te rehabilitasyon lezyonu değiştirmez, ==yaşamı değiştirir==: hedef hastanın kendi seçtiği etkinliktir ve program yorgunluk bütçesine sığacak biçimde kurulur.'},
  {t:'tablo',b:'Özürlülük düzeyine göre program',sutun:['Düzey','Öncelik','Araç'],satir:[
   ['EDSS 0–3,5: tam bağımsız yürür','Kondisyon, yorgunluk yönetimi, işte kalma, düşmeyi başlamadan önleme','Aerobik ve dirençli egzersiz, enerji koruma eğitimi, soğutma, bilişsel tarama'],
   ['EDSS 4–5,5: mesafesi kısalmış','Yürüme dayanıklılığı, düşük ayak, denge, mesane','Aralıklı yürüme eğitimi, AFO ya da fonksiyonel elektrik stimülasyonu, denge programı, uzun mesafe için tekerlekli araç'],
   ['EDSS 6–6,5: destekle yürür','Güvenli yürüme, spastisite, transfer, ev uyarlaması','Baston, koltuk değneği ya da tekerlekli yürüteç; germe ve tonus yönetimi; ev ziyareti'],
   ['EDSS 7–7,5: tekerlekli sandalye','Bağımsız transfer, oturma, kol gücü, bası ve kontraktür önleme','Uygun ölçüde sandalye ve minder, ayakta durma çalışması, mesane-barsak programı'],
   ['EDSS 8 ve üzeri: yatak ya da sandalyeye bağımlı','Komplikasyon önleme, rahatlık, bakım verenin yükü','Pozisyonlama, bası yüzeyi, solunum ve yutma izlemi, bakım veren eğitimi']]},
  {t:'adim',b:'Egzersiz reçetesi',m:[
   ['Ne','Aerobik (bisiklet, yürüme, su içi) ve dirençli egzersiz birlikte; denge ve esneklik eklenir'],
   ['Ne kadar','Orta şiddette, haftanın birkaç günü; kılavuz önerisi en az iki gün aerobik ve iki gün dirençli egzersizdir, hasta buna kademeli ulaşır'],
   ['Nasıl','Kısa bloklar ve aralara dinlenme; sürekli tek uzun seans yerine aralıklı yükleme'],
   ['Nerede ve ne zaman','Serin ortam, vantilatör, serin su; hastanın gün içinde en iyi olduğu saat, çoğu kez sabah'],
   ['Isı önlemi','Seans öncesi ve sırasında soğutma: soğuk içecek, soğutma yeleği ya da boyun bandı; havuz suyu ılık değil serin'],
   ['İlerletme','Önce süre, sonra sıklık, en son şiddet; ertesi güne taşan bitkinlik yükün fazla olduğunu gösterir'],
   ['Hastaya söyle','Egzersizle belirtilerin geçici artması hasar değildir; dinlenip serinleyince geçmesi beklenir, geçmiyorsa haber ver']]},
  {t:'liste',b:'Yorgunluk: enerji koruma ve soğutma',m:[
   'Önce ikincil nedenleri düzelt: uyku, noktüri, gece spazmı, depresyon, enfeksiyon, sedatif ilaç yükü',
   'Öncelik ver: günün en önemli işi enerjinin en yüksek olduğu saate konur',
   'Planla ve böl: ağır iş parçalanır, araya ==tükenmeden önce== kısa dinlenme girer',
   'Oturarak yap: duş, mutfak işi, giyinme; sık kullanılan eşya bel-omuz arası yüksekliğe',
   'Isıyı yönet: serin duş, klima, öğle sıcağında dışarı çıkmama, soğutucu giysi',
   'Yardımcı araçtan utanma: uzun mesafede tekerlekli araç, enerjiyi asıl işe saklar',
   'Düzenli egzersiz yorgunluğu artırmaz, azaltır; hasta bunu duymalıdır']},
  {t:'karar',b:'Spastisite ve ataksi',m:[
   ['Spastisite birden arttı','Tetikleyici ara: idrar yolu enfeksiyonu, kabızlık, bası yarası, batık tırnak, dar giysi, ağrı; ilacı artırmadan önce nedeni gider'],
   ['Tonus işleve yarıyor (ayakta durma, transfer)','Dokunma; yalnız ağrıyı, kontraktürü, bakımı ya da yürümeyi bozan tonusu hedefle'],
   ['Yaygın spastisite, gece spazmı','Düzenli germe, pozisyonlama, ayakta durma; ağızdan ilaç, gece ağırlıklı düzenleme'],
   ['Odaksal spastisite (ayak bileği plantar fleksörleri, kalça adduktörleri)','Botulinum toksin, ardından germe, ortez ve işlevsel eğitim'],
   ['Gövde ve bacak ataksisi','Gövde stabilizasyonu, destek yüzeyini daraltarak ilerleyen denge eğitimi, göz-baş koordinasyonu; tekerlekli yürüteç'],
   ['Kolda intansiyon tremoru','Proksimal sabitleme, dirseği gövdeye ya da masaya dayama, uyarlanmış ağır saplı araçlar; ilaç yanıtı zayıftır, beklentiyi dürüst kur']]},
  {t:'tablo',b:'Yürüme: sorun ve çözüm',sutun:['Sorun','Çözüm','Dikkat'],satir:[
   ['Düşük ayak','Hafif AFO ya da peroneal sinire fonksiyonel elektrik stimülasyonu','Stimülasyon için alt motor nöron sağlam ve hasta cihazı yönetebiliyor olmalı; AFO ağırsa yorgunluğu artırır'],
   ['Kalça fleksör zayıflığı, bacağı öne alamama','Kalça fleksiyonuna yardım eden elastik ortez, güçlendirme','Telafi olarak gövdeyi geriye atma bel ağrısı yapar'],
   ['Dizde hiperekstansiyon','Ayak bileğini kontrol eden AFO, kuadriseps ve hamstring dengesi','Plantar fleksör spastisitesini tedavi etmeden ortez yetmez'],
   ['Denge kaybı, ataksi','Tekerlekli yürüteç; tek baston çoğu kez yetmez','Frenli model, ev içi dönüş alanı'],
   ['Mesafe kısalığı, yorulabilirlik','Aralıklı yürüme; uzun mesafe için tekerlekli sandalye ya da akülü araç','Sandalye yürümeyi bıraktırmaz, katılımı sürdürür; hastaya böyle sun'],
   ['Yürüyemeyen hasta','Kişiye ölçülmüş tekerlekli sandalye, basınç dağıtan minder, gövde desteği','Kol gücü ve yorgunluk elle sürmeye yetmiyorsa akülü sandalye']]},
  {t:'adim',b:'Mesane ve barsak programı',m:[
   ['Günlük tut','İşeme saatleri, hacim, kaçırma, sıvı alımı; üç gün yeter'],
   ['Artık idrarı ölç','Tedaviyi bu belirler; yüksekse boşaltımı çöz'],
   ['Davranışı düzenle','Zamanlı işeme, akşam sıvısını azaltma, kafein ve alkolü kısma; pelvik taban eğitimi'],
   ['Boşaltamayan hastada','Temiz aralıklı kateterizasyon; el becerisi, görme ve biliş buna yetiyor mu, değerlendir ve öğret'],
   ['İlaç ve ileri seçenek','Depolama için antimuskarinik ya da mirabegron; dirençli olguda mesane içi botulinum toksin, üroloji ile'],
   ['Barsak','Kabızlık ve kaçırma birlikte olabilir: lif ve sıvı, düzenli saat, yemek sonrası tuvalet, gerekirse yumuşatıcı ve fitil'],
   ['Cinsel işlevi sor','Sorulmadıkça anlatılmaz; spastisite, yorgunluk, duyu kaybı ve ilaçlar katkıda bulunur, tedavi edilebilir']]},
  {t:'bulgu',b:'Ekip: kim neyi üstlenir',m:[
   ['Bilişsel yavaşlama','Nöropsikolog ve iş-uğraşı terapisti: telafi stratejileri, not ve hatırlatıcı, tek iş-tek zaman, dikkat dağıtıcıları azaltma; eğitimi yazılı ver'],
   ['Depresyon, kaygı, uyum güçlüğü','Psikiyatri ve psikolog; hastalığın kendisi ve bazı ilaçlar katkıda bulunur'],
   ['El becerisi, günlük yaşam, iş','İş-uğraşı terapisti: uyarlanmış araç, iş yeri düzenlemesi, esnek saat ve serin ortam talebi'],
   ['Dizartri ve yutma','Dil ve konuşma terapisti: solunum-ses eşgüdümü, güvenli yutma, kıvam'],
   ['Görme sorunu, çift görme','Göz hekimi; geçici kapama, prizma; düşme riskini artırır, programı uyarlat'],
   ['Bakım ve sosyal haklar','Hemşire ve sosyal hizmet uzmanı: kateter ve cilt bakımı eğitimi, rapor, cihaz temini, bakım veren desteği']]}]},

 {id:'izlem',soru:'Nelere karşı tetikte olurum, taburculuk ve prognoz nasıl kurulur?',blok:[
  {t:'bulgu',b:'Komplikasyon ve erken işareti',m:[
   ['İdrar yolu enfeksiyonu','Ateşsiz de gelir: spastisitede artış, yeni kaçırma, bulanık-kokulu idrar, açıklanamayan kötüleşme'],
   ['Düşme ve kırık','Yorgunken ve acele tuvalete giderken olur; steroid ve hareketsizlik kemiği zayıflatır'],
   ['Bası yarası','Duyu kaybı, spastisite ve oturma süresi bir aradaysa; cilt her gün bakılır'],
   ['Kontraktür','Ayak bileği plantar fleksiyonu, kalça ve diz fleksiyonu; oturan hastada sinsi gelişir'],
   ['Aspirasyon ve solunum yetersizliği','İleri evrede; zayıf öksürük, ıslak ses, yineleyen akciğer enfeksiyonu'],
   ['Derin ven trombozu','Yürüyemeyen hastada tek taraflı şişlik, ısı artışı'],
   ['Depresyon ve intihar riski','Hastalığın her evresinde; doğrudan sorulur'],
   ['Tedaviye bağlı fırsatçı enfeksiyon','Bağışıklık baskılayıcı altında yeni nörolojik, bilişsel ya da sistemik tablo']]},
  {t:'liste',b:'Taburculuk listesi',m:[
   'Ev egzersiz programı yazılı ve hasta tarafından bir kez gösterilmiş',
   'Enerji koruma ve soğutma stratejileri hasta ve yakınıyla konuşulmuş',
   'Ortez ve yürüme yardımcısı ayarlanmış, kullanımı denenmiş',
   'Mesane-barsak planı ve gerekiyorsa kateterizasyon eğitimi tamamlanmış',
   'Yalancı atak ve gerçek atak ayrımı, kimi ne zaman arayacağı anlatılmış',
   'İlaç listesi sadeleştirilmiş, sedatif yük gözden geçirilmiş',
   'Nöroloji kontrolü, sonraki ilaç ve kan izlemi tarihi belli']},
  {t:'tablo',b:'Prognoz göstergeleri',sutun:['Daha iyi seyir','Daha kötü seyir'],satir:[
   ['Genç yaşta başlangıç','İleri yaşta başlangıç'],
   ['Duyu belirtisi ya da optik nöritle başlangıç','Motor, serebellar ya da sfinkter belirtisiyle başlangıç'],
   ['İlk atakların tam düzelmesi','Ataklardan kalıcı kayıpla çıkma'],
   ['İlk ataklar arasının uzun olması','İlk yıllarda sık atak'],
   ['Başlangıçta düşük lezyon yükü','Yüksek lezyon yükü, omurilik ve beyin sapı lezyonları'],
   ['Ataklı başlangıç','Başlangıçtan beri ilerleyici seyir']]},
  {t:'liste',b:'Her kontrolde ölç',m:[
   'Zamanlı 25 adım yürüme testi ve yardımsız yürüme mesafesi',
   'Dokuz delikli peg testi',
   'Yorgunluk ölçeği ve düşme sayısı',
   'Tonus, eklem hareket açıklığı, cilt',
   'Mesane günlüğü, enfeksiyon sayısı, artık idrar',
   'Duygu durum, biliş, iş durumu']},
  {t:'uyari',b:'Programı durdur, yeniden değerlendir',m:[
   'Ateş ya da enfeksiyon bulgusu',
   'Dinlenme ve serinlemeyle geçmeyen yeni nörolojik bulgu',
   'Steroid altında belirgin duygu durum değişikliği, ajitasyon, uykusuzluk',
   'Ani artan spastisiteyle birlikte ateş ve bilinç değişikliği: baklofen yoksunluğu ve enfeksiyon dışlanır']},
  {t:'inci',m:'Tek bir ölçüm değil eğilim konuşur: yürüme testi ve peg testi her kontrolde aynı koşulda yinelenirse sinsi ilerlemeyi hastadan da MRG’den de önce gösterir.'}]},

 {id:'vizit',soru:'Hocam vizitte ne sorar?',blok:[
  {t:'tez',m:'Vizitte iyi MS sunumu üç cümledir: seyir tipi ve EDSS, bu yatışı getiren sorunun atak mı yalancı atak mı olduğu, hastayı en çok kısıtlayan belirti ve ona yönelik hedef.'},
  {t:'kendin',s:'Atağı nasıl tanımlarsın, yalancı ataktan nasıl ayırırsın?',c:'Atak, ateş ve enfeksiyon yokken en az 24 saat süren, önceki ataktan en az 30 gün sonra gelen yeni ya da kötüleşen nörolojik bulgudur. Yalancı atakta ateş, enfeksiyon ya da ısı eski belirtileri alevlendirir ve neden giderilince hasta eski düzeyine döner; bu yüzden ilk iş ateş ve idrar tetkikidir.'},
  {t:'kendin',s:'Uhthoff fenomeni nedir, hastaya ne söylersin?',c:'Vücut ısısı artınca demiyelinize liflerde iletinin geçici bozulmasıyla eski belirtilerin artmasıdır; yeni hasar göstermez ve serinleyince geçer. Hastaya egzersizin yasak olmadığını, serin ortamda, aralıklı ve soğutma önlemleriyle yapılacağını söylerim.'},
  {t:'kendin',s:'EDSS 6 ile 6,5 arasındaki fark nedir, EDSS neyi kaçırır?',c:'EDSS 6’da hasta yaklaşık 100 m yürümek için tek taraflı desteğe, 6,5’te yaklaşık 20 m yürümek için iki taraflı desteğe gereksinir. Ölçek orta basamaklarda yürümeye ağırlık verir; kol işlevini, bilişi ve yorgunluğu zayıf yansıttığı için peg testi, bilişsel tarama ve yorgunluk ölçeğiyle tamamlanır.'},
  {t:'kendin',s:'Bu hastanın yorgunluğuna nasıl yaklaşırsın?',c:'Önce ikincil nedenleri ararım: uyku bozukluğu, noktüri, depresyon, enfeksiyon, anemi, tiroit hastalığı ve sedatif ilaçlar. Ardından yorgunluğu ölçer, enerji koruma eğitimi, soğutma ve düzenli aerobik egzersizi başlatırım; ilaç seçilmiş hastada ve en son düşünülür, kanıtı sınırlıdır.'},
  {t:'kendin',s:'Sıkışma ve kaçırması olan hastaya antimuskarinik başlamadan önce ne yaparsın?',c:'İşeme sonrası artık idrarı ölçerim ve enfeksiyonu dışlarım. Boşaltım bozukluğu eşlik ediyorsa antimuskarinik retansiyonu artırır; önce temiz aralıklı kateterizasyonla boşaltımı sağlar, sonra depolamayı tedavi ederim.'},
  {t:'kendin',s:'Spastisitesi birden artan hastada ilk ne düşünürsün?',c:'İlaç dozunu değil, tetikleyiciyi: idrar yolu enfeksiyonu, kabızlık, bası yarası, batık tırnak, ağrı. Neden giderilince tonus çoğu kez eski düzeyine iner; ayrıca hastayı ayakta tutan tonusu fazla düşürmemeye dikkat ederim.'},
  {t:'inci',m:'Hocanın son sorusu çoğu kez şudur: “Bu hasta taburcu olunca neyi daha iyi yapacak?”; yanıtın bir kas adı değil, bir etkinlik olmalı.'}]}
 ]};
