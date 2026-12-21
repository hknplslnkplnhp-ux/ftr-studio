// Büyüteç: 3B görüntüde kemiklerin arkasında kalan olayı, iğneye bağlı yuvarlak bir kesitte canlandırır.
// Her bölümde sıkıştırma/gerilme baştan oynar (0 -> k), sonra hafifçe "nefes alır". Yapı adları kesitin içinde yazılıdır.
import {VTUR} from './vudu.js';
const f=n=>+(+n).toFixed(1),C={kemik:'#efe6d2',kemikC:'#8b7d63',tendon:'#d9b65c',tendonC:'#8a6d1f',bursa:'#86c3e0',bursaC:'#2f6f8f',kas:'#c0594f',kasC:'#7a2a24',pato:'#b3164f',kuvvet:'#c9420b',caba:'#0b7285',disk:'#9cc3d5',kapsul:'#d9c48f',hareket:'#5a35b0'};
const mix=(a,b,t)=>{t=Math.max(0,Math.min(1,t));const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const etk=(x,y,t,c='#0d2b26',a='start')=>{const w=t.length*5.9+10,x0=a==='middle'?x-w/2:a==='end'?x-w:x;return`<g class="lp-et"><rect x="${f(x0)}" y="${f(y-11)}" width="${f(w)}" height="15" rx="3" fill="${c}" opacity=".9"/><text x="${f(x0+5)}" y="${f(y)}" font-size="10.5" font-weight="650" fill="#fff">${t}</text></g>`};
const ok=(x1,y1,x2,y2,c,w=4,o=1)=>{const a=Math.atan2(y2-y1,x2-x1),u=11;return`<g opacity="${f(o)}" stroke="${c}" fill="${c}" stroke-width="${w}" stroke-linecap="round"><line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2-Math.cos(a)*u*.6)}" y2="${f(y2-Math.sin(a)*u*.6)}"/><path stroke="none" d="M${f(x2)} ${f(y2)}L${f(x2-u*Math.cos(a-.5))} ${f(y2-u*Math.sin(a-.5))}L${f(x2-u*Math.cos(a+.5))} ${f(y2-u*Math.sin(a+.5))}Z"/></g>`};
// kolajen kıvrımı: gerilim arttıkça (k->1) düzleşir — gerilmenin en dürüst göstergesi
const kivrim=(x1,y1,x2,y2,amp,n=9)=>{const L=Math.hypot(x2-x1,y2-y1),nx=-(y2-y1)/L,ny=(x2-x1)/L;let d=`M${f(x1)} ${f(y1)}`;for(let i=1;i<=n*4;i++){const t=i/(n*4),s=Math.sin(t*n*Math.PI*2)*amp;d+=`L${f(x1+(x2-x1)*t+nx*s)} ${f(y1+(y2-y1)*t+ny*s)}`}return d};
const kivilcim=(x,y,t,o)=>o>0?`<g stroke="${C.pato}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="${f(o*(.55+.45*Math.sin(t*9)))}">${[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b],i)=>`<path d="M${f(x+a*14)} ${f(y+b*10)}l${f(a*6)} ${f(b*-3)}l${f(a*3)} ${f(b*7)}l${f(a*7)} ${f(b*-2)}"/>`).join('')}</g>`:'';
const aralik=(x,y1,y2,c)=>`<g stroke="${c}" stroke-width="1.6"><line x1="${x}" y1="${f(y1)}" x2="${x}" y2="${f(y2)}"/><line x1="${x-5}" y1="${f(y1)}" x2="${x+5}" y2="${f(y1)}"/><line x1="${x-5}" y1="${f(y2)}" x2="${x+5}" y2="${f(y2)}"/></g>`;
export const CIZ={
// Önden kesit: akromiyon üstte sabit, tüberkül ve tendon yükselir; bursa ezilip yanlara taşar.
sub(k,{t}){const g=58-42*k,ab=60,tw=13-3*k,ht=ab+g+tw,R=118,bh=Math.max(3,g-4),rx=42+(1-bh/54)*40,cy=ab+g/2,tr=mix(C.tendon,C.pato,k*k);
 return`<path d="M-5-5H205V44Q160 ${ab+4} 100 ${ab}Q45 ${ab-2} -5 52Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
 <path d="M150 ${ab-2}L210 ${ab+28}" stroke="#6f8f9c" stroke-width="5" opacity=".8"/>
 <circle cx="100" cy="${f(ht+R)}" r="${R}" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
 <path d="M${f(100-R*.7)} ${f(ht+R-Math.sqrt(R*R-(R*.7)**2)+tw/2)}A${R+tw/2} ${R+tw/2} 0 0 1 ${f(100+R*.7)} ${f(ht+R-Math.sqrt(R*R-(R*.7)**2)+tw/2)}" fill="none" stroke="${tr}" stroke-width="${f(tw)}" transform="translate(0 ${f(-tw/2)})"/>
 <ellipse cx="100" cy="${f(cy)}" rx="${f(rx)}" ry="${f(bh/2)}" fill="${mix(C.bursa,C.pato,k*.8)}" stroke="${C.bursaC}" stroke-width="1.5" opacity=".92"/>
 ${ok(100-rx+6,cy,100-rx-22,cy,C.bursaC,3,k)}${ok(100+rx-6,cy,100+rx+22,cy,C.bursaC,3,k)}
 ${aralik(26,ab+2,ab+g,mix('#46584f',C.pato,k))}${ok(100,198,100,f(ht+28),C.hareket||'#5a35b0',4,.35+.65*Math.min(1,k*2))}
 ${kivilcim(100,cy,t,k>.7?(k-.7)/.3:0)}
 ${etk(100,30,'Akromiyon','#0d2b26','middle')}${etk(176,ab+26,'KA bağ','#46584f','end')}${etk(100,f(Math.max(cy-bh/2-4,ab+12)),'Bursa',C.bursaC,'middle')}${etk(100,f(ht+24),'Supraspinatus tendonu',C.tendonC,'middle')}${etk(100,172,'Humerus başı','#46584f','middle')}${etk(30,f(ab+g/2+4),k>.6?'dar':'aralık',k>.6?C.pato:'#46584f')}`},
// Üstten AK eklem: kol göğüs önünden geçince akromiyon klavikulaya yaslanır, disk ezilir.
ak(k,{t}){const g=44-30*k,xl=100-g/2,xr=100+g/2,dr=Math.max(3,g/2-2),dy=30+16*k;
 return`<path d="M-5 70H${f(xl-14)}Q${f(xl)} 70 ${f(xl)} 100Q${f(xl)} 130 ${f(xl-14)} 130H-5Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
 <path d="M205 56H${f(xr+12)}Q${f(xr)} 60 ${f(xr)} 100Q${f(xr)} 144 ${f(xr+12)} 150H205Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
 <ellipse cx="100" cy="100" rx="${f(dr)}" ry="${f(dy)}" fill="${mix(C.disk,C.pato,k)}" stroke="#4f7f95" stroke-width="1.5"/>
 <path d="M${f(xl-20)} 64Q100 ${f(40-k*8)} ${f(xr+20)} 58" stroke="${C.kapsul}" stroke-width="4" fill="none"/>
 ${ok(14,165,f(xl-18),165,C.kuvvet,4,k)}${ok(186,165,f(xr+18),165,C.kuvvet,4,k)}${kivilcim(100,100,t,k>.7?(k-.7)/.3:0)}
 ${etk(30,92,'Klavikula')}${etk(196,92,'Akromiyon','#0d2b26','end')}${etk(100,40,'AK bağ ve kapsül','#8a6d1f','middle')}${etk(100,180,'Disk',C.bursaC,'middle')}`},
// Önden bisipital oluk: biseps kasılınca tendon olukta gerilir (kıvrım düzleşir); gevşek makarada oluktan atlar.
oluk(k,{t,atla}){const s=atla?(Math.sin(t*2.4)>.35?1:0):0,x=100+s*44,amp=7*(1-k),tr=mix(C.tendon,C.kuvvet,k*.55),dash=f(-(t*40*k)%20);
 return`<path d="M-5-5H66Q60 100 66 205H-5Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/><path d="M205-5H134Q140 100 134 205H205Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
 <path d="M66-5Q100 6 134-5V205Q100 196 66 205Z" fill="#e2d6bb" opacity=".6"/>
 <path d="${kivrim(x,-5,x,205,amp,7)}" stroke="${tr}" stroke-width="17" fill="none" stroke-linecap="round"/><path d="${kivrim(x,-5,x,205,amp,7)}" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="4 16" stroke-dashoffset="${dash}" opacity="${f(.25+.6*k)}"/>
 <rect x="58" y="74" width="84" height="15" rx="5" fill="${C.disk}" stroke="#4f7f95" stroke-width="1.5" opacity=".88" ${atla?'stroke-dasharray="5 4"':''}/>
 ${ok(100,150,100,196,C.caba,4,.3+.7*k)}${atla?etk(198,140,'Atlama!',C.pato,'end'):''}
 ${etk(100,34,'Bisipital oluk','#46584f','middle')}${etk(100,66,'Transvers bağ (makara)','#2f6f8f','middle')}${etk(f(x),112,'Biseps uzun başı',C.tendonC,'middle')}${etk(112,146,'Biseps çeker',C.caba)}`},
// Üstten glenohumeral eklem: baş öne kaçtıkça ön kapsül hamak gibi gerilir; arkaya bası onu rahatlatır.
on(k,{t,geri}){const hy=84+k*30,amp=5*(1-k),tw=8-4*k,c=mix(C.kapsul,C.pato,k),sag=hy+50+10;
 return`<path d="M-5 14H40Q78 56 78 100Q78 144 40 186H-5Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
 <circle cx="124" cy="${f(hy)}" r="48" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
 <path d="${kivrim(64,146,124,f(sag),amp,3)}${kivrim(124,f(sag),178,f(hy+22),amp,3).replace('M','L')}" stroke="${c}" stroke-width="${f(tw)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 ${ok(124,f(hy-60),124,f(hy-30),C.hareket,4,k)}${geri?ok(124,206,124,f(sag+8),C.caba,5,1):''}${kivilcim(124,f(sag),t,k>.75?(k-.75)/.25:0)}
 ${etk(100,26,'ARKA','#46584f','middle')}${etk(14,104,'Glenoid')}${etk(124,f(hy+4),'Humerus başı','#46584f','middle')}${etk(30,166,'Ön kapsül','#8a6d1f')}${geri?etk(62,190,'Arkaya bası',C.caba):etk(100,192,'ÖN','#46584f','middle')}`},
// Kas–tendon birimi: kasılınca karın kısalıp kalınlaşır, tendon gerilir; yırtıkta uçlar ayrılır, fren tutmaz.
kas(k,{t,eks,yirtik,ad}){const L=yirtik?58:eks?70+22*k:96-28*k,h=26+(yirtik?18:eks?4:16*k),bx=26,ex=bx+L,amp=6*(1-(yirtik?0:k)),tr=mix(C.tendon,C.kuvvet,yirtik?0:k*.5);
 const lif=[-.6,-.3,0,.3,.6].map(o=>`<path d="M${bx+6} 100Q${f(bx+L/2)} ${f(100+o*h)} ${f(ex-4)} 100" stroke="${C.kasC}" stroke-width="1.2" fill="none" opacity=".7"/>`).join('');
 return`<rect x="-5" y="40" width="${bx}" height="120" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/><path d="M178 30Q205 100 178 170H205V30Z" fill="${C.kemik}" stroke="${C.kemikC}" stroke-width="2.5"/>
 <path d="M${bx} 100Q${f(bx+L/2)} ${f(100-h)} ${f(ex)} 100Q${f(bx+L/2)} ${f(100+h)} ${bx} 100Z" fill="${C.kas}" stroke="${C.kasC}" stroke-width="2"/>${lif}
 ${yirtik?`<path d="M${f(ex)} 100H${f(ex+20)}M152 100H178" stroke="${C.tendon}" stroke-width="9"/><g stroke="${C.tendonC}" stroke-width="1.6" fill="none">${[-6,-3,0,3,6].map(o=>`<path d="M${f(ex+20)} ${100+o*.6}q6 ${o*.5} ${f(9+Math.abs(o))} ${o*1.4}"/><path d="M152 ${100+o*.6}q-6 ${o*.5} -${f(9+Math.abs(o))} ${o*1.4}"/>`).join('')}</g>${kivilcim(f((ex+176)/2),100,t,1)}`
  :`<path d="${kivrim(ex,100,180,100,amp,4)}" stroke="${tr}" stroke-width="9" fill="none" stroke-linecap="round"/>`}
 ${yirtik?'':eks?ok(150,150,186,150,C.hareket||'#5a35b0',4,.4+.6*k)+ok(120,166,90,166,C.caba,4,.4+.6*k):ok(130,150,96,150,C.caba,4,.3+.7*k)+ok(150,170,186,170,C.kuvvet,4,.3+.7*k)}
 ${etk(100,32,ad||'Kas','#7a2a24','middle')}${etk(100,176,yirtik?'Yırtık: fren tutmaz':eks?'Uzarken frenler':'Kasılır, tendon gerilir',yirtik?C.pato:'#0d2b26','middle')}`}};
export const BASLIK={sub:['sikisma','Subakromiyal aralık'],ak:['sikisma','Akromiyoklaviküler eklem'],oluk:['yuk','Biseps uzun başı, olukta'],on:['yuk','Ön kapsül'],kas:['kas','Kas ve tendonu']};
export function lupa(kap){const d=document.createElement('div');d.className='lupa';d.hidden=true;d.setAttribute('aria-hidden','true');d.innerHTML='<p class="lupa-b"></p><svg viewBox="0 0 200 200"><defs><clipPath id="lpK"><circle cx="100" cy="100" r="98"/></clipPath></defs><circle cx="100" cy="100" r="98" fill="#f6f8f4"/><g clip-path="url(#lpK)"></g><circle cx="100" cy="100" r="98" fill="none" stroke-width="6" class="lupa-c"/></svg>';kap.append(d);
 const g=d.querySelector('g'),b=d.querySelector('.lupa-b'),cr=d.querySelector('.lupa-c'),az=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;let raf=0,s=null,t0=0;
 const don=()=>{const z=(performance.now()-t0)/1000,a=Math.min(1,z/1.4),e=a<.5?4*a*a*a:1-(-2*a+2)**3/2,k=s.k*e+(a>=1?Math.sin((z-1.4)*2.6)*.05*s.k:0);g.innerHTML=CIZ[s.tur](Math.max(0,Math.min(1,k)),{...s.o,t:z});raf=requestAnimationFrame(don)};
 return{goster(tur,k,o={}){const[vt,ad]=BASLIK[tur],T=VTUR[vt];s={tur,k,o};b.innerHTML=`<span style="background:${T.renk}">${T.ad}</span>${ad}`;cr.setAttribute('stroke',T.renk);d.hidden=false;d.classList.remove('gir');void d.offsetWidth;d.classList.add('gir');cancelAnimationFrame(raf);t0=performance.now();if(az())g.innerHTML=CIZ[tur](k,{...o,t:0});else don()},
  gizle(){cancelAnimationFrame(raf);d.hidden=true;s=null},get acik(){return!!s},el:d,kapat(){cancelAnimationFrame(raf);d.remove()}}}
// Omuz anlatımının bölüm bölüm büyüteç durumu: [tür, hedef yoğunluk, seçenek]. null = büyüteç yok.
const K=(tur,k,o)=>[tur,k,o||{}];
export const LUPA={
 neer:[null,K('sub',.35),K('sub',.9),K('sub',1)],hawkins:[K('sub',.05),K('sub',.4),K('sub',.9),K('sub',1)],arc:[K('sub',.1),K('sub',.5),K('sub',1),K('ak',.85)],
 jobe:[K('kas',.2),K('sub',.55),K('kas',1),K('kas',.9)],full:[K('kas',.2),K('sub',.25),K('sub',.2),K('kas',1)],
 drop:[K('kas',0),K('kas',.6,{eks:1}),K('kas',.6,{yirtik:1}),K('kas',.6,{yirtik:1})],er:[K('kas',.1),K('kas',.2),K('kas',1),K('kas',1)],
 lift:[K('kas',.1),K('kas',.2),K('kas',1),K('kas',1)],belly:[K('kas',.1),K('kas',1),K('kas',1),K('kas',1)],
 speed:[K('oluk',.1),K('oluk',.2),K('oluk',1),K('oluk',1)],yergason:[K('oluk',.1),K('oluk',.8),K('oluk',.9),K('oluk',.9,{atla:1})],
 cross:[K('ak',.1),K('ak',.2),K('ak',1),K('ak',1)],app:[K('on',.1),K('on',.5),K('on',.9),K('on',1)],rel:[K('on',.9),K('on',.15,{geri:1}),K('on',.1),K('on',.1)]};
