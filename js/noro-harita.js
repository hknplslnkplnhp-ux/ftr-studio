// Nöroloji laboratuvarı: tıklanabilir dermatom haritaları (üst: C4–T1, alt: L2–S4).
// Çizim ilkesi: uzuv TEK bir silüet (kırpma yolu) olarak çizilir; dermatomlar bu silüete kırpılan
// geniş şeritlerdir. Böylece bölge sınırı her zaman uzvun kenarını izler, komşu bölgeler aynı eğri
// parçasını paylaşır (aralık ya da bindirme kalmaz). Kilit duyu noktaları ASIA/ISNCSCI noktalarıdır.

const n1=v=>Math.round(v*10)/10;
// Noktalardan geçen yumuşak eğri (Catmull-Rom → kübik Bézier). Ters çevrilen dizi aynı eğriyi verir.
const egri=p=>{let s='';for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],d=p[i+2]||c;
 s+=`C${n1(b[0]+(c[0]-a[0])/6)} ${n1(b[1]+(c[1]-a[1])/6)} ${n1(c[0]-(d[0]-b[0])/6)} ${n1(c[1]-(d[1]-b[1])/6)} ${c[0]} ${c[1]}`}return s};
const ters=p=>[...p].reverse();
// Bölge = eğri parçaları (dizi dizisi) ve tek noktalar ([x,y]) zinciri
const bolge=(...par)=>{let s='',ilk=true;for(const q of par){if(typeof q[0]==='number'){s+=`${ilk?'M':'L'}${q[0]} ${q[1]}`;ilk=false}else{s+=`${ilk?'M':'L'}${q[0][0]} ${q[0][1]}`+egri(q);ilk=false}}return s+'Z'};

/* ================= ÜST EKSTREMİTE (sol kol, önden; başparmak sağda = lateral) ================= */
const U_GOVDE='M84 0C84 22 88 36 104 46C118 52 134 56 150 58C166 52 190 64 198 96C203 122 196 150 194 176C192 196 194 212 198 228C202 248 198 276 192 304C189 320 187 332 186 342L150 342C149 330 146 316 142 298C136 272 134 250 138 226C140 206 138 190 136 170C134 150 130 136 128 126C124 170 120 214 122 262L20 262L20 0Z';
const U_AVUC='M150 340C147 354 146 372 148 390L189 388C192 376 196 364 195 354C194 348 190 344 186 340Z';
const U_PARMAK=[[148,382,9,25,6],[158.5,384,9,33,2],[169,385,9,38,0],[179.5,384,9,32,-3]];// x,y,en,boy,açı
const U_BAS=[184.5,350,11.5,37,-31];
const uParmak=([x,y,w,h,a])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w/2}" transform="rotate(${a} ${x+w/2} ${y})"/>`;
const U_SEKIL=`<path d="${U_GOVDE}"/><path d="${U_AVUC}"/>${U_PARMAK.map(uParmak).join('')}${uParmak(U_BAS)}`;
// düğümler ve sınır parçaları
const UJ1=[156,82],UJ2b=[164,186],UJ2=[166,228],UJ3=[168,296];
const ua1=[[10,98],[90,94],[130,92],UJ1],ua2=[UJ1,[182,77],[222,86]],ub1=[UJ1,[160,130],UJ2b],ub2=[UJ2b,UJ2];
const uc=[UJ2,[186,237],[222,248]],ud=[UJ2b,[148,183],[129,180]],uf=[UJ2,UJ3],ug=[UJ3,[150,292],[129,288]];
const uh=[UJ3,[175,340],[178,372],[178.9,392],[178.9,440]],ui=[UJ3,[163,340],[166,372],[168.2,392],[168.2,440]];
const UST={
 C4:{d:bolge(ua1,ua2,[222,-4],[10,-4]),e:[120,74],n:[171,68],r:'#8b93ff'},
 C5:{d:bolge(ua2,[222,248],ters(uc),ters(ub2),ters(ub1)),e:[181,150],n:[184,221],r:'#38bdf8'},
 C6:{d:bolge(uc,[228,440],[178.9,440],ters(uh),ters(uf)),e:[183,280],n:[204,378],r:'#34d399'},
 C7:{d:bolge(uh,[168.2,440],ters(ui)),e:[173.5,444],n:[173.5,412],r:'#facc15',dis:true},
 C8:{d:bolge(ui,[129,440],ters(ug)),e:[155,322],n:[150.8,400],r:'#fb923c'},
 T1:{d:bolge(ub2,uf,ug,ters(ud)),e:[151,246],n:[147,221],r:'#f472b6'}
};
const U_T2=bolge(ua1,ub1,ud,[129,150],[10,156]);
const U_CIZGI=['M104 46C120 62 140 70 158 70','M150 60C160 84 158 108 150 126','M128 126C140 122 150 112 156 96','M146 226C158 232 176 232 190 224','M151 342C162 346 176 346 186 342','M171 350C168 362 172 376 184 382','M150 372C160 366 174 366 186 370'];

