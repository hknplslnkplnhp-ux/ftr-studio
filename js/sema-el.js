// El ve el bileği için "İçeride ne oluyor?" sahneleri. Şematik, ölçüsüzdür. Durum değerleri yalnız sayıdır (geçişte karıştırılır).
import {R,f,rad,ok,yazi,dalga,zikzak,esc} from './sema-arac.js';
const BAG='#4f7f95',TEN='#d2a24c',DERI='#f2d2c2';
const lerp=(a,b,t)=>a+(b-a)*t;
const renk=(c1,c2,t)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=p(c1),B=p(c2);return'#'+A.map((x,i)=>Math.round(lerp(x,B[i],Math.max(0,Math.min(1,t)))).toString(16).padStart(2,'0')).join('')};
const agri=(x,y,a,r=18)=>a>.05?`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${R.pato}" opacity="${f(.18+.3*a)}"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="none" stroke="${R.pato}" stroke-width="2.5" stroke-dasharray="4 3" opacity="${f(a)}"/>`:'';
const kivilcim=(x,y,a)=>a>.05?`<g stroke="${R.kuvvet}" stroke-width="3" fill="none" opacity="${f(a)}">${[0,72,144,216,288].map(d=>`<line x1="${f(x+Math.cos(rad(d))*8)}" y1="${f(y+Math.sin(rad(d))*8)}" x2="${f(x+Math.cos(rad(d))*16)}" y2="${f(y+Math.sin(rad(d))*16)}"/>`).join('')}</g>`:'';
export const SAHNE={
// Karpal tünel kesiti (avuç yukarıda). fl: bilek fleksiyonu 0-1, b: tünel içi basınç 0-1, tik: vurma, pr: dışarıdan başparmak basısı, par: parmaklarda parestezi, hedef: vurma/bası noktası işareti
el_tunel({fl=0,b=0,tik=0,pr=0,par=0,hedef=0}){const cy=lerp(132,146,b),ry=lerp(11,5,b),rx=lerp(17,23,b),c=b>.6?R.pato:R.sinir,ust=lerp(118,132,Math.max(b*.6,pr));
 const ten=[[160,182],[184,176],[208,176],[232,182],[170,204],[196,200],[222,204],[186,222],[212,222]];
 const a=rad(fl*85),hx=70+Math.cos(a)*30,hy=58+Math.sin(a)*30;
 return`<g data-v="bilek"><line x1="26" y1="58" x2="70" y2="58" stroke="${R.soluk}" stroke-width="9" stroke-linecap="round"/><line x1="70" y1="58" x2="${f(hx)}" y2="${f(hy)}" stroke="${R.soluk}" stroke-width="9" stroke-linecap="round"/><circle cx="70" cy="58" r="5" fill="#fff" stroke="${R.soluk}" stroke-width="2"/>${yazi(20,30,fl>.5?'Bilek fleksiyonda':'Bilek nötral',{b:12,c:fl>.5?R.hareket:R.soluk,k:fl>.5})}</g>
 <g data-v="karpal">${[[118,206,-25],[164,228,-8],[236,228,8],[282,206,25]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="32" ry="22" transform="rotate(${r} ${x} ${y})" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>`).join('')}</g>
 <path data-v="tk_bag" d="M96 168Q200 ${f(ust)} 304 168" stroke="${BAG}" stroke-width="12" fill="none" stroke-linecap="round"/>
 <g data-v="fleksor">${ten.map(([x,y])=>`<circle cx="${x}" cy="${f(y-b*4)}" r="10" fill="#f4e6c4" stroke="${TEN}" stroke-width="2"/>`).join('')}</g>
 <ellipse data-v="medyan" cx="200" cy="${f(cy+14)}" rx="${f(rx)}" ry="${f(ry)}" fill="${c}" stroke="${R.sinirC}" stroke-width="2"/>
 <line x1="${f(200+rx)}" y1="${f(cy+14)}" x2="330" y2="150" stroke="${R.sinirC}" stroke-width="1.5"/>${yazi(392,146,'Median sinir',{a:'end',c:R.sinirC,k:1})}
 ${yazi(20,118,'Transvers karpal bağ',{c:BAG})}${yazi(20,262,'Fleksör tendonlar ve karpal kemikler',{c:R.kemikC,b:12})}
 ${hedef>.05?`<circle cx="200" cy="${f(ust-4)}" r="14" fill="none" stroke="${R.kuvvet}" stroke-width="2.5" stroke-dasharray="4 3" opacity="${f(hedef)}"/>`:''}
 ${pr>.05?`<g opacity="${f(pr)}">${ok(184,40,184,f(ust-14))}${ok(216,40,216,f(ust-14))}${yazi(200,30,'Başparmak basısı',{a:'middle',c:R.kuvvet,b:12})}</g>`:''}
 ${tik>.05?`<g opacity="${f(tik)}">${ok(200,44,200,f(ust-14))}${yazi(200,34,'Hafif vurma',{a:'middle',c:R.kuvvet,b:12})}${kivilcim(200,ust-2,tik)}</g>`:''}
 <g data-v="parestezi" transform="translate(300 14)"><rect x="18" y="44" width="60" height="44" rx="12" fill="${DERI}" stroke="${R.soluk}" stroke-width="1.5"/>${[0,1,2,3].map(i=>`<rect x="${20+i*15}" y="${f(8+Math.abs(i-1.5)*5)}" width="11" height="${f(38-Math.abs(i-1.5)*5)}" rx="5" fill="${DERI}" stroke="${R.soluk}" stroke-width="1.5"/>`).join('')}<rect x="78" y="46" width="12" height="30" rx="5" transform="rotate(30 84 76)" fill="${DERI}" stroke="${R.soluk}" stroke-width="1.5"/>
 ${par>.05?`<g stroke="${R.pato}" stroke-width="2" fill="none" opacity="${f(par)}">${[46,61,79].map(x=>`<path d="${zikzak(x,14,40,3)}"/>`).join('')}</g>`:''}</g>
 ${par>.05?yazi(392,122,'İlk 3,5 parmakta karıncalanma',{a:'end',c:R.pato,b:11,k:1}):''}
 ${yazi(20,290,'Kesit, sağ el bileği; avuç yukarıda',{b:12,c:R.soluk})}`},
// Bilek, sırttan (sağ el, parmaklar yukarı, başparmak solda). dev: −1 radyal … +1 ulnar deviasyon, bp: başparmak avuçta, gerg: 1. kompartman sürtünmesi,
// sk: skafoidin sırta kayması, bs: skafoid tüberkülüne bası, tik: tık sesi, fov: fovea basısı, cmcY: eksenel yük, cmcD: döndürme, agR/agU/agC/agS: ağrı odakları
el_bilek({dev=0,bp=0,gerg=0,sk=0,bs=0,tik=0,fov=0,cmcY=0,cmcD=0,agR=0,agU=0,agC=0,agS=0}){const d=dev*18,M=[190,200];
 const rot=(x,y)=>{const a=rad(d),dx=x-M[0],dy=y-M[1];return[M[0]+dx*Math.cos(a)-dy*Math.sin(a),M[1]+dx*Math.sin(a)+dy*Math.cos(a)]};
 const bk=bp*1,th1=rot(112,160),th2=rot(lerp(72,130,bk),lerp(104,128,bk)),th3=rot(lerp(54,150,bk),lerp(64,112,bk));
 const tc=gerg>.5?R.pato:TEN,cmc=rot(112,160);
 return`<g data-v="radius"><path d="M108 212h86v58h-86z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><path d="M108 212l-10 10v20l10 0" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>${yazi(152,252,'Radius',{a:'middle',b:12,c:R.kemikC})}</g>
 <g data-v="ulna"><path d="M208 220h52v50h-52z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><circle cx="262" cy="222" r="7" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2"/>${yazi(234,252,'Ulna',{a:'middle',b:12,c:R.kemikC})}</g>
 <path data-v="tfcc" d="M206 214L262 214L246 202L212 202z" fill="${agU>.5?R.pato:BAG}" opacity=".8"/><circle data-v="fovea" cx="246" cy="221" r="4" fill="${R.yazi}"/>
 <g data-v="skafoid" transform="translate(0 ${f(-sk*8)})"><ellipse cx="136" cy="192" rx="26" ry="15" transform="rotate(-30 136 192)" fill="${sk>.5?'#f3d3c9':R.kemik}" stroke="${sk>.5?R.pato:R.kemikC}" stroke-width="2.5"/></g>
 <path data-v="sl_bag" d="M160 ${f(190-sk*6)}L172 192" stroke="${sk>.5?R.pato:BAG}" stroke-width="${f(6-sk*3)}" stroke-dasharray="${sk>.5?'3 3':'none'}"/>
 <g data-v="lunat"><ellipse cx="190" cy="194" rx="17" ry="15" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><ellipse cx="228" cy="194" rx="15" ry="13" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/></g>
 <g transform="rotate(${f(d)} 190 200)"><g data-v="karpal_distal">${[[118,162,15],[150,160,13],[184,160,15],[222,164,16]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2"/>`).join('')}</g>
 ${[[152,146,148,64],[184,144,186,52],[214,148,222,62],[238,154,252,80]].map(([x1,y1,x2,y2])=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${R.kemikC}" stroke-width="13" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${R.kemik}" stroke-width="9" stroke-linecap="round"/>`).join('')}</g>
 <g data-v="mk1"><path d="M${f(th1[0])} ${f(th1[1])}L${f(th2[0])} ${f(th2[1])}L${f(th3[0])} ${f(th3[1])}" stroke="${R.kemikC}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${f(th1[0])} ${f(th1[1])}L${f(th2[0])} ${f(th2[1])}L${f(th3[0])} ${f(th3[1])}" stroke="${R.kemik}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
 <circle data-v="cmc1" cx="${f(cmc[0])}" cy="${f(cmc[1])}" r="7" fill="${agC>.5?R.pato:'#fff'}" stroke="${R.kemikC}" stroke-width="2"/>
 <path data-v="apl_epb" d="M100 268Q96 222 104 214Q${f(lerp(104,cmc[0]-14,.5))} ${f(lerp(214,cmc[1],.5))} ${f(cmc[0]-8)} ${f(cmc[1]-6)}L${f(th2[0]-6)} ${f(th2[1])}" stroke="${tc}" stroke-width="${f(5+gerg*3)}" fill="none" stroke-linecap="round"/>
 ${agri(100,214,agR,16)}${agri(248,214,agU,16)}${agri(cmc[0],cmc[1],agC,15)}${agri(166,190,agS,16)}
 ${bs>.05?`<g opacity="${f(bs)}"><circle cx="128" cy="${f(206-sk*8)}" r="9" fill="none" stroke="${R.kuvvet}" stroke-width="3"/><circle cx="128" cy="${f(206-sk*8)}" r="3" fill="${R.kuvvet}"/>${yazi(20,236,'Başparmak skafoid',{c:R.kuvvet,b:11})}${yazi(20,249,'tüberkülünde',{c:R.kuvvet,b:11})}</g>`:''}
 ${kivilcim(150,176,tik)}${tik>.05?yazi(20,176,'“Tık” ve ağrı',{c:R.pato,b:12,k:1}):''}
 ${fov>.05?`<g opacity="${f(fov)}">${ok(330,250,254,224)}${yazi(392,268,'Fovea basısı',{a:'end',c:R.kuvvet,b:12})}</g>`:''}
 ${cmcY>.05?`<g opacity="${f(cmcY)}">${ok(th3[0]-20,th3[1]-22,th3[0]-4,th3[1]-4)}${yazi(20,40,'Eksenel yük',{c:R.kuvvet,b:12})}</g>`:''}
 ${cmcD>.05?`<path d="M${f(cmc[0]-24)} ${f(cmc[1]-10)}a24 14 0 1 0 34 -12" stroke="${R.hareket}" stroke-width="3" fill="none" opacity="${f(cmcD)}"/>${yazi(20,56,'Döndürme',{c:R.hareket,b:12})}`:''}
 ${Math.abs(dev)>.2?yazi(392,40,dev>0?'Ulnar deviasyon':'Radyal deviasyon',{a:'end',c:R.hareket,b:12,k:1}):''}
 ${yazi(392,190,'TFCC',{a:'end',c:BAG,b:12})}${yazi(20,120,'CMC1',{c:R.kemikC,b:12})}${gerg>.05?yazi(20,206,'APL ve EPB',{c:R.pato,b:12,k:1}):''}
 ${yazi(20,290,'Sırttan, sağ el bileği',{b:12,c:R.soluk})}`},
// Parmak, yandan (PİF 90° fleksiyonda masa kenarında). tut: hekim orta falanksı tutar, ek: hasta PİF ekstansiyonu dener, kop: santral slip kopuk
el_parmak({tut=0,ek=0,kop=0}){const P=[184,120],D=[184,204],ang=rad(lerp(28,-6,kop*ek)),T=[D[0]-Math.sin(ang)*56,D[1]+Math.cos(ang)*56],lb=kop*ek>.5?R.pato:'#7b9bb0';
 return`<rect x="20" y="132" width="156" height="20" rx="4" fill="#e3ddd0" stroke="${R.soluk}"/>${yazi(30,170,'Masa',{c:R.soluk,b:12})}
 <g data-v="falanks"><line x1="40" y1="${P[1]}" x2="${P[0]}" y2="${P[1]}" stroke="${R.kemikC}" stroke-width="20" stroke-linecap="round"/><line x1="40" y1="${P[1]}" x2="${P[0]}" y2="${P[1]}" stroke="${R.kemik}" stroke-width="15" stroke-linecap="round"/>
 <line x1="${P[0]}" y1="${P[1]}" x2="${D[0]}" y2="${D[1]}" stroke="${R.kemikC}" stroke-width="18" stroke-linecap="round"/><line x1="${P[0]}" y1="${P[1]}" x2="${D[0]}" y2="${D[1]}" stroke="${R.kemik}" stroke-width="13" stroke-linecap="round"/>
 <line x1="${D[0]}" y1="${D[1]}" x2="${f(T[0])}" y2="${f(T[1])}" stroke="${R.kemikC}" stroke-width="16" stroke-linecap="round"/><line x1="${D[0]}" y1="${D[1]}" x2="${f(T[0])}" y2="${f(T[1])}" stroke="${R.kemik}" stroke-width="11" stroke-linecap="round"/></g>
 <circle data-v="pif" cx="${P[0]}" cy="${P[1]}" r="8" fill="#fff" stroke="${R.kemikC}" stroke-width="2"/><circle data-v="dif" cx="${D[0]}" cy="${D[1]}" r="7" fill="${kop*ek>.5?R.pato:'#fff'}" stroke="${R.kemikC}" stroke-width="2"/>
 <path data-v="santral_slip" d="M40 104H${kop>.5?150:180}${kop>.5?'M176 104':''}Q200 104 198 132" stroke="${kop>.5?R.pato:TEN}" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="${kop>.5?'none':'none'}"/>
 ${kop>.5?`<path d="M150 104l8-6m10 12l8-6" stroke="${R.pato}" stroke-width="3"/>`:''}
 <path data-v="lateral_bant" d="M40 112H170Q${f(206+kop*ek*6)} 116 ${f(200+kop*ek*4)} 160T${f(D[0]+8)} ${f(D[1]+8)}" stroke="${lb}" stroke-width="${f(4+kop*ek*2)}" fill="none" stroke-linecap="round"/>
 ${tut>.05?`<g opacity="${f(tut)}">${ok(110,182,170,182)}${yazi(20,200,'Hekim orta',{c:R.kuvvet,b:12})}${yazi(20,214,'falanksı tutar',{c:R.kuvvet,b:12})}</g>`:''}
 ${ek>.05?`<g opacity="${f(ek)}"><path d="M206 176A40 40 0 0 0 214 110" stroke="${R.hareket}" stroke-width="3" fill="none"/>${ok(212,122,214,104,R.hareket,3)}${yazi(392,96,'Hasta PİF’i uzatmaya çalışır',{a:'end',c:R.hareket,b:12})}</g>`:''}
 ${ek>.5?yazi(392,280,kop>.5?'DİF sert, ekstansiyonda: kopuk':'DİF gevşek: santral slip sağlam',{a:'end',c:kop>.5?R.pato:R.soluk,b:12,k:1}):''}
 ${yazi(392,40,'Santral slip',{a:'end',c:TEN,b:12,k:1})}${yazi(392,58,'Lateral bantlar',{a:'end',c:'#5d7f95',b:12})}
 ${yazi(20,290,'Yandan, sağ orta parmak',{b:12,c:R.soluk})}`},
// Avuç içi, sağ el (başparmak sağda). mod 0: Allen (yum yumruk, r/u arter basısı, sol solukluk) | mod 1: Froment (kag kâğıt, cek çekme, zay başparmak IF fleksiyonu)
el_el({mod=0,yum=0,r=0,u=0,sol=0,kag=0,cek=0,zay=0}){const der=renk(DERI,'#f6f2ee',sol),fr=mod>.5,ip=rad(lerp(0,55,zay));
 const T1=[262,196],T2=[300,150],T3=[300+Math.sin(ip)*-18,150-Math.cos(ip)*30];
 const parmak=[[124,40],[156,28],[188,32],[218,52]].map(([x,y])=>{const h=(110-y)*(1-yum*.65);return`<rect x="${x}" y="${f(110-h)}" width="26" height="${f(h+8)}" rx="12" fill="${der}" stroke="${R.soluk}" stroke-width="2"/>`}).join('');
 return`<rect x="146" y="226" width="96" height="74" fill="${der}" stroke="${R.soluk}" stroke-width="2"/><g data-v="avuc">${fr?'':parmak}<rect x="120" y="104" width="128" height="128" rx="30" fill="${der}" stroke="${R.soluk}" stroke-width="2"/></g>
 <g data-v="basparmak"><path d="M${T1[0]} ${T1[1]}L${T2[0]} ${T2[1]}L${f(T3[0])} ${f(T3[1])}" stroke="${R.soluk}" stroke-width="28" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${T1[0]} ${T1[1]}L${T2[0]} ${T2[1]}L${f(T3[0])} ${f(T3[1])}" stroke="${der}" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
 <g opacity="${fr?.25:1}"><path data-v="a_radialis" d="M228 300V240Q232 214 ${f(250)} 200" stroke="${R.damar}" stroke-width="${f(7-r*5)}" fill="none" stroke-linecap="round"/><path data-v="a_ulnaris" d="M158 300V236" stroke="${R.damar}" stroke-width="${f(7-u*5)}" fill="none" stroke-linecap="round"/>
 <path data-v="ark" d="M158 236Q160 178 200 176T246 198" stroke="${R.damar}" stroke-width="${f(5-Math.max(r,u)*2)}" fill="none" opacity="${f(1-sol*.7)}"/></g>
 ${!fr&&r>.05?`<g opacity="${f(r)}">${ok(300,262,240,262)}<circle cx="232" cy="262" r="10" fill="none" stroke="${R.kuvvet}" stroke-width="3"/></g>`:''}${!fr&&u>.05?`<g opacity="${f(u)}">${ok(90,262,146,262)}<circle cx="156" cy="262" r="10" fill="none" stroke="${R.kuvvet}" stroke-width="3"/></g>`:''}
 ${!fr?`${yazi(392,250,'A. radialis',{a:'end',c:R.damar,b:12})}${yazi(20,250,'A. ulnaris',{c:R.damar,b:12})}${yazi(20,60,'Palmar ark',{c:R.damar,b:12})}<line x1="90" y1="64" x2="168" y2="182" stroke="${R.damar}" stroke-width="1"/>`:''}
 ${!fr&&sol>.3?yazi(200,96,'Avuç soluk',{a:'middle',c:R.pato,b:13,k:1}):''}${!fr&&yum>.5?yazi(200,30,'Yumruk sıkılır',{a:'middle',c:R.hareket,b:12}):''}
 ${!fr&&u<.5&&r>.5&&sol<.5?yazi(200,96,'Ulnar arterden dolum',{a:'middle',c:R.hareket,b:13,k:1}):''}
 ${fr?`<g data-v="add_pol" opacity="${f(1-zay*.6)}"><path d="M186 120L${T1[0]-4} ${T1[1]-4}L186 214z" fill="${R.kas}" opacity=".55" stroke="${R.kas}" stroke-width="2" stroke-dasharray="${zay>.5?'5 4':'none'}"/></g>
 <path data-v="ulnar_sinir" d="M150 300V236Q150 200 180 190" stroke="${R.sinir}" stroke-width="4" fill="none" opacity="${f(1-zay*.5)}"/>
 <path data-v="fpl" d="M214 300V240Q240 220 ${T2[0]} ${T2[1]}L${f(T3[0])} ${f(T3[1]+6)}" stroke="${zay>.5?R.pato:TEN}" stroke-width="${f(3+zay*2)}" fill="none" stroke-linecap="round"/>
 ${kag>.05?`<g data-v="kagit" opacity="${f(kag)}" transform="translate(${f(-cek*18)} ${f(cek*4)})"><rect x="244" y="96" width="70" height="44" fill="#fff" stroke="${R.soluk}" stroke-width="2" transform="rotate(-20 279 118)"/></g>`:''}
 ${cek>.05?`<g opacity="${f(cek)}">${ok(330,96,370,70)}${yazi(392,52,'Hekim kâğıdı çeker',{a:'end',c:R.kuvvet,b:12})}</g>`:''}
 ${yazi(20,40,'Addüktör pollisis',{c:R.kas,b:12,k:1})}${yazi(20,56,'(ulnar sinir)',{c:R.kas,b:11})}${yazi(392,214,'FPL (median sinir)',{a:'end',c:zay>.5?R.pato:'#8a6a2a',b:12})}
 ${zay>.5?yazi(392,232,'Başparmak IF bükülür',{a:'end',c:R.pato,b:12,k:1}):''}`:''}
 ${yazi(20,290,'Avuç içi, sağ el',{b:12,c:R.soluk})}`}};
