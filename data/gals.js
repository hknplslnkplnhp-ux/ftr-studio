// GALS taraması (#/gals): hızlı genel tarama → patolojik bulguyu saptama → hedefli muayene.
// Kaynak: kullanıcının "FTR — Hızlı lokomotor sistem muayenesi taktikleri" notu (Taktik 1–8, 2026-12-22),
// GALS: Doherty M. ve ark., Ann Rheum Dis 1992 (Arthritis UK / Versus Arthritis GALS rehberi);
// anahtar kaslar: ISNCSCI (ASIA). SAYI UYDURMA YOK: duyarlılık/özgüllük yalnız test sayfalarındaki kanıttan gelir.
// Not: Üç pozisyonlu genişletilmiş düzen kullanıcının Dicle Üniversitesi formuna uyarlanmış çalışma düzenidir;
// doğrulanmış ayrı bir standart protokol değildir.

// ---- GALS ön tarama soruları (orijinal GALS) ----
export const SORU=[
 'Kaslarınızda, eklemlerinizde ya da belinizde ağrı veya tutukluk var mı?',
 'Kendi başınıza, zorlanmadan giyinebiliyor musunuz?',
 'Merdiven inip çıkarken zorlanıyor musunuz?'];

// ---- G · A · L · S (orijinal GALS adımları; b = bölgeler: o adım hangi şikâyet bölgesinde öne çıkar) ----
export const GALS=[
 {h:'G',ad:'Gait',tr:'Yürüyüş',b:['lomber','si','kalca','diz','ayak'],adim:[
  ['Hastayı birkaç adım yürüt, dönüp geri gelsin.','Simetri, akıcılık, adım uzunluğu, kol salınımı, dönüşün rahatlığı'],
  ['Topuk vuruşu ve parmak ucuyla itişe bak.','Antaljik yürüyüş, ayak düşmesi, Trendelenburg paterni'],
  ['Güvenliyse topukta ve parmak ucunda yürüt.','Dorsifleksör (L4–L5) ve plantar fleksör (S1) fonksiyonu']]},
 {h:'A',ad:'Arms',tr:'Üst ekstremite',b:['servikal','omuz','dirsek','el'],adim:[
  ['“Ellerini başının arkasına koy, dirsekler geride.”','Omuz abduksiyonu ve dış rotasyonu, dirsek fleksiyonu'],
  ['“Kollarını yana indir, dirseklerini düzleştir.”','Dirsek ekstansiyonu'],
  ['“Kollarını öne uzat, avuçlar aşağı, parmaklar düz.”','El bileği ve parmak ekstansiyonu, deformite, şişlik'],
  ['“Avuçlarını yukarı çevir, sonra yumruk yap.”','Supinasyon, pronasyon, güç kavrama'],
  ['“Başparmağınla sırayla her parmak ucuna dokun.”','İnce beceri, parmak eklemleri'],
  ['MCP sıkma testi: metakarp başlarını yandan hafifçe sık.','MCP sinoviti düşündüren hassasiyet']]},
 {h:'L',ad:'Legs',tr:'Alt ekstremite',b:['lomber','kalca','diz','ayak','si'],adim:[
  ['Sırtüstü: kalça ve dizi pasif bük.','Kalça ve diz fleksiyonu, krepitasyon'],
  ['Kalça 90° fleksiyonda iç rotasyon.','Kalça eklemi ağrısı / kısıtlılık (erken bulgu)'],
  ['Dizde efüzyon: patellar tap / sıvazlama (bulge) testi.','Diz efüzyonu'],
  ['MTP sıkma testi: metatars başlarını yandan sık.','MTP sinoviti düşündüren hassasiyet'],
  ['Ayak tabanına bak.','Nasır, deformite (tek bölgeye yük birikimi)']]},
 {h:'S',ad:'Spine',tr:'Omurga',b:['servikal','torakal','lomber','si','bas'],adim:[
  ['Arkadan bak.','Skolyoz, paraspinal ve gluteal kas kitlesi, omuz-kalça hizası, diz şişliği, arka ayak'],
  ['Yandan bak.','Servikal ve lomber lordoz, torakal kifoz'],
  ['“Kulağını omzuna değdirmeye çalış.” (iki yana)','Servikal lateral fleksiyon'],
  ['“Öne eğil, ellerini yere doğru uzat.”','Lomber ve kalça fleksiyonu'],
  ['“Ağzını aç, çeneni yana kaydır.”','Temporomandibuler eklem']]}];

