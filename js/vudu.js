// Vudu iğneleri: anlatım ilerlerken etkilenen yapıya "batırılan" iğne + mekanizmaya göre dalga + kamera vizörü.
// İğnenin başı rengiyle, ucundaki dalga hareketiyle ne olduğunu söyler (sıkışma içe çeker, ağrı dışa yayılır, sinir çakar...).
// Node testleri vuduTur/VTUR'u içe aktarır: modül yüklenirken DOM'a dokunmaz.
export const VTUR={
 sikisma:{ad:'SIKIŞMA',renk:'#c9420b',acik:'Yapı iki yüzey arasında sıkışıyor'},
 sinir:{ad:'SİNİR',renk:'#d9a400',acik:'Sinir gerilir ya da bası altında'},
 agri:{ad:'BULGU',renk:'#b3164f',acik:'Pozitif bulgunun ya da hasarın yeri'},
 damar:{ad:'DAMAR',renk:'#c8202f',acik:'Damar daralır, nabız izlenir'},
 yuk:{ad:'GERİLME',renk:'#a8801f',acik:'Tendon ya da bağ yük altında gerilir'},
 kas:{ad:'KAS',renk:'#b5483f',acik:'Kas kasılır ya da boyu sınanır'},
 olcum:{ad:'BAK',renk:'#0b7285',acik:'Burada gözle ya da ölçüyle değerlendir'},
 odak:{ad:'ODAK',renk:'#5a35b0',acik:'Hareketin ve kuvvetin geçtiği kemik/eklem'}};
const KURAL=[
 ['damar',/^a_/],
 ['sinir',/^(kok|sinir|kord|pleksus|siyatik|medyan|dura|n_\w+|\w+_sinir|interkostal|parestezi|dijital|noroma)$/],
 ['agri',/^(agri|fitik|lezyon|yirtik|kirik|sivi|otokonya|kupula)$/],
 ['sikisma',/^(foramen|eklem|si_eklem|faset|kt_eklem|cmc1|fovea|bursa|disk|asetabulum|kanal|tunel|menisk|menisk_med|menisk_lat|labrum|ack|ac_ligament|femurbas|kondil|sindesmoz)$/],
 ['yuk',/(tendon|bag$|^lig_|ligament|akilles|atfl|cfl|mkl|lkl|mpfl|fasya|retinakulum|^itb$|kapsul|slip|bant|tfcc|biseps_uzun|apl_epb)/],
 ['kas',/^(kas|supraspinatus|infraspinatus|subscapularis|teres_minor|triseps|biseps|iliopsoas|rektus|multifidus|gmed|masseter|temporal|pterygoid|longus|scm|skalen_on|skalen_orta|deltoid|fpl|add_pol|fleksor)$/],
 ['olcum',/^(mezura|cetvel|yastik|hedef|kagit|aci|ark|hat|egri|goz|kuvvet|kambur|orta|isaret|cilt|vest)$/]];
export const vuduTur=k=>(KURAL.find(([,r])=>r.test(k))||['odak'])[0];
const f=n=>+n.toFixed(1);
// Uçtaki dalga: türün "imzası". Ölçü iğne ucunu merkez alır.
const DALGA={
 sikisma:c=>`<circle r="20" class="vd-r vd-ice" stroke="${c}"/><circle r="20" class="vd-r vd-ice vd-g2" stroke="${c}"/><path d="M-30 0h10M30 0h-10M0-30v10M0 30v-10" stroke="${c}" stroke-width="3" stroke-linecap="round" class="vd-kiskac"/>`,
 sinir:c=>`<circle r="17" class="vd-r vd-cak" stroke="${c}" stroke-dasharray="3 4"/><path d="M-4-26l7 9-6 3 7 10" stroke="${c}" stroke-width="2.4" fill="none" stroke-linejoin="round" class="vd-simsek"/>`,
 agri:c=>`<circle r="10" class="vd-r vd-dis" stroke="${c}"/><circle r="10" class="vd-r vd-dis vd-g2" stroke="${c}"/><circle r="10" class="vd-r vd-dis vd-g3" stroke="${c}"/>`,
 damar:c=>`<circle r="13" class="vd-r vd-atim" stroke="${c}" stroke-width="3"/>`,
 yuk:c=>`<ellipse rx="22" ry="7" class="vd-r vd-ger" stroke="${c}"/><path d="M-34 0h-8M34 0h8" stroke="${c}" stroke-width="2.5" stroke-linecap="round" class="vd-ger-ok"/>`,
 kas:c=>`<circle r="15" class="vd-r vd-kasil" stroke="${c}" stroke-width="3"/>`,
 olcum:c=>`<g class="vd-nisan" stroke="${c}" stroke-width="2"><circle r="15" fill="none"/><path d="M-22 0h9M22 0h-9M0-22v9M0 22v-9"/></g>`,
 odak:c=>`<g class="vd-nisan" stroke="${c}" stroke-width="2"><circle r="13" fill="none" stroke-dasharray="6 4"/></g>`};
