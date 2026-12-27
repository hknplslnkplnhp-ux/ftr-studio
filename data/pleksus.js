// Brakiyal pleksus: etkileşimli şemanın verisi (js/pleksus.js çizer, tools/pleksus-ses.mjs seslendirir).
// Şema viewBox 0 0 1000 620. Her PARCA proksimalden distale çizilir: a → b (S eğrisi) ya da yol (hazır d).
//   tip: kok | trunkus | divizyon | kord | dal (terminal) | yan (yan dal)        kat: 'arka' ise öndekilerin altında çizilir
//   kok: taşıdığı kök lifleri        ust: beslendiği parçalar; [id, cik, bas] = üst parçanın cik oranında ayrılır, kendi bas oranından başlar
// Kök değerleri kaynaklar arasında küçük farklar gösterir (ör. median C5, ulnar C7 katkısı); burada en sık öğretilen biçim var.
export const KOKLER=['C5','C6','C7','C8','T1'];
export const BASAMAK=[['kok','Kökler',70,270],['trunkus','Trunkuslar',270,400],['divizyon','Divizyonlar',400,560],['kord','Kordlar',560,710],['dal','Dallar',710,965]];
const P=(id,tip,ad,kok,a,b,ek={})=>({id,tip,ad,kok,a,b,...ek});
export const PARCA=[
 P('c5','kok','C5 kökü',['C5'],[70,80],[270,127]),P('c6','kok','C6 kökü',['C6'],[70,170],[270,133]),P('c7','kok','C7 kökü',['C7'],[70,280],[270,280]),
 P('c8','kok','C8 kökü',['C8'],[70,390],[270,427]),P('t1','kok','T1 kökü',['T1'],[70,470],[270,433]),
 P('ts','trunkus','Üst trunkus',['C5','C6'],[270,130],[400,140],{ust:['c5','c6'],kisa:'Üst'}),
 P('tm','trunkus','Orta trunkus',['C7'],[270,280],[400,280],{ust:['c7'],kisa:'Orta'}),
 P('ti','trunkus','Alt trunkus',['C8','T1'],[270,430],[400,425],{ust:['c8','t1'],kisa:'Alt'}),
 P('sp','divizyon','Üst trunkusun arka divizyonu',['C5','C6'],[400,140],[560,300],{ust:['ts'],kat:'arka',yon:'arka'}),
 P('mp','divizyon','Orta trunkusun arka divizyonu',['C7'],[400,280],[560,300],{ust:['tm'],kat:'arka',yon:'arka'}),
 P('ip','divizyon','Alt trunkusun arka divizyonu',['C8','T1'],[400,425],[560,300],{ust:['ti'],kat:'arka',yon:'arka'}),
 P('sa','divizyon','Üst trunkusun ön divizyonu',['C5','C6'],[400,140],[560,167],{ust:['ts'],yon:'on'}),
 P('ma','divizyon','Orta trunkusun ön divizyonu',['C7'],[400,280],[560,167],{ust:['tm'],yon:'on'}),
 P('ia','divizyon','Alt trunkusun ön divizyonu',['C8','T1'],[400,425],[560,435],{ust:['ti'],yon:'on'}),
 P('kp','kord','Posterior kord',KOKLER,[560,300],[710,305],{ust:['sp','mp','ip'],kat:'arka',kisa:'Posterior'}),
 P('kl','kord','Lateral kord',['C5','C6','C7'],[560,167],[710,185],{ust:['sa','ma'],kisa:'Lateral'}),
 P('km','kord','Medial kord',['C8','T1'],[560,435],[710,430],{ust:['ia'],kisa:'Medial'}),
 P('ax','dal','N. axillaris',['C5','C6'],[710,305],[935,205],{ust:['kp'],kat:'arka',tr:'Aksiller sinir'}),
 P('rad','dal','N. radialis',KOKLER,[710,305],[940,335],{ust:['kp'],kat:'arka',tr:'Radial sinir'}),
 P('mk','dal','N. musculocutaneus',['C5','C6','C7'],[710,185],[935,95],{ust:['kl'],tr:'Muskulokutanöz sinir'}),
 P('medl','dal','N. medianus',['C6','C7'],[710,185],[822,402],{ust:['kl'],grup:'med',ek:'lateral kök'}),
 P('medm','dal','N. medianus',['C8','T1'],[710,430],[822,402],{ust:['km'],grup:'med',ek:'medial kök'}),
 P('med','dal','N. medianus',['C6','C7','C8','T1'],[822,402],[945,432],{ust:['medl','medm'],tr:'Median sinir'}),
 P('uln','dal','N. ulnaris',['C8','T1'],[710,430],[940,528],{ust:['km'],tr:'Ulnar sinir'}),
 P('dsc','yan','N. dorsalis scapulae',['C5'],[152,93],[222,34],{ust:[['c5',.4,0]],tr:'Dorsal skapular sinir',et:[228,30,'start']}),
 P('lt','yan','N. thoracicus longus',['C5','C6','C7'],0,0,{ust:[['c5',.3,0],['c6',.3,.18],['c7',.3,.42]],kat:'arka',yol:'M130 88 C 126 220 138 420 172 566',tr:'Uzun torasik sinir',et:[180,584,'start'],dugum:[[130,88],[129,163],[131,280]]}),
 P('ssc','yan','N. suprascapularis',['C5','C6'],[352,137],[452,50],{ust:[['ts',.63,0]],tr:'Supraskapular sinir',et:[458,46,'start']}),
 P('sbk','yan','N. subclavius',['C5','C6'],[310,134],[330,208],{ust:[['ts',.3,0]],tr:'Subklavius siniri',et:[336,222,'start']}),
 P('lp','yan','N. pectoralis lateralis',['C5','C6','C7'],[628,176],[688,88],{ust:[['kl',.45,0]],tr:'Lateral pektoral sinir',et:[692,78,'middle']}),
 P('usub','yan','N. subscapularis superior',['C5','C6'],[582,301],[590,366],{ust:[['kp',.15,0]],kat:'arka',tr:'Üst subskapular sinir'}),
 P('td','yan','N. thoracodorsalis',['C6','C7','C8'],[623,302],[642,392],{ust:[['kp',.42,0]],kat:'arka',tr:'Torakodorsal sinir'}),
 P('lsub','yan','N. subscapularis inferior',['C5','C6'],[662,303],[678,366],{ust:[['kp',.68,0]],kat:'arka',tr:'Alt subskapular sinir'}),
 P('pm','yan','N. pectoralis medialis',['C8','T1'],[590,436],[622,540],{ust:[['km',.2,0]],tr:'Medial pektoral sinir',et:[606,560,'middle']}),
 P('mbc','yan','N. cutaneus brachii medialis',['C8','T1'],[642,433],[732,560],{ust:[['km',.55,0]],tr:'Kolun medial deri siniri',et:[728,580,'middle']}),
 P('mabc','yan','N. cutaneus antebrachii medialis',['C8','T1'],[688,431],[836,574],{ust:[['km',.85,0]],tr:'Ön kolun medial deri siniri',et:[850,596,'middle']})];

