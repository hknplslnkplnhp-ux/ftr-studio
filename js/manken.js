// Muayene sahnesi: hasta + hekim mankeni. Eklem yönleri vektörle verilir, hekimin elleri iki-kemikli IK ile hedefe gider.
// Eksenler: hasta +Z yönüne bakar, hastanın sağı -X, yukarı +Y. Birim: metre.
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
const V=(a)=>a.isVector3?a.clone():new THREE.Vector3(...a);
const rad=d=>d*Math.PI/180;
let kaynak;
export async function yukle(){if(!kaynak)kaynak=new GLTFLoader().loadAsync(new URL('../assets/models/Xbot.glb',import.meta.url).href);return kaynak}
const RENK={
 hasta:{ten:'#d9a27f',ust:'#3f5f73',alt:'#26323c',eklem:'#c98f6c'},
 hekim:{ten:'#ecc3a4',ust:'#f2f4ef',alt:'#0f6b58',eklem:'#cfd8d2'}};
class Figur{
 constructor(gltf,tip){
  this.kok=new THREE.Group();this.m=clone(gltf.scene);this.kok.add(this.m);this.b={};
  this.m.traverse(o=>{if(o.isBone)this.b[o.name.replace(/^mixamorig:?/,'')]=o});
  const r=RENK[tip];
  this.m.traverse(o=>{if(!o.isSkinnedMesh)return;o.frustumCulled=false;o.castShadow=o.receiveShadow=true;
   const g=o.geometry=o.geometry.clone(),si=g.attributes.skinIndex,sw=g.attributes.skinWeight,n=si.count,c=new Float32Array(n*3),ka=new Float32Array(n),col=new THREE.Color();
   for(let i=0;i<n;i++){let best=0,bw=-1;for(let k=0;k<4;k++){const w=sw.getComponent(i,k);if(w>bw){bw=w;best=si.getComponent(i,k)}}
    const nm=o.skeleton.bones[best].name.replace(/^mixamorig:?/,'');let h;
    if(/Head|Neck|Eye/.test(nm))h=r.ten;else if(/Hand/.test(nm))h=r.ten;
    else if(/ForeArm/.test(nm))h=tip==='hasta'?r.ten:r.ust;else if(/Arm$/.test(nm))h=tip==='hasta'?r.ten:r.ust;
    else if(/Shoulder/.test(nm))h=tip==='hasta'?r.ten:r.ust;
    else if(/Spine/.test(nm))h=r.ust;else if(/Foot|Toe/.test(nm))h=tip==='hasta'?r.ten:'#20302b';else h=r.alt;
    ka[i]=/Arm|Hand/.test(nm)?1:0;col.set(h);c[i*3]=col.r;c[i*3+1]=col.g;c[i*3+2]=col.b}
   g.setAttribute('color',new THREE.BufferAttribute(c,3));
   const eklem=/Joint/i.test(o.material.name);
   o.material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:0,color:eklem?'#b9b2ac':'#ffffff'});
   g.setAttribute('kolMu',new THREE.BufferAttribute(ka,1));(this.ag??=[]).push(o);
  });
  if(tip==='hekim'){ // hayalet kipi: kollar opak, gövde saydam (derinlik ön geçişiyle)
   const kes=(m,kol)=>{m.onBeforeCompile=q=>{q.vertexShader='attribute float kolMu;varying float vK;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvK=kolMu;');q.fragmentShader='varying float vK;\n'+q.fragmentShader.replace('void main() {','void main() {\nif('+(kol?'vK<.5':'vK>=.5')+')discard;')};m.customProgramCacheKey=()=>'k'+kol;return m};
   this.hay=[];for(const o of[...this.ag]){o.userData.tam=o.material;o.userData.kol=kes(o.material.clone(),1);
    for(const [i,op] of[[0,{colorWrite:false}],[1,{transparent:true,opacity:.2,depthFunc:THREE.LessEqualDepth,depthWrite:false}]]){const m=kes(o.material.clone(),0);Object.assign(m,op);if(!i)m.transparent=true;const k=o.clone();k.skeleton=o.skeleton;k.bindMatrix=o.bindMatrix;k.bindMatrixInverse=o.bindMatrixInverse;k.material=m;k.renderOrder=5+i;k.castShadow=k.receiveShadow=false;o.parent.add(k);this.hay.push(k)}}}
  this.kok.updateMatrixWorld(true);
  const L=(a,b)=>this.poz(a).distanceTo(this.poz(b));
  this.ust=L('RightArm','RightForeArm');this.on=L('RightForeArm','RightHand');
 }
 poz(n){const v=new THREE.Vector3();this.b[n].getWorldPosition(v);return v}
 hayalet(a){for(const o of this.ag){o.material=a?o.userData.kol:o.userData.tam;o.castShadow=!a}for(const k of this.hay)k.visible=a}
 sifirla(){for(const k in this.b)this.b[k].quaternion.identity()}
 dunyaQ(n,q){const b=this.b[n];b.parent.updateWorldMatrix(true,false);const p=new THREE.Quaternion();b.parent.getWorldQuaternion(p);b.quaternion.copy(p.invert().multiply(q));b.updateMatrixWorld(true)}
 // taraf 'Right'|'Left'; u: kol, f: önkol, el:{yon,avuc}, cukur: dirsek çukuru yönü
 kol(taraf,u,f,el={}){
  const s=taraf==='Right'?-1:1;u=V(u).normalize();f=V(f).normalize();
  let p=f.clone().addScaledVector(u,-f.dot(u));if(p.length()<.12)p=V(el.cukur||[0,0,1]).addScaledVector(u,-V(el.cukur||[0,0,1]).dot(u));p.normalize();
  const taban=(x,z)=>{const X=x.clone().multiplyScalar(s),Y=new THREE.Vector3().crossVectors(z,X).normalize(),Z=new THREE.Vector3().crossVectors(X,Y);return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z))};
  this.dunyaQ(taraf+'Arm',taban(u,p));
  const h=V(el.yon||f).normalize();let a=el.bp?(s<0?new THREE.Vector3().crossVectors(V(el.bp),h):new THREE.Vector3().crossVectors(h,V(el.bp))):V(el.avuc||[0,-1,0]);
  const elQ=(d)=>{const n=a.clone().addScaledVector(d,-a.dot(d)).normalize();const X=d.clone().multiplyScalar(s),Y=n.clone().negate(),Z=new THREE.Vector3().crossVectors(X,Y);return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z))};
  // önkol: dirsek çukuru ile avuç arasında yarı yolda döner (pronasyon/supinasyon)
  const q0=taban(f,u.clone().addScaledVector(f,-u.dot(f)).length()>.12?u.clone().negate().addScaledVector(f,u.dot(f)).normalize():p);
  this.dunyaQ(taraf+'ForeArm',q0.clone().slerp(elQ(f),.6));this.dunyaQ(taraf+'Hand',elQ(h));
  this.parmak(taraf,el.kapa??.15,el.basparmak??0);
 }
 parmak(t,k,bp=0){const s=t==='Right'?1:-1;
  for(const f of['Index','Middle','Ring','Pinky'])for(const i of[1,2,3])this.b[`${t}Hand${f}${i}`].rotation.set(0,0,s*k*(i===1?1.1:1.35));
  this.b[`${t}HandThumb1`].rotation.set(0,s*bp*.6,0);for(const i of[2,3])this.b[`${t}HandThumb${i}`].rotation.set(0,-s*k*.35,0)}
 // eli dünya hedefine götür
 uzan(t,hedef,o={}){
  const S=this.poz(t+'Arm'),w=V(hedef),d=w.clone().sub(S),a=this.ust,b=this.on,L=Math.min(d.length(),(a+b)*.998);d.normalize();
  const c=THREE.MathUtils.clamp((a*a+L*L-b*b)/(2*a*L),-1,1),h=V(o.dirsek||[0,-1,-.2]);h.addScaledVector(d,-h.dot(d)).normalize();
  const E=S.clone().addScaledVector(d,a*c).addScaledVector(h,a*Math.sqrt(1-c*c)),W=S.clone().addScaledVector(d,L);
  this.kol(t,E.clone().sub(S),W.clone().sub(E),o);return W}
 egil(x,y=0,z=0){for(const n of['Spine','Spine1','Spine2'])this.b[n].rotation.set(rad(x)/3,rad(y)/3,rad(z)/3)}
 bas(x,y=0,z=0){this.b.Neck.rotation.set(rad(x)/2,rad(y)/2,rad(z)/2);this.b.Head.rotation.set(rad(x)/2,rad(y)/2,rad(z)/2)}
 otur(ac=0){for(const t of['Right','Left']){const s=t==='Right'?-1:1;this.b[t+'UpLeg'].rotation.set(-Math.PI/2,0,s*rad(ac));this.b[t+'Leg'].rotation.set(Math.PI/2*.96,0,0)}}
 ayakta(){for(const t of['Right','Left']){const s=t==='Right'?-1:1;this.b[t+'UpLeg'].rotation.set(0,0,s*rad(3))}}
 // bacak: kalca [fleksiyon, abdüksiyon, dış rotasyon] derece, diz fleksiyon, ayak [dorsifleksiyon, inversiyon]. Verilen bacak duruşun bacağını ezer.
 bacak(t,{kalca=[0,0,0],diz=0,ayak=[0,0]}){const s=t==='Right'?-1:1,[fl,ab,ro]=kalca;
  this.b[t+'UpLeg'].rotation.set(-rad(fl),s*rad(ro)*BACAK.rot,s*rad(ab),'XZY');this.b[t+'Leg'].rotation.set(rad(diz),0,0);
  const F=this.b[t+'Foot'];F.rotation.set(rad(ayak[0])*BACAK.dorsi,0,0);if(ayak[1])F.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(this.b[t+'ToeBase'].position.clone().normalize(),s*rad(ayak[1])*BACAK.inv))}
}
// Xbot kemik eksenlerinin işaretleri (render.html bacakDene() ile gözle doğrulanır)
export const BACAK={rot:1,dorsi:-1,inv:-1};
// omuz açıları -> kol yönü (sağ kol): fleks, abd ve skapular düzlem
export const yon={
 fleks:d=>[0,-Math.cos(rad(d)),Math.sin(rad(d))],
 abd:d=>[-Math.sin(rad(d)),-Math.cos(rad(d)),0],
 skap:(d,p=35)=>[-Math.sin(rad(d))*Math.cos(rad(p)),-Math.cos(rad(d)),Math.sin(rad(d))*Math.sin(rad(p))]};
