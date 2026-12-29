// Torakal bölge 3B modeli (js/atlas3b.js). Kemik: BodyParts3D (tools/modeller/torakal.mjs); skapulalar, bel omurları, sakrum ve kalça kemikleri bağlam ('govde').
// Yer işaretleri kemik STL'lerinden ölçüldü (19.12.2026, numpy): gövde uç plakaları T1 z 1365-1384 … T6 1257-1276 … T12 1090-1116; disk merkezleri T1-2 z 1365 … T11-12 1118,
// gövde ön yüzü y -87 (T1) … -66 (T5-T6) … -101 (T12); T6 diken ucu (-1,-1,1234), T6 sağ transvers çıkıntı (-37,-12,1275); sağ T6/T7 faset (-12,-20,1255);
// kaburga başı (kostovertebral eklem) en iç uç, boyun ekseni baş -> 18-30 mm'deki noktalar (KOT); kıkırdak uçları BodyParts3D kıkırdak STL'lerinden (kıkırdaklar şematik tüp).
// mm: x hastanın soluna + (sağ taraf x negatif), y arkaya +, z yukarı +. bak: sahne yönü [x(sol),y(yukarı),z(ön)], 4. öğe uzaklık, 5. öğe odak (mm).
// Segmentler: bel (kalça ekseninde pivot: L1-L5 + pelvis; Adams öne eğilmesi) → t12 → t11 → … → t1 (her biri alttaki diskte pivot; gövde hareketi B() ile paylaştırılır).
// Her kaburga kendi segmentinde (kr1…kr12, kl1…kl12), kendi omurunun çocuğu, pivotu kaburga başı; soluk alma kaburga boynu ekseninde döndürme (N()).
// Sternum (st) T4'ün çocuğu; soluk almada yukarı-öne kayar. Kıkırdak, mezura ve interkostal tüpler segmentler arasında her karede yeniden kurulur.
const T=['t1','t2','t3','t4','t5','t6','t7','t8','t9','t10','t11','t12'];
const KOT={r1:[[-16.4,-76.9,1376.8],[-0.94,0.26,0.2]],r2:[[-17.4,-68.7,1366.9],[-0.88,0.41,0.23]],r3:[[-17.1,-59.1,1351.7],[-0.76,0.65,0.05]],r4:[[-15.9,-54.9,1326.0],[-0.7,0.68,0.22]],r5:[[-15.6,-45.1,1302.9],[-0.77,0.64,-0.03]],r6:[[-15.9,-38.2,1276.8],[-0.76,0.65,0.0]],r7:[[-16.6,-34.5,1253.3],[-0.81,0.54,-0.24]],r8:[[-17.5,-35.5,1227.1],[-0.71,0.56,-0.43]],r9:[[-18.2,-43.0,1201.9],[-0.63,0.56,-0.54]],r10:[[-18.6,-51.9,1171.6],[-0.59,0.58,-0.55]],r11:[[-19.9,-58.1,1131.2],[-0.54,0.81,-0.21]],r12:[[-19.4,-70.3,1093.4],[-0.64,0.73,-0.23]],l1:[[13.3,-75.7,1378.0],[-0.96,-0.21,-0.16]],l2:[[15.0,-68.6,1367.3],[-0.87,-0.42,-0.26]],l3:[[14.8,-59.1,1351.7],[-0.76,-0.65,-0.03]],l4:[[13.6,-54.8,1326.2],[-0.7,-0.69,-0.21]],l5:[[13.3,-45.1,1303.1],[-0.78,-0.63,0.03]],l6:[[13.6,-38.3,1276.7],[-0.76,-0.65,0.0]],l7:[[14.3,-34.5,1253.3],[-0.81,-0.53,0.26]],l8:[[15.2,-35.5,1227.0],[-0.71,-0.57,0.42]],l9:[[15.9,-43.1,1201.7],[-0.63,-0.57,0.53]],l10:[[16.3,-51.9,1171.6],[-0.6,-0.59,0.54]],l11:[[17.6,-58.1,1131.3],[-0.53,-0.83,0.17]],l12:[[18.1,-70.3,1093.3],[-0.63,-0.74,0.24]]};
// gövde hareketinin omur payları (T sırasıyla): fleksiyon (+ öne), yana eğilme (+ sağa), rotasyon (+ sağa)
const PAY={fl:[.06,.07,.08,.08,.09,.09,.09,.09,.09,.09,.09,.08],lat:[.06,.07,.08,.09,.09,.09,.09,.09,.09,.09,.09,.07],rot:[.08,.09,.1,.1,.1,.1,.1,.09,.08,.07,.05,.04]};
// sağ torakal yapısal skolyoz (tepe T8-T9): segmentlerin kendi açıları (derece); toplam sıfır, üstte omurga yeniden ortaya döner
const SK={lat:{t12:3,t11:3,t10:3,t9:2,t7:-2,t6:-3,t5:-3,t4:-2,t3:-1},rot:{t12:2,t11:3,t10:3,t9:3,t7:-2,t6:-3,t5:-3,t4:-3}};
const B=({fl=0,lat=0,rot=0,egil=0,sk=0}={},bac={})=>{const o={egil,...bac};T.forEach((s,i)=>{const L=lat*PAY.lat[i]+sk*(SK.lat[s]||0),R=rot*PAY.rot[i]+sk*(SK.rot[s]||0);
 if(fl)o['fl_'+s]=fl*PAY.fl[i];if(L)o['lat_'+s]=L;if(R)o['rot_'+s]=R});return o};
