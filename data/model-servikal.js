// Servikal bölge 3B modeli (js/atlas3b.js). Kemik/kas, sağ subklavian arter: BodyParts3D (tools/modeller/servikal.mjs).
// Yer işaretleri kemik STL'lerinden ölçüldü (19.12.2026): disk merkezleri (orta hat, gövde ortası) C2-3 (0,-89.7,1456.5), C3-4 (0,-90,1441), C4-5 (0,-90.2,1425.3),
// C5-6 (0,-89.6,1409.4), C6-7 (0,-86.6,1394.2), C7-T1 (0,-82,1380); kanal ortası y≈-74 (C3-C6), -67 (C7); dens merkezi (0,-89.8,1484), tepe z 1489.3;
// oksipital kondiller (0,-72,1492); sağ C5-6 foramen ≈(-17,-80,1410); skalen aralığı (ön/orta skalen arası) z 1385 (-39,-94), z 1370 (-46,-97);
// 1. kaburga üstü z 1360 (-57,-95); humerus başı küre uydurma (-162,-72,1326) r 21; dirsek (epikondiller ortası) (-210,-63,1052).
// mm: x hastanın soluna + (sağ taraf x negatif), y arkaya +, z yukarı +. bak: sahne yönü [x(sol),y(yukarı),z(ön)], 4. öğe uzaklık, 5. öğe odak (mm).
// Segment zinciri (kök sabit: C7, T1, kaburga dışı omuz kuşağı, kaslar): c6 (C6-7 diskinde) → c5 → c34 → c2 → atlas (dens ekseni) → kafa (oksipital kondiller);
// boyun hareketi B() ile segmentlere dağıtılır. Kol: kol (glenohumeral) → onkol (dirsek). 1. kaburga kendi segmentinde (derin nefeste yükselir).
const L='ligament',S=['kafa','atlas','c2','c34','c5','c6'];
// boyun hareketinin segment payları: fleksiyon (+ öne), yana eğilme (+ sağa), rotasyon (+ sağa), z (mm/segment: + distraksiyon, − kompresyon)
const PAY={fl:[.22,.08,.14,.26,.15,.15],lat:[.08,.04,.18,.3,.2,.2],rot:[0,.5,.12,.18,.1,.1]};
const B=({fl=0,lat=0,rot=0,z=0,ata=0,cene=0,nod=0}={},kol={})=>{const o={...kol};S.forEach((s,i)=>{if(fl)o['fl_'+s]=fl*PAY.fl[i];if(lat)o['lat_'+s]=lat*PAY.lat[i];if(rot)o['rot_'+s]=rot*PAY.rot[i];if(z)o['z_'+s]=z});
 if(nod)o.fl_kafa=(o.fl_kafa||0)+nod;if(ata)o.ata=ata;if(cene)o.cene=cene;return o};
const eklem={};S.forEach(s=>Object.assign(eklem,{['fl_'+s]:{seg:s,eksen:[1,0,0]},['lat_'+s]:{seg:s,eksen:[0,-1,0]},['rot_'+s]:{seg:s,eksen:[0,0,-1]},['z_'+s]:{seg:s,eksen:[0,0,1],kay:1}}));
Object.assign(eklem,{ata:{seg:'atlas',eksen:[0,-1,0],kay:1},cene:{seg:'kafa',eksen:[0,-1,0],kay:1},
 abd:{seg:'kol',eksen:[0,1,0]},omfl:{seg:'kol',eksen:[-1,0,0]},er:{seg:'kol',eksen:[0,0,-1]},dirsek:{seg:'onkol',eksen:[-1,0,0]},nefes:{seg:'kot',eksen:[-1,0,0]}});
