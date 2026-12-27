// Servikal pleksus: etkileşimli şemanın verisi (js/pleksus.js çizer, tools/pleksus-ses.mjs servikal seslendirir). Biçim data/pleksus.js ile aynı.
// Üç basamak: kökler (C1–C4 ön dalları; C5 yalnız frenik sinire katkı) → halkalar (komşu köklerin birleşmesi) → dallar (yüzeysel duyu, derin motor).
// Kök değerleri kaynaklar arasında küçük farklar gösterir; burada en sık öğretilen biçim var.
import {P,bag} from './pleksus-geo.js';
export const KOKLER=['C1','C2','C3','C4','C5'];
export const BASAMAK=[['kok','Kökler',70,300],['trunkus','Halkalar',300,560],['dal','Dallar',560,965]];
const K=(id,y)=>P(id,'kok',id.toUpperCase()+' kökü',[id.toUpperCase()],[70,y],[300,y]);
const c1=K('c1',70),c2=K('c2',180),c3=K('c3',310),c4=K('c4',440),c5=K('c5',560);
const h23=P('h23','trunkus','C2–C3 halkası',['C2','C3'],[430,245],[560,245],{ust:['h23a','h23b'],kisa:'C2–C3'}),h34=P('h34','trunkus','C3–C4 halkası',['C3','C4'],[430,385],[560,385],{ust:['h34a','h34b'],kisa:'C3–C4'});
export const PARCA=[c1,c2,c3,c4,c5,
 P('h23a','trunkus','C2–C3 halkası',['C2'],[300,180],[430,245],{ust:['c2'],grup:'h23',ek:'C2 kolu'}),P('h23b','trunkus','C2–C3 halkası',['C3'],[300,310],[430,245],{ust:['c3'],grup:'h23',ek:'C3 kolu'}),h23,
 P('h34a','trunkus','C3–C4 halkası',['C3'],[300,310],[430,385],{ust:['c3'],grup:'h34',ek:'C3 kolu'}),P('h34b','trunkus','C3–C4 halkası',['C4'],[300,440],[430,385],{ust:['c4'],grup:'h34',ek:'C4 kolu'}),h34,
 P('gh','dal','C1 lifleri (N. hypoglossus ile)',['C1'],[300,70],[935,42],{ust:['c1'],etAd:'C1 → N. hypoglossus',tr:'Geniohyoid ve tirohyoid kasların dalları'}),
 P('ansr','dal','Ansa cervicalis',['C1'],[300,70],[700,122],{ust:['c1'],grup:'ansa',ek:'radix superior'}),P('ansi','dal','Ansa cervicalis',['C2','C3'],[560,245],[700,122],{ust:['h23'],grup:'ansa',ek:'radix inferior'}),
 P('ansa','dal','Ansa cervicalis',['C1','C2','C3'],[700,122],[935,115],{ust:['ansr','ansi'],tr:'Ansa servikalis'}),
 P('om','dal','N. occipitalis minor',['C2'],[300,180],[935,185],{ust:['c2'],tr:'Küçük oksipital sinir'}),
 P('am','dal','N. auricularis magnus',['C2','C3'],[560,245],[935,245],{ust:['h23'],tr:'Büyük auriküler sinir'}),
 P('tc','dal','N. transversus colli',['C2','C3'],[560,245],[935,305],{ust:['h23'],tr:'Transvers servikal sinir'}),
 P('sc','dal','Nn. supraclaviculares',['C3','C4'],[560,385],[935,380],{ust:['h34'],tr:'Supraklaviküler sinirler'}),
 P('fr34','dal','N. phrenicus',['C3','C4'],[560,385],[720,505],{ust:['h34'],grup:'fr',ek:'C3 ve C4 lifleri'}),P('fr5','dal','N. phrenicus',['C5'],[300,560],[720,505],{ust:['c5'],grup:'fr',ek:'C5 katkısı'}),
 P('fr','dal','N. phrenicus',['C3','C4','C5'],[720,505],[935,505],{ust:['fr34','fr5'],tr:'Frenik sinir'}),
 bag('akc','N. accessorius ile bağlantı dalları',['C2','C3','C4'],[[h23,.08],[h34,.08]],[452,462],{dik:true,tr:'Sternokleidomastoid ve trapeze giden dallar',et:[460,474,'start','N. accessorius’a dallar']}),
 bag('pv','Rr. musculares',['C1','C2','C3','C4'],[[c4,.38],[c3,.38],[c2,.39],[c1,.4]],[196,10],{dik:true,tr:'Derin boyun kaslarının dalları',et:[204,8,'start']})];

