// Sakroiliak eklem "İçeride ne oluyor?" sahneleri: elle çizilmiş, ölçüsüz şematik SVG (viewBox 400x300, yalnız iç içerik).
// Durum anahtarları data/testler-si.js DURUM ile aynıdır; eksik anahtar 0 sayılır.
import {R,f,rad,ok,yazi,dalga,zikzak,esc} from './sema-arac.js';
const BAG='#4f7f95';
const agriIz=(x,y,a)=>a>0?`<g data-v="agri" opacity="${f(a)}"><circle cx="${x}" cy="${y}" r="${f(16+a*6)}" fill="${R.pato}" opacity=".28"/><path d="${zikzak(x+18,y-22,y+8,5)}" stroke="${R.pato}" stroke-width="3" fill="none"/></g>`:'';
export const SAHNE={
// Üstten pelvis halkası (ön yukarıda, hastanın sağı sağda). ac: distraksiyon, sk: yan yatış kompresyonu, fh: femur başı görünür,
// mk: sağ iliumun femur üzerinden arkaya makaslanması (thigh thrust), sa: sakrumun arkadan öne itilmesi, agri: sağ SİE ağrısı
si_halka({ac=0,sk=0,fh=0,mk=0,sa=0,agri=0}){
 const rR=ac*6-sk*5,rL=-ac*6+sk*5,ty=mk*10,sy=-sa*9;
 const ilR=`<path d="M240 205Q330 190 335 100Q300 55 210 52" stroke="${R.kemikC}" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M240 205Q330 190 335 100Q300 55 210 52" stroke="${R.kemik}" stroke-width="17" fill="none" stroke-linecap="round"/>`;
 const ilL=`<path d="M160 205Q70 190 65 100Q100 55 190 52" stroke="${R.kemikC}" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M160 205Q70 190 65 100Q100 55 190 52" stroke="${R.kemik}" stroke-width="17" fill="none" stroke-linecap="round"/>`;
 const onG=ac>.5?R.pato:BAG,arG=(sk>.5||mk>.5||sa>.5)?R.pato:BAG;
 return`<g data-v="ilium" transform="translate(0 ${f(ty)}) rotate(${f(rR)} 240 ${sk>ac?185:235})">${ilR}<circle cx="335" cy="100" r="7" fill="${R.kemikC}"/></g>
 <g data-v="ilium" transform="rotate(${f(rL)} 160 ${sk>ac?185:235})">${ilL}<circle cx="65" cy="100" r="7" fill="${R.kemikC}"/></g>
 <rect data-v="simfiz" x="191" y="42" width="18" height="18" rx="4" fill="${R.disk}" stroke="${BAG}" stroke-width="2"/>
 <g transform="translate(0 ${f(sy)})"><path data-v="sakrum" d="M163 186H237L223 256H177Z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>${yazi(200,228,'Sakrum',{a:'middle',b:13,k:1,c:R.kemikC})}</g>
 <g data-v="si_eklem" stroke="${R.soluk}" stroke-width="2" stroke-dasharray="4 3"><path d="M${f(239)} ${f(188+sy)}L${f(228)} ${f(244+sy)}"/><path d="M161 ${f(188+sy)}L172 ${f(244+sy)}"/></g>
 <g data-v="lig_on" stroke="${onG}" stroke-width="${f(4-ac*1.5)}" stroke-linecap="round"><path d="M${f(236)} ${f(190+sy)}L${f(250+ac*8)} ${f(186+ty-ac*6)}"/><path d="M164 ${f(190+sy)}L${f(150-ac*8)} ${f(186-ac*6)}"/></g>
 <g data-v="lig_arka" stroke="${arG}" stroke-width="${f(5-(sk+mk)*1.2)}" stroke-linecap="round"><path d="M${f(226)} ${f(246+sy)}L${f(246+sk*6)} ${f(240+ty+sk*4)}"/><path d="M174 ${f(246+sy)}L${f(154-sk*6)} ${f(240+sk*4)}"/></g>
 ${fh>0?`<g data-v="femur" opacity="${f(fh)}" transform="translate(0 ${f(ty)})"><circle cx="300" cy="150" r="15" fill="#fff" stroke="${R.kemikC}" stroke-width="2.5"/>${yazi(300,176,'Femur başı',{a:'middle',b:11,c:R.kemikC})}</g>`:''}
 ${agriIz(244,214,agri)}
 ${ac>.2?`<g opacity="${f(Math.min(1,ac*1.4))}">${ok(298,64,328,92)}${ok(102,64,72,92)}${yazi(200,20,'İki SİAS’tan arkaya ve dışa',{a:'middle',c:R.kuvvet,k:1})}</g>`:''}
 ${sk>.2?`<g opacity="${f(Math.min(1,sk*1.4))}">${ok(392,140,356,140)}${yazi(200,20,'Üstteki iliak kanattan yere doğru',{a:'middle',c:R.kuvvet,k:1})}</g>`:''}
 ${mk>.2?`<g opacity="${f(mk)}">${ok(300,84,300,128)}${yazi(200,20,'Dizden femur boyunca: ilium arkaya',{a:'middle',c:R.kuvvet,k:1})}</g>`:''}
 ${sa>.2?`<g opacity="${f(Math.min(1,sa*1.4))}">${ok(200,296,200,266+sy)}${yazi(392,290,'Sakruma arkadan öne',{a:'end',c:R.kuvvet,k:1})}</g>`:''}
 ${yazi(392,236,'SİE',{a:'end',c:R.soluk})}${yazi(392,252,'(sağ)',{a:'end',b:11,c:R.soluk})}${yazi(20,40,'ÖN',{b:12,c:R.soluk})}${yazi(20,272,'ARKA',{b:12,c:R.soluk})}${yazi(20,290,'Üstten, pelvis halkası',{b:12,c:R.soluk})}`},
// Yandan, sağ taraf (baş solda, ön yukarıda). fl: karşı kalça fleksiyonu, ek: test kalçası ekstansiyonu, zor: zorlama okları, agri
si_tors({fl=0,ek=0,zor=0,agri=0}){
 const A=[232,150],L=130,te=rad(ek*28),tf=rad(-fl*112),eR=[A[0]+L*Math.cos(te),A[1]+L*Math.sin(te)],eL=[A[0]+L*Math.cos(tf),A[1]+L*Math.sin(tf)];
 const il=`M180 172L122 108Q140 72 190 78Q226 92 240 140L214 178Z`;
 return`<rect x="20" y="206" width="240" height="14" rx="4" fill="#dfe7e0" stroke="${R.soluk}" stroke-width="1.5"/>${yazi(30,240,'Sedye',{b:11,c:R.soluk})}
 <g data-v="ilium_karsi" transform="rotate(${f(-fl*9)} 182 172)" opacity=".55"><path d="${il}" fill="none" stroke="${R.kemikC}" stroke-width="2" stroke-dasharray="5 4"/></g>
 <g data-v="ilium" transform="rotate(${f(ek*9)} 182 172)"><path d="${il}" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><circle cx="128" cy="104" r="5" fill="${R.kemikC}"/></g>
 <path data-v="sakrum" d="M150 170L184 162L178 202L156 204Z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>
 <path data-v="si_eklem" d="M182 166L180 198" stroke="${R.soluk}" stroke-width="2.5" stroke-dasharray="4 3"/>
 <path data-v="lig_on" d="M184 160Q196 150 206 ${f(150-ek*4)}" stroke="${ek>.5?R.pato:BAG}" stroke-width="4" fill="none" stroke-linecap="round"/>
 <g data-v="femur" stroke-linecap="round"><path d="M${A[0]} ${A[1]}L${f(eL[0])} ${f(eL[1])}" stroke="${R.soluk}" stroke-width="10" stroke-dasharray="6 6" opacity=".6"/><path d="M${A[0]} ${A[1]}L${f(eR[0])} ${f(eR[1])}" stroke="${R.kemikC}" stroke-width="14"/><path d="M${A[0]} ${A[1]}L${f(eR[0])} ${f(eR[1])}" stroke="${R.kemik}" stroke-width="8"/><circle cx="${A[0]}" cy="${A[1]}" r="11" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2"/></g>
 ${agriIz(182,184,agri)}
 ${fl>.2?`<g opacity="${f(fl)}">${ok(f(eL[0]+26),f(eL[1]+30),f(eL[0]+8),f(eL[1]+8),zor>.2?R.kuvvet:R.hareket,3)}${yazi(20,20,'Karşı kalça göğse: karşı ilium arkaya döner',{b:12,c:R.soluk})}</g>`:''}
 ${ek>.2?`<g opacity="${f(ek)}">${ok(f(eR[0]-6),f(eR[1]-34),f(eR[0]-2),f(eR[1]-6),zor>.2?R.kuvvet:R.hareket,3)}${yazi(20,37,'Test bacağı aşağı: bu taraftaki ilium öne döner',{b:12,c:R.soluk})}</g>`:''}
 ${zor>.2?yazi(392,290,'İki yarım ters yönde burulur',{a:'end',c:R.kuvvet,k:1}):''}
 ${yazi(392,262,'İlium',{a:'end',c:R.kemikC})}${yazi(20,290,'Yandan, sağ taraf',{b:12,c:R.soluk})}`},
// Sırtüstü, yandan: aktif düz bacak kaldırma. kal: bacak kalkışı, zor: hastanın zorluğu (0-1), puan: puan çubuğu görünür, kemer: pelvis kompresyonu
si_aslr({kal=0,zor=0,puan=0,kemer=0}){
 const H=[214,190],L=168,a=rad(-kal*12-(zor>.5?0:0)),e=[H[0]+L*Math.cos(a),H[1]+L*Math.sin(a)],n=Math.round(zor*5);
 const kas=.2+kemer*.6;
 return`<rect x="20" y="214" width="360" height="12" rx="4" fill="#dfe7e0" stroke="${R.soluk}" stroke-width="1.5"/>
 <circle cx="44" cy="190" r="20" fill="#dfe7e0" stroke="${R.soluk}" stroke-width="2"/><rect x="66" y="174" width="132" height="38" rx="14" fill="#dfe7e0" stroke="${R.soluk}" stroke-width="2"/>
 <rect data-v="kas" x="120" y="176" width="74" height="34" rx="10" fill="${R.kas}" opacity="${f(kas)}"/>
 <g data-v="ilium" transform="rotate(${f(zor*kal*6*(1-kemer))} 214 194)"><path d="M190 172h44l8 22-8 18h-44z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/></g>
 <circle data-v="si_eklem" cx="200" cy="200" r="6" fill="${zor>.5&&kemer<.5?R.pato:R.disk}" stroke="${R.kemikC}" stroke-width="1.5"/>
 <path data-v="bacak" d="M${H[0]} ${H[1]}L${f(e[0])} ${f(e[1])}" stroke="#dfe7e0" stroke-width="24" stroke-linecap="round"/><path d="M${H[0]} ${H[1]}L${f(e[0])} ${f(e[1])}" stroke="${R.soluk}" stroke-width="2" stroke-dasharray="2 5"/>
 ${kemer>0?`<g data-v="kemer" opacity="${f(kemer)}"><rect x="186" y="166" width="12" height="52" rx="4" fill="${R.hareket}"/>${ok(160,252,192,222,R.kuvvet,3)}${yazi(200,282,'Kemer ya da elle pelvis kompresyonu',{a:'middle',c:R.kuvvet})}</g>`:''}
 ${kal>.2?`<g opacity="${f(kal)}">${ok(f(e[0]-10),f(e[1]+44),f(e[0]-10),f(e[1]+8),R.hareket,3)}${yazi(392,130,'Yirmi santimetre',{a:'end',c:R.hareket})}<path d="M${f(e[0]-40)} ${f(e[1]-6)}Q230 ${f(140)} 150 165" stroke="${R.hareket}" stroke-width="2" fill="none" stroke-dasharray="5 4"/>${yazi(20,80,'Yük bacaktan pelvise, gövdeye geçer',{b:12,c:R.hareket})}</g>`:''}
 ${puan>0?`<g opacity="${f(puan)}">${yazi(236,26,'Zorluk puanı (0–5)',{b:12,c:R.soluk})}${[0,1,2,3,4,5].map(i=>`<rect x="${236+i*26}" y="36" width="22" height="22" rx="4" fill="${i<=n&&n>0&&i>0?(n>=3?R.pato:R.kuvvet):'#fff'}" stroke="${R.soluk}"/>${yazi(247+i*26,52,String(i),{a:'middle',b:11,c:i<=n&&n>0&&i>0?'#fff':R.soluk})}`).join('')}</g>`:''}
 ${yazi(20,290,'Sırtüstü, yandan',{b:12,c:R.soluk})}`},
// Arkadan pelvis (hastanın sağı sağda). pal: palpasyon parmağı, agri: bağ hassasiyeti, bp: başparmaklar PSIS ve S2'de, gil: sağ kalça-diz fleksiyonu, hipo: PSIS inmiyor
si_arka({pal=0,agri=0,bp=0,gil=0,hipo=0}){
 const dy=gil*14*(1-hipo),kn=215+78*(1-gil*.65);
 return`<g data-v="ilium"><path d="M168 122Q100 50 55 85Q70 160 138 210Z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/><g transform="translate(0 ${f(dy)})"><path d="M232 122Q300 50 345 85Q330 160 262 210Z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/></g></g>
 <path data-v="sakrum" d="M168 118H232L212 236H188Z" fill="${R.kemik}" stroke="${R.kemikC}" stroke-width="2.5"/>
 <circle data-v="s2" cx="200" cy="150" r="5" fill="${R.kemikC}"/>${yazi(200,176,'S2',{a:'middle',b:12,k:1,c:R.kemikC})}
 <g data-v="psis"><circle cx="165" cy="132" r="7" fill="${R.kemikC}"/><circle cx="235" cy="${f(132+dy)}" r="7" fill="${R.kemikC}"/></g>${yazi(252,f(122+dy),'PSIS',{b:12,k:1,c:R.kemikC})}
 <path data-v="lig_uzun" d="M236 ${f(140+dy)}Q232 170 216 200" stroke="${agri>.5?R.pato:BAG}" stroke-width="${f(5+agri*2)}" fill="none" stroke-linecap="round"/>${yazi(392,232,'Uzun dorsal bağ',{a:'end',c:agri>.5?R.pato:BAG})}
 <g data-v="bacak" stroke="#dfe7e0" stroke-width="22" stroke-linecap="round"><path d="M130 215V292"/><path d="M270 215V${f(kn)}"/></g><circle cx="270" cy="${f(kn)}" r="${f(6+gil*6)}" fill="#dfe7e0" stroke="${R.soluk}"/>
 ${agriIz(232,168,agri)}
 ${pal>0?`<g opacity="${f(pal)}"><ellipse cx="238" cy="${f(156)}" rx="9" ry="12" fill="#f4d9c6" stroke="${R.soluk}" stroke-width="1.5"/>${ok(300,156,252,156,R.kuvvet,3)}</g>`:''}
 ${bp>0?`<g opacity="${f(bp)}"><ellipse cx="235" cy="${f(146+dy)}" rx="7" ry="10" fill="#f4d9c6" stroke="${R.soluk}" stroke-width="1.5"/><ellipse cx="200" cy="136" rx="7" ry="10" fill="#f4d9c6" stroke="${R.soluk}" stroke-width="1.5"/></g>`:''}
 ${gil>.2?`<g opacity="${f(gil)}">${yazi(20,20,'Sağ kalça ve diz bükülür: PSIS aşağı inmeli',{b:12,c:R.hareket})}${ok(372,110,372,f(132+gil*22),R.hareket,3)}</g>`:''}
 ${hipo>.5?yazi(20,37,'İnmiyorsa: hipomobilite yorumu (güvenirlik düşük)',{b:12,c:R.pato,k:1}):''}
 ${yazi(20,290,'Arkadan görünüm',{b:12,c:R.soluk})}`}};
