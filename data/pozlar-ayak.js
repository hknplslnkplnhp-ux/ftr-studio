// Ayak ve ayak bileği test pozları. pozlar.js bu işlevi kendi yardımcılarıyla çağırır (döngüsel içe aktarma olmasın diye).
// Bacak: RB {kalca:[fleksiyon,abdüksiyon,dış rotasyon], diz: fleksiyon, ayak:[dorsifleksiyon(+), inversiyon(+)]} derece.
// Sırtüstüde ayaklar +z ucunda (z≈.9), yüzüstüde −z ucunda (z≈−.9); sağ taraf −x. Kamera konumları tahminîdir, görsel denetimde düzeltilecek.
export function ayakPoz({yay,duz,n3,asagi}){
const P={};
const K={sirt:{yer:[-1.05,1.3,1.85],bak:[-.1,.8,.82],fov:30},sirtIc:{yer:[.75,1.2,1.7],bak:[-.08,.8,.85],fov:30},
 yuz:{yer:[-1.35,1.4,-1.95],bak:[-.1,.78,-.7],fov:32},otur:{yer:[-1.05,.85,1.55],bak:[-.1,.3,.42],fov:32},
 ayakta:{yer:[-1.7,.95,1.5],bak:[-.08,.5,0],fov:34},ust:{yer:[-.35,1.6,1.55],bak:[-.1,.8,.88],fov:28}};
// Sırtüstü, hekim ayak ucunda: bir el distal tibiada, öbür el topuğu kavrar
const ucH=(R,L,e={})=>({yer:[-.1,0,1.6],don:180,egil:[32],bas:[28],R,L,...e});
const topukT={hedef:['ayakBilek',0,-.07,.04],avuc:[0,1,0],yon:[0,0,-1],kapa:.55,basparmak:.4,dirsek:[-.4,-.6,.5]};
const tibiaT={hedef:['diz>ayakBilek',.85,0,.07,0],avuc:[0,-1,0],yon:[0,0,-1],kapa:.3,dirsek:[.4,-.6,.5]};
const cek={kalca:[20,0,0],diz:30,ayak:[-15,0]};
P.ayak_on_cekmece=[
 {durus:'sirtustu',R:asagi,RB:cek,hekim:ucH(null,null),kam:K.sirt,ok:[]},
 {durus:'sirtustu',R:asagi,RB:cek,hekim:ucH(topukT,tibiaT),kam:K.sirt,ok:[]},
 {durus:'sirtustu',R:asagi,RB:cek,hekim:ucH(topukT,tibiaT),kam:K.sirt,ok:[['kuvvet',duz(['ayakBilek',0,-.08,.03],[0,.15,0])],['kuvvet',duz(['diz>ayakBilek',.85,0,.2,0],[0,-.1,0])]]},
 {durus:'sirtustu',R:asagi,RB:cek,hekim:ucH(topukT,tibiaT),kam:K.sirt,ok:[['patoloji',[['ayakBilek',0,0,0],['ayakBilek',0,.1,0]]]]}];
const kalT={hedef:['ayakBilek',0,-.06,.05],avuc:[1,0,0],yon:[0,0,-1],kapa:.5,basparmak:.5,dirsek:[-.4,-.6,.5]};
P.talar_tilt=[
 {durus:'sirtustu',R:asagi,hekim:ucH(kalT,tibiaT),kam:K.sirt,ok:[]},
 {durus:'sirtustu',R:asagi,RB:{ayak:[0,28]},hekim:ucH(kalT,tibiaT),kam:K.sirt,ok:[['hareket',yay('ayakBilek',[0,0,1],[.7,0,.7],.16)]]},
 {durus:'sirtustu',R:asagi,RB:{ayak:[0,28]},hekim:ucH(kalT,tibiaT),kam:K.sirt,ok:[]}];
// Squeeze: hekim sağ yanda, iki el baldır ortasını yandan sıkar
const sqH=(k=0)=>({yer:[-.8,0,.5],don:90,egil:[30],bas:[30],R:{hedef:['diz>ayakBilek',.5,-.07+k,0,0],avuc:[1,0,0],yon:[0,0,1],kapa:.4,dirsek:[-.3,-.6,-.4]},L:{hedef:['diz>ayakBilek',.5,.07-k,0,0],avuc:[-1,0,0],yon:[0,0,1],kapa:.4,dirsek:[.3,-.6,-.4]}});
P.squeeze=[
 {durus:'sirtustu',R:asagi,hekim:sqH(),kam:K.sirt,ok:[]},
 {durus:'sirtustu',R:asagi,hekim:sqH(.015),kam:K.sirt,ok:[['kuvvet',duz(['diz>ayakBilek',.5,-.2,0,0],[.1,0,0])],['kuvvet',duz(['diz>ayakBilek',.5,.2,0,0],[-.1,0,0])]]},
 {durus:'sirtustu',R:asagi,hekim:sqH(.015),kam:K.sirt,ok:[['patoloji',[['ayakBilek',0,.06,0],['ayakBilek',0,.14,0]]]]}];
// Kleiger: oturur, hekim önde alçakta; bir el tibiayı sabitler, öbür el ayağı dışa döndürür
const klH={yer:[-.1,0,1.05],don:180,egil:[62],bas:[30],R:{hedef:['ayak',0,.03,0],avuc:[0,-1,0],yon:[1,0,0],kapa:.55,basparmak:.5,dirsek:[-.5,-.5,.5]},L:{hedef:['diz>ayakBilek',.75,0,0,.05],avuc:[0,0,-1],yon:[0,1,0],kapa:.4,dirsek:[.5,-.5,.5]}};
P.kleiger=[
 {durus:'otur',R:asagi,hekim:klH,kam:K.otur,ok:[]},
 {durus:'otur',R:asagi,RB:{kalca:[90,0,-20],ayak:[10,-5]},hekim:klH,kam:K.otur,ok:[['hareket',yay('ayakBilek',[0,0,1],[-.7,0,.7],.18)]]},
 {durus:'otur',R:asagi,RB:{kalca:[90,0,-20],ayak:[10,-5]},hekim:klH,kam:K.otur,ok:[['patoloji',[['ayakBilek',-.03,.08,.03],['ayakBilek',-.03,.16,.03]]]]}];
// Thompson: yüzüstü, ayaklar sedyenin ucundan taşar; hekim sağ yanda baldırı sıkar
const thH=(k=0)=>({yer:[-.8,0,-.55],don:90,egil:[34],bas:[30],R:{hedef:['diz>ayakBilek',.35,-.06+k,.07,0],avuc:[1,-.4,0],yon:[0,0,-1],kapa:.4+k*4,dirsek:[-.3,-.6,.4]},L:{hedef:['diz>ayakBilek',.35,.06-k,.07,0],avuc:[-1,-.4,0],yon:[0,0,-1],kapa:.4+k*4,dirsek:[.3,-.6,.4]}});
P.thompson=[
 {durus:'yuzustu',R:asagi,hekim:thH(),kam:K.yuz,ok:[]},
 {durus:'yuzustu',R:asagi,RB:{ayak:[-30,0]},hekim:thH(.02),kam:K.yuz,ok:[['kuvvet',duz(['diz>ayakBilek',.35,-.2,.07,0],[.1,0,0])],['hareket',yay('ayakBilek',[0,0,-1],[0,-.6,-.8],.16)]]},
 {durus:'yuzustu',R:asagi,hekim:thH(.02),kam:K.yuz,ok:[['patoloji',[['ayakBilek',0,.1,-.05],['ayakBilek',0,.2,-.05]]]]}];
// Windlass: oturur, ayak yerde (yük); hekim önde alçakta başparmağı kaldırır
const wH=(dy=0)=>({yer:[-.1,0,1.0],don:180,egil:[68],bas:[34],R:{hedef:['ayak',.02,.03+dy,.06],avuc:[0,-1,0],yon:[0,0,-1],kapa:.55,basparmak:.6,dirsek:[-.5,-.5,.5]},L:{hedef:['ayakBilek',.05,.02,0],avuc:[-1,0,0],yon:[0,0,1],kapa:.4,dirsek:[.5,-.5,.5]}});
P.windlass=[
 {durus:'otur',R:asagi,hekim:wH(),kam:K.otur,ok:[]},
 {durus:'otur',R:asagi,hekim:wH(.05),kam:K.otur,ok:[['hareket',yay('ayak',[0,0,1],[0,.7,.7],.08)]]},
 {durus:'otur',R:asagi,hekim:wH(.05),kam:K.otur,ok:[['patoloji',[['ayakBilek',.03,-.06,-.04],['ayakBilek',.03,-.06,.06]]]]}];
// Mulder: sırtüstü, hekim ayak ucunda; bir el ön ayağı yandan sıkar, öbür elin başparmağı ara boşluğa tabandan basar
const muH={yer:[-.1,0,1.55],don:180,egil:[30],bas:[30],L:{hedef:['ayak',.0,.0,.02],avuc:[0,0,-1],yon:[1,0,0],kapa:.65,basparmak:.6,dirsek:[.4,-.6,.5]},R:{hedef:['ayak',-.02,-.02,.05],avuc:[0,0,-1],yon:[0,1,0],kapa:.5,basparmak:.8,dirsek:[-.4,-.6,.5]}};
P.mulder=[
 {durus:'sirtustu',R:asagi,hekim:muH,kam:K.ust,ok:[]},
 {durus:'sirtustu',R:asagi,hekim:muH,kam:K.ust,ok:[['kuvvet',duz(['ayak',-.12,0,0],[.06,0,0])],['kuvvet',duz(['ayak',.1,0,0],[-.06,0,0])]]},
 {durus:'sirtustu',R:asagi,hekim:muH,kam:K.ust,ok:[['kuvvet',duz(['ayak',-.02,0,.16],[0,0,-.1])],['patoloji',[['ayak',-.02,.06,0],['ayak',-.02,.14,0]]]]}];
// Tarsal tünel: sırtüstü, hekim ayak ucunda; iç malleol arkasına vurur, sonra dorsifleksiyon-eversiyon ve parmak ekstansiyonu
const tvH=(dy=0)=>({yer:[.05,0,1.55],don:190,egil:[32],bas:[30],R:{hedef:['ayakBilek',.05,-.03+dy,-.02],avuc:[-1,0,0],yon:[0,-1,0],kapa:.6,basparmak:.3,dirsek:[.2,-.6,.5]},hayalet:true});
const dfH={yer:[-.1,0,1.6],don:180,egil:[32],bas:[28],R:{hedef:['ayak',0,.03,.02],avuc:[0,0,-1],yon:[0,1,0],kapa:.55,basparmak:.5,dirsek:[-.4,-.6,.5]},L:topukT};
P.tarsal_tinel=[
 {durus:'sirtustu',R:asagi,hekim:tvH(),kam:K.sirtIc,ok:[]},
 {durus:'sirtustu',R:asagi,hekim:tvH(.02),kam:K.sirtIc,ok:[['kuvvet',duz(['ayakBilek',.16,0,-.02],[-.09,0,0])]]},
 {durus:'sirtustu',R:asagi,hekim:tvH(.02),kam:K.sirtIc,ok:[['patoloji',[['ayakBilek',.04,-.05,.04],['ayak',.04,-.05,0]]]]},
 {durus:'sirtustu',R:asagi,RB:{ayak:[20,-15]},hekim:dfH,kam:K.sirtIc,ok:[['hareket',yay('ayakBilek',[0,1,0],[0,.6,-.8],.16)]]}];
// Tek ayak topuk kaldırma: ayakta, sol diz bükülü; parmak uçları duvara dokunur (duvar yok, el önde)
const elOn={u:n3([-.1,-.4,1]),f:n3([-.1,0,1]),avuc:[0,0,1],cukur:[1,0,0]};
P.topuk_yukselme=[
 {durus:'ayakta',R:asagi,kam:K.ayakta,ok:[]},
 {durus:'ayakta',R:elOn,LB:{kalca:[10,0,0],diz:80},kam:K.ayakta,ok:[]},
 {durus:'ayakta',R:elOn,LB:{kalca:[10,0,0],diz:80},RB:{ayak:[-30,0]},kam:K.ayakta,ok:[['caba',duz(['ayakBilek',-.04,0,-.08],[0,.1,0])]]},
 {durus:'ayakta',R:elOn,LB:{kalca:[10,0,0],diz:80},RB:{ayak:[-30,0]},kam:K.ayakta,ok:[['caba',[['ayakBilek',-.04,.02,-.08],['ayakBilek',-.04,-.06,-.08]]]]}];
// Ottawa: sırtüstü palpasyon, sonra ayakta dört adım
const paH=(h)=>({yer:[-.75,0,1.15],don:120,egil:[30],bas:[30],R:{hedef:h,avuc:[0,0,-1],yon:[0,-1,0],kapa:.6,basparmak:.3,dirsek:[-.3,-.6,.4]}});
P.ottawa_ayak=[
 {durus:'sirtustu',R:asagi,hekim:paH(['ayakBilek',-.045,-.03,-.03]),kam:K.sirt,ok:[['kuvvet',duz(['ayakBilek',-.14,-.03,-.03],[.08,0,0])]]},
 {durus:'sirtustu',R:asagi,hekim:{...paH(['ayakBilek',.045,-.03,-.03]),yer:[.2,0,1.6],don:200},kam:K.sirtIc,ok:[['kuvvet',duz(['ayakBilek',.14,-.03,-.03],[-.08,0,0])]]},
 {durus:'sirtustu',R:asagi,hekim:paH(['ayakBilek>ayak',.5,-.05,-.03,0]),kam:K.sirt,ok:[['kuvvet',duz(['ayakBilek>ayak',.5,-.15,-.03,0],[.08,0,0])]]},
 {durus:'ayakta',R:asagi,RB:{kalca:[15,0,0],diz:20},kam:K.ayakta,ok:[['caba',duz(['ayak',0,.02,0],[0,0,.25])]]}];
return P}
