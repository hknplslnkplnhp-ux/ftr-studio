// Şema sahneleri için ortak çizim yardımcıları. Tarayıcıya bağlı değildir (bölge sahneleri ve Node testleri içe aktarır).
// R: renkler | f: 1 ondalık | ok(x1,y1,x2,y2,renk,kalınlık) | yazi(x,y,metin,{b:boy,c:renk,a:hizalama,k:kalın}) | dalga(noktalar,gerginlik) | zikzak(x,y1,y2)
export const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
export const R={kemik:'#efe6d2',kemikC:'#8b7d63',kas:'#b5483f',sinir:'#e3b505',sinirC:'#8a6d00',damar:'#c8202f',disk:'#9cc3d5',pato:'#b3164f',kuvvet:'#c9420b',hareket:'#5a35b0',yazi:'#10221e',soluk:'#46584f'};
export const f=n=>+n.toFixed(1),rad=d=>d*Math.PI/180;
export const ok=(x1,y1,x2,y2,c=R.kuvvet,w=4)=>{const a=Math.atan2(y2-y1,x2-x1),u=12;return`<g stroke="${c}" fill="${c}" stroke-width="${w}" stroke-linecap="round"><line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2-Math.cos(a)*u*.6)}" y2="${f(y2-Math.sin(a)*u*.6)}"/><path stroke="none" d="M${f(x2)} ${f(y2)}L${f(x2-u*Math.cos(a-.45))} ${f(y2-u*Math.sin(a-.45))}L${f(x2-u*Math.cos(a+.45))} ${f(y2-u*Math.sin(a+.45))}Z"/></g>`};
export const yazi=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-size="${o.b||13}" fill="${o.c||R.yazi}" text-anchor="${o.a||'start'}" ${o.k?'font-weight="700"':''}>${esc(t)}</text>`;
// dalgalı çizgi: gerginlik g=1 iken düz
export const dalga=(p,g,gen=6,ad=7)=>{const o=[];for(let i=0;i<p.length-1;i++){const[a,b]=[p[i],p[i+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(2,Math.round(L/ad)),nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L;for(let k=0;k<n;k++){const t=k/n,s=Math.sin(t*Math.PI*2*Math.max(1,L/40))*gen*(1-g);o.push([a[0]+(b[0]-a[0])*t+nx*s,a[1]+(b[1]-a[1])*t+ny*s])}}o.push(p.at(-1));return'M'+o.map(q=>f(q[0])+' '+f(q[1])).join('L')};
export const zikzak=(x,y1,y2,s=7)=>{let d=`M${x} ${y1}`;for(let y=y1,i=0;y<y2;y+=10,i++)d+=`L${x+(i%2?-s:s)} ${y+10}`;return d};

