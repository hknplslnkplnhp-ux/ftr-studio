// Kalça test pozları. pozlar.js bu işlevi kendi yardımcılarıyla çağırır (döngüsel içe aktarma olmasın diye).
// RB/LB: {kalca:[fleksiyon, abdüksiyon (− addüksiyon), dış rotasyon (− iç rotasyon)], diz, ayak}; hasta sağı −x, sırtüstüde baş −z, tavan +y.
export function kalcaPoz({yay,duz,n3,asagi}){
const P={};
const K={sirtYan:{yer:[-2.1,1.55,.55],bak:[0,.8,.25],fov:34},sirtUst:{yer:[-1.2,2.6,.9],bak:[-.1,.75,.2],fov:36},
 yuzYan:{yer:[-2.1,1.5,.5],bak:[0,.8,.35],fov:34},arka:{yer:[0,1.05,-3.1],bak:[0,.95,0],fov:30},
 yanArka:{yer:[-2.4,1.35,.25],bak:[0,.85,.25],fov:32},ayakUcu:{yer:[-.9,1.7,2.3],bak:[-.15,.85,.2],fov:32}};
const gevsek={u:[-.15,-1,0],f:[-.1,-1,.05],avuc:[1,0,0],cukur:[0,0,1]};
// hekim hastanın sağında, hastaya dönük (+x'e bakar)
const sagH=(R,L,e={})=>({yer:[-.78,0,.35],don:90,egil:[24],bas:[24],R,L,...e});
const el=(hedef,o={})=>({hedef,avuc:[1,-.4,0],yon:[0,0,1],kapa:.4,dirsek:[-.4,-.6,0],...o});
const diz=el(['diz',0,.06,0]),bilek=el(['ayakBilek',-.03,0,0],{avuc:[1,0,0],kapa:.55});

// FADIR: 90° fleksiyon, sonra addüksiyon + iç rotasyon
P.fadir=[
 {durus:'sirtustu',R:gevsek,hekim:sagH(el(['diz',-.03,.05,0]),bilek),kam:K.sirtYan,ok:[]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[90,0,0],diz:90},hekim:sagH(diz,bilek),kam:K.sirtYan,ok:[['hareket',yay('kalca',[0,0,1],[0,1,0],.35)]]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[95,-15,-25],diz:90},hekim:sagH(diz,bilek),kam:K.sirtUst,ok:[['kuvvet',duz(['diz',-.1,0,0],[.16,0,0])],['kuvvet',duz(['ayakBilek',.06,0,0],[-.16,0,0])]]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[95,-15,-25],diz:90},hekim:sagH(diz,bilek),kam:K.sirtUst,ok:[['patoloji',[['kalca',0,.05,.05],['kalca',0,.18,.05]]]]}];
// FABER: dört rakamı; karşı SİAS sabit, dizden aşağı bası
const sias=el(['kalcaSol',.02,.12,-.05],{avuc:[0,-1,0],yon:[0,0,-1]});
P.faber=[
 {durus:'sirtustu',R:gevsek,hekim:sagH(diz,sias),kam:K.sirtUst,ok:[]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[55,35,45],diz:95},hekim:sagH(el(['diz',0,.06,0],{avuc:[0,-1,0]}),sias),kam:K.sirtUst,ok:[['hareket',yay('kalca',[0,.8,.6],[-.7,.4,.6],.4)]]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[45,50,55],diz:95},hekim:sagH(el(['diz',0,.06,0],{avuc:[0,-1,0]}),sias),kam:K.sirtUst,ok:[['kuvvet',duz(['diz',0,.25,0],[0,-.18,0])],['kuvvet',duz(['kalcaSol',0,.3,0],[0,-.15,0])]]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[45,50,55],diz:95},hekim:sagH(el(['diz',0,.06,0],{avuc:[0,-1,0]}),sias),kam:K.sirtUst,ok:[['patoloji',[['kalca',0,.05,.06],['kalca',0,.18,.06]]]]}];
