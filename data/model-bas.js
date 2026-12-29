// Baş-boyun bölge 3B modeli (js/atlas3b.js). Kemik/kas: BodyParts3D (tools/modeller/bas.mjs).
// Yer işaretleri kemik STL'lerinden ölçüldü (19.12.2026): sağ kondil başı merkezi (-42.5,-106,1509), tepesi z 1514.5 (y -112…-100, x -51…-35); sol kondil (41,-105,1510);
// glenoid fossa tavanı z≈1518 (-43,-105); artiküler tümsek ≈(-43,-119,1511); üst orta kesicilerin kesici kenarı z 1465 (y -188), alt orta kesiciler z 1442-1466 (y -184…-166); menton (4,-172,1436);
// sağ petröz kemik gövdesi y -88 kesitinde x -60…-18, z 1503-1530: vestibül (-38,-86,1514) seçildi. İç kulak yaklaşık 2 kat büyütülmüş şematiktir.
// mm: x hastanın soluna + (sağ taraf x negatif), y arkaya +, z yukarı +. bak: sahne yönü [x(sol),y(yukarı),z(ön)], 4. öğe uzaklık, 5. öğe odak (mm).
// Segment zinciri: govde (T1, klavikulalar, manubrium; yat = sırtüstü, gdon = gövde dönmesi) → boyun (C3-C7, aksis, SCM) → kafa (atlas, kafatası, çiğneme kasları, iç kulak)
// → cene (mandibula, alt kesiciler; ac = açma, kay = öne kayma, cl/lx = yana kaydırma), disk (TME diski, öne kayar), oto/oto_h (kanal içindeki otokonyalar kanal ekseninde döner).
const V=[-38,-86,1514],R=6.5,f=x=>+x.toFixed(2);
const N=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],T=(c,...k)=>c.map((x,j)=>f(x+k.reduce((s,[m,v])=>s+m*v[j],0)));
const U=[0,0,1],nP=N([1,1,0]),nA=N([1,-1,0]),nH=N([0,.5,.866]),dP=N([-1,1,0]),dA=N([-1,-1,0]),eH=[-1,0,0],fH=X(nH,eH);
const CP=T(V,[R*.75,dP],[-R*.45,U]),CA=T(V,[R*.35,dA],[R*.85,U]),CH=T(V,[R*.95,eH],[-R*.3,fH]);
// kanal yayı: merkez c, düzlem normali n, boşluk vestibüle bakar; t0..t1 derece
const yay=(c,n,t0=38,t1=322,k=16)=>{const w=V.map((x,j)=>x-c[j]),d=w.reduce((s,x,j)=>s+x*n[j],0),a=N(w.map((x,j)=>x-d*n[j])),b=X(n,a);
 return Array.from({length:k+1},(_,i)=>{const t=(t0+(t1-t0)*i/k)*Math.PI/180;return[...T(c,[R*Math.cos(t),a],[R*Math.sin(t),b]),'kafa']})};
const KP=yay(CP,nP),KA=yay(CA,nA),KH=yay(CH,nH);
const AMP=KP[0][2]<KP[KP.length-1][2]?KP[0]:KP[KP.length-1],OTO=KP[0][2]<KP[KP.length-1][2]?KP[5]:KP[KP.length-6],OTOH=KH[KH.length-5];
const S=['kafa','boyun'],PAY={fl:[.5,.5],lat:[.4,.6],rot:[.65,.35]};
// baş hareketi (+ fleksiyon, + sağa yana eğilme, + sağa dönme) iki segmente paylaştırılır
const B=({fl=0,lat=0,rot=0}={},e={})=>{const o={...e};S.forEach((s,i)=>{if(fl)o['fl_'+s]=fl*PAY.fl[i];if(lat)o['lat_'+s]=lat*PAY.lat[i];if(rot)o['rot_'+s]=rot*PAY.rot[i]});return o};
const eklem={yat:{seg:'govde',eksen:[-1,0,0]},gdon:{seg:'govde',eksen:[0,0,1]}};
S.forEach(s=>Object.assign(eklem,{['fl_'+s]:{seg:s,eksen:[1,0,0]},['lat_'+s]:{seg:s,eksen:[0,-1,0]},['rot_'+s]:{seg:s,eksen:[0,0,-1]}}));
Object.assign(eklem,{ac:{seg:'cene',eksen:[1,0,0]},kay:{seg:'cene',eksen:[0,-1,-.45],kay:1},cl:{seg:'cene',eksen:[0,0,-1]},lx:{seg:'cene',eksen:[-1,0,0],kay:1},
 dk:{seg:'disk',eksen:[0,-1,-.45],kay:1},oto:{seg:'oto',eksen:nP},oto_h:{seg:'oto_h',eksen:nH}});