// Sinir ve yapı kartları. kas: çalıştırdığı kaslar · duyu · lez: lezyonda ne görülür · neden: tipik yaralanma · ipucu
export const BILGI={
 c5:{oz:'Omuz abdüksiyonu ve dış rotasyonun ana kökü.',kas:'Deltoid, supraspinatus, infraspinatus, biseps (C6 ile birlikte)',duyu:'Omuz dış yüzü, kolun lateral üst bölümü',lez:'Omuz abdüksiyonu ve dış rotasyon zayıflar, biseps refleksi azalır.'},
 c6:{oz:'Dirsek fleksiyonu ve el bileği ekstansiyonunun kökü.',kas:'Biseps, brakioradialis, el bileği ekstansörleri',duyu:'Ön kolun lateral yüzü, başparmak ve işaret parmağı',lez:'Dirsek fleksiyonu ve el bileği ekstansiyonu zayıflar; biseps ve brakioradialis refleksi azalır.'},
 c7:{oz:'Tek başına orta trunkusu yapar; ekstansiyonun köküdür.',kas:'Triseps, el bileği fleksörleri, parmak ekstansörleri',duyu:'Orta parmak',lez:'Dirsek ekstansiyonu zayıflar, triseps refleksi azalır.'},
 c8:{oz:'Parmak fleksörlerinin kökü.',kas:'Parmak fleksörleri, elin küçük kasları (T1 ile birlikte)',duyu:'Ön kolun medial alt bölümü, yüzük parmağı ve küçük parmak',lez:'Kavrama ve parmak fleksiyonu zayıflar.'},
 t1:{oz:'Elin intrinsik kaslarının kökü; sempatik lifler de buradan çıkar.',kas:'İnterosseöz kaslar, tenar ve hipotenar kaslar',duyu:'Ön kolun medial yüzü',lez:'Parmakları açıp kapama zayıflar. Kök kopmasında Horner sendromu (pitoz, miyozis) eşlik edebilir.'},
 ts:{oz:'C5 ve C6 birleşir. Supraskapular sinir ve subklavius sinirini verir.',kas:'Deltoid, supraspinatus, infraspinatus, biseps, brakialis',duyu:'Omuz dış yüzü ve ön kolun lateral yüzü',lez:'Erb-Duchenne felci: omuz abdüksiyonu, dış rotasyon ve dirsek fleksiyonu kaybolur. Kol addüksiyonda ve iç rotasyonda, dirsek ekstansiyonda, ön kol pronasyonda durur (garson bahşişi pozisyonu).',neden:'Baş ile omuzun birbirinden zorla ayrılması: motosiklet kazası, güç doğum (omuz takılması).',klinik:'Erb-Duchenne felci'},
 tm:{oz:'Yalnız C7 kökünün devamıdır; dal vermez.',kas:'Triseps ve ekstansörlere katkı',duyu:'Orta parmak çevresi',lez:'Tek başına tutulumu seyrektir; C7 kökü bulgularına benzer. Çoğu kez üst ya da alt trunkus lezyonuna eşlik eder.'},
 ti:{oz:'C8 ve T1 birleşir; birinci kaburganın üzerinden geçer.',kas:'Elin bütün intrinsik kasları, parmak fleksörleri',duyu:'Ön kolun ve elin medial yüzü',lez:'Klumpke felci: elin küçük kasları tutulur, pençe el gelişir. T1 kök kopması varsa Horner sendromu eşlik eder.',neden:'Kolun yukarı doğru zorla çekilmesi (düşerken tutunma, kol önde gelen doğum), akciğer tepe tümörü (Pancoast), servikal kaburga.',klinik:'Klumpke felci'},
 kp:{oz:'Üç arka divizyonun birleşimi; aksiller arterin arkasındadır. Bütün ekstansörler buradan beslenir.',kas:'Deltoid, triseps, el bileği ve parmak ekstansörleri, latissimus dorsi, subskapularis',duyu:'Kolun ve ön kolun arka yüzü, el sırtının radial yarısı',lez:'Aksiller ve radial sinir birlikte tutulur: omuz abdüksiyonu ile dirsek, el bileği ve parmak ekstansiyonu zayıflar (düşük el).',neden:'Koltuk değneğinin koltuk altına basısı, omuz çıkığı.'},
 kl:{oz:'Üst ve orta trunkusun ön divizyonları birleşir; aksiller arterin lateralindedir.',kas:'Biseps, brakialis, pronator teres, el bileğinin radial fleksörü, pektoralis majör',duyu:'Ön kolun lateral yüzü',lez:'Muskulokutanöz sinir ve median sinirin lateral kökü tutulur: dirsek fleksiyonu, ön kol pronasyonu ve el bileği fleksiyonu zayıflar. Elin intrinsik kasları korunur.'},
 km:{oz:'Alt trunkusun ön divizyonunun devamıdır; aksiller arterin medialindedir.',kas:'Elin bütün intrinsik kasları, parmakların derin fleksörleri, el bileğinin ulnar fleksörü',duyu:'Kolun, ön kolun ve elin medial yüzü',lez:'Ulnar sinir ve median sinirin medial kökü tutulur: el içi kasların hepsi zayıflar, pençe el gelişir; medial yüzde duyu kaybı olur.'},
 ax:{oz:'Posterior kordun dalı. Humerusun cerrahi boynunu arkadan dolanır.',kas:'Deltoid, teres minör',duyu:'Omuz dış yüzünde madalya büyüklüğünde alan (deltoid üstü)',lez:'Omuz abdüksiyonu zayıflar, deltoid erir ve omuz düzleşir; deltoid üstünde duyu azalır.',neden:'Omuz çıkığı, humerus cerrahi boyun kırığı.'},
 rad:{oz:'Posterior kordun devamı; pleksusun en kalın dalı. Humerusun arkasındaki olukta seyreder.',kas:'Triseps, brakioradialis, el bileği ve parmak ekstansörleri, supinator',duyu:'Kolun ve ön kolun arka yüzü, el sırtının radial yarısı',lez:'Düşük el: el bileği ve parmaklar kaldırılamaz. Lezyon koltuk altındaysa triseps de tutulur.',neden:'Humerus cisim kırığı, kolun dışarıdan uzun süre basıda kalması (cumartesi gecesi felci), koltuk değneği.'},
 mk:{oz:'Lateral kordun dalı. Korakobrakialisi delip geçer.',kas:'Biseps, brakialis, korakobrakialis',duyu:'Ön kolun lateral yüzü (ön kolun lateral deri siniri olarak sonlanır)',lez:'Dirsek fleksiyonu ve supinasyon zayıflar, biseps refleksi azalır; ön kolun lateralinde duyu kaybı olur.',neden:'Tek başına tutulumu seyrektir: omuz cerrahisi, ağır yük taşıma.'},
 med:{oz:'Lateral ve medial korddan gelen iki kökün birleşmesiyle oluşur; iki kök ile ulnar ve muskulokutanöz sinir birlikte M harfini çizer.',kas:'Ön kol pronatorları, el bileği ve parmak fleksörlerinin çoğu, tenar kaslar, ilk iki lumbrikal',duyu:'Avuç içinin radial bölümü ve ilk üç buçuk parmak',lez:'Üst düzey lezyonda yumruk yapmak istenince işaret ve orta parmak bükülmez (yemin eli); başparmak karşıya getirilemez, tenar erir.',neden:'En sık el bileğinde sıkışır (karpal tünel sendromu); suprakondiler humerus kırığı.'},
 uln:{oz:'Medial kordun devamı. Dirsekte medial epikondilin arkasından geçer.',kas:'El bileğinin ulnar fleksörü, yüzük ve küçük parmağın derin fleksörü, interosseöz kaslar, hipotenar kaslar, adduktor pollisis',duyu:'Elin ulnar kenarı, küçük parmak ve yüzük parmağının yarısı',lez:'Pençe el (yüzük ve küçük parmakta), parmakları açıp kapama zayıflar, Froment belirtisi pozitifleşir, interosseöz aralıklar çöker.',neden:'Dirsekte kubital tünel, medial epikondil kırığı; el bileğinde Guyon kanalı.'},
 dsc:{oz:'C5 kökünden, daha pleksus kurulmadan ayrılır.',kas:'Romboid kaslar, levator skapula',duyu:'Yok (motor sinir)',lez:'Skapulanın medial kenarı hafifçe açılır, skapulayı geri çekme zayıflar.',ipucu:'Bu kas çalışmıyorsa lezyon kök düzeyindedir; yer belirlemede işe yarar.'},
 lt:{oz:'C5, C6 ve C7 köklerinden çıkar; göğüs duvarında yüzeysel ve uzun bir yol izler.',kas:'Serratus anterior',duyu:'Yok (motor sinir)',lez:'Kanat skapula: hasta duvarı iterken skapulanın medial kenarı kalkar; kolu baş üstüne kaldırmak güçleşir.',neden:'Koltuk altı ve meme cerrahisi, ağır sırt çantası, doğrudan darbe.',ipucu:'Serratus anterior çalışmıyorsa lezyon kök düzeyindedir.'},
 ssc:{oz:'Üst trunkustan çıkar; skapula çentiğinden geçer.',kas:'Supraspinatus, infraspinatus',duyu:'Omuz eklemi kapsülü (deri duyusu yok)',lez:'Abdüksiyonun başlatılması ve dış rotasyon zayıflar; skapula üstü ve altı çukurlarda erime olur.',neden:'Skapula çentiğinde sıkışma, baş üstü spor (voleybol), gangliyon kisti.'},
 sbk:{oz:'Üst trunkustan çıkan ince dal.',kas:'Subklavius',duyu:'Yok',lez:'Klinik olarak belirgin bulgu vermez.'},
 lp:{oz:'Lateral korddan çıkar.',kas:'Pektoralis majör (ağırlıkla klaviküler baş)',duyu:'Yok',lez:'Kolun öne addüksiyonu zayıflar.'},
 pm:{oz:'Medial korddan çıkar; pektoralis minörü deler.',kas:'Pektoralis minör, pektoralis majörün sternokostal başı',duyu:'Yok',lez:'Kolun addüksiyonu ve iç rotasyonu zayıflar.'},
 mbc:{oz:'Medial kordun deri dalı.',kas:'Yok (duyu siniri)',duyu:'Kolun medial yüzü',lez:'Kolun iç yüzünde duyu kaybı.'},
 mabc:{oz:'Medial kordun deri dalı.',kas:'Yok (duyu siniri)',duyu:'Ön kolun medial yüzü',lez:'Ön kolun iç yüzünde duyu kaybı.',ipucu:'Ulnar sinir lezyonunda bu alan korunur; ön kolun medialinde duyu kaybı varsa lezyon medial kord ya da daha yukarıdadır.'},
 usub:{oz:'Posterior kordun dalı.',kas:'Subskapularis',duyu:'Yok',lez:'Omuz iç rotasyonu zayıflar.'},
 td:{oz:'Posterior kordun dalı; iki subskapular sinirin arasından çıkar.',kas:'Latissimus dorsi',duyu:'Yok',lez:'Kolun geriye ve içe çekilmesi zayıflar (tırmanma, koltuk değneğiyle yürüme).',neden:'Koltuk altı cerrahisi.'},
 lsub:{oz:'Posterior kordun dalı.',kas:'Subskapularis (alt bölümü), teres majör',duyu:'Yok',lez:'Omuz iç rotasyonu ve addüksiyonu zayıflar.'}};
