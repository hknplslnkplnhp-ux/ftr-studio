// Gerçek kemik/kas geometrisi (BodyParts3D, CC BY-SA 2.1 JP) + şematik bursa, ligament, tendon ve sinirler.
// Çizim yalnız kullanıcı döndürünce, seçim değişince ve anlatım canlandırması sürerken yapılır.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';import {vuduKatman} from './vudu.js';import {lupa} from './lupa.js';
const C=(x,y,z)=>new THREE.Vector3(x*.01,(z-1280)*.01,-y*.01); // BodyParts3D mm -> sahne
export const RENK={kemik:'#e9dfc6',govde:'#d9d6c6',kas:'#b5483f',damar:'#c8202f',tendon:'#dcc078',sinir:'#e3b505',ligament:'#6f9f97',bursa:'#4aa3c7'};
let veri;
const indir=()=>veri??=(async()=>{const b='../assets/models/omuz.';const [j,a]=await Promise.all([fetch(new URL(b+'json',import.meta.url)).then(r=>r.json()),fetch(new URL(b+'bin',import.meta.url)).then(r=>r.arrayBuffer())]);
 return j.parts.map(p=>{const q=new Uint16Array(a,p.po,p.v*3),v=new Float32Array(p.v*3);for(let i=0;i<p.v;i++){const g=k=>p.min[k]+q[i*3+k]/65535*(p.max[k]-p.min[k]),w=C(g(0),g(1),g(2));v.set([w.x,w.y,w.z],i*3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(v,3));g.setIndex(new THREE.BufferAttribute(new Uint16Array(a,p.io,p.i),1));
  // eksen dönüşümü (x, z, -y) yön korur: üçgen sırası değişmez
  g.computeVertexNormals();return{...p,g}})})();
const SK=new Set(['scapula','supraspinatus','infraspinatus','subscapularis','teres_minor']);
const KOL=new Set(['humerus','radius','ulna','biseps_uzun']); // biseps uzun başı humerusla birlikte döner
export class Atlas{
 static async kur(kap,{sec,etiket}={}){const a=new Atlas;a.kap=kap;a.sec=sec;a.etiketAc=etiket!==false;const P=await indir();
  a.r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});a.r.setPixelRatio(Math.min(devicePixelRatio,2));kap.append(a.r.domElement);a.r.domElement.setAttribute('aria-label','Etkileşimli omuz anatomisi');a.r.domElement.tabIndex=0;
  a.s=new THREE.Scene;a.k=new THREE.PerspectiveCamera(28,1,.1,60);a.s.add(new THREE.HemisphereLight('#fff','#7d938a',1.7));const l=new THREE.DirectionalLight('#fff3e2',2.2);l.position.set(-4,6,6);const l2=new THREE.DirectionalLight('#cfe9ff',1);l2.position.set(5,2,-6);a.s.add(l,l2);
  a.m={};a.kol=new THREE.Group;a.on=new THREE.Group;a.sk=new THREE.Group;a.kol.add(a.on);a.sk.add(a.kol);a.s.add(a.sk);
  a.gh=C(-163,-71,1323);a.dirsek=C(-219,-62,1052);a.kol.position.copy(a.gh);a.on.position.copy(a.dirsek).sub(a.gh);
  const ekle=(key,layer,g,sematik)=>{const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:RENK[layer],roughness:.62,side:THREE.DoubleSide}));m.userData={key,layer,sematik};m.material.color.offsetHSL(0,0,layer==='kas'?(key.length%5-2)*.018:0);a.m[key]=m;return m};
  for(const p of P){const m=ekle(p.key,p.layer,p.g);if(KOL.has(p.key)){const ust=p.key==='humerus'||p.key==='biseps_uzun',o=ust?a.gh:a.dirsek;m.geometry=p.g.clone().translate(-o.x,-o.y,-o.z);(ust?a.kol:a.on).add(m)}else(SK.has(p.key)?a.sk:a.s).add(m)}
  // yer işaretleri geometriden okunur
  const uc=(k,f,s)=>{const v=a.m[k].geometry.attributes.position,q=new THREE.Vector3(),e=new THREE.Vector3();let b=-1e9;for(let i=0;i<v.count;i++){q.fromBufferAttribute(v,i);if(f&&!f(q))continue;const w=s(q);if(w>b){b=w;e.copy(q)}}return e};
  a.y={korakoid:uc('scapula',null,q=>q.z),akromion:uc('scapula',q=>q.y>.55,q=>-q.x+q.z*.6),tuberkul:uc('humerus',q=>q.y>-.15,q=>-q.x+q.y*.5),klavDis:uc('clavicula',null,q=>-q.x)};
  const tup=(key,layer,n,r)=>(key==='n_axillaris'?a.s:a.sk).add(ekle(key,layer,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(n),40,r,10),true));
  const ko=a.y.korakoid,ak=a.y.akromion;tup('ca_ligament','ligament',[ko.clone().add(new THREE.Vector3(0,-.02,-.05)),ko.clone().lerp(ak,.5).add(new THREE.Vector3(0,.04,.04)),ak.clone().add(new THREE.Vector3(.04,-.03,-.03))],.034);
  const acg=new THREE.SphereGeometry(1,24,16);acg.scale(.085,.045,.075);const ac=ekle('ac_ligament','ligament',acg,true);ac.position.copy(a.y.klavDis).add(new THREE.Vector3(-.01,-.03,0));a.sk.add(ac);
  tup('n_axillaris','sinir',[C(-95,-88,1318),C(-135,-82,1292),C(-168,-60,1276),C(-196,-52,1282),C(-208,-78,1280)],.028);
  tup('n_suprascapularis','sinir',[C(-40,-70,1400),C(-85,-60,1368),C(-108,-52,1348),C(-124,-40,1332),C(-118,-24,1312),C(-104,-12,1290)],.026);
  {const v=a.m.humerus.geometry.attributes.position,q=new THREE.Vector3();let n=0,t=0;for(let i=0;i<v.count;i++){q.fromBufferAttribute(v,i);if(q.y>.1&&q.y>Math.abs(q.x)){t+=q.length();n++}}a.bas=t/n}
  const bu=ekle('bursa','bursa',new THREE.SphereGeometry(a.bas+.035,40,20,0,Math.PI*2,0,.82),true);bu.position.copy(a.gh);bu.rotation.z=.32;bu.rotation.x=.12;a.sk.add(bu);
  const fp=ekle('tendon_ss','tendon',new THREE.BufferGeometry,true);a.sk.add(fp);
  const piv=a.y.klavDis.clone();a.piv=piv;a.sk.position.copy(piv);for(const c of a.sk.children)if(c!==fp)c.position.sub(piv);
  a.o=new OrbitControls(a.k,a.r.domElement);a.o.enableDamping=false;a.o.minDistance=2.5;a.o.maxDistance=14;a.o.enableZoom=true;a.o.addEventListener('change',()=>a.ciz());a.o.addEventListener('start',()=>{if(a.gecis){const g=a.gecis;a.kol.quaternion.copy(g.b.k);a.on.quaternion.copy(g.b.o);a.sk.rotation.z=g.b.z;a.gecis=null;a.tendon()}});
  a.ust=document.createElement('div');a.ust.className='atlas-etiket';a.cz=document.createElementNS('http://www.w3.org/2000/svg','svg');kap.append(a.ust);
  let d;a.r.domElement.addEventListener('pointerdown',e=>d=[e.clientX,e.clientY]);a.r.domElement.addEventListener('pointerup',e=>{if(!d||Math.hypot(e.clientX-d[0],e.clientY-d[1])>5)return;const k=a.vur(e);if(k)a.sec?.(k,e)});
  a.ro=new ResizeObserver(()=>a.boy());a.ro.observe(kap);a.kolPoz(null);a.bak('on');a.boy();return a}
 vur(e){const b=this.r.domElement.getBoundingClientRect(),r=new THREE.Raycaster;r.setFromCamera(new THREE.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),this.k);const h=r.intersectObjects(Object.values(this.m).filter(m=>m.visible&&m.userData.layer!=='govde'),false)[0];return h?.object.userData.key}
 boy(){const w=this.kap.clientWidth,h=this.kap.clientHeight;if(!w||!h)return;this.r.setSize(w,h,false);this.k.aspect=w/h;this.k.updateProjectionMatrix();this.ciz()}
 bak(y,yakin,sessiz){if(!sessiz)this.gecis=null;const m=yakin?this.gh.clone().add(new THREE.Vector3(.12,-.02,0)):C(-150,-65,1305),v={on:[-.35,.12,1],arka:[-.3,.2,-1],yan:[-1,.1,.18],ust:[-.15,1,.12],mek:[-.75,.18,.8]}[y]||y;this.o.target.copy(m);this.k.position.copy(m).add(new THREE.Vector3(...v).normalize().multiplyScalar(yakin?yakin:6.6));if(sessiz)return;this.o.update();this.ciz()}
 // R: pozlar.js içindeki sağ kol tanımı (u, f, cukur, bp) -> humerus ve önkol; kemik geometrisi gerçek, dizilim şematik
 kolPoz(R,oran=1/3,sessiz){if(!sessiz)this.gecis=null;this.sk.rotation.z=0;const X=(u,p)=>{const z=p.clone().addScaledVector(u,-p.dot(u)).normalize();return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(u,new THREE.Vector3().crossVectors(z,u),z))};
  const u0=this.dirsek.clone().sub(this.gh).normalize(),f0=new THREE.Vector3(-.12,-1,.12).normalize(),on=new THREE.Vector3(0,0,1),V=q=>new THREE.Vector3(...q).normalize();
  if(R?.u){const u=V(R.u),f=V(R.f||R.u);let p=f.clone().addScaledVector(u,-f.dot(u));if(p.length()<.12)p=V(R.cukur||[0,0,1]);const q=X(u,p).multiply(X(u0,on).invert());this.kol.quaternion.copy(q);
   const g=R.f?f:u.clone();const q2=new THREE.Quaternion().setFromUnitVectors(f0.clone().applyQuaternion(q),g).multiply(q);this.on.quaternion.copy(q.clone().invert().multiply(q2))}
  else{this.kol.quaternion.identity();this.on.quaternion.identity()}
  // skapulohumeral ritim: 30° sonrası yaklaşık 2:1; humerusun gövdeye göre yönü korunur
  if(R?.u){const e=Math.acos(Math.max(-1,Math.min(1,-V(R.u).y)))*180/Math.PI,w=-Math.max(0,e-30)*oran*Math.PI/180*(Math.abs(R.u[0])>.2&&R.u[0]>0?.4:1);this.sk.rotation.z=w;this.kol.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),-w))}
  if(!sessiz){this.tendon();this.ciz()}}
 // tendon, humerusun o anki dönüşüne göre başın üstünden yeniden kurulur
 tendon(){this.sk.updateMatrixWorld(true);const g0=this.gh.clone().sub(this.piv),t=this.y.tuberkul.clone().applyQuaternion(this.kol.quaternion),a=C(-112,-42,1340).sub(this.gh),d0=a.clone().normalize(),d1=t.clone().normalize(),Q=new THREE.Quaternion().setFromUnitVectors(d0,d1),pts=[a.clone().add(g0)];
  for(let i=1;i<=7;i++){const f=i/7,u=d0.clone().applyQuaternion(new THREE.Quaternion().slerp(Q,f));pts.push(u.multiplyScalar(Math.max(this.bas+.015,a.length()*(1-f)+t.length()*f)).add(g0))}const c=new THREE.CatmullRomCurve3(pts);this.m.tendon_ss.geometry.dispose();this.m.tendon_ss.geometry=new THREE.TubeGeometry(c,40,.045,12)}
 // pozdan poza yumuşak geçiş; kamera da aynı sürede döner. Hareket azaltma açıksa doğrudan yerleşir.
 canlan(R,oran,yon,yakin=4,ms=1500){const al=()=>({k:this.kol.quaternion.clone(),o:this.on.quaternion.clone(),z:this.sk.rotation.z,c:this.k.position.clone(),h:this.o.target.clone()}),a=al();this.kolPoz(R,oran,true);this.bak(yon,yakin,true);const b=al();
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){this.gecis=null;this.tendon();this.o.update();return this.ciz()}
  this.gecis={a,b,t:performance.now(),ms};this.kol.quaternion.copy(a.k);this.on.quaternion.copy(a.o);this.sk.rotation.z=a.z;this.k.position.copy(a.c);this.o.target.copy(a.h);this.don()}
 nabiz(acik){this.atis=acik&&!matchMedia('(prefers-reduced-motion:reduce)').matches;if(this.atis)this.don();else this.ciz()}
 temas(n){this.n=n;if(!this.ben){this.ben=new THREE.Mesh(new THREE.SphereGeometry(.05,20,14),new THREE.MeshBasicMaterial({color:'#e0125c',transparent:true,opacity:.5,depthTest:false}));this.ben.renderOrder=9;this.sk.add(this.ben)}this.ben.visible=!!n;this.temasYer()}
 oluk(){if(this.ol)return this.ol;const v=this.m.biseps_uzun.geometry.attributes.position,q=new THREE.Vector3(),t=new THREE.Vector3();let n=0;for(let i=0;i<v.count;i++){q.fromBufferAttribute(v,i);if(q.y>-.35&&q.y<-.2){t.add(q);n++}}return this.ol=n?t.divideScalar(n):new THREE.Vector3(0,-.25,.25)}
 temasYer(){if(!this.n||!this.ben)return;const g0=this.gh.clone().sub(this.piv),don=v=>v.applyQuaternion(this.kol.quaternion).add(g0),V=THREE.Vector3;this.ben.position.copy({sub:()=>don(this.y.tuberkul.clone()).lerp(this.y.akromion.clone().sub(this.piv),.45),ak:()=>this.y.klavDis.clone().sub(this.piv),oluk:()=>don(this.oluk().clone()),on:()=>g0.add(new V(.03,-.02,this.bas*.95))}[this.n]())}
 don(){if(this.raf)return;const f=()=>{this.raf=0;if(this.bitti)return;const s=performance.now(),g=this.gecis;
   if(g){const x=Math.min(1,(s-g.t)/g.ms),e=x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,{a,b}=g;this.kol.quaternion.slerpQuaternions(a.k,b.k,e);this.on.quaternion.slerpQuaternions(a.o,b.o,e);this.sk.rotation.z=a.z+(b.z-a.z)*e;this.tendon();
    const p=a.c.clone().sub(a.h),q=b.c.clone().sub(b.h),r=p.length()+(q.length()-p.length())*e,w=new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(p.clone().normalize(),q.clone().normalize()),e);this.o.target.lerpVectors(a.h,b.h,e);this.k.position.copy(this.o.target).add(p.normalize().applyQuaternion(w).multiplyScalar(r));this.k.lookAt(this.o.target);if(x>=1){this.gecis=null;this.o.update()}}
   const d=this.atis?.5+.5*Math.sin(s/330):.4;for(const k of this.vur_||[])this.m[k].material.emissiveIntensity=.16+d*.36;if(this.ben){this.ben.scale.setScalar(.8+d*.7);this.temasYer()}this.ciz();if(this.gecis||this.atis)this.raf=requestAnimationFrame(f)};this.raf=requestAnimationFrame(f)}
 goster({katman,yalniz,vurgu=[],soluk}={}){this.vur_=vurgu.filter(k=>this.m[k]);for(const k in this.m){const m=this.m[k],L=m.userData.layer;m.visible=yalniz?yalniz.includes(k):katman?katman.has(L):true;const v=vurgu.includes(k);m.material.emissive.set(v?RENK[L]:'#000');m.material.emissiveIntensity=v?.32:0;const s=soluk&&!v;m.material.transparent=s||L==='bursa';m.material.opacity=s?(L==='kas'?soluk*.35:L==='kemik'?soluk*2.6:soluk):L==='bursa'?.78:1;m.material.depthWrite=!s}this.ciz()}
 etiket(l){this.l=l;this.ust.replaceChildren(this.cz);for(const e of l||[]){const d=document.createElement('button');d.textContent=e.ad;d.dataset.k=e.key;d.onclick=x=>this.sec?.(e.key,x);this.ust.append(d)}this.ciz()}
 merkez(k){const m=this.m[k];if(!m)return this.y[k]&&this.sk.localToWorld(this.y[k].clone().sub(this.piv));if(k==='humerus')return this.sk.localToWorld(this.gh.clone().sub(this.piv));const g=m.geometry;if(!g.userData.orta){g.computeBoundingSphere();const c=g.boundingSphere.center,q=new THREE.Vector3(),v=g.attributes.position;let b=1e9;for(let i=0;i<v.count;i++){q.fromBufferAttribute(v,i);const u=q.distanceToSquared(c);if(u<b){b=u;g.userData.orta=q.clone()}}}return m.localToWorld(g.userData.orta.clone())}
 ciz(){if(!this.o)return;this.r.render(this.s,this.k);const w=this.kap.clientWidth,h=this.kap.clientHeight;const yer=[];[...this.ust.querySelectorAll('button')].forEach(d=>{const p=this.merkez(d.dataset.k)?.project(this.k);if(!p)return;yer.push({d,x:(p.x+1)/2*w,y:(1-p.y)/2*h})});yer.sort((a,b)=>a.y-b.y);let son=-99,c='';for(const e of yer){const g=e.d.offsetWidth,sag=e.x<w*.5,X=sag?Math.min(w-g-6,Math.max(e.x+60,w*.6)):Math.max(6,Math.min(e.x-60-g,w*.4-g)),Y=Math.max(6,son+30,Math.min(h-30,e.y-40));son=Y;e.d.style.transform=`translate(${X}px,${Y}px)`;c+=`<path d="M${e.x} ${e.y}L${sag?X:X+g} ${Y+12}"/><circle cx="${e.x}" cy="${e.y}" r="3"/>`}this.cz.innerHTML=c;this.vdYer(w,h)}
 // vudu iğneleri: l = [{k: yapı anahtarı ya da 'temas', tur}]; ekran pikselinde, her çizimde yeniden konumlanır
 vudu(l=[]){if(!this.vd){this.vd=document.createElementNS('http://www.w3.org/2000/svg','svg');this.vd.setAttribute('class','vd-katman');this.vd.innerHTML='<path class="lupa-ip"/><g></g>';this.kap.append(this.vd);this.vdk=vuduKatman(this.vd.lastChild)}this.vdl=l;this.vdk.kur(l);this.ciz()}
 lupa(c){if(!this.lp)this.lp=lupa(this.kap);this.lpY=null;if(c)this.lp.goster(c.tur,c.k,c.o);else this.lp.gizle();this.ciz()}
 vdYer(w,h){const ip=this.vd?.firstChild;if(!this.vdl?.length){ip?.setAttribute('d','');return}this.vd.setAttribute('viewBox',`0 0 ${w} ${h}`);const pts=this.vdl.map(e=>{const p=e.k==='temas'?(this.ben?.visible?this.ben.getWorldPosition(new THREE.Vector3()):null):this.merkez(e.k);if(!p)return null;const q=p.clone().project(this.k);return q.z>1?null:{x:(q.x+1)/2*w,y:(1-q.y)/2*h}});this.vdk.yerles(pts,{cx:w/2,cy:h/2,s:Math.max(1,Math.min(1.5,w/520)),L:54,w,h});
  // büyüteç iğnenin karşı köşesine yerleşir ve iğne ucuna ince bir bağla bağlanır
  const p0=pts.find(Boolean);if(!this.lp?.acik||!p0){ip.setAttribute('d','');return}
  if(!this.lpY){const S=Math.round(Math.max(140,Math.min(210,w*.38,h*.46))),sag=p0.x<w*.5,alt=p0.y<h*.5;this.lpY={S,x:sag?w-S-16:16,y:alt?h-S-58:40};Object.assign(this.lp.el.style,{left:this.lpY.x+'px',top:this.lpY.y+'px',width:S+'px'})}
  const {S,x,y}=this.lpY,cx=x+S/2,cy=y+24+S/2,a=Math.atan2(p0.y-cy,p0.x-cx),r=S/2;ip.setAttribute('d',`M${p0.x.toFixed(1)} ${p0.y.toFixed(1)}L${(cx+Math.cos(a)*r).toFixed(1)} ${(cy+Math.sin(a)*r).toFixed(1)}`)}
 kapat(){this.bitti=true;this.lp?.kapat();cancelAnimationFrame(this.raf);this.ro.disconnect();this.o.dispose();this.r.dispose();this.r.forceContextLoss();this.kap.innerHTML=''}
}
