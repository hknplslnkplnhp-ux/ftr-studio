// Konu çalışma kaydı: modüller, şikâyet girişleri, ayırıcı tanı masaları ve bütün konuların birleşimi. Saf veri.
// İçerik modül dosyalarında (data/konu-<modul>.js). Yazım kuralları docs/KONU-REHBERI.md.
// HEKİM KONTROLÜ BEKLİYOR: şikâyet dalları ve ayırıcı tanı masaları genel klinik bilgidir, tipik örüntüleri verir; tanı ölçütü değildir.
import {KONULAR as omurga} from './konu-omurga.js';import {KONULAR as ust} from './konu-ust.js';import {KONULAR as alt} from './konu-alt.js';
import {KONULAR as romatoloji} from './konu-romatoloji.js';import {KONULAR as noro} from './konu-noro.js';import {KONULAR as genel} from './konu-genel.js';

export const MODUL=[
 {id:'omurga',ad:'Omurga',acik:'Bel, boyun, kök ve omurilik'},
 {id:'ust',ad:'Üst ekstremite',acik:'Omuz, dirsek, el'},
 {id:'alt',ad:'Alt ekstremite',acik:'Kalça, diz, ayak'},
 {id:'romatoloji',ad:'Romatoloji',acik:'Artritler, bağ dokusu, vaskülit'},
 {id:'noro',ad:'Nörolojik rehabilitasyon',acik:'İnme, omurilik, tonus, sinir'},
 {id:'genel',ad:'Servis ve genel rehabilitasyon',acik:'Yatan hasta, kemik, komplikasyon'}];
export const MODULAD=Object.fromEntries(MODUL.map(m=>[m.id,m.ad]));

// Triyaj sınıfı tek yerden ayarlanır (modül dosyalarındaki p yazarın ilk tahminidir). Her şey P1 olursa triyaj anlamını yitirir:
// P1 = sık görülen ya da atlanması tehlikeli çekirdek, P2 = iyi bil, P3 = tanı, P4 = gerekince araştır. HEKİM KONTROLÜ BEKLİYOR.
const SINIF={1:'bel_mekanik lomber_radikulopati kauda_ekuina servikal_radikulopati servikal_miyelopati spondilodiskit subakromiyal karpal_tunel gonartroz romatoid_artrit aksiyel_spa septik_artrit inme spastisite omurilik_yaralanmasi otonom_disrefleksi gbs dvt osteoporoz basi_yarasi',
 2:'spinal_stenoz vertebra_kirigi adeziv_kapsulit lateral_epikondilit kbas koksartroz meniskus patellofemoral trokanterik_agri plantar_fasiit ayak_burkulma fibromiyalji miyofasiyal_agri gut psoriatik_artrit pmr dusuk_ayak serebral_palsi norojen_mesane protez_rehab',
 3:'dequervain tetik_parmak asil_tendinopati skolyoz gpa sle sjogren behcet parkinson ms brakiyal_pleksus lenfodem amputasyon heterotopik_ossifikasyon',4:''};
const P=Object.fromEntries(Object.entries(SINIF).flatMap(([p,l])=>l.split(' ').filter(Boolean).map(id=>[id,+p])));
export const LISTE=[...omurga,...ust,...alt,...romatoloji,...noro,...genel].map(k=>P[k.id]?{...k,p:P[k.id]}:k);
export const KONU=Object.fromEntries(LISTE.map(k=>[k.id,k]));