// Kartlar. kas · duyu · lez: lezyonda ne görülür · neden: tipik yaralanma · ipucu · klinik: lezyon kartının başlığı
export const BILGI={
 c1:{oz:'Deri duyusu taşımadığı kabul edilir. Lifleri hipoglossal sinire katılıp onunla birlikte ilerler.',kas:'Geniohyoid, tirohyoid, ansa servikalisin üst kökü ile infrahyoid kaslar; rektus kapitis kasları',duyu:'Yok (C1 dermatomu çoğu insanda yoktur)',lez:'Tek başına tutulumu klinik bulgu vermez.'},
 c2:{oz:'Kulak arkası ve kulak kepçesinin duyusuna katılır; arka dalı büyük oksipital sinirdir ve pleksusa ait değildir.',kas:'Derin boyun fleksörleri, sternokleidomastoide propriyoseptif lifler',duyu:'Kulak arkası saçlı deri, kulak kepçesi, çene köşesi',lez:'Kulak arkasında ve çene köşesinde duyu kaybı ya da nevraljik ağrı.',ipucu:'Yüzde çene köşesi trigeminal sinirin değil C2’nin alanıdır; yüz uyuşmasında sınır buradan çizilir.'},
 c3:{oz:'İki halkaya da katılır: boynun deri dallarına ve frenik sinire lif verir.',kas:'Diyafram (frenik sinir), infrahyoid kaslar, derin boyun kasları',duyu:'Boynun yan ve ön yüzü',lez:'Boynun yan yüzünde duyu kaybı; diyafram gücü azalır.'},
 c4:{oz:'Frenik sinirin ana köküdür.',kas:'Diyafram, levator skapula, skalenler, trapeze propriyoseptif lifler',duyu:'Omuz tepesi, klavikula üstü ve göğsün üst bölümü',lez:'Diyaframın o yarısı zayıflar; omuz tepesinde duyu kaybı olur.',ipucu:'C4’ün üstündeki tam omurilik yaralanmasında iki frenik sinir de çalışmaz; hasta solunum desteğine bağımlıdır.'},
 c5:{oz:'Servikal pleksusa ait değildir; brakiyal pleksusun ilk köküdür. Frenik sinire bir katkı verir (bazen aksesuar frenik sinir olarak).',kas:'Diyaframa katkı; asıl dağılımı omuz kaslarıdır',duyu:'Omuz dış yüzü (brakiyal pleksus üzerinden)',lez:'Diyaframa katkısı küçüktür; omuz abdüksiyonu ve dış rotasyon zayıflar.'},
 h23:{oz:'C2 ve C3 ön dallarının birleştiği halka. Büyük auriküler ve transvers servikal sinirler ile ansa servikalisin alt kökü buradan çıkar.',kas:'İnfrahyoid kaslar (ansa servikalis üzerinden)',duyu:'Kulak kepçesi, çene köşesi, boynun ön yüzü',lez:'Kulak memesi, çene köşesi ve boynun ön yüzünde duyu kaybı; ansa servikalisin alt kökü de tutulur.',neden:'Boyun diseksiyonu, karotis endarterektomisi, parotis cerrahisi.'},
 h34:{oz:'C3 ve C4 ön dallarının birleştiği halka. Supraklaviküler sinirler ve frenik sinirin ana bölümü buradan çıkar.',kas:'Diyafram (frenik sinir üzerinden)',duyu:'Omuz tepesi, klavikula üstü, göğsün üst bölümü',lez:'Omuz tepesinde duyu kaybı ve diyaframın o yarısında belirgin zayıflık.',neden:'Boyun travması ve cerrahisi, tümör.'},
 gh:{oz:'C1 lifleri hipoglossal sinirin kılıfına girer, onunla ilerler ve iki kasa dal olarak ayrılır. Hipoglossal sinirin kendi lifleri değildir.',kas:'Geniohyoid, tirohyoid',duyu:'Yok (motor lifler)',lez:'Yutma sırasında dil kemiği ve gırtlağın yükselmesi hafifçe zayıflar; tek başına belirgin bulgu vermez.'},
 ansa:{oz:'Üst kök (C1) ile alt kökün (C2–C3) karotis kılıfının önünde yaptığı halka.',kas:'Sternohyoid, sternotiroid, omohyoid',duyu:'Yok (motor halka)',lez:'Yutma sonrası dil kemiği ve gırtlağın aşağı çekilmesi zayıflar; ses perdesi denetimi hafifçe etkilenebilir. Tek taraflı lezyon çoğu kez fark edilmez.',neden:'Tiroid ve boyun cerrahisi, karotis endarterektomisi.',ipucu:'Cerrahide verici sinir olarak kullanılır (ör. rekürren laringeal sinirin yeniden sinirlendirilmesi).'},
 om:{oz:'C2’den çıkar; sternokleidomastoidin arka kenarı boyunca yukarı tırmanır.',kas:'Yok (duyu siniri)',duyu:'Kulak arkası saçlı deri ve kulak kepçesinin arka üst bölümü',lez:'Kulak arkasında duyu kaybı ya da saplanıcı ağrı (küçük oksipital nevralji).',neden:'Boyun cerrahisi, sternokleidomastoid arka kenarında bası ya da skar.',ipucu:'Büyük oksipital sinir (C2 arka dalı) pleksusa ait değildir; oksipital nevraljide ikisi ayrı ayrı bloke edilir.'},
 am:{oz:'C2–C3 halkasından çıkar; Erb noktasından sternokleidomastoidin üstünü çaprazlayıp kulağa tırmanır. Pleksusun en kalın deri dalıdır.',kas:'Yok (duyu siniri)',duyu:'Kulak kepçesinin alt bölümü, kulak memesi, parotis üstü deri ve çene köşesi',lez:'Kulak memesinde ve çene köşesinde uyuşma.',neden:'Parotis cerrahisi, karotis endarterektomisi, yüz germe ameliyatı.'},
 tc:{oz:'C2–C3 halkasından çıkar; sternokleidomastoidin üstünden öne doğru yatay geçer.',kas:'Yok (duyu siniri)',duyu:'Boynun ön ve yan yüzü (çeneden sternuma)',lez:'Boynun ön yüzünde duyu kaybı.',neden:'Tiroid cerrahisi kesisi, boyun diseksiyonu.'},
 sc:{oz:'C3–C4 halkasından çıkar; üç grup hâlinde (medial, orta, lateral) klavikulanın üstünden aşağı iner.',kas:'Yok (duyu sinirleri)',duyu:'Klavikula üstü, omuz tepesi ve göğsün üst bölümü (ikinci kaburgaya kadar)',lez:'Klavikula altında ve omuz tepesinde uyuşma ya da yanıcı ağrı.',neden:'Klavikula kırığı ve plak ile tespiti, boyun arka üçgen cerrahisi.',ipucu:'Diyafram irritasyonunda omuz ucuna yansıyan ağrı bu sinirlerin alanındadır (C3–C4, frenik sinirle aynı kökler).'},
 fr:{oz:'C3, C4 ve C5 liflerinden oluşur; ana kökü C4’tür. Ön skalen kasın ön yüzünde iner, toraksa girer ve diyaframa ulaşır.',kas:'Diyafram',duyu:'Perikard, mediastinal ve diyafragmatik plevra, diyafram altı periton (deri alanı yok; ağrı omuz ucuna yansır)',lez:'Diyaframın o yarısı felç olur ve yükselir: eforla ve sırtüstü yatınca nefes darlığı, paradoks karın hareketi. İki taraflı lezyonda solunum yetmezliği gelişir.',neden:'Kalp ve göğüs cerrahisi, interskalen blok, boyun travması, mediastinal tümör, yüksek servikal omurilik yaralanması.',klinik:'Frenik sinir felci',ipucu:'C3, C4, C5 diyaframı canlı tutar.'},
 akc:{oz:'C2–C3 lifleri sternokleidomastoide, C3–C4 lifleri trapeze gider; aksesuar sinire (XI) katılırlar.',kas:'Sternokleidomastoid ve trapez (ağırlıkla propriyosepsiyon; trapeze değişken motor katkı)',duyu:'Deri duyusu yok; kas duyusu taşır',lez:'Tek başına belirgin güç kaybı yapmaz. Aksesuar sinir kesildiğinde trapezde kalan gücün kaynağı bu liflerdir.',ipucu:'Boynun arka üçgeninde (lenf bezi biyopsisi) aksesuar sinir yaralanırsa omuz düşer, kol 90°’nin üstüne kalkmaz.'},
 pv:{oz:'Köklerden doğrudan çıkan kısa kas dalları.',kas:'Longus kolli, longus kapitis, rektus kapitis anterior ve lateralis, skalenler, levator skapula (C3–C4)',duyu:'Yok (motor dallar)',lez:'Derin boyun fleksörleri zayıflar: baş öne çıkar, çene içeri alınamaz.',ipucu:'Kraniyoservikal fleksiyon eğitiminin hedefi bu kaslardır.'}};
