// Servikal test pozları. pozlar.js bu işlevi kendi yardımcılarıyla çağırır (döngüsel içe aktarma olmasın diye).
// bas: [fleksiyon(+)/ekstansiyon(−), dönme (+ sola, − sağa), yana eğilme (+ sağa, − sola)] derece; hasta sağ tarafı −x.
export function servikalPoz({yay,duz,n3,asagi}){
const P={};
const K={bas:{yer:[-.95,1.42,2.05],bak:[0,1.4,0],fov:27},basYan:{yer:[-2.3,1.45,.35],bak:[0,1.2,0],fov:26},
 sirtBas:{yer:[-1.05,1.75,.35],bak:[0,.9,-.8],fov:30},sirtKol:{yer:[-.45,3.0,-.25],bak:[-.45,.8,-.4],ust:[0,0,-1],fov:40},basSol:{yer:[2.3,1.45,.35],bak:[0,1.2,0],fov:26},
 el:{yer:[.45,1.2,.85],bak:[-.12,.86,.36],fov:30},on:{yer:[-.9,1.5,2.6],bak:[-.15,1.2,0],fov:28}};
const ust=['bas',0,.22,.03];
// hekim arkada, iki el başın üstünde
const arkaH=(e={})=>({yer:[0,0,-.55],don:0,egil:[8],bas:[18],R:{hedef:['bas',-.045,.19,-.05],avuc:[0,-1,.2],yon:[0,.2,1],kapa:.15,dirsek:[-.6,-.7,-.3]},L:{hedef:['bas',.045,.19,-.05],avuc:[0,-1,.2],yon:[0,.2,1],kapa:.15,dirsek:[.6,-.7,-.3]},...e});
P.spurling=[
 {durus:'otur',R:asagi,hekim:arkaH(),kam:K.bas,ok:[]},
 {durus:'otur',R:asagi,bas:[-18,0,32],hekim:arkaH(),kam:K.bas,ok:[['hareket',yay('bas',[0,1,0],[-.5,.85,-.2],.32)]]},
 {durus:'otur',R:asagi,bas:[-18,0,32],hekim:arkaH(),kam:K.bas,ok:[['kuvvet',duz(['bas',-.06,.5,0],[0,-.2,0])]]}];
// sırtüstü, hekim baş ucunda: bir el oksiput altında, diğeri çenede
// oturur; hekim arkada, avuçlar mastoid ve oksiputun altında başı yukarı kaldırır
const disH={yer:[0,0,-.5],don:0,egil:[6],bas:[16],R:{hedef:['bas',-.07,.02,-.02],avuc:[.6,.8,0],yon:[0,.3,1],kapa:.3,dirsek:[-.7,-.6,-.2]},L:{hedef:['bas',.07,.02,-.02],avuc:[-.6,.8,0],yon:[0,.3,1],kapa:.3,dirsek:[.7,-.6,-.2]}};
P.distraksiyon=[
 {durus:'otur',R:asagi,hekim:disH,kam:K.bas,ok:[]},
 {durus:'otur',R:asagi,hekim:disH,kam:K.bas,ok:[['kuvvet',duz(['bas',-.13,.0,0],[0,.18,0])],['kuvvet',duz(['bas',.13,0,0],[0,.18,0])]]},
 {durus:'otur',R:asagi,hekim:disH,kam:K.bas,ok:[['kuvvet',duz(['bas',-.13,0,0],[0,.18,0])],['kuvvet',duz(['bas',.13,0,0],[0,.18,0])]]}];
const elBasta={hedef:[-.03,1.56,.02],avuc:[0,-1,0],yon:[1,0,.1],kapa:.2,dirsek:[-.6,.3,.2]};
P.bakody=[
 {durus:'otur',R:asagi,kam:K.on,ok:[]},
 {durus:'otur',R:elBasta,kusak:8,kam:K.on,ok:[['caba',yay('omuz',[-.2,-1,.1],[-.6,.8,0],.4)]]},
 {durus:'otur',R:elBasta,kusak:8,bas:[4],kam:K.on,ok:[]}];
// ULTT1: hasta sırtüstü, hekim sağda. Ok yönleri dünya ekseninde (sırtüstüde baş −z, tavan +y).
const uH=(R,L)=>({yer:[-1.0,0,.3],don:180,egil:[26],bas:[26],R,L});
const omuzBas={hedef:['omuz',.02,.06,.04],avuc:[0,-1,0],yon:[1,0,0],kapa:.2,dirsek:[-.2,.5,-.8]};
const bilekT=(dy=0)=>({hedef:['bilek',-.02,.05+dy,0],avuc:[.3,-1,0],yon:[0,0,1],kapa:.55,basparmak:.5,dirsek:[-.3,.5,.7]});
P.ultt=[
 {durus:'sirtustu',R:{u:n3([-.35,-.94,0]),f:[0,0,1],avuc:[1,0,0],cukur:[0,1,0]},hekim:uH(null,omuzBas),kam:K.sirtKol,ok:[['kuvvet',duz(['omuz',.02,.1,-.3],[0,0,.18])]]},
 {durus:'sirtustu',R:{u:[-1,0,0],f:[0,0,1],avuc:[0,1,0],cukur:[0,1,0]},hekim:uH(bilekT(),omuzBas),kam:K.sirtKol,ok:[['hareket',yay('omuz',[-.35,0,.94],[-1,0,0],.35)]]},
 {durus:'sirtustu',R:{u:[-1,0,0],f:[0,.55,.83],avuc:[0,.4,-.9],cukur:[0,1,0]},hekim:uH(bilekT(),omuzBas),kam:K.sirtKol,ok:[['hareket',yay('dirsek',[0,1,0],[0,.83,-.55],.3)]]},
 {durus:'sirtustu',R:{u:[-1,0,0],f:n3([-.7,.3,.65]),avuc:[0,0,-1],cukur:[0,1,0]},hekim:uH(bilekT(),omuzBas),kam:K.sirtKol,ok:[['hareket',yay('dirsek',[0,.83,-.55],[-.75,.6,-.3],.3)]]},
 {durus:'sirtustu',R:{u:[-1,0,0],f:n3([-1,.12,.1]),avuc:[0,0,-1],cukur:[0,1,0]},bas:[0,0,-18],hekim:uH(bilekT(),omuzBas),kam:K.sirtKol,ok:[['hareket',yay('bas',[0,0,-1],[.35,0,-.94],.3)]]}];
P.lhermitte=[
 {durus:'otur',R:asagi,kam:K.basYan,ok:[]},
 {durus:'otur',R:asagi,bas:[30],kam:K.basYan,ok:[['caba',yay('bas',[0,1,0],[0,.6,.8],.28)]]},
 {durus:'otur',R:asagi,bas:[48],kam:K.basYan,ok:[['patoloji',[['bas',0,0,-.12],['gogus',0,0,-.14],['karin',0,0,-.16]]]]}];
// Hoffmann: hasta önkolu önde, el gevşek; hekim orta parmağı tutup tırnağa fiske vurur
const hR={u:n3([-.05,-1,.15]),f:n3([.15,-.15,1]),avuc:[0,-1,0],cukur:[1,0,0],kapa:.25};
const hH=(dy=0)=>({yer:[-.55,0,.95],don:205,egil:[22],bas:[30],R:{hedef:['el',.0,-.03+dy,.05],avuc:[0,1,0],yon:[0,0,-1],kapa:.5,basparmak:.6,dirsek:[.4,-.6,.5]},L:{hedef:['bilek',.0,-.05,0],avuc:[0,1,0],yon:[0,0,-1],kapa:.6,dirsek:[-.3,-.6,.5]}});
P.hoffmann=[
 {durus:'otur',R:hR,hekim:hH(),hayalet:true,kam:K.el,ok:[]},
 {durus:'otur',R:hR,hekim:hH(.02),hayalet:true,kam:K.el,ok:[['kuvvet',duz(['el',.03,.06,.065],[0,-.08,0])]]},
 {durus:'otur',R:{...hR,kapa:.55},hekim:hH(.02),hayalet:true,kam:K.el,ok:[['patoloji',yay('el',[1,0,0],[.6,-.8,0],.07)]]}];
// FRT: sırtüstü, hekim baş ucunda başı iki yandan tutar
const frH={yer:[0,0,-1.18],don:0,egil:[50],bas:[30],sabit:true,R:{hedef:['bas',-.09,.02,-.1],avuc:[1,0,0],yon:[0,0,1],kapa:.3,dirsek:[-.7,-.3,-.5]},L:{hedef:['bas',.09,.02,-.1],avuc:[-1,0,0],yon:[0,0,1],kapa:.3,dirsek:[.7,-.3,-.5]}};
P.frt=[
 {durus:'sirtustu',R:asagi,hekim:frH,kam:K.sirtBas,ok:[]},
 {durus:'sirtustu',R:asagi,bas:[40],hekim:frH,kam:K.sirtBas,ok:[['hareket',yay('bas',[0,0,-1],[0,.6,-.8],.3)]]},
 {durus:'sirtustu',R:asagi,bas:[40,-44,0],hekim:frH,kam:K.sirtBas,ok:[['hareket',yay('bas',[0,.6,-.8],[-.6,.5,-.6],.3)]]},
 {durus:'sirtustu',R:asagi,bas:[40,28,0],hekim:frH,kam:K.sirtBas,ok:[['patoloji',yay('bas',[0,.6,-.8],[.4,.55,-.7],.3)]]}];
// Sharp-Purser: oturur, hekim yanda; bir el alında, diğer başparmak C2 dikeninde
const shH=(dz=0)=>({yer:[-.55,0,-.05],don:80,egil:[10],bas:[20],R:{hedef:['bas',-.02,.1,.12+dz],avuc:[0,0,-1],yon:[0,1,0],kapa:.15,dirsek:[-.5,-.7,.4]},L:{hedef:['bas',0,-.04,-.07],avuc:[0,0,1],yon:[0,1,0],kapa:.55,basparmak:.2,dirsek:[-.6,-.7,-.4]}});
P.sharp=[
 {durus:'otur',R:asagi,hekim:shH(),kam:K.basSol,ok:[]},
 {durus:'otur',R:asagi,bas:[22],hekim:shH(.02),kam:K.basSol,ok:[['caba',yay('bas',[0,1,0],[0,.75,.65],.26)]]},
 {durus:'otur',R:asagi,bas:[6],hekim:shH(-.02),kam:K.basSol,ok:[['kuvvet',duz(['bas',0,.12,.36],[0,0,-.18])]]}];
// CCFT: sırtüstü, baş nötral; hasta başını “evet” der gibi azar azar büker
P.ccft=[0,5,10,15,10].map((d,i)=>({durus:'sirtustu',R:asagi,bas:[d],kam:K.sirtBas,ok:i?[['caba',yay('bas',[0,.2,-1],[0,.2+d/40,-1],.26)]]:[]}));
// Adson: oturur, hekim sağ radiyal nabzı tutar
const adH={yer:[-.8,0,.2],don:70,egil:[10],bas:[20],R:{hedef:['bilek',-.01,.02,.02],avuc:[0,0,-1],yon:[0,-1,0],kapa:.5,basparmak:.5,dirsek:[-.5,-.5,.6]}};
const adR={u:n3([-.3,-.95,-.1]),f:n3([-.3,-.95,.1]),avuc:[0,0,1],cukur:[1,0,0]};
P.adson=[
 {durus:'otur',R:adR,hekim:adH,kam:K.on,ok:[]},
 {durus:'otur',R:adR,bas:[-18,-40,0],hekim:adH,kam:K.on,ok:[['caba',yay('bas',[0,0,1],[-.6,.3,.75],.26)]]},
 {durus:'otur',R:adR,bas:[-18,-40,0],hekim:adH,kam:K.on,ok:[['patoloji',[['bilek',0,0,0],['bilek',0,.1,0]]]]}];
// Roos: iki kol 90° abdüksiyon ve dış rotasyonda, dirsekler 90°
const tesl=(k)=>({u:[-1,0,0],f:[0,1,0],avuc:[0,0,1],cukur:[0,0,1],kapa:k});
const teslL=(k)=>({u:[1,0,0],f:[0,1,0],avuc:[0,0,1],cukur:[0,0,1],kapa:k});
P.roos=[
 {durus:'otur',R:asagi,kam:K.on,ok:[]},
 {durus:'otur',R:tesl(.1),L:teslL(.1),kusak:6,kam:K.on,ok:[['caba',yay('omuz',[-.3,-.95,0],[-1,0,0],.4)]]},
 {durus:'otur',R:tesl(.9),L:teslL(.9),kusak:6,kam:K.on,ok:[['caba',[['el',0,.06,0],['el',0,-.04,0]]]]}];
return P}