// Log roll: bacak düz, uyluktan iç-dış yuvarlama
const uyluk=(dx)=>el(['kalca>diz',.5,-.05+dx,.06,0],{avuc:[1,-.3,0],kapa:.3});
P.log_roll=[
 {durus:'sirtustu',R:gevsek,hekim:sagH(uyluk(0),el(['kalca>diz',.75,-.05,.06,0],{avuc:[1,-.3,0],kapa:.3})),kam:K.sirtYan,ok:[]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[0,0,30]},hekim:sagH(uyluk(0),el(['kalca>diz',.75,-.05,.06,0],{avuc:[1,-.3,0],kapa:.3})),kam:K.ayakUcu,ok:[['hareket',yay('diz',[0,1,0],[-.7,.7,0],.12)],['hareket',yay('diz',[0,1,0],[.7,.7,0],.12)]]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[0,0,-25]},hekim:sagH(uyluk(0),el(['kalca>diz',.75,-.05,.06,0],{avuc:[1,-.3,0],kapa:.3})),kam:K.ayakUcu,ok:[['patoloji',[['kalca',0,.05,.06],['kalca',0,.18,.06]]]]}];
// Scour: fleksiyon-addüksiyon, dizden eksenel bası, yay boyunca süpürme
const ikiEl=el(['diz',0,.1,0],{avuc:[0,-1,0],yon:[0,0,-1],kapa:.3});
const ikiEl2=el(['diz',.03,.12,0],{avuc:[0,-1,0],yon:[0,0,-1],kapa:.3});
P.scour=[
 {durus:'sirtustu',R:gevsek,RB:{kalca:[90,-10,0],diz:95},hekim:sagH(ikiEl,ikiEl2),kam:K.sirtYan,ok:[]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[90,-10,0],diz:95},hekim:sagH(ikiEl,ikiEl2,{egil:[34]}),kam:K.sirtYan,ok:[['kuvvet',duz(['diz',0,.3,0],[0,-.18,0])]]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[85,15,10],diz:95},hekim:sagH(ikiEl,ikiEl2,{egil:[34]}),kam:K.sirtUst,ok:[['kuvvet',duz(['diz',0,.3,0],[0,-.18,0])],['hareket',yay('kalca',[.4,.9,0],[-.5,.85,0],.5)]]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[85,15,10],diz:95},hekim:sagH(ikiEl,ikiEl2,{egil:[34]}),kam:K.sirtUst,ok:[['patoloji',[['kalca',0,.05,.06],['kalca',0,.18,.06]]]]}];
// Stinchfield: düz bacak 30°, dizin üstünden aşağı direnç
const ustDiz=el(['kalca>diz',.85,0,.07,0],{avuc:[0,-1,0],kapa:.3});
P.stinchfield=[
 {durus:'sirtustu',R:gevsek,RB:{kalca:[30,0,0],diz:0},hekim:sagH(null,null),kam:K.sirtYan,ok:[['caba',yay('kalca',[0,0,1],[0,.5,.87],.5)]]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[30,0,0],diz:0},hekim:sagH(ustDiz,null),kam:K.sirtYan,ok:[['kuvvet',duz(['kalca>diz',.85,0,.28,0],[0,-.16,0])],['caba',duz(['ayakBilek',0,.05,0],[0,.14,0])]]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[30,0,0],diz:0},hekim:sagH(ustDiz,null),kam:K.sirtYan,ok:[['patoloji',[['kalca',0,.05,.06],['kalca',0,.18,.06]]]]}];
// Thomas: karşı diz göğüste, test bacağı sedye ucundan sarkar
const solDiz=el(['dizSol',.02,.08,0],{avuc:[0,-.3,-1],yon:[0,1,0]});
P.thomas=[
 {durus:'sirtustu',R:gevsek,RB:{kalca:[0,0,0],diz:90},LB:{kalca:[0,0,0],diz:90},kam:K.sirtYan,ok:[]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[0,0,0],diz:90},LB:{kalca:[125,0,0],diz:120},hekim:sagH(null,solDiz),kam:K.sirtYan,ok:[['kuvvet',duz(['dizSol',0,0,.18],[0,0,-.14])]]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[15,0,0],diz:90},LB:{kalca:[125,0,0],diz:120},hekim:sagH(null,solDiz),kam:K.sirtYan,ok:[['patoloji',duz(['diz',0,-.02,0],[0,.14,0])]]},
 {durus:'sirtustu',R:gevsek,RB:{kalca:[15,0,0],diz:70},LB:{kalca:[125,0,0],diz:120},hekim:sagH(null,solDiz),kam:K.sirtYan,ok:[['patoloji',yay('diz',[0,-1,0],[0,-.7,.7],.18)]]}];
