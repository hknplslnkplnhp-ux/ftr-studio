// Lomber test pozları (docs/BOLGE-REHBERI.md). pozlar.js bu işlevi kendi yardımcılarıyla çağırır.
// Eksen: hasta +Z'ye bakar, hastanın sağı −X, yukarı +Y. Sırtüstü: baş −z, ayak +z (kalça z≈0). Yüzüstü: baş +z, ayak −z, sırt +y.
// Hekim don: 0 = +z'ye bakar, 90 = +x'e bakar (sağ eli +z yönünde), −90 = −x'e bakar (sağ eli −z yönünde).
// Not (ana oturum için): yüzüstü instabilite testinde "gövde sedyede, ayaklar yerde" konumu manken API'siyle kurulamadığı için
// ayakta öne eğilme (egil) ile yaklaşık gösterildi; bacakların yerden kalkması diz fleksiyonuyla temsil edildi. Pozlar görsel olarak denetlenmedi.
export function lomberPoz({yay,duz,n3,asagi}){
const P={};
const K={
 yanSag:{yer:[-3.0,1.35,.15],bak:[0,.9,.15],fov:36},
 yanSol:{yer:[3.0,1.35,.15],bak:[0,.9,.15],fov:36},
 otur:{yer:[-2.4,1.25,.55],bak:[0,.85,.2],fov:34},
 ayakYan:{yer:[-2.7,1.25,.35],bak:[0,1.0,0],fov:36},
 ayakArka:{yer:[-1.8,1.4,-2.1],bak:[0,1.05,0],fov:32},
 yuzUst:{yer:[-1.9,1.9,.7],bak:[0,.85,.05],fov:32},
 yuzYan:{yer:[-2.8,1.35,-.2],bak:[0,.9,-.2],fov:36}};
// ---- SLR: sırtüstü, hekim sağda (+x'e bakar); sağ el topukta, sol el diz önünde
const slrH=(dy=0)=>({yer:[-.78,0,.5],don:90,egil:[14],bas:[22],R:{hedef:['ayakBilek',0,-.05+dy,0],avuc:[0,1,0],yon:[0,0,1],kapa:.55,basparmak:.4,dirsek:[-.4,-.6,.4]},L:{hedef:['diz',0,.07,0],avuc:[0,-1,0],yon:[0,0,1],kapa:.2,dirsek:[-.4,-.6,-.4]}});
const slrB=(a,d=0)=>({kalca:[a,0,0],diz:0,ayak:[d,0]});
P.slr=[
 {durus:'sirtustu',R:asagi,RB:slrB(0),hekim:slrH(),kam:K.yanSag,ok:[]},
 {durus:'sirtustu',R:asagi,RB:slrB(35),hekim:slrH(),kam:K.yanSag,ok:[['hareket',yay('kalca',[0,0,1],[0,.57,.82],.6)]]},
 {durus:'sirtustu',R:asagi,RB:slrB(60),hekim:slrH(),kam:K.yanSag,ok:[['patoloji',[['kalca>diz',.4,0,-.08,0],['diz',0,-.08,0],['diz>ayakBilek',.6,0,-.08,0]]]]},
 {durus:'sirtustu',R:asagi,RB:slrB(50,20),hekim:slrH(),kam:K.yanSag,ok:[['hareket',yay('ayakBilek',[0,.77,.64],[0,.95,.3],.18)]]}];
// ---- Çapraz SLR: sağlam (sol) bacak kalkar; hekim solda (−x'e bakar): sağ el diz önünde, sol el topukta
const cpH={yer:[.78,0,.5],don:-90,egil:[14],bas:[22],R:{hedef:['dizSol',0,.07,0],avuc:[0,-1,0],yon:[0,0,1],kapa:.2,dirsek:[.4,-.6,-.4]},L:{hedef:['ayakBilekSol',0,-.05,0],avuc:[0,1,0],yon:[0,0,1],kapa:.55,basparmak:.4,dirsek:[.4,-.6,.4]}};
P.capraz_slr=[
 {durus:'sirtustu',R:asagi,hekim:cpH,kam:K.yanSol,ok:[]},
 {durus:'sirtustu',R:asagi,LB:slrB(40),hekim:cpH,kam:K.yanSol,ok:[['hareket',yay('kalcaSol',[0,0,1],[0,.64,.77],.6)]]},
 {durus:'sirtustu',R:asagi,LB:slrB(60),hekim:cpH,kam:K.yanSol,ok:[['patoloji',[['kalca',0,-.1,.15],['diz',0,-.1,0],['ayakBilek',0,-.08,-.05]]]]}];
// ---- Slump: sedye kenarında oturur (tabure), eller arkada; hekim sağda: sol el üst sırtta, sağ el başta
const elArka=s=>({hedef:[s*.06,.98,-.2],avuc:[0,0,-1],yon:[0,-1,0],kapa:.4,dirsek:[s*.7,-.2,-.5]});
const slH=(bas=false)=>({yer:[-.62,0,-.15],don:90,egil:[12],bas:[20],L:{hedef:['gogus',0,.12,-.14],avuc:[0,-1,.4],yon:[0,0,1],kapa:.2,dirsek:[-.3,-.6,-.5]},R:bas?{hedef:['bas',0,.12,-.06],avuc:[0,-1,.3],yon:[0,0,1],kapa:.25,dirsek:[-.3,-.5,.4]}:{hedef:['omuz',.02,.08,-.04],avuc:[0,-1,0],yon:[0,0,1],kapa:.2,dirsek:[-.4,-.6,.3]}});
const otB=(d=86,a=0)=>({kalca:[90,0,0],diz:d,ayak:[a,0]});
P.slump=[
 {durus:'otur',R:elArka(-1),L:elArka(1),RB:otB(),LB:otB(),hekim:slH(),kam:K.otur,ok:[]},
 {durus:'otur',R:elArka(-1),L:elArka(1),RB:otB(),LB:otB(),egil:[32],hekim:slH(),kam:K.otur,ok:[['kuvvet',duz(['gogus',0,.3,-.12],[0,-.16,0])]]},
 {durus:'otur',R:elArka(-1),L:elArka(1),RB:otB(),LB:otB(),egil:[32],bas:[40],hekim:slH(true),kam:K.otur,ok:[['caba',yay('bas',[0,1,0],[0,.6,.8],.28)]]},
 {durus:'otur',R:elArka(-1),L:elArka(1),RB:otB(8,15),LB:otB(),egil:[32],bas:[40],hekim:slH(true),kam:K.otur,ok:[['caba',yay('diz',[0,-1,0],[0,-.15,1],.3)],['patoloji',[['diz',0,-.08,.1],['ayakBilek',0,-.06,0]]]]},
 {durus:'otur',R:elArka(-1),L:elArka(1),RB:otB(8,15),LB:otB(),egil:[32],bas:[0],hekim:slH(),kam:K.otur,ok:[['caba',yay('bas',[0,.6,.8],[0,1,0],.28)]]}];
// ---- Yüzüstü diz bükme: hekim sağda (+x'e bakar): sol el ayak bileğinde (−z), sağ el sakrumda (+z)
const fmH=(dy=0)=>({yer:[-.75,0,-.3],don:90,egil:[18],bas:[24],L:{hedef:['ayakBilek',0,.04+dy,0],avuc:[0,-1,0],yon:[0,0,-1],kapa:.55,basparmak:.4,dirsek:[-.4,-.6,-.4]},R:{hedef:['pelvis',0,.13,-.04],avuc:[0,-1,0],yon:[0,0,1],kapa:.15,dirsek:[-.4,-.6,.4]}});
P.femoral=[
 {durus:'yuzustu',R:asagi,hekim:fmH(),kam:K.yuzYan,ok:[]},
 {durus:'yuzustu',R:asagi,RB:{kalca:[0,0,0],diz:70},hekim:fmH(),kam:K.yuzYan,ok:[['hareket',yay('diz',[0,0,-1],[0,.94,-.34],.4)]]},
 {durus:'yuzustu',R:asagi,RB:{kalca:[0,0,0],diz:120},hekim:fmH(),kam:K.yuzYan,ok:[['patoloji',[['kalca',0,-.12,-.05],['kalca>diz',.5,0,-.12,0],['diz',0,-.12,0]]]]},
 {durus:'yuzustu',R:asagi,RB:{kalca:[-12,0,0],diz:110},hekim:fmH(),kam:K.yuzYan,ok:[['hareket',duz(['kalca>diz',.5,0,.02,0],[0,.12,0])]]}];
// ---- Yüzüstü instabilite: ayakta öne eğilme ile yaklaşık (bkz. üst not); hekim sağda, iki el lomber dikende
const piT=['pelvis',0,.13,-.1];
const piH={yer:[-.62,0,-.2],don:90,egil:[30],bas:[26],R:{hedef:['pelvis',-.01,.14,-.1],avuc:[0,-1,0],yon:[0,0,1],kapa:.15,dirsek:[-.5,-.4,.3]},L:{hedef:['pelvis',.01,.16,-.11],avuc:[0,-1,0],yon:[0,0,1],kapa:.15,dirsek:[-.5,-.4,-.3]}};
const kolOn={u:n3([-.1,-1,.25]),f:n3([-.05,-1,.4]),avuc:[1,0,0],cukur:[0,0,1]},kolOnL={u:n3([.1,-1,.25]),f:n3([.05,-1,.4]),avuc:[-1,0,0],cukur:[0,0,1]};
P.prone_instabilite=[
 {durus:'ayakta',egil:[75],R:kolOn,L:kolOnL,hekim:piH,kam:K.ayakYan,ok:[]},
 {durus:'ayakta',egil:[75],R:kolOn,L:kolOnL,hekim:piH,kam:K.ayakYan,ok:[['kuvvet',duz(['pelvis',0,.38,-.12],[0,-.18,0])],['patoloji',[[piT[0],0,.2,-.02],[piT[0],0,.2,-.2]]]]},
 {durus:'ayakta',egil:[75],R:kolOn,L:kolOnL,RB:{kalca:[0,0,0],diz:65},LB:{kalca:[0,0,0],diz:65},hekim:piH,kam:K.ayakYan,ok:[['caba',yay('diz',[0,-1,0],[0,-.5,-.87],.35)]]},
 {durus:'ayakta',egil:[75],R:kolOn,L:kolOnL,RB:{kalca:[0,0,0],diz:65},LB:{kalca:[0,0,0],diz:65},hekim:piH,kam:K.ayakYan,ok:[['kuvvet',duz(['pelvis',0,.38,-.12],[0,-.18,0])]]}];
// ---- Schober: ayakta; hekim arkada çömelir, işaretler belde
const scH=(ust=false)=>({yer:[0,0,-.6],don:0,egil:[40],bas:[20],R:{hedef:['pelvis',-.01,.0,-.13],avuc:[0,0,1],yon:[0,1,0],kapa:.4,basparmak:.5,dirsek:[-.5,-.6,-.2]},L:ust?{hedef:['pelvis',.01,.15,-.13],avuc:[0,0,1],yon:[0,1,0],kapa:.4,basparmak:.5,dirsek:[.5,-.6,-.2]}:null});
const scEg=(e)=>({yer:[0,0,-.75],don:0,egil:[45],bas:[20],R:{hedef:['pelvis',-.01,.02,-.14],avuc:[0,-.5,.85],yon:[0,1,0],kapa:.4,dirsek:[-.5,-.6,-.2]},L:{hedef:['karin',.01,.06,-.12],avuc:[0,-.5,.85],yon:[0,1,0],kapa:.4,dirsek:[.5,-.6,-.2]}});
P.schober=[
 {durus:'ayakta',R:asagi,hekim:scH(),kam:K.ayakArka,ok:[]},
 {durus:'ayakta',R:asagi,hekim:scH(true),kam:K.ayakArka,ok:[['hareket',[['pelvis',.06,0,-.16],['pelvis',.06,.15,-.16]]]]},
 {durus:'ayakta',R:asagi,egil:[80],hekim:scEg(),kam:K.ayakYan,ok:[['caba',yay('pelvis',[0,1,0],[0,.2,.98],.45)]]},
 {durus:'ayakta',R:asagi,egil:[80],hekim:scEg(),kam:K.ayakYan,ok:[['hareket',[['pelvis',.05,.02,-.17],['karin',.05,.06,-.15]]]]}];
// ---- Kemp: ayakta; hekim arkada, eller omuzlarda
const kmH={yer:[0,0,-.55],don:0,egil:[6],bas:[16],R:{hedef:['omuz',0,.07,-.03],avuc:[0,-1,0],yon:[0,0,1],kapa:.3,dirsek:[-.5,-.5,-.5]},L:{hedef:['omuzSol',0,.07,-.03],avuc:[0,-1,0],yon:[0,0,1],kapa:.3,dirsek:[.5,-.5,-.5]}};
P.kemp=[
 {durus:'ayakta',R:asagi,hekim:kmH,kam:K.ayakArka,ok:[]},
 {durus:'ayakta',R:asagi,egil:[-20,0,0],hekim:kmH,kam:K.ayakArka,ok:[['hareket',yay('pelvis',[0,1,0],[0,.94,-.34],.5)]]},
 {durus:'ayakta',R:asagi,egil:[-20,-15,15],hekim:kmH,kam:K.ayakArka,ok:[['hareket',yay('pelvis',[0,1,0],[-.4,.9,-.2],.5)]]},
 {durus:'ayakta',R:asagi,egil:[-20,-15,15],hekim:kmH,kam:K.ayakArka,ok:[['kuvvet',duz(['omuz',0,.3,0],[0,-.16,0])],['patoloji',[['pelvis',-.08,.12,-.14],['kalca',0,-.05,-.1],['diz',0,0,-.07]]]]}];
// ---- Tekrarlı hareket: ayakta ağrı haritası, ardından yüzüstü ekstansiyon (eller omuz hizasında sedyede)
const elSedye=s=>({hedef:[s*.24,.69,.42],avuc:[0,1,0],yon:[0,0,1],kapa:.1,dirsek:[s*.7,.2,-.3]});
P.santralizasyon=[
 {durus:'ayakta',R:asagi,kam:K.ayakArka,ok:[['patoloji',[['pelvis',-.07,.1,-.14],['kalca',0,-.06,-.1],['diz',0,0,-.08],['ayakBilek',0,.12,-.06]]]]},
 {durus:'yuzustu',R:elSedye(-1),L:elSedye(1),egil:[-28],kam:K.yuzYan,ok:[['caba',yay('gogus',[0,0,1],[0,.47,.88],.4)]]},
 {durus:'yuzustu',R:elSedye(-1),L:elSedye(1),egil:[-28],kam:K.yuzYan,ok:[['patoloji',[['kalca>diz',.4,0,.12,0],['kalca',0,.13,0],['pelvis',-.06,.14,.05]]]]},
 {durus:'yuzustu',R:asagi,kam:K.yuzYan,ok:[['patoloji',[['pelvis',-.04,.15,.02],['pelvis',-.04,.15,.16]]]]}];
// ---- Arka-ön yaylanma: yüzüstü; hekim sağda, eller üst üste dikende (dirsekler düz)
const paH=(dz=0)=>({yer:[-.6,0,.05+dz],don:90,egil:[38],bas:[30],R:{hedef:['pelvis',-.005,.15,.1+dz],avuc:[0,-1,0],yon:[1,0,0],kapa:.15,dirsek:[-.2,-.3,.9]},L:{hedef:['pelvis',.005,.18,.1+dz],avuc:[0,-1,0],yon:[0,0,1],kapa:.2,dirsek:[-.2,-.3,-.9]}});
P.lomber_pa=[
 {durus:'yuzustu',R:asagi,hekim:paH(),kam:K.yuzUst,ok:[]},
 {durus:'yuzustu',R:asagi,hekim:paH(),kam:K.yuzUst,ok:[['kuvvet',duz(['pelvis',0,.42,.1],[0,-.2,0])]]},
 {durus:'yuzustu',R:asagi,hekim:paH(.08),kam:K.yuzUst,ok:[['kuvvet',duz(['pelvis',0,.42,.18],[0,-.2,0])]]},
 {durus:'yuzustu',R:asagi,hekim:paH(),kam:K.yuzUst,ok:[['kuvvet',duz(['pelvis',0,.42,.1],[0,-.2,0])],['patoloji',[['pelvis',-.12,.15,.04],['pelvis',-.12,.15,.18]]]]}];
return P}