// soluk: ins 0 tam ekspirasyon, .5 dinlenme, 1 tam inspirasyon (kaburga ±4°, alt iki kaburga yarısı; sternum yukarı-öne 10 mm)
const N=(ins,bac={})=>{const o={...bac},d=(ins-.5)*8;for(const k in KOT)o['n_'+k]=+(d*(/1[12]$/.test(k)?.5:1)).toFixed(2);o.st=+((ins-.5)*20).toFixed(1);return o};
const eklem={egil:{seg:'bel',eksen:[1,0,0]}};T.forEach(s=>Object.assign(eklem,{['fl_'+s]:{seg:s,eksen:[1,0,0]},['lat_'+s]:{seg:s,eksen:[0,-1,0]},['rot_'+s]:{seg:s,eksen:[0,0,-1]}}));
for(const k in KOT)eklem['n_'+k]={seg:'k'+k,eksen:KOT[k][1]};
Object.assign(eklem,{st:{seg:'st',eksen:[0,-.5,.9],kay:1},st_ap:{seg:'st',eksen:[0,1,0],kay:1},kot_pa:{seg:'kr6',eksen:[-.15,-1,0],kay:1},
 pa:{seg:'t6',eksen:[0,-1,0],kay:1},pa_geri:{seg:'t5',eksen:[0,1,0],kay:1}});
const seg={bel:{pivot:[0,-93,820]}},OMUR={t1:[-68.5,1365.4],t2:[-63,1345],t3:[-57,1324],t4:[-52,1302.3],t5:[-50,1278.4],t6:[-50.4,1254.5],t7:[-53.7,1229],t8:[-59,1202.5],t9:[-65,1175.3],t10:[-72.4,1147.2],t11:[-81,1117.7],t12:[-88,1087]};
T.forEach((s,i)=>seg[s]={pivot:[0,...OMUR[s]],ebeveyn:T[i+1]||'bel'});
for(const k in KOT)seg['k'+k]={pivot:KOT[k][0],ebeveyn:'t'+k.slice(1)};
seg.st={pivot:[0,-150,1300],ebeveyn:'t4'};
const parca={l1:'bel',l2:'bel',l3:'bel',l4:'bel',l5:'bel',sakrum:'bel',kalca_kemik:'bel',sol_kalca:'bel',manubrium:'st',sternum:'st',ksifoid:'st',skapula:'t4',sol_skapula:'t4'};
T.forEach(s=>parca[s]=s);for(const k in KOT)parca['kot_'+k]='k'+k;
// kaburga kıkırdakları: [kaburga ucu, kıkırdak ortası (kaburga segmenti), sternum kenarı (st)]; 8-10. kaburgalar üstteki kıkırdağa katılır
const KIK={1:[[-54.2,-133.2,1331.6],[-36.3,-134.8,1331.6],[-23.3,-137.9,1332.3]],2:[[-45,-162,1290],[-26.8,-166.6,1294.5],[-12.8,-172.6,1297]],3:[[-52,-170.9,1257.6],[-28.8,-177,1265.2],[-15.4,-179.2,1267.1]],
 4:[[-69.4,-186.5,1224.9],[-38.6,-186.6,1236.5],[-16.3,-183.7,1243.3]],5:[[-82.9,-194.7,1190.4],[-48.1,-196.4,1205],[-19,-192.9,1215.5]],6:[[-93.8,-191.6,1156.1],[-54.3,-198.8,1174.7],[-15.5,-199.8,1196.9]],
 7:[[-109.9,-176,1123.1],[-52,-195.5,1152.4],[-6.8,-201.8,1184.6]]};
