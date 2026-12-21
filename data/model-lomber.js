// Lomber bölge 3B modeli (js/atlas3b.js). Kemik/kas: BodyParts3D (tools/modeller/lomber.mjs); sol kalça kemiği bağlam ('govde').
// Yer işaretleri kemik STL'lerinden ölçüldü (19.12.2026, numpy + orta hat/parasagital kesit çizimi): gövde uç plakaları T12 z 1088-1116, L1 1054-1084,
// L2 1022-1052, L3 987-1017, L4 952-982, L5 914-949 (eğik); disk merkezleri (orta hat) T12-L1 (0,-88,1086), L1-2 (0,-92,1053), L2-3 (0,-96,1020),
// L3-4 (0,-98,985), L4-5 (0,-97,951), L5-S1 (0,-85,916; sakral eğim ~25°); kanal ortası y≈-60 (T12), -70 (L2-L4), -62 (L5); diken uçları L4 (0,-34,959),
// L5 (0,-29,938); sağ L5 alt faset (-21,-52,922), sağ L5 pedikül (-18,-74,944); PSIS (-46,-14,914); femur başı sağ (-81.4,-93.1,820.3) / sol (80,-93.1,820.3) r 22.7.
// mm: x hastanın soluna + (sağ taraf x negatif), y arkaya +, z yukarı +. bak: sahne yönü [x(sol),y(yukarı),z(ön)], 4. öğe uzaklık, 5. öğe odak (mm).
// Segment zinciri (kök sabit: sakrum, pelvis, kaslar): l5 (L5-S1 diski) → l4 → l3 → l2 → l1 → t12; bel hareketi B() ile segmentlere dağıtılır.
// Bacaklar: uyluk/uyluk_sol (femur başı) → bacak/bacak_sol (diz) → ayak (ayak bileği, sağ). Hasta hep ayakta duran gövdeyle çizilir; sırtüstü/yüzüstü/oturma bakış açısıyla gösterilir.
const L='ligament',S=['t12','l1','l2','l3','l4','l5'];
// bel hareketinin segment payları (S sırasıyla): fleksiyon (+ öne), yana eğilme (+ sağa), rotasyon (+ sağa)
const PAY={fl:[.06,.12,.16,.2,.24,.22],lat:[.12,.18,.22,.22,.16,.1],rot:[.2,.2,.15,.15,.15,.15]};
const B=({fl=0,lat=0,rot=0}={},bac={})=>{const o={...bac};S.forEach((s,i)=>{if(fl)o['fl_'+s]=fl*PAY.fl[i];if(lat)o['lat_'+s]=lat*PAY.lat[i];if(rot)o['rot_'+s]=rot*PAY.rot[i]});return o};
const eklem={};S.forEach(s=>Object.assign(eklem,{['fl_'+s]:{seg:s,eksen:[1,0,0]},['lat_'+s]:{seg:s,eksen:[0,-1,0]},['rot_'+s]:{seg:s,eksen:[0,0,-1]}}));
// pa: L4'ün arkadan öne kayması (mm); L3 ve üstü yerinde kalsın diye l3 aynı miktarda geri alınır. pa3: L3 için aynısı.
Object.assign(eklem,{pa:{seg:'l4',eksen:[0,-1,0],kay:1},pa_geri:{seg:'l3',eksen:[0,1,0],kay:1},pa3:{seg:'l3',eksen:[0,-1,0],kay:1},pa3_geri:{seg:'l2',eksen:[0,1,0],kay:1},
 kalca:{seg:'uyluk',eksen:[-1,0,0]},diz:{seg:'bacak',eksen:[1,0,0]},df:{seg:'ayak',eksen:[-1,0,0]},kalca_sol:{seg:'uyluk_sol',eksen:[-1,0,0]},diz_sol:{seg:'bacak_sol',eksen:[1,0,0]}});