// Ober: sol yan altta; hekim arkada, pelvis sabit; üst bacak abdüksiyon + ekstansiyondan bırakılır
const obH=(R)=>({yer:[-.72,0,.3],don:90,egil:[20],bas:[22],R,L:el(['kalca',-.05,.22,0],{avuc:[1,-.6,0],kapa:.3})});
const obEl=el(['ayakBilek',-.02,.03,0],{avuc:[0,1,0],kapa:.55});
P.ober=[
 {durus:'yan',R:gevsek,RB:{kalca:[0,0,0],diz:90},LB:{kalca:[45,0,0],diz:80},hekim:obH(null),kam:K.yanArka,ok:[]},
 {durus:'yan',R:gevsek,RB:{kalca:[-10,30,0],diz:90},LB:{kalca:[45,0,0],diz:80},hekim:obH(obEl),kam:K.yanArka,ok:[['hareket',yay('kalca',[0,0,1],[0,.5,.87],.45)]]},
 {durus:'yan',R:gevsek,RB:{kalca:[-10,12,0],diz:90},LB:{kalca:[45,0,0],diz:80},hekim:obH(null),kam:K.yanArka,ok:[['hareket',duz(['diz',0,.12,0],[0,-.12,0])]]},
 {durus:'yan',R:gevsek,RB:{kalca:[-10,12,0],diz:90},LB:{kalca:[45,0,0],diz:80},hekim:obH(null),kam:K.yanArka,ok:[['patoloji',[['diz',0,.02,0],['diz',0,.14,0]]]]}];
// Ely: yüzüstü, ayak bileğinden diz fleksiyonu; pozitifte kalça fleksiyona kalkar
const elyBilek=el(['ayakBilek',-.03,0,0],{avuc:[1,0,0],kapa:.55});
P.ely=[
 {durus:'yuzustu',R:gevsek,RB:{kalca:[0,0,0],diz:0},hekim:sagH(elyBilek,null),kam:K.yuzYan,ok:[]},
 {durus:'yuzustu',R:gevsek,RB:{kalca:[0,0,0],diz:90},hekim:sagH(elyBilek,null),kam:K.yuzYan,ok:[['kuvvet',yay('diz',[0,0,1],[0,1,0],.35)]]},
 {durus:'yuzustu',R:gevsek,RB:{kalca:[14,0,0],diz:120},hekim:sagH(elyBilek,null),kam:K.yuzYan,ok:[['patoloji',duz(['kalca',0,.04,0],[0,.16,0])]]}];
// Trendelenburg: ayakta, hekim arkada; sol ayak kaldırılır, sağ bacak üzerinde durulur
const trH={yer:[0,0,-.6],don:0,egil:[10],bas:[14],R:el(['kalca',.0,.12,-.12],{avuc:[0,0,1],yon:[0,1,0]}),L:el(['kalcaSol',0,.12,-.12],{avuc:[0,0,1],yon:[0,1,0]})};
P.trendelenburg=[
 {durus:'ayakta',R:asagi,hekim:trH,kam:K.arka,ok:[]},
 {durus:'ayakta',R:asagi,LB:{kalca:[25,0,0],diz:70},hekim:trH,kam:K.arka,ok:[['caba',duz(['ayakSol',0,0,0],[0,.14,0])]]},
 {durus:'ayakta',R:asagi,LB:{kalca:[25,0,0],diz:70},egil:[0,0,-8],hekim:trH,kam:K.arka,ok:[['patoloji',duz(['kalcaSol',.05,.1,-.1],[0,-.14,0])]]}];
// Craig: yüzüstü, diz 90°; trokanter palpe edilir, kalça içe döndürülür (ayak dışa gider)
const trokanter=el(['kalca',-.1,.02,0],{avuc:[1,0,0],kapa:.2});
P.craig=[
 {durus:'yuzustu',R:gevsek,RB:{kalca:[0,0,0],diz:90},hekim:sagH(null,elyBilek),kam:K.ayakUcu,ok:[]},
 {durus:'yuzustu',R:gevsek,RB:{kalca:[0,0,0],diz:90},hekim:sagH(trokanter,elyBilek),kam:K.ayakUcu,ok:[['kuvvet',duz(['kalca',-.25,0,0],[.1,0,0])]]},
 {durus:'yuzustu',R:gevsek,RB:{kalca:[0,0,-15],diz:90},hekim:sagH(trokanter,elyBilek),kam:K.ayakUcu,ok:[['hareket',yay('diz',[0,1,0],[-.26,.97,0],.38)]]},
 {durus:'yuzustu',R:gevsek,RB:{kalca:[0,0,-15],diz:90},hekim:sagH(trokanter,elyBilek),kam:K.ayakUcu,ok:[['hareket',yay('diz',[0,1,0],[-.26,.97,0],.3)]]}];
return P}