const KOK_ORT=[-46,-97,1372,'kok'];
export const MODEL={not:'Diskler, sinir kökleri (C5-C7), omurilik, foramen halkası, transvers bağ, brakiyal pleksus, medyan sinir, disk fıtığı/lezyon ve basınç yastığı şematiktir. Kaslar (skalenler, SCM, longus colli) kökenleriyle sokulmaları arasında esner (yaklaşık); boyun hareketi omur segmentlerine bölünerek gösterilir.',
 ad:'Etkileşimli boyun (servikal omurga) anatomisi',dosya:'servikal',merkez:[-40,-80,1420],odak:[-12,-84,1445],uzak:6,ilk:'onyan',
 bak:{on:[-.12,.1,1,6.2,[-30,-90,1440]],yan:[-1,.1,.06,6,[-5,-78,1450]],arka:[.1,.15,-1,6,[-20,-60,1440]],onyan:[-.75,.15,.65,5.8,[-15,-84,1445]],
  ust:[0,1,-.3,5.2,[0,-80,1480]],
  foramen:[-.8,.12,.58,3.4,[-14,-82,1412]],kanal:[-1,.08,.05,4.4,[0,-80,1425]],dens:[-1,.1,.12,3.4,[0,-84,1478]],
  skalen:[-.25,.1,1,4.4,[-45,-98,1380]],kolon:[-.15,.12,1,9,[-110,-90,1380]],kolust:[-.15,.15,1,11.5,[-190,-90,1450]],kolab:[-.1,.2,1,13,[-300,-90,1340]],yanuz:[-1,.12,.25,7,[-40,-85,1440]]},
 seg:{c6:{pivot:[0,-85,1394]},c5:{pivot:[0,-87,1409.5],ebeveyn:'c6'},c34:{pivot:[0,-87,1425],ebeveyn:'c5'},c2:{pivot:[0,-87,1456.5],ebeveyn:'c34'},
  atlas:{pivot:[0,-88,1478],ebeveyn:'c2'},kafa:{pivot:[0,-76,1490],ebeveyn:'atlas'},
  kot:{pivot:[-28,-66,1386]},kol:{pivot:[-162,-72,1326]},onkol:{pivot:[-210,-63,1052],ebeveyn:'kol'}},
 // esneyen kaslar (motor cilası 19.12.2026): köken segmenti -> sokulma segmenti, ara tepeler eksen boyunca karışır
 kas:{scm:['kok','kafa'],skalen_on:{seg:['kot','c5','c34'],nok:[[-51,-104,1360],[-35,-97,1405],[-22,-92,1430]]},skalen_orta:{seg:['kot','c5','c34'],nok:[[-51,-96,1365],[-36,-87,1410],[-24,-83,1450]]},longus_colli:['kok','c6','c5','c34','c2','atlas']},
 parca:{oksipital:'kafa',frontal:'kafa',parietal_sag:'kafa',parietal_sol:'kafa',temporal_sag:'kafa',temporal_sol:'kafa',maksilla_sag:'kafa',maksilla_sol:'kafa',mandibula:'kafa',
  atlas:'atlas',axis:'c2',c3:'c34',c4:'c34',c5:'c5',c6:'c6',kot1:'kot',humerus:'kol',radius:'onkol',ulna:'onkol'},
 sema:[
  {key:'disk23',layer:'disk',seg:'c34',elips:[0,-89.7,1456.5,13,8,2.2]},{key:'disk34',layer:'disk',seg:'c34',elips:[0,-90,1441,13.5,8,2.2]},
  {key:'disk45',layer:'disk',seg:'c5',elips:[0,-90.2,1425.3,14,8,2.2]},{key:'disk56',layer:'disk',seg:'c6',elips:[0,-89.6,1409.4,14.5,8,2.3]},
  {key:'disk67',layer:'disk',seg:'kok',elips:[0,-86.6,1394.2,15,8,2.3]},
  {key:'fitik',layer:'pato',seg:'c6',elips:[-9,-81.5,1410,4.5,3.4,3]},
  {key:'lezyon',layer:'pato',seg:'c6',elips:[0,-80.6,1409.5,6.5,2.8,3.4]},
  {key:'kord',layer:'kord',tup:[[0,-64,1530,'kafa'],[0,-68,1500,'kafa'],[0,-73,1483,'atlas'],[0,-74,1468,'c2'],[0,-74,1448,'c34'],[0,-74.5,1433,'c34'],[0,-75,1417,'c5'],[0,-73,1401,'c6'],[0,-67,1387,'kok'],[0,-60,1372,'kok'],[0,-55,1350,'kok']],r:4.4},
  {key:'foramen',layer:'kikirdak',seg:'c6',halka:[-17,-80,1411,5.2,1.1],don:[0,-45,0]},
  {key:'kok5',layer:'sinir',tup:[[-4,-75,1429,'c34'],[-11,-77,1427,'c34'],[-17,-80,1426,'c5'],[-24,-87,1421,'c5'],[-31,-93,1410,'kok'],[-38,-95,1392,'kok'],KOK_ORT],r:1.9},
  {key:'kok6',layer:'sinir',tup:[[-4,-74.5,1414,'c5'],[-11,-77,1412,'c5'],[-17,-80,1410,'c6'],[-25,-87,1404,'c6'],[-33,-93,1393,'kok'],[-40,-95,1382,'kok'],KOK_ORT],r:2.1},
  {key:'kok7',layer:'sinir',tup:[[-4,-71,1398,'c6'],[-11,-74,1396,'c6'],[-17,-77,1394,'kok'],[-26,-85,1388,'kok'],[-36,-92,1380,'kok'],KOK_ORT],r:1.9},
  {key:'pleksus',layer:'sinir',tup:[KOK_ORT,[-52,-99,1362,'kok'],[-64,-99,1352,'kok'],[-85,-95,1342,'kok'],[-110,-88,1330,'kok'],[-128,-82,1318,'kok'],[-140,-79,1312,'kok']],r:3.2},
  {key:'n_medyan',layer:'sinir',tup:[[-140,-79,1312,'kok'],[-151,-81,1300,'kol'],[-160,-82,1270,'kol'],[-163,-82,1240,'kol'],[-176,-82,1170,'kol'],[-190,-82,1100,'kol'],[-200,-80,1055,'kol'],[-212,-80,1010,'onkol'],[-228,-96,930,'onkol'],[-247,-114,840,'onkol']],r:2.2},
  {key:'lig_trans',layer:L,tup:[[-10,-85,1482,'atlas'],[-5,-80.5,1483,'atlas'],[0,-79.5,1483,'atlas'],[5,-80.5,1483,'atlas'],[10,-85,1482,'atlas']],r:1.8},
  {key:'yastik',layer:'bursa',seg:'kok',elips:[0,-30,1428,30,5,22]}],
 eklem,
 gizli:['fitik','lezyon','yastik','n_medyan'],
 ankraj:{foramen:'foramen',kok:'kok6',omur:'c5',fitik:'fitik',sinir:'n_medyan',govde:'t1',bas:'temporal_sag',kord:'kord',lezyon:'lezyon',
  atlas:'atlas',dens:[0,-89,1487,'c2'],c2:'axis',lig_trans:'lig_trans',yastik:'yastik',longus:'longus_colli',scm:'scm',
  skalen_on:'skalen_on',skalen_orta:'skalen_orta',a_subclavia:'a_subklavia',pleksus:'pleksus',kot1:'kot1'},
 tur:{omur:'odak',govde:'odak',bas:'odak'},
 turTest:{adson:{kot1:'sikisma'},roos:{kot1:'sikisma'},bakody:{foramen:'sikisma'},distraksiyon:{foramen:'sikisma'},sharp:{atlas:'odak'}},
 adlar:{disk23:'C2-3 diski',disk34:'C3-4 diski',disk45:'C4-5 diski',disk56:'C5-6 diski',disk67:'C6-7 diski',fitik:'Disk fıtığı (C5-6, sağ arka-yan)',lezyon:'Disk-osteofit basısı (C5-6)',
  kord:'Omurilik',foramen:'C5-6 intervertebral foramen',kok5:'C5 sinir kökü',kok6:'C6 sinir kökü',kok7:'C7 sinir kökü',pleksus:'Brakiyal pleksus',n_medyan:'Medyan sinir',
  lig_trans:'Atlasın transvers bağı',yastik:'Basınç biyofeedback yastığı',a_subklavia:'Subklavian arter',skalen_on:'Ön skalen',skalen_orta:'Orta skalen',scm:'Sternokleidomastoid',
  longus_colli:'Longus colli (derin boyun fleksörü)',kot1:'1. kaburga',atlas:'Atlas (C1)',axis:'Aksis (C2)',c5:'C5 omuru',c6:'C6 omuru',t1:'T1 omuru',temporal_sag:'Kafa (temporal kemik)'},
 poz:{
  spurling:[{...B(),b:'foramen'},{...B({fl:-22,lat:22,rot:14}),b:'foramen'},{...B({fl:-22,lat:24,rot:14,z:-.9}),b:'foramen'}],
  distraksiyon:[{...B(),b:'foramen'},{...B({z:1.6}),b:'foramen'},{...B({z:1.6,fl:4}),b:'foramen'}],
  bakody:[{...B(),b:'kolust'},{...B({lat:-4},{abd:140,omfl:15,er:90,dirsek:125}),b:'kolust'},{...B({lat:-4},{abd:140,omfl:15,er:90,dirsek:125}),b:'foramen'}],
  ultt:[{...B({},{abd:12,dirsek:78}),b:'kolon'},{...B({},{abd:88,dirsek:78}),b:'kolab'},{...B({},{abd:88,er:60,dirsek:78}),b:'kolab'},{...B({},{abd:88,er:60,dirsek:20}),b:'kolab'},{...B({lat:-24},{abd:88,er:60,dirsek:-8}),b:'kolab'}],
  lhermitte:[{...B(),b:'kanal'},{...B({fl:38}),b:'kanal'},{...B({fl:48}),b:'kanal'}],
  hoffmann:[{...B({},{omfl:28,dirsek:72}),b:'kanal'},{...B({},{omfl:28,dirsek:72}),b:'kanal'},{...B({},{omfl:28,dirsek:72}),b:'kanal'}],
  frt:[{...B(),b:'ust'},{...B({fl:55}),b:'yanuz'},{...B({fl:55}),rot_atlas:44,b:'ust'},{...B({fl:55}),rot_atlas:-28,b:'ust'}],
  sharp:[{...B(),b:'dens'},{...B({fl:18,ata:4.5}),b:'dens'},{...B({fl:12}),b:'dens'}],
  ccft:[{...B(),b:'yan'},{...B({nod:5,fl:3}),b:'yan'},{...B({nod:9,fl:5}),b:'yan'},{...B({nod:13,fl:7}),b:'yan'},{...B({nod:5,fl:2,cene:6}),b:'yan'}],
  adson:[{...B(),b:'skalen'},{...B({fl:-18,rot:30}),b:'skalen'},{...B({fl:-18,rot:30},{nefes:7}),b:'skalen'}],
  roos:[{...B(),b:'kolon'},{...B({},{abd:88,er:85,dirsek:80}),b:'kolon'},{...B({},{abd:88,er:85,dirsek:80,nefes:2}),b:'skalen'}]}};