// ---- TAKTİK 1: üç pozisyon ----
export const POZ=[
 {id:'ayakta',ad:'Ayakta',ikon:'M12 2a2 2 0 1 0 0 4a2 2 0 0 0 0-4zM12 7v7M8 10h8M12 14l-3 7M12 14l3 7',ogeler:[
  ['Postür','*'],['Yürüyüş','lomber si kalca diz ayak'],['Servikal ve lomber ROM','servikal lomber torakal si'],['Omuz aktif ROM','omuz servikal'],
  ['Güvenliyse topuk ve parmak ucu yürüyüşü','lomber ayak diz'],['Gerekirse Trendelenburg','kalca lomber']]},
 {id:'oturur',ad:'Otururken',ikon:'M10 2a2 2 0 1 0 0 4a2 2 0 0 0 0-4zM10 7v6h6v8M6 13h4M6 13v8',ogeler:[
  ['Üst ekstremite kas gücü','servikal omuz dirsek el'],['Üst ekstremite kas tonusu','servikal'],['Duyu ve refleksler','servikal lomber el'],
  ['Diz ekstansiyon gücü','lomber diz kalca'],['Ayak bileği kas gücü','lomber ayak'],['Hedefli omuz, dirsek ve el testleri','omuz dirsek el']]},
 {id:'yatar',ad:'Yatarken',ikon:'M2 16h20M4 16v-4h6l4 4M17 12a2 2 0 1 0 0 .01',ogeler:[
  ['Kalça ve diz pasif ROM','kalca diz'],['Alt ekstremite tonusu','lomber'],['Alt ekstremite refleksleri','lomber'],['Lasègue','lomber'],
  ['Gerekirse FADIR, FABER','kalca si'],['Hedefli diz ve ayak bileği testleri','diz ayak']]}];

// ---- TAKTİK 2: bir hareketle birden fazla yapı ----
export const KOMUT=[
 ['Ellerini başının arkasına koy','Omuz abduksiyonu, dış rotasyon, dirsek fleksiyonu','omuz dirsek'],
 ['Ellerini belinin arkasına götür','Omuz iç rotasyon, adduksiyon ve ekstansiyon','omuz'],
 ['Kollarını öne uzat, avuçlarını çevir','Omuz, dirsek, pronasyon ve supinasyon','omuz dirsek el'],
 ['Yumruk yap ve parmaklarını aç','Parmak eklemleri ve motor fonksiyon','el servikal'],
 ['Başını sağa ve sola çevir','Servikal rotasyon','servikal bas'],
 ['Öne eğil','Lomber ve kalça fleksiyonu','lomber kalca si'],
 ['Sandalyeden kalk','Kalça ve diz ekstansörlerinin fonksiyonu','kalca diz lomber'],
 ['Topuklarında yürü','Ayak bileği dorsifleksörlerinin fonksiyonu','ayak lomber'],
 ['Parmak uçlarında yürü','Plantar fleksörlerin fonksiyonu','ayak lomber']];

// ---- TAKTİK 3: aynı eklemde dört değerlendirme arka arkaya ----
export const DORTLU=[['Aktif ROM','“{e} bük ve aç.”'],['Pasif ROM','“Gevşe, {e} ben açıp kapatayım.”'],
 ['Kas gücü','“{e} bük, açmama izin verme.”'],['Kas tonusu','“Gevşe, {e} farklı hızlarda hareket ettireceğim.”']];
