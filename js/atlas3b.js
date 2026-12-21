// Bölge 3B atlası (omuz dışı): gerçek kemik/kas geometrisi (BodyParts3D, CC BY-SA 2.1 JP) + şematik bağ, sinir, menisküs, disk.
// Model tanımı data/model-<bolge>.js (MODEL): segmentler (eklem pivotları), parça->segment, şematik yapılar, eklemler, test pozları, iğne ankrajları.
// Koordinatlar tanımda BodyParts3D milimetresidir (x hastanın soluna +, y arkaya +, z yukarı +); sahnede (x, z, -y)/100, merkez çıkarılmış.
import * as THREE from 'three';import {OrbitControls} from 'three/addons/controls/OrbitControls.js';import {vuduKatman} from './vudu.js';import {anaEksen,izdusum,kasAgirlik,kasKaristir,lupaKose} from './kas.js';
export const RENK={kemik:'#e9dfc6',govde:'#d9d6c6',kas:'#b5483f',damar:'#c8202f',tendon:'#dcc078',sinir:'#e3b505',ligament:'#6f9f97',bursa:'#4aa3c7',kikirdak:'#8fc0d6',disk:'#9cc3d5',pato:'#c2185b',kord:'#f3d28a'};
const YUMUSAK=new Set(['ligament','sinir','kikirdak','disk','bursa','damar','pato','kord','tendon']);
const onbellek={};
const indir=b=>onbellek[b]??=(async()=>{const u=n=>new URL(`../assets/models/${b}.${n}`,import.meta.url);const [j,a]=await Promise.all([fetch(u('json')).then(r=>r.json()),fetch(u('bin')).then(r=>r.arrayBuffer())]);return{j,a}})();
const DUR=(e)=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;
export class Atlas3B{
 static async kur(kap,M,{sec}={}){const a=new Atlas3B;a.kap=kap;a.M=M;a.sec=sec;const {j,a:bin}=await indir(M.dosya);const c=M.merkez;
  a.C=(x,y,z)=>new THREE.Vector3((x-c[0])*.01,(z-c[2])*.01,-(y-c[1])*.01);a.E=v=>new THREE.Vector3(v[0],v[2],-v[1]).normalize();
  a.r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});a.r.setPixelRatio(Math.min(devicePixelRatio,2));kap.append(a.r.domElement);a.r.domElement.setAttribute('aria-label',M.ad||'Etkileşimli 3B anatomi');a.r.domElement.tabIndex=0;
  a.s=new THREE.Scene;a.k=new THREE.PerspectiveCamera(28,1,.05,80);a.s.add(new THREE.HemisphereLight('#fff','#7d938a',1.7));const l=new THREE.DirectionalLight('#fff3e2',2.2);l.position.set(-4,6,6);const l2=new THREE.DirectionalLight('#cfe9ff',1);l2.position.set(5,2,-6);a.s.add(l,l2);
  // segmentler: kök + her segment kendi dinlenme pivotunda bir grup
  a.g={kok:new THREE.Group};a.s.add(a.g.kok);a.p0={kok:new THREE.Vector3};
  for(const [ad,s] of Object.entries(M.seg||{})){a.p0[ad]=a.C(...s.pivot);a.g[ad]=new THREE.Group}
  for(const [ad,s] of Object.entries(M.seg||{})){const e=s.ebeveyn||'kok';a.g[e].add(a.g[ad]);a.g[ad].position.copy(a.p0[ad]).sub(a.p0[e]);a.g[ad].userData.dinlen=a.g[ad].position.clone()}
  a.m={};const ekle=(key,layer,g,seg='kok',sematik)=>{const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:RENK[layer]||RENK.kemik,roughness:.62,side:THREE.DoubleSide}));m.userData={key,layer,seg,sematik};m.material.color.offsetHSL(0,0,layer==='kas'?(key.length%5-2)*.018:0);a.m[key]=m;return m};
  for(const p of j.parts){const q=new Uint16Array(bin,p.po,p.v*3),v=new Float32Array(p.v*3);for(let i=0;i<p.v;i++){const g=k=>p.min[k]+q[i*3+k]/65535*(p.max[k]-p.min[k]),w=a.C(g(0),g(1),g(2));v.set([w.x,w.y,w.z],i*3)}
   const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(v,3));g.setIndex(new THREE.BufferAttribute(new Uint16Array(bin,p.io,p.i),1));g.computeVertexNormals();
   const seg=M.kas?.[p.key]?'kok':M.parca?.[p.key]||'kok';g.translate(-a.p0[seg].x,-a.p0[seg].y,-a.p0[seg].z);a.g[seg].add(ekle(p.key,p.layer,g,seg))}
  a.kasKur();
  // şematik yapılar: tüp (noktalar farklı segmentlerde olabilir: her karede yeniden kurulur), elipsoid, halka
  a.tup=[];const yerel=(n,s0)=>{const seg=n[3]||s0;return{seg,v:a.C(n[0],n[1],n[2]).sub(a.p0[seg])}};
  for(const S of M.sema||[]){const s0=S.seg||'kok';
   if(S.tup){const n=S.tup.map(x=>yerel(x,s0)),tek=n.every(x=>x.seg===n[0].seg),r=S.r*.01;const m=ekle(S.key,S.layer,new THREE.BufferGeometry,tek?n[0].seg:'kok',true);
    if(tek){m.geometry=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(n.map(x=>x.v)),Math.max(12,n.length*10),r,10);a.g[n[0].seg].add(m)}else{a.s.add(m);a.tup.push({m,n,r})}}
   else if(S.elips){const [x,y,z,rx,ry,rz]=S.elips,g=new THREE.SphereGeometry(1,28,18,0,Math.PI*2,0,S.yarim?Math.PI/2:Math.PI);g.scale(rx*.01,rz*.01,ry*.01);const m=ekle(S.key,S.layer,g,s0,true);m.position.copy(a.C(x,y,z)).sub(a.p0[s0]);if(S.don)m.rotation.set(...S.don.map(d=>d*Math.PI/180));a.g[s0].add(m)}
   else if(S.halka){const [x,y,z,R,r,aci=360]=S.halka,g=new THREE.TorusGeometry(R*.01,r*.01,10,40,aci*Math.PI/180);const m=ekle(S.key,S.layer,g,s0,true);m.position.copy(a.C(x,y,z)).sub(a.p0[s0]);m.rotation.set(...(S.don||[90,0,0]).map(d=>d*Math.PI/180));a.g[s0].add(m)}}
  a.tupKur();a.o=new OrbitControls(a.k,a.r.domElement);a.o.enableDamping=false;a.o.minDistance=.6;a.o.maxDistance=16;a.o.addEventListener('change',()=>a.ciz());a.o.addEventListener('start',()=>{a.gecis=null});
  a.ust=document.createElement('div');a.ust.className='atlas-etiket';a.cz=document.createElementNS('http://www.w3.org/2000/svg','svg');kap.append(a.ust);
  let d;a.r.domElement.addEventListener('pointerdown',e=>d=[e.clientX,e.clientY]);a.r.domElement.addEventListener('pointerup',e=>{if(!d||Math.hypot(e.clientX-d[0],e.clientY-d[1])>5)return;const k=a.vur(e);if(k)a.sec?.(k,e)});
  a.deger={};a.poz({},0);a.bak(M.ilk||'on');a.ro=new ResizeObserver(()=>a.boy());a.ro.observe(kap);a.boy();return a}
 // esneyen kaslar (isteğe bağlı MODEL.kas): {parça:[kökenSeg,…,sokulmaSeg]} ya da {seg:[…], nok?:[[x,y,z]|null…] (segmentin eksendeki yeri, mm), eksen?:[[x,y,z],[x,y,z]] (köken->sokulma, mm), lo?, hi? (iki segmentte geçiş aralığı, kas boyunun oranı)}.
 // Kas parçası kökte dünya koordinatıyla durur; tepe ağırlıkları kas.js'te, her poz karesinde kasBuk() karıştırır. kas alanı olmayan modeller eskisi gibi katıdır.
 kasKur(){const a=this,M=a.M;a.kasD=[];if(!M.kas)return;a.s.updateMatrixWorld(true);a.R0={};for(const ad in a.g)a.R0[ad]=a.g[ad].matrixWorld.clone().invert();
  const kemik=s=>{const L=Object.values(a.m).filter(m=>m.userData.seg===s&&!m.userData.sematik&&!M.kas[m.userData.key]),K=L.filter(m=>m.userData.layer==='kemik'),out=[];for(const m of K.length?K:L){const v=m.geometry.attributes.position.array,st=Math.max(1,Math.floor(v.length/3/400));for(let i=0;i<v.length/3;i+=st)out.push(v[i*3]+a.p0[s].x,v[i*3+1]+a.p0[s].y,v[i*3+2]+a.p0[s].z)}return out};
  const uzak=(v,sec,B)=>{if(!B.length||!sec.length)return 0;let t=0;for(const i of sec){let b=1e9;for(let j=0;j<B.length;j+=3){const d=(v[i*3]-B[j])**2+(v[i*3+1]-B[j+1])**2+(v[i*3+2]-B[j+2])**2;if(d<b)b=d}t+=Math.sqrt(b)}return t/sec.length};
  for(const [key,K0] of Object.entries(M.kas)){const m=a.m[key];if(!m)continue;const K=Array.isArray(K0)?{seg:K0}:K0,S=K.seg.filter(s=>a.g[s]);if(S.length<2)continue;
   const v=m.geometry.attributes.position.array.slice();let o,d;if(K.eksen){const p=a.C(...K.eksen[0]),q=a.C(...K.eksen[1]).sub(p).normalize();o=[p.x,p.y,p.z];d=[q.x,q.y,q.z]}else({o,d}=anaEksen(v));
   const pj=x=>(x.x-o[0])*d[0]+(x.y-o[1])*d[1]+(x.z-o[2])*d[2];let t=izdusum(v,o,d),ters=false;const n0=K.nok?.[0],n1=K.nok?.[S.length-1];
   if(!K.eksen){if(n0&&n1)ters=pj(a.C(...n1))<pj(a.C(...n0));else{let lo=Infinity,hi=-Infinity;for(const x of t){lo=Math.min(lo,x);hi=Math.max(hi,x)}const sp=hi-lo,uc=f=>{const r=[];for(let i=0;i<t.length;i++)if(f(t[i]))r.push(i);const st=Math.max(1,Math.floor(r.length/120));return r.filter((_,j)=>j%st===0)},
     U0=uc(x=>x<lo+sp*.12),U1=uc(x=>x>hi-sp*.12),A=kemik(S[0]),B=kemik(S.at(-1));ters=(uzak(v,U1,B)-uzak(v,U0,B))-(uzak(v,U1,A)-uzak(v,U0,A))>0}}
   if(ters){d=d.map(x=>-x);t=t.map(x=>-x)}let lo=Infinity,hi=-Infinity;for(const x of t){lo=Math.min(lo,x);hi=Math.max(hi,x)}const sp=hi-lo;
   const ank=S.map((s,i)=>K.nok?.[i]?pj(a.C(...K.nok[i])):S.length===2?lo+sp*(i?K.hi??.8:K.lo??.2):s==='kok'||!a.p0[s]?(i?hi:lo):pj(a.p0[s]));
   const {i0,w}=kasAgirlik(t,ank);m.userData.kasD=true;a.kasD.push({m,v,S,i0,w,ank,lo,hi})}}
 kasBuk(){if(!this.kasD?.length)return;const T=new THREE.Matrix4,E={};for(const k of this.kasD){const mm=k.S.map(s=>E[s]??=T.multiplyMatrices(this.g[s].matrixWorld,this.R0[s]).elements.slice()),g=k.m.geometry,P=g.attributes.position;kasKaristir(k.v,P.array,k.i0,k.w,mm);P.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()}}
 tupKur(){for(const t of this.tup){const p=t.n.map(x=>this.g[x.seg].localToWorld(x.v.clone()));this.s.worldToLocal?.(p[0]);t.m.geometry.dispose();t.m.geometry=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),Math.max(16,p.length*10),t.r,10)}}
 vur(e){const b=this.r.domElement.getBoundingClientRect(),r=new THREE.Raycaster;r.setFromCamera(new THREE.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),this.k);const h=r.intersectObjects(Object.values(this.m).filter(m=>m.visible&&m.material.opacity>.3),false)[0];return h?.object.userData.key}
 boy(){const w=this.kap.clientWidth,h=this.kap.clientHeight;if(!w||!h)return;this.r.setSize(w,h,false);this.k.aspect=w/h;this.k.updateProjectionMatrix();this.ciz()}
 // eklem değerleri -> segment dönüş/öteleme. Eklem: {seg, eksen:[x,y,z] (BP3D), kay:true ise mm öteleme}
 uygula(D){const M=this.M,q={},t={};for(const [ad,e] of Object.entries(M.eklem||{})){const v=D[ad]||0;if(!v)continue;if(e.kay)(t[e.seg]??=new THREE.Vector3).addScaledVector(this.E(e.eksen),v*.01);else(q[e.seg]??=new THREE.Quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(this.E(e.eksen),v*Math.PI/180))}
  for(const ad in M.seg||{}){const g=this.g[ad];g.quaternion.copy(q[ad]||new THREE.Quaternion);g.position.copy(g.userData.dinlen).add(t[ad]||new THREE.Vector3)}this.s.updateMatrixWorld(true);this.kasBuk();this.tupKur()}
 // poz: eklem değerleri {diz:25, kayma:6, ...}; ms süresinde yumuşak geçiş, kamera da aynı sürede döner
 poz(D,ms=1400,yon,yakin){const a={...this.deger},b={};for(const k in this.M.eklem||{})b[k]=D[k]||0;this.deger=b;const k0=this.k.position.clone(),h0=this.o?.target.clone();
  if(yon){this.bak(yon,yakin,true)}const k1=this.k.position.clone(),h1=this.o?.target.clone();
  if(!ms||matchMedia('(prefers-reduced-motion: reduce)').matches){this.uygula(b);this.o?.update();return this.ciz()}
  if(yon){this.k.position.copy(k0);this.o.target.copy(h0)}this.gecis={a,b,t:performance.now(),ms,k0,k1,h0,h1,yon:!!yon};this.don()}
 // bak[y]=[x,y,z] sahne yönü; isteğe bağlı 4. öğe uzaklık, 5. öğe [x,y,z] mm odak (uzun segmentli bölgelerde bakışa özgü çerçeve)
 bak(y,yakin,sessiz){const M=this.M,v=(M.bak||{})[y]||{on:[0,.15,1],arka:[0,.2,-1],yan:[-1,.12,.1],ust:[0,1,.15],mek:[-.7,.25,.75],ic:[1,.12,.1]}[y]||[0,.15,1],od=v[4]?this.C(...v[4]):M.odak?this.C(...M.odak):new THREE.Vector3;
  this.o?.target.copy(od);this.k.position.copy(od).add(new THREE.Vector3(v[0],v[1],v[2]).normalize().multiplyScalar(yakin||v[3]||M.uzak||4.5));if(sessiz)return;this.k.lookAt(od);this.o?.update();this.ciz()}
 nabiz(acik){this.atis=acik&&!matchMedia('(prefers-reduced-motion:reduce)').matches;if(this.atis)this.don();else this.ciz()}
 don(){if(this.raf)return;const f=()=>{this.raf=0;if(this.bitti)return;const s=performance.now(),g=this.gecis;
  if(g){const x=Math.min(1,(s-g.t)/g.ms),e=DUR(x),D={};for(const k in g.b)D[k]=(g.a[k]||0)+(g.b[k]-(g.a[k]||0))*e;this.uygula(D);
   if(g.yon){const p=g.k0.clone().sub(g.h0),q=g.k1.clone().sub(g.h1),r=p.length()+(q.length()-p.length())*e,w=new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(p.clone().normalize(),q.clone().normalize()),e);this.o.target.lerpVectors(g.h0,g.h1,e);this.k.position.copy(this.o.target).add(p.normalize().applyQuaternion(w).multiplyScalar(r));this.k.lookAt(this.o.target)}
   if(x>=1){this.gecis=null;this.o.update()}}
  const d=this.atis?.5+.5*Math.sin(s/330):.4;for(const k of this.vur_||[])this.m[k].material.emissiveIntensity=.16+d*.38;this.ciz();if(this.gecis||this.atis)this.raf=requestAnimationFrame(f)};this.raf=requestAnimationFrame(f)}
 // yalniz: görünür anahtarlar (yoksa hepsi), vurgu: parlayanlar, soluk: vurgu dışını saydamlaştır (röntgen)
 goster({yalniz,vurgu=[],soluk}={}){this.vur_=vurgu.filter(k=>this.m[k]);for(const k in this.m){const m=this.m[k],L=m.userData.layer,v=vurgu.includes(k);
  m.visible=yalniz?yalniz.includes(k):!(this.M.gizli||[]).includes(k)||v;m.material.emissive.set(v?RENK[L]:'#000');m.material.emissiveIntensity=v?.32:0;const s=soluk&&!v;
  m.material.transparent=s;m.material.opacity=s?(L==='kemik'?soluk*2.4:L==='kas'?soluk*.45:YUMUSAK.has(L)?.5:soluk):1;m.material.depthWrite=!s;m.renderOrder=v?3:s?1:2}this.ciz()}
 etiket(l){this.l=l;this.ust.replaceChildren(this.cz);for(const e of l||[]){const d=document.createElement('button');d.textContent=e.ad;d.dataset.k=e.key;d.onclick=x=>this.sec?.(e.key,x);this.ust.append(d)}this.ciz()}
 // iğne/etiket noktası: parça anahtarı (en orta tepe) ya da [x,y,z,segment] mm noktası
 merkez(k){if(Array.isArray(k)){const seg=k[3]||'kok';return this.g[seg].localToWorld(this.C(k[0],k[1],k[2]).sub(this.p0[seg]))}const m=this.m[k];if(!m)return null;const g=m.geometry;
  if(!g.userData.orta||m.userData.kasD||m.userData.sematik&&this.tup.some(t=>t.m===m)){g.computeBoundingSphere();const c=g.boundingSphere.center,q=new THREE.Vector3,v=g.attributes.position;let b=1e9;for(let i=0;i<v.count;i++){q.fromBufferAttribute(v,i);const u=q.distanceToSquared(c);if(u<b){b=u;g.userData.orta=q.clone()}}}return m.localToWorld(g.userData.orta.clone())}
 ciz(){if(!this.o)return;this.r.render(this.s,this.k);const w=this.kap.clientWidth,h=this.kap.clientHeight,yer=[];
  for(const d of this.ust.querySelectorAll('button')){const p=this.merkez(d.dataset.k)?.project(this.k);if(!p)continue;yer.push({d,x:(p.x+1)/2*w,y:(1-p.y)/2*h})}
  yer.sort((a,b)=>a.y-b.y);let son=-99,c='';for(const e of yer){const g=e.d.offsetWidth,sag=e.x<w*.5,X=sag?Math.min(w-g-6,Math.max(e.x+60,w*.6)):Math.max(6,Math.min(e.x-60-g,w*.4-g)),Y=Math.max(6,son+30,Math.min(h-30,e.y-40));son=Y;e.d.style.transform=`translate(${X}px,${Y}px)`;c+=`<path d="M${e.x} ${e.y}L${sag?X:X+g} ${Y+12}"/><circle cx="${e.x}" cy="${e.y}" r="3"/>`}this.cz.innerHTML=c;this.vdYer(w,h)}
 // vudu iğneleri ve büyüteç bağı (omuz atlasıyla aynı davranış)
 vudu(l=[]){if(!this.vd){this.vd=document.createElementNS('http://www.w3.org/2000/svg','svg');this.vd.setAttribute('class','vd-katman');this.vd.innerHTML='<path class="lupa-ip"/><g></g>';this.kap.append(this.vd);this.vdk=vuduKatman(this.vd.lastChild)}this.vdl=l;this.vdk.kur(l);this.lpY=null;this.ciz()}
 lupaBagla(el){this.lp=el;this.lpY=null;this.ciz()}
 vdYer(w,h){const ip=this.vd?.firstChild;if(!this.vdl?.length){ip?.setAttribute('d','');return}this.vd.setAttribute('viewBox',`0 0 ${w} ${h}`);
  const pts=this.vdl.map(e=>{const p=this.merkez(e.k);if(!p)return null;const q=p.clone().project(this.k);return q.z>1?null:{x:(q.x+1)/2*w,y:(1-q.y)/2*h}});this.vdk.yerles(pts,{cx:w/2,cy:h/2,s:Math.max(1,Math.min(1.5,w/520)),L:54,w,h});
  const p0=pts.find(Boolean);if(!this.lp||this.lp.hidden||!p0){ip.setAttribute('d','');return}
  // büyüteç köşesi: geçiş sürerken geçici seçilir, kamera durunca bir kez yeniden seçilir (iğne, rozeti ve vurgulu yapı örtülmez); sonra sabit kalır (döndürmede titremez)
  if(!this.lpY||this.lpY.gecici&&!this.gecis){const S=Math.round(Math.max(170,Math.min(250,w*.44,h*.52))),H=S*.75,yeni=!this.lpY,{x,y}=lupaKose({w,h,S,H,pin:p0,kac:this.kacin(p0,w,h)});this.lpY={S,H,x,y,gecici:!!this.gecis};
   Object.assign(this.lp.style,{transition:yeni?'':'left .45s ease,top .45s ease',left:x+'px',top:y+'px',width:S+'px'})}
  const {S,H,x,y}=this.lpY,cx=x+S/2,cy=y+24+H/2,dx=p0.x-cx,dy=p0.y-cy,t=Math.min(S/2/Math.abs(dx||1e-6),H/2/Math.abs(dy||1e-6));ip.setAttribute('d',`M${p0.x.toFixed(1)} ${p0.y.toFixed(1)}L${(cx+dx*t).toFixed(1)} ${(cy+dy*t).toFixed(1)}`)}
 // büyütecin kaçınacağı ekran dikdörtgenleri: iğne ucu ve rozeti (ağır), etiketler, vurgulu parçalar, görünür kemik/kaslar (hafif)
 kacin(p0,w,h){const r=[{x:p0.x-30,y:p0.y-30,w:60,h:60,a:1e3}],o=this.vd.getBoundingClientRect();for(const e of this.vd.querySelectorAll('.vd-yer')){if(e.style.display==='none')continue;const b=e.getBoundingClientRect();if(b.width)r.push({x:b.left-o.left-6,y:b.top-o.top-6,w:b.width+12,h:b.height+12,a:1e3})}
  for(const e of this.ust.querySelectorAll('button')){const b=e.getBoundingClientRect();if(b.width)r.push({x:b.left-o.left-4,y:b.top-o.top-4,w:b.width+8,h:b.height+8,a:40})}
  const v=new THREE.Vector3,s=new THREE.Sphere;for(const m of Object.values(this.m)){if(!m.visible||m.material.opacity<.3&&!this.vur_?.includes(m.userData.key))continue;const g=m.geometry;if(!g.boundingSphere)g.computeBoundingSphere();s.copy(g.boundingSphere).applyMatrix4(m.matrixWorld);v.copy(s.center).project(this.k);if(v.z>1)continue;
   const d=this.k.position.distanceTo(s.center),R=s.radius/(d*Math.tan(this.k.fov*Math.PI/360))*h/2*.6,X=(v.x+1)/2*w,Y=(1-v.y)/2*h;r.push({x:X-R,y:Y-R,w:2*R,h:2*R,a:this.vur_?.includes(m.userData.key)?1.5:.12})}return r}
 kapat(){this.bitti=true;cancelAnimationFrame(this.raf);this.ro.disconnect();this.o.dispose();this.r.dispose();this.r.forceContextLoss();this.kap.innerHTML=''}}