export const DIVIZYON={on:'Ön divizyonlar fleksör kompartmanlara gider.',arka:'Arka divizyonlar ekstansör kompartmanlara gider; üçü birleşip posterior kordu yapar.',ortak:'Divizyonlar klavikulanın arkasındadır ve dal vermez. Tek başlarına yaralanmaları klinikte ayırt edilmez; lezyon trunkus ya da kord düzeyinde tanımlanır.'};

// Anlatım: t ekranda görünen metin; oku seslendirilen metin (yoksa t). sira: [metinde geçen sözcük, o anda yanan parçalar]
export const ANLATIM=[
 {id:'giris',ad:'Genel bakış',t:'Brakiyal pleksus, kolun bütün motor ve duyu sinirlerini veren ağdır. Boyundan koltuk altına uzanır ve beş basamakta kurulur: kökler, trunkuslar, divizyonlar, kordlar ve terminal dallar.',
  sira:[['kökler',['@kok']],['trunkuslar',['@trunkus']],['divizyonlar',['@divizyon']],['kordlar',['@kord']],['terminal',['@dal']]],hepsi:true},
 {id:'kokler',ad:'Kökler',t:'Beş kök vardır: C5, C6, C7, C8 ve T1. Bunlar spinal sinirlerin ön dallarıdır; ön ve orta skalen kasların arasından çıkar. Daha kök düzeyinde iki sinir ayrılır: C5 kökünden dorsal skapular sinir, C5, C6 ve C7 köklerinden uzun torasik sinir.',
  oku:'Beş kök vardır: C beş, C altı, C yedi, C sekiz ve T bir. Bunlar spinal sinirlerin ön dallarıdır; ön ve orta skalen kasların arasından çıkar. Daha kök düzeyinde iki sinir ayrılır: C beş kökünden dorsal skapular sinir; C beş, C altı ve C yedi köklerinden uzun torasik sinir.',
  sira:[['C5',['c5']],['C6',['c6']],['C7',['c7']],['C8',['c8']],['T1',['t1']],['dorsal skapular',['dsc']],['uzun torasik',['lt']]]},
 {id:'trunkus',ad:'Trunkuslar',t:'Kökler üç trunkusta birleşir. C5 ve C6 üst trunkusu, C7 tek başına orta trunkusu, C8 ve T1 alt trunkusu yapar. Üst trunkustan supraskapular sinir ve subklavius siniri çıkar.',
  oku:'Kökler üç trunkusta birleşir. C beş ve C altı üst trunkusu, C yedi tek başına orta trunkusu, C sekiz ve T bir alt trunkusu yapar. Üst trunkustan supraskapular sinir ve subklavius siniri çıkar.',
  sira:[['üst trunkusu',['ts']],['orta trunkusu',['tm']],['alt trunkusu',['ti']],['supraskapular',['ssc']],['subklavius',['sbk']]]},
 {id:'divizyon',ad:'Divizyonlar',t:'Her trunkus klavikulanın arkasında ön ve arka divizyona ayrılır. Kural basittir: ön divizyonlar fleksör kompartmanlara, arka divizyonlar ekstansör kompartmanlara gider. Divizyonlardan dal çıkmaz.',
  sira:[['ön divizyonlar',['sa','ma','ia']],['arka divizyonlar',['sp','mp','ip']]]},
 {id:'kord',ad:'Kordlar',t:'Divizyonlar aksiller arterin çevresinde üç kord oluşturur; kordlar adlarını artere göre konumlarından alır. Üst ve orta trunkusun ön divizyonları lateral kordu, alt trunkusun ön divizyonu medial kordu, üç arka divizyonun hepsi posterior kordu yapar.',
  sira:[['lateral kordu',['kl']],['medial kordu',['km']],['posterior kordu',['kp']]]},
 {id:'arka',ad:'Posterior kordun dalları',t:'Posterior kord iki büyük sinirle biter. Aksiller sinir deltoidi ve teres minörü, radial sinir ise kolun ve ön kolun bütün ekstansörlerini çalıştırır. Posterior kord yolda üst ve alt subskapular sinirler ile torakodorsal siniri verir.',
  sira:[['Aksiller',['ax']],['radial',['rad']],['subskapular',['usub','lsub']],['torakodorsal',['td']]],odak:['kp','sp','mp','ip']},
 {id:'on',ad:'Lateral ve medial kordun dalları',t:'Lateral kord muskulokutanöz siniri ve median sinirin lateral kökünü verir. Medial kord ulnar siniri ve median sinirin medial kökünü verir. İki kökün birleşmesiyle median sinir oluşur; bu üç sinir birlikte M harfini çizer.',
  sira:[['muskulokutanöz',['mk']],['lateral kökünü',['medl']],['ulnar',['uln']],['medial kökünü',['medm']],['birleşmesiyle',['med']]],odak:['kl','km']},
 {id:'yan',ad:'Kalan yan dallar',t:'Kalan yan dallar şunlardır: lateral korddan lateral pektoral sinir; medial korddan medial pektoral sinir ile kolun ve ön kolun medial deri sinirleri.',
  sira:[['lateral pektoral',['lp']],['medial pektoral',['pm']],['medial deri',['mbc','mabc']]],odak:['kl','km']},
 {id:'klinik',ad:'İki klasik tablo',t:'Klinikte iki tablo akılda kalmalı. Üst trunkus yaralanması, yani Erb felci: omuz abdüksiyonu, dış rotasyon ve dirsek fleksiyonu kaybolur; kol garson bahşişi pozisyonunda durur. Alt trunkus yaralanması, yani Klumpke felci: elin küçük kasları tutulur, pençe el gelişir. Şimdi şemada bir yere dokun ve lezyonu kendin dene.',
  sira:[['Üst trunkus',['!ts']],['Alt trunkus',['!ti']],['Şimdi',['!']]],hepsi:true}];
