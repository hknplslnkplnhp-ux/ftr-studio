// Ana kitap (#/kitap): Fiziksel Tıp ve Rehabilitasyon, 4. baskı (ed. Beyazova, Kutsal) içindekiler dizini ve karekodlu videoları.
// Kaynak: kullanıcının kendi kitabının içindekiler (s. xxv–xxix) ve "Videolar" (s. xxxi–xxxiv) sayfalarının fotoğrafları, 2026-12-29.
// Burada kitabın METNİ yoktur; yalnız bölüm adı, yazar, başlangıç sayfası ve yayıncının Vimeo'ya koyduğu videoların kimlikleri durur.
// Satır biçimi: no|sayfa|bölüm adı|yazarlar (noktalı virgülle). Sayfa boşsa içindekiler satırı henüz elimizde değildir.
// Video başlıkları Vimeo'daki adlardan alındı, yalnız yazım düzeltildi; dosya adı olanlar (21-x, 177-x) başlıksız bırakıldı.
export const KITAP={ad:'Fiziksel Tıp ve Rehabilitasyon',baski:'Güncellenmiş 4. baskı',editor:'Mehmet Beyazova, Yeşim Gökçe Kutsal',yardimci:'İlke Coşkun Benlidayı, Murat Zinnuroğlu',
 cilt:[[1,1,115],[2,116,201]],indeks:null};
