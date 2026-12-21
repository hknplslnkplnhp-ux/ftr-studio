// Torakal bölge "İçeride ne oluyor?" sahneleri. Durum değerleri sayıdır (geçişte doğrusal karıştırılır).
import {R,f,rad,ok,yazi,dalga,zikzak,esc} from './sema-arac.js';
const omurArka=(x,y,w=26,h=16)=>`<rect x="${f(x-w/2)}" y="${f(y-h/2)}" width="${w}" height="${h}" rx="4" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2"/>`;
export const SAHNE={
// Sol: arkadan omurga (S eğrisi). Sağ: öne eğilince sırtın enine kesiti; kam>0 sağda kaburga kamburu.
torakal_skolyoz({e=0,kam=0}){const A=22,xs=i=>110+A*Math.sin((i/9)*Math.PI*1.6);
 const omur=[...Array(10)].map((_,i)=>omurArka(xs(i),40+i*22)).join('');
 const kab=[1,2,3,4,5].map(i=>{const x=xs(i),yy=40+i*22;return`<path d="M${f(x-13)} ${yy}q-40 4-62 26M${f(x+13)} ${yy}q40 4 62 26" stroke="${R.kemikC}" stroke-width="3" fill="none"/>`}).join('');
 const h=kam*30,op=f(.25+.75*e);
 return`<g data-v="kaburga">${kab}</g><g data-v="omur">${omur}</g><path data-v="egri" d="M${[...Array(10)].map((_,i)=>f(xs(i))+' '+(40+i*22)).join('L')}" stroke="${R.hareket}" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
 ${yazi(20,24,'Arkadan, dik duruş',{b:12,c:R.soluk})}
 <g opacity="${op}"><line x1="240" y1="40" x2="240" y2="250" stroke="${R.soluk}" stroke-dasharray="3 5"/>${yazi(392,24,'Öne eğilince, enine kesit',{a:'end',b:12,c:R.soluk})}
 <path data-v="kambur" d="M255 170Q280 ${f(168)} 305 160Q${f(345)} ${f(150-h)} 385 ${f(168-h*.3)}" stroke="${kam>.5?R.pato:R.kemikC}" stroke-width="4" fill="none"/>
 <path d="M255 170Q280 168 305 160Q345 150 385 168" stroke="${R.soluk}" stroke-width="1.5" stroke-dasharray="4 4" fill="none"/>
 <g transform="rotate(${f(-kam*18)} 315 190)"><ellipse cx="315" cy="205" rx="16" ry="13" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2"/><path d="M315 192v-18" stroke="${R.kemikC}" stroke-width="5"/></g>
 ${kam>.5?yazi(392,118,'Kaburga kamburu',{a:'end',c:R.pato,k:1}):''}${yazi(315,240,'Omur döner',{a:'middle',b:12,c:R.soluk})}</g>
 ${yazi(20,290,'Arkadan bakış',{b:12,c:R.soluk})}`},
// Göğüs kafesi yukarıdan enine kesit (ön yukarıda). ins: soluk (0 ver, 1 al); mez: mezura; ap/yan: sıkıştırma; kirik: sağ yan kaburgada çatlak.
torakal_kafes({ins=.5,mez=0,fark=0,ap=0,yan=0,kirik=0}){const rx=112+ins*20-yan*6,ry=74+ins*12-ap*6,cx=200,cy=150;
 const kx=cx+rx*Math.cos(rad(-25)),ky=cy-ry*Math.sin(rad(-25));
 return`<ellipse data-v="interkostal" cx="${cx}" cy="${cy}" rx="${f(rx-10)}" ry="${f(ry-10)}" fill="none" stroke="${R.kas}" stroke-width="5" opacity=".55"/>
 <ellipse data-v="kaburga" cx="${cx}" cy="${cy}" rx="${f(rx)}" ry="${f(ry)}" fill="none" stroke="${R.kemikC}" stroke-width="11"/><ellipse cx="${cx}" cy="${cy}" rx="${f(rx)}" ry="${f(ry)}" fill="none" stroke="${R.kemik}" stroke-width="6"/>
 <rect data-v="sternum" x="186" y="${f(cy-ry-8)}" width="28" height="16" rx="4" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2"/>
 <g data-v="omur"><ellipse cx="200" cy="${f(cy+ry-22)}" rx="20" ry="14" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2"/><path d="M200 ${f(cy+ry-8)}v18" stroke="${R.kemikC}" stroke-width="6"/></g>
 ${yazi(200,f(cy-ry+28),'Sternum',{a:'middle',b:12,c:R.soluk})}${yazi(200,f(cy+ry-44),'Omur',{a:'middle',b:12,c:R.soluk})}${yazi(20,24,'Kaburga',{c:R.kemikC})}${yazi(20,42,'İnterkostal kas',{b:12,c:R.kas})}
 ${mez?`<ellipse data-v="mezura" cx="${cx}" cy="${cy}" rx="${f(rx+9)}" ry="${f(ry+9)}" fill="none" stroke="${R.sinir}" stroke-width="3" stroke-dasharray="7 4"/>${yazi(392,24,ins>.7?'Soluk al: çevre büyür':ins<.3?'Soluk ver: çevre küçülür':'Mezura',{a:'end',c:R.sinirC})}`:''}
 ${fark?yazi(392,42,'Fark = ekspansiyon',{a:'end',c:R.hareket,k:1}):''}
 <g data-v="kuvvet">${ap?ok(200,f(cy-ry-46),200,f(cy-ry-12))+ok(200,296,200,f(cy+ry+14)):''}${yan?ok(12,150,f(cx-rx-10),150)+ok(388,150,f(cx+rx+10),150):''}</g>
 ${kirik?`<g data-v="kirik" opacity="${f(kirik)}"><path d="M${f(kx-6)} ${f(ky-12)}l12 6-10 6 12 6" stroke="${R.pato}" stroke-width="4" fill="none"/>${kirik>.8?`<circle cx="${f(kx)}" cy="${f(ky)}" r="20" fill="none" stroke="${R.pato}" stroke-width="3" stroke-dasharray="4 4"/>`+yazi(392,94,'Uzakta keskin ağrı',{a:'end',c:R.pato,k:1}):''}</g>`:''}
 ${yazi(20,290,'Yukarıdan kesit, ön yukarıda',{b:12,c:R.soluk})}`},
// Tek torakal omur yukarıdan (arka yukarıda): diken, transvers çıkıntılar, kostotransvers eklemler, kaburgalar.
// pa: dikene arkadan öne itme | kot: sol görüntüdeki kaburga açısına itme | rot: dönme (−1..1) | kisit: sert/ağrılı işareti
torakal_segment({pa=0,kot=0,rot=0,kisit=0}){const dy=pa*6,a=rot*22;
 const govde=`<g transform="rotate(${f(a)} 200 160)">
 <g data-v="kaburga"><path d="M122 105Q58 110 50 200Q54 262 130 285" stroke="${R.kemikC}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M278 105Q342 110 350 200Q346 262 270 285" stroke="${R.kemikC}" stroke-width="12" fill="none" stroke-linecap="round"/>
 <path d="M122 105Q58 110 50 200Q54 262 130 285M278 105Q342 110 350 200Q346 262 270 285" stroke="${R.kemik}" stroke-width="7" fill="none" stroke-linecap="round"/></g>
 <g data-v="omur" transform="translate(0 ${f(dy)})"><ellipse cx="200" cy="200" rx="40" ry="32" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2"/>
 <path d="M178 176L165 122L124 106M222 176L235 122L276 106M165 122Q200 100 235 122" stroke="${R.kemikC}" stroke-width="9" fill="none" stroke-linejoin="round"/>
 <rect data-v="diken" x="193" y="46" width="14" height="66" rx="5" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2"/>
 <g data-v="faset"><rect x="172" y="122" width="14" height="10" rx="2" fill="${R.disk}"/><rect x="214" y="122" width="14" height="10" rx="2" fill="${R.disk}"/></g></g>
 <g data-v="kt_eklem"><circle cx="122" cy="105" r="8" fill="${R.disk}" stroke="${R.kemikC}" stroke-width="2"/><circle cx="278" cy="105" r="8" fill="${R.disk}" stroke="${R.kemikC}" stroke-width="2"/></g></g>`;
 return`${govde}${yazi(200,206,'Omur cismi',{a:'middle',b:12,c:R.soluk})}${yazi(214,30,'Diken çıkıntısı',{b:12,c:R.soluk})}${yazi(392,86,'Kostotransvers eklem',{a:'end',b:12,c:R.soluk})}
 <g data-v="kuvvet">${pa?ok(200,6,200,f(40+dy)):''}${kot?ok(72,58,f(72),f(108+kot*4))+yazi(20,48,'Kaburga açısı',{b:12,c:R.kuvvet}):''}</g>
 ${rot?`<path d="M60 34Q110 12 160 34" stroke="${R.hareket}" stroke-width="3" fill="none"/>${rot>0?ok(142,26,162,36,R.hareket,3):ok(78,26,58,36,R.hareket,3)}${yazi(20,58,rot>0?'Sağa dönme':'Sola dönme',{c:R.hareket})}`:''}
 ${kisit?`<circle cx="${kot?122:200}" cy="${kot?105:110}" r="${f(16+kisit*10)}" fill="none" stroke="${R.pato}" stroke-width="3" stroke-dasharray="4 4"/>${yazi(392,250,'Sert ya da ağrılı',{a:'end',c:R.pato,k:1})}`:''}
 ${yazi(20,290,'Yukarıdan, tek omur',{b:12,c:R.soluk})}`}};
