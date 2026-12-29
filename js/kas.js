// Esneyen kaslar ve büyüteç köşesi için saf (DOM'suz, three'siz) yardımcılar; node testleri doğrudan içe aktarır.
// Kas: köken segmenti -> sokulma segmenti boyunca her tepeye iki komşu segment arasında ağırlık (eksen izdüşümü, yumuşak geçiş).
// Her karede tepe = (1-w)·M[i0]·v + w·M[i0+1]·v (doğrusal karışım; M = segmentin dinlenmeden bu yana dünya dönüşümü).
const yumusak=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
// Tepe bulutunun ana ekseni (kovaryansın en büyük öz vektörü, kuvvet yinelemesi) ve ağırlık merkezi.
export function anaEksen(v){const n=v.length/3,o=[0,0,0];for(let i=0;i<n;i++)for(let k=0;k<3;k++)o[k]+=v[i*3+k]/n;const C=[0,0,0,0,0,0,0,0,0];
 for(let i=0;i<n;i++){const d=[v[i*3]-o[0],v[i*3+1]-o[1],v[i*3+2]-o[2]];for(let a=0;a<3;a++)for(let b=0;b<3;b++)C[a*3+b]+=d[a]*d[b]}
 let e=[.577,.577,.577];for(let it=0;it<60;it++){const y=[0,1,2].map(a=>C[a*3]*e[0]+C[a*3+1]*e[1]+C[a*3+2]*e[2]),L=Math.hypot(...y)||1;e=y.map(x=>x/L)}return{o,d:e}}
// Tepelerin eksen üzerindeki izdüşümü.
export const izdusum=(v,o,d)=>{const n=v.length/3,t=new Float32Array(n);for(let i=0;i<n;i++)t[i]=(v[i*3]-o[0])*d[0]+(v[i*3+1]-o[1])*d[1]+(v[i*3+2]-o[2])*d[2];return t};
// Ağırlıklar: ank = zincirdeki her segmentin eksen üzerindeki yeri (artan). Dönüş: i0 (alt komşu zincir sırası), w (üst komşunun payı).
export function kasAgirlik(t,ank){const n=t.length,i0=new Uint8Array(n),w=new Float32Array(n),A=[...ank];for(let j=1;j<A.length;j++)if(A[j]<=A[j-1])A[j]=A[j-1]+1e-6;
 for(let i=0;i<n;i++){const x=t[i];let j=0;while(j<A.length-2&&x>A[j+1])j++;i0[i]=j;w[i]=A.length<2?0:yumusak((x-A[j])/(A[j+1]-A[j]))}return{i0,w}}
// Zincir sıraları (aynı segment tekrar edebilir) için matrislerle karışım. m: her sıra için 16'lık sütun-öncelikli dizi.
export function kasKaristir(dinlen,cik,i0,w,m){const n=dinlen.length/3;for(let i=0;i<n;i++){const x=dinlen[i*3],y=dinlen[i*3+1],z=dinlen[i*3+2],a=m[i0[i]],b=m[i0[i]+1]||a,u=w[i],s=1-u;
 for(let k=0;k<3;k++)cik[i*3+k]=s*(a[k]*x+a[4+k]*y+a[8+k]*z+a[12+k])+u*(b[k]*x+b[4+k]*y+b[8+k]*z+b[12+k])}return cik}
// Büyüteç köşesi: dört köşeden kaçınılacak dikdörtgenlerle en az örtüşeni seç. kac: [{x,y,w,h,a(ağırlık)}].
// Eşitlikte iğnenin karşı yanı (eski kural) kazanır; kutu üst başlık şeridiyle birlikte S × (H+24).
export function lupaKose({w,h,S,H,pin,kac=[]}){const B=H+24,ort=(r,x,y)=>Math.max(0,Math.min(x+S,r.x+r.w)-Math.max(x,r.x))*Math.max(0,Math.min(y+B,r.y+r.h)-Math.max(y,r.y));
 const xs=[14,w-S-14],ys=[40,h-H-56];let en=null;for(const x of xs)for(const y of ys){let c=0;for(const r of kac)c+=ort(r,x,y)*(r.a??1);
  if(pin)c+=((pin.x<w/2)===(x<w/2)?1:0)+((pin.y<h/2)===(y<h/2)?.5:0);if(!en||c<en.c)en={x,y,c}}return{x:en.x,y:en.y}}
