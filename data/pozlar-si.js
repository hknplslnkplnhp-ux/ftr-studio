// Sakroiliak eklem test pozları. pozlar.js bu işlevi kendi yardımcılarıyla çağırır (döngüsel içe aktarma olmasın diye).
// Sırtüstü: baş −z, yüz +y; yüzüstü: baş +z, yüz −y; yan: sol yan altta, yüz +x, baş −z. Hastanın sağı −x. Pelvis ≈ (0, .8–.9, 0).
export function siPoz({yay,duz,n3,asagi}){
const P={};
const K={sirt:{yer:[-1.75,1.75,1.35],bak:[0,.82,.15],fov:34},sirtBacak:{yer:[-2.0,1.65,1.1],bak:[0,.95,.15],fov:38},
 yuz:{yer:[-1.6,1.95,.95],bak:[0,.85,0],fov:32},yan:{yer:[.7,1.9,1.9],bak:[0,.9,0],fov:34},arka:{yer:[-.55,1.2,-2.3],bak:[0,.95,0],fov:30}};
// el kalıpları
const bas=(h,e={})=>({hedef:h,avuc:[0,-1,0],yon:[0,0,1],kapa:.2,...e});
// hekim hastanın sağında, +x'e bakar
const sagH=(R,L,e={})=>({yer:[-.72,0,.08],don:90,egil:[38],bas:[30],R,L,...e});
// SİE distraksiyon: kollar çapraz, avuç kökleri iki SİAS'ta
const sias=[bas(['pelvis',.12,.11,.05],{dirsek:[-.3,-.6,.4]}),bas(['pelvis',-.12,.11,.03],{dirsek:[-.3,-.6,-.4]})];
P.si_distraksiyon=[
 {durus:'sirtustu',R:asagi,hekim:sagH(null,null,{egil:[20]}),kam:K.sirt,ok:[]},
 {durus:'sirtustu',R:asagi,hekim:sagH(...sias),kam:K.sirt,ok:[]},
 {durus:'sirtustu',R:asagi,hekim:sagH(...sias),kam:K.sirt,ok:[['kuvvet',duz(['pelvis',-.14,.3,.04],[-.06,-.15,0])],['kuvvet',duz(['pelvis',.14,.3,.04],[.06,-.15,0])]]},
 {durus:'sirtustu',R:asagi,hekim:sagH(...sias),kam:K.sirt,ok:[['patoloji',yay('pelvis',[0,1,0],[-1,0,0],.08)]]}];
// SİE kompresyon: sol yan yatış, hekim arkada (−x), eller üstteki iliak kanatta
const yanB={RB:{kalca:[45,0,0],diz:90},LB:{kalca:[45,0,0],diz:90}};
const arkaH=(R,L,e={})=>({yer:[-.68,0,0],don:90,egil:[42],bas:[30],R,L,...e});
const kanat=[bas(['pelvis',-.02,.17,.04],{dirsek:[-.3,-.7,.3]}),bas(['pelvis',-.02,.18,-.03],{dirsek:[-.3,-.7,-.3]})];
P.si_kompresyon=[
 {durus:'yan',...yanB,hekim:arkaH(null,null,{egil:[15]}),kam:K.yan,ok:[]},
 {durus:'yan',...yanB,hekim:arkaH(...kanat),kam:K.yan,ok:[]},
 {durus:'yan',...yanB,hekim:arkaH(...kanat),kam:K.yan,ok:[['kuvvet',duz(['pelvis',-.02,.45,0],[0,-.2,0])]]},
 {durus:'yan',...yanB,hekim:arkaH(...kanat),kam:K.yan,ok:[['patoloji',yay('pelvis',[1,0,0],[0,1,0],.08)]]}];
// Thigh thrust: sağ kalça 90° fleksiyon, hafif addüksiyon; bir el sakrum altında, öbürü dizde
const ttB={RB:{kalca:[90,-10,0],diz:95}};
const sakrumAlti={hedef:['pelvis',-.01,-.09,-.02],avuc:[0,1,0],yon:[1,0,0],kapa:.1,dirsek:[-.3,-.6,.2]};
const dizUst=bas(['diz',0,.07,0],{yon:[1,0,0],kapa:.35,dirsek:[-.4,-.4,.5]});
P.thigh_thrust=[
 {durus:'sirtustu',R:asagi,...ttB,hekim:sagH(null,dizUst),kam:K.sirtBacak,ok:[['hareket',yay('kalca',[0,0,1],[0,1,0],.4)]]},
 {durus:'sirtustu',R:asagi,...ttB,hekim:sagH(sakrumAlti,dizUst),kam:K.sirtBacak,ok:[]},
 {durus:'sirtustu',R:asagi,...ttB,hekim:sagH(sakrumAlti,dizUst,{egil:[48]}),kam:K.sirtBacak,ok:[['kuvvet',duz(['diz',0,.32,0],[0,-.2,0])]]},
 {durus:'sirtustu',R:asagi,...ttB,hekim:sagH(sakrumAlti,dizUst,{egil:[48]}),kam:K.sirtBacak,ok:[['patoloji',yay('pelvis',[0,1,0],[-1,0,0],.08)]]}];
// Gaenslen: sol diz göğüste, sağ bacak sedye kenarından sarkar (sedye kenarı −x; görsel denetim gerekir)
const gLB={kalca:[115,0,0],diz:120},gRB={kalca:[-15,25,0],diz:30};
const solDiz=bas(['dizSol',0,.06,.03],{yon:[0,0,-1],kapa:.35,dirsek:[.3,-.5,.5]}),sagUyluk=bas(['kalca>diz',.7,0,.06,0],{yon:[1,0,0],kapa:.3,dirsek:[-.4,-.5,.3]});
const gH=(R,L)=>({yer:[-.8,0,.25],don:90,egil:[32],bas:[28],R,L});
P.gaenslen=[
 {durus:'sirtustu',R:asagi,hekim:gH(null,null),kam:K.sirtBacak,ok:[]},
 {durus:'sirtustu',R:asagi,LB:gLB,hekim:gH(null,solDiz),kam:K.sirtBacak,ok:[['caba',yay('kalcaSol',[0,0,1],[0,.9,-.4],.4)]]},
 {durus:'sirtustu',R:asagi,LB:gLB,RB:gRB,hekim:gH(sagUyluk,solDiz),kam:K.sirtBacak,ok:[['hareket',yay('kalca',[0,0,1],[-.3,-.3,.9],.45)]]},
 {durus:'sirtustu',R:asagi,LB:gLB,RB:gRB,hekim:gH(sagUyluk,solDiz),kam:K.sirtBacak,ok:[['kuvvet',duz(['diz',0,.25,-.1],[0,-.16,0])],['kuvvet',duz(['dizSol',0,.08,.2],[0,0,-.16])]]}];
// Sakral thrust: yüzüstü, üst üste eller sakrumun ortasında
const sak=[bas(['pelvis',0,.12,-.04],{yon:[1,0,0],dirsek:[-.3,-.5,.3]}),bas(['pelvis',0,.15,-.02],{yon:[1,0,0],dirsek:[-.3,-.5,-.3]})];
P.sakral_thrust=[
 {durus:'yuzustu',hekim:sagH(...sak,{egil:[45]}),kam:K.yuz,ok:[]},
 {durus:'yuzustu',hekim:sagH(...sak,{egil:[52]}),kam:K.yuz,ok:[['kuvvet',duz(['pelvis',0,.45,-.03],[0,-.22,0])]]},
 {durus:'yuzustu',hekim:sagH(...sak,{egil:[52]}),kam:K.yuz,ok:[['patoloji',yay('pelvis',[0,1,0],[-1,0,0],.08)]]}];
// ASLR: sağ bacak düz 20 cm kalkar (≈20°); son adımda hekim iki iliumu yandan sıkıştırır
const yanBas=[{hedef:['pelvis',-.18,.03,0],avuc:[1,0,0],yon:[0,0,1],kapa:.15,dirsek:[-.4,-.6,0]},{hedef:['pelvis',.18,.03,0],avuc:[-1,0,0],yon:[0,0,1],kapa:.15,dirsek:[.2,-.6,0]}];
P.aslr=[
 {durus:'sirtustu',R:asagi,hekim:sagH(null,null,{egil:[10],bas:[20]}),kam:K.sirtBacak,ok:[]},
 {durus:'sirtustu',R:asagi,RB:{kalca:[20,0,0]},hekim:sagH(null,null,{egil:[10],bas:[20]}),kam:K.sirtBacak,ok:[['caba',yay('kalca',[0,0,1],[0,.34,.94],.55)]]},
 {durus:'sirtustu',R:asagi,RB:{kalca:[20,0,0]},hekim:sagH(null,null,{egil:[10],bas:[20]}),kam:K.sirtBacak,ok:[['patoloji',[['pelvis',-.1,.15,0],['pelvis',-.1,.15,.12]]]]},
 {durus:'sirtustu',R:asagi,RB:{kalca:[20,0,0]},hekim:sagH(...yanBas,{egil:[40]}),kam:K.sirtBacak,ok:[['kuvvet',duz(['pelvis',-.42,.04,0],[.16,0,0])],['kuvvet',duz(['pelvis',.42,.04,0],[-.16,0,0])]]}];
// Uzun dorsal bağ: sol yan yatış, hekim arkada; parmak uçları sağ PSIS'in hemen altında
const ldl={hedef:['pelvis',-.12,.05,.03],avuc:[1,0,0],yon:[0,1,0],kapa:.55,basparmak:.3,dirsek:[-.4,-.6,.3]},ilDes=bas(['pelvis',-.02,.17,-.06],{dirsek:[-.3,-.6,-.3]});
P.uzun_dorsal=[
 {durus:'yan',...yanB,hekim:arkaH(null,null,{egil:[20]}),kam:K.yan,ok:[]},
 {durus:'yan',...yanB,hekim:arkaH(ldl,ilDes,{egil:[30]}),kam:K.yan,ok:[]},
 {durus:'yan',...yanB,hekim:arkaH(ldl,ilDes,{egil:[30]}),kam:K.yan,ok:[['kuvvet',duz(['pelvis',-.32,.05,.03],[.16,0,0])],['patoloji',yay('pelvis',[0,1,0],[0,0,1],.06)]]}];
// Gillet: ayakta; hekim arkada diz çöker, başparmaklar sağ PSIS ve S2'de; hasta sağ kalça-dizini 90° kaldırır
const gilH={yer:[0,0,-.62],don:0,egil:[30],bas:[10],R:{hedef:['pelvis',-.05,.0,-.11],avuc:[0,0,1],yon:[0,1,0],kapa:.6,basparmak:.1,dirsek:[-.6,-.5,-.3]},L:{hedef:['pelvis',0,-.04,-.12],avuc:[0,0,1],yon:[0,1,0],kapa:.6,basparmak:.1,dirsek:[.6,-.5,-.3]}};
P.si_gillet=[
 {durus:'ayakta',R:asagi,hekim:gilH,kam:K.arka,ok:[]},
 {durus:'ayakta',R:asagi,RB:{kalca:[90,0,0],diz:90},hekim:gilH,kam:K.arka,ok:[['caba',yay('kalca',[0,-1,0],[0,0,1],.4)]]},
 {durus:'ayakta',R:asagi,RB:{kalca:[90,0,0],diz:90},hekim:gilH,kam:K.arka,ok:[['hareket',duz(['pelvis',-.05,.02,-.22],[0,-.07,0])]]}];
return P}
