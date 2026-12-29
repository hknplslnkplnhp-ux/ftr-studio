// Sakroiliak eklem 3B modeli (js/atlas3b.js). Kemik/kas: BodyParts3D (tools/modeller/si.mjs); L5 bağlam ('govde').
// Yer işaretleri kemik STL'lerinden ölçüldü (19.12.2026, numpy: sakrumun kalça kemiğine 5 mm'den yakın tepeleri = eklem yüzü, eksenel/sagital kesit çizimi):
// sağ SİE yüzü merkezi (-50.1,-60.8,890.6), normal (.9,-.3,.2), uzun eksen (-.2,-.3,.9), yarıçaplar ~30 x 25 mm; ön kenar (-53,-81,881)…(-57,-66,921),
// arka kenar (-45,-36,876)…(-50,-51,917); sol SİE merkezi (51.4,-61.4,893.7); PSIS (-45.8,-13.8,914.1) / (45.8,-13.9,914.8); SİAS (-116,-152.3,901.2);
// promontoryum (0,-94.6,904); sakral orta krista S2 (0,-9,868); sakrum yan-arka krista (-34,-20,860); pubis iç yüzleri x ±5.5 (0,-131,802);
// femur başı sağ (-81.4,-93.1,820.3) / sol (80,-93.1,820.3); diz (-75,-67,422) / (74,-66,418).
// mm: x hastanın soluna + (sağ taraf x negatif), y arkaya +, z yukarı +. bak: sahne yönü [x(sol),y(yukarı),z(ön)], 4. öğe uzaklık, 5. öğe odak (mm).
// Segmentler: kök (L5, psoas, multifidus, transversus) sabit; sakrum S2 arkasında (interosseöz bağ) nütasyon yapar; ilium (sağ) ve ilium_sol kendi SİE'lerinin
// arkasındaki pivotta birkaç derece döner/kayar (gösterim için abartılı); uyluklar iliumun, bacaklar uyluğun çocuğudur.
// Hasta hep ayakta duran gövdeyle çizilir; sırtüstü (distraksiyon, thigh thrust, Gaenslen, ASLR), yan yatış (kompresyon, uzun dorsal bağ) ve yüzüstü (sakral thrust)
// bakış açısıyla gösterilir.
const L='ligament',KAL=[-81.4,-93.1,820.3],KAL_SOL=[80,-93.1,820.3];
// Kemer: pelvisi trokanterlerin hemen üstünde saran elips (yatay düzlem)
const KEMER=Array.from({length:25},(_,i)=>{const t=i/24*Math.PI*2;return[+(Math.cos(t)*142).toFixed(1),+(-75+Math.sin(t)*74).toFixed(1),835]});
export const MODEL={not:'Sakroiliak eklem yüzü, ön, arka-interosseöz ve uzun dorsal sakroiliak bağlar, simfiz, pelvis kemeri ve ağrı alanı şematiktir. Sakrum ile iki ilium ayrı parçalardır; eklemdeki gerçek hareket birkaç derece ya da milimetredir, burada görünür olsun diye abartılmıştır. Sırtüstü, yan yatış ve yüzüstü konumlar gövde döndürülmeden bakış açısıyla gösterilir.',
 ad:'Etkileşimli sakroiliak eklem anatomisi',dosya:'si',merkez:[-20,-70,860],odak:[-30,-60,880],uzak:6,ilk:'arkayan',
 bak:{on:[0,.12,1,6.4,[0,-80,870]],yan:[-1,.1,.1,6.2,[-30,-65,870]],ic:[1,.1,.1,6.2,[0,-65,870]],arka:[-.2,.2,-1,5.8,[-15,-35,880]],ust:[0,1,.2,6.6,[0,-75,875]],
  halka:[0,1,.4,6.8,[0,-75,880]],arkayan:[-.8,.25,-.6,5.4,[-30,-50,880]],arkayakin:[-.35,.15,-1,3.6,[-35,-20,885]],onyan:[-.7,.2,.7,6,[-30,-80,870]],
  ttyan:[-1,.25,.1,16,[-60,-300,790]],gyan:[-1,.15,.15,16,[-20,-150,790]],aslr:[-1,.12,.2,17,[-50,-170,690]],gillet:[-.3,.15,-1,9.5,[-40,-90,790]]},
 seg:{sakrum:{pivot:[0,-40,880]},ilium:{pivot:[-46,-42,888]},ilium_sol:{pivot:[46,-42,888]},
  uyluk:{pivot:KAL,ebeveyn:'ilium'},bacak:{pivot:[-75,-67,422],ebeveyn:'uyluk'},uyluk_sol:{pivot:KAL_SOL,ebeveyn:'ilium_sol'},bacak_sol:{pivot:[74,-66,418],ebeveyn:'uyluk_sol'}},
 parca:{sakrum:'sakrum',piriformis:'sakrum',kalca_kemik:'ilium',iliakus:'ilium',gmax:'ilium',sol_kalca:'ilium_sol',femur:'uyluk',rektus_femoris:'uyluk',tibia:'bacak',fibula:'bacak',
  sol_femur:'uyluk_sol',sol_tibia:'bacak_sol'},
 sema:[
  {key:'si_eklem',layer:'kikirdak',seg:'sakrum',elips:[-50.1,-60.8,890.6,2.5,25,31],don:[20.8,-13.6,14.7]},
  {key:'si_eklem_sol',layer:'kikirdak',seg:'sakrum',elips:[51.4,-61.4,893.7,2.5,25,31],don:[-159.2,-13.6,-165.3]},
  {key:'lig_on',layer:L,tup:[[-46,-86,878,'sakrum'],[-60,-86,884,'ilium'],[-50,-89,892,'sakrum'],[-64,-84,898,'ilium'],[-51,-80,906,'sakrum'],[-64,-74,912,'ilium'],[-51,-70,920,'sakrum']],r:2.2},
  {key:'lig_arka',layer:L,tup:[[-36,-27,872,'sakrum'],[-48,-33,880,'ilium'],[-35,-29,884,'sakrum'],[-44,-24,894,'ilium'],[-30,-33,898,'sakrum'],[-38,-21,906,'ilium'],[-27,-42,910,'sakrum']],r:2.6},
  {key:'lig_uzun',layer:L,tup:[[-45,-9,910,'ilium'],[-43,-8,896,'ilium'],[-39,-14,876,'sakrum'],[-35,-15,856,'sakrum'],[-30,-16,842,'sakrum']],r:2.4},
  {key:'simfiz',layer:'kikirdak',elips:[0,-131,801,4.5,9,17]},
  {key:'kemer',layer:'bursa',tup:KEMER,r:5},
  {key:'agri',layer:'pato',elips:[-40,-3,892,10,4,13]}],
 eklem:{nut:{seg:'sakrum',eksen:[1,0,0]},sak_on:{seg:'sakrum',eksen:[0,-1,0],kay:1},
  il_arka:{seg:'ilium',eksen:[-1,0,0]},il_ac:{seg:'ilium',eksen:[0,0,-1]},il_kay:{seg:'ilium',eksen:[0,1,0],kay:1},
  sol_arka:{seg:'ilium_sol',eksen:[-1,0,0]},sol_ac:{seg:'ilium_sol',eksen:[0,0,1]},
  kalca:{seg:'uyluk',eksen:[-1,0,0]},abd:{seg:'uyluk',eksen:[0,1,0]},diz:{seg:'bacak',eksen:[1,0,0]},kalca_sol:{seg:'uyluk_sol',eksen:[-1,0,0]},diz_sol:{seg:'bacak_sol',eksen:[1,0,0]}},
 gizli:['agri','kemer','gmax','transversus','psoas','iliakus','rektus_femoris'],
 ankraj:{sakrum:'sakrum',ilium:'kalca_kemik',ilium_karsi:'sol_kalca',si_eklem:'si_eklem',lig_on:'lig_on',lig_arka:'lig_arka',lig_uzun:'lig_uzun',agri:'agri',
  femur:'femur',bacak:'tibia',kas:'transversus',kemer:'kemer',simfiz:'simfiz',psis:[-46,-12,912,'ilium'],s2:[0,-9,868,'sakrum']},
 tur:{psis:'olcum',s2:'olcum',kemer:'sikisma'},
 ankrajTest:{aslr:{bacak:'femur'}},
 turTest:{si_distraksiyon:{si_eklem:'odak'},thigh_thrust:{si_eklem:'odak'},gaenslen:{si_eklem:'odak'},aslr:{si_eklem:'odak'},uzun_dorsal:{lig_uzun:'olcum'}},
 adlar:{si_eklem:'Sakroiliak eklem (sağ)',si_eklem_sol:'Sakroiliak eklem (sol)',lig_on:'Ön sakroiliak bağ',lig_arka:'Arka ve interosseöz sakroiliak bağlar',
  lig_uzun:'Uzun dorsal sakroiliak bağ',simfiz:'Simfizis pubis',kemer:'Pelvis kemeri (ya da iki elle yandan bası)',agri:'Tanıdık ağrı alanı (PSIS altı)',
  sakrum:'Sakrum',l5:'L5 omuru',kalca_kemik:'Kalça kemiği (ilium, sağ)',sol_kalca:'Kalça kemiği (karşı taraf)',femur:'Femur',tibia:'Tibia',fibula:'Fibula',
  sol_femur:'Femur (karşı taraf)',sol_tibia:'Tibia (karşı taraf)',psoas:'Psoas major',iliakus:'İliakus',piriformis:'Piriformis',gmax:'Gluteus maksimus',
  multifidus:'Multifidus',transversus:'Transversus abdominis',rektus_femoris:'Rektus femoris'},
 poz:{
  si_distraksiyon:[{b:'halka'},{b:'halka'},{il_ac:5,sol_ac:5,b:'halka'},{il_ac:5,sol_ac:5,b:'arka'}],
  si_kompresyon:[{b:'halka'},{b:'halka'},{il_ac:-3.5,sol_ac:-3.5,b:'halka'},{il_ac:-3.5,sol_ac:-3.5,b:'arka'}],
  thigh_thrust:[{kalca:90,abd:-10,diz:95,b:'ttyan'},{kalca:90,abd:-10,diz:95,b:'arkayan'},{kalca:90,abd:-10,diz:95,il_kay:3.5,il_arka:2,b:'arkayan'},{kalca:90,abd:-10,diz:95,il_kay:3.5,il_arka:2,b:'arka'}],
  gaenslen:[{b:'yan'},{kalca_sol:115,diz_sol:120,sol_arka:4,b:'gyan'},{kalca_sol:115,diz_sol:120,sol_arka:4,kalca:-15,abd:8,diz:30,il_arka:-4,b:'gyan'},
   {kalca_sol:115,diz_sol:120,sol_arka:5,kalca:-18,abd:8,diz:30,il_arka:-5,b:'arkayan'}],
  sakral_thrust:[{b:'arka'},{nut:4,sak_on:2,b:'arkayan'},{nut:4,sak_on:2,b:'arka'}],
  aslr:[{b:'aslr'},{kalca:20,il_arka:-1.5,b:'aslr'},{kalca:20,il_arka:-1.5,b:'arkayan'},{kalca:20,il_ac:-2,sol_ac:-2,b:'onyan'}],
  uzun_dorsal:[{b:'arka'},{b:'arkayakin'},{b:'arkayakin'}],
  si_gillet:[{b:'arka'},{kalca:90,diz:90,il_arka:7,b:'gillet'},{kalca:90,diz:90,il_arka:.5,b:'arka'}]}};
