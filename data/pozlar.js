// Muayene pozları. Her kare statik görsele dönüştürülür (tools/kareler.mjs); ok koordinatları izdüşümle JSON'a yazılır.
// Ok türleri: hareket = eklem hareketi, kuvvet = hekimin uyguladığı, caba = hastanın uyguladığı
import {yon} from '../js/manken-yon.js';import {servikalPoz} from './pozlar-servikal.js';import {POZ_ISLEV} from './pozlar-kayit.js';import {T} from './testler.js';
const dikMi=k=>{const d=k.yer.map((v,i)=>v-k.bak[i]);return Math.abs(d[1])/Math.hypot(...d)};
const TAMBEDEN=['torakal','lomber','si','kalca']; // bütün gövde kadraja alınır
const {fleks,abd,skap}=yon,n3=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)};
// c merkezli, a yönünden b yönüne yay
export const yay=(c,a,b,r,n=14)=>{const C=Array.isArray(c)?c:[c];a=n3(a);b=n3(b);const w=Math.acos(Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])))||.001;return Array.from({length:n},(_,i)=>{const t=i/(n-1),p=Math.sin((1-t)*w)/Math.sin(w),q=Math.sin(t*w)/Math.sin(w);return [C[0],...[0,1,2].map(k=>(a[k]*p+b[k]*q)*r+(C[k+1]||0))]})};
const duz=(a,d)=>[[a[0],...(a.slice(1))],[a[0],...a.slice(1).map((x,i)=>x+d[i])]];
const K={on:{yer:[-1.35,1.6,2.9],bak:[-.3,1.2,.1],fov:26},onYakin:{yer:[-1.2,1.35,2.3],bak:[-.25,1.02,.12],fov:25},
 yan:{yer:[-2.95,1.4,1.1],bak:[-.2,1.02,.38],fov:27},tam:{yer:[-.5,1.35,3.5],bak:[-.42,1.22,0],fov:30},arka:{yer:[1.75,1.75,-1.75],bak:[-.1,1.18,-.1],fov:25},
 sirt:{yer:[-1.75,2.35,-1.5],bak:[-.32,.92,-.25],fov:30}};
const asagi={u:[-.1,-1,.06],f:[-.03,-1,.14],avuc:[1,0,0],cukur:[0,0,1]};
const tut={kapa:.55,basparmak:.6};
const sagYan=(x=-.78,z=-.12,don=72)=>({yer:[x,0,z],don,egil:[10],bas:[16]});
const P={};
/* NEER */
const neer=(t)=>({u:n3([-.1,...fleks(t).slice(1)]),bp:t>20?[0,-Math.sin(t*Math.PI/180),-Math.cos(t*Math.PI/180)]:[0,0,-1],cukur:[1,0,0]});
const neerH=(x)=>({yer:[-.55,0,-.42],don:38,egil:[6],bas:[14],L:{hedef:['omuz',.06,.07,-.06],avuc:[0,-1,.35],yon:[.75,-.1,.45],kapa:.3,dirsek:[-.3,-.6,-.6]},R:x});
P.neer=[
 {durus:'otur',R:neer(8),hekim:neerH(null),kam:K.on,ok:[]},
 {durus:'otur',R:neer(90),kusak:4,hekim:neerH({hedef:['bilek',-.045,-.03,-.03],avuc:[1,.5,0],yon:[.2,.4,.9],...tut,dirsek:[-.6,-.8,0]}),kam:K.on,ok:[['hareket',yay('omuz',fleks(25),fleks(80),.47)]]},
 {durus:'otur',R:neer(155),kusak:14,hekim:neerH({hedef:['omuz>dirsek',1.45,-.05,0,-.02],avuc:[1,0,.2],yon:[.3,.9,.2],...tut,dirsek:[-.9,-.4,0]}),kam:K.on,ok:[['hareket',yay('omuz',fleks(85),fleks(140),.5)]]}];
