// Pleksus şemalarının ortak geometri yardımcıları (data/pleksus-servikal.js, -lomber.js, -sakral.js kullanır).
// Parça: a → b arasında S eğrisi (js/pleksus.js `d` ile aynı biçim). Şema viewBox 0 0 1000 620.
export const P=(id,tip,ad,kok,a,b,ek={})=>({id,tip,ad,kok,a,b,...ek});
/** S eğrisinin t parametresindeki noktası. */
export const egriNokta=(p,t)=>[p.a[0]+(p.b[0]-p.a[0])*(1.5*t*(1-t)+t**3),p.a[1]+(p.b[1]-p.a[1])*(3*t*t-2*t**3)];
const uz=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
/** t parametresinin eğri boyuna oranı (akış noktaları ve yol boyaması boy oranıyla çalışır). */
export const egriOran=(p,t)=>{let k=0,top=0,once=p.a;for(let i=1;i<=80;i++){const n=egriNokta(p,i/80);top+=uz(once,n);if(i/80<=t+1e-9)k=top;once=n}return+(k/top).toFixed(3)};
const y1=n=>+n.toFixed(1);
/** Birkaç parçadan lif toplayan ince yan dal: ustler [[parça, t]] sırasıyla geçilir (her birinde düğüm), sonra `son` noktasına kıvrılır.
 *  son: [x,y] · ek.et verilmezse etiket ucun yanına konur · ek.dik: true ise uca yatay girmek yerine doğrudan eğriyle gider (kısa dallar) */
export function bag(id,ad,kok,ustler,son,ek={}){const nk=ustler.map(([p,t])=>egriNokta(p,t)),s=nk[nk.length-1],[ex,ey]=son,yon=ex>=s[0]?1:-1;
 const kuyruk=ek.dik?[[s[0],s[1]+(ey-s[1])*.6],[ex-(ex-s[0])*.5,ey],[ex,ey]]:[[s[0],s[1]+(ey-s[1])*.8],[s[0]+yon*18,ey],[s[0]+yon*Math.min(80,Math.abs(ex-s[0])),ey]];
 const bz=t=>{const u=1-t;return[0,1].map(i=>u**3*s[i]+3*u*u*t*kuyruk[0][i]+3*u*t*t*kuyruk[1][i]+t**3*kuyruk[2][i])};
 let egri=0,o=s;for(let i=1;i<=40;i++){const n=bz(i/40);egri+=uz(o,n);o=n}
 const ara=nk.slice(1).map((n,i)=>uz(nk[i],n)),top=ara.reduce((a,b)=>a+b,0)+egri+(ek.dik?0:uz(kuyruk[2],son));let kum=0;
 const ust=ustler.map(([p,t],i)=>{if(i)kum+=ara[i-1];return[p.id,egriOran(p,t),+(kum/top).toFixed(3)]});
 const yol=`M${y1(nk[0][0])} ${y1(nk[0][1])}`+nk.slice(1).map(n=>` L${y1(n[0])} ${y1(n[1])}`).join('')+` C${kuyruk.map(n=>y1(n[0])+' '+y1(n[1])).join(' ')}`+(ek.dik?'':` L${ex} ${ey}`);
 const{dik,...kalan}=ek;return P(id,'yan',ad,kok,0,0,{ust,yol,dugum:nk.map(n=>[y1(n[0]),y1(n[1])]),et:[ex+(yon>0?12:-12),ey+5,yon>0?'start':'end'],...kalan})}