export const okunan=a=>a.oku||a.t;

// Sınama soruları: s soru, d doğru parça (grup kimliği), n açıklama
export const SORU=[
 {s:'Deltoidi çalıştıran siniri göster.',d:'ax',n:'N. axillaris, posterior kordun dalıdır; deltoid ve teres minörü çalıştırır.'},
 {s:'Düşük el hangi sinirin lezyonunda görülür?',d:'rad',n:'N. radialis el bileği ve parmak ekstansörlerini çalıştırır.'},
 {s:'Erb felcinde lezyon nerededir?',d:'ts',n:'Üst trunkus (C5–C6): omuz abdüksiyonu, dış rotasyon ve dirsek fleksiyonu kaybolur.'},
 {s:'Klumpke felcinde lezyon nerededir?',d:'ti',n:'Alt trunkus (C8–T1): elin küçük kasları tutulur.'},
 {s:'Kanat skapula hangi sinirin lezyonunda görülür?',d:'lt',n:'N. thoracicus longus serratus anterioru çalıştırır.'},
 {s:'Bisepsi çalıştıran siniri göster.',d:'mk',n:'N. musculocutaneus: biseps, brakialis, korakobrakialis.'},
 {s:'İki korddan kök alan siniri göster.',d:'med',n:'N. medianus lateral ve medial korddan birer kök alır.'},
 {s:'Froment belirtisi hangi sinirin lezyonunu gösterir?',d:'uln',n:'N. ulnaris adduktor pollisisi çalıştırır; kâğıdı tutmak için başparmak bükülür.'},
 {s:'Supraspinatus ve infraspinatusu çalıştıran siniri göster.',d:'ssc',n:'N. suprascapularis üst trunkustan çıkar.'},
 {s:'Latissimus dorsiyi çalıştıran siniri göster.',d:'td',n:'N. thoracodorsalis posterior kordun dalıdır.'},
 {s:'Bütün arka divizyonların birleştiği kordu göster.',d:'kp',n:'Posterior kord beş kökten de lif taşır.'},
 {s:'Romboid kasları çalıştıran siniri göster.',d:'dsc',n:'N. dorsalis scapulae doğrudan C5 kökünden çıkar.'},
 {s:'Tek bir kökün devamı olan trunkusu göster.',d:'tm',n:'Orta trunkus yalnız C7 kökünden oluşur.'},
 {s:'Humerus cerrahi boyun kırığında en çok hangi sinir yaralanır?',d:'ax',n:'N. axillaris cerrahi boynu arkadan dolanır.'}];
