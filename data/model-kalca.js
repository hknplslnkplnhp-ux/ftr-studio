// Sağ kalça 3B modeli (js/atlas3b.js). Kemik/kas/İTB: BodyParts3D (tools/modeller/kalca.mjs); sakrum ve sol kalça kemiği pelvis bağlamı.
// Yer işaretleri kemik STL'lerinden ölçüldü (19.12.2026): femur başı merkezi (-81.5,-93.1,820.2) r 22.9 (küre uydurma), asetabulum açıklık normali
// (.8,.1,.6) (kemiğe doğru), boyun ortası (-109,-88,808), büyük trokanter dış (-145,-85,793) / tepe (-126,-76,819), kam bölgesi baş-boyun ön-üst (-96,-105,834),
// AİİS (-95,-127,861), ASİS (-116,-152,901), intertrokanterik hat (-122,-104,797)→(-102,-99,769), siyatik çentik (-56,-60,848), kondil merkezi (-74,-67,419).
// mm: x hastanın soluna + (sağ kalçada iç yan = x büyük), y arkaya +, z yukarı +. bak: sahne yönü [x(sol),y(yukarı),z(ön)], 4. öğe uzaklık, 5. öğe odak (mm).
// Segmentler: pelvis ve uyluk ikisi de femur başı merkezinde döner (pelvis: Trendelenburg düşmesi, Thomas arka tilti), bacak dizde.
const L='ligament',BAS=[-81.5,-93.1,820.2],UYL=[-82,-80,670];
export const MODEL={not:'Labrum, eklem kapsülü (iliofemoral bağ), femur başı ve asetabulum kıkırdağı, kam çıkıntısı, büyük trokanter bursası ve siyatik sinir şematiktir. İliopsoas, gluteuslar ve uyluk kasları pelvis ile uyluk (rektus/sartorius dizde bacak) arasında esner (yaklaşık).',
 ad:'Etkileşimli kalça anatomisi',dosya:'kalca',merkez:[-70,-90,780],odak:[-86,-96,815],uzak:6.4,ilk:'onyan',
 bak:{on:[.05,.12,1],yan:[-1,.12,.15],arka:[0,.15,-1],ust:[0,1,.25],onyan:[-.7,.2,.7],ic:[1,.12,.15],
  byan:[-1,.1,.12,14,UYL],bon:[.05,.1,1,14,UYL],barka:[0,.12,-1,14,[-82,-60,670]],bust:[-.05,1,-.3,13,[-85,-60,640]],yanust:[-.85,.6,.2],
  parka:[0,.15,-1,10.5,[-40,-70,840]],pon:[0,.12,1,10.5,[-40,-110,840]]},
 seg:{pelvis:{pivot:BAS},uyluk:{pivot:BAS},bacak:{pivot:[-75,-67,422],ebeveyn:'uyluk'}},
 // esneyen kaslar (motor cilası 19.12.2026): köken segmenti -> sokulma segmenti, ara tepeler eksen boyunca karışır
 kas:{psoas:{seg:['pelvis','uyluk'],lo:.7,hi:.95},iliakus:{seg:['pelvis','uyluk'],lo:.5,hi:.9},gmed:{seg:['pelvis','uyluk'],lo:.35,hi:.85},gmin:{seg:['pelvis','uyluk'],lo:.35,hi:.85},gmax:['pelvis','uyluk'],piriformis:['pelvis','uyluk'],
  tfl:{seg:['pelvis','uyluk'],lo:.3,hi:.9},add_longus:['pelvis','uyluk'],add_magnus:['pelvis','uyluk'],
  rektus_femoris:{seg:['pelvis','uyluk','uyluk','bacak'],nok:[[-106,-115,865],[-100,-121,760],[-88,-110,470],[-80,-99,400]]},sartorius:{seg:['pelvis','uyluk','uyluk','bacak'],nok:[[-114,-152,895],[-95,-130,760],[-55,-100,450],[-62,-90,390]]}},
 parca:{kalca_kemik:'pelvis',sakrum:'pelvis',sol_kalca:'pelvis',psoas:'pelvis',iliakus:'pelvis',gmed:'pelvis',gmin:'pelvis',gmax:'pelvis',piriformis:'pelvis',
  femur:'uyluk',rektus_femoris:'uyluk',tfl:'uyluk',itb:'uyluk',add_longus:'uyluk',add_magnus:'uyluk',sartorius:'uyluk',vastus_lat:'uyluk',
  tibia:'bacak',fibula:'bacak',patella:'bacak'},
 sema:[
  {key:'bas_kik',layer:'kikirdak',seg:'uyluk',elips:[...BAS,23.6,23.6,23.6]},
  {key:'asetab',layer:'kikirdak',seg:'pelvis',elips:[...BAS,26.2,26.2,26.2],yarim:1,don:[-5.7,2.8,-52.8]},
  {key:'labrum',layer:'kikirdak',seg:'pelvis',halka:[-83.5,-93.4,818.8,25.5,2.8,360],don:[-99.5,52.8,60.7]},
  {key:'ilfem',layer:L,tup:[[-96,-124,852,'pelvis'],[-104,-121,830,'pelvis'],[-114,-114,812,'uyluk'],[-121,-106,798,'uyluk']],r:3.6},
  {key:'ilfem_ic',layer:L,tup:[[-93,-125,850,'pelvis'],[-92,-121,826,'pelvis'],[-96,-109,795,'uyluk'],[-101,-101,770,'uyluk']],r:3.2},
  {key:'kam',layer:'pato',seg:'uyluk',elips:[-97,-106,834,6.5,6,5]},
  {key:'bursa_gt',layer:'bursa',seg:'uyluk',elips:[-149,-84,796,4,13,19]},
  {key:'siyatik',layer:'sinir',tup:[[-58,-52,842,'pelvis'],[-72,-42,806,'pelvis'],[-86,-38,770,'uyluk'],[-90,-42,690,'uyluk'],[-87,-47,580,'uyluk'],[-80,-52,480,'uyluk']],r:3.4}],
 eklem:{fl:{seg:'uyluk',eksen:[-1,0,0]},abd:{seg:'uyluk',eksen:[0,1,0]},rot:{seg:'uyluk',eksen:[0,0,1]},bas:{seg:'uyluk',eksen:[.8,.1,.6],kay:1},
  diz:{seg:'bacak',eksen:[1,0,0]},tilt:{seg:'pelvis',eksen:[0,1,0]},egim:{seg:'pelvis',eksen:[-1,0,0]}},
 gizli:['bas_kik','asetab','kam','bursa_gt','add_magnus','itb','siyatik','psoas'],
 ankraj:{femurbas:'bas_kik',asetabulum:'asetab',labrum:'labrum',kam:'kam',kapsul:'ilfem',iliopsoas:'iliakus',rektus:'rektus_femoris',
  pelvis:'kalca_kemik',femur:'femur',tibia:'tibia',gmed:'gmed',itb:'itb',boyun:[-109,-88,808,'uyluk'],kondil:[-74,-60,420,'uyluk'],
  trokanter:[-145,-85,793,'uyluk'],aci:[-65,-59,70,'bacak'],bursa:'bursa_gt',siyatik:'siyatik'},
 ankrajTest:{trendelenburg:{pelvis:[96,-80,958,'pelvis']},thomas:{pelvis:[-116,-150,900,'pelvis']},ely:{pelvis:[-60,-30,880,'pelvis']}},
 tur:{kam:'sikisma',boyun:'olcum',trokanter:'olcum',kondil:'olcum',bursa:'agri'},
 turTest:{faber:{kapsul:'yuk',femurbas:'odak'},log_roll:{femurbas:'odak'},thomas:{pelvis:'olcum',iliopsoas:'yuk',rektus:'yuk'},trendelenburg:{pelvis:'olcum'},ely:{pelvis:'olcum',rektus:'yuk'},stinchfield:{iliopsoas:'kas'}},
 adlar:{bas_kik:'Femur başı kıkırdağı',asetab:'Asetabulum kıkırdağı',labrum:'Asetabular labrum',ilfem:'Eklem kapsülü (iliofemoral bağ)',ilfem_ic:'İliofemoral bağ (iç bant)',
  kam:'Kam çıkıntısı (baş-boyun bileşkesi)',bursa_gt:'Büyük trokanter bursası',siyatik:'Siyatik sinir',psoas:'Psoas major',iliakus:'İliakus',rektus_femoris:'Rektus femoris',
  gmed:'Gluteus medius',gmin:'Gluteus minimus',gmax:'Gluteus maksimus',tfl:'Tensor fasya lata',itb:'İliotibial bant',piriformis:'Piriformis',add_longus:'Adduktor longus',sartorius:'Sartorius'},
 poz:{
  fadir:[{b:'onyan'},{fl:90,diz:90,b:'onyan'},{fl:90,abd:-14,rot:25,diz:90,b:'yanust'},{fl:90,abd:-14,rot:25,diz:90,b:'yanust'}],
  faber:[{b:'onyan'},{fl:45,abd:30,rot:-35,diz:95,b:'on'},{fl:40,abd:48,rot:-42,diz:95,b:'onyan'},{fl:40,abd:48,rot:-42,diz:95,b:'on'}],
  log_roll:[{b:'on'},{rot:-30,b:'on'},{rot:-38,b:'onyan'}],
  scour:[{fl:90,abd:-10,diz:90,b:'onyan'},{fl:90,abd:-10,bas:2.5,diz:90,b:'onyan'},{fl:85,abd:14,rot:-8,bas:2.5,diz:90,b:'onyan'},{fl:85,abd:14,rot:-8,bas:2.5,diz:90,b:'onyan'}],
  stinchfield:[{fl:30,b:'onyan'},{fl:30,bas:1.5,b:'onyan'},{fl:30,bas:1.5,b:'onyan'}],
  thomas:[{fl:95,diz:115,egim:10,b:'byan'},{fl:60,diz:90,egim:12,b:'byan'},{fl:15,diz:90,egim:12,b:'byan'},{fl:15,diz:70,abd:6,egim:12,b:'byan'}],
  ober:[{diz:90,b:'barka'},{abd:28,fl:-10,diz:90,b:'barka'},{abd:12,fl:-6,diz:90,b:'barka'},{abd:12,fl:-6,diz:90,b:'barka'}],
  ely:[{b:'byan'},{diz:90,b:'byan'},{diz:120,fl:12,b:'byan'}],
  trendelenburg:[{b:'parka'},{b:'parka'},{tilt:10,b:'parka'}],
  craig:[{diz:90,b:'bust'},{diz:90,b:'bust'},{diz:90,rot:15,b:'bust'},{diz:90,rot:15,b:'bust'}]}};
