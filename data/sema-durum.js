import {BOLGELER} from './bolge-kayit.js';
// Omuz dışı şema sahnelerinin adım durumları (js/sema.js çizer). Saf veri: Node testleri de içe aktarır.
// test -> [sahne, adım durumları]. Adım sayısı testler-servikal.js'teki adim ile eşleşir.
export const DURUM={
spurling:['foramen',[{k:0},{k:.45},{k:1}]],
distraksiyon:['foramen',[{k:0},{k:-.4},{k:-1,g:.3}]],
bakody:['foramen',[{k:0,g:.9},{k:0,g:.5},{k:-.15,g:.1}]],
ultt:['sinir',[{abd:20,dir:90,dep:1,g:.1},{abd:90,dir:90,dep:1,g:.3},{abd:90,dir:90,dep:1,bilek:1,g:.45},{abd:90,dir:30,dep:1,bilek:1,g:.75},{abd:90,dir:0,dep:1,bilek:1,bas:22,g:.95}]],
lhermitte:['kord',[{fl:0,bs:1},{fl:.6,bs:1},{fl:1,bs:1,el:1}]],
hoffmann:['kord',[{fl:0,bs:1,fren:1},{fl:0,bs:1,ark:1,fren:1},{fl:0,bs:1,ark:1,fren:0}]],
frt:['c1c2',[{d:0},{d:0,kilit:1},{d:44,kilit:1},{d:28,kilit:1,kisit:1}]],
sharp:['dens',[{kay:0},{kay:1},{kay:0,it:1}]],
ccft:['dbf',[{mm:20},{mm:22,nod:.3},{mm:26,nod:.6},{mm:30,nod:.9},{mm:24,nod:.9,scm:1}]],
adson:['skalen',[{d:0},{d:.6,bas:1},{d:1,bas:1,nb:.2}]],
roos:['skalen',[{d:0},{d:.5,kol:1},{d:.9,kol:1,nb:.4}]]};
export const SEMA_V=['omur','disk','fitik','faset','foramen','kok','sinir','govde','bas','kord','lezyon','atlas','c2','dens','lig_trans','longus','scm','yastik','kot1','skalen_on','skalen_orta','pleksus','a_subclavia'];

for(const[,m]of BOLGELER){Object.assign(DURUM,m.DURUM);for(const v of m.SEMA_V)if(!SEMA_V.includes(v))SEMA_V.push(v)}