export const EKLEM={servikal:'boynunu',bas:'çeneni',omuz:'omzunu',dirsek:'dirseğini',el:'el bileğini',torakal:'gövdeni',lomber:'belini',si:'kalçanı',kalca:'kalçanı',diz:'dizini',ayak:'ayak bileğini'};

// ---- TAKTİK 4: anahtar kaslar (ISNCSCI) ----
export const MIYOTOM={ust:[['C5','Dirsek fleksiyonu'],['C6','El bileği ekstansiyonu'],['C7','Dirsek ekstansiyonu'],['C8','Parmak fleksiyonu'],['T1','Parmak abduksiyonu']],
 alt:[['L2','Kalça fleksiyonu'],['L3','Diz ekstansiyonu'],['L4','Ayak dorsifleksiyonu'],['L5','Başparmak ekstansiyonu'],['S1','Plantar fleksiyon']]};
// ---- TAKTİK 5: refleksler ----
export const REFLEKS=[['Biseps','C5–C6','C5','ust'],['Brakiyoradialis','C5–C6','C6','ust'],['Triseps','C7–C8','C7','ust'],['Patella','L2–L4','L4','alt'],['Aşil','S1–S2','S1','alt']];

// ---- TAKTİK 6: şikâyete göre hedefli test (kullanıcının tablosu) ----
// k: normalize edilmiş metinde ARANAN ifadeler (hepsi AND'lenen gruplar; grup içi OR). t: [test kimliği | düz etiket, pozisyon]
// kok: öne çıkan kökler (miyotom/refleks vurgusu). b: bölge (senaryo/poliklinik ve GALS vurgusu).
export const KURAL=[
 {id:'servikal-radik',b:'servikal',ad:'Boyundan kola yayılan ağrı',dus:'Servikal radikülopati',amac:'Sinir kökü etkilenmesini araştırmak',
  k:[['boyun','boyn','ense'],['kol','elim','parma','omuz','omz','yayil','vuruyor','iniyor']],t:[['spurling','oturur'],['distraksiyon','oturur']],kok:['C5','C6','C7','C8','T1']},
 {id:'ktS',b:'el',ad:'Gece ilk üç parmakta uyuşma',dus:'Karpal tünel sendromu',amac:'Median sinir etkilenmesi',
  k:[['uyus','karincal','iğne','igne','elektrik'],['gece','parma','elim','ellerim','avuc','bilek','bileg']],t:[['phalen','oturur'],['karpal_tinel','oturur'],['durkan','oturur']],kok:['C6','C7']},
 {id:'rotator',b:'omuz',ad:'Omuzda kuvvet kaybı',dus:'Rotator manşet patolojisi',amac:'İlgili kas-tendon fonksiyonu',
  k:[['omuz','omz','kol'],['kuvvet','guc','zayif','kaldiramiyorum','kaldiramiyor','tutamiyorum','dusuyor']],t:[['jobe','oturur'],['er','oturur'],['lift','ayakta']],kok:['C5','C6']},
 {id:'subakromiyal',b:'omuz',ad:'Kol kaldırırken ağrı',dus:'Subakromiyal ağrı',amac:'Hastanın tipik ağrısını provoke etmek',
  k:[['omuz','omz','kol'],['kaldir','yukari','uzan','tarar','asarken','basimin ust','rafa','dolap']],t:[['neer','oturur'],['hawkins','oturur'],['arc','ayakta']],kok:[]},
 {id:'lomber-radik',b:'lomber',ad:'Belden bacağa yayılan ağrı',dus:'Lumbosakral radikülopati',amac:'Sinir kökü ve nöral mekanosensitivite',
  k:[['bel'],['bacak','bacag','baldir','ayak','ayag','dizin alt','dizimin alt','topuk','yayil','vuruyor','iniyor','siyatik']],t:[['slr','yatar'],['capraz_slr','yatar'],['slump','oturur']],kok:['L4','L5','S1']},
 {id:'ust-lomber',b:'lomber',ad:'Ön uylukta yayılan ağrı',dus:'Üst lomber radikülopati',amac:'L2–L4 kökleri ve femoral sinir ilişkisi',
  k:[['on uyluk','uylugun on','uylugumun on','uyluk on','uyluğun ön','dizin ustu','dizimin ustune']],t:[['femoral','yatar']],kok:['L2','L3','L4']},
 {id:'gluteal',b:'kalca',ad:'Kalça dış yanında ağrı',dus:'Gluteal tendinopati',amac:'Gluteal tendonları değerlendirmek',
  k:[['kalca'],['dis yan','yan tarafi','yanina yat','yan yat','dis tarafi','trokanter','kemik cikinti']],t:[['Trokanter palpasyonu','yatar'],['Dirençli abduksiyon (yan yatış)','yatar'],['Tek ayak duruşu (30 sn)','ayakta']],kok:[]},
 {id:'kalca-eklem',b:'kalca',ad:'Kasık ağrısı',dus:'Kalça eklem patolojisi',amac:'Eklem kaynaklı ağrıyı araştırmak',
  k:[['kasik','kasig']],t:[['fadir','yatar'],['faber','yatar'],['log_roll','yatar']],kok:[]},
 {id:'menisküs',b:'diz',ad:'Dizde dönme ile ağrı, takılma',dus:'Menisküs patolojisi',amac:'Menisküs ilişkili bulguları araştırmak',
  k:[['diz'],['don','takil','kilitlen','comel','bukul','cevir']],t:[['eklem_hatti','yatar'],['mcmurray','yatar']],kok:[]},
 {id:'ocb',b:'diz',ad:'Dizde travma sonrası güvensizlik',dus:'Ön çapraz bağ yaralanması',amac:'Anterior tibial translasyonu değerlendirmek',
  k:[['diz'],['bosal','guvensiz','kayiyor','cikti','cikar gibi','cikacak','sicray','burkul','sakatlan','travma','dustum','pat diye','ses geldi']],t:[['lachman','yatar'],['diz_on_cekmece','yatar']],kok:[]}];

