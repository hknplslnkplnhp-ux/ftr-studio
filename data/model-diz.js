// Sağ diz 3B modeli (js/atlas3b.js). Kemik/kas: BodyParts3D (tools/modeller/diz.mjs). Şematik yapıların yer işaretleri
// kemik geometrisinden ölçüldü ve Blender'da gözle denetlendi (19.12.2026): epikondiller, plato, fibula başı, tüberozite, interkondiler çentik.
// mm: x hastanın soluna + (iç yan = x büyük), y arkaya +, z yukarı +.
const L='ligament';
export const MODEL={not:'Bağlar, menisküsler, patella tendonu ve eklem sıvısı şematiktir.',ad:'Etkileşimli diz anatomisi',dosya:'diz',merkez:[-76,-70,408],odak:[-76,-70,408],uzak:5.2,ilk:'on',
 bak:{on:[.05,.12,1],yan:[-1,.12,.18],ic:[1,.12,.18],arka:[0,.18,-1],ust:[.05,1,.35],mek:[-.75,.25,.7]},
 seg:{bacak:{pivot:[-75,-66,425]},patella_s:{pivot:[-83,-105,416]}},
 parca:{tibia:'bacak',fibula:'bacak',patella:'patella_s',gastrok_med:'bacak',gastrok_lat:'bacak',popliteus:'bacak',tibialis_on:'bacak',soleus:'bacak',fibularis_uzun:'bacak'},
 sema:[
  {key:'ack',layer:L,tup:[[-82,-52,426,'kok'],[-80,-64,414,'kok'],[-75,-80,402,'bacak']],r:3.4},
  {key:'ark',layer:L,tup:[[-66,-72,424,'kok'],[-68,-58,408,'kok'],[-72,-42,391,'bacak']],r:3.6},
  {key:'mkl',layer:L,tup:[[-34,-64,437,'kok'],[-34,-67,405,'kok'],[-44,-70,375,'bacak'],[-58,-72,345,'bacak']],r:2.8},
  {key:'lkl',layer:L,tup:[[-115,-66,432,'kok'],[-121,-64,405,'kok'],[-126,-60,377,'bacak']],r:2.4},
  {key:'pat_tendon',layer:'tendon',tup:[[-87,-103,398,'patella_s'],[-86,-106,385,'bacak'],[-85,-104,373,'bacak']],r:4.2},
  {key:'mpfl',layer:L,tup:[[-66,-106,420,'patella_s'],[-50,-95,436,'kok'],[-38,-76,444,'kok']],r:2},
  {key:'menisk_med',layer:'kikirdak',seg:'bacak',halka:[-62,-71,402.5,15,3.8,290],don:[90,0,-145]},
  {key:'menisk_lat',layer:'kikirdak',seg:'bacak',halka:[-91,-71,402.5,13,3.8,330],don:[90,0,15]},
  {key:'sivi',layer:'bursa',seg:'kok',elips:[-80,-92,452,24,9,26]}],
 eklem:{diz:{seg:'bacak',eksen:[1,0,0]},rot:{seg:'bacak',eksen:[0,0,-1]},val:{seg:'bacak',eksen:[0,1,0]},kay:{seg:'bacak',eksen:[0,-1,0],kay:1},plat:{seg:'patella_s',eksen:[-1,0,0],kay:1}},
 gizli:['itb','rektus_femoris','vastus_int','vastus_lat','vastus_med','sartorius','gracilis','soleus','tibialis_on','fibularis_uzun','sivi'],
 ankraj:{ack:'ack',ark:'ark',mkl:'mkl',lkl:'lkl',menisk:'menisk_med',menisk_med:'menisk_med',menisk_lat:'menisk_lat',femur:'femur',tibia:'tibia',patella:'patella',mpfl:'mpfl',sivi:'sivi',
  kondil:[-54,-68,410,'kok'],yirtik:[-60,-54,403,'bacak'],hat:[-38,-74,402,'bacak'],troklea:[-80,-95,428,'kok']},
 tur:{ack:'yuk',ark:'yuk',mkl:'yuk',lkl:'yuk',mpfl:'yuk',menisk:'sikisma',menisk_med:'sikisma',menisk_lat:'sikisma',kondil:'sikisma',yirtik:'agri',sivi:'agri',hat:'olcum'},
 adlar:{ack:'Ön çapraz bağ',ark:'Arka çapraz bağ',mkl:'İç yan bağ',lkl:'Dış yan bağ',menisk_med:'İç menisküs',menisk_lat:'Dış menisküs',mpfl:'MPFL',sivi:'Eklem sıvısı',pat_tendon:'Patella tendonu'},
 poz:{
  lachman:[{diz:25,b:'yan'},{diz:25,b:'yan'},{diz:25,kay:7,b:'yan'}],
  diz_on_cekmece:[{diz:90,b:'yan'},{diz:90,b:'yan'},{diz:90,kay:8,b:'yan'}],
  pivot:[{diz:5,kay:3,b:'yan'},{diz:5,kay:8,val:4,rot:-10,b:'yan'},{diz:35,val:4,b:'yan'}],
  diz_arka_cekmece:[{diz:90,kay:-4,b:'yan'},{diz:90,kay:-4,b:'yan'},{diz:90,kay:-9,b:'yan'}],
  diz_valgus:[{val:2,b:'on'},{diz:25,b:'on'},{diz:25,val:9,b:'on'}],
  diz_varus:[{val:-2,b:'on'},{diz:25,b:'on'},{diz:25,val:-6,b:'on'}],
  mcmurray:[{diz:20,b:'ic'},{diz:130,b:'ic'},{diz:90,rot:25,b:'ic'},{diz:90,rot:-25,b:'yan'}],
  thessaly:[{diz:20,b:'on'},{diz:20,b:'on'},{diz:20,rot:20,b:'on'},{diz:20,rot:-20,b:'on'}],
  eklem_hatti:[{diz:90,b:'ic'},{diz:90,b:'ic'},{diz:90,b:'yan'}],
  patella_kaygi:[{diz:20,b:'on'},{diz:20,plat:6,b:'on'},{diz:20,plat:11,b:'on'}],
  efuzyon:[{b:'on'},{b:'on'},{b:'on'}]}};