// Hasta tanıyla değil şikâyetle gelir. Her dal: yer ya da örüntü → düşünülecek konular (soldan sağa olasılık/öncelik sırası).
// ilk: bu şikâyette her hastaya sorulacak güvenlik sorusu.
export const SIKAYET=[
 {id:'bel_agrisi',ad:'Belim ağrıyor',bolge:'lomber',ilk:'İdrar, gaita, eyer bölgesinde uyuşma? Ateş, kilo kaybı, kanser öyküsü, travma?',dal:[
  {ad:'Hareketle artan, dinlenince azalan',konu:['bel_mekanik','miyofasiyal_agri']},
  {ad:'Sabah tutuk, hareketle açılan, genç hasta',konu:['aksiyel_spa']},
  {ad:'Yürüyünce bacaklara vuran, oturunca geçen',konu:['spinal_stenoz']},
  {ad:'Yaşlı hastada ani başlayan, öksürmekle artan',konu:['vertebra_kirigi','osteoporoz']},
  {ad:'Ateş, gece ağrısı, dinlenmeyle geçmeyen',konu:['spondilodiskit']},
  {ad:'Ergende omuz ve bel asimetrisi, öne eğilince kambur',konu:['skolyoz']},
  {ad:'İdrar yakınması ya da iki bacakta güçsüzlük',konu:['kauda_ekuina']}]},
 {id:'bacaga_yayilan',ad:'Ağrı bacağıma vuruyor',bolge:'lomber',ilk:'Ağrı dizin altına iniyor mu? Güçsüzlük, uyuşma, idrar yakınması?',dal:[
  {ad:'Dizin altına inen, dermatomal',konu:['lomber_radikulopati']},
  {ad:'İki bacakta, yürümekle',konu:['spinal_stenoz','kauda_ekuina']},
  {ad:'Uyluk dış yanında, dizi geçmeyen',konu:['trokanterik_agri','koksartroz']},
  {ad:'Ayağını kaldıramıyor',konu:['dusuk_ayak','lomber_radikulopati']}]},
 {id:'boyun_agrisi',ad:'Boynum ağrıyor',bolge:'servikal',ilk:'Kola yayılım, elde beceriksizlik, yürüme dengesizliği? Travma?',dal:[
  {ad:'Kola yayılan, dermatomal',konu:['servikal_radikulopati']},
  {ad:'Ellerde beceriksizlik, dengesiz yürüme',konu:['servikal_miyelopati']},
  {ad:'Sırt ve omuza yayılan, tetik noktalı',konu:['miyofasiyal_agri']},
  {ad:'Yaygın ağrı, yorgunluk, uyku bozukluğu',konu:['fibromiyalji']}]},
 {id:'kola_yayilan',ad:'Ağrı koluma vuruyor',bolge:'servikal',ilk:'Boyun hareketiyle mi, omuz hareketiyle mi artıyor?',dal:[
  {ad:'Boyun hareketiyle, parmaklara uyuşma',konu:['servikal_radikulopati']},
  {ad:'Omuz hareketiyle, dirseği geçmeyen',konu:['subakromiyal','adeziv_kapsulit']},
  {ad:'Travma sonrası kolda güçsüzlük',konu:['brakiyal_pleksus']}]},
 {id:'omuz_agrisi',ad:'Omzum ağrıyor',bolge:'omuz',ilk:'Pasif hareket açık mı? Travma, ateş, göğüs ağrısı?',dal:[
  {ad:'Ağrılı ark, pasif hareket açık',konu:['subakromiyal']},
  {ad:'Her yönde kısıtlı, pasif de kısıtlı',konu:['adeziv_kapsulit']},
  {ad:'İki omuz ve kalça kuşağı, sabah tutukluğu, ileri yaş',konu:['pmr']},
  {ad:'İnmeli hastada',konu:['inme','kbas']}]},
 {id:'dirsek_el_agrisi',ad:'Dirseğim ya da elim ağrıyor',bolge:'el',ilk:'Ağrının yerini tek parmakla göster. Şişlik, renk değişikliği?',dal:[
  {ad:'Dirsek dış yanı, kavramayla',konu:['lateral_epikondilit']},
  {ad:'El bileği başparmak tarafı',konu:['dequervain']},
  {ad:'Parmak takılıyor',konu:['tetik_parmak']},
  {ad:'Travma ya da alçı sonrası yanıcı ağrı, şişlik, renk değişikliği',konu:['kbas']},
  {ad:'Küçük eklemlerde simetrik şişlik',konu:['romatoid_artrit','psoriatik_artrit']}]},
 {id:'elde_uyusma',ad:'Elim uyuşuyor',bolge:'el',ilk:'Hangi parmaklar? Gece uyandırıyor mu? Boyun ağrısı var mı?',dal:[
  {ad:'İlk üç parmak, gece',konu:['karpal_tunel']},
  {ad:'Boyundan gelen, dermatomal',konu:['servikal_radikulopati']},
  {ad:'İki elde, beceriksizlikle',konu:['servikal_miyelopati']}]},
 {id:'kalca_agrisi',ad:'Kalçam ağrıyor',bolge:'kalca',ilk:'Ağrıyı göster: kasık mı, yan mı, arka mı? Düşme oldu mu?',dal:[
  {ad:'Kasık (ön)',konu:['koksartroz']},
  {ad:'Yan (trokanter üstü)',konu:['trokanterik_agri']},
  {ad:'Arka (gluteal)',konu:['aksiyel_spa','lomber_radikulopati','bel_mekanik']},
  {ad:'Protez sonrası',konu:['protez_rehab']}]},
 {id:'diz_agrisi',ad:'Dizim ağrıyor',bolge:'diz',ilk:'Şişlik, kilitlenme, boşalma? Ateş, sıcak eklem?',dal:[
  {ad:'Yüklenmeyle, ileri yaş',konu:['gonartroz']},
  {ad:'Dönme sonrası, kilitlenme ya da takılma',konu:['meniskus']},
  {ad:'Diz önü, merdiven ve çömelmeyle, genç',konu:['patellofemoral']},
  {ad:'Sıcak, şiş, ani',konu:['septik_artrit','gut']}]},
 {id:'ayak_agrisi',ad:'Ayağım ya da topuğum ağrıyor',bolge:'ayak',ilk:'Travma var mı, basabiliyor mu? Ağrı sabah ilk adımda mı?',dal:[
  {ad:'Topuk altı, sabah ilk adımlar',konu:['plantar_fasiit']},
  {ad:'Topuk arkası, tendon üstü',konu:['asil_tendinopati']},
  {ad:'Burkulma sonrası dış malleol',konu:['ayak_burkulma']},
  {ad:'Başparmak kökü, ani, kızarık',konu:['gut']}]},
 {id:'coklu_eklem',ad:'Birçok eklemim ağrıyor, şişiyor',ilk:'Sabah tutukluğu ne kadar sürüyor? Döküntü, ağız yarası, göz, idrar yakınması?',dal:[
  {ad:'El küçük eklemleri, simetrik',konu:['romatoid_artrit']},
  {ad:'Sedef, tırnak, daktilit',konu:['psoriatik_artrit']},
  {ad:'Döküntü, güneş duyarlılığı, çok sistem',konu:['sle']},
  {ad:'Ağız ve göz kuruluğu',konu:['sjogren']},
  {ad:'Ağız yarası, göz, damar',konu:['behcet']},
  {ad:'Sinüs, akciğer, böbrek',konu:['gpa']}]},
 {id:'tek_eklem_sis',ad:'Tek eklemim şişti, sıcak',ilk:'Ateş var mı? Aksi kanıtlanana dek septik artrit.',dal:[
  {ad:'Ateş, hareket ettiremiyor',konu:['septik_artrit']},
  {ad:'Başparmak, ayak bileği, diz; tekrarlayan atak',konu:['gut']},
  {ad:'Travma sonrası',konu:['meniskus','ayak_burkulma']}]},
 {id:'yaygin_agri',ad:'Her yerim ağrıyor',ilk:'Uyku, yorgunluk, duygudurum? Kilo kaybı, ateş, güçsüzlük?',dal:[
  {ad:'Uzun süredir, yorgunluk ve uyku bozukluğuyla',konu:['fibromiyalji']},
  {ad:'Bölgesel, tetik noktalı',konu:['miyofasiyal_agri']},
  {ad:'İleri yaş, omuz ve kalça kuşağı',konu:['pmr']},
  {ad:'Kemik ağrısı, kırık öyküsü',konu:['osteoporoz']}]},
 {id:'sabah_tutuklugu',ad:'Sabahları tutuğum',ilk:'Ne kadar sürüyor, hareketle açılıyor mu?',dal:[
  {ad:'Bel ve kalçada, genç',konu:['aksiyel_spa']},
  {ad:'Ellerde, uzun süren',konu:['romatoid_artrit']},
  {ad:'Kısa süren, yüklenmeyle ağrı',konu:['gonartroz','koksartroz']},
  {ad:'Omuz ve kalça kuşağı, ileri yaş',konu:['pmr']}]},
 {id:'gucsuzluk',ad:'Güçsüzlük var',ilk:'Ne kadar hızlı gelişti? Nefes, yutma, idrar? Tek taraf mı, iki taraf mı?',dal:[
  {ad:'Günler içinde yukarı ilerleyen, simetrik',konu:['gbs']},
  {ad:'Ani, tek taraf',konu:['inme']},
  {ad:'Travma sonrası, seviye veren',konu:['omurilik_yaralanmasi']},
  {ad:'Ayak düşüyor',konu:['dusuk_ayak']},
  {ad:'Ataklarla, genç erişkin',konu:['ms']},
  {ad:'Sistemik hastalıkla, asimetrik ve ağrılı',konu:['gpa']}]},
 {id:'yurume_bozuklugu',ad:'Yürümesi bozuldu',ilk:'Ne zamandır? Düşme var mı? İdrar, el becerisi?',dal:[
  {ad:'Küçük adım, donma, tremor',konu:['parkinson']},
  {ad:'Spastik, dengesiz',konu:['servikal_miyelopati','ms','inme']},
  {ad:'Ayak sürüyor',konu:['dusuk_ayak']},
  {ad:'Çocukta, doğumdan beri',konu:['serebral_palsi']},
  {ad:'Ampute ya da protezli',konu:['amputasyon','protez_rehab']}]},
 {id:'kas_sertligi',ad:'Kasları sert, kolu bacağı açılmıyor',ilk:'Direnç hızla değişiyor mu? Yeni mi arttı (enfeksiyon, yara, kabızlık)?',dal:[
  {ad:'Hıza bağlı direnç',konu:['spastisite']},
  {ad:'Her hızda eşit direnç',konu:['parkinson']},
  {ad:'Eklem çevresinde sıcaklık, hareket kaybı',konu:['heterotopik_ossifikasyon']}]},
 {id:'idrar_sorunu',ad:'İdrarını yapamıyor ya da kaçırıyor',ilk:'Yeni mi? Bel ağrısı, eyer uyuşması, bacak güçsüzlüğü?',dal:[
  {ad:'Bel ağrısıyla yeni başlayan',konu:['kauda_ekuina']},
  {ad:'Omurilik yaralanması, MS, inme',konu:['norojen_mesane']},
  {ad:'T6 üstü yaralanmada baş ağrısı, terleme',konu:['otonom_disrefleksi']}]},
 {id:'bacak_sisligi',ad:'Bacağı ya da kolu şiş',ilk:'Tek taraf mı? Ağrı, sıcaklık, nefes darlığı?',dal:[
  {ad:'Tek bacak, ağrılı, yatan hasta',konu:['dvt']},
  {ad:'Kanser cerrahisi sonrası, yavaş',konu:['lenfodem']},
  {ad:'Travma sonrası, yanıcı ağrıyla',konu:['kbas']},
  {ad:'Eklem çevresinde, hareket kaybıyla',konu:['heterotopik_ossifikasyon']}]},
 {id:'yatan_hasta',ad:'Serviste yatan hastam',ilk:'Bugün cilde, bacaklara, idrar çıkışına ve tansiyona baktın mı?',dal:[
  {ad:'Ciltte kızarıklık, yara',konu:['basi_yarasi']},
  {ad:'Bacakta şişlik, nefes darlığı',konu:['dvt']},
  {ad:'Mesane ve barsak',konu:['norojen_mesane']},
  {ad:'Ani baş ağrısı, hipertansiyon (T6 üstü)',konu:['otonom_disrefleksi']},
  {ad:'Artan tonus',konu:['spastisite']},
  {ad:'Eklemde yeni kısıtlılık',konu:['heterotopik_ossifikasyon']}]}];

