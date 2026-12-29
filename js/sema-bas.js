// Baş-boyun bölgesi "İçeride ne oluyor?" sahneleri: şematik, ölçüsüz SVG (viewBox 400×300, yalnız iç içerik döner).
// bas_kanal: semisirküler kanal ve kristaller | bas_vor: üstten baş-göz-gövde | bas_tme: yandan çene eklemi | bas_cene: önden çene
import {R,f,rad,ok,yazi,dalga,zikzak,esc} from './sema-arac.js';
const cx=190,cy=160,r=82,nok=(a,rr=r)=>[cx+Math.cos(rad(a))*rr,cy+Math.sin(rad(a))*rr];
export const SAHNE={
// aci: baş konumu (−1…1; kanal döner), oto: kristallerin yerden konumu (0 = kupula yanında, 1 = en alt nokta), nis: nistagmus (0-1), yatay: 1 = yatay kanal
bas_kanal({aci=0,oto=0,nis=0,yatay=0}){const rot=aci*60,amp=-150+rot,s0=amp+30,oa=s0+(((90-s0+540)%360)-180)*oto,
 kp=nok(amp),kl=nok(amp,r+32),ks=Math.max(0,Math.min(1,oto))*nis,yat=yatay>.5;
 const dots=[-12,-6,0,6,12].map((d,i)=>{const q=nok(oa+d*.6,r+(i%2?4:-4));return`<circle cx="${f(q[0])}" cy="${f(q[1])}" r="4.5" fill="${R.pato}"/>`}).join('');
 return`<circle data-v="kanal" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#9cc3d5" stroke-width="22"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#4f7f95" stroke-width="1.5" stroke-dasharray="4 5"/>
 <g data-v="kupula"><circle cx="${f(kp[0])}" cy="${f(kp[1])}" r="20" fill="#cfe2ea" stroke="#4f7f95" stroke-width="2"/><path d="M${f(kp[0])} ${f(kp[1]-16)}q${f(10*ks)} 16 0 32" stroke="${ks>.3?R.pato:R.sinirC}" stroke-width="5" fill="none" stroke-linecap="round"/></g>
 <g data-v="otokonya">${dots}</g>
 ${yazi(f(kl[0]),f(kl[1]+4),'Kupula',{a:'middle',c:R.sinirC})}
 ${ok(40,112,40,176,R.soluk,3)}${yazi(20,198,'Yerçekimi',{c:R.soluk})}
 <g data-v="goz" transform="translate(338 74)"><ellipse rx="34" ry="18" fill="#fff" stroke="${R.soluk}" stroke-width="2"/><circle cx="${f(yatay>.5?nis*6:0)}" cy="${f(yatay>.5?0:-nis*4)}" r="9" fill="${R.yazi}"/></g>
 ${nis>.05?`<g opacity="${f(Math.min(1,nis))}">${yat?ok(312,112,366,112,R.hareket,3)+ok(366,124,312,124,R.hareket,3):ok(338,128,338,104,R.hareket,3)+`<path d="M318 112a22 14 0 0 0 40 0" stroke="${R.hareket}" stroke-width="3" fill="none"/>`}${yazi(392,150,'Nistagmus',{a:'end',c:R.hareket,k:1})}</g>`:''}
 ${yazi(20,24,yat?'Yatay kanal':'Arka kanal',{b:15,k:1})}<circle cx="282" cy="268" r="4.5" fill="${R.pato}"/>${yazi(392,272,'Kristaller (otokonya)',{a:'end',c:R.pato})}
 ${yazi(20,290,yat?'Üstten, sağ iç kulak (şematik)':'Yandan, sağ iç kulak (şematik)',{b:12,c:R.soluk})}`},
// Üstten baş ve gövde. bas: başın sağa dönmesi (°), kay: gözler başla kayar (0-1), sak: düzeltici sakkad (0-1), itis: hızlı itiş, gov: gövde dönmesi (°, baş sabit), takip: hedef hareketli
bas_vor({bas=0,kay=0,sak=0,itis=0,gov=0,takip=0}){const hx=200,hy=160,gx=hx+kay*bas*3.2,c=sak>.3||kay>.3?R.pato:R.hareket;
 const eyes=[-16,16].map(d=>{const a=rad(bas);return[hx+d*Math.cos(a)+30*Math.sin(a),hy+d*Math.sin(a)-30*Math.cos(a)]});
 const yon=Math.abs(gov)>8;
 return`<g transform="rotate(${f(gov*.5)} ${hx} 230)" data-v="govde"><ellipse cx="${hx}" cy="230" rx="80" ry="26" fill="#dfe7e0" stroke="${R.soluk}" stroke-width="2"/></g>
 <rect data-v="boyun" x="${hx-18}" y="192" width="36" height="26" rx="8" fill="${yon?'#f1d3cf':'#dfe7e0'}" stroke="${yon?R.kas:R.soluk}" stroke-width="2"/>
 <g data-v="bas" transform="rotate(${f(bas)} ${hx} ${hy})"><circle cx="${hx}" cy="${hy}" r="42" fill="#dfe7e0" stroke="${R.soluk}" stroke-width="2"/><path d="M${hx-8} ${hy-40}l8-14 8 14z" fill="#dfe7e0" stroke="${R.soluk}" stroke-width="2"/>
 <g data-v="vest"><circle cx="${hx-44}" cy="${hy}" r="7" fill="#9cc3d5" stroke="#4f7f95" stroke-width="2"/><circle cx="${hx+44}" cy="${hy}" r="7" fill="${itis&&kay+sak>0?R.pato:'#9cc3d5'}" stroke="#4f7f95" stroke-width="2"/></g></g>
 <g data-v="goz">${eyes.map(e=>`<circle cx="${f(e[0])}" cy="${f(e[1])}" r="6" fill="${R.yazi}"/><line x1="${f(e[0])}" y1="${f(e[1])}" x2="${f(gx)}" y2="52" stroke="${c}" stroke-width="1.5" stroke-dasharray="4 4"/>`).join('')}</g>
 <g data-v="hedef"><line x1="120" y1="44" x2="280" y2="44" stroke="${R.soluk}" stroke-width="1.5" stroke-dasharray="3 5" opacity="${f(.3+takip*.7)}"/><circle cx="${hx}" cy="44" r="8" fill="${R.kuvvet}"/>${takip>.05?`<g opacity="${f(takip)}">${ok(214,30,262,30,R.kuvvet,2.5)}${ok(186,30,138,30,R.kuvvet,2.5)}</g>`:''}</g>${yazi(112,48,'Hedef',{a:'end',c:R.kuvvet})}
 ${sak>.05?`<g opacity="${f(sak)}">${ok(hx+40,66,hx+10,56,R.pato,3)}${yazi(392,84,'Düzeltici sakkad',{a:'end',c:R.pato,k:1})}</g>`:''}
 ${itis>.05?`<g opacity="${f(itis)}">${ok(276,170,282,206,R.hareket,3)}${yazi(392,150,'Hızlı itiş',{a:'end',c:R.hareket})}</g>`:''}
 ${yon?yazi(392,290,'Gövde döndü, baş sabit',{a:'end',c:R.kas,k:1}):''}${yazi(20,290,'Üstten görünüm',{b:12,c:R.soluk})}`},
// Yandan sağ çene eklemi (yüz solda). ac: ağız açıklığı (0-1), cet: cetvel, yuk: eklem yükü, isir: rulo ısırma, agri: ağrı, kas: kas vurgusu, palp: parmak, kl: klik
bas_tme({ac=0,cet=0,yuk=0,isir=0,agri=0,kas=0,palp=0,kl=0}){const kx=200-ac*52,ky=104+ac*22,dx=kx-14+ac*4,dy=88+ac*22-(kl>.5?0:0),a=-ac*26;
 const T=(x,y)=>{const c=Math.cos(rad(a)),s=Math.sin(rad(a));return[kx+x*c-y*s,ky+x*s+y*c]},ang=T(8,92),bur=T(-118,88),ust=[78,176];
 return`<path d="M250 12L180 96" stroke="${R.kas}" stroke-width="26" stroke-linecap="round" opacity="${f(.18+kas*.5)}" data-v="temporal"/>
 <path data-v="fossa" d="M300 60H118V112Q135 136 150 124Q172 86 200 82Q232 80 262 120H300z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="3"/>
 <rect x="${ust[0]}" y="${ust[1]}" width="76" height="12" rx="4" fill="#fff" stroke="${R.kemikC}" stroke-width="2"/><path d="M60 150Q70 140 118 130V176H60z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2"/>
 <g transform="translate(${f(kx)} ${f(ky)}) rotate(${f(a)})"><path d="M-14 6L-8 92L-118 96L-122 84L-24 80L-30 20z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><rect x="-116" y="72" width="76" height="10" rx="4" fill="#fff" stroke="${R.kemikC}" stroke-width="2"/></g>
 <ellipse data-v="kondil" cx="${f(kx)}" cy="${f(ky)}" rx="20" ry="16" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>
 <ellipse data-v="disk" cx="${f(dx+ (kl>.5?8:0))}" cy="${f(dy)}" rx="20" ry="5.5" fill="#4f7f95"/>
 <path data-v="masseter" d="M150 128L${f(ang[0])} ${f(ang[1])}" stroke="${R.kas}" stroke-width="22" stroke-linecap="round" opacity="${f(.2+kas*.55)}"/>
 ${agri>.05?`<circle cx="${f(kx)}" cy="${f(ky)}" r="32" fill="none" stroke="${R.pato}" stroke-width="3" stroke-dasharray="5 4" opacity="${f(agri)}"/>`:''}
 <circle cx="318" cy="104" r="14" fill="#f6efe2" stroke="${R.soluk}" stroke-width="2"/>${yazi(318,138,'Kulak',{a:'middle',c:R.soluk,b:12})}
 ${palp>.05?`<g opacity="${f(palp)}"><rect x="${f(kx+24)}" y="${f(ky-9)}" width="52" height="18" rx="9" fill="#f1d3cf" stroke="${R.kuvvet}" stroke-width="2"/>${yazi(392,170,'Parmak ucu kondilde',{a:'end',c:R.kuvvet,b:12})}</g>`:''}
 ${kl>.05?`<g opacity="${f(kl)}"><path d="M${f(dx-30)} ${f(dy-14)}l-8-8m14 2l-2-12m12 12l6-10" stroke="${R.hareket}" stroke-width="3"/>${yazi(392,24,'Klik: disk kondilin üstüne oturur',{a:'end',c:R.hareket,k:1})}</g>`:''}
 ${yuk>.05?`<g opacity="${f(yuk)}">${ok(f(kx),f(ky+64),f(kx),f(ky+22),R.kuvvet,4)}${yazi(20,48,'Eklem yükleniyor',{c:R.kuvvet})}</g>`:''}
 ${isir>.05?`<g opacity="${f(isir)}"><rect x="94" y="187" width="26" height="12" rx="6" fill="#fff" stroke="${R.kuvvet}" stroke-width="2"/>${yazi(20,226,'Rulo ısırma',{c:R.kuvvet})}</g>`:''}
 ${cet>.05?`<g data-v="cetvel" opacity="${f(cet)}"><line x1="70" y1="188" x2="${f(bur[0]+46)}" y2="${f(bur[1]-14)}" stroke="${R.kuvvet}" stroke-width="3"/>${yazi(30,250,'Kesici dişler arası, mm',{c:R.kuvvet})}</g>`:''}
 ${yazi(98,114,'Tümsek',{a:'end',c:R.kemikC,b:12})}${yazi(392,80,'Eklem çukuru',{a:'end',c:R.kemikC,b:12})}${yazi(262,50,'Temporal',{c:R.kas,b:12})}
 ${yazi(f(kx+26),f(ky+40),'Kondil',{c:R.kemikC,b:12})}${yazi(232,222,'Masseter',{c:R.kas,b:12})}${yazi(392,200,'Disk',{a:'end',c:'#4f7f95',b:12})}<line x1="358" y1="196" x2="${f(dx+22)}" y2="${f(dy)}" stroke="#4f7f95" stroke-width="1"/>
 ${yazi(20,290,'Yandan, sağ çene eklemi',{b:12,c:R.soluk})}`},
// Önden çene. ac: açıklık (0-1), lat: yana kaydırma (+ hastanın sağına), sapma: açmada sapma, cet: ölçüm
bas_cene({ac=0,lat=0,sapma=0,cet=0}){const dx=-lat*40,dy=ac*45,sap=Math.abs(dx)>8;
 return`<g data-v="pterygoid"><path d="M108 76L150 98" stroke="${R.kas}" stroke-width="12" stroke-linecap="round" opacity="${f(.2+Math.max(0,-lat)*.65)}"/><path d="M292 76L250 98" stroke="${R.kas}" stroke-width="12" stroke-linecap="round" opacity="${f(.2+Math.max(0,lat)*.65)}"/></g>
 <g data-v="kondil"><circle cx="108" cy="70" r="14" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><circle cx="292" cy="70" r="14" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/></g>
 <rect x="140" y="112" width="120" height="16" rx="5" fill="#fff" stroke="${R.kemikC}" stroke-width="2"/>
 <path d="M108 84L${f(122+dx*.5)} ${f(168+dy*.6)}Q${f(200+dx)} ${f(236+dy)} ${f(278+dx*.5)} ${f(168+dy*.6)}L292 84" stroke="${R.kemikC}" stroke-width="10" fill="none" stroke-linejoin="round"/>
 <rect x="${f(150+dx)}" y="${f(132+dy)}" width="100" height="14" rx="5" fill="#fff" stroke="${R.kemikC}" stroke-width="2"/>
 <g data-v="orta"><line x1="200" y1="60" x2="200" y2="128" stroke="${R.soluk}" stroke-width="2" stroke-dasharray="4 4"/><line x1="${f(200+dx)}" y1="${f(130+dy)}" x2="${f(200+dx)}" y2="${f(150+dy)}" stroke="${sap?R.pato:R.hareket}" stroke-width="3"/></g>
 ${cet>.05&&sap?`<g data-v="cetvel" opacity="${f(cet)}"><line x1="200" y1="${f(158+dy)}" x2="${f(200+dx)}" y2="${f(158+dy)}" stroke="${R.kuvvet}" stroke-width="3"/><line x1="200" y1="${f(152+dy)}" x2="200" y2="${f(164+dy)}" stroke="${R.kuvvet}" stroke-width="2"/>${yazi(200,f(182+dy),'Orta hatlar arası, mm',{a:'middle',c:R.kuvvet,b:12})}</g>`:''}
 ${sapma>.5&&ac>.5?yazi(392,290,'Açmada sağa sapma',{a:'end',c:R.pato,k:1}):''}
 ${yazi(208,56,'Orta hat',{c:R.soluk,b:12})}${yazi(20,24,'Hastanın sağı',{c:R.soluk,b:12})}${yazi(392,24,'Hastanın solu',{a:'end',c:R.soluk,b:12})}${yazi(392,46,'Lateral pterygoid',{a:'end',c:R.kas,b:12})}
 ${yazi(20,290,'Önden görünüm',{b:12,c:R.soluk})}`}};