// Bir iğne: (0,0) ucudur; baş "a" açısında L uzakta. n: sıra numarası.
export function igne(tur,n,a,L=48){const T=VTUR[tur]||VTUR.odak,c=T.renk,r=rad(a),hx=f(Math.cos(r)*L),hy=f(Math.sin(r)*L),sag=Math.cos(r)>=0,ew=T.ad.length*6.6+14;
 return`<g class="vd vd-${tur}"><g class="vd-dalga">${DALGA[tur](c)}</g>
 <g class="vd-batma" style="--dx:${f(Math.cos(r)*14)}px;--dy:${f(Math.sin(r)*14)}px"><line x1="0" y1="0" x2="${hx}" y2="${hy}" stroke="#fff" stroke-width="4.4" stroke-linecap="round" opacity=".8"/><line x1="0" y1="0" x2="${hx}" y2="${hy}" stroke="#55615c" stroke-width="2" stroke-linecap="round"/><circle r="2.4" fill="#2a3531"/>
 <circle cx="${hx}" cy="${hy}" r="10" fill="${c}" stroke="#fff" stroke-width="2.2"/><circle cx="${f(hx-3)}" cy="${f(hy-3)}" r="3" fill="#fff" opacity=".45"/><text x="${hx}" y="${f(hy+4)}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${n}</text>
 <g transform="translate(${f(hx+(sag?13:-13-ew))} ${f(hy-8)})"><rect width="${f(ew)}" height="16" rx="3" fill="${c}"/><text x="${f(ew/2)}" y="11.8" text-anchor="middle" font-size="10" font-weight="760" letter-spacing=".06em" fill="#fff">${T.ad}</text></g></g></g>`}
const rad=d=>d*Math.PI/180;
// İğne yönü: baş çerçevenin ortasına ve yukarı bakar; birden çok iğne yelpaze gibi açılır.
export const yon=(x,y,cx,cy,i)=>{let a=x<cx?-58:-122;if(y<cy*.55)a=-a;return a+(i%2?1:-1)*Math.ceil(i/2)*28};
// Baş çerçeve dışına taşarsa iğne aynalanır (sağ-sol, sonra alt-üst).
const icerde=(a,p,cx,cy,w,h,L)=>{for(const b of[a,180-a,-a,180+a]){const x=p.x+Math.cos(rad(b))*(L+60),y=p.y+Math.sin(rad(b))*(L+14);if(Math.abs(x-cx)<w/2&&Math.abs(y-cy)<h/2)return b}return a};
// İğne katmanı: kur() yeni bölümde iğneleri yeniden batırır (animasyon baştan), yerles() her karede yalnız konumu günceller.
export function vuduKatman(g){let l=[];
 return{kur(liste){l=liste;g.innerHTML=liste.map((x,i)=>`<g class="vd-yer" data-i="${i}" style="display:none"></g>`).join('');this.son=null},
  yerles(pts,{cx,cy,s=1,L=48,w=1e9,h=1e9}){const el=[...g.children];pts.forEach((p,i)=>{const e=el[i];if(!e)return;if(!p){e.style.display='none';return}e.style.display='';const a=e.dataset.a?+e.dataset.a:icerde(yon(p.x,p.y,cx,cy,i),p,cx,cy,w,h,L*s);
   if(!e.dataset.a){e.dataset.a=a;e.innerHTML=igne(l[i].tur,i+1,a,L)}e.setAttribute('transform',`translate(${f(p.x)} ${f(p.y)}) scale(${f(s*100)/100})`)})},
  get bos(){return!l.length}}}
// Kamera vizörü: köşe çerçevesi, kayıt ışığı, adım ve odak adı. Kapsayıcının içine HTML olarak eklenir.
export function vizor(kap){let d=kap.querySelector(':scope>.vizor');if(!d){d=document.createElement('div');d.className='vizor';d.setAttribute('aria-hidden','true');d.innerHTML='<i></i><i></i><i></i><i></i><b class="vz-kayit"></b><b class="vz-odak"></b>';kap.append(d)}
 return{goster(adim,turler){d.classList.add('acik');d.querySelector('.vz-kayit').textContent=`● ${adim}`;d.querySelector('.vz-odak').innerHTML=turler.map(t=>`<span style="background:${VTUR[t].renk}">${VTUR[t].ad}</span>`).join('');d.classList.remove('kesme');void d.offsetWidth;d.classList.add('kesme')},gizle(){d.classList.remove('acik')}}}
// Testin anlatımında geçen iğne türleri: şemanın altındaki işaret anahtarı.
export const anahtar=turler=>turler.length?`<ul class="vd-anahtar" aria-label="Animasyondaki işaretler">${turler.map(t=>`<li title="${VTUR[t].acik}"><i style="background:${VTUR[t].renk}"></i><b>${VTUR[t].ad}</b> ${VTUR[t].acik}</li>`).join('')}</ul>`:'';
