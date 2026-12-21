// Diz test pozları. pozlar.js bu işlevi kendi yardımcılarıyla çağırır (döngüsel içe aktarma olmasın diye).
// Bacak: RB {kalca:[fleksiyon,abdüksiyon,dış rotasyon],diz,ayak}; sırtüstünde baş −z, tavan +y, hastanın sağı −x (iç yan +x).
export function dizPoz({yay,duz,n3,asagi}){
const P={};
const K={yan:{yer:[-1.75,1.35,.95],bak:[-.12,.82,.45],fov:30},yanUst:{yer:[-1.5,1.75,.85],bak:[-.12,.85,.4],fov:30},
 uc:{yer:[-.2,1.45,2.2],bak:[-.12,.85,.45],fov:30},ayakta:{yer:[-.9,1.0,2.4],bak:[-.05,.72,0],fov:34}};
// hekim sağda, hastaya (+x) dönük; sol eli baş tarafında (−z), sağ eli ayak tarafında (+z)
const yanH=(L,R,e={})=>({yer:[-.8,0,.5],don:90,egil:[24],bas:[28],L,R,...e});
const tutT=(t,dy=0)=>({hedef:['diz>ayakBilek',t,-.01,-.04+dy,0],avuc:[0,1,0],yon:[1,0,0],kapa:.6,basparmak:.4,dirsek:[-.3,-.6,.3]});
const tutF=(t)=>({hedef:['kalca>diz',t,-.01,.06,0],avuc:[0,-1,0],yon:[1,0,0],kapa:.5,basparmak:.4,dirsek:[-.3,-.6,-.3]});
/* LACHMAN: diz 25° */
const lB={kalca:[12,0,10],diz:25};
P.lachman=[
 {durus:'sirtustu',R:asagi,RB:lB,hekim:yanH(null,null),kam:K.yan,ok:[]},
 {durus:'sirtustu',R:asagi,RB:lB,hekim:yanH(tutF(.8),tutT(.15)),kam:K.yan,ok:[]},
 {durus:'sirtustu',R:asagi,RB:lB,hekim:yanH(tutF(.8),tutT(.15,.02)),kam:K.yan,ok:[['kuvvet',duz(['diz>ayakBilek',.15,0,.06,0],[0,.14,0])]]}];
/* ÖN ve ARKA ÇEKMECE: kalça 45°, diz 90°; hekim sedye ucunda */
const kB={kalca:[45,0,0],diz:90};
const ucH=(dy=0)=>({yer:[-.12,0,1.3],don:180,egil:[30],bas:[24],R:{hedef:['diz>ayakBilek',.12,-.06,-.02+dy,.02],avuc:[1,0,0],yon:[0,.7,-.7],kapa:.6,basparmak:.3,dirsek:[-.6,-.5,.2]},L:{hedef:['diz>ayakBilek',.12,.06,-.02+dy,.02],avuc:[-1,0,0],yon:[0,.7,-.7],kapa:.6,basparmak:.3,dirsek:[.6,-.5,.2]}});
const onY=n3([0,.7,.7]);
P.diz_on_cekmece=[
 {durus:'sirtustu',R:asagi,RB:kB,hekim:ucH(),kam:K.yan,ok:[]},
 {durus:'sirtustu',R:asagi,RB:kB,hekim:ucH(),kam:K.yan,ok:[]},
 {durus:'sirtustu',R:asagi,RB:kB,hekim:ucH(.02),kam:K.yan,ok:[['kuvvet',duz(['diz>ayakBilek',.15,0,0,0],onY.map(x=>x*.15))]]}];
P.diz_arka_cekmece=[
 {durus:'sirtustu',R:asagi,RB:kB,LB:kB,kam:K.yan,ok:[['patoloji',duz(['diz>ayakBilek',.05,0,.05,0],onY.map(x=>-x*.08))]]},
 {durus:'sirtustu',R:asagi,RB:kB,hekim:ucH(),kam:K.yan,ok:[]},
 {durus:'sirtustu',R:asagi,RB:kB,hekim:ucH(-.02),kam:K.yan,ok:[['kuvvet',duz(['diz>ayakBilek',.15,0,.12,.12],onY.map(x=>-x*.15))]]}];
/* PIVOT SHIFT: diz düz + iç rotasyon + valgus, sonra fleksiyon */
const pH=(t)=>yanH({hedef:['diz',-.08,0,0],avuc:[1,0,0],yon:[0,0,1],kapa:.3,dirsek:[-.4,-.6,-.2]},{hedef:['ayakBilek',-.03,.02,0],avuc:[0,1,0],yon:[1,0,0],kapa:.6,basparmak:.5,dirsek:[-.3,-.6,.4]},{yer:[-.85,0,.6+t]});
P.pivot=[
 {durus:'sirtustu',R:asagi,RB:{kalca:[20,0,-15],diz:5},hekim:pH(0),kam:K.yanUst,ok:[['hareket',yay('diz',[0,1,0],[1,.6,0],.12)]]},
 {durus:'sirtustu',R:asagi,RB:{kalca:[20,0,-15],diz:5},hekim:pH(0),kam:K.yanUst,ok:[['kuvvet',duz(['diz',-.2,0,0],[.12,0,0])]]},
 {durus:'sirtustu',R:asagi,RB:{kalca:[38,0,-15],diz:40},hekim:pH(-.08),kam:K.yanUst,ok:[['kuvvet',duz(['diz',-.2,0,0],[.12,0,0])],['hareket',yay('diz',[0,0,1],[0,-.6,.8],.3)]]}];
/* VALGUS / VARUS: 0° ve 30° */
const vH=(dizX,ayakX)=>yanH({hedef:['diz',dizX,0,0],avuc:[dizX<0?1:-1,0,0],yon:[0,0,1],kapa:.3,dirsek:[-.4,-.6,-.2]},{hedef:['ayakBilek',ayakX,0,0],avuc:[ayakX<0?1:-1,0,0],yon:[0,0,1],kapa:.6,basparmak:.5,dirsek:[-.3,-.6,.4]});
const v0={kalca:[5,0,0],diz:0},v30={kalca:[22,0,0],diz:30};
P.diz_valgus=[
 {durus:'sirtustu',R:asagi,RB:v0,hekim:vH(-.08,.06),kam:K.uc,ok:[['kuvvet',duz(['diz',-.22,0,0],[.12,0,0])],['kuvvet',duz(['ayakBilek',.08,0,0],[-.12,0,0])]]},
 {durus:'sirtustu',R:asagi,RB:v30,hekim:vH(-.08,.06),kam:K.uc,ok:[['hareket',yay('diz',[0,0,1],[0,-.5,.87],.25)]]},
 {durus:'sirtustu',R:asagi,RB:v30,hekim:vH(-.08,.06),kam:K.uc,ok:[['kuvvet',duz(['diz',-.22,0,0],[.12,0,0])],['kuvvet',duz(['ayakBilek',.08,0,0],[-.12,0,0])]]}];
P.diz_varus=[
 {durus:'sirtustu',R:asagi,RB:v0,hekim:vH(.08,-.06),kam:K.uc,ok:[['kuvvet',duz(['diz',.22,0,0],[-.12,0,0])],['kuvvet',duz(['ayakBilek',-.08,0,0],[.12,0,0])]]},
 {durus:'sirtustu',R:asagi,RB:v30,hekim:vH(.08,-.06),kam:K.uc,ok:[['hareket',yay('diz',[0,0,1],[0,-.5,.87],.25)]]},
 {durus:'sirtustu',R:asagi,RB:v30,hekim:vH(.08,-.06),kam:K.uc,ok:[['kuvvet',duz(['diz',.22,0,0],[-.12,0,0])],['kuvvet',duz(['ayakBilek',-.08,0,0],[.12,0,0])]]}];
/* McMURRAY: tam fleksiyon, rotasyon, uzatma */
const mH=yanH({hedef:['diz',0,.06,0],avuc:[0,-1,0],yon:[0,0,1],kapa:.45,basparmak:.5,dirsek:[-.4,-.6,-.2]},{hedef:['ayakBilek',0,-.04,.02],avuc:[0,1,0],yon:[1,0,0],kapa:.65,basparmak:.5,dirsek:[-.3,-.6,.4]});
P.mcmurray=[
 {durus:'sirtustu',R:asagi,RB:{kalca:[110,0,0],diz:135},hekim:mH,kam:K.yan,ok:[['hareket',yay('diz',[0,1,0],[0,.3,-.95],.25)]]},
 {durus:'sirtustu',R:asagi,RB:{kalca:[110,0,20],diz:135},hekim:mH,kam:K.yan,ok:[['hareket',yay('ayakBilek',[0,1,0],[-1,.3,0],.12)]]},
 {durus:'sirtustu',R:asagi,RB:{kalca:[85,0,20],diz:90},hekim:mH,kam:K.yan,ok:[['hareket',yay('diz',[0,.3,-.95],[0,.7,.7],.25)],['patoloji',duz(['diz',.06,.02,0],[.05,.05,0])]]},
 {durus:'sirtustu',R:asagi,RB:{kalca:[85,0,-20],diz:90},hekim:mH,kam:K.yan,ok:[['hareket',yay('ayakBilek',[0,1,0],[1,.3,0],.12)],['patoloji',duz(['diz',-.06,.02,0],[-.05,.05,0])]]}];
/* THESSALY: ayakta, tek ayak, diz 20°, gövde dönmesi; hekim karşıda elleri tutar */
const elOn={u:n3([-.15,-.45,.88]),f:n3([.1,-.2,1]),avuc:[1,0,0],cukur:[0,1,0],kapa:.5};
const elOnL={u:n3([.15,-.45,.88]),f:n3([-.1,-.2,1]),avuc:[-1,0,0],cukur:[0,1,0],kapa:.5};
const tH={yer:[0,0,.95],don:180,egil:[6],bas:[10],R:{hedef:['el',.0,0,.04],avuc:[0,0,-1],yon:[0,0,-1],kapa:.6},L:{hedef:['bilekSol',0,0,.06],avuc:[0,0,-1],yon:[0,0,-1],kapa:.6}};
const tek={LB:{kalca:[35,0,0],diz:70}};
P.thessaly=[
 {durus:'ayakta',R:elOn,L:elOnL,RB:{kalca:[35,0,0],diz:70},LB:{kalca:[12,0,0],diz:20},hekim:tH,kam:K.ayakta,ok:[]},
 {durus:'ayakta',R:elOn,L:elOnL,RB:{kalca:[12,0,0],diz:20},...tek,hekim:tH,kam:K.ayakta,ok:[['hareket',yay('diz',[0,1,0],[0,.94,.34],.18)]]},
 {durus:'ayakta',R:elOn,L:elOnL,RB:{kalca:[12,0,15],diz:20},...tek,egil:[0,15,0],hekim:tH,kam:K.ayakta,ok:[['caba',yay('pelvis',[0,0,1],[.5,0,.87],.3)]]},
 {durus:'ayakta',R:elOn,L:elOnL,RB:{kalca:[12,0,-15],diz:20},...tek,egil:[0,-15,0],hekim:tH,kam:K.ayakta,ok:[['caba',yay('pelvis',[0,0,1],[-.5,0,.87],.3)]]}];
/* EKLEM ÇİZGİSİ: kalça 45°, diz 90°, başparmaklar eklem çizgisinde */
const bas=(x)=>({hedef:['diz',x,.02,.03],avuc:[x<0?1:-1,0,0],yon:[0,1,0],kapa:.5,basparmak:.1,dirsek:[-.4,-.6,0]});
P.eklem_hatti=[
 {durus:'sirtustu',R:asagi,RB:kB,hekim:ucH(),kam:K.uc,ok:[]},
 {durus:'sirtustu',R:asagi,RB:kB,hekim:yanH(bas(.06),null),kam:K.uc,ok:[['kuvvet',duz(['diz',.13,.04,.05],[-.07,0,0])]]},
 {durus:'sirtustu',R:asagi,RB:kB,hekim:yanH(null,bas(-.06)),kam:K.uc,ok:[['kuvvet',duz(['diz',-.13,.04,.05],[.07,0,0])]]}];
/* PATELLAR KAYGI: diz 30°, başparmaklar patellayı dışa (−x) iter */
const pkB={kalca:[22,0,0],diz:30};
const pkH=(dx=0)=>yanH({hedef:['diz',.05+dx,.07,.02],avuc:[-1,-.3,0],yon:[0,0,1],kapa:.4,basparmak:.1,dirsek:[-.4,-.6,-.2]},{hedef:['diz',.05+dx,.07,.08],avuc:[-1,-.3,0],yon:[0,0,1],kapa:.4,basparmak:.1,dirsek:[-.3,-.6,.3]});
P.patella_kaygi=[
 {durus:'sirtustu',R:asagi,RB:pkB,hekim:pkH(),kam:K.uc,ok:[]},
 {durus:'sirtustu',R:asagi,RB:pkB,hekim:pkH(-.02),kam:K.uc,ok:[['kuvvet',duz(['diz',.1,.08,.04],[-.1,0,0])]]},
 {durus:'sirtustu',R:asagi,RB:pkB,hekim:pkH(-.03),kam:K.uc,ok:[['caba',duz(['kalca>diz',.6,0,.08,0],[0,.02,-.1])]]}];
/* SIVAZLAMA: diz düz; iç yan (+x) yukarı (−z), dış yan (−x) aşağı (+z) */
const eB={kalca:[0,0,0],diz:0};
const sv=(x,z)=>yanH(null,{hedef:['diz',x,.05,z],avuc:[0,-1,0],yon:[0,0,-1],kapa:.1,dirsek:[-.3,-.6,0]});
P.efuzyon=[
 {durus:'sirtustu',R:asagi,RB:eB,kam:K.uc,ok:[]},
 {durus:'sirtustu',R:asagi,RB:eB,hekim:sv(.07,-.08),kam:K.uc,ok:[['kuvvet',duz(['diz',.08,.05,.06],[0,0,-.18])]]},
 {durus:'sirtustu',R:asagi,RB:eB,hekim:sv(-.07,.04),kam:K.uc,ok:[['kuvvet',duz(['diz',-.08,.05,-.14],[0,0,.18])],['patoloji',duz(['diz',.09,.06,0],[.03,.02,0])]]}];
return P}
