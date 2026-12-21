// Ortak vücut haritası: js/senaryo.js (2. durak, tam figür) ve js/mindmap.js (harita dalı, bölgeye yakınlaştırılmış) kullanır.
// Koordinatlar viewBox 0 0 200 206: ön figür x 0–100, arka figür x 100–200. Ağrılı taraf hastanın SAĞI kabul edilir:
// önden bakışta resmin solu, arkadan bakışta resmin sağı. Veride ad yerine ['on'|'arka', x(0–100), y(0–200)] de yazılabilir.
import {esc} from './ortak.js';

export const YER={
 bas:[50,10,'Baş'],yuz:[50,18,'Yüz'],kulak:[40,15,'Kulak'],cene:[44,22,'Çene / TME'],boyun_on:[48,30,'Boyun önü'],
 omuz_ust:[37,33.6,'Omuz tepesi'],omuz_on:[33,40,'Omuz önü'],omuz_yan:[26,44,'Omuz yanı'],gogus:[42,52,'Göğüs'],sternum:[47,48,'Sternum kenarı'],gogus_yan:[36,58,'Göğüs yanı'],kol_on:[26,58,'Kol'],
 dirsek_yan:[22,72,'Dirsek dışı'],dirsek_on:[25.5,68,'Dirsek önü'],dirsek_ic:[29,72,'Dirsek içi'],onkol:[23,84,'Önkol'],
 el_radial:[17.5,93,'Bilek, başparmak tarafı'],el_bilegi:[21,97,'El bileği'],el_ulnar:[25,94,'Bilek, serçe parmak tarafı'],basparmak:[16.5,101,'Başparmak tabanı'],el:[21,101,'El'],parmak:[22,108,'Parmaklar'],
 karin:[50,78,'Karın'],kasik:[44,106,'Kasık'],pubis:[49,106,'Pubis'],kalca_on:[39,100,'Kalça önü'],kalca_yan:[33,99,'Kalça yanı'],
 uyluk_on:[41,126,'Uyluk önü'],uyluk_yan:[35,126,'Uyluk dışı'],diz_on:[41,150,'Diz önü'],patella_alti:[41,157,'Patella altı'],diz_ic:[46,150,'Diz içi'],diz_yan:[36,150,'Diz dışı'],
 bacak_on:[40,172,'Bacak önü'],bilek_on:[42,186,'Bilek önü'],ayak_bilegi:[38,190,'Ayak bileği'],ayak_on:[42,198,'Ayak sırtı'],
 ense:[150,17,'Ense'],boyun:[150,30,'Boyun'],omuz_arka:[167,42,'Omuz arkası'],interskapular:[153,46,'Kürek arası'],skapula:[160,52,'Kürek kemiği'],torakal:[150,60,'Sırt'],kaburga_arka:[157,62,'Kaburga açısı'],
 olekranon:[175,72,'Dirsek arkası'],el_sirti:[179,97,'El sırtı'],
 lomber:[150,84,'Bel'],si:[155,98,'Sakroiliak'],gluteal:[159,104,'Kalça arkası'],derin_gluteal:[157,109,'Derin gluteal'],iskiyal:[156,116,'Oturma kemiği'],
 uyluk_arka:[158,132,'Uyluk arkası'],diz_arka:[158,150,'Diz arkası'],baldir:[158,168,'Baldır'],asil:[158,188,'Aşil'],topuk:[158,198,'Topuk']};
// eski kısa adlar (kalça mindmap'inin ilk sürümü)
export const TAKMA={on:'kalca_on',yan:'kalca_yan',derin:'derin_gluteal'};

/** n: YER adı, TAKMA adı ya da ['on'|'arka',x,y]. Dönüş [x,y,etiket] (x 0–200) ya da null (bilinmeyen). */
export const yerBul=n=>{if(Array.isArray(n))return['on','arka'].includes(n[0])&&n[1]>=0&&n[1]<=100&&n[2]>=-2&&n[2]<=212?[(n[0]==='arka'?100:0)+n[1],n[2],n[3]||'']:null;
 return YER[n]||YER[TAKMA[n]]||null};
export const yerGecerli=n=>!!yerBul(n);

const GOVDE='M44 26 L56 26 L57 32 L70 35 Q75 37 75 45 L78 72 L81 98 L76 101 L72 73 L67 51 L66 64 L65 86 L68 100 L65 150 L62 196 L64 201 L54 201 L54 150 L51 110 L49 110 L46 150 L46 201 L36 201 L38 196 L35 150 L32 100 L35 86 L34 64 L33 51 L28 73 L24 101 L19 98 L22 72 L25 45 Q25 37 30 35 L43 32Z';
// eller ve ayaklar (sağ taraf; sol taraf x → 100-x aynası)
const EL='M19 98 Q16.6 102 17.6 107 Q19 111 22 110.6 Q25 110 25 105.5 L24 101 M18.6 99.6 Q15.6 101.2 15.9 104.6';
const AYAK='M36 201 Q33.5 204.5 36.5 206 L45.5 206 Q47.5 204.5 46 201';
const ayna=d=>d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g,(_,x,y)=>`${+(100-x).toFixed(1)} ${y}`);
// ince anatomi ipuçları: önde köprücük, göğüs, kasık bağı, dizkapağı; arkada omurga, kürek kemikleri, kalça kıvrımları, diz arkası
const DETAY={on:'M44 33 Q38 35 31 36 M56 33 Q62 35 69 36 M50 37 L50 58 M36 92 Q42 100 48 106 M64 92 Q58 100 52 106 M50 74 l0 .4 M38.5 150 a2.6 3.2 0 1 0 5.2 0 a2.6 3.2 0 1 0 -5.2 0 M56.3 150 a2.6 3.2 0 1 0 5.2 0 a2.6 3.2 0 1 0 -5.2 0',
 arka:'M50 30 L50 100 M38 40 L44 42 L42 58 L36 54Z M62 40 L56 42 L58 58 L64 54Z M50 100 L50 108 M36 110 Q43 114 49 110 M64 110 Q57 114 51 110 M37 150 Q41 152 45 150 M55 150 Q59 152 63 150'};