/* HAWKINS */
const hk=f=>({u:n3([.1,0,1]),f:n3(f),bp:undefined});
const hkH=(L,R)=>({yer:[-.82,0,.12],don:70,egil:[6],bas:[16],L,R});
const dirsekTut={hedef:['dirsek',-.05,-.055,-.05],avuc:[.3,1,0],yon:[.75,.15,.35],kapa:.45,basparmak:.5,dirsek:[-.2,-1,-.2]};
P.hawkins=[
 {durus:'otur',R:asagi,hekim:hkH(null,null),kam:K.on,ok:[]},
 {durus:'otur',R:{u:n3([.1,0,1]),bp:[0,1,0],cukur:[0,1,0]},kusak:4,hekim:hkH(dirsekTut,{hedef:['bilek',-.05,-.03,0],avuc:[1,.6,0],yon:[.6,.1,.7],...tut,dirsek:[-.4,-.9,0]}),kam:K.on,ok:[['hareket',yay('omuz',fleks(20),fleks(78),.45)]]},
 {durus:'otur',R:{...hk([.42,.9,.05]),avuc:[.6,-.2,-.9]},kusak:4,hekim:hkH(dirsekTut,{hedef:['bilek',-.05,0,.02],avuc:[1,-.2,-.4],yon:[.45,.75,-.1],...tut,dirsek:[-.5,-.7,.1]}),kam:K.on,ok:[['hareket',yay('dirsek',[.05,.1,1],[.36,.93,.25],.3)]]},
 {durus:'otur',R:{...hk([.86,-.48,.02]),avuc:[-.3,-.75,-.6]},kusak:4,hekim:hkH(dirsekTut,{hedef:['bilek',-.02,.05,.03],avuc:[0,-1,-.35],yon:[.9,-.25,.2],...tut,dirsek:[-.5,-.3,.6]}),kam:K.on,ok:[['hareket',yay('dirsek',[.35,.95,.12],[.83,.02,.12],.36)],['kuvvet',duz(['bilek',.02,.23,.06],[.03,-.15,0])]]}];
/* PAINFUL ARC */
const pa=t=>({u:abd(t),avuc:t<70?[1,0,0]:t<130?[0,-1,.3]:[1,0,.3],cukur:[0,0,1]});
P.arc=[40,90,150].map((t,i)=>({durus:'ayakta',R:pa(t),kusak:[2,6,16][i],kam:K.tam,ok:[['hareket',yay('omuz',abd([8,62,122][i]),abd([34,84,144][i]),.66)]],yelpaze:[60,120]}));
/* JOBE / FULL CAN */
const can=(t,yukari)=>{const u=skap(t),l=[-u[0],u[1],u[2]];return{R:{u,bp:yukari?[0,1,0]:[0,-1,0],cukur:yukari?[0,1,0]:[.6,-.2,.6],kapa:.35},L:{u:l,bp:yukari?[0,1,0]:[0,-1,0],cukur:yukari?[0,1,0]:[-.6,-.2,.6],kapa:.35}}};
const onH={yer:[-1.0,0,-.02],don:40,egil:[10],bas:[16],R:null,L:{hedef:['bilek',.03,.055,-.01],avuc:[0,-1,0],yon:[.5,-.05,.85],kapa:.3,dirsek:[-.4,-.4,-.6]}};
const canK={yer:[.75,1.75,3.05],bak:[-.32,1.2,.1],fov:29};
const bosH={yer:[-1.12,0,-.2],don:45,bas:[12]};
for(const [id,y] of [['jobe',0],['full',1]])P[id]=[
 {durus:'ayakta',...can(30,1),hekim:bosH,kam:canK,ok:[['hareket',yay('omuz',skap(8),skap(28),.6)]]},
 {durus:'ayakta',...can(86,y),kusak:4,hekim:bosH,kam:canK,ok:[['hareket',yay('omuz',skap(35),skap(78),.6)]]},
 {durus:'ayakta',...can(86,y),kusak:4,hekim:onH,kam:canK,ok:[['kuvvet',duz(['bilek',.03,.36,0],[0,-.22,0])],['caba',duz(['bilek',.0,-.32,0],[0,.22,0])]]}];