// Ayırıcı tanı masaları: karıştırılanlar yan yana. sutun: karşılaştırılanlar; satir: [özellik, sütun sırasıyla değerler].
// konu: ilgili konu kimlikleri (plan ve konu sayfası bağlantısı için).
export const KARSI=[
 {id:'kok',ad:'L4, L5, S1 radikülopati',hedef:'Sinir kökü lokalizasyonu',konu:['lomber_radikulopati','dusuk_ayak'],sutun:['L4','L5','S1'],satir:[
  ['Ağrı ve duyu','Uyluk önü, bacak iç yüzü, iç malleol','Bacak dış yüzü, ayak sırtı, başparmak','Baldır arkası, ayak dış kenarı, taban'],
  ['Güçsüzlük','Diz ekstansiyonu (kuadriseps)','Başparmak ve ayak bileği dorsifleksiyonu, kalça abdüksiyonu','Ayak bileği plantar fleksiyonu'],
  ['Refleks','Patella azalır','Belirgin refleks kaybı yok','Aşil azalır'],
  ['Yürütünce','Çömelip kalkmakta zorlanır','Topuk üzerinde yürüyemez','Parmak ucunda yürüyemez'],
  ['En sık disk düzeyi','L3–L4','L4–L5','L5–S1']]},
 {id:'rad_miy',ad:'Radikülopati mi, miyelopati mi?',hedef:'Kök ile omuriliği ayırmak',konu:['servikal_radikulopati','servikal_miyelopati'],sutun:['Radikülopati','Miyelopati'],satir:[
  ['Lezyon','Sinir kökü, alt motor nöron','Omurilik, üst motor nöron'],
  ['Ağrı','Kola yayılan dermatomal ağrı belirgin','Ağrı silik olabilir, yakınma beceriksizlik'],
  ['Refleks','İlgili kökte azalır','Lezyonun altında artar; Hoffmann, Babinski'],
  ['El','Tek kök miyotomunda zayıflık','İnce beceri bozulur, düğme ilikleyemez'],
  ['Yürüme','Normal','Geniş tabanlı, spastik, dengesiz'],
  ['Yaklaşım','Çoğu konservatif düzelir','Cerrahi değerlendirme gerekir']]},
 {id:'mek_inf',ad:'Mekanik mi, inflamatuvar mı?',hedef:'Bel ağrısında anamnezle ayrım',konu:['bel_mekanik','aksiyel_spa'],sutun:['Mekanik','İnflamatuvar'],satir:[
  ['Başlangıç','Her yaş, çoğu kez tetikleyen bir olay','Genç erişkin, sinsi'],
  ['Sabah tutukluğu','Kısa','Uzun süren'],
  ['Hareketle','Artar','Azalır'],
  ['Dinlenmeyle','Azalır','Düzelmez, artabilir'],
  ['Gece','Pozisyon değiştirince','Gecenin ikinci yarısında uyandırır'],
  ['Eşlik eden','Yok','Üveit, entezit, sedef, barsak hastalığı']]},
 {id:'efuzyon',ad:'Efüzyon, sinovit, bursit',hedef:'Şişliğin kaynağı',konu:['gonartroz','romatoid_artrit','septik_artrit'],sutun:['Efüzyon','Sinovit','Bursit'],satir:[
  ['Nedir','Eklem boşluğunda sıvı','Sinovyal zarın kalınlaşması','Eklem dışındaki bursanın şişmesi'],
  ['Elle','Fluktuasyon, balotman','Hamur kıvamında, süngerimsi','Sınırlı, yüzeyel fluktuasyon'],
  ['Yeri','Eklem boşluğunun tümü','Eklem çizgisi boyunca yaygın','Yalnız bursanın üstü'],
  ['Eklem hareketi','Dolgunlukla kısıtlanır','Her yönde ağrılı ve tutuk','Çoğu kez korunur'],
  ['Ultrason','Basınca yer değiştiren anekoik sıvı','Basınca yer değiştirmeyen doku, Doppler sinyali','Eklem dışında sıvı kesesi'],
  ['Düşündürür','Travma, osteoartrit, kristal, enfeksiyon','İnflamatuvar artrit','Sürtünme, travma, enfeksiyon']]},
 {id:'omuz',ad:'Rotator manşet mi, donuk omuz mu?',hedef:'Omuz muayenesi',konu:['subakromiyal','adeziv_kapsulit'],sutun:['Rotator manşet','Adeziv kapsülit'],satir:[
  ['Aktif hareket','Ağrılı arkla kısıtlı','Her yönde kısıtlı'],
  ['Pasif hareket','Korunur','Aktifle aynı ölçüde kısıtlı, en çok dış rotasyon'],
  ['Güç','Ağrı ya da yırtıkla zayıf olabilir','Açıklık içinde korunur'],
  ['Risk','Baş üstü iş, ileri yaş','Diyabet, tiroid hastalığı, immobilizasyon'],
  ['Seyir','Yüklenmeyle dalgalanır','Ağrılı, donuk, çözülme evreleri']]},
 {id:'kalca_test',ad:'FADIR, FABER, FAIR',hedef:'Kalça ağrısının kaynağı',konu:['koksartroz','trokanterik_agri'],sutun:['FADIR','FABER','FAIR'],satir:[
  ['Hareket','Fleksiyon, adduksiyon, iç rotasyon (sırtüstü)','Fleksiyon, abduksiyon, dış rotasyon','Yan yatarken fleksiyon, adduksiyon, iç rotasyon'],
  ['Ağrı yeri','Kasık','Kasık ya da arka','Gluteal, bacağa yayılabilir'],
  ['Düşündürür','Eklem içi: femoroasetabular sıkışma, labrum','Kasıkta ise kalça eklemi, arkada ise sakroiliak','Piriformis, derin gluteal sendrom']]},
 {id:'tonus',ad:'Spastisite, rijidite, kontraktür',hedef:'Kas tonusu muayenesi',konu:['spastisite','parkinson','inme'],sutun:['Spastisite','Rijidite','Kontraktür'],satir:[
  ['Hıza bağlılık','Var: hızlı germede artar','Yok','Yok'],
  ['Direnç','Başta artar, sonra çözülür (çakı)','Açıklık boyunca eşit (kurşun boru), dişli çark','Hareket sonunda sert mekanik son'],
  ['Refleks','Artmış, klonus','Normal','Değişmez'],
  ['Kaynak','Üst motor nöron (piramidal)','Bazal gangliyon (ekstrapiramidal)','Kas, tendon, kapsül kısalması'],
  ['Yavaş germeyle','Açılır','Aynı kalır','Açılmaz'],
  ['Yaklaşım','Germe, pozisyon, antispastik, botulinum toksini','Dopaminerjik tedavi, egzersiz','Seri alçı, ortez, cerrahi']]},
 {id:'ra_oa',ad:'Romatoid artrit mi, osteoartrit mi?',hedef:'Eklem tutulum örüntüsü',konu:['romatoid_artrit','gonartroz'],sutun:['Romatoid artrit','Osteoartrit'],satir:[
  ['Elde eklemler','MKF, PİF, el bileği; simetrik','DİF, PİF, başparmak kökü'],
  ['Sabah tutukluğu','Uzun','Kısa'],
  ['Şişlik','Yumuşak, sıcak (sinovit)','Sert, kemik (Heberden, Bouchard)'],
  ['Ağrı','Dinlenmede ve sabah','Yüklenmeyle, gün sonunda'],
  ['Kan','Akut faz yüksek, RF ya da anti-CCP','Olağan'],
  ['Grafi','Eklem çevresi osteopeni, erozyon','Osteofit, asimetrik daralma, subkondral skleroz']]},
 {id:'ayak_dusuk',ad:'Düşük ayak: peroneal sinir mi, L5 kökü mü?',hedef:'Periferik sinir ile kökü ayırmak',konu:['dusuk_ayak','lomber_radikulopati'],sutun:['Peroneal nöropati','L5 radikülopati'],satir:[
  ['Ayak inversiyonu','Korunur','Zayıf (tibialis posterior)'],
  ['Kalça abdüksiyonu','Korunur','Zayıf olabilir'],
  ['Bel ağrısı','Yok','Sık'],
  ['Duyu','Ayak sırtı, bacak dış-alt yüzü','Bacak dış yüzü, başparmak'],
  ['Fibula başında Tinel','Olabilir','Yok'],
  ['Öykü','Bacak bacak üstüne atma, alçı, hızlı kilo kaybı','Disk hernisi, bacağa vuran ağrı']]},
 {id:'anca',ad:'GPA, MPA, EGPA',hedef:'ANCA ilişkili vaskülitler',konu:['gpa'],sutun:['GPA (Wegener)','Mikroskopik polianjiit','EGPA'],satir:[
  ['Yıkıcı üst solunum yolu tutulumu','Karakteristik','Tipik değil','Tipik değil'],
  ['Astım ve eozinofili','Tipik değil','Tipik değil','Karakteristik'],
  ['Glomerülonefrit','Sık','Sık','Olabilir'],
  ['Antikor','PR3-ANCA','MPO-ANCA','MPO-ANCA olabilir'],
  ['Granülom','Var','Tipik olarak yok','Var']]}];
export const KARSIAD=Object.fromEntries(KARSI.map(g=>[g.id,g]));
