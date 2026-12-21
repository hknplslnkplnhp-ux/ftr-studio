// Dicle FTR formlarının alanları: [anahtar, formdaki ad, seçenekler, normal ham bulgu, normal kayıt]. Düzen kullanıcının fotoğraflarından alındı.
const YON='Negatif|Sağ +|Sol +|İki yanlı +',S=x=>x.split('|');
export const MIYOTOM={guc:[['C5','Omuz abdüksiyonu'],['C6','Dirsek fleksiyonu, el bileği ekstansiyonu'],['C7','Dirsek ekstansiyonu'],['C8','Parmak fleksiyonu'],['T1','Parmak abdüksiyonu']],aguc:[['L2','Kalça fleksiyonu'],['L3','Diz ekstansiyonu'],['L4','Ayak bileği dorsifleksiyonu'],['L5','Başparmak ekstansiyonu'],['S1','Ayak bileği plantar fleksiyonu']]};
export const ANAMNEZ=[['yas','Yaşı'],['meslek','Mesleği'],['sik','Şikâyeti'],['hik','Hikayesi'],['oz','Özgeçmişi'],['soy','Soy Geçmişi'],['ilac','Kullandığı İlaçlar'],['alis','Alışkanlıkları (Sigara, Alkol, Diğerleri)']];
export const MUAYENE=[
['',[
 ['ates','Ateş',S('Normal (37,5 °C altı)|Subfebril (37,5–37,9 °C)|Yüksek (38 °C ve üstü)'),'36,6 °C.','Normal (37,5 °C altı)'],
 ['genel','Genel Bilgiler',S('Genel durum iyi, bağımsız yürüyor|Destekle yürüyor|Dengesiz / spastik yürüyüş|Yatağa ya da sandalyeye bağımlı'),'Odaya yardımsız giriyor. Adımları düzgün, oturup kalkması rahat.','Genel durum iyi, bağımsız yürüyor']]],
['BAŞ BOYUN',[
 ['bROM','ROM',S('Açık, ağrısız|Açık, son dereceler ağrılı|Kısıtlı, ağrılı|Kısıtlı, ağrısız'),'Fleksiyon, ekstansiyon, eğilme ve dönme tam; ağrı yok.','Açık, ağrısız'],
 ['pvks','PVKS',S('Yok|Sağda var|Solda var|İki yanlı var'),'Paravertebral kaslar yumuşak, simetrik; sertleşme yok.','Yok'],
 ['arnold','Arnold',S(YON),'Oksipital sinir çıkış noktalarına bası ağrısız.','Negatif'],
 ['erb','Erb',S(YON),'Erb noktasına bası ağrısız, kola yayılım yok.','Negatif'],
 ['komp','Kompresyon testi',S('Negatif|Sağ kola yayılıyor (+)|Sol kola yayılıyor (+)|Yalnız boyun ağrısı|Uygulanmadı'),'Başa aşağı doğru bası ağrı ya da yayılım oluşturmuyor.','Negatif'],
 ['dist','Distraksiyon testi',S('Değişiklik yok|Rahatlama var (+)|Ağrı artıyor|Uygulanmadı'),'Baş yukarı çekildiğinde yakınma değişmiyor.','Değişiklik yok']]],
['ÜST EXTREMİTE',[
 ['uROM','ROM',S('Açık, ağrısız|Açık, ağrılı|Aktif kısıtlı, pasif açık|Aktif ve pasif kısıtlı'),'Omuz, dirsek, el bileği hareketleri aktif ve pasif tam; ağrı yok.','Açık, ağrısız'],
 ['guc','Kas gücü','tablo','C5–T1 miyotomlarının hepsi iki yanda tam dirence dayanıyor.',{}],
 ['tonus','Kas tonusu',S('Doğal|Hipotonik|Spastik|Rijit'),'Pasif harekette direnç doğal, hızla değişmiyor.','Doğal'],
 ['duyu','Duyu muayenesi',S('Doğal|C5 alanında azalmış|C6 alanında azalmış|C7 alanında azalmış|C8 alanında azalmış|Elde eldiven tarzı azalmış|Yarım bedende azalmış'),'Hafif dokunma ve iğne duyusu C5–T1 alanlarında, omuz dış yüzü dahil, iki yanda eşit.','Doğal'],
 ['dtr','DTR',S('Doğal|Biseps (C5) azalmış|Brakioradialis (C6) azalmış|Triseps (C7) azalmış|Artmış'),'Biseps, brakioradialis ve triseps refleksleri iki yanda eşit ve normoaktif.','Doğal'],
 ['art','Artrit',S('Yok|Var'),'Eklemlerde şişlik, ısı artışı ya da kızarıklık yok.','Yok'],
 ['kont','Kontraktür/Deformite',S('Yok|Var'),'Sabit kısıtlılık ya da biçim bozukluğu yok.','Yok'],
 ['pat','Patolojik reflex',S('Yok|Var'),'Hoffmann ve Trömner yanıtsız.','Yok'],
 ['brunn','Brunnstrom',S('Uygulanmaz|Evre I|Evre II|Evre III|Evre IV|Evre V|Evre VI'),'İnme ya da hemipleji yok; evrelemeye gerek yok.','Uygulanmaz'],
 ['ash','Aschworth',S('Uygulanmaz|0|1|1+|2|3|4'),'Spastisite kuşkusu yok; derecelemeye gerek yok.','Uygulanmaz'],
 ['ozel','Özel Testler','ozel']]],
['LOMBER KOLON',[
 ['lROM','ROM',S('Açık, ağrısız|Kısıtlı, ağrılı|Kısıtlı, ağrısız'),'Öne, arkaya ve yanlara eğilme rahat.','Açık, ağrısız'],
 ['las','Laseque/Düz bacak kaldırma',S(YON),'İki bacak 80°’ye kadar kalkıyor, bacağa yayılım yok.','Negatif'],
 ['lpvks','PVKS',S('Yok|Sağda var|Solda var|İki yanlı var'),'Bel kasları yumuşak.','Yok'],
 ['fab','Fabere',S(YON),'Kasık ya da sakroiliak ağrı yok.','Negatif'],
 ['men','Mennel',S(YON),'Sakroiliak bölgede ağrı yok.','Negatif']]],
['ALT EXTREMİTE',[
 ['aROM','ROM',S('Açık, ağrısız|Açık, ağrılı|Aktif kısıtlı, pasif açık|Aktif ve pasif kısıtlı'),'Kalça, diz ve ayak bileği hareketleri tam.','Açık, ağrısız'],
 ['aguc','Kas gücü','tablo','L2–S1 miyotomlarının hepsi iki yanda tam dirence dayanıyor.',{}],
 ['atonus','Kas tonusu',S('Doğal|Hipotonik|Spastik|Rijit'),'Pasif harekette direnç doğal.','Doğal'],
 ['aduyu','Duyu muayenesi',S('Doğal|Dermatomal azalmış|Çorap tarzı azalmış|Yarım bedende azalmış'),'L2–S1 alanlarında duyu eşit.','Doğal'],
 ['adtr','DTR',S('Doğal|Patella (L4) azalmış|Aşil (S1) azalmış|Artmış'),'Patella ve Aşil refleksleri iki yanda eşit.','Doğal'],
 ['aart','Artrit',S('Yok|Var'),'Şişlik ya da ısı artışı yok.','Yok'],
 ['akont','Kontraktür/Deformite',S('Yok|Var'),'Sabit kısıtlılık yok.','Yok']]]];
