// Dirsek test pozları. pozlar.js bu işlevi kendi yardımcılarıyla çağırır (döngüsel içe aktarma olmasın diye).
// Hasta +Z'ye bakar, sağ taraf −X, yukarı +Y. Kol: u = kol yönü, f = önkol yönü, avuc = avuç normali, cukur = dirsek ön yüzü.
// Avuç: pronasyon [0,-1,0], supinasyon [0,1,0], nötr [1,0,0] (önkol öne uzanırken, sağ kol).
export function dirsekPoz({yay,duz,n3,asagi}){
const P={};
const K={on:{yer:[-1.25,1.2,1.35],bak:[-.22,.92,.3],fov:30},yan:{yer:[-1.9,1.1,.4],bak:[-.22,.95,.2],fov:28},
 ust:{yer:[-1.0,1.55,1.9],bak:[-.45,1.25,0],fov:34},ic:{yer:[.45,1.15,-.85],bak:[-.2,.9,.05],fov:28},
 duz:{yer:[-1.35,1.15,1.6],bak:[-.25,.85,.45],fov:30}};
// Dirsek 90° fleksiyon, önkol öne
const d90=(avuc=[0,-1,0],kapa=.6)=>({u:n3([-.08,-1,.05]),f:[0,0,1],avuc,cukur:[0,0,1],kapa});
// Dirsek ekstansiyonda, kol öne-aşağı (omuz ~40° fleksiyon)
const duzKol=(avuc=[0,-.6,.8],kapa=.2,ac=0)=>{const a=ac*Math.PI/180;return{u:n3([-.1,-.77,.64]),f:n3([-.1,-.77*Math.cos(a)+.64*Math.sin(a),.64*Math.cos(a)+.77*Math.sin(a)]),avuc:n3(avuc),cukur:n3([0,.64,.77]),kapa}};
// Hekim karşıda-sağda: L dirseği destekler, R hastanın eli/bileğinde
const onH=(R,L)=>({yer:[-.58,0,.95],don:200,egil:[18],bas:[24],R,L});
const epiL={hedef:['dirsek',-.045,0,0],avuc:[1,0,0],yon:[0,0,1],kapa:.5,basparmak:.2,dirsek:[-.6,-.5,.5]};
const ustEl=(dy=.05)=>({hedef:['el',0,dy,0],avuc:[0,-1,0],yon:[0,0,1],kapa:.2,dirsek:[-.4,-.7,.5]});
const altEl=(dy=-.05)=>({hedef:['el',0,dy,0],avuc:[0,1,0],yon:[0,0,1],kapa:.2,dirsek:[-.4,-.7,.5]});
/* COZEN */
P.cozen=[
 {durus:'otur',R:d90(),hekim:onH(null,epiL),kam:K.on,ok:[]},
 {durus:'otur',R:d90([0,-1,.25],.8),hekim:onH(null,epiL),kam:K.on,ok:[['caba',yay('bilek',[0,0,1],[0,.6,.8],.14)]]},
 {durus:'otur',R:d90([0,-1,.25],.8),hekim:onH(ustEl(),epiL),kam:K.on,ok:[['kuvvet',duz(['el',0,.14,0],[0,-.1,0])],['patoloji',[['dirsek',-.07,0,0],['dirsek',-.09,.03,0]]]]}];
/* MILL */
P.mill=[
 {durus:'otur',R:duzKol([0,-.6,.8],.3,70),hekim:onH(null,epiL),kam:K.duz,ok:[]},
 {durus:'otur',R:duzKol([0,-.6,.8],.6,70),hekim:onH(ustEl(.04),epiL),kam:K.duz,ok:[['kuvvet',duz(['el',0,.12,0],[0,-.1,-.03])]]},
 {durus:'otur',R:duzKol([0,-.6,.8],.6,0),hekim:onH(ustEl(.04),epiL),kam:K.duz,ok:[['hareket',yay('dirsek',[0,0,1],[-.1,-.77,.64],.25)],['patoloji',[['dirsek',-.07,0,0],['dirsek',-.09,.03,0]]]]}];
/* MAUDSLEY */
P.maudsley=[
 {durus:'otur',R:duzKol([0,-.6,.8],.1,20),hekim:onH(null,epiL),kam:K.duz,ok:[]},
 {durus:'otur',R:duzKol([0,-.6,.8],.1,20),hekim:onH(null,epiL),kam:K.duz,ok:[['caba',duz(['el',0,.02,.06],[0,.07,0])]]},
 {durus:'otur',R:duzKol([0,-.6,.8],.1,20),hekim:onH({hedef:['el',0,.04,.06],avuc:[0,-1,0],yon:[0,0,1],kapa:.4,dirsek:[-.4,-.7,.5]},epiL),kam:K.duz,ok:[['kuvvet',duz(['el',0,.13,.06],[0,-.09,0])],['patoloji',[['dirsek',-.07,0,0],['dirsek',-.09,.03,0]]]]}];
/* MEDİAL EPİKONDİLALJİ */
const medL={hedef:['dirsek',.045,0,0],avuc:[-1,0,0],yon:[0,0,1],kapa:.5,basparmak:.2,dirsek:[-.2,-.6,.6]};
P.golfcu=[
 {durus:'otur',R:duzKol([0,.6,-.8],.2,20),hekim:onH(null,medL),kam:K.duz,ok:[]},
 {durus:'otur',R:duzKol([0,.6,-.8],.6,20),hekim:onH(null,medL),kam:K.duz,ok:[['caba',duz(['el',0,-.02,0],[0,-.08,0])]]},
 {durus:'otur',R:duzKol([0,.6,-.8],.6,20),hekim:onH(altEl(),medL),kam:K.duz,ok:[['kuvvet',duz(['el',0,-.14,0],[0,.1,0])],['patoloji',[['dirsek',.06,0,0],['dirsek',.08,.03,0]]]]}];
/* VALGUS / VARUS: dirsek ~25° fleksiyonda, kol hafif yana, önkol supinasyonda; hekim yanda */
const vKol={u:n3([-.35,-.9,.25]),f:n3([-.35,-.62,.7]),avuc:n3([.2,.6,.75]),cukur:n3([.1,.4,.9]),kapa:.2};
const yanH=(R,L)=>({yer:[-.85,0,.45],don:235,egil:[14],bas:[22],R,L});
const dDis={hedef:['dirsek',-.05,0,0],avuc:[1,0,0],yon:[0,1,0],kapa:.3,dirsek:[-.5,-.6,.4]};
const dIc={hedef:['dirsek',.05,0,0],avuc:[-1,0,0],yon:[0,1,0],kapa:.3,dirsek:[-.2,-.6,.6]};
const bilekT={hedef:['bilek',0,0,0],avuc:[.3,1,0],yon:[0,0,1],kapa:.6,basparmak:.5,dirsek:[-.5,-.7,.3]};
P.dirsek_valgus=[
 {durus:'otur',R:vKol,hekim:yanH(bilekT,dDis),kam:K.on,ok:[]},
 {durus:'otur',R:vKol,hekim:yanH(bilekT,dDis),kam:K.on,ok:[['kuvvet',duz(['dirsek',-.2,0,0],[.12,0,0])],['kuvvet',duz(['bilek',.15,0,0],[-.12,0,0])]]},
 {durus:'otur',R:vKol,hekim:yanH(bilekT,dDis),kam:K.on,ok:[['patoloji',[['dirsek',.06,-.01,0],['dirsek',.09,-.05,0]]]]}];
P.dirsek_varus=[
 {durus:'otur',R:vKol,hekim:yanH(bilekT,dIc),kam:K.on,ok:[]},
 {durus:'otur',R:vKol,hekim:yanH(bilekT,dIc),kam:K.on,ok:[['kuvvet',duz(['dirsek',.2,0,0],[-.12,0,0])],['kuvvet',duz(['bilek',-.15,0,0],[.12,0,0])]]},
 {durus:'otur',R:vKol,hekim:yanH(bilekT,dIc),kam:K.on,ok:[['patoloji',[['dirsek',-.06,-.01,0],['dirsek',-.09,-.05,0]]]]}];
/* HAREKETLİ VALGUS: omuz 90° abdüksiyon + tam dış rotasyon; dirsek tam fleksiyondan hızla açılır */
const mv=(fx,fy)=>({u:[-1,0,0],f:n3([fx,fy,-.15]),avuc:[0,0,1],cukur:n3([fx,fy,0]),kapa:.2});
const mvH={yer:[-.85,0,-.2],don:75,egil:[8],bas:[12],R:{hedef:['bilek',0,0,0],avuc:[0,0,1],yon:[0,1,0],kapa:.6,basparmak:.5,dirsek:[-.4,-.6,-.6]},L:{hedef:['dirsek',0,-.05,0],avuc:[0,1,0],yon:[-1,0,0],kapa:.3,dirsek:[-.3,-.7,-.4]}};
P.hareketli_valgus=[
 {durus:'otur',R:mv(.5,.85),kusak:4,hekim:mvH,kam:K.ust,ok:[]},
 {durus:'otur',R:mv(.45,.88),kusak:4,hekim:mvH,kam:K.ust,ok:[['kuvvet',yay('omuz',[0,1,0],[0,.8,-.6],.45)]]},
 {durus:'otur',R:mv(-.2,.98),kusak:4,hekim:mvH,kam:K.ust,ok:[['hareket',yay('dirsek',[.45,.88,0],[-.3,.95,0],.3)],['patoloji',[['dirsek',0,-.05,.02],['dirsek',0,-.09,.02]]]]},
 {durus:'otur',R:mv(-.85,.5),kusak:4,hekim:mvH,kam:K.ust,ok:[['hareket',yay('dirsek',[-.3,.95,0],[-.85,.5,0],.3)]]}];
/* KUBİTAL TÜNEL: Tinel ve fleksiyon testi */
const tinH=(R)=>({yer:[.05,0,-.75],don:340,egil:[16],bas:[24],R,L:{hedef:['bilek',0,-.04,0],avuc:[0,1,0],yon:[0,0,1],kapa:.5,dirsek:[.4,-.6,-.4]}});
const vur=(dy=0)=>({hedef:['dirsek',.04,.03+dy,-.04],avuc:[-.5,-.5,.7],yon:[0,-1,0],kapa:.6,basparmak:.2,dirsek:[.2,-.5,-.7]});
P.kubital_tinel=[
 {durus:'otur',R:d90([1,0,0],.3),hekim:tinH(vur(.02)),kam:K.ic,ok:[]},
 {durus:'otur',R:d90([1,0,0],.3),hekim:tinH(vur()),kam:K.ic,ok:[['kuvvet',duz(['dirsek',.1,.12,-.1],[-.05,-.1,.05])]]},
 {durus:'otur',R:d90([1,0,0],.3),hekim:tinH(vur()),kam:K.ic,ok:[['patoloji',[['dirsek',.03,-.02,.05],['bilek',.03,0,0],['el',.03,-.02,0]]]]}];
const tamFl={u:n3([-.08,-1,.12]),f:n3([.1,.95,.3]),avuc:n3([0,-.3,-1]),cukur:n3([0,.3,1]),kapa:.1};
P.dirsek_fleksiyon=[
 {durus:'otur',R:tamFl,kam:K.ic,ok:[['caba',yay('dirsek',[0,0,1],[.1,.95,.3],.25)]]},
 {durus:'otur',R:tamFl,hekim:tinH({hedef:['dirsek',.045,.02,-.03],avuc:[-.5,-.5,.7],yon:[0,-1,0],kapa:.3,basparmak:.2,dirsek:[.2,-.5,-.7]}),kam:K.ic,ok:[['kuvvet',duz(['dirsek',.12,.04,-.08],[-.07,-.02,.05])]]},
 {durus:'otur',R:tamFl,hekim:tinH({hedef:['dirsek',.045,.02,-.03],avuc:[-.5,-.5,.7],yon:[0,-1,0],kapa:.3,basparmak:.2,dirsek:[.2,-.5,-.7]}),kam:K.ic,ok:[['patoloji',[['dirsek',.03,-.02,.05],['bilek',.03,0,0],['el',.03,-.02,0]]]]}];
/* HOOK: dirsek 90°, omuz hafif abdüksiyon, aktif supinasyon; işaret parmağı dış yandan tendon altına */
const hkKol=(avuc)=>({u:n3([-.3,-.95,.05]),f:[0,0,1],avuc,cukur:[0,0,1],kapa:.5});
const kanca=(dx=0)=>({hedef:['dirsek',-.05+dx,.02,.05],avuc:[1,0,0],yon:[0,1,0],kapa:.7,basparmak:.3,dirsek:[-.5,-.6,.4]});
const hkL={hedef:['bilek',0,-.04,0],avuc:[0,1,0],yon:[0,0,1],kapa:.5,dirsek:[.3,-.7,.4]};
P.hook=[
 {durus:'otur',R:hkKol([0,-1,0]),hekim:onH(null,hkL),kam:K.on,ok:[]},
 {durus:'otur',R:hkKol([0,1,0]),hekim:onH(null,hkL),kam:K.on,ok:[['caba',yay('bilek',[0,-1,0],[0,1,0].map((x,i)=>i?x:-1),.08)]]},
 {durus:'otur',R:hkKol([0,1,0]),hekim:onH(kanca(),hkL),kam:K.yan,ok:[['kuvvet',duz(['dirsek',-.05,.02,.08],[0,0,.08])]]},
 {durus:'otur',R:hkKol([0,1,0]),hekim:onH(kanca(.01),hkL),kam:K.yan,ok:[['patoloji',[['dirsek',-.04,.04,.06],['dirsek',-.04,.1,.02]]]]}];
return P}
