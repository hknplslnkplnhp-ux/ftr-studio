// Lomber bölge "İçeride ne oluyor?" sahneleri (docs/BOLGE-REHBERI.md). Durumlar data/testler-lomber.js DURUM'dadır.
// Her sahne viewBox 400×300 içeriğini döndürür; vurgulanabilir parçalar data-v ile işaretlidir.
import {R,f,rad,ok,yazi,dalga,zikzak,esc} from './sema-arac.js';
const ACIK='#dfe7e0',KORD='#f3d28a';
const yon=(d)=>[Math.cos(rad(d)),Math.sin(rad(d))];
const ileri=(P,d,L)=>{const[c,s]=yon(d);return[P[0]+c*L,P[1]+s*L]};
// kontur çizgili uzuv (kapsül)
const uzuv=(pts,w=16,v='')=>{const d='M'+pts.map(q=>f(q[0])+' '+f(q[1])).join('L');return`<g ${v?`data-v="${v}"`:''} fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${R.soluk}" stroke-width="${w+3}"/><path d="${d}" stroke="${ACIK}" stroke-width="${w}"/></g>`};
// iki nokta arasını, d açısının -90° yanına kaydırılmış (arka ya da yüzüstüde ön yüz) sinir izi için ara noktalar
const yan=(P,d,o)=>ileri(P,d-90,o);