// Kural yakalamazsa bölgeyi sözcükten bul (en benzer senaryo bu bölgede aranır)
export const BOLGE_SOZ=[['servikal',['boyun','boyn','ense']],['bas',['cene','bas don','bas agri','kulak onu','sakak']],['omuz',['omuz','omz','kurek']],['dirsek',['dirsek','dirseg']],
 ['el',['bilek','bileg','avuc','parma','elim','ellerim']],['torakal',['sirt','gogus kafes','kaburga','kurek arasi']],['lomber',['bel ','belim','belde','bele ']],['si',['kuyruk','sakroiliak','kalca arka','oturak']],
 ['kalca',['kalca','kasik','kasig']],['diz',['diz','patella','kapak']],['ayak',['ayak','ayag','topuk','topug','asil']]];

// ---- Kırmızı bayrak (rutin tarama yerine öncelikli değerlendirme) ----
export const BAYRAK=[
 {ad:'Kauda ekuina şüphesi',k:[['idrar','tuvalet','digi','disk','kakam','barsak','bagirsak','makat','apis','eyer']],uyari:'Sfinkter yakınması ya da eyer uyuşması: GALS’ı bırak, acil değerlendirme ve sevk.'},
 {ad:'Enfeksiyon / tümör belirtisi',k:[['ates','titreme','kilo kayb','zayifladim','kanser','tumor','gece uyandir','geceleri uyandir','dinlenince gecmiyor','istirahatte gecmiyor']],uyari:'Sistemik belirti ya da dinlenmeyle geçmeyen gece ağrısı: önce kırmızı bayrak sorgusu, gerekirse laboratuvar/görüntüleme.'},
 {ad:'Kırık şüphesi',k:[['dustum','dustu','kaza','darbe','carpti','merdivenden','burkul','sakatlan','pat diye','sicray','dondu'],['basamiyorum','basamiyor','sekli bozul','sekli bozuk','egri','sislik','morardi','yuruyemiyorum']],uyari:'Travma + yük verememe/deformite: rutin ROM ve özel test yerine önce kırık dışlanmalı.'},
 {ad:'Akut nörolojik kayıp',k:[['ani','birden','aniden','hizla'],['guc kayb','kuvvet kayb','kuvvetim','gucum','elimden','tutamiyorum','sarkiyor','ayagim dus','ayak dus','felc']],uyari:'Hızla ilerleyen kas gücü kaybı: öncelikli nörolojik değerlendirme.'},
 {ad:'Septik artrit şüphesi',k:[['sicak','kizar','kizarik'],['sis','ates']],uyari:'Sıcak, kızarık, şiş eklem (± ateş): septik artrit dışlanana kadar acil değerlendirme.'}];