const SIRT={yat:90},ACIK={ac:26,kay:11,dk:7},YARIM={ac:12,kay:1.5,dk:1};
export const MODEL={not:'İç kulak (semisirküler kanallar yaklaşık 2 kat büyütülmüş, vestibül, koklea, vestibüler sinir), otokonyalar, kupula, TME diski, kondil kıkırdağı, glenoid fossa kenarı, artiküler tümsek, cetvel, orta hat çizgisi ve hedef şematiktir. Çiğneme kasları ve SCM kafatası ile çene (ya da gövde) arasında esner (yaklaşık). Sırtüstü konumda tüm gövde döndürülür.',
 ad:'Etkileşimli baş-boyun, iç kulak ve çene eklemi anatomisi',dosya:'bas',merkez:[0,-100,1480],odak:[-10,-110,1500],uzak:5.6,ilk:'yanon',
 bak:{on:[-.05,.08,1,5.6,[0,-120,1490]],yan:[-1,.08,.05,5.6,[-20,-100,1495]],arka:[.05,.12,-1,5.6,[0,-60,1495]],ic:[1,.08,.05,5.6,[0,-100,1495]],ust:[-.08,1,.3,5.6,[0,-100,1530]],
  yanon:[-.75,.12,.65,5.4,[-15,-110,1495]],
  kulak:[-1,.12,.18,1.9,[-40,-88,1514]],kulaku:[-.35,1,.25,2.4,[-38,-86,1514]],
  kulak45:[-1,.12,.18,1.9,[-29,-59,1514]],kulaksirt:[-.9,-.55,.2,1.6,[-28,-46,1422]],sirt:[-1,.22,.1,4.2,[-35,-28,1455]],
  yatay0:[-.6,.6,.5,2.4,[-38,-45,1515]],yatay1:[-.35,-.9,.25,2.2,[-15,-28,1478]],yatay3:[-.6,.6,.5,2.6,[0,-62,1546]],
  ustgen:[-.05,1,.6,7.4,[0,-130,1470]],ustbas:[-.08,1,.3,7,[0,-200,1530]],ustkulak:[-.15,1,.2,2.6,[-38,-108,1511]],
  tme:[-1,.06,.12,2.2,[-43,-110,1505]],tmegenis:[-1,.08,.2,3.6,[-30,-130,1490]],yuz:[-.05,.04,1,3.4,[0,-160,1480]]},
 seg:{govde:{pivot:[0,-80,1470]},boyun:{pivot:[0,-78,1390],ebeveyn:'govde'},kafa:{pivot:[0,-86,1484],ebeveyn:'boyun'},
  cene:{pivot:[0,-106,1511],ebeveyn:'kafa'},disk:{pivot:[-43,-107,1516],ebeveyn:'kafa'},oto:{pivot:CP,ebeveyn:'kafa'},oto_h:{pivot:CH,ebeveyn:'kafa'}},
 // esneyen kaslar (motor cilası 19.12.2026): köken segmenti -> sokulma segmenti, ara tepeler eksen boyunca karışır
 kas:{scm:['govde','kafa'],masseter:{seg:['kafa','cene'],lo:.15,hi:.55},temporal:{seg:['kafa','cene'],lo:.55,hi:.9},pterygoid:{seg:['kafa','cene'],eksen:[[-27,-127,1494],[-39,-106,1514]]},pterygoid_ust:{seg:['kafa','disk'],eksen:[[-23,-128,1518],[-42,-109,1511]]},
  pterygoid_sol:{seg:['kafa','cene'],eksen:[[26,-127,1494],[38,-105,1514]]},pterygoid_med:{seg:['kafa','cene'],eksen:[[-19,-121,1513],[-35,-115,1465]]}},
 parca:{t1:'govde',klavikula_sag:'govde',klavikula_sol:'govde',manubrium:'govde',c3:'boyun',c4:'boyun',c5:'boyun',c6:'boyun',c7:'boyun',axis:'boyun',scm:'boyun',
  atlas:'kafa',oksipital:'kafa',frontal:'kafa',parietal_sag:'kafa',parietal_sol:'kafa',temporal_sag:'kafa',temporal_sol:'kafa',sfenoid:'kafa',maksilla_sag:'kafa',maksilla_sol:'kafa',
  zigoma_sag:'kafa',zigoma_sol:'kafa',goz:'kafa',kesici_ust_sag:'kafa',kesici_ust_sol:'kafa',masseter:'kafa',temporal:'kafa',pterygoid:'kafa',pterygoid_ust:'kafa',pterygoid_sol:'kafa',pterygoid_med:'kafa',
  mandibula:'cene',kesici_alt_sag:'cene',kesici_alt_sol:'cene'},
 sema:[
  {key:'kanal_arka',layer:'bursa',tup:KP,r:1},{key:'kanal_on',layer:'bursa',tup:KA,r:1},{key:'kanal_yatay',layer:'bursa',tup:KH,r:1},
  {key:'vestibul',layer:'bursa',seg:'kafa',elips:[...V,3.4,2.8,3]},{key:'koklea',layer:'bursa',seg:'kafa',halka:[...T(V,[4,[1,0,0]],[-5,[0,1,0]],[-2.5,U]),2.6,.95,320],don:[60,0,40]},
  {key:'kupula',layer:'pato',seg:'kafa',elips:[...AMP.slice(0,3),1.7,1.7,1.7]},
  {key:'otokonya',layer:'kord',seg:'oto',elips:[...OTO.slice(0,3),1.2,1.2,1.2]},{key:'oto_yatay',layer:'kord',seg:'oto_h',elips:[...OTOH.slice(0,3),1.2,1.2,1.2]},
  {key:'n_vest',layer:'sinir',tup:[[-34.5,-85,1514,'kafa'],[-28,-83,1514,'kafa'],[-20,-80,1513,'kafa'],[-11,-77,1511,'kafa']],r:1.1},
  {key:'kondil',layer:'kikirdak',seg:'cene',elips:[-42.5,-106,1512.6,8.6,5.4,2.4],yarim:1},
  {key:'disk',layer:'disk',seg:'disk',elips:[-43,-107.5,1516.2,9,6.2,1.4]},
  {key:'fossa',layer:'kikirdak',seg:'kafa',halka:[-43,-105.5,1516.5,8.5,.75],don:[90,0,0]},
  {key:'tumsek',layer:'kikirdak',seg:'kafa',elips:[-43,-119,1511,6.5,3.6,2.6]},
  {key:'cetvel',layer:'bursa',tup:[[1,-193,1478,'kafa'],[1,-193,1466,'kafa'],[1,-189,1458,'cene'],[1,-188,1448,'cene']],r:1.1},
  {key:'orta',layer:'pato',tup:[[0,-192,1492,'kafa'],[0,-191,1476,'kafa'],[0,-186,1460,'cene'],[0,-184,1446,'cene']],r:.6},
  {key:'hedef',layer:'bursa',seg:'kok',elips:[0,-380,1528,7,7,7]}],
 eklem,
 gizli:['hedef','cetvel','orta'],
 ankraj:{kanal:'kanal_arka',otokonya:'otokonya',kupula:'kupula',goz:'goz',hedef:'hedef',bas:'frontal',vest:'vestibul',govde:'manubrium',boyun:'c4',
  kondil:'kondil',disk:'disk',fossa:'fossa',cetvel:'cetvel',masseter:'masseter',temporal:'temporal',orta:'orta',pterygoid:'pterygoid'},
 ankrajTest:{supin_roll:{kanal:'kanal_yatay',otokonya:'oto_yatay'},tme_lateral:{pterygoid:'pterygoid_sol'}},
 tur:{kanal:'odak',fossa:'odak'},
 turTest:{tme_aciklik:{kondil:'odak'},tme_lateral:{kondil:'odak'}},
 adlar:{kanal_arka:'Arka semisirküler kanal (sağ)',kanal_on:'Ön semisirküler kanal',kanal_yatay:'Yatay (lateral) semisirküler kanal (sağ)',vestibul:'Vestibül (utrikül ve sakkül)',koklea:'Koklea',
  kupula:'Kupula (ampulla içinde)',otokonya:'Kopmuş otokonyalar',oto_yatay:'Kopmuş otokonyalar (yatay kanal)',n_vest:'Vestibüler sinir',kondil:'Mandibula kondili (sağ)',disk:'TME eklem diski',
  fossa:'Glenoid (mandibular) fossa',tumsek:'Artiküler tümsek',cetvel:'Cetvel (kesiciler arası mesafe)',orta:'Kesici diş orta hattı',hedef:'Hedef (hekimin parmağı)',
  temporal_sag:'Temporal kemik (sağ)',mandibula:'Mandibula',goz:'Göz küreleri',masseter:'Masseter (sağ)',temporal:'Temporalis (sağ)',pterygoid:'Lateral pterigoid, alt baş (sağ)',
  pterygoid_ust:'Lateral pterigoid, üst baş (sağ)',pterygoid_sol:'Lateral pterigoid, alt baş (sol)',pterygoid_med:'Medial pterigoid (sağ)',scm:'Sternokleidomastoid (sağ)',
  atlas:'Atlas (C1)',axis:'Aksis (C2)',c4:'C4 omuru',frontal:'Kafa (frontal kemik)',manubrium:'Gövde (manubrium)'},
 poz:{
  dix_hallpike:[{...B(),b:'kulak'},{...B({rot:45}),b:'kulak45'},{...B({rot:45,fl:-20},{...SIRT,oto:100}),b:'kulaksirt'},{...B({rot:45,fl:-20},{...SIRT,oto:100}),b:'sirt'}],
  supin_roll:[{...B({fl:30},{...SIRT,oto_h:-140}),b:'yatay0'},{...B({fl:30,rot:80},{...SIRT,oto_h:-80}),b:'yatay1'},{...B({fl:30},{...SIRT,oto_h:-140}),b:'yatay0'},{...B({fl:30,rot:-80},{...SIRT,oto_h:-220}),b:'yatay3'}],
  hit:[{...B({fl:25}),b:'ustbas'},{...B({fl:25,rot:6}),b:'ustbas'},{...B({fl:25,rot:18}),b:'ustkulak'},{...B({fl:25,rot:18}),b:'ustkulak'}],
  spnt:[{...B(),b:'ustgen'},{...B({rot:45},{gdon:45}),b:'ustgen'},{...B({rot:45},{gdon:45}),b:'ustgen'},{...B({rot:-45},{gdon:-45}),b:'ustgen'}],
  tme_aciklik:[{...B(),b:'tme'},{...B({},YARIM),b:'tme'},{...B({},ACIK),b:'tme'},{...B({},ACIK),b:'yuz'}],
  tme_yukleme:[{...B(),b:'tmegenis'},{...B({},{ac:10,kay:1.5,dk:1}),b:'tmegenis'},{...B(),b:'tme'},{...B(),b:'tmegenis'}],
  tme_palpasyon:[{...B(),b:'tme'},{...B({},{ac:20,kay:8,dk:6}),b:'tme'},{...B(),b:'tmegenis'},{...B(),b:'tme'}],
  tme_lateral:[{...B(),b:'yuz'},{...B({},{ac:18,kay:5,dk:3,cl:3,lx:-1.5}),b:'yuz'},{...B({},{cl:7,lx:-3}),b:'yuz'},{...B({},{cl:-7,lx:3}),b:'yuz'}]}};