export const DIVIZYON={};

// Anlatım: t ekranda görünen metin; oku seslendirilen metin (yoksa t). sira: [metinde geçen sözcük, o anda yanan parçalar]
const YUZEY=['om','am','tc','sc'],DERIN=['gh','ansr','ansi','ansa','pv','akc','fr34','fr5','fr'];
export const ANLATIM=[
 {id:'giris',ad:'Genel bakış',t:'Servikal pleksus, boynun derisini ve derin kaslarını tutan, diyaframa da sinirini veren ağdır. İlk dört servikal sinirin ön dallarından, sternokleidomastoid kasın derininde kurulur. Kökler birbirine halkalarla bağlanır; dallar yüzeysel duyu dalları ve derin motor dallar olarak ikiye ayrılır.',
  sira:[['Kökler',['@kok']],['halkalarla',['@trunkus']],['yüzeysel',YUZEY],['derin motor',DERIN]],hepsi:true},
 {id:'kokler',ad:'Kökler ve halkalar',t:'Pleksusu C1, C2, C3 ve C4 kökleri kurar. Komşu kökler halkalarla birleşir; dalların çoğu ikinci ve üçüncü kök arasındaki halkadan, bir de üçüncü ve dördüncü kök arasındaki halkadan çıkar. C5 pleksusa ait değildir, yalnız frenik sinire katkı verir. Köklerden derin boyun kaslarına kısa dallar çıkar.',
  oku:'Pleksusu C bir, C iki, C üç ve C dört kökleri kurar. Komşu kökler halkalarla birleşir; dalların çoğu ikinci ve üçüncü kök arasındaki halkadan, bir de üçüncü ve dördüncü kök arasındaki halkadan çıkar. C beş pleksusa ait değildir, yalnız frenik sinire katkı verir. Köklerden derin boyun kaslarına kısa dallar çıkar.',
  sira:[['C1',['c1']],['C2',['c2']],['C3',['c3']],['C4',['c4']],['ikinci ve üçüncü',['h23a','h23b','h23']],['üçüncü ve dördüncü',['h34a','h34b','h34']],['C5',['c5']],['kısa dallar',['pv']]]},
 {id:'yuzeysel',ad:'Yüzeysel dallar: deri duyusu',t:'Dört deri dalı sternokleidomastoid kasın arka kenarının ortasından, Erb noktasından yüzeye çıkar. Küçük oksipital sinir kulak arkasına, büyük auriküler sinir kulak kepçesine ve çene köşesine, transvers servikal sinir boynun ön yüzüne, supraklaviküler sinirler omuz tepesine ve göğsün üst bölümüne gider.',
  sira:[['Küçük oksipital',['om']],['büyük auriküler',['am']],['transvers servikal',['tc']],['supraklaviküler',['sc']]]},
 {id:'ansa',ad:'Ansa servikalis',t:'Derin dalların ilki ansa servikalistir. Üst kökü C1 liflerinden oluşur ve bir süre hipoglossal sinirle birlikte iner; alt kökü C2 ve C3’ten gelir. İkisi karotis kılıfının önünde birleşir ve dil kemiğinin altındaki kasları çalıştırır. C1’in kalan lifleri hipoglossal sinirle ilerleyip geniohyoid ve tirohyoid kaslara gider.',
  oku:'Derin dalların ilki ansa servikalistir. Üst kökü C bir liflerinden oluşur ve bir süre hipoglossal sinirle birlikte iner; alt kökü C iki ve C üçten gelir. İkisi karotis kılıfının önünde birleşir ve dil kemiğinin altındaki kasları çalıştırır. C birin kalan lifleri hipoglossal sinirle ilerleyip geniohyoid ve tirohyoid kaslara gider.',
  sira:[['Üst kökü',['ansr']],['alt kökü',['ansi']],['birleşir',['ansa']],['kalan lifleri',['gh']]]},
 {id:'frenik',ad:'Frenik sinir',t:'Pleksusun en önemli dalı frenik sinirdir. C3, C4 ve C5 liflerinden oluşur; ana kökü C4’tür. Ön skalen kasın ön yüzünde iner, göğüs boşluğuna girer ve diyaframı çalıştırır. Perikardın, plevranın ve diyafram altı peritonun duyusunu da taşır; bu yüzden diyafram irritasyonu omuz ucunda ağrı yapar.',
  oku:'Pleksusun en önemli dalı frenik sinirdir. C üç, C dört ve C beş liflerinden oluşur; ana kökü C dörttür. Ön skalen kasın ön yüzünde iner, göğüs boşluğuna girer ve diyaframı çalıştırır. Perikardın, plevranın ve diyafram altı peritonun duyusunu da taşır; bu yüzden diyafram irritasyonu omuz ucunda ağrı yapar.',
  sira:[['frenik sinirdir',['fr34','fr5','fr']]],odak:['c3','c4','c5']},
 {id:'aksesuar',ad:'Aksesuar sinire bağlantı',t:'Son olarak pleksus, aksesuar sinire bağlantı dalları verir. İkinci ve üçüncü kökün lifleri sternokleidomastoide, üçüncü ve dördüncü kökün lifleri trapeze gider. Bu lifler ağırlıkla kas duyusu taşır.',
  sira:[['bağlantı dalları',['akc']]]},
 {id:'klinik',ad:'Üç klinik nokta',t:'Klinikte üç nokta akılda kalmalı. Frenik sinir lezyonu: diyaframın o yarısı yükselir, eforla nefes darlığı olur. Dördüncü servikal segmentin üstündeki omurilik yaralanmasında iki frenik sinir de çalışmaz; hasta solunum desteğine bağımlı kalır. Erb noktası, boynun dört deri dalının tek iğneyle uyuşturulabildiği yerdir. Şimdi şemada bir yere dokun ve lezyonu kendin dene.',
  sira:[['Frenik sinir lezyonu',['!fr']],['Dördüncü servikal',['!c4']],['Erb noktası',['!',...YUZEY]],['Şimdi',['!']]],hepsi:true}];