/* DROP ARM */
const daH=(R,L)=>({yer:[-.98,0,-.3],don:62,egil:[2],bas:[8],R,L});
P.drop=[
 {durus:'ayakta',R:{u:abd(90),avuc:[0,-1,0]},kusak:5,hekim:daH(null,{hedef:['bilek',0,-.05,-.02],avuc:[0,1,0],yon:[.6,0,.7],kapa:.4,dirsek:[-.2,-1,0]}),kam:K.tam,ok:[['kuvvet',duz(['bilek',.03,-.34,.06],[0,.2,0])]]},
 {durus:'ayakta',R:{u:abd(62),avuc:[.3,-1,0]},kusak:3,hekim:{yer:[-1.12,0,-.45],don:58,bas:[8]},kam:K.tam,ok:[['hareket',yay('omuz',abd(88),abd(66),.68)]]},
 {durus:'ayakta',R:{...asagi,u:abd(14),f:abd(10)},egil:[4,0,-4],bas:[14,-12,0],hekim:{yer:[-1.12,0,-.45],don:58,bas:[8]},kam:K.tam,ok:[['patoloji',yay('omuz',abd(80),abd(22),.68)]]}];
/* DIRENÇLİ DIŞ ROTASYON */
const er=(d)=>({u:n3([-.06,-1,0]),f:n3([-Math.sin(d*Math.PI/180),0,Math.cos(d*Math.PI/180)]),bp:[0,1,0],kapa:.4});
const erK={yer:[-1.2,1.95,2.2],bak:[-.28,.92,.2],fov:25};
const erH=(R,L)=>({yer:[-.72,0,.82],don:140,egil:[12],bas:[16],R,L});
P.er=[
 {durus:'otur',R:er(-12),kam:erK,ok:[]},
 {durus:'otur',R:er(0),hekim:erH({hedef:['dirsek',-.05,.02,.0],avuc:[1,0,0],yon:[.2,-.3,-.9],kapa:.35,dirsek:[-.6,-.6,0]},{hedef:['bilek',-.05,.02,.02],avuc:[1,0,0],yon:[.3,-.2,-.9],kapa:.3,dirsek:[-.2,-1,.2]}),kam:erK,ok:[['kuvvet',duz(['bilek',-.3,.0,.05],[.2,0,0])]]},
 {durus:'otur',R:er(14),hekim:erH({hedef:['dirsek',-.05,.02,.0],avuc:[1,0,0],yon:[.2,-.3,-.9],kapa:.35,dirsek:[-.6,-.6,0]},{hedef:['bilek',-.05,.02,.02],avuc:[1,0,0],yon:[.3,-.2,-.9],kapa:.3,dirsek:[-.2,-1,.2]}),kam:erK,ok:[['caba',yay('dirsek',[.28,0,1],[-.18,0,1],.46)]]}];
/* LIFT-OFF */
const lo=(u,f,y)=>({u:n3(u),f:n3(f),avuc:[0,0,-1],yon:y?n3(y):undefined,kapa:.2});
P.lift=[
 {durus:'ayakta',R:lo([-.32,-1,-.3],[.9,.12,-.1]),kam:K.arka,ok:[]},
 {durus:'ayakta',R:lo([-.32,-1,-.34],[.74,.06,-.62]),kam:K.arka,ok:[['caba',duz(['el',.03,.02,-.06],[.02,0,-.28])]]},
 {durus:'ayakta',R:lo([-.4,-1,-.42],[.95,.16,-.04]),egil:[5,0,0],kam:K.arka,ok:[['patoloji',duz(['el',.03,.02,-.06],[.01,0,-.1])]]}];
/* BELLY PRESS */
const bpK={yer:[-1.35,1.5,2.35],bak:[-.12,1.15,.05],fov:24};
const bp=(d,y)=>({hedef:[-.11,1.1,.15],dirsek:d,avuc:[.1,0,-1],yon:y,kapa:.1});
P.belly=[
 {durus:'ayakta',R:bp([-1,-.1,.55],[.95,-.05,.0]),kam:bpK,ok:[]},
 {durus:'ayakta',R:bp([-1,-.1,.75],[.95,-.05,.0]),kam:bpK,ok:[['caba',duz(['el',0,.02,.28],[0,0,-.2])]]},
 {durus:'ayakta',R:{...bp([-.75,-.5,-.6],[.5,-.25,-.35]),hedef:[-.15,1.13,.2]},kam:bpK,ok:[['patoloji',duz(['dirsek',-.04,.02,.12],[0,-.02,-.24])]]}];
