// Pleksus ağının saf mantığı (DOM yok; tests/pleksus.test.mjs sınar). motor(PARCA) her pleksus için ayrı kurulur; dosyanın kendi dışa aktarımları brakiyal pleksusundur (data/pleksus.js).
import {PARCA} from '../data/pleksus.js';
/** Üst bağlantılar: [{id, cik, bas}] — üst parçanın cik oranında ayrılır, bu parçanın bas oranından başlar. */
export const ustler=p=>(p.ust||[]).map(u=>Array.isArray(u)?{id:u[0],cik:u[1],bas:u[2]}:{id:u,cik:1,bas:0});
export function motor(PARCA){
 const S=Object.fromEntries(PARCA.map(p=>[p.id,p]));
 const grup=id=>S[id].grup||id;
 const uyeler=g=>PARCA.filter(p=>grup(p.id)===g).map(p=>p.id);
 /** Bir kök lifinin, kökten verilen parçaya kadar izlediği yol: [{id,a,b}] (a,b parça üstündeki oranlar). Lif bu parçadan geçmiyorsa null. */
 function yol(id,kok){const p=S[id];if(!p.kok.includes(kok))return null;const u=ustler(p).find(x=>S[x.id].kok.includes(kok));
  if(!u)return p.tip==='kok'?[{id,a:0,b:1}]:null;const once=yol(u.id,kok);if(!once)return null;once[once.length-1].b=u.cik;return[...once,{id,a:u.bas,b:1}]}
 /** Parçaya gelen bütün yollar (her kök için bir tane). */
 const yollar=id=>S[id].kok.map(k=>yol(id,k)).filter(Boolean);
 /** Seçilen grubu besleyen parçalar (kökten o sinire). */
 const yukari=g=>new Set(uyeler(g).flatMap(id=>yollar(id).flat().map(x=>x.id)));
 /** Verilen parçadan lif alan bütün parçalar (kendisi dahil). */
 const asagi=id=>new Set(PARCA.filter(q=>yollar(q.id).some(y=>y.some(x=>x.id===id))).map(q=>q.id));
 /** id parçasında tam kesi ('a+b': birden çok parça birlikte). Dönen: {parca:{id:'tam'|'kismi'}, sinir:[{g,ad,kayip,tam}]} (sinir: terminal ve yan dallar; parçalı sinirde grubun ana parçası). */
 function lezyon(id){const kesi=id.split('+'),parca={},sinir=[];
  for(const q of PARCA){const kayip=q.kok.filter(k=>yol(q.id,k)?.some(x=>kesi.includes(x.id)));if(kayip.length)parca[q.id]=kayip.length===q.kok.length?'tam':'kismi';
   if((q.tip==='dal'||q.tip==='yan')&&grup(q.id)===q.id&&kayip.length)sinir.push({g:q.id,ad:q.ad,kayip,tam:kayip.length===q.kok.length})}
  return{parca,sinir}}
 return{S,grup,uyeler,yol,yollar,yukari,asagi,lezyon}}
export const{S,grup,uyeler,yol,yollar,yukari,asagi,lezyon}=motor(PARCA);
