// Baş-boyun test pozları. pozlar.js bu işlevi kendi yardımcılarıyla çağırır (döngüsel içe aktarma olmasın diye).
// bas: [fleksiyon(+)/ekstansiyon(−), dönme (+ sola, − sağa), yana eğilme (+ sağa, − sola)] derece; hasta sağ tarafı −x. Sağ taraf test edilir.
export function basPoz({yay,duz,n3,asagi}){
const P={};
const K={bas:{yer:[-.95,1.42,2.05],bak:[0,1.4,0],fov:27},sirtBas:{yer:[-1.05,1.75,.35],bak:[0,.9,-.8],fov:30},
 yuz:{yer:[-.55,1.46,1.2],bak:[0,1.37,0],fov:24},hit:{yer:[-1.6,1.55,1.2],bak:[0,1.35,.25],fov:30},ust:{yer:[-1.2,2.3,1.6],bak:[0,1.15,.1],fov:34}};
// oturan hastada hekim sağ yanda, iki el başın iki yanında
const yanH={yer:[-.55,0,-.05],don:80,egil:[10],bas:[18],R:{hedef:['bas',-.09,.02,.01],avuc:[1,0,0],yon:[0,1,0],kapa:.2,dirsek:[-.5,-.7,.3]},L:{hedef:['bas',.09,.02,-.01],avuc:[-1,0,0],yon:[0,1,0],kapa:.2,dirsek:[-.4,-.7,-.4]}};
// sırtüstü hastada hekim baş ucunda, başı iki yandan tutar
const ucH={yer:[0,0,-1.18],don:0,egil:[50],bas:[30],sabit:true,R:{hedef:['bas',-.09,.02,-.1],avuc:[1,0,0],yon:[0,0,1],kapa:.3,dirsek:[-.7,-.3,-.5]},L:{hedef:['bas',.09,.02,-.1],avuc:[-1,0,0],yon:[0,0,1],kapa:.3,dirsek:[.7,-.3,-.5]}};
P.dix_hallpike=[
 {durus:'otur',R:asagi,hekim:yanH,kam:K.bas,ok:[]},
 {durus:'otur',R:asagi,bas:[0,-45,0],hekim:yanH,kam:K.bas,ok:[['hareket',yay('bas',[0,0,1],[-.7,0,.7],.28)]]},
 {durus:'sirtustu',R:asagi,bas:[-20,-45,0],hekim:ucH,kam:K.sirtBas,ok:[['hareket',yay('bas',[0,1,0],[0,.6,-.8],.3)]]},
 {durus:'sirtustu',R:asagi,bas:[-20,-45,0],hekim:ucH,kam:K.sirtBas,ok:[['patoloji',yay(['bas',-.05,.08,0],[0,0,1],[-.6,.4,.7],.1)]]}];
P.supin_roll=[
 {durus:'sirtustu',R:asagi,bas:[30,0,0],hekim:ucH,kam:K.sirtBas,ok:[]},
 {durus:'sirtustu',R:asagi,bas:[30,-80,0],hekim:ucH,kam:K.sirtBas,ok:[['hareket',yay('bas',[0,1,0],[-1,.15,0],.3)]]},
 {durus:'sirtustu',R:asagi,bas:[30,0,0],hekim:ucH,kam:K.sirtBas,ok:[['hareket',yay('bas',[-1,.15,0],[0,1,0],.3)]]},
 {durus:'sirtustu',R:asagi,bas:[30,80,0],hekim:ucH,kam:K.sirtBas,ok:[['hareket',yay('bas',[0,1,0],[1,.15,0],.3)]]}];
// karşıda duran hekim: sağ eli hastanın soluna, sol eli hastanın sağına düşer
const onH=(R,L,e={})=>({yer:[0,0,.62],don:180,egil:[12],bas:[14],R,L,...e});
const basR={hedef:['bas',.09,.01,.02],avuc:[-1,0,0],yon:[0,1,0],kapa:.2,dirsek:[.5,-.7,.4]},basL={hedef:['bas',-.09,.01,.02],avuc:[1,0,0],yon:[0,1,0],kapa:.2,dirsek:[-.5,-.7,.4]};
P.hit=[
 {durus:'otur',R:asagi,bas:[25,0,0],hekim:onH(basR,basL),kam:K.hit,ok:[]},
 {durus:'otur',R:asagi,bas:[25,-6,0],hekim:onH(basR,basL),kam:K.hit,ok:[['hareket',yay('bas',[-.4,0,.9],[.4,0,.9],.24)]]},
 {durus:'otur',R:asagi,bas:[25,-18,0],hekim:onH(basR,basL),kam:K.hit,ok:[['kuvvet',yay('bas',[0,0,1],[-.4,0,.9],.26)]]},
 {durus:'otur',R:asagi,bas:[25,-18,0],hekim:onH(basR,basL),kam:K.hit,ok:[['patoloji',duz(['bas',-.07,.04,.12],[.06,0,0])]]}];
// SPNT: hekim karşıda parmağını hedef olarak gezdirir; gövde döner, baş sabit kalır
const hedefH=(dx=0)=>({yer:[0,0,.95],don:180,egil:[6],bas:[10],R:{hedef:['bas',dx,0,.5],avuc:[0,0,-1],yon:[0,1,0],kapa:.85,basparmak:.2,dirsek:[.3,-.8,.3]}});
P.spnt=[
 {durus:'otur',R:asagi,hekim:hedefH(),kam:K.ust,ok:[['hareket',duz(['bas',-.18,.05,.5],[.36,0,0])]]},
 {durus:'otur',R:asagi,egil:[0,45,0],bas:[0,-45,0],hekim:hedefH(),kam:K.ust,ok:[['hareket',yay('gogus',[0,0,1],[.7,0,.7],.3)]]},
 {durus:'otur',R:asagi,egil:[0,45,0],bas:[0,-45,0],hekim:hedefH(.1),kam:K.ust,ok:[['hareket',duz(['bas',-.18,.05,.5],[.36,0,0])],['patoloji',yay(['bas',0,.03,.1],[-.5,0,.85],[.5,0,.85],.08)]]},
 {durus:'otur',R:asagi,egil:[0,-45,0],bas:[0,45,0],hekim:hedefH(-.1),kam:K.ust,ok:[['hareket',duz(['bas',.18,.05,.5],[-.36,0,0])]]}];
// TME: hekim karşıda; cetvel tutan el ağız önünde
const cetR={hedef:['bas',.01,-.08,.13],avuc:[0,0,-1],yon:[0,1,0],kapa:.6,basparmak:.5,dirsek:[.4,-.8,.3]};
const tmeR={hedef:['bas',.075,-.02,.03],avuc:[-1,0,0],yon:[0,1,0],kapa:.3,dirsek:[.5,-.7,.4]},tmeL={hedef:['bas',-.075,-.02,.03],avuc:[1,0,0],yon:[0,1,0],kapa:.3,dirsek:[-.5,-.7,.4]};
const masR={hedef:['bas',.065,-.075,.05],avuc:[-1,0,0],yon:[0,1,0],kapa:.3,dirsek:[.5,-.7,.4]},masL={hedef:['bas',-.065,-.075,.05],avuc:[1,0,0],yon:[0,1,0],kapa:.3,dirsek:[-.5,-.7,.4]};
const acOk=(d)=>['caba',duz(['bas',0,-.1,.11],[0,-d,0])];
P.tme_aciklik=[
 {durus:'otur',R:asagi,hekim:onH(cetR,null),kam:K.yuz,ok:[]},
 {durus:'otur',R:asagi,hekim:onH(cetR,null),kam:K.yuz,ok:[acOk(.04)]},
 {durus:'otur',R:asagi,hekim:onH(cetR,null),kam:K.yuz,ok:[acOk(.07)]},
 {durus:'otur',R:asagi,hekim:onH({...cetR,hedef:['bas',.01,-.1,.13]},null),kam:K.yuz,ok:[['kuvvet',duz(['bas',.04,-.07,.13],[0,-.05,0])]]}];
const ceneR={hedef:['bas',.0,-.14,.08],avuc:[0,1,0],yon:[0,0,1],kapa:.3,dirsek:[.4,-.8,.3]};
P.tme_yukleme=[
 {durus:'otur',R:asagi,hekim:onH(null,null),kam:K.yuz,ok:[]},
 {durus:'otur',R:asagi,hekim:onH(ceneR,null),kam:K.yuz,ok:[acOk(.04),['kuvvet',duz(['bas',0,-.2,.08],[0,.05,0])]]},
 {durus:'otur',R:asagi,hekim:onH(null,null),kam:K.yuz,ok:[['caba',duz(['bas',-.05,-.13,.06],[0,.05,0])],['caba',duz(['bas',.05,-.13,.06],[0,.05,0])]]},
 {durus:'otur',R:asagi,hekim:onH(null,null),kam:K.yuz,ok:[['patoloji',yay(['bas',-.075,-.02,.03],[0,1,0],[-.7,.7,0],.04)]]}];
P.tme_palpasyon=[
 {durus:'otur',R:asagi,hekim:onH(tmeR,tmeL),kam:K.yuz,ok:[]},
 {durus:'otur',R:asagi,hekim:onH(tmeR,tmeL),kam:K.yuz,ok:[acOk(.06)]},
 {durus:'otur',R:asagi,hekim:onH(masR,masL),kam:K.yuz,ok:[['kuvvet',duz(['bas',-.12,-.075,.05],[.04,0,0])]]},
 {durus:'otur',R:asagi,hekim:onH(tmeR,tmeL),kam:K.yuz,ok:[['patoloji',yay(['bas',-.075,-.02,.03],[0,1,0],[-.7,.7,0],.04)]]}];
P.tme_lateral=[
 {durus:'otur',R:asagi,hekim:onH(cetR,null),kam:K.yuz,ok:[]},
 {durus:'otur',R:asagi,hekim:onH(cetR,null),kam:K.yuz,ok:[acOk(.06),['patoloji',duz(['bas',0,-.17,.1],[-.03,0,0])]]},
 {durus:'otur',R:asagi,hekim:onH(cetR,null),kam:K.yuz,ok:[['caba',duz(['bas',0,-.12,.11],[-.05,0,0])]]},
 {durus:'otur',R:asagi,hekim:onH(cetR,null),kam:K.yuz,ok:[['caba',duz(['bas',0,-.12,.11],[.05,0,0])]]}];
return P}