/* SPEED */
const sp=t=>({u:n3([-.08,...fleks(t).slice(1)]),avuc:[0,Math.sin(t*Math.PI/180),Math.max(.05,Math.cos(t*Math.PI/180))],cukur:[0,Math.sin(t*Math.PI/180),Math.cos(t*Math.PI/180)],kapa:.12});
const spH=(R,L)=>({yer:[-.72,0,.36],don:70,egil:[5],bas:[14],R,L});
const spL={hedef:['omuz',-.03,.02,.075],avuc:[.2,0,-1],yon:[.85,.2,.1],kapa:.25,dirsek:[-.4,-.8,.3]};
P.speed=[
 {durus:'ayakta',R:sp(14),hekim:{...spH(null,null),yer:[-.85,0,.2]},kam:K.yan,ok:[]},
 {durus:'ayakta',R:sp(60),kusak:3,hekim:{...spH(null,null),yer:[-.85,0,.2]},kam:K.yan,ok:[['hareket',yay('omuz',fleks(20),fleks(54),.5)]]},
 {durus:'ayakta',R:sp(80),kusak:4,hekim:spH({hedef:['bilek',-.02,.055,-.04],avuc:[0,-1,0],yon:[.75,0,.2],kapa:.35,dirsek:[-.5,-.5,0]},spL),kam:K.yan,ok:[['kuvvet',duz(['bilek',0,.34,.02],[0,-.2,0])],['caba',duz(['bilek',0,-.28,.02],[0,.19,0])]]}].map(p=>({...p,kam:{yer:[-2.5,1.65,1.75],bak:[-.2,1.25,.32],fov:26}}));
/* YERGASON */
const yg=(av)=>({u:n3([-.07,-1,.02]),f:n3([0,0,1]),avuc:av,kapa:.35});
const ygH=R=>({yer:[-.66,0,.74],don:142,egil:[12],bas:[16],L:{hedef:['bilek',-.045,.02,.0],avuc:[1,0,-.1],yon:[.35,.1,-.85],...tut,dirsek:[-.2,-1,.2]},R});
const ygP={hedef:['omuz',-.02,-.01,.07],avuc:[.3,0,-1],yon:[.5,.5,-.2],kapa:.3,dirsek:[-.7,-.5,.2]};
P.yergason=[
 {durus:'otur',R:yg([0,-1,0]),hekim:ygH(null),kam:erK,ok:[]},
 {durus:'otur',R:yg([1,0,0]),hekim:ygH(ygP),kam:erK,ok:[['caba',yay('bilek',[.5,.85,.0],[-.75,.65,.0],.15)],['kuvvet',yay('bilek',[-.7,-.7,.0],[.7,-.7,.0],.15)]]},
 {durus:'otur',R:yg([.1,1,0]),hekim:ygH(ygP),kam:erK,ok:[['patoloji',duz(['omuz',-.02,.32,.12],[0,-.18,-.02])]]}];
