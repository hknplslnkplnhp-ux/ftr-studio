// Karekod üretici (ISO/IEC 18004, yalnız alfasayısal kip, düzeltme düzeyi L, sürüm 1–40). Bağımlılık yok, saf işlev.
// Kullanım: qrMatris('METIN') -> kare boolean dizisi (true = koyu). Metin yalnız 0-9 A-Z boşluk $%*+-./: içerebilir (js/aktar-kod.js taban-45 bunu üretir).
// Doğrulama: tests/qr.test.mjs (bağımsız bir okuyucuyla okunmuş örneklerin özeti).
export const ALFA='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';
const EKK=[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30]; // blok başına düzeltme baytı (L)
const BLOK=[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25]; // blok sayısı (L)
const hamModul=v=>{let r=(16*v+128)*v+64;if(v>=2){const n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36}return r};
const veriBayt=v=>Math.floor(hamModul(v)/8)-EKK[v]*BLOK[v];
const sayacBit=v=>v<10?9:v<27?11:13;
const bitGerek=(n,v)=>4+sayacBit(v)+11*Math.floor(n/2)+6*(n%2);
/** Bu uzunluktaki alfasayısal metnin sığdığı en küçük sürüm; sığmazsa 0. */
export const qrSurum=n=>{for(let v=1;v<=40;v++)if(bitGerek(n,v)<=veriBayt(v)*8)return v;return 0};
/** Verilen sürüme sığan en uzun alfasayısal metin. */
export const qrSigar=v=>{let n=0;while(bitGerek(n+1,v)<=veriBayt(v)*8)n++;return n};
const carp=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x}return z&255};
const bolen=d=>{const r=Array(d).fill(0);r[d-1]=1;let k=1;for(let i=0;i<d;i++){for(let j=0;j<d;j++){r[j]=carp(r[j],k);if(j+1<d)r[j]^=r[j+1]}k=carp(k,2)}return r};
const kalan=(veri,b)=>{const r=b.map(()=>0);for(const x of veri){const f=x^r.shift();r.push(0);b.forEach((c,i)=>r[i]^=carp(c,f))}return r};
export function qrMatris(metin){
 const s=String(metin);for(const c of s)if(!ALFA.includes(c))throw Error('Karekod: desteklenmeyen karakter');
 const v=qrSurum(s.length);if(!v)throw Error('Karekod: metin çok uzun');
 // 1) veri bitleri
 const bit=[],ekle=(d,n)=>{for(let i=n-1;i>=0;i--)bit.push((d>>>i)&1)};
 ekle(2,4);ekle(s.length,sayacBit(v));
 for(let i=0;i+1<s.length;i+=2)ekle(ALFA.indexOf(s[i])*45+ALFA.indexOf(s[i+1]),11);
 if(s.length%2)ekle(ALFA.indexOf(s.at(-1)),6);
 const kap=veriBayt(v)*8;ekle(0,Math.min(4,kap-bit.length));ekle(0,(8-bit.length%8)%8);
 for(let p=0xEC;bit.length<kap;p^=0xEC^0x11)ekle(p,8);
 const veri=[];for(let i=0;i<bit.length;i+=8)veri.push(bit.slice(i,i+8).reduce((a,b)=>a<<1|b,0));
 // 2) düzeltme baytları ve bloklar arası sıralama
 const nb=BLOK[v],ek=EKK[v],ham=Math.floor(hamModul(v)/8),kisa=nb-ham%nb,kisaBoy=Math.floor(ham/nb),bl=[],bo=bolen(ek);
 for(let i=0,k=0;i<nb;i++){const d=veri.slice(k,k+kisaBoy-ek+(i<kisa?0:1));k+=d.length;const e=kalan(d,bo);if(i<kisa)d.push(0);bl.push(d.concat(e))}
 const tum=[];for(let i=0;i<bl[0].length;i++)bl.forEach((b,j)=>{if(i!==kisaBoy-ek||j>=kisa)tum.push(b[i])});
 // 3) işlev desenleri
 const n=v*4+17,m=Array.from({length:n},()=>Array(n).fill(false)),isl=Array.from({length:n},()=>Array(n).fill(false));
 const koy=(x,y,k)=>{m[y][x]=!!k;isl[y][x]=true};
 for(let i=0;i<n;i++){koy(6,i,i%2===0);koy(i,6,i%2===0)}
 for(const[cx,cy]of[[3,3],[n-4,3],[3,n-4]])for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),x=cx+dx,y=cy+dy;if(x>=0&&x<n&&y>=0&&y<n)koy(x,y,d!==2&&d!==4)}
 const hiz=[];if(v>1){const na=Math.floor(v/7)+2,adim=v===32?26:Math.ceil((v*4+4)/(na*2-2))*2;hiz.push(6);for(let p=n-7;hiz.length<na;p-=adim)hiz.splice(1,0,p)}
 hiz.forEach((cx,i)=>hiz.forEach((cy,j)=>{const na=hiz.length;if(i===0&&j===0||i===0&&j===na-1||i===na-1&&j===0)return;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)koy(cx+dx,cy+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}));
 const bicim=mask=>{const d=1<<3|mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=(d<<10|r)^0x5412,g=i=>(b>>>i)&1;
  for(let i=0;i<=5;i++)koy(8,i,g(i));koy(8,7,g(6));koy(8,8,g(7));koy(7,8,g(8));for(let i=9;i<15;i++)koy(14-i,8,g(i));
  for(let i=0;i<8;i++)koy(n-1-i,8,g(i));for(let i=8;i<15;i++)koy(8,n-15+i,g(i));koy(8,n-8,1)};
 bicim(0);
 if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const b=v<<12|r;for(let i=0;i<18;i++){const k=(b>>>i)&1,a=n-11+i%3,c=Math.floor(i/3);koy(a,c,k);koy(c,a,k)}}
 // 4) veri yerleşimi (zikzak)
 let i=0;for(let sag=n-1;sag>=1;sag-=2){if(sag===6)sag=5;for(let d=0;d<n;d++)for(let j=0;j<2;j++){const x=sag-j,y=((sag+1)&2)===0?n-1-d:d;if(!isl[y][x]&&i<tum.length*8){m[y][x]=((tum[i>>>3]>>>(7-(i&7)))&1)===1;i++}}}
 // 5) maske: sekizini dene, en düşük cezalıyı seç (düz koşular, 2×2 bloklar, koyu oranı)
 const MASKE=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
 const uygula=k=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!isl[y][x]&&MASKE[k](x,y))m[y][x]=!m[y][x]};
 const ceza=()=>{let c=0,koyu=0;for(let y=0;y<n;y++){let kx=1,ky=1;for(let x=0;x<n;x++){if(m[y][x])koyu++;
   if(x){kx=m[y][x]===m[y][x-1]?kx+1:1;if(kx===5)c+=3;else if(kx>5)c++;ky=m[x][y]===m[x-1][y]?ky+1:1;if(ky===5)c+=3;else if(ky>5)c++}
   if(x&&y&&m[y][x]===m[y][x-1]&&m[y][x]===m[y-1][x]&&m[y][x]===m[y-1][x-1])c+=3}}
  return c+Math.floor(Math.abs(koyu*20-n*n*10)/(n*n))*10};
 let iyi=0,en=Infinity;for(let k=0;k<8;k++){uygula(k);bicim(k);const c=ceza();if(c<en){en=c;iyi=k}uygula(k)}
 uygula(iyi);bicim(iyi);return m;
}
/** Matrisi SVG metnine çevirir (4 modül sessiz kenar, tek yol; keskin kenarlı). */
export function qrSvg(m,ad='Karekod'){const n=m.length,q=4;let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m[y][x])d+=`M${x+q} ${y+q}h1v1h-1z`;
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n+2*q} ${n+2*q}" shape-rendering="crispEdges" role="img" aria-label="${ad}"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`}
