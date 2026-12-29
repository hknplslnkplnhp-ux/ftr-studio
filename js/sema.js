// Omuz dışı bölgeler için "İçeride ne oluyor?" sahnesi: elle çizilmiş, ölçüsüz şematik SVG.
// Her test bir sahne türü ve adım başına durum alır (DURUM). Adım değişince durumlar arasında yumuşak geçiş yapılır.
// vurgu anahtarları SVG'de data-v ile işaretlidir; anlatım (anlatim.js) aynı anahtarları kullanır.
import {$,$$,esc} from './ortak.js';import {ANLATIM} from '../data/anlatim.js';import {oynaticiHtml} from './canlandir.js';import {DURUM} from '../data/sema-durum.js';
export {DURUM,SEMA_V} from '../data/sema-durum.js';
import {R,f,rad,ok,yazi,dalga,zikzak} from './sema-arac.js';import {SAHNELER} from './sema-kayit.js';import {vuduTur,vuduKatman,vizor,anahtar} from './vudu.js';
export const SAHNE={
// Yandan iki omur: k>0 foramen daralır (ekstansiyon + yana eğilme + bası), k<0 açılır (distraksiyon). g: kök gerginliği.
foramen({k=0,g=.5,ust=0,fitik=1}){const dy=k*16,eg=k*6,h=34*(1-k*.5),c=k>.5?R.pato:R.sinir,ry=Math.max(5,Math.min(12,h/2-4-fitik*4*Math.max(0,k)));
 return`<g transform="rotate(${f(-eg)} 300 140) translate(0 ${f(dy)})" data-v="omur"><rect x="80" y="62" width="130" height="62" rx="14" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><path d="M210 78h48l14 22-10 24h-30z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>${yazi(145,98,'C5',{a:'middle',b:15,k:1,c:R.kemikC})}</g>
 <g data-v="disk"><path d="M84 ${f(130+dy*.5)}h122c8 ${f(6+(-k*2))} 8 ${f(18-k*6)} 0 ${f(24-k*8)}h-122c-8-${f(6)}-8-${f(18-k*6)} 0-${f(24-k*8)}z" fill="${R.disk}" stroke="#4f7f95" stroke-width="2"/>${fitik?`<path data-v="fitik" d="M204 ${f(138+dy*.3)}q${f(14+fitik*6*Math.max(0,k))} 8 0 ${f(16-k*4)}" fill="${R.pato}" opacity="${.55+.45*Math.max(0,k)}"/>`:''}</g>
 <g data-v="omur"><rect x="80" y="${f(170)}" width="130" height="62" rx="14" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><path d="M210 186h48l14 22-10 24h-30z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>${yazi(145,206,'C6',{a:'middle',b:15,k:1,c:R.kemikC})}<path data-v="faset" d="M262 ${f(168)}q16-6 18 ${f(-10+dy*.6)}" stroke="${R.kemikC}" stroke-width="7" fill="none" stroke-linecap="round"/></g>
 <ellipse data-v="foramen" cx="236" cy="${f(150+dy*.45)}" rx="22" ry="${f(h/2+6)}" fill="#fff" stroke="${R.soluk}" stroke-dasharray="4 4"/>
 <ellipse data-v="kok" cx="236" cy="${f(150+dy*.45)}" rx="${f(ry+2)}" ry="${f(ry)}" fill="${c}" stroke="${R.sinirC}" stroke-width="2"/>
 <path data-v="kok" d="${dalga([[258,f(150+dy*.45)],[330,f(165+dy*.3)],[380,f(200)]],g,7)}" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>
 ${k>.25?ok(150,8,150,48)+ok(30,90,72,110,R.hareket,3):k<-.25?ok(150,52,150,10):''}
 ${yazi(236,f(118+dy*.45-h/2),'Foramen',{a:'middle',c:R.soluk})}${yazi(392,232,'Sinir kökü kola',{a:'end',c:R.sinirC})}${yazi(20,290,'ÖN',{b:12,c:R.soluk})}${yazi(380,290,'ARKA',{a:'end',b:12,c:R.soluk})}`},
// Sinir gerilim yolu: boyun -> pleksus -> kol -> el. abd: omuz abdüksiyonu (°), dir: dirsek fleksiyonu (°), bas: boyun karşı yana eğilme (°), g: gerginlik
sinir({abd=20,dir=90,bas=0,g=0,bilek=0,dep=0}){const S=[150,120+dep*10],L1=110,L2=100,a=rad(abd),u=[S[0]+Math.sin(a)*L1,S[1]+Math.cos(a)*L1],b=a-rad(dir),e=[u[0]+Math.sin(b)*L2,u[1]+Math.cos(b)*L2],kk=rad(bas);
 const yol=[[112,78],[138,108],S,u,e],c=g>.8?R.pato:R.sinir;
 return`<g data-v="govde"><path d="M70 300V150q0-34 40-40h70q20 2 22 40" fill="#dfe7e0" stroke="${R.soluk}" stroke-width="2"/></g>
 <g transform="rotate(${f(-bas)} 108 100)" data-v="bas"><rect x="96" y="58" width="24" height="44" rx="10" fill="#dfe7e0" stroke="${R.soluk}" stroke-width="2"/><circle cx="108" cy="34" r="28" fill="#dfe7e0" stroke="${R.soluk}" stroke-width="2"/></g>
 <g stroke-linecap="round" fill="none"><path d="M${f(S[0])} ${f(S[1])}L${f(u[0])} ${f(u[1])}L${f(e[0])} ${f(e[1])}" stroke="#dfe7e0" stroke-width="30"/><path d="M${f(S[0])} ${f(S[1])}L${f(u[0])} ${f(u[1])}L${f(e[0])} ${f(e[1])}" stroke="${R.soluk}" stroke-width="2" stroke-dasharray="2 5"/></g>
 <g transform="translate(${f(e[0])} ${f(e[1])}) rotate(${f(-(abd-dir))+(bilek?-30:0)})"><path d="M-12 0h24l4 34h-32z" fill="#dfe7e0" stroke="${R.soluk}" stroke-width="2"/></g>
 <path data-v="sinir" d="${dalga(yol,g,8,6)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>
 <g transform="translate(300 40)"><rect width="22" height="150" rx="11" fill="#fff" stroke="${R.soluk}"/><rect y="${f(150-150*g)}" width="22" height="${f(150*g)}" rx="11" fill="${c}"/>${yazi(30,12,'Gerilim',{c:R.soluk})}${yazi(30,146,'Gevşek',{c:R.soluk})}</g>
 ${yazi(20,290,'Önden görünüm, sağ kol',{b:12,c:R.soluk})}`},
// Yandan servikal omurga ve omurilik. fl: fleksiyon (0-1), bs: önden bası (0-1), el: elektriklenme (0-1), ark: Hoffmann refleks yayı (0-1), frenyok: üst merkez frenlemesi kalkmış
kord({fl=0,bs=1,el=0,ark=0,fren=1}){const n=7,P=[];for(let i=0;i<n;i++){const t=i/(n-1),ac=rad(-18+fl*58)*t;P.push([150+Math.sin(ac)*90*t*1.4+(1-fl)*18*Math.sin(t*Math.PI),40+i*34*(1-fl*.06)])}
 const ko=P.map(([x,y])=>[x+46,y+14]),uz=1+fl*.12;
 return`${P.map(([x,y],i)=>`<g data-v="omur"><rect x="${f(x-26)}" y="${f(y)}" width="52" height="27" rx="8" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2"/>${yazi(f(x),f(y+19),'C'+(i+1),{a:'middle',b:11,c:R.kemikC})}</g>`).join('')}
 <path data-v="kord" d="M${ko.map(q=>f(q[0])+' '+f(q[1])).join('L')}" stroke="#f3d28a" stroke-width="${f(18/uz)}" fill="none" stroke-linecap="round"/><path d="M${ko.map(q=>f(q[0])+' '+f(q[1])).join('L')}" stroke="${R.sinirC}" stroke-width="1.5" fill="none" stroke-dasharray="3 5"/>
 ${bs?`<path data-v="lezyon" d="M${f(P[4][0]+24)} ${f(P[4][1]-6)}q${f(12+bs*8)} 10 0 ${f(18)}" fill="${R.pato}"/>`:''}
 ${el>0?`<g stroke="${R.kuvvet}" stroke-width="3" fill="none" opacity="${el}">${[0,1,2].map(i=>`<path d="${zikzak(ko[3][0]+18+i*14,ko[3][1]+i*30,Math.min(292,ko[6][1]+60))}"/>`).join('')}</g>${yazi(392,24,'Sırta ve kollara elektriklenme',{a:'end',c:R.kuvvet,k:1})}`:''}
 ${ark>0?`<g opacity="${ark}"><path d="M330 250q-60-10-${f(330-ko[5][0])} -${f(250-ko[5][1])}" stroke="${R.sinirC}" stroke-width="3" fill="none" stroke-dasharray="6 5"/>${ok(330,250,ko[5][0]+14,ko[5][1]+4,R.sinirC,3)}${ok(ko[5][0]+14,ko[5][1]+18,330,270,R.hareket,3)}${yazi(392,232,'Parmak ucu fiskesi',{a:'end',c:R.sinirC})}${yazi(392,290,'Başparmak ve işaret parmağı bükülür',{a:'end',c:R.hareket})}</g>`:''}
 ${fren<1?`<g opacity="${1-fren}">${ok(ko[0][0]+30,10,ko[3][0]+30,ko[3][1]-30,R.soluk,3)}<path d="M${f(ko[3][0]+14)} ${f(ko[3][1]-52)}l32 32m0-32l-32 32" stroke="${R.pato}" stroke-width="5"/>${yazi(392,24,'Beyinden gelen frenleme kesilmiş',{a:'end',c:R.pato})}</g>`:''}
 ${fl>.3?ok(80,60,f(80+fl*30),110,R.hareket,3):''}${yazi(20,290,'Yandan, ön solda',{b:12,c:R.soluk})}`},
// Üstten C1 halkası dens çevresinde döner. d: dönme açısı (°), kilit: alt servikal kilitli
c1c2({d=0,kilit=0,kisit=0}){const a=d;return`<g transform="translate(200 178) scale(.84)">
 <g data-v="c2"><ellipse rx="120" ry="78" fill="#f6f1e4" stroke="${R.kemikC}" stroke-width="2" stroke-dasharray="5 5"/>${yazi(0,95,'C2 (sabit)',{a:'middle',c:R.kemikC})}</g>
 <g transform="rotate(${f(-a)})" data-v="atlas"><path d="M-105 0a105 66 0 1 0 210 0a105 66 0 1 0-210 0zM-60 0a60 40 0 1 1 120 0a60 40 0 1 1-120 0z" fill="${R.kemik}" fill-rule="evenodd" stroke="${R.kemikC}" stroke-width="2.5"/><path d="M0-66v-46" stroke="${R.hareket}" stroke-width="4"/>${ok(0,-70,0,-122,R.hareket,4)}${yazi(0,-128,'Burun',{a:'middle',c:R.hareket})}</g>
 <circle data-v="dens" cx="0" cy="-26" r="15" fill="${R.kemikC}"/><path data-v="lig_trans" d="M-46-10q46 24 92 0" stroke="#4f7f95" stroke-width="6" fill="none"/>
 <path d="M0-140A140 140 0 0 0 ${f(-140*Math.sin(rad(a)))} ${f(-140*Math.cos(rad(a)))}" stroke="${kisit?R.pato:R.hareket}" stroke-width="3" fill="none"/></g>
 ${kilit?`<g opacity="${kilit}">${yazi(20,20,'Tam fleksiyon alt boyun eklemlerini kilitler;',{c:R.soluk})}${yazi(20,37,'dönme büyük ölçüde C1–C2’den gelir.',{c:R.soluk})}</g>`:''}${kisit?yazi(380,290,'Ağrılı yana dönme belirgin kısa',{a:'end',c:R.pato,k:1}):''}${yazi(20,290,'Üstten görünüm',{b:12,c:R.soluk})}`},
// Yandan dens ve C1 ön kemeri. kay: atlasın öne kayması (0-1), it: alından arkaya itme (0-1)
dens({kay=0,it=0}){const x=-kay*22;return`<g transform="translate(${f(x)} 0)" data-v="atlas"><ellipse cx="120" cy="120" rx="22" ry="30" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>${yazi(138,170,'C1 ön kemer',{a:'end',b:12,c:R.kemikC})}<path d="M60 80q-30-50 40-60h160" stroke="${R.soluk}" stroke-width="2" fill="none"/>${yazi(150,15,'Kafa',{c:R.soluk})}</g>
 <path data-v="dens" d="M150 210V108q0-22 22-22t22 22v102z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><rect data-v="c2" x="130" y="205" width="110" height="60" rx="12" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>${yazi(185,240,'C2',{a:'middle',b:14,k:1,c:R.kemikC})}
 <path data-v="lig_trans" d="M${f(196)} 100q30 20 0 40" stroke="#4f7f95" stroke-width="${f(7-kay*3)}" fill="none" stroke-dasharray="${kay>.5?'6 4':'none'}"/>
 <path data-v="kord" d="M${f(232-kay*8)} 20Q${f(236-kay*14)} 130 240 290" stroke="#f3d28a" stroke-width="26" fill="none" stroke-linecap="round"/>
 <line x1="${f(142+x)}" y1="120" x2="150" y2="120" stroke="${R.pato}" stroke-width="3"/>${yazi(146,60,'ADI',{a:'middle',c:kay>.4?R.pato:R.soluk,k:kay>.4})}
 ${it>0?`<g opacity="${it}">${ok(20,70,70,70)}${yazi(14,58,'Alından arkaya',{c:R.kuvvet})}${ok(330,235,290,235,R.soluk,3)}${yazi(300,262,'C2 dikeni sabit',{c:R.soluk})}</g>`:''}${yazi(20,290,'Yandan, ön solda',{b:12,c:R.soluk})}`},
// Derin boyun fleksörleri ve basınç yastığı. mm: yastık basıncı, scm: yüzeysel kas aktivitesi (0-1), nod: baş sallama (0-1)
dbf({mm=20,scm=0,nod=0}){const g=(mm-20)/10;return`<g transform="rotate(${f(nod*10)} 150 70)"><circle cx="150" cy="70" r="46" fill="#dfe7e0" stroke="${R.soluk}" stroke-width="2"/>${yazi(108,74,'Çene',{c:R.soluk,b:11})}</g>
 ${[0,1,2,3,4].map(i=>`<rect data-v="omur" x="${f(170+i*4)}" y="${f(120+i*28)}" width="40" height="22" rx="7" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2"/>`).join('')}
 <path data-v="longus" d="M160 116q-8 70 14 140" stroke="${R.kas}" stroke-width="${f(10+g*6)}" fill="none" stroke-linecap="round" opacity="${.55+g*.45}"/>${yazi(20,150,'Derin fleksörler',{c:R.kas,k:1})}
 <path data-v="scm" d="M190 92q-70 60-110 170" stroke="${R.kas}" stroke-width="12" fill="none" opacity="${.18+scm*.8}" stroke-dasharray="${scm>.4?'none':'6 6'}"/>${yazi(40,250,'SCM',{c:R.kas})}
 <rect data-v="yastik" x="226" y="150" width="26" height="70" rx="8" fill="#9cc3d5" stroke="#4f7f95" stroke-width="2"/>
 <g transform="translate(290 70)"><circle r="44" fill="#fff" stroke="${R.soluk}" stroke-width="2"/>${[20,22,24,26,28,30].map(v=>{const q=rad(-120+(v-20)*24);return`<line x1="${f(Math.sin(q)*34)}" y1="${f(-Math.cos(q)*34)}" x2="${f(Math.sin(q)*42)}" y2="${f(-Math.cos(q)*42)}" stroke="${R.soluk}" stroke-width="2"/>`}).join('')}<line x2="${f(Math.sin(rad(-120+g*240))*32)}" y2="${f(-Math.cos(rad(-120+g*240))*32)}" stroke="${R.kuvvet}" stroke-width="4" stroke-linecap="round"/>${yazi(0,64,Math.round(mm)+' mmHg',{a:'middle',k:1})}</g>
 ${yazi(20,290,'Sırtüstü, yandan',{b:12,c:R.soluk})}`},
// Önden skalen aralık. d: daralma (0-1), kol: kol kalkık (0-1), nb: nabız (1 = tam)
skalen({d=0,kol=0,nb=1,bas=0}){const a=d*26;return`<g data-v="kot1"><path d="M40 250q160-90 330-10" stroke="${R.kemikC}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M40 250q160-90 330-10" stroke="${R.kemik}" stroke-width="14" fill="none" stroke-linecap="round"/>${yazi(385,268,'1. kaburga',{a:'end',c:R.kemikC})}</g>
 <path data-v="skalen_on" d="M150 30L${f(150+a)} 205" stroke="${R.kas}" stroke-width="26" stroke-linecap="round"/><path data-v="skalen_orta" d="M240 30L${f(232-a)} 205" stroke="${R.kas}" stroke-width="30" stroke-linecap="round"/>${yazi(132,50,'Ön skalen',{a:'end',c:R.kas})}${yazi(262,50,'Orta skalen',{c:R.kas})}
 <g data-v="pleksus">${[0,1,2].map(i=>`<path d="M${195+i*8} 40Q${f(196+i*5)} 150 ${300+i*10} ${f(170-kol*60+i*8)}" stroke="${R.sinir}" stroke-width="5" fill="none"/>`).join('')}</g>
 <path data-v="a_subclavia" d="M160 236Q${f(194)} 190 ${f(320)} ${f(186-kol*60)}" stroke="${R.damar}" stroke-width="${f(12-d*7)}" fill="none" stroke-linecap="round"/>
 ${d>.5?`<circle cx="${f(193)}" cy="198" r="${f(16+d*6)}" fill="none" stroke="${R.pato}" stroke-width="3" stroke-dasharray="4 4"/>`:''}
 <g transform="translate(345 90)"><circle r="16" fill="${R.damar}" opacity="${f(.15+.85*nb)}"/>${yazi(0,36,nb<.6?'Nabız zayıf':'Nabız',{a:'middle',c:nb<.6?R.pato:R.soluk})}</g>
 ${bas?yazi(215,290,'Baş aynı yana döner, çene kalkar',{a:'middle',c:R.hareket}):''}${kol?yazi(215,290,'Kollar yukarıda, eller açılıp kapanır',{a:'middle',c:R.hareket}):''}${yazi(20,290,'Önden, sağ',{b:12,c:R.soluk})}`}};

for(const S of SAHNELER)Object.assign(SAHNE,S);
const ara=(a,b,t)=>{const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)])){const x=a[k]??0,y=b[k]??0;o[k]=x+(y-x)*t}return o};
// tur: anahtar -> iğne türü (3B modelde ders.js modelin tur/turTest'ini verir; 2B yolda vuduTur)
export const testTurleri=(id,tur=vuduTur)=>[...new Set((ANLATIM[id]||[]).flatMap(x=>(x.v||[]).slice(0,3).map(k=>tur(k))))];
export const semaHtml=t=>`<section class="bolum mek"><figure class="sema-kap" aria-label="${esc(t.ad)}: şematik mekanizma"><div class="sema-cer"><svg viewBox="0 0 400 300" role="img"></svg></div><figcaption class="kucuk">Şematik çizim; ölçüler ve açılar gerçek değildir.${ANLATIM[t.id]?anahtar(testTurleri(t.id)):''}</figcaption></figure><div><h2>İçeride ne oluyor?</h2>${ANLATIM[t.id]?oynaticiHtml:''}<details class="mek-yazi" ${ANLATIM[t.id]?'':'open'}><summary>Kısa yazılı açıklama</summary><p>${esc(t.mek)}</p></details><div class="satir">${t.adim.map((a,i)=>`<button class="cip" data-mek="${i}">${i+1}. ${esc(a[0])}</button>`).join('')}</div></div></section>`;
const TAM={x:0,y:0,w:400,h:300},SEKIL='path,ellipse,rect,circle,line,polyline,polygon';
// Kamera hedefi: iğne uçlarını ve başlarını içine alan 4:3 pencere; en çok 1,6× yaklaşır.
const pencere=p=>{if(!p.length)return TAM;const X=p.map(q=>q.x),Y=p.map(q=>q.y),P=88;let x0=Math.min(...X)-P,x1=Math.max(...X)+P,y0=Math.min(...Y)-P,y1=Math.max(...Y)+P,w=Math.max(250,x1-x0),h=Math.max(187.5,y1-y0);
 if(w/h>4/3)h=w*.75;else w=h*4/3;if(w>400){w=400;h=300}const cx=(x0+x1)/2,cy=(y0+y1)/2;return{x:Math.max(0,Math.min(400-w,cx-w/2)),y:Math.max(0,Math.min(300-h,cy-h/2)),w,h}};
const kar=(a,b,e)=>({x:a.x+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e,w:a.w+(b.w-a.w)*e,h:a.h+(b.h-a.h)*e});
export function semaKur(kap,t,pinTur=vuduTur){const[tur,D]=DURUM[t.id]||['foramen',[{}]],kp=$('.sema-kap',kap),svg=$('svg',kp),gid='vdI'+t.id;
 svg.innerHTML=`<defs><radialGradient id="${gid}" gradientUnits="userSpaceOnUse" cx="200" cy="150" r="150"><stop offset=".38" stop-color="#0d2b26" stop-opacity="0"/><stop offset="1" stop-color="#0d2b26" stop-opacity=".36"/></radialGradient></defs><g class="sg"></g><rect class="vd-isik" x="-20" y="-20" width="440" height="340" fill="url(#${gid})"/><g class="vd-g"></g>`;
 const sg=$('.sg',svg),isik=$('.vd-isik',svg),grd=$('radialGradient',svg),vk=vuduKatman($('.vd-g',svg)),vz=vizor($('.sema-cer',kp)),az=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 let su={...D.at(-1)},raf=0,v=[],kam={...TAM},kam0=kam;
 // yapının iğnelenecek noktası: en büyük çizimin ortası (çizgide yolun ortası), sahne koordinatında
 const nokta=k=>{let en=null,b=-1;for(const e of $$(`[data-v="${k}"]`,sg))for(const s of e.matches(SEKIL)?[e]:$$(SEKIL,e)){try{const r=s.getBBox(),a=(r.width+1)*(r.height+1);if(a>b){b=a;en=s}}catch{}}
  if(!en)return null;try{const r=en.getBBox();let q=/^(path|line|polyline)$/.test(en.tagName)&&en.getTotalLength()>0?en.getPointAtLength(en.getTotalLength()/2):{x:r.x+r.width/2,y:r.y+r.height/2};
   q=new DOMPoint(q.x,q.y).matrixTransform(sg.getCTM().inverse().multiply(en.getCTM()));return{x:q.x,y:q.y}}catch{return null}};
 const ciz=(ke=1)=>{sg.innerHTML=SAHNE[tur](su);for(const e of $$('[data-v]',sg))e.classList.toggle('vurgu',v.includes(e.dataset.v));svg.classList.toggle('vurgulu',v.length>0);
  const pts=v.slice(0,3).map(nokta),var_=pts.filter(Boolean);kam=kar(kam0,pencere(var_),ke);svg.setAttribute('viewBox',`${kam.x.toFixed(1)} ${kam.y.toFixed(1)} ${kam.w.toFixed(1)} ${kam.h.toFixed(1)}`);
  const s=kam.w/400,cx=kam.x+kam.w/2,cy=kam.y+kam.h/2;vk.yerles(pts,{cx,cy,s,w:kam.w,h:kam.h});
  if(var_[0]){grd.setAttribute('cx',var_[0].x.toFixed(1));grd.setAttribute('cy',var_[0].y.toFixed(1));grd.setAttribute('r',(170*s).toFixed(1))}isik.style.opacity=var_.length?1:0;
  // kamera açısı: odak hangi yandaysa sahne hafifçe o yana döner
  const fx=var_.length?(cx-200)/200:0,fy=var_.length?(cy-150)/150:0;svg.style.transform=`perspective(1100px) rotateY(${(-fx*7).toFixed(2)}deg) rotateX(${(fy*5).toFixed(2)}deg) scale(${var_.length?1.02:1})`};
 const adim=(i,vv=[])=>{v=vv;kam0={...kam};const l=v.slice(0,3).map(k=>({tur:pinTur(k)}));vk.kur(l);
  if(l.length)vz.goster(`${i+1}. ADIM`,[...new Set(l.map(x=>x.tur))]);else vz.gizle();svg.classList.remove('kesme');void svg.getBoundingClientRect();if(l.length)svg.classList.add('kesme');
  const a={...su},b=D[Math.min(i,D.length-1)],t0=performance.now();cancelAnimationFrame(raf);
  const don=()=>{const z=performance.now()-t0,t=Math.min(1,z/700),k=Math.min(1,z/1100),e=t<.5?2*t*t:1-(-2*t+2)**2/2,ek=k<.5?4*k*k*k:1-(-2*k+2)**3/2;su=ara(a,b,e);ciz(ek);if(k<1)raf=requestAnimationFrame(don)};
  if(az()){su={...b};ciz()}else don();$$('[data-mek]',kap).forEach(x=>x.setAttribute('aria-pressed',+x.dataset.mek===i))};
 ciz();return{adim,kapat(){cancelAnimationFrame(raf)}}}