export const ALAN=Object.fromEntries(MUAYENE.flatMap(([b,a])=>a.map(([k,ad,sec,ham,cevap])=>[k,{k,bolum:b,ad,sec,ham,cevap}])));
export const OZSEC=S(YON+'|Yorumlanamaz');
// ⓘ yardım: ne, nasıl, niçin, sonucu nasıl okurum
const y=(ne,nasil,nicin,yorum,foto)=>({ne,nasil,nicin,yorum,foto});
export const YARDIM={
yas:y('Hastanın yaşı.','Öyküden al.','Yaş, olası tanıların sırasını değiştirir.','Gençte instabilite, orta yaşta manşet ve donuk omuz, ileri yaşta artroz ve büyük yırtık öne çıkar.'),
meslek:y('Yaptığı iş ve baskın eli.','Gün içinde en çok tekrarladığı hareketi sor.','Yüklenmenin kaynağını ve tedavi hedefini gösterir.','Baş üstü iş omzu, uzun süre sabit oturma boynu yükler.'),
sik:y('Hastayı getiren yakınma, birkaç sözcükle.','Yer + süre + tür yaz: “Sağ omuz ağrısı, 3 aydır”.','Muayenenin yönünü belirler.','Tanı yazma; hastanın yakınmasını yaz.'),
hik:y('Yakınmanın zaman içindeki öyküsü.','Başlangıç, travma, yayılım, artıran ve azaltan, gece ağrısı, uyuşma ve güçsüzlük, tehlike işaretleri.','Tanının büyük bölümü burada şekillenir; muayene bunu sınar.','Olmayan tehlike işaretlerini de yaz: “ateş yok, kilo kaybı yok”.'),
oz:y('Geçirilmiş ve süren hastalıklar, ameliyatlar.','Diyabet, tiroid, kanser, inme, kırık ve çıkığı tek tek sor.','Diyabet ve tiroid hastalığı donuk omuz riskini artırır; kanser öyküsü kemik ağrısının anlamını değiştirir.','Yoksa “özellik yok” yaz, boş bırakma.'),
soy:y('Ailedeki hastalıklar.','Romatizmal hastalık, diyabet ve kas hastalığını sor.','Kalıtsal yatkınlığı gösterir.','Yoksa “özellik yok” yaz.'),
ilac:y('Düzenli ve yeni başlanan ilaçlar.','Ad, doz ve süre sor.','Kan sulandırıcı enjeksiyonu, steroid tendonu ve kemiği, bazı ilaçlar boyun distonisini ilgilendirir.','Yoksa “yok” yaz.'),
alis:y('Sigara, alkol, diğer alışkanlıklar.','Miktar ve süreyle yaz.','Doku iyileşmesini ve genel riski etkiler.','İçmiyorsa “sigara −, alkol −” yaz.'),
xray:y('Hastanın getirdiği ya da istenen görüntü.','Önce yön ve taraf, sonra kemik hizası, eklem aralığı, yumuşak doku.','Klinik soruyu yanıtlamak için bakılır; muayenenin yerine geçmez.','Belirti vermeyen kişilerde de dejeneratif değişiklik sık görülür.'),
ates:y('Vücut sıcaklığı.','Derece ile ölç.','Ağrılı ve hareketi kısıtlı eklemde enfeksiyonu atlamamak için.','Yüksek ateş ve sıcak eklem septik artrit açısından acildir. Ateşin olmaması enfeksiyonu dışlamaz.'),
genel:y('Genel durum, yürüyüş, yardımcı araç.','Hastayı kapıdan girerken izle; birkaç adım ve topuk-burun yürüyüşü iste.','Omurilik basısı ya da inme kendini ilk yürüyüşte gösterebilir.','Dengesiz ve sert yürüyüş üst motor nöron bulgularını aratmalıdır.'),
bROM:y('Boyun hareket açıklığı.','Hasta çenesini göğsüne indirir, yukarı bakar, kulağını omzuna eğer, iki yana döner. Önce aktif bak. Travmada kırık dışlanmadan zorlama.','Ağrının boyundan gelip gelmediğini ve hangi yönün yüklediğini gösterir.','Boyun hareketiyle artan omuz ağrısı boyun kaynağını düşündürür.'),
pvks:y('Paravertebral kas spazmı.','Omurganın iki yanındaki kasları parmak uçlarınla karşılaştırarak palpe et. Orta hat kemik hassasiyetine de bak.','Koruyucu kasılmayı ve ağrılı düzeyi bulmak için.','Spazm bir bulgudur, tek başına tanı değildir.'),
arnold:y('Büyük oksipital sinirin (Arnold) çıkış noktasında hassasiyet.','Oksipital çıkıntı ile mastoid arasındaki çizginin orta-iç kısmına bastır.','Enseden tepeye yayılan ağrıda oksipital siniri sınamak için.','Basının tanıdık, elektrik gibi ağrıyı başa yayması pozitiftir. Formun bu anlamı kliniğinde doğrulanmalıdır.'),
erb:y('Erb noktasında hassasiyet: üst brakiyal pleksusun yüzeyel geçtiği yer.','Klavikulanın 2–3 cm üstünde, sternokleidomastoidin arka kenarına nazikçe bastır.','Kök ya da pleksus irritasyonunu desteklemek için.','Kola yayılım anlamlıdır; yalnız yerel ağrı özgül değildir. Formun bu anlamı kliniğinde doğrulanmalıdır.'),
komp:y('Servikal kompresyon (Spurling).','Baş ağrılı yana eğilir ve hafif ekstansiyona alınır, tepeden aşağı nazikçe bastırılır. Yayılım başlarsa dur.','Foramen daralınca kök ağrısının kola yayılıp yayılmadığını görmek için.','Kola yayılım pozitiftir; yalnız boyun ağrısı radikülopati göstermez. Özgüllüğü duyarlılığından yüksektir. Travmada ve miyelopati kuşkusunda uygulama.',['3ZSNdv0o0yk',2]),
dist:y('Servikal distraksiyon.','Hasta sırtüstü. Çene ve oksiputtan tutup başı yavaşça yukarı çek.','Foramen genişleyince kök ağrısının azalıp azalmadığını görmek için.','Kol yakınmasının azalması pozitiftir. Kompresyon pozitifliğiyle birlikte anlamı artar.',['uLdzgd5snmw',0]),
uROM:y('Omuz, dirsek ve el hareket açıklığı.','Önce aktif, sonra pasif ölç. Skapulayı sabitle; dış rotasyonu kol yandayken karşılaştır.','Omuz muayenesinin en ayırt edici adımıdır: aktif kayıp ile pasif kayıp farklı hastalıklardır.','Pasif de kısıtlıysa donuk omuz ya da artroz; yalnız aktif kısıtlıysa yırtık ya da sinir düşün.'),
guc:y('C5–T1 miyotomlarının gücü, 0–5 (MRC).','Her hareketi önce yer çekimine karşı yaptır, sonra direnç ver. Sağ ve solu art arda karşılaştır.','Güçsüzlüğün kök, sinir, kas ya da ağrı kaynaklı olduğunu ayırmak için.','3: yer çekimini yener. 4: orta dirence dayanır. Tek miyotomda kayıp kökü düşündürür.'),
tonus:y('Pasif harekete karşı direnç.','Eklemi önce yavaş, sonra hızlı hareket ettir.','Üst motor nöron, alt motor nöron ve ekstrapiramidal tutulumu ayırır.','Hızla artan direnç spastisite, her hızda eşit direnç rijiditedir.'),
duyu:y('Dermatomlarda dokunma ve iğne duyusu.','Gözler kapalı. Omuz dışı C5, başparmak C6, orta parmak C7, küçük parmak C8, önkol içi T1.','Uyuşmanın haritasını çıkarır; kök ile periferik siniri ayırır.','Travmada omuz dış yüzü (aksiller sinir) mutlaka yazılır.'),
dtr:y('Derin tendon refleksleri.','Biseps (C5–C6), brakioradialis (C6), triseps (C7). Kas gevşekken çekiçle vur, iki yanı karşılaştır.','Kök düzeyini nesnel olarak destekler.','Azalma alt motor nöron, artma üst motor nöron yönündedir.'),
art:y('Eklem iltihabı bulguları.','Şişlik, ısı, kızarıklık ve eklem çizgisi hassasiyetine bak.','İltihaplı ve enfekte eklemi mekanik ağrıdan ayırır.','Krepitasyon artrozda görülür, tek başına artrit değildir.'),
kont:y('Sabit hareket kısıtlılığı ya da biçim bozukluğu.','Pasif hareketi yavaşça sona götür; son duyguyu hisset. Dışarıdan bak: basamak, subluksasyon, atrofi.','Germe, ortez ya da cerrahi gereksinimini belirler.','Yavaş germeyle açılan direnç spastisitedir, açılmayan sert son kontraktürdür.'),
pat:y('Üst ekstremitede patolojik refleks: Hoffmann, Trömner.','Orta parmağı gevşek tut, tırnağına fiske vur; başparmağa bak.','Omurilik basısını erken yakalamak için. Her boyun hastasında bakılır.','Başparmağın bükülmesi pozitiftir; yürüyüş ve refleks artışıyla birlikte miyelopati düşündürür. Negatif olması dışlamaz.',['uVI55amnVuk',2]),
brunn:y('İnme sonrası motor geri dönüş evresi (I–VI).','Hastadan kolunu kaldırmasını ve dirseğini düzeltmesini iste; hareket sinerji içinde mi, ayrı mı?','Rehabilitasyon hedefini ve egzersiz türünü belirler.','Evre III: belirgin sinerji ve en yoğun spastisite. Hemiplejisi olmayanda uygulanmaz.'),
ash:y('Spastisite derecesi (Modifiye Ashworth, 0–4).','Eklemi yaklaşık bir saniyede tüm aralıktan geçir.','Spastisite tedavisini izlemek için ortak dil sağlar.','2: aralığın çoğunda belirgin artış, eklem kolay hareket eder. 3: pasif hareket zordur.'),
ozel:y('Bölgeye özgü provokasyon testleri.','Öyküden iki üç olasılık kur, bunları ayıran testleri seç. Testin yanındaki ⓘ uygulamayı anlatır.','Olasılığı artırıp azaltmak için; tek test tanı koydurmaz.','Taraf ve sonucu birlikte yaz.'),
lROM:y('Bel hareket açıklığı.','Öne, arkaya, yanlara eğdir.','Omurga tutulumunu tarar.','Omuz ya da boyun yakınmasında tarama amaçlıdır.'),
las:y('Düz bacak kaldırma (Laseque).','Sırtüstü, diz düz; bacağı yavaşça kaldır.','L5 ve S1 kök gerilimini sınar.','Yaklaşık 30–70° arasında diz altına yayılan ağrı pozitiftir.'),
lpvks:y('Bel paravertebral kas spazmı.','Omurganın iki yanını palpe et.','Ağrılı düzeyi ve korunmayı gösterir.','Tek başına özgül değildir.'),
fab:y('FABERE: kalça fleksiyon, abdüksiyon, dış rotasyon.','Ayak bileğini karşı dizin üstüne koy, dizi yere doğru bastır.','Kalça ve sakroiliak eklemi tarar.','Kasık ağrısı kalçayı, arka ağrı sakroiliak eklemi düşündürür.'),
men:y('Mennell testi.','Hasta yan yatar; üstteki kalçayı pelvisi sabitleyerek geriye götür.','Sakroiliak eklemi zorlar.','Sakroiliak bölgede tanıdık ağrı pozitiftir.'),
aROM:y('Kalça, diz ve ayak bileği hareketleri.','Aktif, sonra pasif.','Yaygın eklem hastalığını ve nörolojik kaybı tarar.','Kalça kuşağı ağrısı omuzla birlikteyse polimiyaljiyi düşün.'),
aguc:y('L2–S1 miyotomlarının gücü.','Kalça fleksiyonundan ayak bileğine sırayla direnç ver.','Boyun hastasında omurilik etkilenmesini tarar.','İki bacakta güçsüzlük ve artmış refleks üst motor nöron lehinedir.'),
atonus:y('Bacaklarda tonus.','Dizi hızla bük ve aç.','Miyelopati ve inmeyi gösterir.','Hıza bağlı artış spastisitedir.'),
aduyu:y('Bacaklarda duyu.','L2–S1 alanlarını karşılaştır.','Kök, polinöropati ve omurilik ayrımı.','Çorap tarzı kayıp polinöropatiyi düşündürür.'),
adtr:y('Patella (L4) ve Aşil (S1) refleksleri.','Kası gevşet, tendona vur; klonusa da bak.','Boyundaki bası bacak reflekslerini artırır.','Artmış refleks ve klonus üst motor nöron bulgusudur.'),
aart:y('Bacak eklemlerinde iltihap.','Diz ve ayak bileğinde şişlik ve ısıya bak.','Yaygın romatizmal hastalığı tarar.','Birden çok eklem tutulumu romatolojik inceleme gerektirir.'),
akont:y('Bacaklarda sabit kısıtlılık.','Kalça, diz ve aşil boyunu kontrol et.','Yürüme ve transfer planını etkiler.','Sert son duygu kontraktürü gösterir.')};
// Boyun ve ayırıcı tanı testleri (3B ders değil, form yardımı). foto: [YouTube kimliği, uygulamayı gösteren kare]
const t=(ad,ne,nasil,nicin,yorum,neg,video,kare,sec)=>({ad,ne,nasil,nicin,yorum,neg,video,foto:kare?[video,kare]:null,sec});
export const BOYUNTEST={
bakody:t('Omuz abdüksiyon rahatlama (Bakody)','Kök gerginliğini azaltan konum.','Hasta elini başının üstüne koyar; kol yakınmasını sor.','Kola yayılan ağrının kökten geldiğini desteklemek için.','Ağrının azalması pozitiftir. Duyarlılığı düşük, özgüllüğü daha yüksektir.','El başın üstündeyken yakınma değişmiyor.','8_AHkiiPYS8'),
ultt:t('Üst ekstremite gerilim testi (ULTT1)','Median sinir ağırlıklı sinir gerilimi.','Sırtüstü: omuz kuşağını bastır, kolu abdüksiyona al, bileği ve parmakları aç, önkolu supine et, omzu dışa döndür, sonra dirseği aç; en son boynu karşıya eğdir.','Radikülopatiyi taramak için; negatifliği değerlidir.','Tanıdık kol yakınması ve boyun hareketiyle değişmesi pozitiftir. Negatifse radikülopati olasılığı belirgin azalır.','Her iki kolda yalnız simetrik gerilme hissi var.','rir6x6Iiqc4',2),
lhermitte:t('Lhermitte','Omurilik arka kordon irritasyonu.','Hasta otururken başını öne eğer.','Miyelopati ve demiyelinizan hastalığı aramak için.','Sırttan kollara ya da bacaklara inen elektriklenme pozitiftir.','Boyun fleksiyonunda elektriklenme yok.','mDQ-UdK-PDs',2,['Negatif','Pozitif','Yorumlanamaz']),
frt:t('Fleksiyon-rotasyon testi','C1–C2 dönmesini ayıran test.','Boyun tam fleksiyondayken başı iki yana döndür.','Servikojenik baş ağrısını üst servikal eklemle ilişkilendirmek için.','Ağrılı tarafa dönmede belirgin kısıtlılık pozitiftir.','Tam fleksiyonda iki yana dönme eşit, yaklaşık 45°.','TziMAn77ZRU'),
tinel:t('Tinel / Phalen (el bileği)','Karpal tünelde median sinir.','Karpal tünele hafifçe vur; sonra bilekleri bir dakika tam bükülü tut.','Eldeki uyuşmada C6 kökü ile karpal tüneli ayırmak için.','İlk üç parmakta karıncalanma karpal tüneli destekler.','Bilekte vuru ve bükme parmaklarda karıncalanma yapmıyor.',null),
roos:t('Roos (EAST)','Torasik çıkışın zorlandığı konum.','Kollar 90° yanda ve dışa dönük; eller üç dakika açılıp kapanır.','Torasik çıkış sendromunu taramak için.','Kolda ağırlaşma, uyuşma ya da kolu indirme gereği pozitiftir. Yanlış pozitif sıktır.','Üç dakika sonunda yalnız hafif yorgunluk var.','0oGGdcQsBKY',3),
adson:t('Adson','Skalen aralıkta damar-sinir basısı.','Nabzı tut; hasta başını o yana çevirip çenesini kaldırır ve derin nefes alır.','Torasik çıkış sendromunu taramak için.','Yakınmanın oluşması nabız kaybından daha anlamlıdır.','Nabız ve yakınma değişmiyor.','BnwwvuSagIU')};