// yatış yükseklikleri (kök hattı, m): sedye üstü .675
export const YAT={yuz:.8,yan:.88};
export class Sahne{
 static async kur(canvas,w,h){const s=new Sahne;const g=await yukle();s.r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});s.r.setSize(w,h,false);s.w=w;s.h=h;
  s.r.shadowMap.enabled=true;s.r.shadowMap.type=THREE.PCFSoftShadowMap;s.r.toneMapping=THREE.NoToneMapping;
  s.s=new THREE.Scene;s.k=new THREE.PerspectiveCamera(26,w/h,.05,30);
  s.s.add(new THREE.HemisphereLight('#ffffff','#8fa39a',1.75));const d=new THREE.DirectionalLight('#fff4e6',2.3);d.position.set(-1.6,3.4,2.6);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-1.6,right:1.6,top:2,bottom:-1.6});d.shadow.bias=-.0006;d.shadow.normalBias=.012;d.shadow.radius=5;s.s.add(d,d.target);s.isik=d;
  const r=new THREE.DirectionalLight('#bfe6ff',1.1);r.position.set(2.4,1.6,-2.2);s.s.add(r);
  s.hasta=new Figur(g,'hasta');s.hekim=new Figur(g,'hekim');s.s.add(s.hasta.kok,s.hekim.kok);
  const mat=new THREE.MeshStandardMaterial({color:'#8fa79d',roughness:.85});
  s.tabure=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.07,48),mat);s.sedye=new THREE.Mesh(new THREE.BoxGeometry(.66,.09,2.02),mat);for(const m of[s.tabure,s.sedye]){m.castShadow=m.receiveShadow=true;s.s.add(m)}
  return s}
 // p: poz tanımı (bkz. data/pozlar.js)
 poz(p){const H=this.hasta,D=this.hekim;H.sifirla();D.sifirla();H.kok.position.set(0,0,0);H.kok.rotation.set(0,0,0);this.tabure.visible=this.sedye.visible=false;
  if(p.durus==='otur'){H.otur(6);H.kok.position.y=-.3;this.tabure.visible=true;this.tabure.position.set(0,.58,-.04)}
  else if(p.durus==='sirtustu'){H.kok.rotation.x=-Math.PI/2;H.kok.position.set(0,.8,.98);H.ayakta();this.sedye.visible=true;this.sedye.position.set(.04,.63,0)}
  else if(p.durus==='yuzustu'){H.kok.rotation.x=Math.PI/2;H.kok.position.set(0,YAT.yuz,-.98);H.ayakta();this.sedye.visible=true;this.sedye.position.set(.04,.63,0)}
  else if(p.durus==='yan'){H.kok.rotation.set(-Math.PI/2,0,-Math.PI/2,'ZYX');H.kok.position.set(0,YAT.yan,.98);H.ayakta();this.sedye.visible=true;this.sedye.position.set(.04,.63,0)}
  else H.ayakta();
  for(const[t,k]of[['Right','RB'],['Left','LB']])if(p[k])H.bacak(t,p[k]);
  H.egil(...(p.egil||[0]));H.bas(...(p.bas||[0]));H.kok.updateMatrixWorld(true);
  const kus=p.kusak||0;H.b.RightShoulder.rotation.set(0,0,-rad(kus));H.kok.updateMatrixWorld(true);
  const kq=H.kok.quaternion.clone(),govde=q=>V(q).applyQuaternion(kq).toArray(); // gövde eksenleri -> dünya (yatışlarda kökün dönüşü)
  const kol=(t,a)=>{const o={...a};for(const k of['yon','avuc','cukur','bp'])if(o[k])o[k]=govde(o[k]);
   if(a.hedef)H.uzan(t,a.hedef,{...o,dirsek:o.dirsek});else H.kol(t,govde(a.u),govde(a.f||a.u),o)};
  kol('Right',p.R||{u:[-.1,-1,.06],f:[-.04,-1,.16],avuc:[1,0,0],cukur:[0,0,1]});kol('Left',p.L||{u:[.1,-1,.06],f:[.04,-1,.16],avuc:[-1,0,0],cukur:[0,0,1]});
  H.kok.updateMatrixWorld(true);
  this.n={omuz:H.poz('RightArm'),dirsek:H.poz('RightForeArm'),bilek:H.poz('RightHand'),el:H.poz('RightHandMiddle1'),omuzSol:H.poz('LeftArm'),dirsekSol:H.poz('LeftForeArm'),bilekSol:H.poz('LeftHand'),bas:H.poz('Head'),gogus:H.poz('Spine2'),karin:H.poz('Spine'),pelvis:H.poz('Hips'),
   kalca:H.poz('RightUpLeg'),diz:H.poz('RightLeg'),ayakBilek:H.poz('RightFoot'),ayak:H.poz('RightToeBase'),kalcaSol:H.poz('LeftUpLeg'),dizSol:H.poz('LeftLeg'),ayakBilekSol:H.poz('LeftFoot'),ayakSol:H.poz('LeftToeBase')};
  D.kok.visible=!!p.hekim;D.hayalet(!!p.hayalet);
  if(p.hekim){const h=p.hekim;D.kok.position.set(h.yer[0],h.yer[1]??0,h.yer[2]);D.kok.rotation.set(0,rad(h.don||0),0);D.ayakta();D.egil(...(h.egil||[0]));D.bas(...(h.bas||[12]));D.kok.updateMatrixWorld(true);
   // otomatik yaklaşma: iki el de hedefe yetişene kadar gövdeyi yatayda kaydır
   if(!h.sabit)for(let i=0;i<40;i++){let m=new THREE.Vector3(),c=0;for(const t of['Right','Left']){const e=h[t[0]];if(!e)continue;const d=this.nokta(e.hedef).sub(D.poz(t+'Arm')),L=(D.ust+D.on)*.9,fark=d.length()-L;if(fark>0){d.y=0;m.add(d.normalize().multiplyScalar(Math.min(fark*1.2,.05)));c++}}if(!c)break;D.kok.position.add(m.divideScalar(c));D.kok.updateMatrixWorld(true)}
   for(const t of['Right','Left']){const e=h[t[0]];if(!e){const q=D.kok.quaternion,s=t==='Right'?-1:1;D.kol(t,V([s*.12,-1,.03]).applyQuaternion(q),V([s*.05,-1,.2]).applyQuaternion(q),{avuc:V([-s,0,0]).applyQuaternion(q),cukur:V([0,0,1]).applyQuaternion(q)});continue}
    D.uzan(t,this.nokta(e.hedef),e)}}
  const k={...p.kam};this.k.fov=k.fov||26;
  // sigdir: bakış yönünü koru, hastanın eklem noktalarını (ya da verilen adları) kadraja sığdır
  if(k.sigdir){const ad=Array.isArray(k.sigdir)?k.sigdir:Object.keys(this.n),P=ad.map(a=>this.n[a]);P.push(this.n.bas.clone().add(V([0,.13,0])));const lo=P.reduce((a,b)=>a.clone().min(b)),hi=P.reduce((a,b)=>a.clone().max(b)),c=lo.clone().add(hi).multiplyScalar(.5),r=Math.max(...P.map(q=>q.distanceTo(c)))+.12,d=V(k.yer).sub(V(k.bak)).normalize();k.bak=c.toArray();k.yer=c.clone().addScaledVector(d,r/Math.sin(rad(this.k.fov)/2)).toArray()}
  this.k.position.set(...k.yer);this.k.up.set(...(k.ust||[0,1,0]));this.k.lookAt(...k.bak);this.k.updateProjectionMatrix();this.k.updateMatrixWorld(true);
  this.isik.position.set(...k.yer).multiplyScalar(.6).add(new THREE.Vector3(-1.4,2.6,.3));this.isik.target.position.set(...k.bak);
 }
 // nokta: [x,y,z] veya ['dirsek',dx,dy,dz] veya ['omuz>dirsek',t,dx,dy,dz]
 nokta(q){if(typeof q[0]==='number')return V(q);if(q[0].includes('>')){const[a,b]=q[0].split('>');return this.n[a].clone().lerp(this.n[b],q[1]).add(V([q[2]||0,q[3]||0,q[4]||0]))}return this.n[q[0]].clone().add(V([q[1]||0,q[2]||0,q[3]||0]))}
 izdusum(q){const v=this.nokta(q).project(this.k);return[+((v.x+1)*50).toFixed(2),+((1-v.y)*50).toFixed(2)]}
 ciz(){this.r.render(this.s,this.k)}
}