export const SAHNE={
// Sinir kökü (üstten kesit) + yandan figür ve sinir yolu.
// ua: uyluk yükselme açısı (°), diz: diz fleksiyonu (°), dors: dorsifleksiyon (0-1), g: gerilim (0-1),
// dur: 0 sırtüstü, 1 oturur, 2 yüzüstü; cok: gövde çökmesi (0-1); bas: boyun fleksiyonu (0-1);
// karsi: sağlam bacak kaldırılıyor (0/1); fem: femoral sinir (0/1); ust: üst lomber kök etiketi (0/1); fitik: fıtık çizilsin (0/1)
lomber_kok({ua=0,diz=0,dors=0,g=0,dur=0,cok=0,bas=0,karsi=0,fem=0,ust=0,fitik=1}){
 const c=g>.75?R.pato:R.sinir,dx=karsi*9,cek=g*(karsi>.5?-5:6);
 // --- üstten kesit (sol üst)
 const kes=`<g>${yazi(20,24,ust>.5?'Üstten kesit, L3–L4 düzeyi':'Üstten kesit, L5–S1 düzeyi',{b:11,c:R.soluk})}
 <ellipse data-v="disk" cx="96" cy="58" rx="50" ry="22" fill="${R.disk}" stroke="#4f7f95" stroke-width="2"/>${yazi(96,62,'Disk',{a:'middle',b:11,c:'#2f5f75'})}
 <path data-v="omur" d="M58 80Q48 124 96 134Q144 124 134 80" stroke="${R.kemikC}" stroke-width="7" fill="none" stroke-linecap="round"/>
 ${fitik>.5?`<ellipse data-v="fitik" cx="70" cy="84" rx="11" ry="8" fill="${R.pato}" opacity="${f(.6+.4*g)}"/>`:''}
 <circle data-v="dura" cx="${f(96+dx)}" cy="102" r="17" fill="${KORD}" stroke="${R.sinirC}" stroke-width="2"/>${yazi(f(96+dx),106,'Dura',{a:'middle',b:10,c:R.sinirC})}
 <path data-v="kok" d="M${f(80+dx)} 98Q${f(64+cek+dx*.5)} ${f(94-g*3)} 42 90L20 96" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>
 <path d="M${f(112+dx)} 98Q130 94 150 90L172 96" stroke="${R.sinir}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
 ${yazi(20,118,'Kök',{b:11,c:R.sinirC})}${fitik>.5?`<path d="M58 132L68 92" stroke="${R.pato}" stroke-width="1.5" stroke-dasharray="3 3"/>${yazi(50,146,'Fıtık (ağrılı taraf)',{b:11,c:R.pato})}`:''}</g>`;
 // --- gerilim göstergesi (sağ üst)
 const gs=`<g>${yazi(228,29,'Gerilim',{a:'end',b:12,c:R.soluk})}<rect x="232" y="18" width="160" height="14" rx="7" fill="#fff" stroke="${R.soluk}"/><rect x="232" y="18" width="${f(160*Math.max(.02,g))}" height="14" rx="7" fill="${c}"/></g>`;
 // --- figür
 let H,govde,on=[],kok0;const L1=74,L2=70;
 if(dur===1||dur>.5&&dur<1.5){H=[270,196];const t=cok*32,S=[H[0]-92*Math.sin(rad(t)),H[1]-92*Math.cos(rad(t))],b=t+bas*48,B=[S[0]-21*Math.sin(rad(b)),S[1]-21*Math.cos(rad(b))];
  govde=uzuv([H,S],20,'govde')+`<circle data-v="govde" cx="${f(B[0])}" cy="${f(B[1])}" r="13" fill="${ACIK}" stroke="${R.soluk}" stroke-width="2"/>`+`<path d="M232 206h96M244 206v62M316 206v62" stroke="${R.soluk}" stroke-width="5" stroke-linecap="round"/>`;
  const pr=[Math.cos(rad(t)),-Math.sin(rad(t))],M=[(S[0]+B[0])/2,(S[1]+B[1])/2],pb=[Math.cos(rad(b)),-Math.sin(rad(b))];
  on=[[M[0]+8*pb[0],M[1]+8*pb[1]],[S[0]+12*pr[0],S[1]+12*pr[1]]];kok0=[H[0]+13*pr[0]-30*Math.sin(rad(t)),H[1]+13*pr[1]-30*Math.cos(rad(t))];
 }else{H=[268,226];const S=[364,226];
  govde=`<path d="M190 240H392" stroke="${R.soluk}" stroke-width="3"/>`+uzuv([H,S],20,'govde')+`<circle data-v="govde" cx="380" cy="222" r="12" fill="${ACIK}" stroke="${R.soluk}" stroke-width="2"/><circle cx="380" cy="${dur>1.5?233:211}" r="2.5" fill="${R.soluk}"/>`;
  on=[[S[0]-4,S[1]+9]];kok0=[H[0]+30,H[1]+9];}
 const otur=dur>.5&&dur<1.5,yuz=dur>1.5;
 const bacak=(u,dz,dr)=>{const tT=180+u,K=ileri(H,tT,L1),tS=yuz?tT+dz:tT-dz,A=ileri(K,tS,L2),tF=yuz?tS-90:tS+90+25*dr,F=ileri(A,tF,18);return{tT,K,tS,A,F}};
 const B1=bacak(karsi>.5?0:ua,karsi>.5?0:diz,karsi>.5?0:dors),B2=karsi>.5?bacak(ua,diz,dors):null;
 const ciz=(b,v,soluk)=>`<g ${soluk?'opacity=".55"':''}>${uzuv([H,b.K,b.A],15,v)}${uzuv([b.A,b.F],9,v)}</g>`;
 // sinir yolu: belden kalçaya, uyluk ve bacak boyunca (arka yüz; yüzüstünde ön yüz)
 const o=9;
 const yol=fem>.5?[kok0,yan(H,B1.tT,o),yan(B1.K,B1.tT,o),ileri(yan(B1.K,B1.tS,o),B1.tS,L2*.3)]:[kok0,yan(H,B1.tT,o),yan(B1.K,B1.tT,o),yan(B1.K,B1.tS,o),yan(B1.A,B1.tS,o)];
 const yolT=yol.filter((q,i)=>!i||Math.hypot(q[0]-yol[i-1][0],q[1]-yol[i-1][1])>1);
 const sinir=`<path data-v="${fem>.5?'femoral_sinir':'siyatik'}" d="${dalga(yolT,Math.min(1,.15+g),5,6)}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 const dura=`<path data-v="dura" d="M${on.map(q=>f(q[0])+' '+f(q[1])).join('L')}L${f(kok0[0])} ${f(kok0[1])}" stroke="${otur?c:R.sinirC}" stroke-width="${otur?4:2}" fill="none" stroke-dasharray="${otur?'none':'4 4'}" stroke-linecap="round"/>`;
 let lbl='';
 if(karsi>.5)lbl=(ua>20?yazi(392,56,'Sağlam bacak kalkar',{a:'end',b:11,c:R.soluk}):'')+yazi(392,262,'Ağrılı bacakta tanıdık ağrı?',{a:'end',b:12,c:g>.75?R.pato:R.sinirC});
 else if(otur)lbl=yazi(392,286,'Dura ve siyatik sinir',{a:'end',b:12,c:R.sinirC})+(bas>.5?yazi(392,56,'Baş öne',{a:'end',b:11,c:R.hareket}):'');
 else lbl=yazi(214,262,fem>.5?'Femoral sinir (uyluk önü)':'Siyatik sinir (bacak arkası)',{b:12,c:R.sinirC});
 const kok=(g>.75?`<g stroke="${R.pato}" stroke-width="2.5" fill="none">${[0,1,2].map(i=>`<path d="${zikzak(f((fem>.5?B1.K:B1.A)[0]-14+i*12),f((fem>.5?B1.K:B1.A)[1]+16),f((fem>.5?B1.K:B1.A)[1]+36),4)}"/>`).join('')}</g>`:'');
 const ozet=dur>1.5?'Yandan, yüzüstü':otur?'Yandan, oturur':'Yandan, sırtüstü';
 return kes+gs+govde+(karsi>.5?ciz(B2,'bacak',true):'')+ciz(B1,'bacak',false)+dura+sinir+kok+lbl+yazi(20,290,ozet,{b:12,c:R.soluk})},

// Yandan üç lomber omur ve sakrum (ön solda, arka sağda).
// pa: diken çıkıntısına arka-ön bası (0-1), kay: segmentin öne kayması (0-1), kas: multifidus kasılması (0-1), agri: segment ağrısı (0-1),
// ext: ekstansiyon + aynı yana eğilme/dönme (0-1), fagri: faset ağrısı (0-1), kokagri: kök ağrısı (0-1), sev: bası verilen omur (0 = L3, 1 = L4, 2 = L5), goster: kas durumu yazısı
lomber_segment({pa=0,kay=0,kas=0,agri=0,ext=0,fagri=0,kokagri=0,sev=1,goster=0}){
 const Y=[30,96,162],ad=['L3','L4','L5'];
 const kayma=i=>(1-Math.min(1,Math.abs(i-sev)))*(pa*5+kay*11);
 const omur=(i)=>{const y=Y[i],x=-kayma(i);return`<g transform="translate(${f(x)} 0)"><g data-v="omur"><rect x="90" y="${y}" width="100" height="46" rx="10" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>${yazi(140,y+29,ad[i],{a:'middle',b:15,k:1,c:R.kemikC})}<path d="M190 ${y+8}h30l10 12v14l-10 10h-30" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/></g>
  <path data-v="diken" d="M226 ${y+12}L294 ${y+24}q6 4 0 12L226 ${y+38}z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/></g>`};
 const disk=(y,i)=>`<path data-v="disk" d="M92 ${y}h96c6 3 6 13 0 16h-96c-6-3-6-13 0-16z" fill="${R.disk}" stroke="#4f7f95" stroke-width="2"/>`;
 // ekstansiyon: L3 ve L4, L5 arka üst köşesi çevresinde geriye döner
 const a1=ext*7,a2=ext*4;
 const fasetR=(y)=>`<circle data-v="faset" cx="232" cy="${y}" r="${f(6+fagri*2)}" fill="${fagri>.5?R.pato:R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>`;
 const foramen=(y,h)=>`<ellipse data-v="foramen" cx="206" cy="${y}" rx="11" ry="${f(h)}" fill="#fff" stroke="${R.soluk}" stroke-dasharray="3 3"/>`;
 const kokc=kokagri>.5?R.pato:R.sinir;
 const ust=`<g transform="rotate(${f(a1)} 220 162)"><g transform="rotate(${f(a2)} 220 96)">${omur(0)}${disk(78,0)}${foramen(87,f(9-ext*3))}${fasetR(86)}</g>${omur(1)}</g>`;
 const alt=`${disk(144,1)}${omur(2)}${disk(210,2)}<path data-v="omur" d="M96 226h90l24 8-8 46H116z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>${yazi(150,258,'Sakrum',{a:'middle',b:13,k:1,c:R.kemikC})}`;
 const orta=`${foramen(153,9-ext*4)}<ellipse data-v="kok" cx="206" cy="153" rx="${f(5)}" ry="${f(Math.max(3,6-ext*2))}" fill="${kokc}" stroke="${R.sinirC}" stroke-width="1.5"/>${fasetR(152)}${yazi(252,158,'Faset',{b:11,c:R.kemikC})}`;
 const kasW=8+kas*10;
 const kasP=`<path data-v="multifidus" d="M238 22Q266 130 238 238" stroke="${R.kas}" stroke-width="${f(kasW*3)}" fill="none" stroke-linecap="round" opacity="${f(.22+.38*kas)}"/>${yazi(250,258,'Multifidus',{b:12,c:R.kas})}`;
 const ys=Y[Math.round(Math.min(2,Math.max(0,sev)))]+30;
 const kuv=pa>0?`<g opacity="${f(pa)}">${ok(392,ys,306,ys)}${yazi(392,ys-14,'Arkadan öne bası',{a:'end',b:11,c:R.kuvvet})}</g>`:'';
 const ag=agri>0?`<g data-v="agri" opacity="${f(agri)}" stroke="${R.pato}" stroke-width="3" fill="none">${[0,1,2].map(i=>`<path d="${zikzak(40+i*14,ys-18,ys+12,4)}"/>`).join('')}</g>${yazi(20,ys+52,'Tanıdık ağrı',{b:11,c:R.pato})}`:'';
 const fag=fagri>.5?`<g data-v="agri" opacity="${f(fagri)}">${yazi(392,284,'Faset sıkışır',{a:'end',b:12,c:R.pato,k:1})}</g>`:'';
 const kag=kokagri>.5?yazi(392,24,'Kök: bacağa yayılım',{a:'end',b:11,c:R.pato}):'';
 const durum=goster>.5?yazi(392,284,kas>.5?'Kaslar kasılı, segment korunuyor':'Kaslar gevşek',{a:'end',b:12,c:kas>.5?R.kas:R.soluk}):'';
 const ex=ext>.1?ok(42,86,f(42-ext*6),f(116+ext*4),R.hareket,3)+yazi(20,60,'Geriye ve',{b:11,c:R.hareket})+yazi(20,74,'yana eğilme',{b:11,c:R.hareket}):'';
 return kasP+ust+alt+orta+kuv+ag+fag+kag+durum+ex+yazi(80,154,'Disk',{a:'end',b:11,c:'#2f5f75'})+yazi(300,f(82+ext*18),'Diken',{b:11,c:R.kemikC})+yazi(20,290,'Yandan, ön solda',{b:12,c:R.soluk})},

// Yandan ayakta duran gövde: Schober işaretleri. fl: öne eğilme (0-1), m1/m2: işaretler (0/1), olc: ölçüm sonucu (0/1)
lomber_schober({fl=0,m1=0,m2=0,olc=0}){
 const H=[200,180],a1=fl*60,a2=fl*95,uz=1+fl*.33,Lb=80*uz;
 const T=[H[0]-Lb*Math.sin(rad(a1)),H[1]-Lb*Math.cos(rad(a1))],C=[T[0]-60*Math.sin(rad(a2)),T[1]-60*Math.cos(rad(a2))],B=[C[0]-20*Math.sin(rad(a2)),C[1]-20*Math.cos(rad(a2))];
 // arka cilt çizgisi: gövde ekseninin 14 px arkası (sağ)
 const nA=a=>[Math.cos(rad(a)),-Math.sin(rad(a))]; // eksene dik, arka yöne
 const S0=[H[0]+14*nA(a1)[0],H[1]+14*nA(a1)[1]],T0=[T[0]+14*nA(a1)[0],T[1]+14*nA(a1)[1]];
 const pt=t=>[S0[0]+(T0[0]-S0[0])*t,S0[1]+(T0[1]-S0[1])*t];
 const m2t=60*uz/Lb,M1=pt(0),M2=pt(m2t),mid=pt(m2t/2);
 const cm=Math.round(15+5*fl);
 const govde=uzuv([[H[0],282],H],18)+uzuv([H,T,C],24,'govde')+`<circle data-v="govde" cx="${f(B[0])}" cy="${f(B[1])}" r="12" fill="${ACIK}" stroke="${R.soluk}" stroke-width="2"/>`+uzuv([C,[C[0]-4,C[1]+58]],9);
 const omurlar=`<g data-v="omur">${[.15,.35,.55,.75,.95].map(t=>{const P=[H[0]+(T[0]-H[0])*t,H[1]+(T[1]-H[1])*t];return`<rect x="${f(P[0]-6)}" y="${f(P[1]-5)}" width="12" height="10" rx="3" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="1.5" transform="rotate(${f(-a1)} ${f(P[0])} ${f(P[1])})"/>`}).join('')}</g>`;
 const cilt=`<path data-v="cilt" d="M${f(S0[0])} ${f(S0[1])}L${f(T0[0])} ${f(T0[1])}" stroke="${R.kas}" stroke-width="2.5" stroke-dasharray="${fl>.3?'none':'5 4'}"/>`;
 const isaret=(m1?`<circle data-v="isaret" cx="${f(M1[0])}" cy="${f(M1[1])}" r="5" fill="${R.hareket}"/>`:'')+(m2?`<circle data-v="isaret" cx="${f(M2[0])}" cy="${f(M2[1])}" r="5" fill="${R.hareket}"/><path d="M${f(M1[0])} ${f(M1[1])}L${f(M2[0])} ${f(M2[1])}" stroke="${R.hareket}" stroke-width="2" stroke-dasharray="2 3"/>`:'');
 const L=m2?yazi(f(Math.min(372,mid[0]+22)),f(mid[1]+4),cm+' cm',{b:14,k:1,c:R.hareket}):'';
 const sonuc=olc?yazi(392,30,'15 cm → '+cm+' cm',{a:'end',b:15,k:1,c:R.hareket})+yazi(392,50,'Fark = bel fleksiyonu',{a:'end',b:12,c:R.soluk}):'';
 const etik=m1?yazi(392,268,'Alt işaret: PSIS hizası',{a:'end',b:11,c:R.soluk}):'';
 return `<path d="M150 284H300" stroke="${R.soluk}" stroke-width="3"/>`+govde+omurlar+cilt+isaret+L+sonuc+etik+yazi(20,290,'Yandan, sağ',{b:12,c:R.soluk})},

// Arkadan ağrı haritası + yüzüstü ekstansiyon tekrarı. dist: ağrının uzaklığı (0 = yalnız bel, 1 = baldır), ekst: tekrar figürü (0-1), cevap: sonuç yazısı (0/1)
lomber_harita({dist=1,ekst=0,cevap=0}){
 const body=`<g data-v="govde" fill="${ACIK}" stroke="${R.soluk}" stroke-width="2"><circle cx="120" cy="36" r="16"/><path d="M94 56h52l6 98H88z"/><path d="M90 152l4 126h18l6-110 6 110h18l4-126z"/></g>`;
 const P=[[128,128],[132,162],[134,208],[134,256]],seg=[];let top=0;for(let i=0;i<3;i++){const l=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]);seg.push(l);top+=l}
 let kalan=dist*top;const yol=[P[0]];for(let i=0;i<3&&kalan>0;i++){const t=Math.min(1,kalan/seg[i]);yol.push([P[i][0]+(P[i+1][0]-P[i][0])*t,P[i][1]+(P[i+1][1]-P[i][1])*t]);kalan-=seg[i]}
 const agri=`<g data-v="agri"><ellipse cx="122" cy="128" rx="16" ry="9" fill="${R.pato}" opacity=".75"/>${yol.length>1?`<path d="M${yol.map(q=>f(q[0])+' '+f(q[1])).join('L')}" stroke="${R.pato}" stroke-width="12" opacity=".6" fill="none" stroke-linecap="round"/>`:''}</g>`;
 const bacak=`<path data-v="bacak" d="M130 168v104" stroke="${R.soluk}" stroke-width="1" stroke-dasharray="2 4"/>`;
 const etik=[['Bel',132],['Kalça',166],['Uyluk',210],['Baldır',258]].map(([t,yy])=>yazi(20,yy,t,{b:12,c:R.soluk})).join('');
 // yüzüstü figür (sağ): pelvis sabit, gövde kalkar
 const a=ekst*28,Pv=[318,214],S=[Pv[0]-78*Math.cos(rad(a)),Pv[1]-78*Math.sin(rad(a))],Bh=[S[0]-15*Math.cos(rad(a)),S[1]-15*Math.sin(rad(a))-2];
 const fig=`<g opacity="${f(.35+.65*ekst)}"><path d="M206 226H392" stroke="${R.soluk}" stroke-width="3"/>${uzuv([[388,218],Pv],12,'bacak')}${uzuv([Pv,S],16,'govde')}<circle data-v="govde" cx="${f(Bh[0])}" cy="${f(Bh[1])}" r="10" fill="${ACIK}" stroke="${R.soluk}" stroke-width="2"/>${uzuv([S,[S[0]+6,224]],7)}</g>`;
 const tekrar=ekst>.5?yazi(300,150,'On tekrarlık seriler',{a:'middle',b:13,k:1,c:R.hareket})+ok(286,196,f(286-ekst*4),f(196-ekst*26),R.hareket,3):'';
 const yon=ekst>.5&&dist<.9?ok(166,250,166,140,R.hareket,3)+yazi(176,200,'Bele doğru',{b:11,c:R.hareket}):'';
 const sonuc=cevap?yazi(392,120,'Ağrı bele çekildi:',{a:'end',b:13,c:R.pato})+yazi(392,140,'santralizasyon (+)',{a:'end',b:13,k:1,c:R.pato}):'';
 return body+bacak+agri+etik+fig+tekrar+yon+sonuc+yazi(20,290,'Arkadan ağrı haritası; sağda yüzüstü tekrar',{b:12,c:R.soluk})}};
