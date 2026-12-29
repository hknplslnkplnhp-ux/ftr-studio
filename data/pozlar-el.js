// El ve el bileği test pozları. pozlar.js bu işlevi kendi yardımcılarıyla çağırır (döngüsel içe aktarma olmasın diye).
// Hasta oturur; sağ önkol öne uzanır (masada varsayılır). Hasta sağı −x, ön +z. Hekim karşıda (+z), hastaya döner (don 180).
export function elPoz({yay,duz,n3,asagi}){
const P={};
const K={el:{yer:[.45,1.2,.85],bak:[-.12,.86,.36],fov:30},elUst:{yer:[-.2,1.75,.75],bak:[-.15,.86,.38],fov:30},
 elYan:{yer:[-.95,1.05,.45],bak:[-.15,.86,.38],fov:28},on:{yer:[-.3,1.25,2.1],bak:[-.05,1.0,.2],fov:30}};
// önkol önde; avuç yönü, parmak kapanması ve başparmak ayrı verilir
const onkol=(avuc=[0,1,0],kapa=.15,bp=0,fy=[.15,-.12,1])=>({u:n3([-.05,-1,.15]),f:n3(fy),avuc,cukur:[1,0,0],kapa,basparmak:bp});
const hk=(R,L,e={})=>({yer:[-.2,0,1.0],don:180,egil:[22],bas:[30],R,L,...e});
const tut=(nokta,avuc=[0,-1,0],kapa=.5,bp=.5,dirsek=[.3,-.6,.5])=>({hedef:nokta,avuc,yon:[0,0,-1],kapa,basparmak:bp,dirsek});
// Phalen: iki el sırt sırta, bilekler tam fleksiyonda
const phR=(k)=>({u:n3([-.2,-.95,.2]),f:n3([.55,-.1,.8]),avuc:n3([-k,-(1-k)*.4,0]),cukur:[0,1,0],kapa:.1});
const phL=(k)=>({u:n3([.2,-.95,.2]),f:n3([-.55,-.1,.8]),avuc:n3([k,-(1-k)*.4,0]),cukur:[0,1,0],kapa:.1});
P.phalen=[
 {durus:'otur',R:phR(0),L:phL(0),kam:K.on,ok:[]},
 {durus:'otur',R:phR(1),L:phL(1),kam:K.on,ok:[['caba',yay('bilek',[0,0,1],[0,-1,0],.09)]]},
 {durus:'otur',R:phR(1),L:phL(1),kam:K.on,ok:[['patoloji',[['el',0,-.02,0],['el',0,-.08,0]]]]}];
// Karpal Tinel: avuç yukarı; hekim sol eliyle el sırtını destekler, sağ işaret-orta parmakla vurur
const tinH=(dy)=>hk(tut(['bilek',.0,.05+dy,.02],[0,-1,0],.7,.3),tut(['el',0,-.04,0],[0,1,0],.3,.4,[-.3,-.6,.5]));
P.karpal_tinel=[
 {durus:'otur',R:onkol(),kam:K.el,ok:[]},
 {durus:'otur',R:onkol(),hekim:tinH(.04),kam:K.el,ok:[]},
 {durus:'otur',R:onkol(),hekim:tinH(0),kam:K.el,ok:[['kuvvet',duz(['bilek',0,.14,.02],[0,-.09,0])]]},
 {durus:'otur',R:onkol(),hekim:tinH(.03),kam:K.el,ok:[['patoloji',[['bilek',0,.02,.03],['el',0,.02,.04]]]]}];
// Durkan: iki başparmak karpal tünelin üstünde
const durH=hk(tut(['bilek',-.015,.03,.02],[0,-1,0],.6,.2),tut(['bilek',.015,.03,.02],[0,-1,0],.6,.2,[-.3,-.6,.5]));
P.durkan=[
 {durus:'otur',R:onkol(),kam:K.el,ok:[]},
 {durus:'otur',R:onkol(),hekim:durH,kam:K.el,ok:[]},
 {durus:'otur',R:onkol(),hekim:durH,kam:K.el,ok:[['kuvvet',duz(['bilek',0,.12,.02],[0,-.08,0])]]},
 {durus:'otur',R:onkol(),hekim:durH,kam:K.el,ok:[['patoloji',[['bilek',0,.02,.03],['el',0,.02,.04]]]]}];
// Finkelstein: önkol nötral (başparmak yukarı), hekim başparmağı kapatır ve bileği ulnar deviasyona götürür
const nR=(fy,k=.2,bp=0)=>({u:n3([-.05,-1,.15]),f:n3(fy),avuc:[1,0,0],cukur:[0,1,0],kapa:k,basparmak:bp});
const fiH=hk(tut(['el',0,.02,0],[-1,0,0],.6,.6),tut(['dirsek>bilek',.7,0,.03,0],[0,-1,0],.6,.4,[-.3,-.6,.5]));
P.finkelstein=[
 {durus:'otur',R:nR([.15,-.12,1]),kam:K.elYan,ok:[]},
 {durus:'otur',R:nR([.15,-.12,1],.3,.9),hekim:fiH,kam:K.elYan,ok:[['kuvvet',yay('el',[0,1,0],[1,0,0],.06)]]},
 {durus:'otur',R:nR([.15,-.45,.88],.3,.9),hekim:fiH,kam:K.elYan,ok:[['hareket',yay('bilek',[0,0,1],[0,-.5,.85],.12)]]},
 {durus:'otur',R:nR([.15,-.45,.88],.3,.9),hekim:fiH,kam:K.elYan,ok:[['patoloji',[['bilek',0,.04,0],['bilek',0,.08,0]]]]}];
// Watson: önkol hafif pronasyonda; hekim başparmağı skafoid tüberkülünde, diğer el metakarplarda
const waH=hk(tut(['bilek',-.02,-.02,.02],[0,1,0],.6,.1),tut(['el',0,.03,0],[0,-1,0],.6,.4,[-.3,-.6,.5]));
P.watson=[
 {durus:'otur',R:onkol([0,-1,0],.15,0,[.35,-.1,.93]),hekim:waH,kam:K.elUst,ok:[]},
 {durus:'otur',R:onkol([0,-1,0],.15,0,[-.2,-.1,.97]),hekim:waH,kam:K.elUst,ok:[['hareket',yay('bilek',[.35,0,.93],[-.25,0,.97],.12)]]},
 {durus:'otur',R:onkol([0,-1,0],.15,0,[-.2,-.1,.97]),hekim:hk(tut(['bilek',-.02,-.06,.02],[0,1,0],.6,.1),tut(['el',0,.03,0],[0,-1,0],.6,.4,[-.3,-.6,.5])),kam:K.elUst,ok:[['kuvvet',duz(['bilek',-.03,-.04,.02],[0,-.07,0])],['patoloji',[['bilek',-.02,.03,0],['bilek',-.02,.07,0]]]]}];
// Ulnar fovea: önkol nötral; hekim işaret parmağıyla ulnar stiloid ile FCU arasına bastırır
const foH=(dx)=>hk(tut(['bilek',.03+dx,-.01,-.02],[-1,0,0],.6,.3),tut(['dirsek>bilek',.7,0,.03,0],[0,-1,0],.6,.4,[-.3,-.6,.5]));
P.ulnar_fovea=[
 {durus:'otur',R:nR([.15,-.12,1]),kam:K.el,ok:[]},
 {durus:'otur',R:nR([.15,-.12,1]),hekim:foH(.02),kam:K.el,ok:[]},
 {durus:'otur',R:nR([.15,-.12,1]),hekim:foH(0),kam:K.el,ok:[['kuvvet',duz(['bilek',.12,-.01,-.02],[-.08,0,0])],['patoloji',[['bilek',.03,-.03,-.02],['bilek',.03,.02,-.02]]]]}];
// CMC1 grind: bir el bileği/trapeziyumu sabitler, diğeri birinci metakarpı kavrar
const grH=hk(tut(['el',-.03,.02,-.02],[1,0,0],.7,.6),tut(['bilek',0,.02,0],[0,-1,0],.6,.4,[-.3,-.6,.5]));
P.cmc_grind=[
 {durus:'otur',R:nR([.15,-.12,1],.2,.2),hekim:grH,kam:K.elYan,ok:[]},
 {durus:'otur',R:nR([.15,-.12,1],.2,.2),hekim:grH,kam:K.elYan,ok:[['kuvvet',duz(['el',-.05,.06,.04],[0,-.05,-.05])]]},
 {durus:'otur',R:nR([.15,-.12,1],.2,.2),hekim:grH,kam:K.elYan,ok:[['kuvvet',duz(['el',-.05,.06,.04],[0,-.05,-.05])],['hareket',yay('el',[1,0,0],[0,0,1],.05)]]},
 {durus:'otur',R:nR([.15,-.12,1],.2,.2),hekim:grH,kam:K.elYan,ok:[['patoloji',[['el',-.04,.02,-.04],['el',-.04,.06,-.04]]]]}];
// Elson: avuç aşağı, parmaklar masa kenarında bükülü; hekim orta falanksı sırttan tutar
const elH=hk(tut(['el',0,-.02,.05],[0,1,0],.5,.6),tut(['bilek',0,.04,0],[0,-1,0],.6,.4,[-.3,-.6,.5]));
P.elson=[
 {durus:'otur',R:onkol([0,-1,0],.55),kam:K.elYan,ok:[]},
 {durus:'otur',R:onkol([0,-1,0],.55),hekim:elH,kam:K.elYan,ok:[['kuvvet',duz(['el',0,-.08,.1],[0,0,-.05])]]},
 {durus:'otur',R:onkol([0,-1,0],.5),hekim:elH,kam:K.elYan,ok:[['caba',yay('el',[0,-1,0],[0,0,1],.05)]]},
 {durus:'otur',R:onkol([0,-1,0],.5),hekim:elH,kam:K.elYan,ok:[['patoloji',[['el',0,-.07,.08],['el',0,-.11,.08]]]]}];
// Froment: iki el önde, başparmak-işaret arasında kâğıt; hekim iki ucundan çeker
const frR=(bp)=>({u:n3([-.1,-1,.2]),f:n3([.35,-.05,.94]),avuc:[1,0,0],cukur:[0,1,0],kapa:.45,basparmak:bp});
const frL=(bp)=>({u:n3([.1,-1,.2]),f:n3([-.35,-.05,.94]),avuc:[-1,0,0],cukur:[0,1,0],kapa:.45,basparmak:bp});
const frH=hk(tut(['el',.02,.0,.08],[0,0,-1],.8,.8),{hedef:['bilekSol',-.02,0,.08],avuc:[0,0,-1],yon:[0,1,0],kapa:.8,basparmak:.8,dirsek:[-.3,-.6,.5]});
P.froment=[
 {durus:'otur',R:frR(.2),L:frL(.2),kam:K.on,ok:[]},
 {durus:'otur',R:frR(.2),L:frL(.2),hekim:frH,kam:K.on,ok:[['kuvvet',duz(['el',0,0,.12],[0,0,.1])]]},
 {durus:'otur',R:frR(.85),L:frL(.2),hekim:frH,kam:K.on,ok:[['patoloji',yay('el',[0,1,0],[0,0,1],.04)]]}];
// Allen: avuç yukarı, el göğüs hizasında; hekim iki başparmakla radyal ve ulnar artere basar
const alR=(k)=>({u:n3([-.1,-.9,.4]),f:n3([.1,.6,.8]),avuc:n3([0,.4,-.9]),cukur:[1,0,0],kapa:k});
const alH=hk(tut(['bilek',-.025,0,.02],[0,0,-1],.6,.2),tut(['bilek',.025,0,.02],[0,0,-1],.6,.2,[-.3,-.6,.5]));
const alH2=hk(tut(['bilek',-.025,0,.02],[0,0,-1],.6,.2),tut(['bilek',.06,-.06,.06],[0,0,-1],.3,.2,[-.3,-.6,.5]));
P.allen=[
 {durus:'otur',R:alR(.95),kam:K.on,ok:[['caba',[['el',0,.02,0],['el',0,-.03,0]]]]},
 {durus:'otur',R:alR(.95),hekim:alH,kam:K.on,ok:[['kuvvet',duz(['bilek',-.03,0,.12],[0,0,-.08])],['kuvvet',duz(['bilek',.03,0,.12],[0,0,-.08])]]},
 {durus:'otur',R:alR(.05),hekim:alH,kam:K.on,ok:[['patoloji',[['el',0,0,.02],['el',0,.05,.02]]]]},
 {durus:'otur',R:alR(.05),hekim:alH2,kam:K.on,ok:[['hareket',[['bilek',.03,-.02,.02],['el',.02,.03,.02]]]]}];
return P}
