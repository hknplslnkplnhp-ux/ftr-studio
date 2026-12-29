// Cihazlar arası aktarım paketi: bayt dizisi <-> karekod metinleri. Saf işlev, ağ yok. Test: tests/aktar-kod.test.mjs
// Parça biçimi (hepsi alfasayısal): "FTR" + sürüm(1) + kimlik(2) + sıra(1) + toplam(1) + özet(2) + taban-45 veri.
// kimlik aynı aktarımın parçalarını tutar; özet her parçanın bozulmadan okunduğunu doğrular.
import {ALFA} from './qr.js';
export const PARCA=1236,EN_COK=36; // parça başına veri karakteri (başlıkla birlikte karekod sürüm 20'ye sığar: 18 hasta tek kod), en çok parça
export function b45(bayt){let s='';for(let i=0;i<bayt.length;i+=2){if(i+1<bayt.length){const x=bayt[i]*256+bayt[i+1];s+=ALFA[x%45]+ALFA[Math.floor(x/45)%45]+ALFA[Math.floor(x/2025)]}else s+=ALFA[bayt[i]%45]+ALFA[Math.floor(bayt[i]/45)]}return s}
export function b45Coz(s){const o=[];for(let i=0;i<s.length;i+=3){const a=[...s.slice(i,i+3)].map(c=>ALFA.indexOf(c));if(a.includes(-1)||a.length===1)throw Error('Bozuk veri');
 if(a.length===3){const x=a[0]+a[1]*45+a[2]*2025;if(x>65535)throw Error('Bozuk veri');o.push(x>>8,x&255)}else{const x=a[0]+a[1]*45;if(x>255)throw Error('Bozuk veri');o.push(x)}}return Uint8Array.from(o)}
const ozet=s=>{let h=7;for(const c of s)h=(h*31+ALFA.indexOf(c))%2025;return ALFA[h%45]+ALFA[Math.floor(h/45)]};
const A=n=>ALFA[n];
/** Baytları karekod metinlerine böler. kimlik: 0–2024 arası sayı (rastgele). */
export function parcala(bayt,kimlik=Math.floor(Math.random()*2025)){const s=b45(bayt),n=Math.max(1,Math.ceil(s.length/PARCA));if(n>EN_COK)throw Error('Liste karekodla aktarmak için çok büyük. Dosyayla aktar.');
 const boy=Math.ceil(s.length/n/3)*3,k=A(kimlik%45)+A(Math.floor(kimlik/45)%45);return Array.from({length:n},(_,i)=>{const v=s.slice(i*boy,(i+1)*boy),bas='FTR1'+k+A(i)+A(n-1);return bas+ozet(bas+v)+v})}
/** Okunan parçaları toplar. ekle(metin) -> {durum:'yabanci'|'bozuk'|'baska'|'var'|'yeni'|'tamam', var, toplam, bayt?} */
export function toplayici(){let kim=null,n=0;const p=new Map;return{ekle(m){m=String(m||'');if(!m.startsWith('FTR1')||m.length<11)return{durum:'yabanci',var:p.size,toplam:n};
  const bas=m.slice(0,8),v=m.slice(10);if(ozet(bas+v)!==m.slice(8,10))return{durum:'bozuk',var:p.size,toplam:n};const k=m.slice(4,6),i=ALFA.indexOf(m[6]),t=ALFA.indexOf(m[7])+1;
  if(i<0||t<1||i>=t||t>EN_COK)return{durum:'bozuk',var:p.size,toplam:n};if(kim===null){kim=k;n=t}else if(k!==kim||t!==n)return{durum:'baska',var:p.size,toplam:n};
  if(p.has(i))return{durum:'var',var:p.size,toplam:n};p.set(i,v);if(p.size<n)return{durum:'yeni',var:p.size,toplam:n};
  try{return{durum:'tamam',var:n,toplam:n,bayt:b45Coz(Array.from({length:n},(_,j)=>p.get(j)).join(''))}}catch{return{durum:'bozuk',var:p.size,toplam:n}}},sifirla(){kim=null;n=0;p.clear()}}}
