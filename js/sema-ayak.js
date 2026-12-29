// Ayak ve ayak bileği için "İçeride ne oluyor?" sahneleri: elle çizilmiş, ölçüsüz şematik SVG (viewBox 400×300; yalnız iç içerik döner).
// Sahne durumları data/testler-ayak.js içindeki DURUM'dadır; değerler sayıdır ve adımlar arasında doğrusal karıştırılır.
import {R,f,rad,ok,yazi,dalga,zikzak,esc} from './sema-arac.js';
const BAG='#4f7f95',DERI='#dfe7e0',TEN='#d9c7a0';
// (x,y) noktasını (cx,cy) çevresinde a derece döndürür (SVG rotate ile aynı yön)
const don=(x,y,cx,cy,a)=>{const c=Math.cos(rad(a)),s=Math.sin(rad(a));return[cx+(x-cx)*c-(y-cy)*s,cy+(x-cx)*s+(y-cy)*c]};
const cizgi=(a,b,c,w=2)=>`<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${c}" stroke-width="${w}"/>`;
const kemik=(d,v,ek='')=>`<path ${v?`data-v="${v}" `:''}d="${d}" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5" ${ek}/>`;
const not=t=>yazi(20,290,t,{b:12,c:R.soluk});

export const SAHNE={
// Dıştan sağ ayak bileği (topuk solda, parmaklar sağda). on: talusun öne kayması, kuv: çekme/sabitleme okları, yirtik: ATFL kopuk,
// kars: karşılaştırma notu; Ottawa: dm dış malleol arka kenarı, im iç malleol notu, mt beşinci metatars tabanı ve navikula, yuk dört adım.
ayak_yan({on=0,kuv=0,yirtik=0,kars=0,dm=0,im=0,mt=0,yuk=0}){const dx=on*16,ott=dm+im+mt+yuk>0;
 const atflC=yirtik>.5?R.pato:BAG,a1=[184,168],a2=[244+dx,170];const orta=[(a1[0]+a2[0])/2,(a1[1]+a2[1])/2];
 const atfl=yirtik>.5&&on>.3?`${cizgi(a1,[orta[0]-6,orta[1]],atflC,6)}${cizgi([orta[0]+6,orta[1]],a2,atflC,6)}`:cizgi(a1,a2,atflC,6);
 return`<line x1="60" y1="254" x2="392" y2="254" stroke="${R.soluk}" stroke-width="2" stroke-dasharray="6 6"/>
 <g transform="translate(${f(dx)} 0)">${kemik('M224 186L120 184Q100 200 104 236L204 242Q224 220 224 186Z','kalkaneus')}${kemik('M254 160L340 222Q364 236 360 250L220 250L204 242Q230 214 250 186Z','')}
 <ellipse data-v="talus" cx="214" cy="166" rx="40" ry="22" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>
 <circle data-v="mt5" cx="250" cy="242" r="${f(7+mt*3)}" fill="${mt>.5?R.pato:R.kemik}" fill-opacity="${mt>.5?.45:1}" stroke="${mt>.5?R.pato:R.kemikC}" stroke-width="2.5"/></g>
 ${kemik('M188 0H250V128Q250 142 236 144H202Q188 142 188 128Z','tibia')}
 ${kemik('M160 0H186V154Q188 178 173 182Q158 178 160 154Z','fibula')}
 <g data-v="atfl">${atfl}</g><g data-v="cfl">${cizgi([173,182],[148+dx,214],BAG,6)}</g>
 ${ott?'':`${yazi(f(214+dx),171,'Talus',{a:'middle',b:11,c:R.kemikC})}${yazi(f(160+dx),222,'Kalkaneus',{a:'middle',b:11,c:R.kemikC})}`}
 ${yazi(258,22,'Tibia',{c:R.kemikC})}${yazi(152,22,'Fibula',{a:'end',c:R.kemikC})}
 ${ott?'':`<path d="M298 136L238 166" stroke="${R.soluk}" stroke-width="1"/>${yazi(300,140,'ATFL',{c:atflC,k:1})}<path d="M64 204L156 206" stroke="${R.soluk}" stroke-width="1"/>${yazi(60,208,'CFL',{a:'end',c:BAG,k:1})}`}
 ${kuv>0?`<g opacity="${f(kuv)}">${ok(26,214,92,214)}${yazi(20,198,'Öne çek',{c:R.kuvvet,b:12})}${ok(330,70,258,70,R.soluk,3)}${yazi(392,58,'Tibia sabit',{a:'end',c:R.soluk})}</g>`:''}
 ${on>.5&&yirtik>.5?yazi(392,118,'Talus öne kayar',{a:'end',c:R.pato,k:1}):''}
 ${kars>.5?yazi(392,96,'Sağlam tarafla karşılaştır',{a:'end',c:R.soluk}):''}
 ${dm>0?`<g opacity="${f(dm)}"><path data-v="malleol" d="M155 100V176Q158 190 173 189" stroke="${R.pato}" stroke-width="5" fill="none" stroke-dasharray="7 4"/>${yazi(148,110,'Arka kenar, alt 6 cm',{a:'end',c:R.pato})}${yazi(148,127,'ve malleol ucu',{a:'end',c:R.pato})}</g>`:''}
 ${mt>.5?yazi(250,276,'5. metatars tabanı',{a:'middle',b:12,c:R.pato}):''}
 ${im>.5?yazi(392,290,'İçte: iç malleol arka kenarı ve ucu',{a:'end',b:12,c:R.pato}):mt>.5?yazi(392,290,'İçte: navikula',{a:'end',b:12,c:R.pato}):''}
 ${yuk>0?`<g opacity="${f(yuk)}" fill="${R.hareket}">${[0,1,2,3].map(i=>`<ellipse cx="${300+i*24}" cy="${i%2?40:52}" rx="7" ry="11"/>`).join('')}${yazi(392,84,'Dört adım?',{a:'end',c:R.hareket,k:1})}</g>`:''}
 ${not('Dıştan, sağ ayak')}`},

// Önden sağ ayak bileği (fibula solda). tilt: talus-kalkaneus inversiyonu, ay: sindesmoz açılması, sq: baldırdan sıkma, er: dış rotasyon,
// agri: sindesmoz ağrısı, yirtik: bağ yaralı, kars: karşılaştırma notu.
ayak_on({tilt=0,ay=0,sq=0,er=0,agri=0,yirtik=0,kars=0}){const fx=-ay*12,a=-tilt*14,P=[242,158];
 const cflB=don(124,240,...P,a),delB=don(232,246,...P,a),sinC=yirtik>.5&&ay>.3?R.pato:BAG;
 return`<g transform="translate(${f(fx)} 0)">${kemik('M80 0H108V172Q110 204 94 210Q78 204 80 172Z','fibula')}</g>
 ${kemik('M126 0H270V196Q270 212 256 214Q242 212 242 196V158H138Q126 158 126 146Z','tibia')}
 <g data-v="sindesmoz" stroke="${sinC}" stroke-width="3" ${sinC===R.pato?'stroke-dasharray="4 3"':''}>${[112,120,128,136,144].map(yy=>`<line x1="${f(108+fx)}" y1="${yy}" x2="126" y2="${yy+6}"/>`).join('')}</g>
 <g transform="rotate(${f(a)} ${P[0]} ${P[1]})">${kemik('M112 164Q176 146 240 164L240 204L112 204Z','talus')}<rect data-v="kalkaneus" x="116" y="210" width="122" height="48" rx="12" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>
 ${yazi(176,190,'Talus',{a:'middle',b:11,c:R.kemikC})}${yazi(177,240,'Kalkaneus',{a:'middle',b:11,c:R.kemikC})}</g>
 ${tilt>.3?`<path d="M110 158L138 159L113 ${f(164+tilt*12)}Z" fill="${R.pato}" opacity="${f(tilt)}"/>`:''}
 <path data-v="cfl" d="M${f(94+fx)} 206L${f(cflB[0])} ${f(cflB[1])}" stroke="${yirtik>.5&&tilt>.5?R.pato:BAG}" stroke-width="6" stroke-linecap="round" ${yirtik>.5&&tilt>.5?'stroke-dasharray="7 5"':''}/>
 <path data-v="deltoid" d="M256 212L${f(delB[0])} ${f(delB[1])}" stroke="${BAG}" stroke-width="7" stroke-linecap="round"/>
 ${yazi(72,36,'Fibula',{a:'end',c:R.kemikC})}${yazi(280,110,'Tibia',{c:R.kemikC})}
 <path d="M74 124L116 126" stroke="${R.soluk}" stroke-width="1"/>${yazi(72,128,'Sindesmoz',{a:'end',c:sinC,k:1})}
 <path d="M74 232L104 228" stroke="${R.soluk}" stroke-width="1"/>${yazi(72,236,'CFL',{a:'end',c:BAG,k:1})}
 <path d="M278 230L262 226" stroke="${R.soluk}" stroke-width="1"/>${yazi(282,234,'Deltoid',{c:BAG,k:1})}
 ${sq>0?`<g opacity="${f(sq)}">${ok(14,64,74,64)}${ok(386,64,278,64)}${yazi(392,48,'Baldırdan sık',{a:'end',c:R.kuvvet,k:1})}</g>`:''}
 ${agri>0?`<g opacity="${f(agri)}"><circle cx="${f(117+fx/2)}" cy="130" r="18" fill="none" stroke="${R.pato}" stroke-width="3" stroke-dasharray="5 4"/>${yazi(392,150,'Ağrı burada',{a:'end',c:R.pato,k:1})}</g>`:''}
 ${er>0?`<g opacity="${f(er)}"><path d="M172 276Q204 292 232 274" stroke="${R.hareket}" stroke-width="3" fill="none"/>${ok(224,279,238,270,R.hareket,3)}${yazi(392,272,'Ayak dışa döner',{a:'end',c:R.hareket,k:1})}</g>`:''}
 ${tilt>0?`<g opacity="${f(tilt)}">${ok(60,240,84,272,R.hareket,3)}${yazi(392,272,'Topuk içe devrilir',{a:'end',c:R.hareket,k:1})}</g>`:''}
 ${kars>.5?yazi(392,20,'Sağlam tarafla karşılaştır',{a:'end',c:R.soluk}):''}
 ${not('Önden, sağ ayak bileği')}`},

// İçten sağ bacak ve ayak (topuk sağda, parmaklar solda). sik: baldır sıkma, pf: pasif plantar fleksiyon, kopuk: Aşil kopuk,
// mtp: başparmak dorsifleksiyonu (ırgat), ag: topuk altı ağrısı, topuk: topuk kaldırma, tek: tek ayak, sayi: tekrar sayısı.
ayak_arka({sik=0,pf=0,kopuk=0,mtp=0,ag=0,topuk=0,tek=0,sayi=0}){const MT=[86,250],AB=[224,196],aT=-topuk*22,aP=-pf*20;
 const ayk=q=>{const r=don(q[0],q[1],...AB,aP);return don(r[0],r[1],...MT,aT)};const A2=ayk(AB),dx=A2[0]-AB[0],dy=A2[1]-AB[1];
 const H=ayk([250,250]),AK=ayk([264,198]),T=don(50,252,86,246,mtp*35),kemer=14+mtp*10,fasC=ag>.5?R.pato:BAG;
 return`<line x1="20" y1="252" x2="320" y2="252" stroke="${R.soluk}" stroke-width="2" stroke-dasharray="6 6"/>
 <g transform="translate(${f(dx)} ${f(dy)})"><path d="M176 0L184 176Q188 196 210 200L262 198Q272 172 268 136Q296 84 284 0Z" fill="${DERI}" stroke="${R.soluk}" stroke-width="2"/>
 <path data-v="triseps" transform="translate(256 0) scale(${f(1-sik*.22)} 1) translate(-256 0)" d="M250 8Q304 60 286 120Q276 142 262 152Q246 110 250 8Z" fill="${R.kas}" opacity=".85"/></g>
 <g data-v="akilles" stroke="${kopuk>.5?R.pato:TEN}" stroke-width="10" stroke-linecap="round">${kopuk>.5?`<line x1="${f(262+dx)}" y1="${f(150+dy)}" x2="${f(263+dx)}" y2="${f(166+dy)}"/><line x1="${f((263+dx+AK[0])/2)}" y1="${f((180+dy+AK[1])/2)}" x2="${f(AK[0])}" y2="${f(AK[1])}"/>`:`<line x1="${f(262+dx)}" y1="${f(150+dy)}" x2="${f(AK[0])}" y2="${f(AK[1])}"/>`}</g>
 <g transform="rotate(${f(aT)} ${MT[0]} ${MT[1]}) rotate(${f(aP)} ${AB[0]} ${AB[1]})">${kemik('M222 192Q272 186 282 214Q284 240 264 248L222 250Z','kalkaneus')}${kemik(`M226 188L132 210L86 236L86 250Q150 ${f(250-kemer*2)} 222 250Z`,'')}</g>
 <g transform="rotate(${f(mtp*35)} 86 246)">${kemik('M86 236L40 240Q28 246 38 252L86 252Z','parmak')}</g>
 <path data-v="plantar_fasya" d="M${f(H[0])} ${f(H[1])}Q160 ${f(254-mtp*6)} 86 252L${f(T[0])} ${f(T[1])}" stroke="${fasC}" stroke-width="${f(4+mtp*3)}" fill="none" stroke-linecap="round"/>
 ${ag>0?`<g opacity="${f(ag)}"><circle cx="${f(H[0])}" cy="${f(H[1])}" r="11" fill="none" stroke="${R.pato}" stroke-width="3"/>${yazi(392,276,'Topuk alt-iç yüzü',{a:'end',c:R.pato,k:1})}</g>`:''}
 ${yazi(f(302+dx),f(140+dy),'Baldır kası',{c:R.kas})}${yazi(f(292+dx),f(182+dy),'Aşil',{c:R.kemikC})}${yazi(150,276,'Plantar fasya',{a:'middle',b:12,c:BAG})}
 ${sik>0?`<g opacity="${f(sik)}">${ok(372,76,304,76)}${yazi(392,60,'Baldırı sık',{a:'end',c:R.kuvvet,k:1})}</g>`:''}
 ${pf>.5&&kopuk<.5?`${ok(52,194,44,228,R.hareket,3)}${yazi(20,180,'Ayak aşağı iner',{c:R.hareket,k:1})}`:''}
 ${kopuk>.5&&sik>.5?yazi(20,180,'Ayak kıpırdamaz',{c:R.pato,k:1}):''}
 ${mtp>.5?`${ok(28,226,38,196,R.hareket,3)}${yazi(20,180,'Fasya gerilir',{c:R.hareket,k:1})}`:''}
 ${topuk>.3?ok(330,250,330,200,R.hareket,3):''}
 ${sayi>=.5?yazi(392,24,Math.round(sayi)+' tekrar',{a:'end',c:R.hareket,k:1,b:15}):tek>.5?yazi(392,24,'Tek ayak',{a:'end',c:R.soluk,k:1}):''}
 ${not('İçten, sağ ayak')}`},

// Sinir sıkışmaları. b<.5: içten tarsal tünel (vur: Tinel vuruşu, tin: tabana yayılım, df: dorsifleksiyon-eversiyon germe);
// b≥.5: tabandan ön ayak, Morton nöroması (sik: yandan sıkma, bas: ara boşluğa bası, klik).
ayak_sinir({b=0,vur=0,tin=0,df=0,sik=0,bas=0,klik=0}){
 if(b<.5){const gg=Math.min(1,.35+df*.65),sc=tin>.5?R.pato:R.sinir;
  return`<line x1="20" y1="252" x2="330" y2="252" stroke="${R.soluk}" stroke-width="2" stroke-dasharray="6 6"/>
 ${kemik('M240 196Q300 192 310 222Q310 248 288 252L238 252Z','kalkaneus')}${kemik('M226 186L150 196L80 230L64 252L238 252Z','')}
 <ellipse data-v="navikula" cx="178" cy="208" rx="16" ry="11" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>
 ${kemik('M222 0H272V150Q272 182 248 182Q226 182 222 160Z','tibia')}
 <g data-v="n_tibialis" stroke="${sc}" stroke-width="6" fill="none" stroke-linecap="round"><path d="${dalga([[306,0],[290,120],[276,196],[244,234]],gg,6,7)}"/><path d="${dalga([[244,234],[150,238],[74,244]],gg,4,7)}" stroke-width="4"/><path d="M244 234Q190 250 110 249" stroke-width="4"/></g>
 <path data-v="retinakulum" d="M252 182Q292 186 304 216" stroke="${R.kemikC}" stroke-width="7" fill="none" stroke-linecap="round"/>
 ${yazi(214,24,'Tibia',{a:'end',c:R.kemikC})}${yazi(392,100,'Tibial sinir',{a:'end',c:R.sinirC,k:1})}${yazi(392,180,'Retinakulum',{a:'end',c:R.kemikC})}${yazi(178,180,'Navikula',{a:'middle',b:11,c:R.kemikC})}
 ${vur>0?`<g opacity="${f(vur)}">${ok(372,150,302,194)}${yazi(392,136,'Parmakla vur',{a:'end',c:R.kuvvet,k:1})}</g>`:''}
 ${tin>0?`<g opacity="${f(tin)}" stroke="${R.kuvvet}" stroke-width="3" fill="none">${[210,160,110].map(x=>`<path d="${zikzak(x,256,276,5)}"/>`).join('')}</g>${yazi(20,30,'Tabana karıncalanma',{c:R.kuvvet,k:1})}`:''}
 ${df>0?`<g opacity="${f(df)}">${ok(40,226,56,192,R.hareket,3)}${yazi(20,52,'Ayak yukarı ve dışa,',{c:R.hareket})}${yazi(20,70,'parmaklar yukarı: 5–10 sn',{c:R.hareket})}</g>`:''}
 ${not('İçten, sağ ayak bileği')}`}
 const xs=[110,160,210,260,310].map(x=>210+(x-210)*(1-sik*.1)),nx=(xs[2]+xs[3])/2,ny=118+klik*16;
 return`${xs.map((x,i)=>`<rect x="${f(x-12)}" y="30" width="24" height="${i?46:50}" rx="12" fill="${DERI}" stroke="${R.soluk}" stroke-width="2"/>`).join('')}
 <g data-v="metatars">${xs.map(x=>`<rect x="${f(x-11)}" y="100" width="22" height="140" rx="9" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><circle cx="${f(x)}" cy="100" r="16" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>`).join('')}</g>
 <line data-v="imt_lig" x1="${f(xs[0])}" y1="124" x2="${f(xs[4])}" y2="124" stroke="${BAG}" stroke-width="4" stroke-dasharray="8 5"/>
 <path data-v="dijital" d="M${f(nx)} 292V${f(ny+10)}M${f(nx)} ${f(ny-10)}L${f(xs[2]+2)} 40M${f(nx)} ${f(ny-10)}L${f(xs[3]-2)} 40" stroke="${R.sinir}" stroke-width="4" fill="none" stroke-linecap="round"/>
 <ellipse data-v="noroma" cx="${f(nx)}" cy="${f(ny)}" rx="${f(10+klik*3)}" ry="14" fill="${klik>.5?R.pato:R.sinir}" stroke="${R.sinirC}" stroke-width="2"/>
 ${yazi(200,18,'Morton nöroması (3.–4. ara)',{a:'middle',b:12,c:R.sinirC,k:1})}${yazi(f(xs[0]),258,'1',{a:'middle',b:12,c:R.kemikC,k:1})}${yazi(f(xs[4]),258,'5',{a:'middle',b:12,c:R.kemikC,k:1})}
 ${sik>0?`<g opacity="${f(sik)}">${ok(14,170,f(xs[0]-14),170)}${ok(386,170,f(xs[4]+14),170)}${yazi(20,200,'Yandan sık',{c:R.kuvvet,k:1})}</g>`:''}
 ${bas>0?`<g opacity="${f(bas)}"><circle cx="${f(nx)}" cy="${f(ny)}" r="24" fill="none" stroke="${R.kuvvet}" stroke-width="3" stroke-dasharray="5 4"/>${yazi(392,276,'Ara boşluğa tabandan bas',{a:'end',b:12,c:R.kuvvet,k:1})}</g>`:''}
 ${klik>.5?yazi(392,292,'Klik + tanıdık ağrı',{a:'end',b:12,c:R.pato,k:1}):''}
 ${not('Tabandan, sağ ön ayak')}`}};
