// Sağ dirsek 3B modeli (js/atlas3b.js). Kemik/kas: BodyParts3D (tools/modeller/dirsek.mjs). Şematik yapıların yer işaretleri
// kemik STL'lerinden ölçüldü (19.12.2026): iç epikondil (-178,-64,1059), dış epikondil (-242,-57,1064), olekranon ucu, koronoid,
// radius başı (-232,-68,1042), bikipital tüberozite (-236,-88,1010), distal ulna (-240,-110,823). Kol anatomik pozisyonda (supinasyon).
// mm: x hastanın soluna + (iç yan = x büyük), y arkaya +, z yukarı +.
const L='ligament';
const LAT=[-241,-60,1063,'kok'],MED=[-179,-63,1059,'kok'];
export const MODEL={not:'Bağlar, ulnar sinir, ortak ekstansör/fleksör tendonları ve distal biseps tendonu şematiktir.',ad:'Etkileşimli dirsek anatomisi',dosya:'dirsek',merkez:[-210,-66,1045],odak:[-210,-66,1045],uzak:6.2,ilk:'on',
 bak:{on:[.05,.1,1],yan:[-1,.12,.25],ic:[1,.12,.25],arka:[0,.18,-1],ust:[.05,1,.35],mek:[-.75,.25,.7],arkaic:[.85,.18,-.55],onic:[.6,.2,.8]},
 seg:{onkol:{pivot:[-210,-62,1048]},radius_s:{pivot:[-232,-68,1040],ebeveyn:'onkol'}},
 parca:{radius:'radius_s',ulna:'onkol',brakioradialis:'onkol',ekrl:'onkol',ekrb:'onkol',ekst_dig:'onkol',supinator:'onkol',ankoneus:'onkol',
  pronator_teres:'onkol',fkr:'onkol',palmaris:'onkol',fku:'onkol',fds:'onkol'},
 sema:[
  {key:'ucl',layer:L,tup:[[-181,-64,1055,'kok'],[-189,-68,1045,'kok'],[-198,-71,1035,'onkol']],r:3},
  {key:'lcl',layer:L,tup:[[-243,-59,1060,'kok'],[-245,-62,1048,'kok'],[-244,-65,1036,'onkol']],r:2.6},
  {key:'anular',layer:L,seg:'onkol',halka:[-231,-69,1034,12.5,2.6,360],don:[90,0,0]},
  {key:'n_ulnar',layer:'sinir',tup:[[-186,-42,1120,'kok'],[-182,-45,1085,'kok'],[-180,-49,1058,'kok'],[-188,-56,1030,'onkol'],[-196,-64,995,'onkol'],[-206,-78,950,'onkol']],r:2.6},
  {key:'ext_tendon',layer:'tendon',tup:[[-242,-62,1064,'kok'],[-246,-66,1046,'onkol'],[-248,-72,1022,'onkol']],r:4},
  {key:'flex_tendon',layer:'tendon',tup:[[-178,-66,1058,'kok'],[-183,-72,1038,'onkol'],[-190,-80,1015,'onkol']],r:4},
  {key:'biseps_tendon',layer:'tendon',tup:[[-214,-98,1075,'kok'],[-221,-95,1048,'onkol'],[-228,-90,1022,'radius_s'],[-233,-87,1011,'radius_s']],r:3.4}],
 eklem:{fl:{seg:'onkol',eksen:[-1,0,0]},val:{seg:'onkol',eksen:[0,1,0]},pro:{seg:'radius_s',eksen:[-.04,-.19,-.98]}},
 gizli:['brakialis','brakioradialis','ekrl','ekrb','ekst_dig','supinator','ankoneus','pronator_teres','fkr','palmaris','fku','fds','triseps_lat','triseps_uzun','triseps_med'],
 ankraj:{epikondil:LAT,tendon:'ext_tendon',kas:'ekrb',bag:'ucl',eklem:[-233,-67,1046,'onkol'],sinir:'n_ulnar',tunel:[-181,-50,1056,'kok'],biseps:'biseps_uzun',kanca:[-224,-93,1030,'onkol'],
  humerus:'humerus',radius:'radius',ulna:'ulna',ucl:'ucl',lcl:'lcl',anular:'anular'},
 ankrajTest:{
  golfcu:{epikondil:MED,tendon:'flex_tendon',kas:'fkr'},
  maudsley:{kas:'ekst_dig'},
  dirsek_varus:{bag:'lcl',eklem:[-195,-63,1043,'onkol']},
  hook:{tendon:'biseps_tendon'}},
 tur:{epikondil:'agri',kanca:'olcum',eklem:'sikisma',tunel:'sikisma',bag:'yuk',tendon:'yuk'},
 adlar:{ucl:'İç yan bağ (UCL)',lcl:'Dış yan bağ (LCL)',anular:'Anüler bağ',n_ulnar:'Ulnar sinir',ext_tendon:'Ortak ekstansör tendon',flex_tendon:'Ortak fleksör tendon',biseps_tendon:'Distal biseps tendonu'},
 poz:{
  cozen:[{fl:90,pro:70,b:'yan'},{fl:90,pro:70,b:'yan'},{fl:90,pro:70,b:'yan'}],
  mill:[{fl:70,pro:50,b:'yan'},{fl:70,pro:80,b:'yan'},{fl:5,pro:85,b:'yan'}],
  maudsley:[{fl:20,pro:80,b:'yan'},{fl:20,pro:80,b:'yan'},{fl:20,pro:80,b:'yan'}],
  golfcu:[{fl:20,b:'ic'},{fl:20,b:'ic'},{fl:20,b:'ic'}],
  dirsek_valgus:[{fl:25,b:'on'},{fl:25,val:6,b:'on'},{fl:25,val:11,b:'on'}],
  hareketli_valgus:[{fl:140,b:'ic'},{fl:140,val:6,b:'ic'},{fl:95,val:9,b:'ic'},{fl:30,val:5,b:'ic'}],
  dirsek_varus:[{fl:25,b:'on'},{fl:25,val:-6,b:'on'},{fl:25,val:-9,b:'on'}],
  kubital_tinel:[{fl:40,b:'arkaic'},{fl:40,b:'arkaic'},{fl:40,b:'arkaic'}],
  dirsek_fleksiyon:[{fl:135,b:'arkaic'},{fl:135,b:'arkaic'},{fl:135,b:'arkaic'}],
  hook:[{fl:90,pro:50,b:'onic'},{fl:90,b:'onic'},{fl:90,b:'onic'},{fl:90,b:'onic'}]}};
