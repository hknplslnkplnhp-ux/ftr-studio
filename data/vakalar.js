// 20 kurgusal vaka. m/oz: yalnız normalden sapan ya da vakaya özgü bulgular [ham bulgu, doğru kayıt]; gerisi formalan.js normalidir.
// an: [örnek kayıt, aranan ögeler [ad, küçük harfli desen]]. gerek: [alan ya da oz:test, niçin]. kritik: atlanırsa puan 60 ile sınırlanır.
import {OMUZ} from './vakalar-omuz.js';import {BOYUN} from './vakalar-boyun.js';import {ALAN,OZSEC,BOYUNTEST} from './formalan.js';import {T} from './testler.js';
export const BOLGEAD={omuz:'Omuz',boyun:'Boyun'};
export const VAKALAR=[...OMUZ,...BOYUN];
export const VAKA=Object.fromEntries(VAKALAR.map(v=>[v.id,v]));
// Standart formda zaten alanı olan testler özel testlerde yinelenmez (Spurling = komp, distraksiyon = dist, Hoffmann = pat).
export const FORMDA={spurling:'komp',distraksiyon:'dist',hoffmann:'pat'};
export const OZTEST={...Object.fromEntries(Object.values(T).filter(t=>!FORMDA[t.id]).map(t=>[t.id,{ad:t.ad,neg:t.neg,sec:OZSEC}])),...Object.fromEntries(Object.entries(BOYUNTEST).map(([k,t])=>[k,{ad:t.ad,neg:t.neg,sec:t.sec||OZSEC}]))};
// anahtar: alan adı, 'oz:test' ya da 'xray' -> {ad, sec, ham, cevap}
export function alan(v,k){if(k==='xray')return v.gor?{ad:'X-Ray',sec:v.gor.soru,ham:v.gor.metin,cevap:v.gor.soru[0]}:{ad:'X-Ray',sec:['Görüntüleme yok'],ham:'Hasta görüntüleme getirmedi.',cevap:'Görüntüleme yok'};
 if(k.startsWith('oz:')){const i=k.slice(3),t=OZTEST[i],[ham,cevap]=v.oz[i]||v.ozVars||[t.neg,'Negatif'];return{ad:t.ad,sec:t.sec,ham,cevap}}
 const a=ALAN[k],[ham,cevap]=v.m[k]||[a.ham,a.cevap];return{ad:a.ad,sec:a.sec,ham,cevap}}
export const guc=(c,y,m)=>c?.[y]?.[m]??5;
export const gucDogru=(a,b,ms)=>ms.every(([m])=>['sag','sol'].every(y=>+a?.[y]?.[m]===guc(b,y,m)));