/* CROSS ARM */
const ca=a=>({u:n3([Math.sin(a*Math.PI/180),0,Math.cos(a*Math.PI/180)]),f:n3([Math.sin((a+22)*Math.PI/180),.02,Math.cos((a+22)*Math.PI/180)]),avuc:[0,-1,0],kapa:.15});
const caH=(R,L)=>({yer:[-.62,0,-.3],don:36,egil:[8],bas:[12],R,L});
P.cross=[
 {durus:'otur',R:{...ca(-4),f:n3([0,.02,1])},kusak:4,hekim:caH({hedef:['dirsek',-.055,-.02,0],avuc:[1,.3,0],yon:[.2,.2,.9],kapa:.4,dirsek:[-.7,-.7,0]},null),kam:K.on,ok:[['hareket',yay('omuz',fleks(30),fleks(80),.45)]]},
 {durus:'otur',R:ca(32),kusak:4,hekim:caH({hedef:['dirsek',-.055,-.01,.02],avuc:[1,.1,-.4],yon:[.4,.2,.8],kapa:.4,dirsek:[-.7,-.7,0]},{hedef:['omuzSol',.0,.06,-.06],avuc:[0,-.8,.5],yon:[.8,-.1,.3],kapa:.3,dirsek:[0,-.4,-1]}),kam:K.on,ok:[['hareket',yay(['omuz'][0],[-.02,.02,1],[.5,.02,.85],.5)]]},
 {durus:'otur',R:ca(52),kusak:4,hekim:caH({hedef:['dirsek',-.05,0,.04],avuc:[.8,0,-.6],yon:[.6,.2,.6],kapa:.4,dirsek:[-.7,-.7,.2]},{hedef:['omuzSol',.0,.06,-.06],avuc:[0,-.8,.5],yon:[.8,-.1,.3],kapa:.3,dirsek:[0,-.4,-1]}),kam:K.on,ok:[['kuvvet',duz(['dirsek',-.22,.02,.2],[.15,0,-.12])],['patoloji',duz(['omuz',.05,.36,.02],[0,-.22,0])]]}];
/* APPREHENSION / RELOCATION */
const ap=d=>({u:n3([-1,0,.03]),f:n3([0,Math.sin(d*Math.PI/180),Math.cos(d*Math.PI/180)]),avuc:[0,-Math.cos(d*Math.PI/180),Math.sin(d*Math.PI/180)],kapa:.3});
const apH=(L,R,egil=20)=>({yer:[-.92,0,.42],don:150,egil:[egil],bas:[18],L,R});
const apB={hedef:['bilek',-.03,.02,.05],avuc:[0,-.2,-1],yon:[.5,.6,-.1],...tut,dirsek:[-1,-.3,.4]};
const apD={hedef:['dirsek',.02,-.05,.05],avuc:[0,1,-.3],yon:[.5,0,-.6],kapa:.35,dirsek:[0,-.5,.8]};
const yL={u:[.16,-1,.02],avuc:[-1,0,0],cukur:[0,0,1]};
P.app=[0,48,86].map((d,i)=>({durus:'sirtustu',R:ap(d),L:yL,bas:i===2?[-4,14,0]:[0],hekim:apH(apD,apB),kam:K.sirt,ok:i?[['hareket',yay('dirsek',[0,Math.cos((d-40)*Math.PI/180),-Math.sin((d-40)*Math.PI/180)],[0,Math.cos((d-6)*Math.PI/180),-Math.sin((d-6)*Math.PI/180)],.4)]]:[]}));
const omB={hedef:['omuz',-.02,.085,.03],avuc:[0,-1,-.1],yon:[.45,-.1,-.8],kapa:.2,dirsek:[.4,.6,.6]};
P.rel=[
 {...P.app[1],R:ap(62),ok:[['hareket',P.app[1].ok[0][1]]]},
 {durus:'sirtustu',R:ap(62),L:yL,hekim:{...apH(omB,apB,26),yer:[-.8,0,.42]},kam:K.sirt,ok:[['kuvvet',duz(['omuz',-.02,.42,.0],[0,-.26,0])]]},
 {durus:'sirtustu',R:ap(84),L:yL,hekim:{...apH(omB,apB,26),yer:[-.8,0,.42]},kam:K.sirt,ok:[['kuvvet',duz(['omuz',-.02,.42,.0],[0,-.26,0])],['hareket',yay('dirsek',[0,.5,-.86],[0,.14,-.99],.4)]]}];
for(const id of['neer','hawkins','er','yergason','speed','cross','app','rel'])for(const p of P[id])p.hayalet=true;
Object.assign(P,servikalPoz({yay,duz,n3,asagi}));for(const fn of POZ_ISLEV)for(const[id,L]of Object.entries(fn({yay,duz,n3,asagi}))){P[id]=L;for(const p of L){if(p.hekim&&p.hayalet===undefined)p.hayalet=true;if(TAMBEDEN.includes(T[id]?.bolge)&&p.kam&&p.kam.sigdir===undefined&&dikMi(p.kam)<.8)p.kam={...p.kam,sigdir:true}}}
export const POZLAR=P;