const KIK_ALT={8:[[-114.8,-158.7,1088.2],[-108,-172,1108],[-86,-185,1137,7]],9:[[-122.3,-131,1056.9],[-122,-150,1078],[-109,-167,1101,8]],10:[[-119.6,-115.9,1026.2],[-124,-130,1045],[-122,-142,1064,9]]};
const ayna=([x,y,z])=>[+(-x-2.3).toFixed(1),y,z];
const kik=[];for(const [s,f] of [['r',p=>p],['l',ayna]]){
 for(const i in KIK){const [u,o,m]=KIK[i];kik.push({key:`kik_${s}${i}`,layer:'kikirdak',tup:[[...f(u),'k'+s+i],[...f(o),'k'+s+i],[...f(m),'st']],r:4.5})}
 for(const i in KIK_ALT){const [u,o,m]=KIK_ALT[i];kik.push({key:`kik_${s}${i}`,layer:'kikirdak',tup:[[...f(u),'k'+s+i],[...f(o),'k'+s+i],[...f(m.slice(0,3)),'k'+s+m[3]]],r:4})}}
// mezura: 4. kaburga aralığı hizasında (z 1228) göğüs çevresi; her nokta altındaki kaburganın segmentinde (ölçüm: en dıştaki kemik/kıkırdak + 6 mm)
const MEZ=[[-0.9,4,'t7'],[-36,-2,'t7'],[-71.9,-1.2,'kr7'],[-104.7,-12.6,'kr7'],[-126.4,-42.6,'kr6'],[-136.9,-69.3,'kr6'],[-137.4,-77.9,'kr6'],[-131,-110,'kr6'],[-128.5,-137.5,'kr5'],[-123.4,-148,'kr5'],
 [-94.3,-173.3,'kr4'],[-73.4,-191.7,'kr4'],[-35,-206,'st'],[-1,-208,'st'],[33,-206,'st'],[70.7,-192.2,'kl4'],[90.7,-174.9,'kl4'],[122.3,-146.2,'kl5'],[126.2,-137.5,'kl5'],[133,-110,'kl6'],
 [135.2,-77.5,'kl6'],[134.1,-66.9,'kl6'],[124.3,-42.9,'kl6'],[104.7,-14.3,'kl7'],[72.1,-0.6,'kl7'],[34,-2,'t7'],[-0.9,4,'t7']].map(([x,y,s])=>[x,y,1228,s]);