/* ================= ALT EKSTREMİTE (sağ bacak; solda önden, sağda arkadan) ================= */
const A_ON='M50 16C44 46 40 76 42 100C44 140 54 180 62 208C64 220 63 232 62 242C58 262 60 290 68 320C72 336 76 348 77 360C76 366 73 372 70 378L104 378C104 372 103 366 102 360C104 344 110 320 112 296C114 272 112 250 110 240C108 228 109 218 112 208C120 176 130 130 136 98C137 92 139 89 142 88L142 16Z';
const A_AYAK='M70 374C64 388 60 400 62 413L108 415C110 400 107 388 104 374Z';
const A_PARMAK=[[96,408,12.5,19],[86,410,9,17],[77.5,410,7.6,15],[70,409,6.8,13],[63,407,6.4,11]];
const A_TOPUK='M71 374C64 392 70 408 86 409C102 408 108 392 103 374Z';
const aParmak=([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w/2}"/>`;
const A_ON_SEKIL=`<path d="${A_ON}"/><path d="${A_AYAK}"/>${A_PARMAK.map(aParmak).join('')}`;
const A_ARKA_SEKIL=`<path d="${A_ON}"/><path d="${A_TOPUK}"/>`;
// ön yüz sınırları (medial = sağ)
const AK=[86,222];
const ap1=[[30,46],[90,66],[150,98]],ap2=[[30,124],[84,146],[140,170]],ap3a=[[30,194],AK],ap3b=[AK,[124,246]];
const aq=[AK,[88,290],[92,350],[95,380],[103,400],[114,412]],ar=[[52,350],[74,370],[72,398],[70,412],[70,440]];
// arka yüz sınırları: arka şeklin kendi düzleminde (x = 184 − ön x). Medial = sol, lateral = sağ.
const BS0=[[80,110],[81,132]],BS1=[[81,132],[84,180],[90,240]],BS2=[[90,240],[98,290]];
const BSL=[[116,110],[114,180],[108,240],[98,290]],BM=[[98,290],[93,330],[89,362],[78,372]];
const BL=[[122,104],[122,180],[118,240],[114,290],[110,322],[118,350]],BK=[[90,240],[72,236],[56,232]];
const ALT={
 L2:{on:bolge(ap1,[150,170],ters(ap2)),e:[88,112],n:[90,128],r:'#8b93ff'},
 L3:{on:bolge(ap2,[140,246],ters(ap3b),ters(ap3a),[30,124]),arka:bolge(BS1,BK,[36,232],[36,132]),e:[86,186],n:[105,214],r:'#38bdf8'},
 L4:{on:bolge(ap3b,[124,412],[114,412],ters(aq)),arka:bolge(BS2,BM,[60,372],[36,232],ters(BK)),e:[100,300],n:[100,364],r:'#34d399'},
 L5:{on:bolge(ap3a,aq,[114,440],[70,440],ters(ar),[30,350]),arka:bolge(BL,[150,350],[150,104]),e:[76,300],n:[82,402],r:'#facc15'},
 S1:{on:bolge(ar,[40,440],[40,350]),arka:bolge(BSL,BM,[70,420],[130,420],ters(BL)),ea:[103,318],na:[105,393],r:'#fb923c'},
 S2_4:{arka:bolge(BS0,BS1,BS2,ters(BSL))+'M42 44A34 40 0 0 1 42 124Z',ea:[97,190],na:[97,236],r:'#ff5a7a',acil:true}
};
const A_L1=bolge(ap1,[150,10],[30,10]);
const A_ON_CIZGI=['M66 212C76 204 98 204 108 212','M70 236C80 244 96 244 106 236','M86 250C87 290 90 330 92 356','M48 60C80 78 112 92 138 100'];
const A_ARKA_CIZGI=['M44 108C64 122 92 122 124 100','M72 238C80 244 96 244 106 238','M88 262C86 300 86 330 86 366','M42 16C40 50 42 84 44 108'];

const tanim=(on,r1,r2)=>`<linearGradient id="${on}-hacim" gradientUnits="userSpaceOnUse" x1="${r1}" x2="${r2}" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".42" stop-color="#fff" stop-opacity=".1"/><stop offset=".62" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".46"/></linearGradient>`;
const etiket=(kod,[x,y],ak,dis)=>`<text class="nr-de${ak?' aktif':''}${dis?' dis':''}" x="${x}" y="${y}" text-anchor="middle">${kod}</text>`;
const nokta=([x,y],ak)=>`<g class="nr-dn${ak?' aktif':''}" transform="translate(${x} ${y})"><circle class="nr-dn-h" r="6.5"/><circle r="2.6"/></g>`;
const zon=(id,k,d,ak,ad)=>`<path class="nr-dz${ak?' aktif':''}${k.acil?' acil':''}" style="--dz:${k.r}" d="${d}" data-nr-kok="${id}" role="button" tabindex="0" aria-label="${ad} dermatomu" aria-pressed="${ak}"/>`;

export function ustHaritaSvg(aktif){
 const kodlar=Object.keys(UST);
 return`<svg class="nr-svg nr-derma" viewBox="26 0 208 458" role="group" aria-label="Üst ekstremite C4–T1 dermatom haritası, önden görünüm">
  <defs><clipPath id="nru-k">${U_SEKIL}</clipPath>${tanim('nru',128,200)}
   <linearGradient id="nru-sol" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".55" stop-color="#fff"/></linearGradient>
   <linearGradient id="nru-alt" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="170" y2="258"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000"/></linearGradient>
   <mask id="nru-m" maskUnits="userSpaceOnUse" x="0" y="-10" width="250" height="480"><rect x="0" y="-10" width="250" height="480" fill="#fff"/><rect x="18" y="-10" width="110" height="480" fill="url(#nru-sol)"/><rect x="18" y="170" width="109" height="96" fill="url(#nru-alt)"/><rect x="18" y="258" width="109" height="12" fill="#000"/></mask></defs>
  <g mask="url(#nru-m)">
   <g class="nr-dk">${U_SEKIL}</g><g class="nr-dt">${U_SEKIL}</g>
   <g clip-path="url(#nru-k)">
    <path class="nr-dz pasif" d="${U_T2}"/>
    ${kodlar.map(id=>zon(id,UST[id],UST[id].d,id===aktif,id)).join('')}
    <rect class="nr-dh" x="0" y="-10" width="250" height="480" fill="url(#nru-hacim)"/>
    ${U_CIZGI.map(d=>`<path class="nr-dc" d="${d}"/>`).join('')}
   </g>
  </g>
  <text class="nr-de soluk" x="143" y="150" text-anchor="middle">T2</text>
  <path class="nr-dl" d="M173.5 428V434"/>
  ${kodlar.map(id=>etiket(id,UST[id].e,id===aktif,UST[id].dis)).join('')}
  ${kodlar.map(id=>nokta(UST[id].n,id===aktif)).join('')}
  <text class="nr-dy" x="78" y="300" text-anchor="middle">ÖN YÜZ</text><text class="nr-dy alt" x="78" y="312" text-anchor="middle">sol kol · avuç önde</text>
 </svg>`;
}

export function altHaritaSvg(aktif){
 const kodlar=Object.keys(ALT),ad=id=>id==='S2_4'?'S2–S4 eyer alanı':id,et=id=>id==='S2_4'?'S2':id;
 const on=kodlar.filter(id=>ALT[id].on),arka=kodlar.filter(id=>ALT[id].arka);
 return`<svg class="nr-svg nr-derma" viewBox="0 0 330 452" role="group" aria-label="Alt ekstremite L2–S4 dermatom haritası, önden ve arkadan görünüm">
  <defs><clipPath id="nra-ko">${A_ON_SEKIL}</clipPath><clipPath id="nra-ka">${A_ARKA_SEKIL}</clipPath>${tanim('nra',40,140)}
   <linearGradient id="nra-ust" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="14" y2="46"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>
   <mask id="nra-m" maskUnits="userSpaceOnUse" x="-10" y="0" width="200" height="460"><rect x="-10" y="0" width="200" height="460" fill="url(#nra-ust)"/></mask></defs>
  <g transform="translate(6 0)" mask="url(#nra-m)">
   <g class="nr-dk">${A_ON_SEKIL}</g><g class="nr-dt">${A_ON_SEKIL}</g>
   <g clip-path="url(#nra-ko)">
    <path class="nr-dz pasif" d="${A_L1}"/>
    ${on.map(id=>zon(id,ALT[id],ALT[id].on,id===aktif,ad(id))).join('')}
    <rect class="nr-dh" x="0" y="0" width="184" height="460" fill="url(#nra-hacim)"/>
    ${A_ON_CIZGI.map(d=>`<path class="nr-dc" d="${d}"/>`).join('')}
   </g>
   <text class="nr-de soluk" x="100" y="56" text-anchor="middle">L1</text>
   ${on.filter(id=>ALT[id].e).map(id=>etiket(et(id),ALT[id].e,id===aktif)).join('')}
   ${on.filter(id=>ALT[id].n).map(id=>nokta(ALT[id].n,id===aktif)).join('')}
  </g>
  <g transform="translate(324 0) scale(-1 1)" mask="url(#nra-m)">
   <g class="nr-dk">${A_ARKA_SEKIL}</g><g class="nr-dt">${A_ARKA_SEKIL}</g>
   <g clip-path="url(#nra-ka)"><g transform="translate(184 0) scale(-1 1)">${arka.map(id=>zon(id,ALT[id],ALT[id].arka,id===aktif,ad(id))).join('')}</g>
    <rect class="nr-dh" x="0" y="0" width="184" height="460" fill="url(#nra-hacim)"/>${A_ARKA_CIZGI.map(d=>`<path class="nr-dc" d="${d}"/>`).join('')}</g>
  </g>
  <g transform="translate(140 0)">
   ${arka.filter(id=>ALT[id].ea).map(id=>etiket(et(id),ALT[id].ea,id===aktif)).join('')}
   <text class="nr-de acil${aktif==='S2_4'?' aktif':''}" x="60" y="80" text-anchor="middle">S3–S5</text>
   ${arka.filter(id=>ALT[id].na).map(id=>nokta(ALT[id].na,id===aktif)).join('')}
   ${nokta([57,104],aktif==='S2_4')}
  </g>
  <text class="nr-dy" x="98" y="446" text-anchor="middle">ÖN</text><text class="nr-dy" x="232" y="446" text-anchor="middle">ARKA</text>
 </svg>`;
}