// [no, ad]; adı bilinmeyen kısım null
export const KISIM=[[1,'Giriş'],[2,'Fiziksel ve Rehabilitatif Tıbbın Temelleri'],[3,'Tanı ve Değerlendirme Yöntemleri'],[4,'Fiziksel Tıp ve Rehabilitasyonda Tedavi Yaklaşımları'],[5,'Özel Rehabilitasyon Alanları'],[6,'Bölgesel Ağrılar'],[7,'Romatolojik ve Metabolik Sorunlar'],[8,'Nörolojik Sorunlar'],[9,'Travmatolojik ve Ortopedik Sorunlar'],[10,'Spor ve FTR']];
// Dizin tamam (s. xxviii 2026-12-29'da eklendi). Bir sayfa eksik kalırsa: {ilk,son,sayfa,not} yaz; arayüz o aralığı 'eksik' diye gösterir.
export const EKSIK=null;
const HAM={
1:`1|3|Uzmanlığın Tarihçesi|Ayşe Resa Aydın
2|9|Fiziksel Tıp ve Rehabilitasyon Uzmanının Dünyada ve Türkiye’de Rolü|İlker Yağcı
3|21|Rehabilitasyon Ekibi ve Çalışma İlkeleri|Bilge Yılmaz
4|27|Fiziksel Tıp ve Rehabilitasyonda Etik|Yeşim Kirazlı; Ece Çınar
5|33|Klinik Araştırma İlkeleri|A. Salim Göktepe
6|41|Engellilik Epidemiyolojisi ve Rehabilitasyon Süreci|Dilşad Sindel; Elif Tarihçi Çakmak
7|57|Toplum Temelli Rehabilitasyon|Ayşe Resa Aydın; Berk Korkut
8|67|Engelli Bireylerin Topluma Yeniden Entegrasyonu: ICF Bakış Açısıyla “Katılım”|Aydan Oral
9|77|Fiziksel Tıp ve Rehabilitasyon Alanında Dijitalleşme|Yeşim Gökçe Kutsal`,
2:`10|91|Biyomekaniğin Temel İlkeleri|Nurettin Taştekin
11|103|Üst Ekstremite Hareket Analizi|Mahir Topaloğlu
12|115|Alt Ekstremite Biyomekaniği ve Kinezyolojisi|Selçuk Yavuz
13|127|Servikal Omurganın Fiziksel Özellikleri ve Fonksiyonel Biyomekanik|Meltem Alkan Melikoğlu
14|137|Lomber Omurganın Fiziksel Özellikleri ve Fonksiyonel Biyomekaniği|Metin Karataş
15|153|Motor İşlevin, Postür ve Hareketin Kontrolü|Sibel Başaran
16|167|Postür|Esra Dilek Keskin
17|177|İmmobilizasyonun Patofizyolojik Sonuçları|Ayşe Yalıman; Fatma Merih Akpınar`,
3:`18|195|Kas İskelet Sisteminin Klinik Değerlendirmesi: Öykü-Genel Fizik Muayene|Deniz Dülgeroğlu Erdoğdu
19|209|Eklemlerin, Kasların, Motor ve Duyusal İşlevlerin Değerlendirilmesi|Taciser Kaya
20|241|Tıbbi Rehabilitasyonda Kullanılan Ölçekler|Melek Güneş Yavuzer
21|251|Yürüme Analizi: Temel Kavramlar ve Uygulama|Birol Balaban
22|265|Yürüme ve Bozuklukları|Melek Güneş Yavuzer
23|279|Fiziksel Tıp ve Rehabilitasyon Alanında Radyolojik Değerlendirme|Senem Şentürk
24|303|Kas İskelet Sistemi ve Nükleer Tıp|Murat Tuncel
25|319|Kas-Eklem Ultrasonografisi|Ahmet Özgül
26|343|Elektrofizyolojinin Klinik Kullanım İlkeleri ve Verilerin Değerlendirilmesi|Hakan Gündüz; Gamze Gül Güleç
27|357|Sinir İletim Çalışmaları|Aliye Tosun
28|369|İğne Elektromiyografisi|Cumhur Ertekin
29|401|Uyandırılmış Potansiyeller|Gülseren Akyüz
30|431|Yüzey EMG|Murat Zinnuroğlu; Veysel Alcan
31|441|Ameliyatta Nörofizyolojik İzlem|Murat Zinnuroğlu
32|451|Otonom Sinir Sistemi Elektrofizyolojisi|Gülseren Akyüz
33|465|Romatizmal Hastalıklarda Laboratuvar Bulguları|Berna Tander; Nur Kakilli Keskin
34|489|Artrosentez ve Sinovyal Sıvı Analizi|Şansın Tüzün
35|499|Solunum Fonksiyon Testleri|İ. Kıvılcım Oğuzülgen
36|505|Kardiyopulmoner Fonksiyonel Kapasitenin Değerlendirilmesi|Levent Karataş; Ülkü Nesrin Demirsoy
37|519|Ağrı Değerlendirme Ölçekleri|Musa Baklacı; Sibel Eyigör
38|527|Nörobilişsel Değerlendirme|Banu Cangöz Tavat`,
4:`39|539|Basit Analjezikler ve Steroid Olmayan Antiinflamatuvar İlaçlar|Deniz Evcik
40|549|Opioid Analjezikler|Ayça Uran Şan; Arif Kenan Tan
41|561|Glukokortikoidler|Gülümser Aydın; Elem Yorulmaz
42|579|Sentetik Konvansiyonel Hastalığı Modifiye Edici İlaçlar|Özlem Şenocak
43|587|Biyolojik Tedaviler|Feride Nur Göğüş
44|599|Hedefe Yönelik Tedaviler|Rezan Koçak Ulucaköy
45|605|Spastisite Tedavisinde Kullanılan İlaçlar ve Kas Gevşetici İlaçlar|Burcu Duyur Çakıt; Busem Atar
46|617|Nöropatik Ağrı Tedavisinde Kullanılan İlaçlar|F. Jale İrdesel
47|629|Antidepresan İlaçlar|Zelal Tüysüz
48|639|Topikal İlaçlar|Şenay Özdolap Çoban
49|647|Lokal Enjeksiyonlar|Demirhan Dıraçoğlu; Ekin İlke Şen
50|675|Spinal Enjeksiyonlar|Ferdi Yavuz; Birol Balaban
51|689|Rejeneratif Tedaviler|Murat Ersöz
52|695|Sıcak, Soğuk ve Ultraviyole Tedavisi|Ferda Erdoğan
53|707|Elektroterapi|Tiraje Tuncer
54|723|Transkutanöz Elektriksel Sinir Stimülasyonu|Ebru Şahin
55|733|Fonksiyonel Elektriksel Stimülasyon|Özge Ardıçoğlu; Arzu Kaya
56|745|Nöroplastisite ve Nöromodülasyon|Fatma İnanıcı
57|753|Biofeedback|Vedat Nacitarhan
58|765|Lazer|Özge Keniş Coşkun
59|771|Manyetik Alan Tedavisi|Ebru Şahin
60|779|Akupunktur Tedavisi|Akın Erdal
61|791|Spinal Traksiyon|Elif Balevi Batur
62|805|Masaj|Alev Alp
63|811|Manuel Tıp|Özden Özyemişçi Taşkıran
64|821|Kinezyobantlama|Murat Zinnuroğlu
65|833|Akuatik Rehabilitasyon|Ümit Dündar
66|839|Kaplıca Tedavisi: Balneoterapi, Peloidoterapi, Hidroterapi|Aysun Genç; Burak Kamil Turan
67|849|Terapötik Egzersizler|Onur Karaca; Yeşim Kurtaiş Aytür
68|873|Nörorehabilitasyonda Kullanılan Özel Kinezyoterapi Yöntemleri|Şehim Kutlay; Sevgi Esra Özdemir Tekeş
69|893|Gövde Çekirdeği Stabilizasyon Egzersizleri|Elzem Bolkan Günaydın
70|911|İzokinetik Sistemlerin Değerlendirme ve Rehabilitasyonda Kullanımı|Levent Karataş
71|921|Ergonomi|Şüheda Özçakır
72|927|Gereçler, Mimari Düzenlemeler, Rehabilitasyon Mühendisliği/Yardımcı Teknoloji ve Çevresel Kontrol Cihazları|Nursel Doğanyiğit Kuzan; Barış Nacır
73|951|Tekerlekli Sandalye Reçetelendirilmesi|Bilge Yılmaz
74|959|Robotik Rehabilitasyon|Berke Aras
75|969|Üst Ekstremite Ortezleri|Emine Esra Bilir; Neşe Özgirgin
76|983|Alt Ekstremite Ortezleri|Ali Orhan; Sibel Özbudak Demir
77|995|Spinal Ortezler|Serpil Savaş
78|1009|Üst ve Alt Ekstremite Protezleri|Nurdan Korkmaz; Koray Aydemir
79|1027|Ayak Hastalıkları ve Ayakkabı Modifikasyonları|Rana Terlemez; Merih Sarıdoğan
80|1047|Elektriksel Güvenlik ve Riskler|Füsun Ardıç; Meltem Güneş Akıncı
81|1055|Tıbbi Rehabilitasyonda Psikiyatrik Yaklaşım|Bülent Coşkun
82|1067|Rehabilitasyon Sürecinde Tamamlayıcı Tedavi Yaklaşımları|Ayşegül Ketenci`,
5:`83|1083|Rehabilitasyon Alanında Acil Durumlar|A. Simin Hepgüler
84|1113|Dil, Konuşma ve Ses Bozuklukları|Maviş Emel Kulak Kayıkcı; Tuğçe Karahan Tığrak
85|1123|Konuşma ve Ses Bozuklukları Rehabilitasyonu|Funda Atamaz Çalış
86|1131|Koku ve Tat Rehabilitasyonu|Ayşe Resa Aydın; Yonca Baykut Çiçek
87|1139|Nörojenik Yutma Bozuklukları|Murat İnanır; Ebru Umay
88|1161|Vestibüler Rehabilitasyon|Oya Topuz; Alev Atıgan
89|1191|Kardiyak Rehabilitasyon|Levent Karataş; Ülkü Nesrin Demirsoy
90|1211|Periferik Damar Hastalıklarının Rehabilitasyonu|Nilay Şahin
91|1229|Lenfödem Rehabilitasyonu|Sefa Gümrük Aslan; Pınar Borman
92|1259|Pulmoner Rehabilitasyon|Belma Füsun Köseoğlu
93|1277|Yanık ve Donuk Rehabilitasyonu|Kayra Barut; Ömer Faruk Şendur
94|1281|Kanser Rehabilitasyonu|Sibel Ünsal Delialioğlu; Meltem Dalyan
95|1291|El Rehabilitasyonu|Ayşe Adile Küçükdeveci; Hilalnur Sena Yahyaoğlu
96|1313|Romatizmal Hastalıklarda Rehabilitasyon İlkeleri|Ramazan Kızıl
97|1323|Artroplasti Rehabilitasyonu|Fatma Gül Yurdakul
98|1343|Ampüte Rehabilitasyonu|Gizem Kılınç Kamacı; Yasin Demir
99|1353|Perioperatif Dönem ve Yoğun Bakım Sürecinde Rehabilitasyon|Banu Kasapoğlu
100|1361|Kırık Rehabilitasyonu|Kamil Yazıcıoğlu
101|1377|Kontraktürlerin Önlenmesi ve Tedavisi|Ayşe Dicle Turhanoğlu
102|1385|Kronik Ağrı Rehabilitasyonu|Musa Baklacı; Sibel Eyigör
103|1395|Gebelik ve Rehabilitasyon|Ezgi Akyıldız Tezcan; Funda Levendoğlu
104|1409|Fiziksel Tıp ve Rehabilitasyon Açısından Çocuğun Gelişimi|Ezgi Özalp Akın; İlgi Öztürk Ertem
105|1419|Pediatrik Rehabilitasyon İlkeleri|Damla Cankurtaran; Ece Ünlü Akyüz
106|1443|Geriatrik Rehabilitasyon|Yeşim Gökçe Kutsal
107|1453|Nörojenik Mesane Fonksiyon Bozuklukları|Ilgın Sade
108|1481|Nörojenik Bağırsak Rehabilitasyonu|Zuhal Özişler
109|1493|Ürojinekolojik Rehabilitasyon|Nalan Çapan; Nurten Eskiyurt
110|1517|Seksüel Disfonksiyon Tedavisi|Merve Örücü Atar; Şükrü Gündüz
111|1531|Basınç Yarası|Pınar Öztop Çiftkaya
112|1545|Heterotopik Ossifikasyon|Vesile Sepici; Elzem Bolkan Günaydın
113|1559|Düşme ve Denge|Seçilay Güneş
114|1573|İşe Bağlı Kas İskelet Hastalıklarında Rehabilitasyon ve Ergonomi|Emel Özcan; Sina Arman
115|1585|Bakım Veren Yükü|Aylin Sarıyıldız`,
6:`116|1593|Temporomandibular Bozukluklar|Özden Özyemişçi Taşkıran
117|1605|Boyun Ağrısı Nedenleri ve Boyun Muayenesi|Mehmet Ali Taşkaynatan
118|1615|Omuz Ağrısı|Tunay Sarpel
119|1635|Dirsek Ağrısı Nedenleri ve Muayenesi|Murat Birtane; Murat Cömert
120|1651|El ve El Bileği Ağrısı Nedenleri ve Muayenesi|Banu Kuran; Selda Çiftçi İnceoğlu
121|1675|Bel Ağrısı Nedenleri ve Muayenesi|Oya Özdemir
122|1689|Kalça Ağrısı|Zeynep Güven
123|1705|Sakroiliak Eklem Problemleri|Emel Güler
124|1711|Koksidinya|İlke Coşkun Benlidayı
125|1719|Diz Muayenesi ve Diz Ağrısı Nedenleri|Kazım Çapacı
126|1751|Ayak ve Ayak Bileği Ağrısı Nedenleri ve Muayenesi|Pelin Menemencioğlu; Alp Çetin
127|1773|Kompleks Bölgesel Ağrı Sendromu|Kemal Dinçer; Mehmet Beyazova
128|1781|Postherpetik Nevralji|Özlem El`,
7:`129|1787|Romatizmal Hastalıkların İmmünogenetiği|Resul Karakuş
130|1797|Romatizmal Hastalıklarda Sınıflama Kriterleri ve Değerlendirme Ölçekleri|Duygu Tecer; Sedat Yılmaz
131|1817|Monoartritler ve Poliartritlerde Ayırıcı Tanı|Ali Erhan Özdemirel
132|1829|Romatoid Artrit|Süreyya Ergin
133|1839|Sjögren Sendromu|Nurettin Taştekin; Nur Kakilli Keskin
134|1851|Spondiloartritler|Nihan Balta
135|1869|Çocuklarda Artrit ve Jüvenil İdiyopatik Artrit|Seza Özen; Dilara Ünal
136|1875|Kristal Artropatiler|Rezan Koçak Ulucaköy; Zafer Günendi
137|1893|Yumuşak Doku Romatizmaları|Cihat Öztürk; Ece Çınar
138|1905|Fibromiyalji|Hüseyin Demir; İsa Cüce
139|1921|İdiyopatik İnflamatuvar Miyopatiler|Lale Altan İnceoğlu
140|1933|Sistemik Lupus Eritematozus|Feride Nur Göğüş
141|1949|Sistemik Skleroz|Süleyman Serdar Koca
142|1963|Vaskülitler|Nurdan Kotevoğlu
143|1969|Behçet Hastalığı|Gönen Mengi
144|1975|Dev Hücreli Arterit ve Polimiyalji Romatika|Bülent Bütün
145|1985|Antifosfolipid Sendromu|Halise Hande Gezer
146|1995|Romatizmal Hastalıklarda Deri Bulguları|Erkan Alpsoy
147|2007|Romatizmal Hastalıklarda Göz Bulguları|Feyza Dicle Işık; Yonca Aydın Akova
148|2025|Romatizmal Hastalıklarda Aşılama|İlke Coşkun Benlidayı
149|2029|Romatizmal Hastalıklarda Cerrahi Öncesi ve Sonrası Yaklaşım|Esra Giray
150|2045|Enfeksiyon Hastalıklarında Kas-İskelet Sistemi Tutulumu|Gülçin Telli Dizman; Murat Akova
151|2055|Lyme Hastalığı|Selmin Gülbahar
152|2067|Hematolojik Hastalıklarda Kas-İskelet Sistemi Tutulumu|Neslihan Gökçen
153|2075|Malign Hastalıklarda Kas-İskelet Sistemi Tutulumu|İbrahim Barışta
154|2081|Endokrin Hastalıklarda Kas-İskelet Tutulumu|Rezzan Günaydın; Göksel Tanıgör
155|2097|Osteoartrit|Demet Ofluoğlu
156|2119|Hipertrofik Osteoartropati|Elif Akalın
157|2125|İntervertebral Disk Hastalıkları|Berrin Durmaz
158|2157|Spondilolizis, Spondilolistezis, Spinal Stenoz|Şule Arslan; Işıl Kartaloğlu
159|2169|Osteoporoz|Yeşim Gökçe Kutsal
160|2185|Osteomalazi ve Paget Hastalığı|Hatice Uğurlu
161|2197|Renal Osteodistrofi|Erkan Kozanoğlu`,
8:`162|2209|Serebral Palsi|Zerrin Kasap; Canan Çulha
163|2249|Spina Bifida|Kazım Çapacı
164|2277|Spinal Müsküler Atrofiler|Ayşe Serdaroğlu
165|2285|Müsküler Distrofiler ve Konjenital Miyopatiler|Pelin Yazgan
166|2297|İnme|Gülçin Kaymak Karataş
167|2325|Travmatik Beyin Hasarı|Elif Balevi Batur; Jale Meray
168|2351|Santral Sinir Sistemi Enfeksiyonları|Konçuy Sivrioğlu
169|2365|Beyin Tümörleri|Ayça Utkan Karasu
170|2379|Multipl Skleroz ve Rehabilitasyonu|Banu Kasapoğlu
171|2395|Parkinson Hastalığı ve Rehabilitasyonu|Nilüfer Kutay Ordu-Gökkaya
172|2411|Serebellar ve Spinoserebellar Hastalıklar|N. Füsun Toraman; Sevtap Badıl Güloğlu
173|2421|Amyotrofik Lateral Skleroz|Günşah Şahin
174|2425|Siringomiyeli|Burcu Duyur Çakıt; Belgin Karaoğlan
175|2437|Omurilik Yaralanması|İbrahim Gündoğdu; Şükran Güzel
176|2485|Spastisite|Belgin Erhan
177|2493|Poliomiyelit ve Post-Polio Sendromu|Nurdan Paker; Büşra Şirin Ahıska
178|2507|Polinöropatiler|Ferda Özdemir
179|2531|Periferik Sinir Yaralanmaları|Arzu Yağız On
180|2547|Brakial Pleksus Lezyonları|Müfit Akyüz; H. Gülşah Karataş
181|2559|Lumbosakral Pleksopati|Sefa Tan; Murat Zinnuroğlu
182|2571|Tuzak Nöropatileri|Hande Öğün; Zeynep Ülkü Akarırmak
183|2591|Sinir-Kas Kavşağı Hastalıkları|Meral Bilgilisoy Filiz`,
9:`184|2605|Gelişim Evresinde Lökomotor Sistem Patolojileri|Ahmet Nadir Aydemir; Bülent Erol
185|2617|Ekstremitelerin Konjenital Malformasyonları|Alim Can Baymurat; Alpaslan Şenköylü
186|2625|Skolyoz|Coşkun Zateri
187|2645|Alt Ekstremite Eşitsizlikleri|İlke Coşkun Benlidayı; Kenan Akgün
188|2651|Hareket Sisteminin Onarım Fizyolojisi ve Patofizyolojisi|Akif Muhtar Öztürk; Erdal Cila
189|2657|Yara İyileşmesi|Murat Kara; Tunç Şafak
190|2667|Bağ ve Tendon Yaralanmaları; Sprain ve Strain|Ayşegül Yetişir
191|2671|El Yaralanmaları|Lale Altan İnceoğlu
192|2699|Ayak Yaralanmaları|Gökçe Yıldıran
193|2705|Avasküler Nekrozlar|Sevinç Külekçioğlu; Levent Yazmalar
194|2721|Kemik Tümörleri|Serkan Akın
195|2729|Kompartman Sendromu ve İskemik Kontraktür|Şehri (Kılınç) Ayaş
196|2735|Nörolojik Hastalıkların Ortopedik Sonuçları|Aylin Sarıyıldız; Rengin Güzel
197|2749|Omurga Sorunlarına Cerrahi Yaklaşım|Necdet Şükrü Altun`,
10:`198|2763|Sık Görülen Spor Yaralanmaları|Rüştü Güner
199|2783|Spor Bilimleri ve Rehabilitatif Tıp|Hamdi Zafer Hasçelik
200|2795|Engellilerde Spor ve Egzersiz|Yaşar Tatar
201|2811|Terimler Sözlüğü|Ayça Utkan Karasu; Murat Zinnuroğlu`};
// Bölüm 190'ın adında noktalı virgül var; yazar ayırıcı yalnız son alanda geçerlidir.
export const BOLUM=Object.entries(HAM).flatMap(([k,m])=>m.split('\n').map(s=>{const p=s.split('|'),yazar=p.pop(),[no,sayfa,...ad]=p;return{no:+no,sayfa:sayfa?+sayfa:null,ad:ad.join('|'),yazar:yazar.split(';').map(x=>x.trim()),kisim:+k}}));
// Karekodlu videolar: bölüm no → [kod eki, Vimeo kimliği, başlık ('' = yayıncı başlık vermemiş), süre sn]
export const VIDEO={
19:[['1','1169828141','Önkol supinasyonu',8],['2','1169828194','Önkol pronasyonu',10],['3','1169828248','El bileği fleksiyonu',9],['4','1169828292','El bileği ekstansiyonu',8],['5','1169828338','El bileği ulnar-radial deviasyonu',13],['6','1169828454','Metakarpofalangeal eklem abdüksiyonu',5],['7','1169828478','Metakarpofalangeal eklem fleksiyonu',5],['8','1169828510','Proksimal interfalangeal eklem fleksiyonu',9],['9','1169828564','Metakarpofalangeal eklem ekstansiyonu',5],['10','1169828615','Karpometakarpal eklem abdüksiyonu',7],['11','1169828671','Karpometakarpal eklem fleksiyon-ekstansiyonu',12],['12','1169828727','Servikal fleksiyon',6],['13','1169828754','Servikal lateral fleksiyon',5],['14','1169828788','Servikal rotasyon',5],['15','1169828813','Lomber omurga fleksiyonu',6],['16','1169828841','Servikal fleksiyon kas testi',7],['17','1169828878','Lomber omurga ekstansiyonu kas testi',5]],
21:[['1','1169829654','',24],['2','1169829714','',21],['3','1169829763','',47],['4','1169829836','',30]],
25:[['1','1169819417','US eşliğinde diz eklemi enjeksiyonu',123]],
50:[['1','1169825375','Faset eklem enjeksiyonu',10],['2','1169825395','Sakroiliak eklem enjeksiyonu',10],['3','1169825420','Kaudal epidural enjeksiyon',10],['4','1169825439','Skopi eşliğinde TFESE',80]],
67:[['1','1169826017','Aktif EHA',22],['2','1169826114','Aktif yardımlı EHA',22],['3','1169826199','Germe egzersizi',23],['4','1169826296','PNF: ritmik stabilizasyon',27],['5','1169826428','İzometrik kuvvetlendirme',17],['6','1169826506','10 RM’nin belirlenmesi',136],['7','1169826831','Teraband ve kum torbası ile PRE',71],['8','1169827017','PNF: üst ekstremite paternleri',41],['9','1169827159','PNF: alt ekstremite paternleri',31],['10','1169827258','Denge ve propriosepsiyon egzersizleri',75]],
103:[['1','1169822053','Solunum egzersizleri',11],['2','1169822132','Gevşeme egzersizleri',34],['3','1169822329','Uzanarak alternatif gevşeme',28],['4','1169822485','Oturarak alternatif gevşeme',33],['5','1169822689','Çömelme',6],['6','1169822739','Pelvik tilt egzersizi',13],['7','1169822810','Pelvik tilt egzersizi',14],['8','1169822882','Postür düzeltme',20],['9','1169823002','Yana pelvik tilt',8],['10','1169823052','Pelvik rotasyon',14]],
120:[['1','1169819889','Distal radiyoulnar instabilite',36],['2A','1169819928','Romatoid artritte el deformiteleri',88],['2B','1169819974','Romatoid artrit: kaput ulna sendromu',57],['2C','1169820005','Romatoid artrit: el bileği eklem hareket açıklığı',17],['3','1169820030','TFKK hasarı',100],['4','1169820076','Piyano tuşu belirtisi',34],['5','1169820091','El bileği düzeyinde median sinir USG',31],['6','1169820164','Ulnar sinir nöropatisi',90],['7','1169820205','Fleksör zon, FDS-FDP muayenesi',125],['8','1169820240','MKP düzeyinde tendonlar ve A1 pulley',49],['9','1169820330','El bileği ekstansör kompartmanları USG',90],['10','1169820540','Ulnar tarafta ganglion kisti',46]],
177:[['1','1169821379','',11],['2','1169821411','',10]]};
// Bölümden uygulamanın ilgili bölümüne kısa yol (bölüm düzeyinde; içerik eşlemesi iddiası değildir).
export const KOPRU=[[[18,19],'#/gals','GALS taraması'],[[21,22],'#/ara/y%C3%BCr%C3%BCme','Uygulamada yürüme'],[[33,34],'#/tahlil','Lab masası'],[[39,48],'#/ilac','İlaçlar'],[[52,55],'#/rehab','Rehabilitasyon'],[[58,59],'#/rehab','Rehabilitasyon'],[[61,61],'#/rehab','Rehabilitasyon'],[[67,69],'#/rehab','Rehabilitasyon'],[[117,117],'#/bolge/servikal','Servikal omurga testleri'],[[118,118],'#/bolge/omuz','Omuz testleri'],[[119,119],'#/bolge/dirsek','Dirsek testleri'],[[120,120],'#/bolge/el','El ve el bileği testleri'],[[121,121],'#/bolge/lomber','Lomber omurga testleri'],[[122,122],'#/bolge/kalca','Kalça testleri'],[[123,123],'#/bolge/si','Sakroiliak eklem testleri'],[[125,125],'#/bolge/diz','Diz testleri'],[[126,126],'#/bolge/ayak','Ayak ve ayak bileği testleri'],[[162,177],'#/yatis','Yatış'],[[178,182],'#/anatomi','Anatomi: pleksuslar']];