// ---- TAKTİK 7: kontrol listesi ----
export const KONTROL=['Yürüyüş ve postürü gözlemledim.','Baş-boyun ROM değerlendirdim.','Üst ekstremite aktif ve gerektiğinde pasif ROM değerlendirdim.',
 'Üst ekstremite kas gücünü değerlendirdim.','Gerektiğinde tonus, duyu ve refleksleri değerlendirdim.','Lomber kolon muayenesini yaptım.',
 'Alt ekstremite ROM ve kas gücünü değerlendirdim.','Gerektiğinde alt ekstremite nörolojik muayenesini yaptım.','Şikâyete uygun özel testleri yaptım.','Bulguları Dicle formuna kaydettim.'];

// ---- TAKTİK 8: örnek normal muayene notu ----
export const NOT=[
 ['Baş-boyun','Aktif servikal eklem hareket açıklıkları doğal ve ağrısız. Paravertebral hassasiyet yok.',['servikal','bas']],
 ['Üst ekstremite','Bilateral eklem hareket açıklıkları doğal. C5–T1 anahtar kas gücü 5/5. Kas tonusu doğal. Duyu intakt. Derin tendon refleksleri normoaktif ve simetrik.',['omuz','dirsek','el','servikal']],
 ['Lomber kolon','Eklem hareket açıklıkları doğal ve ağrısız. Lasègue bilateral negatif.',['lomber','si','torakal']],
 ['Alt ekstremite','Bilateral eklem hareket açıklıkları doğal. L2–S1 anahtar kas gücü 5/5. Kas tonusu doğal. Duyu intakt. Derin tendon refleksleri normoaktif ve simetrik.',['kalca','diz','ayak','lomber']]];

export const VIDEO={ad:'GALS – Geeky Medics',not:'Yaklaşık 4 dakikalık pratik lokomotor tarama videosu.',url:'https://www.youtube.com/results?search_query=GALS+screen+Geeky+Medics'};

