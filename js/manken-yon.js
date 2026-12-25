// Omuz açıları -> kol yönü (sağ kol): fleks, abd ve skapular düzlem. three.js'siz saf sabit:
// data/pozlar.js bunu açılışta ister; manken.js (three.js, 2 MB) yalnız 3B sahne açılınca yüklenir.
const rad=d=>d*Math.PI/180;
export const yon={
 fleks:d=>[0,-Math.cos(rad(d)),Math.sin(rad(d))],
 abd:d=>[-Math.sin(rad(d)),-Math.cos(rad(d)),0],
 skap:(d,p=35)=>[-Math.sin(rad(d))*Math.cos(rad(p)),-Math.cos(rad(d)),Math.sin(rad(d))*Math.sin(rad(p))]};