export const okunan=a=>a.oku||a.t;

// Sınama soruları: s soru, d doğru parça (grup kimliği), n açıklama
export const SORU=[
 {s:'Diyaframı çalıştıran siniri göster.',d:'fr',n:'N. phrenicus (C3–C5): ana kökü C4’tür.'},
 {s:'Kulak memesinin ve çene köşesinin duyusunu veren siniri göster.',d:'am',n:'N. auricularis magnus (C2–C3).'},
 {s:'Kulak arkası saçlı derinin duyusunu veren pleksus dalını göster.',d:'om',n:'N. occipitalis minor (C2). Büyük oksipital sinir arka daldır, pleksusa ait değildir.'},
 {s:'Klavikula kırığından sonra omuz tepesinde ve göğsün üst bölümünde uyuşma: hangi sinir?',d:'sc',n:'Nn. supraclaviculares (C3–C4) klavikulanın üstünden geçer.'},
 {s:'Dil kemiği altı (infrahyoid) kasları çalıştıran yapıyı göster.',d:'ansa',n:'Ansa cervicalis (C1–C3): sternohyoid, sternotiroid, omohyoid.'},
 {s:'Boynun ön yüzünün deri duyusunu veren siniri göster.',d:'tc',n:'N. transversus colli (C2–C3).'},
 {s:'Frenik sinirin ana kökünü göster.',d:'c4',n:'C4; C3 ve C5 katkı verir.'},
 {s:'Hipoglossal sinirle birlikte ilerleyip geniohyoid kasa giden lifleri göster.',d:'gh',n:'C1 lifleri hipoglossal sinirin kılıfında taşınır.'},
 {s:'Derin boyun fleksörlerini (longus kolli, longus kapitis) çalıştıran dalları göster.',d:'pv',n:'Köklerden doğrudan çıkan kısa kas dalları (Rr. musculares).'},
 {s:'Deri duyusu taşımadığı kabul edilen kökü göster.',d:'c1',n:'C1 dermatomu çoğu insanda yoktur.'},
 {s:'Kolesistitte omuz ucuna yansıyan ağrının yolu hangi sinirdir?',d:'fr',n:'N. phrenicus diyafram altı peritonun duyusunu taşır; ağrı C3–C4 dermatomuna yansır.'},
 {s:'İnterskalen bloktan sonra görülen yarım diyafram felci hangi sinirin uyuşmasıyla olur?',d:'fr',n:'N. phrenicus ön skalen kasın ön yüzünde, brakiyal pleksusun hemen önünde iner.'},
 {s:'Büyük auriküler ve transvers servikal sinirin çıktığı halkayı göster.',d:'h23',n:'C2–C3 halkası.'},
 {s:'Sternokleidomastoid ve trapeze kas duyusu lifleri taşıyan dalları göster.',d:'akc',n:'Aksesuar sinire katılan bağlantı dalları (C2–C4).'}];