// ---- Sınırsız vaka üreticisi: kural başına hasta cümlesi şablonları ({t}=taraf) ----
export const URET={
 'servikal-radik':{yas:[30,62],soz:['Boynumdan {t} koluma doğru elektrik gibi bir ağrı iniyor, parmaklarım karıncalanıyor.','Ensem ağrıyor, ağrı {t} omzumdan dirseğimin altına kadar vuruyor.','Başımı geriye atınca ensemden {t} koluma ağrı yayılıyor.'],meslek:['Bankacı','Yazılımcı','Diş hekimi','Kuaför','Boyacı','Öğretmen']},
 'ktS':{yas:[35,65],soz:['Geceleri {t} elimin başparmak, işaret ve orta parmağı uyuşuyor, sallayınca geçiyor.','Sabaha karşı {t} elimde karıncalanmayla uyanıyorum, ilk üç parmağım uyuşuk.','Telefonu uzun tutunca {t} elimin parmakları uyuşuyor.'],meslek:['Ev hanımı','Terzi','Kasiyer','Hemşire','Aşçı','Montaj işçisi']},
 'rotator':{yas:[45,75],soz:['{t} kolumu yana kaldıramıyorum, kaldırınca düşüyor.','{t} omzumda güç kaybı var, rafa bir şey koyamıyorum.','{t} kolumla bardağı yukarı uzatınca tutamıyorum, omzum zayıf.'],meslek:['Emekli','Çiftçi','İnşaat işçisi','Garson','Bahçıvan']},
 'subakromiyal':{yas:[30,65],soz:['{t} kolumu yukarı kaldırırken omzumda ağrı oluyor.','Saçımı tararken ve dolaba uzanırken {t} omzum sızlıyor.','{t} omzum gece o tarafa yatınca ve kolu kaldırınca ağrıyor.'],meslek:['Yüzücü','Voleybolcu','Boyacı','Elektrikçi','Kuaför','Market reyon görevlisi']},
 'lomber-radik':{yas:[25,60],soz:['Belimden {t} bacağıma, dizimin altına kadar ağrı iniyor.','Belim ağrıyor, ağrı {t} kalçamdan topuğuma vuruyor; öksürünce artıyor.','Eğilince belimden {t} ayağıma doğru elektrik gibi yayılıyor.'],meslek:['Kurye','Depo işçisi','Şoför','Hemşire','Kaynakçı','Muhasebeci']},
 'ust-lomber':{yas:[45,75],soz:['Belimden {t} uyluğumun önüne doğru ağrı yayılıyor.','{t} uyluğumun ön tarafı yanıyor, merdiven çıkarken dizim boşalacak gibi.','Bel ağrım {t} kasığıma ve uyluğumun önüne vuruyor.'],meslek:['Emekli','Esnaf','Şoför','Ev hanımı']},
 'gluteal':{yas:[40,70],soz:['{t} kalçamın dış yanı ağrıyor, o tarafa yatamıyorum.','{t} kalçamın yan tarafında, kemik çıkıntısında ağrı var; merdiven çıkınca artıyor.','Yürüyünce {t} kalçamın dış tarafı sızlıyor, bacak bacak üstüne atınca da ağrıyor.'],meslek:['Ev hanımı','Koşucu','Öğretmen','Emekli','Hemşire']},
 'kalca-eklem':{yas:[20,70],soz:['{t} kasığımda derin bir ağrı var, ayakkabımı giyerken zorlanıyorum.','Uzun oturup kalkınca {t} kasığım ağrıyor.','{t} kasığımda dönerken ve çömelirken ağrı oluyor.'],meslek:['Futbolcu','Dansçı','Emekli','Garson','Ofis çalışanı']},
 'menisküs':{yas:[18,55],soz:['{t} dizimi dönerken ağrı oldu, şimdi ara ara takılıyor.','Çömelip kalkarken {t} dizimin iç yanında ağrı ve takılma var.','{t} dizim bazen kilitleniyor, oynatınca açılıyor.'],meslek:['Futbolcu','Halı saha oyuncusu','Basketbolcu','Fayans ustası','Garson']},
 'ocb':{yas:[16,40],soz:['Maçta {t} dizim burkuldu, pat diye ses geldi; şimdi dizim boşalıyor.','Kayakta düştüm, o günden beri {t} dizime güvenemiyorum, dönünce kayıyor.','Sıçrayıp yere inerken {t} dizim döndü, merdiven inerken dizim çıkacak gibi.'],meslek:['Futbolcu','Basketbolcu','Hentbolcu','Kayakçı','Öğrenci']}};
// Ara sıra kırmızı bayrak eki (eğitim için: tarama motoru yakalamalı)
export const BAYRAK_EK={'lomber-radik':'Son iki gündür idrarımı yapmakta zorlanıyorum, makat çevrem uyuşuk.','servikal-radik':'Son günlerde elimden bir şeyler birden düşüyor, kuvvetim hızla gidiyor.','kalca-eklem':'Bir haftadır ateşim de var.','ocb':'Dizim çok şişti, basamıyorum ve şekli bozuk gibi.'};