// sağ 4-5. kaburga arası dış interkostal lifler (zikzak, 4. kaburganın alt kenarı -> 5. kaburganın üst kenarı)
const IK=[[-112,-138,1243,'kr4'],[-121,-130,1232,'kr5'],[-118,-123,1254,'kr4'],[-127,-115,1240,'kr5'],[-122,-107,1261,'kr4'],[-128,-99,1247,'kr5'],[-122,-92,1266,'kr4'],[-127,-84,1252,'kr5'],[-121,-77,1272,'kr4'],[-124,-69,1257,'kr5']];
const DIKEN=[[-2.5,-16.9,1369.2],[-2.1,-11.3,1348.2],[-1,-.7,1323.2],[-1.3,-.1,1304.5],[.2,-1.1,1273],[-1.3,-.9,1233.9],[-.9,-2.7,1212.6],[-1.4,-.8,1183],[-.6,-4.4,1159.8],[-1.5,-8.7,1124.1],[-.3,-16.1,1104.9],[-.4,-23.1,1070.4]];
export const MODEL={not:'Kaburga kıkırdakları, kostotransvers ve faset eklemleri, interkostal lifler, mezura, kaburga kamburu, skolyoz eğrisi ve kaburga kırığı şematiktir. Soluk alıp vermede her kaburga kendi boynu çevresinde döner, sternum yukarı-öne kayar; gövde hareketi omur segmentlerine bölünerek gösterilir. Yüzüstü ve oturma konumları gövde döndürülmeden bakış açısıyla gösterilir.',
 ad:'Etkileşimli göğüs omurgası ve göğüs kafesi anatomisi',dosya:'torakal',merkez:[0,-80,1230],odak:[0,-80,1235],uzak:8.6,ilk:'yanust',
 bak:{on:[-.1,.1,1,8.8,[0,-100,1235]],yan:[-1,.1,.06,8.8,[0,-80,1235]],ic:[1,.1,.06,8.8,[0,-80,1235]],arka:[0,.12,-1,8.8,[0,-40,1235]],ust:[-.15,1,.3,8,[0,-80,1260]],
  yanust:[-.8,.3,.45,8.6,[0,-90,1235]],arkayan:[.55,.3,-.8,6,[0,-20,1250]],halka:[-.25,.75,.65,7.6,[0,-100,1220]],kesit:[-.55,.55,-.65,4.6,[-40,-25,1262]],
  adams:[0,.42,-1,9.5,[0,-420,1030]],adams1:[.1,.25,-1,10,[0,-300,1180]],adamsyan:[-1,.1,.05,11,[0,-330,1060]],dikarka:[.1,.12,-1,12,[0,-60,1120]],rot:[-.1,1,.35,8.2,[0,-80,1280]]},
 seg,parca,
 sema:[...kik,
  {key:'egri',layer:'bursa',tup:DIKEN.map((p,i)=>[p[0],p[1]+7,p[2],T[i]]),r:2},
  {key:'kambur',layer:'pato',seg:'kr8',elips:[-76,2,1205,24,9,36]},
  {key:'mezura',layer:'bursa',tup:MEZ,r:2.2},
  {key:'interkostal',layer:'kas',tup:IK,r:1.8},
  {key:'kirik',layer:'pato',seg:'kr7',elips:[-139,-111,1166,4,8,6]},
  {key:'kt_eklem',layer:'kikirdak',seg:'t6',elips:[-37,-16,1274,5,4,6]},
  {key:'kv_eklem',layer:'kikirdak',seg:'t6',elips:[-15,-40,1272,4.5,4,7]},
  {key:'faset',layer:'kikirdak',seg:'t6',elips:[-12,-20,1255,5,3,5],don:[-30,0,0]}],
 eklem,
 gizli:['egri','kambur','mezura','interkostal','kirik'],
 ankraj:{omur:'t6',egri:'egri',kaburga:'kot_r6',kambur:'kambur',mezura:'mezura',interkostal:'interkostal',sternum:'sternum',kirik:'kirik',kt_eklem:'kt_eklem',
  diken:[-1,6,1236,'t6'],faset:'faset',kuvvet:[-73,6,1256,'kr6']},
 ankrajTest:{adams:{omur:'t8',kaburga:'kot_r8'},torakal_pa:{kuvvet:[-1,8,1238,'t6']},kot_kompresyon:{kuvvet:[-1,-214,1245,'st'],kaburga:'kot_r7'},torakal_rotasyon:{kaburga:'kot_r5'}},
 tur:{interkostal:'kas',omur:'odak'},
 adlar:{egri:'Skolyoz eğrisi (diken çıkıntıları)',kambur:'Kaburga kamburu (sağ)',mezura:'Mezura (4. kaburga aralığı)',interkostal:'Dış interkostal kas lifleri (sağ 4. aralık)',
  kirik:'Kaburga kırığı (sağ 7. kaburga)',kt_eklem:'Kostotransvers eklem (sağ 6. kaburga)',kv_eklem:'Kostovertebral eklem (sağ 6. kaburga başı)',faset:'T6-T7 faset eklemi (sağ)',
  ...Object.fromEntries(T.map(s=>[s,s.toUpperCase()+' omuru'])),
  ...Object.fromEntries(Object.keys(KOT).map(k=>['kot_'+k,`${k[0]==='r'?'Sağ':'Sol'} ${k.slice(1)}. kaburga`])),
  ...Object.fromEntries([...Object.keys(KIK),...Object.keys(KIK_ALT)].flatMap(i=>[[`kik_r${i}`,`Sağ ${i}. kaburga kıkırdağı`],[`kik_l${i}`,`Sol ${i}. kaburga kıkırdağı`]])),
  manubrium:'Manubrium sterni',sternum:'Sternum (gövde)',ksifoid:'Ksifoid çıkıntı',skapula:'Skapula',sol_skapula:'Skapula (karşı taraf)',sakrum:'Sakrum',kalca_kemik:'Kalça kemiği',sol_kalca:'Kalça kemiği (karşı taraf)',
  l1:'L1 omuru',l2:'L2 omuru',l3:'L3 omuru',l4:'L4 omuru',l5:'L5 omuru'},
 poz:{
  adams:[{...B({sk:1}),b:'dikarka'},{...B({sk:1,egil:32,fl:14}),b:'adams1'},{...B({sk:1,egil:58,fl:24}),b:'adams'},{...B({sk:1,egil:58,fl:24}),b:'adamsyan'}],
  gogus_ekspansiyon:[{...N(.5),b:'halka'},{...N(0),b:'halka'},{...N(1),b:'halka'},{...N(1),b:'halka'}],
  kot_yaylanma:[{b:'kesit'},{kot_pa:2.5,b:'kesit'},{kot_pa:2.5,b:'kesit'}],
  torakal_rotasyon:[{...B(),b:'rot'},{...B({rot:40}),b:'rot'},{...B({rot:-24}),b:'rot'}],
  torakal_pa:[{b:'arkayan'},{pa:2.5,pa_geri:2.5,b:'arkayan'},{pa:2.5,pa_geri:2.5,b:'arkayan'}],
  kot_kompresyon:[{...N(.5),b:'halka'},{...N(.25,{st_ap:7}),b:'halka'},{...N(-.25),b:'on'}]}};
