// Torakal test pozları. pozlar.js bu işlevi kendi yardımcılarıyla çağırır (döngüsel içe aktarma olmasın diye).
// egil: [fleksiyon, dönme, yana eğilme] derece. Hasta +z'ye bakar, sağı −x. Yüzüstüde baş +z, sırt +y.
export function torakalPoz({yay,duz,n3,asagi}){
const P={};
const K={arka:{yer:[-.7,1.35,-2.6],bak:[0,.95,0],fov:34},arkaUst:{yer:[-.3,2.3,-1.9],bak:[0,.9,0],fov:34},yan:{yer:[-2.6,1.2,.3],bak:[0,1.0,0],fov:32},
 on:{yer:[-.6,1.45,2.3],bak:[0,1.2,0],fov:28},ust:{yer:[0,2.7,.9],bak:[0,1.05,0],fov:32},
 sedye:{yer:[-1.5,1.9,.2],bak:[0,.85,.2],fov:32},onOtur:{yer:[-.9,1.4,2.2],bak:[0,1.05,0],fov:30}};
// Adams: ayakta, hekim arkada gözlemci
const aH={yer:[0,0,-1.0],don:0,egil:[18],bas:[20]};
const sark={u:[-.05,-1,.1],f:[0,-1,.1],avuc:[1,0,0],cukur:[0,0,1]},sarkL={u:[.05,-1,.1],f:[0,-1,.1],avuc:[-1,0,0],cukur:[0,0,1]};
P.adams=[
 {durus:'ayakta',R:asagi,hekim:aH,kam:K.arka,ok:[]},
 {durus:'ayakta',R:sark,L:sarkL,egil:[45],hekim:aH,kam:K.arka,ok:[['caba',yay('pelvis',[0,1,0],[0,.7,.7],.5)]]},
 {durus:'ayakta',R:sark,L:sarkL,egil:[85],hekim:aH,kam:K.arkaUst,ok:[['patoloji',duz(['gogus',-.1,.14,0],[0,.12,0])]]},
 {durus:'ayakta',R:sark,L:sarkL,egil:[85],hekim:{...aH,yer:[-1.0,0,.1],don:90},kam:K.yan,ok:[]}];
// Göğüs ekspansiyonu: oturur, hekim önde mezura uçlarını göğsün önünde tutar
const gH={yer:[0,0,.62],don:180,egil:[14],bas:[24],R:{hedef:['gogus',.03,0,.13],avuc:[0,0,-1],yon:[0,1,0],kapa:.7,basparmak:.6,dirsek:[-.6,-.6,.3]},L:{hedef:['gogus',-.03,0,.13],avuc:[0,0,-1],yon:[0,1,0],kapa:.7,basparmak:.6,dirsek:[.6,-.6,.3]}};
const nefes=s=>[['caba',duz(['gogus',-.17,0,0],[-.07*s,0,0])],['caba',duz(['gogus',.17,0,0],[.07*s,0,0])]];
P.gogus_ekspansiyon=[
 {durus:'otur',R:asagi,hekim:gH,kam:K.onOtur,ok:[]},
 {durus:'otur',R:asagi,egil:[6],hekim:gH,kam:K.onOtur,ok:nefes(-1)},
 {durus:'otur',R:asagi,egil:[-6],bas:[-6],hekim:gH,kam:K.onOtur,ok:nefes(1)},
 {durus:'otur',R:asagi,hekim:gH,kam:K.onOtur,ok:[]}];
// Yüzüstü: hekim hastanın sağında (−x), +x'e dönük; eller sırtta
const yH=(R,L)=>({yer:[-.62,0,.05],don:90,egil:[38],bas:[30],R,L});
const el=(n,k=.2)=>({hedef:n,avuc:[0,-1,0],yon:[0,0,1],kapa:k,dirsek:[-.6,.4,0]});
P.kot_yaylanma=[
 {durus:'yuzustu',hekim:yH(el(['gogus',-.08,.13,0]),el(['gogus',-.08,.15,.05])),kam:K.sedye,ok:[]},
 {durus:'yuzustu',hekim:yH(el(['gogus',-.08,.12,0]),el(['gogus',-.08,.14,.05])),kam:K.sedye,ok:[['kuvvet',duz(['gogus',-.08,.35,0],[0,-.16,.03])]]},
 {durus:'yuzustu',hekim:yH(el(['gogus',-.08,.13,-.05]),el(['gogus',-.08,.15,0])),kam:K.sedye,ok:[['patoloji',[['gogus',-.08,.18,0],['gogus',-.2,.18,0]]]]}];
P.torakal_pa=[
 {durus:'yuzustu',hekim:yH(el(['gogus',0,.13,.06],.1),el(['gogus',0,.15,.06],.1)),kam:K.sedye,ok:[]},
 {durus:'yuzustu',hekim:yH(el(['gogus',0,.12,.06],.1),el(['gogus',0,.14,.06],.1)),kam:K.sedye,ok:[['kuvvet',duz(['gogus',0,.38,.06],[0,-.18,0])]]},
 {durus:'yuzustu',hekim:yH(el(['gogus',0,.12,-.04],.1),el(['gogus',0,.14,-.04],.1)),kam:K.sedye,ok:[['kuvvet',duz(['gogus',0,.38,-.04],[0,-.18,0])]]}];
// Oturarak rotasyon: kollar göğüste çapraz; egil[1] + sola, − sağa
const capR={hedef:['omuzSol',.02,-.06,.1],avuc:[0,0,-1],yon:[1,0,0],kapa:.4,dirsek:[-.3,-.6,.6]};
const capL={hedef:['omuz',-.02,-.1,.12],avuc:[0,0,-1],yon:[-1,0,0],kapa:.4,dirsek:[.3,-.6,.6]};
P.torakal_rotasyon=[
 {durus:'otur',R:capR,L:capL,kam:K.ust,ok:[]},
 {durus:'otur',R:capR,L:capL,egil:[0,-45,0],kam:K.ust,ok:[['caba',yay('gogus',[0,0,1],[-.7,0,.7],.35)]]},
 {durus:'otur',R:capR,L:capL,egil:[0,30,0],kam:K.ust,ok:[['caba',yay('gogus',[0,0,1],[.5,0,.85],.35)],['patoloji',duz(['gogus',.1,0,-.2],[0,.1,0])]]}];
// Kaburga kompresyon: oturur, hekim sağ yanda; önce sternum-sırt, sonra iki yan
const kH=(R,L)=>({yer:[-.6,0,.15],don:90,egil:[12],bas:[18],R,L});
const tut=(n,av)=>({hedef:n,avuc:av,yon:[0,1,0],kapa:.15,dirsek:[-.5,-.6,.2]});
P.kot_kompresyon=[
 {durus:'otur',R:asagi,hekim:kH(null,null),kam:K.onOtur,ok:[]},
 {durus:'otur',R:asagi,hekim:kH(tut(['gogus',0,0,-.15],[0,0,1]),tut(['gogus',0,0,.14],[0,0,-1])),kam:K.yan,ok:[['kuvvet',duz(['gogus',0,0,.32],[0,0,-.12])],['kuvvet',duz(['gogus',0,0,-.32],[0,0,.12])]]},
 {durus:'otur',R:asagi,hekim:kH(tut(['gogus',.17,0,0],[-1,0,0]),tut(['gogus',-.17,0,0],[1,0,0])),kam:K.onOtur,ok:[['kuvvet',duz(['gogus',-.34,0,0],[.12,0,0])],['kuvvet',duz(['gogus',.34,0,0],[-.12,0,0])],['patoloji',duz(['gogus',-.14,.05,.06],[0,.08,0])]]}];
return P}