const P=(n,b)=>({pa:n,pa_geri:n,...b}),P3=n=>({pa3:n,pa3_geri:n});
const KAL=[-81.4,-93.1,820.3],KOK_UC=[-54,-66,848,'kok'],FEM_UC=[-40,-100,955,'kok'];
export const MODEL={not:'Diskler, dura kesesi, sinir kökleri (L3, L5), siyatik ve femoral sinir, foramen halkası, faset eklemi, disk fıtığı, ağrı alanları ve Schober deri işaretleri şematiktir. Kaslar (psoas, multifidus, erektor spina, kuadratus lumborum, kalça/uyluk kasları) segmentleri arasında esner (yaklaşık); bel hareketi omur segmentlerine bölünerek gösterilir. Sırtüstü, yüzüstü ve oturma konumları gövde döndürülmeden bakış açısıyla gösterilir.',
 ad:'Etkileşimli bel (lomber omurga) anatomisi',dosya:'lomber',merkez:[-30,-75,950],odak:[-10,-70,975],uzak:6.4,ilk:'yanust',
 bak:{on:[-.1,.1,1,6.6,[-20,-90,960]],yan:[-1,.1,.08,6.4,[-5,-65,980]],ic:[1,.1,.08,6.4,[0,-65,980]],arka:[.05,.15,-1,6.4,[-10,-40,970]],ust:[-.25,1,-.35,6.4,[-10,-60,970]],
  yanust:[-.85,.25,-.3,6,[-10,-65,975]],arkayan:[.55,.3,-.8,5,[0,-55,955]],foramen:[-.8,.6,-.35,4,[-15,-70,930]],kanal:[-1,.08,.04,4.6,[0,-72,950]],
  bacak:[-1,.1,.05,16.5,[-60,-370,780]],bacak2:[-1,.1,.05,15,[-60,-80,620]],bacak3:[-1,.1,.05,22,[-40,-340,1010]],otur:[-1,.12,.08,15,[-50,-250,820]],yuzustu:[-1,.12,-.1,19,[-50,60,860]],schober:[-1,.1,-.25,6.6,[0,-45,985]]},
 seg:{l5:{pivot:[0,-86,918]},l4:{pivot:[0,-94,951],ebeveyn:'l5'},l3:{pivot:[0,-95,985],ebeveyn:'l4'},l2:{pivot:[0,-93,1020],ebeveyn:'l3'},l1:{pivot:[0,-90,1053],ebeveyn:'l2'},t12:{pivot:[0,-86,1086],ebeveyn:'l1'},
  uyluk:{pivot:KAL},bacak:{pivot:[-75,-67,422],ebeveyn:'uyluk'},ayak:{pivot:[-77,-60,62],ebeveyn:'bacak'},uyluk_sol:{pivot:[80,-93.1,820.3]},bacak_sol:{pivot:[74,-66,418],ebeveyn:'uyluk_sol'}},
 // esneyen kaslar (motor cilası 19.12.2026): köken segmenti -> sokulma segmenti, ara tepeler eksen boyunca karışır
 kas:{multifidus:['kok','l5','l4','l3','l2','l1','t12'],iliokostalis:['kok','l5','l4','l3','l2','l1','t12'],longissimus:['kok','l5','l4','l3','l2','l1','t12'],kuadratus:['kok','l4','l3','l2','l1','t12'],
  psoas:{seg:['t12','l1','l2','l3','l4','l5','kok','uyluk'],nok:[null,null,null,null,null,null,[-60,-90,880],[-95,-85,790]]},gmax:['kok','uyluk'],piriformis:['kok','uyluk'],
  biseps_femoris:{seg:['kok','uyluk','uyluk','bacak'],nok:[[-60,-42,770],[-80,-55,700],[-110,-55,470],[-118,-51,400]]},rektus_femoris:{seg:['kok','uyluk','uyluk','bacak'],nok:[[-106,-115,865],[-100,-121,760],[-88,-110,470],[-80,-99,400]]}},
 parca:{t12:'t12',l1:'l1',l2:'l2',l3:'l3',l4:'l4',l5:'l5',femur:'uyluk',biseps_femoris:'uyluk',rektus_femoris:'uyluk',tibia:'bacak',fibula:'bacak',talus:'ayak',kalkaneus:'ayak',
  sol_femur:'uyluk_sol',sol_tibia:'bacak_sol'},
 sema:[
  {key:'disk_t12',layer:'disk',seg:'l1',elips:[0,-88,1086,16,12,1.8]},{key:'disk12',layer:'disk',seg:'l2',elips:[0,-92,1053,19,14,1.6]},
  {key:'disk23',layer:'disk',seg:'l3',elips:[0,-96,1020,20,15,2.4]},{key:'disk34',layer:'disk',seg:'l4',elips:[0,-98,985,21,16,2.2]},
  {key:'disk45',layer:'disk',seg:'l5',elips:[0,-97,951,22,16,2]},{key:'disk5s',layer:'disk',seg:'kok',elips:[0,-85,916.5,22,16,3],don:[25,0,0]},
  {key:'fitik',layer:'pato',seg:'l5',elips:[-10,-79,950.5,5,4,3.6]},
  {key:'dura',layer:'kord',tup:[[0,-58,1112,'t12'],[0,-63,1086,'l1'],[0,-67,1066,'l1'],[0,-70,1036,'l2'],[0,-72,1002,'l3'],[0,-71,967,'l4'],[0,-66,934,'l5'],[0,-61,912,'kok'],[0,-54,890,'kok'],[0,-49,878,'kok']],r:6.2},
  {key:'foramen',layer:'kikirdak',seg:'kok',halka:[-23,-75,917,5.5,1.1],don:[0,90,0]},
  {key:'faset',layer:'kikirdak',seg:'l5',elips:[-21,-54,921,4.5,4,6]},
  {key:'kok5',layer:'sinir',tup:[[-4,-72,962,'l4'],[-8,-75,950,'l5'],[-12,-76,938,'l5'],[-17,-76.5,926,'l5'],[-23,-75,917,'kok'],[-31,-88,904,'kok'],[-38,-98,884,'kok'],[-47,-86,862,'kok'],KOK_UC],r:2.2},
  {key:'kok3',layer:'sinir',tup:[[-4,-72,1000,'l3'],[-12,-76,991,'l3'],[-20,-79,983,'l4'],[-30,-88,972,'l4'],FEM_UC],r:2},
  {key:'siyatik',layer:'sinir',tup:[KOK_UC,[-58,-52,842,'kok'],[-72,-42,806,'kok'],[-86,-38,770,'uyluk'],[-90,-42,690,'uyluk'],[-87,-47,580,'uyluk'],[-80,-52,480,'uyluk'],
   [-78,-50,425,'bacak'],[-76,-46,330,'bacak'],[-72,-50,200,'bacak'],[-64,-56,95,'bacak'],[-62,-68,45,'ayak']],r:3.4},
  {key:'femoral_sinir',layer:'sinir',tup:[FEM_UC,[-55,-104,920,'kok'],[-70,-124,882,'kok'],[-82,-138,846,'kok'],[-86,-137,812,'uyluk'],[-88,-132,760,'uyluk'],[-86,-128,690,'uyluk']],r:2.6},
  {key:'agri_bel',layer:'pato',seg:'l5',elips:[-6,-36,950,9,5,10]},
  {key:'agri_yol',layer:'pato',tup:[[-14,-22,955,'kok'],[-38,-8,905,'kok'],[-62,-8,850,'kok'],[-84,-26,770,'uyluk'],[-88,-30,640,'uyluk'],[-82,-38,480,'uyluk'],[-80,-34,360,'bacak'],[-80,-40,230,'bacak']],r:4},
  {key:'cilt',layer:'bursa',tup:[[0,-8,912,'kok'],[0,-14,932,'l5'],[0,-20,958,'l4'],[0,-21,984,'l3'],[0,-21,1009,'l2'],[0,-17,1038,'l1'],[0,-12,1062,'l1']],r:1.5},
  {key:'isaret_alt',layer:'pato',seg:'kok',elips:[0,-8,912,4,3,4]},{key:'isaret_ust',layer:'pato',seg:'l1',elips:[0,-12,1062,4,3,4]}],
 eklem,
 gizli:['fitik','agri_bel','agri_yol','cilt','isaret_alt','isaret_ust','femoral_sinir','gmax','iliokostalis','longissimus'],
 ankraj:{kok:'kok5',fitik:'fitik',disk:'disk45',siyatik:'siyatik',bacak:'tibia',dura:'dura',govde:'l1',femoral_sinir:'femoral_sinir',omur:'l4',multifidus:'multifidus',
  diken:[0,-37,961,'l4'],agri:'agri_bel',isaret:'isaret_alt',cilt:'cilt',faset:'faset',foramen:'foramen'},
 ankrajTest:{femoral:{kok:'kok3'},santralizasyon:{agri:'agri_yol'}},
 tur:{govde:'odak',bacak:'odak'},
 turTest:{prone_instabilite:{multifidus:'kas'},schober:{cilt:'olcum'}},
 adlar:{disk_t12:'T12-L1 diski',disk12:'L1-2 diski',disk23:'L2-3 diski',disk34:'L3-4 diski',disk45:'L4-5 diski',disk5s:'L5-S1 diski',fitik:'Disk fıtığı (L4-5, sağ arka-yan)',
  dura:'Dura kesesi (kauda ekina)',foramen:'L5-S1 intervertebral foramen',faset:'L5-S1 faset eklemi (sağ)',kok5:'L5 sinir kökü',kok3:'L3 sinir kökü',siyatik:'Siyatik sinir',
  femoral_sinir:'Femoral sinir',agri_bel:'Bel ağrısı alanı',agri_yol:'Yayılan ağrı yolu',cilt:'Bel derisi (Schober ölçüsü)',isaret_alt:'Alt işaret (iki gamze ortası)',isaret_ust:'Üst işaret (15 cm yukarı)',
  t12:'T12 omuru',l1:'L1 omuru',l2:'L2 omuru',l3:'L3 omuru',l4:'L4 omuru',l5:'L5 omuru',sakrum:'Sakrum',kalca_kemik:'Kalça kemiği',femur:'Femur',tibia:'Tibia',
  psoas:'Psoas major',multifidus:'Multifidus',iliokostalis:'İliokostalis lumborum',longissimus:'Longissimus torasis',kuadratus:'Kuadratus lumborum',piriformis:'Piriformis',
  gmax:'Gluteus maksimus',biseps_femoris:'Biseps femoris (hamstring)',rektus_femoris:'Rektus femoris'},
 poz:{
  slr:[{...B(),b:'foramen'},{...B({},{kalca:35}),b:'bacak'},{...B({},{kalca:60}),b:'bacak'},{...B({},{kalca:50,df:20}),b:'bacak'}],
  capraz_slr:[{...B(),b:'kanal'},{...B({},{kalca_sol:40}),b:'bacak3'},{...B({},{kalca_sol:60}),b:'bacak3'}],
  slump:[{...B({},{kalca:90,diz:86,kalca_sol:90,diz_sol:86}),b:'otur'},{...B({fl:30},{kalca:90,diz:86,kalca_sol:90,diz_sol:86}),b:'otur'},{...B({fl:34},{kalca:90,diz:86,kalca_sol:90,diz_sol:86}),b:'otur'},
   {...B({fl:34},{kalca:90,diz:10,df:15,kalca_sol:90,diz_sol:86}),b:'otur'},{...B({fl:30},{kalca:90,diz:10,df:15,kalca_sol:90,diz_sol:86}),b:'otur'}],
  femoral:[{...B(),b:'yuzustu'},{...B({},{diz:70}),b:'yuzustu'},{...B({},{diz:120}),b:'yuzustu'},{...B({},{kalca:-12,diz:110}),b:'yuzustu'}],
  prone_instabilite:[{...B(),b:'arkayan'},{...P(2.4),b:'arkayan'},{...B({},{kalca:-10,kalca_sol:-10}),b:'arkayan'},{...P(.8,{kalca:-10,kalca_sol:-10}),b:'arkayan'}],
  schober:[{...B(),b:'schober'},{...B(),b:'schober'},{...B({fl:42}),b:'schober'},{...B({fl:42}),b:'schober'}],
  kemp:[{...B(),b:'foramen'},{...B({fl:-14}),b:'yan'},{...B({fl:-16,lat:14,rot:10}),b:'foramen'},{...B({fl:-16,lat:14,rot:10}),b:'foramen'}],
  santralizasyon:[{...B(),b:'bacak2'},{...B({fl:-26}),b:'yan'},{...B({fl:-26}),b:'bacak2'},{...B({fl:-20}),b:'bacak2'}],
  lomber_pa:[{...B(),b:'arkayan'},{...P(2.4),b:'arkayan'},{...P3(1.6),b:'arkayan'},{...P(3.2),b:'arkayan'}]}};
