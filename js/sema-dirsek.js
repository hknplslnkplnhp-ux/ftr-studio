// Dirsek bölgesi "İçeride ne oluyor?" sahneleri: elle çizilmiş, ölçüsüz şematik SVG (viewBox 400×300, yalnız iç içerik).
// Durumlar data/testler-dirsek.js içindeki DURUM'dan gelir; değerler sayıdır ve geçişte doğrusal karıştırılır.
import {R,f,rad,ok,yazi,dalga,zikzak,esc} from './sema-arac.js';
const DERI='#dfe7e0',BAG='#4f7f95';
const cizgi=(a,b,w,c)=>`<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const kemik=(a,b,w,v)=>`<g data-v="${v}">${cizgi(a,b,w+4,R.kemikC)}${cizgi(a,b,w,R.kemik)}</g>`;
const don=(p,m,d)=>{const a=rad(d),c=Math.cos(a),s=Math.sin(a),x=p[0]-m[0],y=p[1]-m[1];return[m[0]+x*c-y*s,m[1]+x*s+y*c]};
const top=(a,b,k)=>[a[0]+b[0]*k,a[1]+b[1]*k];
export const SAHNE={
// Yandan dirsek ve epikondile yapışan kas-tendon. ac: dirsek fleksiyonu (°), bilek: tendon tarafına bilek hareketi (°; − = germe),
// ger: tendon gerilimi (0-1), dir: hekim direnci/itmesi (0-1), agri (0-1), med: 1 = iç yüz (fleksör-pronator), pasif: 1 = pasif germe, parmak: orta parmağa direnç
dirsek_epi({ac=90,bilek=0,ger=0,dir=0,agri=0,med=0,pasif=0,parmak=0}){
 const sg=med>.5?-1:1,E=[160,190],tf=rad(-ac),d=[Math.cos(tf),Math.sin(tf)],n=[Math.sin(tf)*sg,-Math.cos(tf)*sg],W=top(E,d,120);
 const th=tf-sg*rad(bilek),hd=[Math.cos(th),Math.sin(th)],nh=[Math.sin(th)*sg,-Math.cos(th)*sg],H=top(W,hd,55),ep=top(E,n,14);
 const tc=ger>.7?R.pato:BAG,km=top(top(E,d,80),n,14),wt=top(W,n,8),ht=top(top(W,hd,30),nh,7);
 const Q=top(W,hd,parmak>.5?50:30);
 return`${kemik([20,190],E,24,'humerus')}${kemik(E,W,20,'onkol')}
 <g>${cizgi(W,H,20,R.soluk)}${cizgi(W,H,17,DERI)}</g>
 <path data-v="kas" d="M${f(ep[0])} ${f(ep[1])}L${f(km[0])} ${f(km[1])}" stroke="${R.kas}" stroke-width="${f(11+ger*4)}" stroke-linecap="round" opacity="${f(.5+.5*ger)}"/>
 <path data-v="tendon" d="M${f(km[0])} ${f(km[1])}L${f(wt[0])} ${f(wt[1])}L${f(ht[0])} ${f(ht[1])}" stroke="${tc}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 <path data-v="tendon" d="M${f(ep[0])} ${f(ep[1])}L${f(top(E,d,22)[0]+n[0]*12)} ${f(top(E,d,22)[1]+n[1]*12)}" stroke="${tc}" stroke-width="6" stroke-linecap="round"/>
 <circle data-v="epikondil" cx="${f(ep[0])}" cy="${f(ep[1])}" r="9" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>
 ${agri>0?`<g opacity="${f(agri)}"><circle cx="${f(ep[0])}" cy="${f(ep[1])}" r="20" fill="none" stroke="${R.pato}" stroke-width="3" stroke-dasharray="4 4"/>${yazi(20,140,'Tanıdık ağrı',{c:R.pato,k:1})}</g>`:''}
 ${dir>0?`<g opacity="${f(dir)}">${ok(...top(Q,nh,50),...top(Q,nh,12))}</g>`:''}
 ${dir>.5?yazi(392,24,pasif>.5?'Pasif germe':parmak>.5?'Orta parmağa direnç':'Dirence karşı kasılma',{a:'end',c:R.kuvvet,k:1}):ger>.3?yazi(392,24,'Aktif kasılma',{a:'end',c:R.hareket}):''}
 ${yazi(40,168,'Humerus',{c:R.kemikC})}${yazi(110,236,med>.5?'Medial epikondil':'Lateral epikondil',{c:R.kemikC,k:1})}
 ${yazi(392,270,med>.5?'Fleksör-pronator tendonu':'Ortak ekstansör tendonu',{a:'end',c:tc})}
 ${yazi(20,290,med>.5?'Yandan, sağ dirsek iç yüz':'Yandan, sağ dirsek dış yüz',{b:12,c:R.soluk})}`},
// Önden sağ dirsek: ulnar (iç) ve lateral (dış) kollateral bağ. v: + valgus / − varus (°), kv/kr: valgus/varus kuvveti (0-1),
// yirtik: bağ hasarı (0-1), agri (0-1), bant: açı göstergesi görünür (0-1), ac: dirsek fleksiyon açısı (°)
dirsek_bag({v=0,kv=0,kr=0,yirtik=0,agri=0,bant=0,ac=30}){
 const P=v>=0?[174,152]:[226,152],rot=p=>don(p,P,v),U0=[220,172],R0=[180,168],U=rot(U0),Rr=rot(R0),me=[238,130],le=[164,134];
 const uz=Math.hypot(U[0]-me[0],U[1]-me[1])/Math.hypot(U0[0]-me[0],U0[1]-me[1]),lz=Math.hypot(Rr[0]-le[0],Rr[1]-le[1])/Math.hypot(R0[0]-le[0],R0[1]-le[1]);
 const bc=(z)=>z>1.12||yirtik>.5?R.pato:BAG,da=yirtik>.5?'6 5':'none';
 let gst='';if(bant>0){const cx=330,cy=80,r=40,pt=a=>[cx+r*Math.cos(rad(-a)),cy+r*Math.sin(rad(-a))],a1=pt(70),a2=pt(120),nd=pt(ac);
  gst=`<g opacity="${f(bant)}"><path d="M${cx+r} ${cy}A${r} ${r} 0 0 0 ${f(pt(150)[0])} ${f(pt(150)[1])}" stroke="${R.soluk}" stroke-width="3" fill="none"/><path d="M${cx} ${cy}L${f(a1[0])} ${f(a1[1])}A${r} ${r} 0 0 0 ${f(a2[0])} ${f(a2[1])}Z" fill="${R.pato}" opacity=".3"/>${cizgi([cx,cy],nd,4,R.hareket)}<circle cx="${cx}" cy="${cy}" r="4" fill="${R.hareket}"/>${yazi(cx,cy+40,'Dirsek açısı '+Math.round(ac)+'°',{a:'middle',b:12})}${yazi(cx,cy+56,'Ağrılı aralık 70°–120°',{a:'middle',b:12,c:R.pato})}</g>`}
 return`<g data-v="humerus"><path d="M178 8V110Q168 126 164 142H236Q234 126 222 110V8Z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><circle cx="${me[0]}" cy="${me[1]}" r="9" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/></g>
 <g data-v="onkol" transform="rotate(${f(v)} ${P[0]} ${P[1]})"><rect x="172" y="154" width="24" height="136" rx="9" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><rect x="200" y="154" width="26" height="136" rx="9" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/></g>
 <path data-v="eklem" d="M168 148H232" stroke="${R.soluk}" stroke-width="1.5" stroke-dasharray="3 4"/>
 <path data-v="bag" d="M${me[0]} ${me[1]}L${f(U[0])} ${f(U[1])}" stroke="${bc(uz)}" stroke-width="${f(9-Math.max(0,uz-1)*20)}" stroke-linecap="round" stroke-dasharray="${da}"/>
 <path data-v="bag" d="M${le[0]} ${le[1]}L${f(Rr[0])} ${f(Rr[1])}" stroke="${bc(lz)}" stroke-width="${f(8-Math.max(0,lz-1)*20)}" stroke-linecap="round" stroke-dasharray="${v<0?da:'none'}"/>
 ${kv>0?`<g opacity="${f(kv)}">${ok(110,150,156,150)}${ok(300,262,240,262)}</g>`:''}${kr>0?`<g opacity="${f(kr)}">${ok(292,150,246,150)}${ok(100,262,160,262)}</g>`:''}
 ${agri>0?`<circle cx="246" cy="156" r="16" fill="none" stroke="${R.pato}" stroke-width="3" stroke-dasharray="4 4" opacity="${f(agri)}"/>`:''}
 ${kv>.5?yazi(20,24,'Valgus zorlaması',{c:R.kuvvet,k:1}):kr>.5?yazi(20,24,'Varus zorlaması',{c:R.kuvvet,k:1}):''}${gst}
 ${yazi(170,44,'Humerus',{a:'end',c:R.kemikC})}${yazi(20,180,'Lateral bağ',{c:BAG})}${yazi(392,202,'Ulnar kollateral bağ',{a:'end',c:BAG})}
 ${yazi(20,236,'DIŞ',{b:12,c:R.soluk})}${yazi(392,236,'İÇ',{a:'end',b:12,c:R.soluk})}${yazi(20,290,'Önden, sağ dirsek',{b:12,c:R.soluk})}`},
// Arkadan-içten kubital tünel. fl: dirsek fleksiyonu (0-1), bas: tünele parmak basısı (0-1), tin: hafif vuruş (0-1), uy: karıncalanma (0-1)
dirsek_tunel({fl=0,bas=0,tin=0,uy=0}){
 const ox=270+fl*20,sk=fl>.6||bas>.5,nw=f(11-fl*3-bas*2);
 return`<ellipse data-v="epikondil" cx="130" cy="150" rx="42" ry="34" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>
 <ellipse data-v="onkol" cx="${f(ox)}" cy="162" rx="40" ry="34" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>
 <path data-v="sinir" d="${dalga([[200,60],[200,130],[200,290]],Math.min(1,.2+fl*.8),6)}" stroke="${sk?R.pato:R.sinir}" stroke-width="${nw}" fill="none" stroke-linecap="round"/>
 <path data-v="sinir" d="M200 60V290" stroke="${R.sinirC}" stroke-width="1.2" stroke-dasharray="3 5" fill="none"/>
 <path data-v="tunel" d="M166 132Q200 ${f(116+fl*16)} ${f(ox-34)} 140" stroke="${BAG}" stroke-width="${f(7-fl*2)}" fill="none" stroke-linecap="round"/>
 ${bas>0?`<g opacity="${f(bas)}"><circle cx="200" cy="108" r="14" fill="${DERI}" stroke="${R.soluk}" stroke-width="2"/>${ok(240,66,212,96)}</g>`:''}
 ${tin>0?`<g opacity="${f(tin)}">${ok(252,92,214,124,R.kuvvet,4)}${ok(262,112,220,140,R.kuvvet,3)}${yazi(392,80,'Hafif vuruş',{a:'end',c:R.kuvvet})}</g>`:''}
 ${uy>0?`<g opacity="${f(uy)}" stroke="${R.kuvvet}" stroke-width="3" fill="none"><path d="${zikzak(216,190,280)}"/><path d="${zikzak(232,196,280)}"/></g>${yazi(392,48,'4. ve 5. parmağa karıncalanma',{a:'end',c:R.kuvvet,k:1})}`:''}
 ${fl>.5?yazi(20,24,'Tam fleksiyon: tavan gerilir, tünel daralır',{c:R.hareket}):''}
 ${yazi(20,100,'Tünel tavanı (Osborne bağı)',{c:BAG})}${yazi(20,206,'Medial epikondil',{c:R.kemikC,k:1})}${yazi(392,232,'Olekranon',{a:'end',c:R.kemikC})}
 ${yazi(188,268,'Ulnar sinir',{a:'end',c:R.sinirC,k:1})}${yazi(20,290,'Arkadan-içten, sağ dirsek',{b:12,c:R.soluk})}`},
// Yandan distal biseps (ön yüz yukarıda). sup: aktif supinasyon (0-1), kanca: parmağın tendon altına girişi (0-1), kopuk: tam kopma (0-1)
dirsek_biseps({sup=0,kanca=0,kopuk=0}){
 const bx=120-kopuk*40,be=200-kopuk*60,T=[234,196],tip=[330+(228-330)*kanca,240+(192-240)*kanca],tc=kopuk>.5?R.pato:BAG;
 return`${kemik([20,220],[240,220],24,'humerus')}${kemik([240,220],[250,60],20,'onkol')}
 <ellipse data-v="biseps" cx="${f(bx)}" cy="${f(182-kopuk*4)}" rx="${f(80-kopuk*22)}" ry="${f(22+kopuk*8)}" fill="${R.kas}" opacity=".85"/>
 ${kopuk>.5?`<path data-v="tendon" d="${dalga([[be,186],[be+30,190]],.2,4)}" stroke="${tc}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="${T[0]}" cy="${T[1]}" r="6" fill="none" stroke="${R.pato}" stroke-width="2" stroke-dasharray="3 3"/>`
  :`<path data-v="tendon" d="M${f(be)} 186Q222 ${f(178-sup*6)} ${T[0]} ${T[1]}" stroke="${tc}" stroke-width="${f(6+sup*2)}" fill="none" stroke-linecap="round"/>`}
 <g data-v="kanca" opacity="${f(.35+.65*kanca)}"><path d="M392 286L${f(tip[0]+8)} ${f(tip[1]+6)}Q${f(tip[0]-8)} ${f(tip[1]+4)} ${f(tip[0]-4)} ${f(tip[1]-10)}" stroke="${R.soluk}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M392 286L${f(tip[0]+8)} ${f(tip[1]+6)}Q${f(tip[0]-8)} ${f(tip[1]+4)} ${f(tip[0]-4)} ${f(tip[1]-10)}" stroke="${DERI}" stroke-width="12" fill="none" stroke-linecap="round"/></g>
 ${sup>0?`<g opacity="${f(sup)}"><path d="M224 104q24 18 50 0" stroke="${R.hareket}" stroke-width="3" fill="none"/>${ok(262,110,276,100,R.hareket,3)}${yazi(392,24,'Aktif supinasyon',{a:'end',c:R.hareket,k:1})}</g>`:''}
 ${kanca>.5?yazi(20,24,'İşaret parmağıyla kancala',{c:R.kuvvet}):''}${kopuk>.5?yazi(392,290,'Kanca tutmuyor: tendon yok',{a:'end',c:R.pato,k:1}):''}
 ${yazi(40,150,'Biseps',{c:R.kas,k:1})}${yazi(392,150,'Distal tendon',{a:'end',c:tc})}${yazi(222,80,'Önkol',{a:'end',c:R.kemikC})}${yazi(40,256,'Humerus',{c:R.kemikC})}
 ${yazi(20,290,'Yandan, sağ dirsek',{b:12,c:R.soluk})}`}};

