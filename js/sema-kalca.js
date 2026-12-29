// Kalça şema sahneleri ("İçeride ne oluyor?"). viewBox 400×300; yalnız iç içerik döner. Durum değerleri sayıdır (geçişte karıştırılır).
import {R,f,rad,ok,yazi,dalga,zikzak,esc} from './sema-arac.js';
const don=(p,c,a)=>{const r=rad(a),x=p[0]-c[0],y=p[1]-c[1];return[c[0]+x*Math.cos(r)-y*Math.sin(r),c[1]+x*Math.sin(r)+y*Math.cos(r)]};
const yon=(a,L)=>[Math.cos(rad(a))*L,Math.sin(rad(a))*L];
const ek=(p,v)=>[p[0]+v[0],p[1]+v[1]];
const M=p=>`${f(p[0])} ${f(p[1])}`;
const kemik=`fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"`;

export const SAHNE={
// Önden şematik kalça: a = femurun dönme açısı (+ boyun ön-üst kenara döner: FADIR, scour; − dışa açılır: FABER),
// sik = labrum sıkışması, kap = ön kapsül gerilimi, bas = femur boyunca eksenel yük, sup = yay boyunca süpürme, rot = yuvarlama, kuv = dirençli kasılma
kalca_eklem({a=0,sik=0,kap=0,bas=0,sup=0,rot=0,kuv=0}){
 const C=[180,130],L1=[134.9,146.4],L2=[221.6,154],fi=115;
 // nn: boyna dik birim vektör
 const nn=[.906,.423],T=ek(C,yon(fi,75)),cU=[C[0]-nn[0]*18,C[1]-nn[1]*18],tU=[T[0]-nn[0]*18,T[1]-nn[1]*18],tA=[T[0]+nn[0]*18,T[1]+nn[1]*18],cA=[C[0]+nn[0]*18,C[1]+nn[1]*18];
 const kam=ek(C,yon(130,41)),kapsulL=don(ek(tU,yon(fi,-8)),C,a),kapsulM=don(ek(tA,yon(fi,-10)),C,a);
 const lc=sik>.5?R.pato:R.disk,kc=kap>.6?R.pato:R.soluk,eksen=a+fi;
 const basOk=bas>.3?ok(...ek(C,yon(eksen,128)),...ek(C,yon(eksen,62)),R.kuvvet,4):'';
 const supOk=sup>.3?`<path d="M81.3 165.9A105 105 0 0 0 144.1 228.7" stroke="${R.hareket}" stroke-width="3" fill="none" stroke-dasharray="6 5"/>${ok(130,224,146,229,R.hareket,3)}`:'';
 const ilio=kuv>.3?`<path data-v="iliopsoas" d="M300 40Q246 120 ${M(don(ek(tA,[4,-2]),C,a))}" stroke="${kuv>.6?R.pato:R.kas}" stroke-width="${f(5+kuv*3)}" fill="none" stroke-linecap="round"/>${ok(70,34,70,84,R.kuvvet,4)}${yazi(70,24,'Direnç',{a:'middle',c:R.kuvvet})}${yazi(392,36,'İliopsoas',{a:'end',c:R.kas})}`:'';
 const rotG=rot>.3?`<g transform="rotate(25 ${M(ek(C,yon(fi,48)))})"><ellipse cx="${f(ek(C,yon(fi,48))[0])}" cy="${f(ek(C,yon(fi,48))[1])}" rx="34" ry="10" fill="none" stroke="${R.hareket}" stroke-width="3" stroke-dasharray="5 4"/>${ok(ek(C,yon(fi,48))[0]-12,ek(C,yon(fi,48))[1]+10,ek(C,yon(fi,48))[0]+14,ek(C,yon(fi,48))[1]+9,R.hareket,3)}</g>`:'';
 return`<path data-v="asetabulum" d="M120 40H300L320 150Q280 190 228 166L${M(L2)}A48 48 0 1 0 ${M(L1)}L120 140Z" ${kemik}/>
 <path data-v="asetabulum" d="M${M(L1)}A48 48 0 1 1 ${M(L2)}" stroke="${R.disk}" stroke-width="5" fill="none"/>
 <g transform="rotate(${f(a)} ${C[0]} ${C[1]})"><g data-v="femurbas">
 <path d="M130 200L172 205L168 285L132 285Z" ${kemik}/>
 <path d="M${M(cU)}L${M(tU)}L${M(tA)}L${M(cA)}Z" ${kemik}/>
 <circle cx="${f(T[0]-nn[0]*22)}" cy="${f(T[1]-nn[1]*22)}" r="20" ${kemik}/>
 <circle cx="${C[0]}" cy="${C[1]}" r="40" ${kemik}/></g>
 <ellipse data-v="kam" cx="${f(kam[0])}" cy="${f(kam[1])}" rx="9" ry="6" transform="rotate(40 ${M(kam)})" fill="${sik>.5?R.pato:R.kemikC}" opacity=".85"/>
 ${rotG}</g>
 ${yazi(180,134,'Femur başı',{a:'middle',b:12,c:R.kemikC,k:1})}
 <path data-v="kapsul" d="M${M(L1)}L${M(kapsulL)}M${M(L2)}L${M(kapsulM)}" stroke="${kc}" stroke-width="${f(2.5+kap*3)}" stroke-dasharray="6 4" fill="none"/>
 <path data-v="labrum" d="M${M(L1)}l-13-3l7 15z" fill="${lc}" stroke="${R.soluk}" stroke-width="1.5"/>
 <path data-v="labrum" d="M${M(L2)}l13 1l-8 13z" fill="${R.disk}" stroke="${R.soluk}" stroke-width="1.5"/>
 ${sik>.5?`<circle cx="${L1[0]}" cy="${L1[1]}" r="${f(8+sik*8)}" fill="${R.pato}" opacity=".3"/>`:''}
 ${basOk}${supOk}${ilio}
 ${yazi(392,66,'Pelvis',{a:'end',c:R.kemikC})}${yazi(392,104,'Asetabulum',{a:'end',c:R.soluk})}${yazi(112,120,'Labrum',{a:'end',c:sik>.5?R.pato:R.soluk})}${yazi(236,208,'Kapsül',{c:kc})}
 ${yazi(20,290,'Önden şema, sağ kalça',{b:12,c:R.soluk})}`},

// Yandan bacak: kf = kalça fleksiyonu (°; 0 = sedyeye paralel), dz = diz fleksiyonu (°), kars = karşı diz göğüste (0/1),
// gi / gr = iliopsoas / rektus femoris gerilimi (0–1), yuz = yüzüstü (0/1), kk = kalçanın sedyeden kalkması (px)
kalca_yan({kf=0,dz=90,kars=0,gi=0,gr=0,yuz=0,kk=0}){
 const pr=yuz>.5;let H,K,F,ta,sa,on;
 if(!pr){H=[250,158];ta=-kf;K=ek(H,yon(ta,110));sa=ta+dz;F=ek(K,yon(sa,100));on=a=>[Math.sin(rad(a)),-Math.cos(rad(a))]}
 else{H=[200,150-kk];K=[310,150];ta=Math.atan2(K[1]-H[1],K[0]-H[0])*180/Math.PI;sa=ta-dz;F=ek(K,yon(sa,100));on=a=>[-Math.sin(rad(a)),Math.cos(rad(a))]}
 const oT=on(ta),oS=on(sa),Lt=ek(ek(H,yon(ta,26)),[oT[0]*4,oT[1]*4]),Lp=pr?[150,152-kk*.5]:[200,140];
 const ilio=[Lp,[H[0]-6+oT[0]*18,H[1]+oT[1]*18],Lt];
 const aiis=[H[0]+oT[0]*16-4,H[1]+oT[1]*16],dizOn=ek(ek(K,[oT[0]*12,oT[1]*12]),yon(ta,4)),tt=ek(ek(K,yon(sa,16)),[oS[0]*9,oS[1]*9]);
 const rek=[aiis,ek(ek(H,yon(ta,55)),[oT[0]*14,oT[1]*14]),dizOn,tt];
 const ic=gi>.7?R.pato:R.kas,rc=gr>.7?R.pato:R.kas;
 const kars2=!pr&&kars>.3?(()=>{const K2=ek(H,yon(-140,100)),F2=ek(K2,yon(-10,80));return`<path d="M${M(H)}L${M(K2)}L${M(F2)}" stroke="${R.soluk}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".55"/>${ok(K2[0]-26,K2[1]+30,K2[0]-8,K2[1]+8,R.kuvvet,3)}`})():'';
 const masa=pr?`<rect x="20" y="168" width="372" height="12" rx="4" fill="#cfd8d3"/>`:`<rect x="20" y="170" width="242" height="12" rx="4" fill="#cfd8d3"/>`;
 const govde=pr?`<rect x="40" y="${f(130-kk*.4)}" width="170" height="36" rx="16" fill="#dfe7e0" stroke="${R.soluk}" stroke-width="2"/>`:`<rect x="40" y="128" width="200" height="40" rx="18" fill="#dfe7e0" stroke="${R.soluk}" stroke-width="2"/>`;
 const bulgu=!pr&&kf>8?`${yazi(392,250,'Uyluk sedyeye inmiyor',{a:'end',c:R.pato})}`:pr&&kk>6?`${yazi(40,104,'Kalça kalkıyor',{c:R.pato,k:1})}${ok(H[0],H[1]-14,H[0],H[1]-40,R.pato,3)}`:'';
 return`${masa}${govde}${kars2}
 <ellipse data-v="pelvis" cx="${f(H[0]-14)}" cy="${f(H[1]-6)}" rx="30" ry="18" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>
 <path data-v="femur" d="M${M(H)}L${M(K)}" stroke="${R.kemikC}" stroke-width="11" stroke-linecap="round"/><path d="M${M(H)}L${M(K)}" stroke="${R.kemik}" stroke-width="6" stroke-linecap="round"/>
 <path data-v="tibia" d="M${M(K)}L${M(F)}" stroke="${R.kemikC}" stroke-width="10" stroke-linecap="round"/><path d="M${M(K)}L${M(F)}" stroke="${R.kemik}" stroke-width="5" stroke-linecap="round"/>
 <circle cx="${f(K[0])}" cy="${f(K[1])}" r="9" ${kemik}/>
 <path data-v="iliopsoas" d="M${M(ilio[0])}Q${M(ilio[1])} ${M(ilio[2])}" stroke="${ic}" stroke-width="${pr?4:6}" fill="none" stroke-linecap="round" opacity="${pr?.45:1}"/>
 <path data-v="rektus" d="${dalga(rek,Math.min(1,gr+.2),4,6)}" stroke="${rc}" stroke-width="5" fill="none" stroke-linecap="round"/>
 ${pr&&dz>40?ok(F[0]+24,F[1]-10,F[0]+8,F[1]+6,R.kuvvet,3):''}
 ${bulgu}
 ${yazi(150,118,'İliopsoas',{a:'end',c:pr?R.soluk:ic})}${yazi(392,100,'Rektus femoris',{a:'end',c:rc})}
 ${yazi(20,290,pr?'Yandan, sağ bacak (yüzüstü)':'Yandan, sağ bacak (sırtüstü, sedye ucunda)',{b:12,c:R.soluk})}`},

// Pelvis ve abdüktörler. yat=0: arkadan ayakta (Trendelenburg) — tilt = karşı pelvis düşmesi (°), tek = tek ayak (0/1), gm = gluteus medius gücü (0–1)
// yat=1: arkadan yan yatış (Ober) — add = üst uyluğun yatayla açısı (° ; − yukarıda), g = iliotibial bant gerilimi; pat = pozitif bulgu (0/1)
kalca_on({yat=0,tilt=0,tek=0,gm=1,add=0,g=0,pat=0}){
 if(yat<.5){
  const Rh=[250,120],Lh0=[150,120],Lh=don(Lh0,Rh,-tilt),lean=pat>.5?tilt*1.5:0;
  const K2=ek(Lh,[-4,100-20*tek]),F2=ek(K2,[0,70-45*tek]);
  const gc=gm<.5?R.pato:R.kas;
  return`<path d="M170 72L${f(166+lean)} 8L${f(236+lean)} 8L232 72Z" fill="#dfe7e0" stroke="${R.soluk}" stroke-width="2"/>
  <path d="M60 292H340" stroke="${R.soluk}" stroke-width="2"/>
  <g transform="rotate(${f(-tilt)} ${Rh[0]} ${Rh[1]})"><path data-v="pelvis" d="M130 80Q200 60 270 80L280 110Q250 135 200 125Q150 135 120 110Z" ${kemik}/>
  <path data-v="gmed" d="M236 78Q290 78 283 132" stroke="${gc}" stroke-width="${f(5+5*gm)}" fill="none" stroke-linecap="round" opacity=".9"/></g>
  <path data-v="femur" d="M${M(Rh)}L262 220L262 288" stroke="${R.kemikC}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="280" cy="135" r="11" ${kemik}/>
  <path d="M${M(Lh)}L${M(K2)}L${M(F2)}" stroke="${R.soluk}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>
  ${pat>.5?`${yazi(20,40,'Karşı taraf düşer',{c:R.pato,k:1})}${ok(104,60,104,108,R.pato,3)}`:''}
  ${yazi(392,60,'Gluteus medius',{a:'end',c:gc})}${yazi(392,240,'Duruş bacağı',{a:'end',c:R.soluk})}
  ${yazi(20,290,tek>.5?'Arkadan, sağ bacak üstünde':'Arkadan, iki ayak üstünde',{b:12,c:R.soluk})}`}
 const Rh=[110,130],K=ek(Rh,yon(add,150)),oT=[Math.sin(rad(add)),-Math.cos(rad(add))],K2=[205,232];
 const bant=[[96,112],ek(ek(Rh,yon(add,60)),[oT[0]*14,oT[1]*14]),ek(K,[oT[0]*12,oT[1]*12])];
 const bc=pat>.5||g>.9?R.pato:R.disk;
 return`<rect x="20" y="250" width="360" height="12" rx="4" fill="#cfd8d3"/>
 <rect data-v="pelvis" x="62" y="110" width="66" height="130" rx="24" ${kemik}/>
 <path d="M110 222L${M(K2)}L${K2[0]+60} 244" stroke="${R.soluk}" stroke-width="11" fill="none" stroke-linecap="round" opacity=".6"/>
 <path d="M${M(Rh)}H300" stroke="${R.soluk}" stroke-width="1.5" stroke-dasharray="5 5"/>${yazi(392,134,'Yatay',{a:'end',c:R.soluk})}
 <path data-v="femur" d="M${M(Rh)}L${M(K)}" stroke="${R.kemikC}" stroke-width="12" stroke-linecap="round"/><path d="M${M(Rh)}L${M(K)}" stroke="${R.kemik}" stroke-width="7" stroke-linecap="round"/>
 <circle cx="${f(K[0])}" cy="${f(K[1])}" r="9" ${kemik}/><path d="M${M(K)}l0 22" stroke="${R.kemikC}" stroke-width="10" stroke-linecap="round"/>
 <path data-v="itb" d="${dalga(bant,Math.min(1,g+.1),4,7)}" stroke="${bc}" stroke-width="5" fill="none" stroke-linecap="round"/>
 ${ok(95,52,95,102,R.kuvvet,4)}${yazi(95,42,'Sabitle',{a:'middle',c:R.kuvvet})}
 ${pat>.5?yazi(392,40,'Uyluk havada kalır',{a:'end',c:R.pato,k:1}):''}
 ${yazi(392,190,'İliotibial bant',{a:'end',c:bc})}
 ${yazi(20,290,'Arkadan, sol yan yatış, sağ bacak üstte',{b:12,c:R.soluk})}`},

// Yukarıdan femur (yüzüstü, diz 90°): ir = kalça iç rotasyonu (°), ant = anteversiyon (°), tp = trokanter belirginliği (0–1), olc = açı ölçümü gösterilsin (0/1)
kalca_ust({ir=0,tp=0,olc=0,ant=15}){
 const O=[200,150],bas=ek(O,yon(180-ant,92)),tr=ek(O,yon(-ant,46)),tc=tp>.8?R.hareket:R.kemikC;
 const acik=olc>.5?(()=>{const p=ek(O,yon(-90-0,80)),q=ek(O,yon(-90+ir,80));return`<path data-v="aci" d="M${M(p)}A80 80 0 0 1 ${M(q)}" stroke="${R.hareket}" stroke-width="3" fill="none"/>${yazi(232,92,`${Math.round(ir)}°`,{c:R.hareket,b:15,k:1})}`})():'';
 return`<path d="M40 262H360" stroke="${R.soluk}" stroke-width="3"/>${yazi(392,254,'Masa',{a:'end',c:R.soluk})}
 <path d="M200 150V30" stroke="${R.soluk}" stroke-width="1.5" stroke-dasharray="5 5"/>
 <g transform="rotate(${f(ir)} ${O[0]} ${O[1]})">
 <rect data-v="kondil" x="120" y="137" width="160" height="26" rx="13" fill="none" stroke="${R.kemikC}" stroke-width="2.5" stroke-dasharray="6 4"/>
 <path d="M200 150V44" stroke="${R.soluk}" stroke-width="8" stroke-linecap="round" opacity=".5"/>
 <path data-v="boyun" d="M${M(O)}L${M(bas)}" stroke="${R.kemikC}" stroke-width="26" stroke-linecap="round"/><path d="M${M(O)}L${M(bas)}" stroke="${R.kemik}" stroke-width="20" stroke-linecap="round"/>
 <circle cx="${f(bas[0])}" cy="${f(bas[1])}" r="24" ${kemik}/>
 <circle cx="${O[0]}" cy="${O[1]}" r="22" ${kemik}/>
 <circle data-v="trokanter" cx="${f(tr[0])}" cy="${f(tr[1])}" r="${f(14+tp*3)}" fill="${R.kemik}" stroke="${tc}" stroke-width="${f(2.5+tp*3)}"/></g>
 ${acik}
 ${tp>.8?ok(330,f(don(tr,O,ir)[1]),f(don(tr,O,ir)[0]+24),f(don(tr,O,ir)[1]),R.hareket,3):''}
 ${yazi(20,222,'Femur boynu',{c:R.kemikC})}${yazi(392,104,'Büyük trokanter',{a:'end',c:tc})}${yazi(392,206,'Kondil ekseni',{a:'end',c:R.kemikC})}${yazi(190,40,'Tibia',{a:'end',c:R.soluk})}
 ${yazi(20,290,'Yukarıdan, sağ femur (yüzüstü, diz 90°)',{b:12,c:R.soluk})}`}
};