export const AYAR={ad:'Servikal pleksus',ses:'assets/pleksus-servikal',sekil:'boyun',GEN:1200,
 AILE:{lat:YUZEY,arka:['gh','ansr','ansi','ansa','pv','akc'],mdn:['fr34','fr5','fr']},
 RENK:[['','Kökler ve halkalar'],['lat','Yüzeysel dallar: deri duyusu'],['arka','Derin dallar: boyun kasları'],['mdn','N. phrenicus: diyafram']],
 HAZIR:[['fr','Frenik sinir felci'],['c4','C4 kökü'],['c3','C3 kökü'],['h23','C2–C3 halkası'],['h34','C3–C4 halkası'],['c2','C2 kökü']],
 OZEL:{h23a:13,h23b:13,h34a:13,h34b:13,h23:16,h34:16,gh:9,ansr:10,ansi:10,ansa:12,om:11,am:13,tc:11,sc:13,fr34:13,fr5:9,fr:17},TIP:{trunkus:'Halka',dal:'Dal',yan:'Kas dalları'},girisAkis:['fr','am','sc','ansa'],
 susle:'<g class="pl-susle"><rect x="546" y="160" width="28" height="250" rx="14"/><text x="560" y="430" text-anchor="middle">Erb noktası</text></g>',
 ozet:[['Üç basamak','Kökler → halkalar → yüzeysel ve derin dallar'],['Akılda kalsın','Dört deri dalı Erb noktasından çıkar. C3, C4, C5 diyaframı canlı tutar.']],altNot:'kök ve halkalarda kart yanda açılır.',kesfetNot:'Köklere, halkalara ya da dallara dokun.',
 basamakMetin:{kok:'C1–C4 spinal sinirlerinin ön dalları; sternokleidomastoidin derininde, levator skapula ve orta skalenin önündedir. C5 yalnız frenik sinire katkı verir.',trunkus:'Komşu ön dallar halkalarla (ansa) birleşir. Deri dalları ve frenik sinirin ana bölümü C2–C3 ve C3–C4 halkalarından çıkar.',dal:'Yüzeysel dört deri dalı (küçük oksipital, büyük auriküler, transvers servikal, supraklaviküler) ve derin motor dallar (ansa servikalis, frenik sinir, kas dalları).'}};
