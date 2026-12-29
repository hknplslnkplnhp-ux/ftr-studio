// Diz "İçeride ne oluyor?" sahneleri. Şematik, ölçüsüz. Durumlar public/data/testler-diz.js DURUM'dadır (yalnız sayı).
import {R,f,rad,ok,yazi,dalga,zikzak,esc} from './sema-arac.js';
const BAG='#4f7f95',BAG2='#2f6f4f';
// p noktasını c çevresinde a derece döndür (SVG yönü: + saat yönü)
const don=([x,y],[cx,cy],a)=>{const c=Math.cos(rad(a)),s=Math.sin(rad(a));return[cx+(x-cx)*c-(y-cy)*s,cy+(x-cx)*s+(y-cy)*c]};
// bağ: sağlamsa düz çizgi; yırtıksa iki uçta kopuk güdük
const bag=(a,b,sag,renk,v,w=7)=>{if(sag>.5)return`<path data-v="${v}" d="M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}" stroke="${renk}" stroke-width="${w}" stroke-linecap="round"/>`;
 const m1=[a[0]+(b[0]-a[0])*.38,a[1]+(b[1]-a[1])*.38],m2=[a[0]+(b[0]-a[0])*.62,a[1]+(b[1]-a[1])*.62];
 return`<g data-v="${v}" stroke="${R.pato}" stroke-width="${w}" stroke-linecap="round"><path d="M${f(a[0])} ${f(a[1])}L${f(m1[0])} ${f(m1[1])}"/><path d="M${f(b[0])} ${f(b[1])}L${f(m2[0])} ${f(m2[1])}"/></g>`};