export const siluet=(dx,yuz=dx?'arka':'on')=>`<g class="sn-siluet" transform="translate(${dx} 0)"><circle cx="50" cy="14" r="10"/><path d="${GOVDE}"/><path class="sn-uc" d="${EL} ${ayna(EL)} ${AYAK} ${ayna(AYAK)}"/><path class="sn-detay" d="${DETAY[yuz]}"/></g>`;
const nokta=(i,x,y,r=1,cls='')=>`<g class="mm-nokta${cls}" data-n="${i}" transform="translate(${+x.toFixed(2)} ${+y.toFixed(2)}) scale(${+r.toFixed(3)})"><circle r="8" class="halka"/><circle r="5.2"/><text y="2.6">${i+1}</text></g>`;
const uyar=new Set();const bilinmeyen=n=>{const k=JSON.stringify(n);if(!uyar.has(k)){uyar.add(k);console.warn('beden: bilinmeyen harita noktası',n)}};

/** Tam figür (şikâyetten teste, 2. durak). l: nokta listesi; bilinmeyen nokta çizilmez. */
export const beden=l=>`<svg class="sn-beden" viewBox="0 -2 200 219" role="img" aria-label="Ağrı haritası: ${esc(l.map(n=>yerBul(n)?.[2]).filter(Boolean).join(', '))}">${siluet(0)}${siluet(100)}
 <text class="g-y" x="50" y="215">ÖN</text><text class="g-y" x="150" y="215">ARKA</text>${l.map((n,i)=>{const p=yerBul(n);if(!p){bilinmeyen(n);return''}return nokta(i,p[0],p[1])}).join('')}</svg>`;

/** Bölgeye yakınlaştırılmış harita (mindmap). Noktaları içeren ön ve/veya arka figür penceresi yan yana, aynı ölçekte.
 *  Nokta numarası = satır sırası (data-n). Aynı yere düşen noktalar hafifçe kaydırılır. */
export function bedenYakin(l,{sinif='mm-harita',pay=8,enAz=26,oran=1.45,ara=4}={}){
 const P=l.map((n,i)=>{const p=yerBul(n);if(!p){bilinmeyen(n);return null}const arka=p[0]>=100;return{i,arka,x:p[0]-(arka?100:0),y:p[1],ad:p[2]}}).filter(Boolean);
 if(!P.length)return'';
 const yuzler=[false,true].filter(a=>P.some(p=>p.arka===a)),ys=P.map(p=>p.y);
 let y0=Math.min(...ys)-pay,y1=Math.max(...ys)+pay;if(y1-y0<enAz){const m=(y0+y1)/2;y0=m-enAz/2;y1=m+enAz/2}
 const pen=yuzler.map(a=>{const xs=P.filter(p=>p.arka===a).map(p=>p.x);return{a,m:(Math.min(...xs)+Math.max(...xs))/2,w:Math.max(...xs)-Math.min(...xs)+2*pay}});
 let H=y1-y0,w=Math.max(enAz,...pen.map(p=>p.w));const n=pen.length;
 if(n*w+(n-1)*ara<oran*H)w=(oran*H-(n-1)*ara)/n;            // yatay en az oran: çok uzun harita olmasın
 if(w>112){w=112}if(H>w*n*1.2){H=w*n*1.2;const m=(y0+y1)/2;y0=m-H/2;y1=m+H/2}
 if(y0<-2){y1+=-2-y0;y0=-2}if(y1>212){y0-=y1-212;y1=212}
 const TW=n*w+(n-1)*ara,s=TW/200,ns=s*.72,bant=11*s;         // s: yazı, ns: nokta ölçeği (ekranda sabit boyut); bant: ÖN/ARKA yazısı şeridi
 let svg='',noktalar='',yerlesik=[];
 pen.forEach((p,k)=>{let x0=p.m-w/2;x0=Math.max(-6,Math.min(106-w,x0));const ox=k*(w+ara);p.ox=ox;p.x0=x0;
  svg+=`<svg x="${ox}" y="0" width="${w}" height="${H}" viewBox="${+x0.toFixed(2)} ${+y0.toFixed(2)} ${+w.toFixed(2)} ${+H.toFixed(2)}" overflow="hidden">${siluet(0,p.a?'arka':'on')}</svg>
  <text class="g-y" x="${ox+w/2}" y="${-3.2*s}" style="font-size:${7*s}px">${p.a?'ARKA':'ÖN'}</text>`});
 for(const q of P){const p=pen.find(z=>z.a===q.arka);let x=p.ox+q.x-p.x0,y=q.y-y0,k=0;
  while(yerlesik.some(([a,b])=>Math.hypot(a-x,b-y)<15*ns)&&k<6){const t=-Math.PI/4+k*Math.PI/2;x+=Math.cos(t)*15*ns;y+=Math.sin(t)*15*ns;k++}
  yerlesik.push([x,y]);noktalar+=nokta(q.i,x,y,ns)}
 return`<svg class="${sinif}" viewBox="0 ${+(-bant).toFixed(2)} ${+TW.toFixed(2)} ${+(H+bant).toFixed(2)}" role="img" aria-label="Ağrı haritası: ${esc(P.map(p=>p.ad).filter(Boolean).join(', '))}">${svg}${noktalar}</svg>`}
