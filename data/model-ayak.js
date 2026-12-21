// Sağ ayak-ayak bileği 3B modeli (js/atlas3b.js). Kemik/kas, aşil tendonu, uzun plantar bağ: BodyParts3D (tools/modeller/ayak.mjs).
// Yer işaretleri kemik STL'lerinden ölçüldü (19.12.2026): dış malleol ucu (-106,-47,40), iç malleol ucu (-58,-67,59),
// tibia alt ucu ön-dış (-95,-74,80), talus boynu dış (-92,-82,52), kalkaneus tüberi alt (-76,-20,5), navikular iç (-55,-90,43),
// 5. metatars tabanı (-122,-88,10), 3./4. metatars başları (-106,-177,7)/(-117,-168,6), 1. MTF (-74,-176,9). Taban z≈0.
// mm: x hastanın soluna + (sağ ayakta iç yan = x büyük), y arkaya + (parmaklar y-), z yukarı +.
const L='ligament';
const DIS_MAL=[-104,-42,46,'kok'],IC_MAL=[-56,-62,62,'kok'],MT5=[-122,-88,10,'alt'];
export const MODEL={not:'ATFL, CFL, deltoid bağ, ön alt tibiofibular bağ (sindesmoz), plantar fasya, tarsal tünelde tibial sinir ve fleksör retinakulum, interdijital (Morton) nöroma ve dijital sinir şematiktir; aşil tendonu ve uzun plantar bağ BodyParts3D.',
 ad:'Etkileşimli ayak ve ayak bileği anatomisi',dosya:'ayak',merkez:[-86,-100,60],odak:[-82,-82,56],uzak:5.6,ilk:'yan',
 bak:{on:[-.15,.2,1],yan:[-1,.15,.12],ic:[1,.15,.12],arka:[-.1,.2,-1],onyan:[-.75,.25,.65],onic:[.75,.25,.65],arkaic:[.8,.2,-.6],arkayan:[-.8,.2,-.6],alt:[-.15,-.85,.5],ust:[-.1,1,.35]},
 seg:{talus:{pivot:[-77,-60,62]},alt:{pivot:[-78,-58,42],ebeveyn:'talus'},hal:{pivot:[-74,-176,9],ebeveyn:'alt'}},
 parca:{talus:'talus',kalkaneus:'alt',navikular:'alt',kuboid:'alt',kuneiform_med:'alt',kuneiform_ara:'alt',kuneiform_lat:'alt',
  mt1:'alt',mt2:'alt',mt3:'alt',mt4:'alt',mt5:'alt',p2_prok:'alt',p3_prok:'alt',p4_prok:'alt',p5_prok:'alt',uzun_plantar:'alt',hal_prok:'hal',hal_dist:'hal'},
 sema:[
  {key:'atfl',layer:L,tup:[[-104,-60,50,'kok'],[-98,-72,51,'talus'],[-93,-82,52,'talus']],r:3.2},
  {key:'cfl',layer:L,tup:[[-107,-46,40,'kok'],[-106,-41,32,'alt'],[-104,-36,24,'alt']],r:3},
  {key:'deltoid',layer:L,tup:[[-57,-90,44,'alt'],[-53,-76,56,'talus'],[-52,-64,63,'kok'],[-53,-52,48,'alt'],[-56,-44,33,'alt']],r:3.4},
  {key:'aitfl',layer:L,tup:[[-93,-76,84,'kok'],[-99,-70,76,'kok'],[-104,-64,68,'kok']],r:3.2},
  {key:'fasya',layer:'tendon',tup:[[-73,-22,1,'alt'],[-76,-60,-2,'alt'],[-80,-110,-4,'alt'],[-80,-160,-3,'alt'],[-77,-183,-2,'hal']],r:3},
  {key:'n_tib',layer:'sinir',tup:[[-62,-36,130,'kok'],[-57,-40,85,'kok'],[-54,-44,58,'kok'],[-53,-46,40,'alt'],[-58,-56,20,'alt'],[-64,-80,8,'alt'],[-70,-110,4,'alt']],r:2.6},
  {key:'retin_f',layer:L,tup:[[-49,-60,66,'kok'],[-48,-46,52,'kok'],[-49,-34,36,'alt'],[-53,-24,22,'alt']],r:3.6},
  {key:'dijital',layer:'sinir',tup:[[-108,-120,2,'alt'],[-111,-150,0,'alt'],[-112,-172,-1,'alt'],[-113,-195,1,'alt']],r:1.6},
  {key:'noroma',layer:'pato',seg:'alt',elips:[-112,-170,-1,4.5,6.5,3.5]}],
 eklem:{df:{seg:'talus',eksen:[-1,0,0]},tilt:{seg:'talus',eksen:[0,-1,0]},er:{seg:'talus',eksen:[0,0,-1]},cek:{seg:'talus',eksen:[0,-1,0],kay:1},
  inv:{seg:'alt',eksen:[0,-1,0]},mtp:{seg:'hal',eksen:[-1,0,0]}},
 gizli:['tib_post','fhl','fib_uzun','fib_kisa','tib_on','noroma','dijital'],
 ankraj:{atfl:'atfl',cfl:'cfl',deltoid:'deltoid',sindesmoz:'aitfl',fibula:'fibula',tibia:'tibia',talus:'talus',kalkaneus:'kalkaneus',
  triseps:'gastrok_med',akilles:'akilles_t',plantar_fasya:'fasya',parmak:'hal_prok',metatars:'mt3',noroma:'noroma',dijital:'dijital',
  n_tibialis:'n_tib',retinakulum:'retin_f',malleol:DIS_MAL,mt5:MT5},
 ankrajTest:{
  squeeze:{tibia:[-75,-60,250,'kok'],fibula:[-108,-50,250,'kok']},
  thompson:{triseps:'soleus'}},
 tur:{malleol:'agri',mt5:'agri',noroma:'sinir',triseps:'kas'},
 turTest:{thompson:{akilles:'agri'},topuk_yukselme:{triseps:'kas'},kleiger:{sindesmoz:'yuk'},squeeze:{sindesmoz:'sikisma'}},
 adlar:{atfl:'Ön talofibular bağ (ATFL)',cfl:'Kalkaneofibular bağ (CFL)',deltoid:'Deltoid bağ',aitfl:'Ön alt tibiofibular bağ (sindesmoz)',fasya:'Plantar fasya',
  n_tib:'Tibial sinir (tarsal tünel)',retin_f:'Fleksör retinakulum',dijital:'3. interdijital sinir',noroma:'Morton nöroması',akilles_t:'Aşil tendonu',uzun_plantar:'Uzun plantar bağ'},
 poz:{
  ayak_on_cekmece:[{df:-12,b:'onyan'},{df:-12,b:'onyan'},{df:-12,cek:7,b:'yan'},{df:-12,b:'yan'}],
  talar_tilt:[{b:'onyan'},{tilt:8,inv:14,b:'onyan'},{tilt:8,inv:14,b:'onyan'}],
  squeeze:[{b:'onyan'},{b:'onyan'},{b:'onyan'}],
  kleiger:[{b:'on'},{er:18,b:'on'},{er:18,b:'onic'}],
  thompson:[{df:-8,b:'arka'},{df:-25,b:'arkayan'},{df:-8,b:'arkayan'}],
  windlass:[{b:'ic'},{mtp:45,b:'ic'},{mtp:45,b:'ic'}],
  mulder:[{b:'alt'},{b:'alt'},{b:'alt'}],
  tarsal_tinel:[{b:'ic'},{b:'ic'},{b:'ic'},{df:15,inv:-10,b:'ic'}],
  topuk_yukselme:[{b:'arkayan'},{b:'arkayan'},{df:-35,mtp:40,b:'arkayan'},{df:-35,mtp:40,b:'arkayan'}],
  ottawa_ayak:[{b:'yan'},{b:'yan'},{b:'yan'},{b:'yan'}]}};