export const SAHNE={
// Yandan diz (ön sağda). fl: fleksiyon °, on: tibia translasyonu (+ öne), ack/ark: bağ sağlam 1 / yırtık 0, it: kuvvet (1 öne, −1 geriye), tik: yerine oturma
diz_yan({fl=0,on=0,ack=1,ark=1,it=0,tik=0}){const C=[180,150],tx=on*16,T=p=>don([p[0]+tx,p[1]],C,fl);
 const ackA=[160,128],ackB=T([210,172]),arkA=[198,124],arkB=T([156,184]),etk=T([200,250]);
 return`<g data-v="femur"><rect x="150" y="0" width="60" height="110" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><ellipse cx="180" cy="128" rx="46" ry="34" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/></g>
 <g transform="rotate(${f(fl)} 180 150) translate(${f(tx)} 0)"><g data-v="tibia"><rect x="160" y="186" width="56" height="96" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><path d="M130 170h112q6 0 6 8v6q0 8-10 10l-20 4h-80q-12-2-12-12v-8q0-8 4-8z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/></g>
 <g data-v="menisk" fill="${R.disk}" stroke="#4f7f95" stroke-width="1.5"><path d="M134 170l28 0-24-10z"/><path d="M244 170l-28 0 24-10z"/></g>
 ${it>0?`<g opacity="${f(Math.min(1,it))}">${ok(250,232,292,232)}</g>`:''}${it<0?`<g opacity="${f(Math.min(1,-it))}">${ok(296,220,252,220)}</g>`:''}</g>
 ${bag(arkA,arkB,ark,BAG2,'ark')}${bag(ackA,ackB,ack,BAG,'ack')}
 <g transform="translate(20 18)"><path d="M0 6h22" stroke="${BAG}" stroke-width="6"/>${yazi(28,11,'Ön çapraz bağ',{b:12})}<path d="M0 26h22" stroke="${BAG2}" stroke-width="6"/>${yazi(28,31,'Arka çapraz bağ',{b:12})}</g>
 ${yazi(392,24,'Diz '+Math.round(fl)+'°',{a:'end',k:1})}${yazi(240,60,'Femur',{c:R.kemikC})}${yazi(f(Math.min(380,Math.max(30,etk[0]))),f(Math.min(270,etk[1])),'Tibia',{a:'middle',c:R.kemikC})}
 ${tik>0?`<g opacity="${f(tik)}">${yazi(392,60,'Tunk! Yerine oturdu',{a:'end',c:R.pato,k:1})}</g>`:''}
 ${on>.5?yazi(392,82,'Tibia öne kaydı',{a:'end',c:R.pato}):on<-.3?yazi(392,82,'Tibia geriye sarktı',{a:'end',c:R.pato}):''}
 ${yazi(20,290,'Yandan, sağ diz',{b:12,c:R.soluk})}${yazi(392,290,'ÖN →',{a:'end',b:12,c:R.soluk})}`},
// Önden sağ diz (dış yan solda, iç yan sağda). v: açı (+ valgus, − varus), fl: 0 = 0°, 1 = 30°, 2 = 90°, mkl/lkl sağlam, it: kuvvet (1 valgus, −1 varus), pal: palpasyon (+ iç, − dış)
diz_on({v=0,fl=0,mkl=1,lkl=1,it=0,pal=0}){const P=v>=0?[130,160]:[270,160],T=p=>don(p,P,v),mB=T([262,232]),lB=T([132,196]),ac=Math.abs(v);
 const fl2=fl>1.5?'Diz 90°':fl>.5?'Diz 30°':'Diz 0°';
 return`<g data-v="femur"><rect x="168" y="0" width="64" height="92" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><path d="M168 88q-40 4-40 42q0 22 26 24h28q14 0 18-12q4 12 18 12h28q26-2 26-24q0-38-40-42z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/></g>
 <g transform="rotate(${f(v)} ${P[0]} ${P[1]})"><g data-v="tibia"><rect x="168" y="182" width="64" height="104" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><rect x="128" y="160" width="144" height="26" rx="8" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><rect x="122" y="192" width="20" height="94" rx="8" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2"/></g>
 <g data-v="menisk" fill="${R.disk}" stroke="#4f7f95" stroke-width="1.5"><path d="M132 160h54l-4-7h-46z"/><path d="M214 160h54l-4-7h-46z"/></g></g>
 ${bag([272,108],mB,mkl,BAG,'mkl')}${bag([128,108],lB,lkl,BAG,'lkl')}
 <g data-v="hat" stroke="${R.soluk}" stroke-width="2" stroke-dasharray="4 4"><path d="M274 ${f(156+(v>0?ac*1.2:0))}h22"/><path d="M104 ${f(156+(v<0?ac*1.2:0))}h22"/></g>
 ${it>0?`<g opacity="${f(Math.min(1,it))}">${ok(48,150,112,150)}${ok(330,272,258,272)}</g>`:''}${it<0?`<g opacity="${f(Math.min(1,-it))}">${ok(352,150,288,150)}${ok(80,272,152,272)}</g>`:''}
 ${pal>0?`<g opacity="${f(Math.min(1,pal))}"><circle cx="286" cy="157" r="9" fill="${R.kuvvet}"/>${yazi(392,132,'İç eklem çizgisi',{a:'end',c:R.kuvvet})}</g>`:''}${pal<0?`<g opacity="${f(Math.min(1,-pal))}"><circle cx="114" cy="157" r="9" fill="${R.kuvvet}"/>${yazi(20,132,'Dış eklem çizgisi',{c:R.kuvvet})}</g>`:''}
 ${ac>5?yazi(v>0?392:20,f(212),v>0?'İç yan açılıyor':'Dış yan açılıyor',{a:v>0?'end':'start',c:R.pato,k:1}):''}
 ${yazi(20,24,fl2,{k:1})}${yazi(392,24,'İÇ',{a:'end',c:R.soluk})}${yazi(240,52,'Femur',{c:R.kemikC})}${yazi(244,250,'Tibia',{c:R.kemikC})}${yazi(392,250,'İç yan bağ',{a:'end',c:BAG})}${yazi(20,250,'Dış yan bağ',{c:BAG})}
 ${yazi(20,290,'Önden, sağ diz',{b:12,c:R.soluk})}${yazi(392,290,'DIŞ solda',{a:'end',b:12,c:R.soluk})}`},
// Üstten sağ tibia platosu (dış solda, iç sağda, ön aşağıda). rot: tibia dönmesi °, yuk: ağırlık, yir: yırtık vurgusu, kon: kondil arka boynuzda (tam fleksiyon), tik
diz_ust({rot=0,yuk=0,yir=0,kon=0,tik=0}){const dy=-kon*34,r=28+yuk*6;
 return`<ellipse data-v="tibia" cx="200" cy="155" rx="170" ry="100" fill="#f6f1e4" stroke="${R.kemikC}" stroke-width="2.5"/>
 <path data-v="menisk_lat" d="M130 100a52 54 0 1 0 1 0" stroke="${R.disk}" stroke-width="20" fill="none"/><path data-v="menisk_med" d="M232 92q42-22 82 4q34 30 20 76q-16 44-66 44q-34-2-42-12" stroke="${R.disk}" stroke-width="20" fill="none" stroke-linecap="round"/>
 <g data-v="yirtik" opacity="${f(.25+.75*yir)}"><path d="M296 90l-10 20" stroke="${R.pato}" stroke-width="5" stroke-linecap="round"/><path d="M306 96l-12 18" stroke="${R.pato}" stroke-width="3"/></g>
 <g transform="rotate(${f(rot)} 200 155)" data-v="kondil"><circle cx="130" cy="${f(155+dy)}" r="${f(r)}" fill="${R.kemikC}" opacity="${f(.35+.3*yuk)}"/><circle cx="276" cy="${f(155+dy)}" r="${f(r)}" fill="${R.kemikC}" opacity="${f(.35+.3*yuk)}"/></g>
 ${Math.abs(rot)>3?`<path d="M${f(200-60)} 262A90 40 0 0 0 ${f(200+60)} 262" stroke="${R.hareket}" stroke-width="3" fill="none"/>${rot>0?ok(240,266,262,262,R.hareket,3):ok(160,266,138,262,R.hareket,3)}${yazi(200,250,rot>0?'Dış rotasyon':'İç rotasyon',{a:'middle',c:R.hareket})}`:''}
 ${yuk>0?`<g opacity="${f(yuk)}">${yazi(200,40,'Vücut ağırlığı biniyor',{a:'middle',c:R.kuvvet})}</g>`:''}${tik>0?`<g opacity="${f(tik)}">${yazi(392,62,'Tık + ağrı',{a:'end',c:R.pato,k:1})}</g>`:''}
 ${yazi(8,24,'Dış menisküs',{c:'#4f7f95'})}${yazi(392,24,'İç menisküs',{a:'end',c:'#4f7f95'})}${yazi(200,20,'ARKA',{a:'middle',b:12,c:R.soluk})}
 ${yazi(20,290,'Üstten, sağ tibia platosu',{b:12,c:R.soluk})}${yazi(392,290,'ÖN',{a:'end',b:12,c:R.soluk})}`},
// Önden patellofemoral eklem. lat: patella dışa kayma, kay: kaygı, ust/med/lat2: sıvı, sivi: sıvı görünür, sv: sıvazlama (1 iç yukarı, −1 dış aşağı)
diz_pf({lat=0,kay=0,ust=0,med=0,lat2=0,sivi=0,sv=0}){const px=200-lat*46,mp=kay>.3?R.pato:BAG;
 return`<g data-v="femur"><rect x="168" y="0" width="64" height="80" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><path d="M168 76q-46 6-46 56q0 40 34 46h88q34-6 34-46q0-50-46-56z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/></g>
 <path data-v="troklea" d="M150 110q50 34 100 0" stroke="${R.kemikC}" stroke-width="3" fill="none" stroke-dasharray="6 5"/>
 <g data-v="tibia"><rect x="150" y="196" width="100" height="22" rx="8" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><rect x="170" y="218" width="60" height="70" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/></g>
 ${sivi>0?`<g data-v="sivi" fill="${R.disk}" opacity="${f(.75*sivi)}"><ellipse cx="200" cy="74" rx="${f(10+60*ust)}" ry="${f(6+24*ust)}"/><ellipse cx="276" cy="150" rx="${f(4+16*med)}" ry="${f(8+30*med)}"/><ellipse cx="124" cy="150" rx="${f(4+16*lat2)}" ry="${f(8+30*lat2)}"/></g>`:''}
 <path d="M${f(px)} 178Q${f((px+200)/2)} 210 200 236" stroke="${R.kas}" stroke-width="12" fill="none" stroke-linecap="round" opacity=".7"/>
 <path data-v="mpfl" d="M${f(px+30)} 132L292 124" stroke="${mp}" stroke-width="6" stroke-linecap="round" ${lat>.5?'stroke-dasharray="8 5"':''}/>
 <ellipse data-v="patella" cx="${f(px)}" cy="138" rx="32" ry="40" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="3"/>${yazi(f(px),143,'Patella',{a:'middle',b:12,c:R.kemikC})}
 ${lat>.05?`<g opacity="${f(Math.min(1,lat*1.6))}">${ok(f(330-lat*20),182,f(px+34),164)}${yazi(392,206,'Dışa itme',{a:'end',c:R.kuvvet})}</g>`:''}
 ${kay>0?`<g opacity="${f(kay)}">${yazi(392,24,'Hasta kasılır: “Çıkacak!”',{a:'end',c:R.pato,k:1})}${yazi(392,44,'İç patellofemoral bağ gevşek',{a:'end',c:R.pato})}</g>`:''}
 ${sv>0?`<g opacity="${f(Math.min(1,sv))}">${ok(310,240,310,110,R.hareket,4)}${yazi(392,262,'İç yandan yukarı',{a:'end',c:R.hareket})}</g>`:''}${sv<0?`<g opacity="${f(Math.min(1,-sv))}">${ok(90,90,90,220,R.hareket,4)}${yazi(20,240,'Dış yandan aşağı',{c:R.hareket})}${yazi(392,262,'İç yanda dalga',{a:'end',c:R.pato,k:1})}</g>`:''}
 ${yazi(20,24,'DIŞ',{c:R.soluk})}${kay>0?'':yazi(392,24,'İÇ',{a:'end',c:R.soluk})}${yazi(20,290,'Önden, sağ diz',{b:12,c:R.soluk})}`}};
