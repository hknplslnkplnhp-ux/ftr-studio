// Poliklinik (hekim simülasyonu): #/poliklinik → bekleme salonu; #/poliklinik/<bölge> → o bölgenin hastaları;
// #/poliklinik/<bölge>/<vakaId> → 11 duraklı görüşme + değerlendirme. Sözleşme: docs/POLIKLINIK-REHBERI.md.
// Veri: data/senaryo-<bölge>.js (temel vaka) + data/poliklinik-<bölge>.js (ek kayıt) + data/poliklinik-ses.js (hasta sesi).
// Durum S düz JSON'dur (sessionStorage'da saklanır, sayfa yenilense de görüşme sürer); ekran S'nin saf çizimidir.
import {T,BOLGE,BOLGEAD} from '../data/testler.js';import {SES} from '../data/poliklinik-ses.js';
import {$,$$,esc,kare,karis,bildir} from './ortak.js';import {D,kaydet,odul} from './depo.js';import {cssYukle} from './daktilo.js';import {YER,yerBul,siluet} from './beden.js';import {kavramBul} from '../data/kavramlar.js';import {zenginMetin} from './kavram-popup.js';import {elSvg,besHtml,mekSecim} from './anamnez.js';import {HARF,PARMAK,etiketle,vakaDoluluk} from '../data/anamnez.js';

const BOLGELER=BOLGE.map(b=>b[0]),HAK=6,YARICAP=24,tr=s=>String(s).toLocaleLowerCase('tr');
const azHareket=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const yukle=async b=>{const [s,p]=await Promise.all([import(`../data/senaryo-${b}.js`),import(`../data/poliklinik-${b}.js`)]);return{S:s.SENARYO,P:p.POLIKLINIK||{}}};
const kim=h=>`${h.yas} yaş · ${h.cins==='K'?'Kadın':'Erkek'} · ${esc(h.meslek)}`;
const tAd=x=>T[x]?.ad||x;
const kipAl=()=>D().ayar.poliKip==='sinav'?'sinav':'rehber';
const ROZET=p=>p>=85?'USTA İŞİ':p>=70?'YETERLİ':p>=50?'GELİŞMELİ':'TEKRAR GÖR';

// ---- hasta portresi: yaş ve cinsiyete göre çizilen küçük büst ----
const tohum=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
function portre(h,id=''){const t=tohum(id+h.meslek),ak=h.yas>=58,ten=['#e8b896','#d9a37e','#f0c7a8','#c98e69'][t%4],sac=ak?'#c9cdc9':['#3a2a20','#1f1a17','#6b4a2f','#8a5a33'][(t>>2)%4],giysi=['#3f8f86','#b0683f','#5a6fae','#8f5a8a','#6f8a4a'][(t>>4)%5];
 return`<svg class="pk-portre" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#dfe8e0"/><path d="M8 64c0-14 10-21 24-21s24 7 24 21z" fill="${giysi}"/><path d="M27 38h10v8a5 5 0 0 1-10 0z" fill="${ten}"/>
 ${h.cins==='K'?`<path d="M17 30c0-12 6-19 15-19s15 7 15 19c0 6-1 11-3 14H20c-2-3-3-8-3-14z" fill="${sac}"/>`:''}<ellipse cx="32" cy="28" rx="10.5" ry="12.5" fill="${ten}"/>
 ${h.cins==='K'?`<path d="M21 26c2-7 7-10 11-10s9 3 11 10c-4-1-7-3-9-6-3 3-8 5-13 6z" fill="${sac}"/>`:`<path d="M21 23c0-7 5-11 11-11s11 4 11 11c-2-4-5-6-11-6s-9 2-11 6z" fill="${sac}"/>`}
 <path d="M27.5 28.5h.1M36.5 28.5h.1" stroke="#2b2414" stroke-width="2.2" stroke-linecap="round"/><path d="M28 34.5q4 ${h.yas>=58?1:2.4} 8 0" fill="none" stroke="#8a4a3a" stroke-width="1.3" stroke-linecap="round"/>${ak&&h.cins==='E'?'<path d="M25 24.5h5M34 24.5h5" stroke="#eef1ee" stroke-width="1.4" stroke-linecap="round"/>':''}</svg>`}

// ---- ses: kayıt (SES dizini) → tarayıcı tr-TR sesi → yalnız metin ----
// sus() her çağrıda sırayı ilerletir: bekleyen oynatma iptal edildiyse tarayıcı sesine DÜŞMEZ (durak ya da rota değişince hayalet ses olmasın)
function sesMotoru(){let a=null,no=0;const ss=globalThis.speechSynthesis;try{ss?.getVoices()}catch{}
 const trSes=()=>{try{return ss?.getVoices().find(v=>/^tr/i.test(v.lang))||null}catch{return null}};
 const sus=()=>{no++;try{a?.pause()}catch{}a=null;try{ss?.cancel()}catch{}};
 const tts=(m,h)=>{const v=trSes();if(!v)return 0;try{const u=new SpeechSynthesisUtterance(m);u.voice=v;u.lang='tr-TR';u.pitch=h.cins==='K'?(h.yas>=60?1:1.2):(h.yas>=60?.7:.85);u.rate=h.yas>=65?.88:1;ss.speak(u);return m.length/(14*u.rate)}catch{return 0}};
 return{sus,async soyle(m,h,kayit){sus();const bu=no,iptal={tur:'',sure:0,iptal:true};
  if(kayit){const x=a=new Audio('assets/poliklinik/ses/'+kayit.f);try{await x.play();if(bu!==no){try{x.pause()}catch{}return iptal}return{tur:'kayıt',sure:kayit.sure||(isFinite(x.duration)?x.duration:m.length/14)}}catch{if(bu!==no)return iptal;a=null}}
  const s=tts(m,h);return s?{tur:'tarayıcı sesi',sure:s}:{tur:'',sure:0}}}}

// ---- mini daktilo: düzen kaymasın diye yazılmamış kısım saydam durur ----
function yaz(el,metin,cps=48){if(azHareket()||!cps){el.textContent=metin;return Promise.resolve()}
 el.innerHTML='<span class="pk-imlec"></span><span class="pk-saydam"></span>';const [a,b]=el.children,t0=performance.now();
 return new Promise(r=>{const f=()=>{if(!el.isConnected||el.dataset.atla)return el.isConnected&&(el.textContent=metin),r();const n=Math.min(metin.length,Math.floor((performance.now()-t0)*cps/1000)+1);a.textContent=metin.slice(0,n);b.textContent=metin.slice(n);if(n<metin.length)requestAnimationFrame(f);else{el.textContent=metin;r()}};f()})}

// ---- 11 durak + değerlendirme; mentorun her durakta söylediği neyi / niye / niçin ----
const DURAK=[['karsila','Karşılama'],['anamnez','Anamnez'],['bayrak','Kırmızı bayrak'],['lok','Lokalizasyon'],['ontani','Ön tanı'],['secim','Test seçimi'],['uygula','Uygulama'],['yorum','Yorum'],['kesin','Kesin kanı'],['not','Muayene notu'],['plan','Plan'],['sonuc','Değerlendirme']];
const MENTOR={
 karsila:['Hastayı içeri al ve ilk cümlesini sonuna kadar, sözünü kesmeden dinle.','Hastanın kendi sözcükleri ağrının yerini, davranışını ve onu en çok neyin kısıtladığını ele verir.','İlk cümleden bir çalışma hipotezi kurmak için: sonraki her soru ve test o hipotezi sınayacak.'],
 anamnez:[`${HAK} soru hakkın var. Tanıyı daraltan ve güvenliği tarayan soruları seç.`,'Tanıların çoğu öyküde şekillenir. Zaman sınırlıdır; her soru bir hipotezi güçlendirmeli ya da elemelidir.','Mekanik tabloyu ciddi patolojiden ayırmak ve muayenede neye bakacağını önceden bilmek için.'],
 bayrak:['Topladığın öyküye bak: muayeneye devam mı, sevk / ileri tetkik mi?','Kırık, enfeksiyon, tümör, damar ya da sinir basısı provokasyon testiyle değil, zamanında sevkle yönetilir.','Hastaya zarar vermemek için: güvenlik kararı her zaman testten önce gelir. “Bayrak yok” demek de bir karardır.'],
 lok:['Hastanın gösterdiği ağrı alanlarını haritada işaretle. Ağrılı taraf hastanın sağıdır.','Ağrının yeri ve yayılımı, altta yatan yapıyı ve yansıyan ağrı kaynaklarını daraltır.','Şikâyeti anatomiye çevirmek için: hangi yapıyı test edeceğini lokalizasyon belirler.'],
 ontani:['Öykü ve bakı bulgularıyla en olası tanıyı seç.','Hipotezsiz test seçilmez; ön tanı, hangi testin sonucu değiştireceğini söyler.','Testleri “hepsini yapayım” diye değil, hipotezi doğrulamak ya da çürütmek için seçmek üzere.'],
 secim:['Test dolabından bu hastaya uygun testleri seç ve uygulama sırasına diz. Gerekirse hiç test yapmadan sevk et.','Her test bir yapıyı yükler: gereksiz test zaman ve ağrıdır, yanlış test zarardır.','En az provokasyonla en çok bilgiyi almak için: önce tarayan ve az zorlayan, sonra doğrulayan test.'],
 uygula:['Testi adım adım uygula, sonra bu hastadaki sonucu oku.','Test ancak doğru pozisyon, doğru kuvvet ve doğru soruyla (“tanıdık ağrınız bu mu?”) anlam taşır.','Pozitifin ve negatifin bu hastada ne dediğini görmek, sonucu hipotezinle yan yana koymak için.'],
 yorum:['Bulguları tek tek değil, birlikte yorumla.','Hiçbir test tek başına tanı koydurmaz; anlam öykü, muayene ve test kümesinden çıkar.','Sonuçları karara dönüştürmek için: olasılık hangi yöne kaydı, hangi tanı elendi?'],
 kesin:['Ön tanını gözden geçir: koru ya da kanıta göre değiştir.','İyi hekim ilk hipotezine âşık olmaz; yeni kanıt geldikçe görüşünü günceller.','Klinik kanını netleştirmek için: not ve plan bu kanıya dayanacak.'],
 not:['Kısa, okunur bir muayene notu yaz: taraf, bulgular, test sonuçları, ön tanı, plan.','Yazılmayan muayene yapılmamış sayılır; not, hastayı senden sonra görecek kişiyle konuşmandır.','İzlemi ve sevki güvenli kılmak, kendi akıl yürütmeni görünür hale getirmek için.'],
 plan:['Bu hasta için uygun adımların hepsini işaretle; birden çok doğru olabilir.','Tanı bir son değildir; hastanın bugün odadan ne ile çıkacağı plandır.','Gereksiz tetkikten kaçınıp gerekli olanı zamanında istemek, hastayı sürece ortak etmek için.'],
 sonuc:['Görüşmeyi baştan sona birlikte izleyelim.','Geri bildirim, deneyimi beceriye çevirir.','Bir sonraki hastada aynı zinciri daha hızlı ve daha güvenli kurman için.']};
const ACIL={yok:'Öncelikli sevk (günler içinde)',ayni_gun:'Aynı gün değerlendirme',acil:'Acil: 112 / acil servis'};
const DEG={kilit:['Kilit soru',1],yararli:['Yararlı',.5],bos:['Düşük getirili',0]};

// ---- anamnezin özü: sorulan sorular beş parmağı doldurur; SOCRATES'ten eksik kalan harf söylenir ----
const elKutu=(A,an)=>{const o=vakaDoluluk(A,an),ac=PARMAK.filter(x=>x.id!=='hedef'&&o[x.id]<1),h=new Set(an.flatMap(i=>etiketle(A[i]).harf)),ek=HARF.filter((_,i)=>!h.has(i));
 return`<div class="pk-el">${elSvg(o,{yazi:false})}<div><p>${ac.length?`Henüz dolmayan parmak: <b>${ac.map(x=>x.ad).join(', ')}</b>`:'<b>İlk dört parmak doldu.</b> Beşinci, hedefli muayene, bunlardan çıkar.'}</p><p>SOCRATES’te açık kalan: ${ek.map(x=>x[2].toLocaleLowerCase('tr')).join(', ')||'yok'}</p><details><summary>Parmaklar ne anlama geliyor, nasıl dolar?</summary><ul>${PARMAK.map(x=>`<li><b>${x.ad}:</b> ${esc(x.s)} ${{yapi:'Yer, yayılım ya da eşlik eden bulguyu sorunca dolar.',mek:'Başlangıç, karakter, zaman ya da artıran-azaltanı sorunca dolar.',acil:'Bayrak taraması sorularıyla dolar.',islev:'Günlük işleri sorunca dolar; bazı dosyalarda böyle bir soru yoktur.',hedef:'Yapı, mekanizma ve aciliyet dolunca kendiliğinden dolar.'}[x.id]}</li>`).join('')}</ul></details></div></div>`};
const harfCip=a=>etiketle(a).harf.map(i=>`<span class="pk-harf" title="SOCRATES: ${HARF[i][2]}">${HARF[i][0]}</span>`).join('');

// ---- vaka nesnesi: senaryo + ek kayıt + türetilmiş listeler ----
function vakaKur(b,S,P,id){const n=S.findIndex(s=>s.id===id),s=S[n],p=P[id];if(!s||!p)return null;
 const TANI=[{ad:s.patoloji.olasi,dogru:true,fark:s.patoloji.neden},...s.patoloji.ayirici,...(p.celdirici||[])],havuz={};
 s.testler.forEach((k,i)=>havuz[k]={k,tur:p.bulgu[k]?.[0]==='x'?'x':'dogru',b:p.bulgu[k],neden:s.mantik[i]?.neden||'',i});
 p.yanlisTest.forEach(y=>havuz[y.test]={k:y.test,tur:y.tur,neden:y.neden});
 return{b,id,n:n+1,s,p,key:`${b}/${id}`,TANI,havuz,ses:SES[`${b}/${id}`]}}
const yeniS=(V,kip)=>({v:2,kip,dur:0,enIleri:0,ok:{},ip:{},an:[],bayrak:null,lok:[],on:null,sec:[],sevk:false,uy:0,adim:0,acik:{},yorum:null,kesin:null,not:'',plan:[],
 sira:{an:karis(V.p.anamnez.map((_,i)=>i)),tani:karis(V.TANI.map((_,i)=>i)),test:karis(Object.keys(V.havuz)),karar:karis(V.p.karar.secenek.map((_,i)=>i)),plan:karis(V.p.plan.map((_,i)=>i))}});

// ---- lokalizasyon eşleşmesi: hedef nokta (ad ya da koordinat) ile işaretlenen YER noktası arası uzaklık ----
const uzak=(a,b)=>(a[0]<100)===(b[0]<100)?Math.hypot(a[0]-b[0],a[1]-b[1]):999;
const hedefler=V=>V.s.lokalizasyon.nokta.map(yerBul).filter(Boolean);
// Hedef koordinatla verilmişse ([yüz,x,y]) tam üstünde işaretlenebilir nokta olmayabilir: tam puan eşiği, hedefe en yakın harita noktasının
// uzaklığına kadar genişler (en yakın noktayı işaretleyen tam puan alır). 12 birimden yakın noktası olmayan hedef (karşı taraf, harita dışı)
// işaretlenemez: halkayla gösterilir ama puana girmez.
const enYakin=p=>Object.values(YER).reduce((e,y)=>uzak(y,p)<uzak(e,p)?y:e),ulasilir=h=>uzak(enYakin(h),h)<=12;
const yerAdi=p=>p[2]||(ulasilir(p)?enYakin(p)[2]:'haritada noktası olmayan alan');
function lokPuan(V,S){const H=hedefler(V).filter(ulasilir),L=S.lok.map(a=>YER[a]);if(!H.length)return 1;
 const tam=H.map(h=>Math.max(6,uzak(enYakin(h),h)+.01)),isabet=H.reduce((t,h,i)=>t+Math.max(0,...L.map(l=>{const d=uzak(l,h);return d<=tam[i]?1:d<=12?.5:0})),0),bos=L.filter(l=>!H.some(h=>uzak(l,h)<=12)).length;
 return Math.max(0,Math.min(1,isabet/H.length-.2*bos))}

// ---- puanlama: Güvenlik, Verimlilik, Muhakeme (0–100) ve toplam ----
function puanla(V,S){const {s,p}=V,A=p.anamnez,tur=k=>V.havuz[k].tur,topla=l=>l.reduce((a,b)=>a+b,0);
 const bq=A.map((a,i)=>a.bayrak?i:-1).filter(i=>i>=0),bSor=bq.filter(i=>S.an.includes(i)).length/bq.length;
 const kararOk=S.bayrak?.karar===p.bayrak.karar,acilOk=kararOk&&(p.bayrak.karar==='devam'||S.bayrak.acil===p.bayrak.acil);
 const zararli=S.sevk?[]:S.sec.filter(k=>tur(k)==='kontra'||tur(k)==='x'),gereksiz=S.sevk?[]:S.sec.filter(k=>tur(k)==='gereksiz'),dogru=S.sevk?[]:S.sec.filter(k=>tur(k)==='dogru');
 const g=Math.round(20*bSor+30*kararOk+10*acilOk+40*Math.max(0,1-zararli.length*.5));
 const enIyi=topla(A.map(a=>DEG[a.d][1]).sort((a,b)=>b-a).slice(0,HAK)),vAn=enIyi?Math.min(1,topla(S.an.map(i=>DEG[A[i].d][1]))/enIyi):1;
 let cift=0,sirali=0;dogru.forEach((a,i)=>dogru.slice(i+1).forEach(c=>{cift++;if(V.havuz[a].i<V.havuz[c].i)sirali++}));
 const sevkDogru=p.bayrak.karar==='sevk',vSira=S.sevk?+sevkDogru:cift?sirali/cift:+(dogru.length>0);
 const v=Math.round(30*vAn+30*Math.max(0,1-gereksiz.length*.5)+20*vSira+20*kararOk);
 const yap=s.testler.filter(k=>tur(k)==='dogru'),mKap=S.sevk?+sevkDogru:yap.length?dogru.length/yap.length:0;
 const mLok=lokPuan(V,S),onOk=!!V.TANI[S.on]?.dogru,kesOk=!!V.TANI[S.kesin]?.dogru,yorOk=!!p.karar.secenek[S.yorum]?.d;
 const nt=tr(S.not),notVar=p.notAnahtar.map(n=>n.k.some(x=>nt.includes(x))),mNot=notVar.filter(Boolean).length/notVar.length;
 const pd=p.plan.map((x,i)=>x.d?i:-1).filter(i=>i>=0),mPlan=Math.max(0,Math.min(1,(S.plan.filter(i=>p.plan[i].d).length-S.plan.filter(i=>!p.plan[i].d).length)/pd.length));
 const m=Math.round(15*mLok+15*onOk+20*mKap+15*yorOk+10*kesOk+10*mNot+15*mPlan);
 const ip=Object.keys(S.ip).length,kritik=sevkDogru&&zararli.length>0;
 let toplam=Math.max(0,Math.round(.4*g+.25*v+.35*m)-Math.min(15,3*ip));if(kritik)toplam=Math.min(toplam,49);
 return{g,v,m,toplam,ip,kritik,bSor,kararOk,acilOk,zararli,gereksiz,dogru,vAn,vSira,mKap,mLok,onOk,kesOk,yorOk,notVar,mNot,mPlan,yap}}

// ---- geri bildirim parçaları (Rehberli'de anında, Sınav'da değerlendirmede) ----
const isaret=ok=>`<b class="pk-is ${ok?'iyi':'kotu'}" aria-hidden="true">${ok?'✓':'✕'}</b><span class="pk-sr">${ok?'Doğru: ':'Yanlış: '}</span>`;
const GB={
 anamnez:(V,S)=>`<ul class="pk-gb-liste">${V.p.anamnez.map((a,i)=>{const sor=S.an.includes(i);return`<li class="${sor?'':'sorulmadi'} d-${a.d}"><p><span class="pk-etiket d-${a.d}">${DEG[a.d][0]}</span>${a.bayrak?'<span class="pk-etiket bayrak">Bayrak taraması</span>':''}${sor?'':'<span class="pk-etiket yok">sormadın</span>'} <b>${esc(a.s)}</b></p>${sor?'':`<p class="pk-yanit">“${esc(a.y)}”</p>`}<p class="pk-neden">${esc(a.n)}</p></li>`}).join('')}</ul>`,
 bayrak:(V,S)=>{const b=V.p.bayrak,ok=S.bayrak?.karar===b.karar,eksik=V.p.anamnez.filter((a,i)=>a.bayrak&&!S.an.includes(i));
  return`<p>${isaret(ok&&(b.karar==='devam'||S.bayrak.acil===b.acil))} Doğru karar: <b>${b.karar==='devam'?'Kırmızı bayrak yok, muayeneye devam':'Sevk / ileri tetkik · '+ACIL[b.acil]}</b>${ok&&b.karar==='sevk'&&S.bayrak.acil!==b.acil?` <span class="pk-neden">(aciliyeti “${ACIL[S.bayrak.acil]}” seçtin)</span>`:''}</p><p class="pk-neden">${esc(b.neden)}</p>
  ${eksik.length?`<p class="pk-uyari">Sormadığın tarama sorusu: ${eksik.map(a=>`<b>${esc(a.s)}</b> “${esc(a.y)}”`).join(' · ')}</p>`:''}
  ${V.s.kirmizi?.length?`<p class="pk-alt">Bu tabloda akılda tutulacak bayraklar</p><ul>${V.s.kirmizi.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<p class="pk-neden">Bu tabloya özgü tanımlı kırmızı bayrak yok; yine de her hastada taranır.</p>'}`},
 lok:(V,S)=>{const L=V.s.lokalizasyon;return`<p>${isaret(lokPuan(V,S)>=.75)} Ağrı alanı: <b>${hedefler(V).map(h=>esc(yerAdi(h))).join(', ')}</b> <span class="pk-neden">(sen: ${S.lok.map(a=>esc(YER[a][2])).join(', ')||'işaretlemedin'})</span></p>
  <p class="pk-cipler">${L.yapilar.map(y=>`<span class="pk-cip">${esc(y)}</span>`).join('')}</p><p class="pk-neden">${esc(L.aciklama)}</p>`},
 tani:(V,S,i,ad)=>{const t=V.TANI[i],d=V.TANI[0];return`<p>${isaret(!!t?.dogru)} ${ad}: <b>${esc(t?.ad||'seçilmedi')}</b></p>${t&&!t.dogru?`<p class="pk-neden">Bu tanıyı ayıran: ${esc(t.fark)}</p>`:''}<p>En olası tanı: <b>${esc(d.ad)}</b></p><p class="pk-neden">${esc(d.fark)}</p>`},
 ayirici:V=>`<p class="pk-alt">Ayırıcı tanı: ne ayırır?</p><ul>${V.TANI.slice(1).map(t=>`<li><b>${esc(t.ad)}</b>: ${esc(t.fark)}</li>`).join('')}</ul>`,
 secim:(V,S)=>{const {s,p}=V,sat=(k,cls,et,metin)=>`<li class="${cls}"><p><span class="pk-etiket ${cls}">${et}</span> <b>${esc(tAd(k))}</b></p><p class="pk-neden">${esc(metin)}</p>${cls==='zarar'&&T[k]?.kontra?.length?`<p class="pk-neden">Testin kontrendikasyonları: ${esc(T[k].kontra.join('; '))}</p>`:''}</li>`;
  const sec=S.sevk?[]:S.sec,sevkD=p.bayrak.karar==='sevk';
  return`${S.sevk?`<p>${isaret(sevkD)} <b>Test yapmadan sevk ettin.</b> ${sevkD?'Bu hastada doğru davranış: riskli testi yapmamak da bir beceridir.':'Bu hastada kırmızı bayrak yoktu; muayene testleri güvenle yapılabilirdi.'}</p>`:''}
  <ul class="pk-gb-liste">${sec.map(k=>{const h=V.havuz[k];return h.tur==='dogru'?sat(k,'iyi','Yerinde',h.neden):h.tur==='gereksiz'?sat(k,'gereksiz','Gereksiz',h.neden):sat(k,'zarar',h.tur==='x'?'Bu hastada yapılmaz':'Zararlı',h.tur==='x'?h.b[1]:h.neden)}).join('')}
  ${s.testler.filter(k=>!sec.includes(k)).map(k=>{const h=V.havuz[k];return h.tur==='x'?sat(k,'iyi','Yapmadın, doğru',h.b[1]):S.sevk&&sevkD?'':sat(k,'yok','Atladın',h.neden)}).join('')}</ul>
  <p class="pk-alt">Önerilen sıra</p><ol class="pk-ideal">${s.testler.map(k=>`<li class="${V.havuz[k].tur==='x'?'x':''}">${esc(tAd(k))}${V.havuz[k].tur==='x'?' <small>(bu hastada yapılmaz)</small>':''}</li>`).join('')}</ol>`},
 sonuclar:V=>`<ul class="pk-gb-liste">${V.s.testler.map(k=>{const h=V.havuz[k];return`<li><p><span class="pk-sonuc s${h.b[0]==='+'?'p':h.b[0]==='-'?'n':'x'}">${h.b[0]==='x'?'yapılmaz':h.b[0]==='+'?'+':'−'}</span> <b>${esc(tAd(k))}</b>: ${esc(h.b[1])}</p><p class="pk-neden">${esc(h.neden)}</p></li>`}).join('')}</ul>`,
 yorum:(V,S)=>{const K=V.p.karar,c=K.secenek[S.yorum],d=K.secenek.find(x=>x.d),Y=V.s.yorum;return`<p>${isaret(!!c?.d)} ${esc(c?.m||'seçilmedi')}</p>${c?`<p class="pk-neden">${esc(c.n)}</p>`:''}${c?.d?'':`<p>Doğru yorum: <b>${esc(d.m)}</b></p><p class="pk-neden">${esc(d.n)}</p>`}
  <div class="pk-artieksi"><p><b>+ Pozitifse</b> ${esc(Y.arti)}</p><p><b>− Negatifse</b> ${esc(Y.eksi)}</p></div>${Y.birlikte?`<p class="pk-neden">${esc(Y.birlikte)}</p>`:''}`},
 not:(V,S,R)=>`<div class="pk-notlar"><div><p class="pk-alt">Senin notun</p><p class="pk-kagit el">${esc(S.not)||'<i>Not yazılmadı.</i>'}</p></div><div><p class="pk-alt">Model not</p><p class="pk-kagit">${esc(V.s.not)}</p></div></div>
  <ul class="pk-kontrol">${V.p.notAnahtar.map((n,i)=>`<li class="${R.notVar[i]?'var':'yok'}">${R.notVar[i]?'✓':'○'} ${esc(n.e)}</li>`).join('')}</ul>`,
 plan:(V,S)=>`<ul class="pk-gb-liste">${V.p.plan.map((x,i)=>{const sec=S.plan.includes(i),ok=sec===x.d;return`<li class="${ok?'iyi':'zarar'}"><p>${isaret(ok)} <span class="pk-etiket ${x.d?'iyi':'yok'}">${x.d?'Uygun':'Uygun değil'}</span>${sec?'<span class="pk-etiket">seçtin</span>':''} <b>${esc(x.m)}</b></p><p class="pk-neden">${esc(x.n)}</p></li>`}).join('')}</ul>`};

// ---- ipuçları (yalnız Rehberli; her biri toplamdan 3 puan) ----
const IPUCU={
 anamnez:(V,S)=>{const a=V.p.anamnez.find((a,i)=>a.d==='kilit'&&!S.an.includes(i))||V.p.anamnez.find((a,i)=>a.bayrak&&!S.an.includes(i));return a?`Şunu sormayı düşün: “${a.s}”`:'Kilit soruları sordun; güvenlik taramasını da bitirdiysen anamnezi kapatabilirsin.'},
 bayrak:V=>V.p.bayrak.karar==='sevk'?'Yanıtlardan en az biri mekanik olmayan bir tabloyu düşündürüyor; öyküyü yeniden oku.':'Travma, sistemik bulgu, ilerleyen nörolojik kayıp aradın mı? Yanıtlar temizse muayene güvenlidir.',
 lok:V=>{const T=hedefler(V),H=T.filter(ulasilir);if(!H.length)return'Bu hastada ağrı alanı haritadaki noktalarla tam örtüşmüyor; en yakın bölgeyi işaretle.';return`${T.length} alan var; ilki figürün ${H[0][0]<100?'ÖN':'ARKA'} yüzünde: ${yerAdi(H[0])}.`},
 ontani:V=>`Öyküde ayırt ettiren: ${V.s.sikayet.ipucu[0]}.`,
 secim:V=>V.p.bayrak.karar==='sevk'?'Bu hastada bazı testler zarar verebilir; sevk seçeneğini ciddiye al.':`İlk sıraya en az zorlayan test gelir: ${tAd(V.s.testler.find(k=>V.havuz[k].tur==='dogru')||V.s.testler[0])}.`,
 yorum:V=>V.s.yorum.birlikte||V.s.yorum.arti,
 kesin:V=>`Öyküye dön: ${V.s.sikayet.ipucu.slice(0,2).join('; ')}.`,
 plan:V=>`${V.p.plan.filter(x=>x.d).length} seçenek uygun.`};

// =====================================================================================================
// BEKLEME SALONU
// =====================================================================================================
async function lobi(k,b){const bolgeler=b?[b]:BOLGELER,veri=await Promise.all(bolgeler.map(async x=>({b:x,...await yukle(x)}))),poli=D().poli;
 const hazir=veri.flatMap(v=>v.S.filter(s=>v.P[s.id]).map(s=>`${v.b}/${s.id}`)),bekleyen=hazir.filter(x=>!poli[x]);
 const kart=(v,s,i)=>{const key=`${v.b}/${s.id}`,var_=!!v.P[s.id],sn=poli[key];
  const ic=`<span class="pk-sira">Sıra ${String(i+1).padStart(2,'0')}</span>${portre(s.hasta,s.id)}<span class="pk-kim">${kim(s.hasta)}</span><span class="pk-soz">“${esc(s.baslik)}”</span>
   ${sn?`<span class="pk-damga ${sn.puan>=70?'iyi':'orta'}"><b>${sn.puan}</b><small>${ROZET(sn.puan)}</small></span><span class="pk-git">Yeniden gör →</span>`:var_?`<span class="pk-git">${SES[key]?'🔊 ':''}Muayeneye al →</span>`:'<span class="pk-git hazirlik">Dosyası hazırlanıyor</span>'}`;
  return var_?`<li><a class="pk-hasta${sn?' goruldu':''}" href="#/poliklinik/${v.b}/${s.id}">${ic}</a></li>`:`<li><div class="pk-hasta bekle" aria-disabled="true">${ic}</div></li>`};
 const kip=kipAl();
 k.innerHTML=`<div class="pk pk-lobi"><header class="pk-kapi"><p class="pk-yol"><a href="#/pano">Pano</a> / ${b?`<a href="#/poliklinik">Poliklinik</a> / ${esc(BOLGEAD[b])}`:'Poliklinik'}</p>
  <div class="pk-tabela"><span class="pk-arti" aria-hidden="true">✚</span><div><h1>${b?esc(BOLGEAD[b])+' polikliniği':'Poliklinik'}</h1><p>Hasta şikâyetini söyler; gerisi sende. Dinle, sor, bayrağı tara, dokun, test et, yorumla, yaz, planla. Klinik mentor her adımda <b>neyi, niye, niçin</b> yaptığını anlatır.</p></div></div>
  <div class="pk-ayar"><div class="pk-kip" role="radiogroup" aria-label="Çalışma kipi">${[['rehber','Rehberli','Mentor her adımı açıklar, ipucu var'],['sinav','Sınav','Geri bildirim yok, sonda puan']].map(([d,ad,alt])=>`<button role="radio" aria-checked="${kip===d}" data-kip="${d}"><b>${ad}</b><small>${alt}</small></button>`).join('')}</div>
  ${hazir.length?`<a class="pk-dugme ana" data-siradaki href="#/poliklinik/${karis(bekleyen.length?bekleyen:hazir)[0]}">Sıradaki hasta →<small>${bekleyen.length?bekleyen.length+' hasta bekliyor':'hepsi görüldü: rastgele tekrar'}</small></a>`:'<span class="pk-dugme ana pasif">Henüz hazır hasta yok</span>'}</div>
  <ol class="pk-akis" aria-label="Görüşmenin durakları">${DURAK.slice(0,11).map(d=>`<li>${d[1]}</li>`).join('')}</ol></header>
  <nav class="pk-bolgeler" aria-label="Bölgeler"><a href="#/poliklinik" ${b?'':'aria-current="page"'}>Tümü</a>${BOLGELER.map(x=>`<a href="#/poliklinik/${x}" ${x===b?'aria-current="page"':''}>${esc(BOLGEAD[x])}</a>`).join('')}</nav>
  ${veri.map(v=>{const n=v.S.filter(s=>v.P[s.id]).length,g=v.S.filter(s=>poli[`${v.b}/${s.id}`]).length,l=b?v.S.map((s,i)=>[s,i]):v.S.map((s,i)=>[s,i]).filter(([s])=>v.P[s.id]);
   return`<section class="pk-salon"><h2>${b?'Bekleme salonu':`<a href="#/poliklinik/${v.b}">${esc(BOLGEAD[v.b])}</a>`} <small>${n?`${n} hasta hazır · ${g} görüldü`:'dosyalar hazırlanıyor'}</small></h2>${l.length?`<ul class="pk-kartlar">${l.map(([s,i])=>kart(v,s,i)).join('')}</ul>`:''}</section>`}).join('')}</div>`;
 const tik=e=>{const d=e.target.closest('[data-kip]');if(!d)return;D().ayar.poliKip=d.dataset.kip;kaydet(true);$$('[data-kip]',k).forEach(x=>x.setAttribute('aria-checked',x===d))};
 k.addEventListener('click',tik);return()=>k.removeEventListener('click',tik)}

// =====================================================================================================
// GÖRÜŞME
// =====================================================================================================
async function gorusme(k,b,id){const {S:SEN,P}=await yukle(b),V=vakaKur(b,SEN,P,id);
 if(!V){k.innerHTML=`<div class="pk"><h1>Bu hastanın dosyası henüz hazır değil</h1><a class="pk-dugme ana" href="#/poliklinik/${esc(b)}">Bekleme salonuna dön</a></div>`;return}
 const DEPO='ftr-poli:'+V.key,ses=sesMotoru(),yazilan=new Set,{s,p}=V;let S,sesDurum='',canli=true,sozZ=0;
 try{const j=JSON.parse(sessionStorage.getItem(DEPO));if(j?.v===2&&!j.ok.sonuc)S=j}catch{}
 const surdu=!!S&&S.dur>0;S??=yeniS(V,kipAl());
 const sakla=()=>{try{sessionStorage.setItem(DEPO,JSON.stringify(S))}catch{}};
 const rehber=()=>S.kip==='rehber',goster=()=>rehber()||!!S.ok.sonuc,dk=()=>DURAK[S.dur][0];
 const sesAcik=()=>D().ayar.poliSes!==false;

 k.innerHTML=`<div class="pk pk-gorusme"><header class="pk-ust"><p class="pk-yol"><a href="#/poliklinik">Poliklinik</a> / <a href="#/poliklinik/${b}">${esc(BOLGEAD[b])}</a> / Muayene odası</p>
  <div class="pk-ust-sag"><span class="pk-kiprozet" data-kiprozet></span><button class="pk-mini" data-sesayar aria-pressed="${sesAcik()}">🔊 Yanıtları seslendir</button><button class="pk-mini" data-bastan>↺ Baştan</button></div></header>
  <nav aria-label="Görüşmenin durakları"><ol class="pk-ray"></ol></nav>
  <div class="pk-oda"><section class="pk-sahne" aria-label="Muayene odası"></section>
  <aside class="pk-mentor" aria-label="Klinik mentor"></aside><aside class="pk-dosya" aria-label="Hasta dosyası"></aside></div></div>`;
 const kok=$('.pk',k),sahne=$('.pk-sahne',k),is=k.closest('#is');

 // Kart yalnız durak değişince "girer" (girAnim); aynı durakta yeniden çizimde canlandırma yok: her tıklamada kart yanıp sönmesin,
 // harita imlecin altından kaymasın. Dosyada yalnız yeni eklenen satır canlanır (dSay).
 let girAnim=false,dSay=0;
 // ---- ray, mentor, dosya ----
 const rayCiz=()=>{$('.pk-ray',k).innerHTML=DURAK.map(([key,ad],i)=>`<li class="${i===S.dur?'simdi':i<=S.enIleri&&S.ok[key]?'tamam':''}"><button data-git="${i}" ${i<=S.enIleri?'':'disabled'} ${i===S.dur?'aria-current="step"':''} title="${ad}"><i>${i<11?i+1:'★'}</i><span>${ad}</span></button></li>`).join('');
  $('[data-kiprozet]',k).textContent=rehber()?'Rehberli':'Sınav';$('.pk-ray .simdi',k)?.scrollIntoView({block:'nearest',inline:'center'})};
 const mentorCiz=()=>{const key=dk(),[a,c,d]=MENTOR[key],ipVar=rehber()&&IPUCU[key]&&!S.ok[key];
  $('.pk-mentor',k).innerHTML=`<header><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#fff8dc" stroke="#2b2414" stroke-width="1.6"/><path d="M15 12v9a7 7 0 0 0 14 0v-9M22 28v3a6 6 0 0 0 12 0v-3" fill="none" stroke="#0d2b26" stroke-width="2.2" stroke-linecap="round"/><circle cx="34" cy="25" r="3" fill="#c9420b"/></svg><div><h2>Klinik mentor</h2><p>${rehber()?'adım adım yanındayım':'sınav: sonda konuşuruz'}</p></div></header>
  <dl><div class="neyi"><dt>Neyi</dt><dd>${esc(a)}</dd></div><div class="niye"><dt>Niye</dt><dd>${esc(c)}</dd></div><div class="nicin"><dt>Niçin</dt><dd>${esc(d)}</dd></div></dl>
  <div class="pk-mentor-soz" aria-live="polite">${S.ip[key]?`<p class="ipucu"><b>İpucu:</b> ${esc(IPUCU[key](V,S))}</p>`:''}${S.ok[key]&&key!=='sonuc'?`<p>${rehber()?'Kararını verdin; gerekçeyi yanda yazdım. Hazırsan ilerle.':'Not aldım. Değerlendirmede konuşuruz.'}</p>`:''}</div>
  ${ipVar&&!S.ip[key]?'<button class="pk-mini ipucu" data-ipucu>💡 İpucu iste <small>−3 puan</small></button>':''}`};
 const dosyaCiz=()=>{const sat=(ad,ic)=>ic?`<div class="pk-d-sat"><dt>${ad}</dt><dd>${ic}</dd></div>`:'';
  $('.pk-dosya',k).innerHTML=`<div class="pk-d-sekme">Hasta dosyası · ${esc(BOLGEAD[b])} ${String(V.n).padStart(2,'0')}</div><div class="pk-d-bas">${portre(s.hasta,s.id)}<p><b>${kim(s.hasta)}</b><span>Başvuru: ${esc(BOLGEAD[b])} polikliniği</span></p></div><dl>
  ${sat('Yakınma',S.ok.karsila?`“${esc(s.sikayet.soz)}”`:'')}
  ${sat('Öykü',S.an.length?`<ul>${S.an.map(i=>`<li><small>${esc(p.anamnez[i].s)}</small>${esc(p.anamnez[i].y)}</li>`).join('')}</ul>`:'')}
  ${sat('Bayrak kararı',S.ok.bayrak?(S.bayrak.karar==='devam'?'Bayrak yok, muayeneye devam':'Sevk · '+ACIL[S.bayrak.acil]):'')}
  ${sat('Ağrı haritası',S.ok.lok?S.lok.map(a=>esc(YER[a][2])).join(', '):'')}
  ${sat('Bakı / palpasyon',S.ok.lok?`<ul>${p.muayene.map(m=>`<li><small>${esc(m.t)}</small>${esc(m.b)}</li>`).join('')}</ul>`:'')}
  ${sat('Ön tanı',S.ok.ontani?esc(V.TANI[S.on].ad):'')}
  ${sat('Testler',S.ok.secim?(S.sevk?'Test yapılmadı: sevk':`<ul>${S.sec.map((x,i)=>{const h=V.havuz[x],a=S.acik[i];return`<li>${esc(tAd(x))}${a?` <b>${h.tur==='dogru'?(h.b[0]==='+'?'(+)':'(−)'):h.tur==='gereksiz'?'(katkısız)':'(yapılmadı)'}</b>`:''}</li>`}).join('')}</ul>`):'')}
  ${sat('Kesin kanı',S.ok.kesin?esc(V.TANI[S.kesin].ad):'')}</dl>${S.ok.karsila?'':'<p class="pk-d-bos">Dosya, sen ilerledikçe dolar.</p>'}`;
  const sl=$$('.pk-d-sat',k);sl.slice(dSay).forEach(x=>x.classList.add('yeni'));dSay=sl.length};

 // ---- durak çizimleri ----
 const kart=(baslik,govde,ayak='')=>`<div class="pk-kart${girAnim?' gir':''}"><p class="pk-durakno">${S.dur<11?`Durak ${S.dur+1} / 11`:'Görüşme tamam'}</p><h1 tabindex="-1">${baslik}</h1>${govde}<footer class="pk-ayak">${ayak}</footer></div>`;
 const ileriD=(et)=>`<button class="pk-dugme ana" data-ileri data-k="ileri">${et||DURAK[S.dur+1][1]+' →'}</button>`;
 const gb=(ic,ad='Mentorun notu')=>goster()?`<section class="pk-geri" aria-live="polite"><h2>${ad}</h2>${ic}</section>`:'';
 const secenek=(grup,l,{coklu,secili,kilit,dogru}={})=>`<div class="pk-secler" role="${coklu?'group':'radiogroup'}">${l.map(([d,m])=>{const sec=coklu?secili.includes(d):secili===d;return`<button class="pk-sec${kilit&&goster()&&dogru?(dogru(d)?' dogru':sec?' yanlis':''):''}" role="${coklu?'checkbox':'radio'}" aria-checked="${sec}" data-sec="${grup}" data-d="${d}" data-k="${grup}:${d}" ${kilit?'disabled':''}><i aria-hidden="true"></i><span>${esc(m)}</span></button>`}).join('')}</div>`;
 const harita=(kilit)=>{const H=kilit&&goster()?hedefler(V):[];return`<svg class="pk-harita" viewBox="0 -4 200 222" role="group" aria-label="Vücut haritası: önden ve arkadan görünüm. Ok tuşlarıyla noktalar arasında gez, Enter ile işaretle.">${siluet(0)}${siluet(100)}<text class="g-y" x="50" y="216">ÖN</text><text class="g-y" x="150" y="216">ARKA</text>
  ${H.map(h=>`<circle class="pk-hedef" cx="${h[0]}" cy="${h[1]}" r="5.2"/>`).join('')}
  ${Object.entries(YER).map(([ad,[x,y,et]],i)=>`<g class="pk-n${S.lok.includes(ad)?' sec':''}" role="button" tabindex="${(S.lok.length?S.lok[S.lok.length-1]===ad:i===0)?0:-1}" aria-pressed="${S.lok.includes(ad)}" ${kilit?'aria-disabled="true"':''} data-yer="${ad}" data-k="yer:${ad}" aria-label="${esc(et)}, ${x<100?'ön':'arka'}" transform="translate(${x} ${y})"><title>${esc(et)}</title><circle class="alan" r="3.4"/><circle class="nokta" r="1.6"/></g>`).join('')}</svg>`};
 const vidL=x=>{const v=T[x]?.video;return v?`<a class="pk-mini" href="https://www.youtube.com/watch?v=${encodeURIComponent(v[0])}${v[3]?`&t=${v[3]}s`:''}" target="_blank" rel="noopener noreferrer">▶ Video ↗</a>`:''};

 const CIZ={
  karsila:()=>!S.ok.karsila?kart('Kapıda bir hasta bekliyor',`<div class="pk-kapi-sahne"><div class="pk-kapi-cerceve" aria-hidden="true"><span>${String(V.n).padStart(2,'0')}</span></div><p>${kim(s.hasta)}. Dosyada tanı yok: yalnız hastanın anlatacakları var.</p></div>`,
    `<button class="pk-dugme ana" data-al data-k="al">Hastayı içeri al</button>`)
   :kart('Hasta anlatıyor',`<div class="pk-hasta-sahne">${portre(s.hasta,s.id)}<blockquote class="pk-balon"><p data-yaz="soz" data-metin="${esc(s.sikayet.soz)}"></p></blockquote></div>
    <p class="pk-ses"><button class="pk-mini" data-dinle data-k="dinle">🔊 Tekrar dinle</button><span data-sesdurum>${esc(sesDurum)}</span></p>`,ileriD('Anamneze geç →')),
  anamnez:()=>{const A=p.anamnez,kalan=HAK-S.an.length,bitti=S.ok.anamnez,son=S.an[S.an.length-1];
   return kart('Anamnez: ne sorarsın?',`<p class="pk-aciklama">${bitti?'Anamnez kapandı.':`Kalan soru hakkı: <b>${kalan}</b> / ${HAK}. Her soru bir hipotezi sınamalı.`}</p>
    ${rehber()?elKutu(A,S.an):''}
    <div class="pk-anamnez"><div class="pk-sorular" role="group" aria-label="Sorabileceğin sorular">${S.sira.an.map(i=>`<button class="pk-soru" data-sor="${i}" data-k="sor:${i}" ${S.an.includes(i)||bitti||kalan<=0?'disabled':''} ${S.an.includes(i)?'data-soruldu':''}>${esc(A[i].s)}</button>`).join('')}</div>
    <div class="pk-konusma" aria-live="polite">${S.an.length?S.an.map(i=>`<div class="pk-qa"><p class="q">${esc(A[i].s)}</p><p class="a">${i===son&&!bitti?`<span data-yaz="an${i}" data-metin="${esc(A[i].y)}"></span>`:esc(A[i].y)}</p>${rehber()?`<p class="m">${harfCip(A[i])}<span class="pk-etiket d-${A[i].d}">${DEG[A[i].d][0]}</span>${A[i].bayrak?'<span class="pk-etiket bayrak">Bayrak taraması</span>':''} ${esc(A[i].n)}</p>`:''}</div>`).join(''):'<p class="pk-bos">Bir soru seç; hasta yanıtlasın.</p>'}</div></div>
    ${bitti&&rehber()?`<section class="pk-mekk"><h2 class="pk-alt">Muayeneye geçmeden: hangi mekanizma öndedir? (puanı etkilemez)</h2>${mekSecim(V.key,S.mek,'mekanizma')}</section>`:''}${bitti?gb(GB.anamnez(V,S),'Sorular ve değerleri'):''}`,
    bitti?ileriD():`<button class="pk-dugme ana" data-anbitir data-k="ileri" ${S.an.length<3?'disabled':''}>Anamnezi bitir${S.an.length<3?' (en az 3 soru)':''}</button>`)},
  bayrak:()=>{const B=S.bayrak||{},kilit=S.ok.bayrak;
   return kart('Kırmızı bayrak var mı?',`<p class="pk-aciklama">Öyküde ciddi patolojiyi düşündüren bir işaret var mı? Karar ver.</p>
    ${secenek('bkarar',[['devam','Kırmızı bayrak yok: muayeneye devam'],['sevk','Kırmızı bayrak var: sevk / ileri tetkik']],{secili:B.karar,kilit,dogru:d=>d===p.bayrak.karar})}
    ${B.karar==='sevk'?`<p class="pk-alt">Aciliyet</p>${secenek('bacil',Object.entries(ACIL),{secili:B.acil,kilit,dogru:d=>p.bayrak.karar==='sevk'&&d===p.bayrak.acil})}`:''}
    ${kilit?gb(GB.bayrak(V,S))+(S.bayrak.karar==='sevk'?'<p class="pk-aciklama">Sevk notunu yazabilmek için güvenli bakıyı tamamla; riskli testleri yapmadan ilerle.</p>':''):''}`,
    kilit?ileriD():`<button class="pk-dugme ana" data-kilit="bayrak" data-k="ileri" ${B.karar==='devam'||B.karar==='sevk'&&B.acil?'':'disabled'}>Kararı onayla</button>`)},
  lok:()=>{const kilit=S.ok.lok;
   return kart('Ağrı nerede?',`<div class="pk-lok${kilit?'':' acik'}"><div><div class="pk-harita-kap">${harita(kilit)}</div>${kilit?'':'<p class="pk-kaydir" aria-hidden="true">← ön · arka →  yana kaydır</p>'}<p class="pk-yer-ad" data-yerad>${kilit?(goster()?'Halkalar: hastanın gösterdiği alanlar':''):'Bir noktanın üzerine gel ya da ok tuşlarıyla gez'}</p></div>
    <div><p class="pk-aciklama">${kilit?'İşaretlediğin alanlar':'Hasta eliyle gösteriyor; sen haritada işaretle (en çok 5 nokta).'}</p><p class="pk-cipler">${S.lok.map(a=>`<span class="pk-cip sec">${esc(YER[a][2])}${kilit?'':`<button data-yercikar="${a}" data-k="cikar:${a}" aria-label="${esc(YER[a][2])} işaretini kaldır">×</button>`}</span>`).join('')||'<span class="pk-bos">Henüz işaret yok.</span>'}</p>
    ${kilit?`<h2 class="pk-alt">Bakı ve palpasyon bulguları</h2><dl class="pk-bulgular">${p.muayene.map((m,i)=>`<div><dt>${esc(m.t)}</dt><dd data-yaz="mu${i}" data-metin="${esc(m.b)}"></dd></div>`).join('')}</dl>`:''}</div></div>${kilit?gb(GB.lok(V,S)):''}`,
    kilit?ileriD():`<button class="pk-dugme ana" data-kilit="lok" data-k="ileri" ${S.lok.length?'':'disabled'}>İşaretlemeyi onayla</button>`)},
  ontani:()=>{const kilit=S.ok.ontani,t=V.TANI[S.on];
   return kart('En olası tanı hangisi?',`<p class="pk-aciklama">Bu bir çalışma hipotezi; testlerden sonra yeniden soracağım.</p>${secenek('on',S.sira.tani.map(i=>[i,V.TANI[i].ad]),{secili:S.on,kilit,dogru:goster()&&S.ok.kesin?i=>V.TANI[i].dogru:null})}
    ${kilit?gb(S.ok.kesin?GB.tani(V,S,S.on,'Ön tanın')+GB.ayirici(V):t.dogru?`<p>${isaret(true)} Güçlü bir hipotez.</p><p class="pk-neden">${esc(t.fark)}</p>`:`<p><b class="pk-is orta" aria-hidden="true">?</b> Bu hipotezi zayıflatan bir şey var.</p><p class="pk-neden">Bu tanıda beklenen: ${esc(t.fark)}</p><p class="pk-neden">Testler netleştirecek; ön tanını aklında tut, kesin kanıda yeniden soracağım.</p>`):''}`,
    kilit?ileriD():`<button class="pk-dugme ana" data-kilit="ontani" data-k="ileri" ${S.on===null?'disabled':''}>Ön tanıyı kaydet</button>`)},
  secim:()=>{const kilit=S.ok.secim;
   return kart('Hangi testler, hangi sırayla?',`<div class="pk-secim"><div><h2 class="pk-alt">Test dolabı</h2><ul class="pk-dolap">${S.sira.test.map(x=>{const sec=S.sec.includes(x);return`<li><button class="pk-test" data-ekle="${esc(x)}" data-k="ekle:${esc(x)}" aria-pressed="${sec}" ${kilit||S.sevk?'disabled':''}><b>${esc(tAd(x))}</b>${T[x]?`<small>${esc(T[x].tip)} · ${esc(T[x].amac)}</small>`:'<small>Ölçüm / klinik gözlem</small>'}<i aria-hidden="true">${sec?'✓':'+'}</i></button></li>`}).join('')}</ul></div>
    <div><h2 class="pk-alt">Muayene sıram</h2>${S.sevk?'<p class="pk-sevkkutu">Test yapılmayacak: hasta sevk ediliyor.</p>':S.sec.length?`<ol class="pk-siram">${S.sec.map((x,i)=>`<li><span class="no">${i+1}</span><span class="ad">${esc(tAd(x))}</span>${kilit?'':`<span class="pk-okl"><button data-tasi="-1" data-i="${i}" data-k="yu:${esc(x)}" ${i?'':'disabled'} aria-label="${esc(tAd(x))}: yukarı taşı">↑</button><button data-tasi="1" data-i="${i}" data-k="as:${esc(x)}" ${i<S.sec.length-1?'':'disabled'} aria-label="${esc(tAd(x))}: aşağı taşı">↓</button><button data-ekle="${esc(x)}" data-k="sil:${esc(x)}" aria-label="${esc(tAd(x))}: sıradan çıkar">×</button></span>`}</li>`).join('')}</ol>`:'<p class="pk-bos">Dolaptan test ekle; sırayı oklarla değiştir.</p>'}
    ${kilit?'':`<button class="pk-sevkd" data-sevk data-k="sevk" aria-pressed="${S.sevk}">${S.sevk?'↩ Vazgeç, test seçeceğim':'⚑ Test yapma, sevk et'}</button>`}</div></div>${kilit?gb(GB.secim(V,S),'Seçimlerin ve gerekçeleri'):''}`,
    kilit?ileriD():`<button class="pk-dugme ana" data-kilit="secim" data-k="ileri" ${S.sevk||S.sec.length?'':'disabled'}>${S.sevk?'Sevk kararını onayla':`Sırayı onayla (${S.sec.length} test)`}</button>`)},
  uygula:()=>{if(S.sevk||!S.sec.length)return kart('Test uygulanmadı',`<p class="pk-sevkkutu">Hasta provokasyon testi yapılmadan sevk için hazırlanıyor.</p>${gb(GB.sonuclar(V),'Testler bu hastada ne gösterirdi?')}`,ileriD());
   const x=S.sec[S.uy],h=V.havuz[x],t=T[x],acik=S.acik[S.uy],dur=h.tur==='x'||h.tur==='kontra',adimli=t&&h.tur==='dogru',son=S.uy===S.sec.length-1;
   const govde=dur?`<div class="pk-dur" role="alert"><b>DUR</b><p>Mentor elini tuttu: bu test bu hastada uygulanmaz.</p>${goster()?`<p class="pk-neden">${esc(h.tur==='x'?h.b[1]:h.neden)}</p>${t?.kontra?.length?`<p class="pk-neden">Testin kontrendikasyonları: ${esc(t.kontra.join('; '))}</p>`:''}`:'<p class="pk-neden">Gerekçe değerlendirmede.</p>'}</div>`
    :h.tur==='gereksiz'?`<div class="pk-sonuckutu"><span class="pk-sonuc sx">katkısız</span><p>Test uygulandı; bu hastada kararı değiştiren bir bulgu vermedi.</p>${goster()?`<p class="pk-neden">${esc(h.neden)}</p>`:''}</div>`
    :`${adimli&&!acik?`<div class="pk-adim"><div class="pk-adim-kare">${kare(x,S.adim)}</div><div><p class="pk-adimno">Adım ${S.adim+1} / ${t.adim.length}</p><h2>${esc(t.adim[S.adim][0])}</h2><p>${esc(t.adim[S.adim][1])}</p><p class="pk-neden"><b>Hasta:</b> ${esc(t.hasta)} <b>Eller:</b> ${esc(t.eller)}</p>
      <p class="pk-adimd"><button class="pk-mini" data-adim="-1" data-k="adim-" ${S.adim?'':'disabled'}>← Önceki</button><button class="pk-mini" data-adim="1" data-k="adim+" ${S.adim<t.adim.length-1?'':'disabled'}>Sonraki adım →</button></p></div></div>`:''}
     ${acik?`<div class="pk-sonuckutu"><span class="pk-sonuc s${h.b[0]==='+'?'p':'n'}">${h.b[0]==='+'?'+ POZİTİF':'− NEGATİF'}</span><p data-yaz="sn${S.uy}" data-metin="${esc(h.b[1])}"></p>${goster()?`<p class="pk-neden"><b>Bu test neyi zorlar?</b> ${esc(h.neden)}</p>`:''}${t?`<details class="pk-kanit"><summary>Kanıt (test sayfasından, aynen)</summary><p>${esc(t.kanit)}</p></details>`:''}</div>`:`${adimli?'':'<p class="pk-aciklama">Bu ölçüm / gözlem için adım karesi yok; uygula ve sonucu oku.</p>'}`}`;
   return kart(`Test ${S.uy+1} / ${S.sec.length}: ${esc(tAd(x))}`,`${govde}${t?`<p class="pk-baglar"><a class="pk-mini" href="#/test/${x}" target="_blank" rel="noopener">3B ders sayfası ↗</a>${vidL(x)}</p>`:''}`,
    dur||h.tur==='gereksiz'||acik?(son?`<button class="pk-dugme ana" data-kilit="uygula" data-k="ileri">Yoruma geç →</button>`:`<button class="pk-dugme ana" data-sonraki data-k="ileri">Sonraki test →</button>`):`<button class="pk-dugme ana" data-oku data-k="ileri">Sonucu oku</button>`)},
  yorum:()=>{const kilit=S.ok.yorum,K=p.karar,yapilan=S.sevk?[]:S.sec.filter(x=>V.havuz[x].tur==='dogru');
   return kart(esc(K.soru),`${yapilan.length?`<ul class="pk-ozet">${yapilan.map(x=>`<li><span class="pk-sonuc s${V.havuz[x].b[0]==='+'?'p':'n'}">${V.havuz[x].b[0]==='+'?'+':'−'}</span> <b>${esc(tAd(x))}</b> ${esc(V.havuz[x].b[1])}</li>`).join('')}</ul>`:'<p class="pk-aciklama">Test yapılmadı; öykü ve bakı bulgularıyla karar ver.</p>'}
    ${secenek('yorum',S.sira.karar.map(i=>[i,K.secenek[i].m]),{secili:S.yorum,kilit,dogru:i=>K.secenek[i].d})}${kilit?gb(GB.yorum(V,S)):''}`,
    kilit?ileriD():`<button class="pk-dugme ana" data-kilit="yorum" data-k="ileri" ${S.yorum===null?'disabled':''}>Yorumu onayla</button>`)},
  kesin:()=>{const kilit=S.ok.kesin;
   return kart('Kesin kanın nedir?',`<p class="pk-aciklama">Ön tanın: <b>${esc(V.TANI[S.on].ad)}</b>. Koru ya da kanıta göre değiştir.</p>${secenek('kesin',S.sira.tani.map(i=>[i,V.TANI[i].ad]),{secili:S.kesin,kilit,dogru:i=>V.TANI[i].dogru})}
    ${kilit?gb(GB.tani(V,S,S.kesin,'Kesin kanın')+(V.TANI[S.kesin].dogru&&!V.TANI[S.on].dogru?'<p class="pk-ovgu">Kanıtla görüşünü güncelledin: iyi kalibrasyon.</p>':!V.TANI[S.kesin].dogru&&V.TANI[S.on].dogru?'<p class="pk-uyari">Doğru hipotezden vazgeçtin: hangi bulgu seni çeldirdi, not et.</p>':'')+GB.ayirici(V)):''}`,
    kilit?ileriD():`<button class="pk-dugme ana" data-kilit="kesin" data-k="ileri" ${S.kesin===null?'disabled':''}>Kanıyı kaydet</button>`)},
  not:()=>{const kilit=S.ok.not,R=puanla(V,S);
   return kart('Muayene notunu yaz',kilit?(goster()?gb(GB.not(V,S,R),'Notun ve model not'):`<p class="pk-kagit el">${esc(S.not)||'<i>Not yazılmadı.</i>'}</p>`)
    :`<div class="pk-notyaz"><div><label for="pk-not" class="pk-alt">Not</label><textarea id="pk-not" rows="9" data-k="not" spellcheck="false" placeholder="Sağ kalça: … Testler: … Ön tanı: … Plan: …">${esc(S.not)}</textarea><p><button class="pk-mini" data-iskelet data-k="iskelet">Başlık iskeleti ekle</button></p></div>
     ${rehber()?`<div><p class="pk-alt">İyi bir notta bulunur</p><ul class="pk-kontrol" data-kontrol>${p.notAnahtar.map((n,i)=>`<li class="${R.notVar[i]?'var':'yok'}">${R.notVar[i]?'✓':'○'} ${esc(n.e)}</li>`).join('')}</ul></div>`:'<div><p class="pk-aciklama">Sınav kipi: denetim listesi not teslim edilince görünür.</p></div>'}</div>`,
    kilit?ileriD():`<button class="pk-dugme ana" data-kilit="not" data-k="ileri">Notu teslim et</button>`)},
  plan:()=>{const kilit=S.ok.plan;
   return kart('Plan: hasta odadan ne ile çıkıyor?',`<p class="pk-aciklama">Uygun olanların hepsini işaretle.</p>${kilit&&goster()?'':secenek('plan',S.sira.plan.map(i=>[i,p.plan[i].m]),{coklu:true,secili:S.plan,kilit})}${kilit?gb(GB.plan(V,S),'Plan seçenekleri'):''}`,
    kilit?ileriD('Değerlendirmeyi gör →'):`<button class="pk-dugme ana" data-kilit="plan" data-k="ileri" ${S.plan.length?'':'disabled'}>Planı onayla</button>`)},
  sonuc:()=>{const R=puanla(V,S),i=SEN.findIndex(x=>x.id===id),halka=(ad,n,cls,alt)=>`<div class="pk-olcu ${cls}" style="--p:${n}"><b>${n}</b><span>${ad}</span><small>${alt}</small></div>`;
   const z=(no,ad,sen,ideal,ok,ic)=>`<li class="${ok>=.75?'iyi':ok>=.4?'orta':'kotu'}"><details><summary><i>${no}</i><b>${ad}</b><span class="sen">${sen}</span><span class="ideal">${ideal}</span></summary><div class="pk-z-ic">${ic}</div></details></li>`;
   const tani=j=>esc(V.TANI[j]?.ad||'yok'),sirala=l=>l.length?l.map(x=>esc(tAd(x))).join(' → '):'yok',pkKid=kavramBul(s.patoloji.olasi,b);
   return kart(`Değerlendirme: ${esc(s.patoloji.olasi)}`,`<div class="pk-karne"><div class="pk-damga buyuk ${R.kritik?'kotu':R.toplam>=70?'iyi':'orta'}"><b>${R.toplam}</b><small>${R.kritik?'GÜVENLİK İHLALİ':ROZET(R.toplam)}</small></div>
    <div class="pk-olculer">${halka('Güvenlik',R.g,'g','bayrak taraması, karar, zararlı test')}${halka('Verimlilik',R.v,'v','soru değeri, gereksiz test, sıra')}${halka('Muhakeme',R.m,'m','lokalizasyon, tanı, yorum, not, plan')}</div></div>
    ${pkKid?`<p class="pk-kv-bag"><button type="button" class="cip kvp-test-cip" data-kavram="${pkKid}">◧ ${esc(s.patoloji.olasi)} — görselli patoloji kartını aç</button></p>`:''}
    <p class="pk-aciklama">Toplam = Güvenlik × 0,40 + Verimlilik × 0,25 + Muhakeme × 0,35${R.ip?` − ${Math.min(15,3*R.ip)} (ipucu)`:''}${R.kritik?'. Sevk gereken hastada riskli test uygulandı: toplam 49 ile sınırlandı':''}. ${S.kip==='sinav'?'Sınav kipi':'Rehberli kip'}${S.xp?` · +${S.xp} XP`:''}</p>
    <p class="pk-oyku"><b>Öykünün tamamı:</b> ${esc(s.hasta.oyku)}</p>
    <h2 class="pk-alt">Anamnezin özü: beş parmak, beş soru</h2>${elKutu(p.anamnez,S.an)}${besHtml(b,s,p)}<p><a class="pk-mini" href="#/anamnez/vaka/${b}/${id}">Bu vakanın anamnezini çalış</a></p>
    <h2 class="pk-alt">Akıl yürütme zinciri: sen ve ideal yol</h2><ol class="pk-zincir">
    ${z(1,'Şikâyet',`${S.an.length} soru · ${S.bayrak.karar==='devam'?'devam':'sevk'}`,`${p.anamnez.filter(a=>a.d==='kilit').length} kilit soru · ${p.bayrak.karar==='devam'?'devam':'sevk'}`,(R.vAn+R.bSor+R.kararOk)/3,`<p class="pk-neden">Öyküde ayırt ettiren: ${s.sikayet.ipucu.map(esc).join(' · ')}</p>`+GB.anamnez(V,S)+GB.bayrak(V,S))}
    ${z(2,'Lokalizasyon',S.lok.map(a=>esc(YER[a][2])).join(', '),hedefler(V).map(h=>esc(yerAdi(h))).join(', '),R.mLok,GB.lok(V,S))}
    ${z(3,'Patoloji',`${tani(S.on)} → ${tani(S.kesin)}`,tani(0),(R.onOk+R.kesOk)/2,GB.tani(V,S,S.kesin,'Kesin kanın')+GB.ayirici(V))}
    ${z(4,'Test seçimi',S.sevk?'test yok, sevk':sirala(S.sec),p.bayrak.karar==='sevk'&&!R.yap.length?'test yok, sevk':sirala(R.yap),R.zararli.length?0:(R.mKap+R.vSira)/2,GB.secim(V,S))}
    ${z(5,'Testin mantığı',`${R.dogru.length} yerinde · ${R.gereksiz.length} gereksiz · ${R.zararli.length} zararlı`,'her test bir yapıyı sınar',R.zararli.length?0:R.mKap,GB.sonuclar(V))}
    ${z(6,'Yorum',esc(p.karar.secenek[S.yorum]?.m||'yok'),esc(p.karar.secenek.find(x=>x.d).m),+R.yorOk,GB.yorum(V,S))}
    ${z(7,'Not ve plan',`${R.notVar.filter(Boolean).length}/${R.notVar.length} öğe · ${S.plan.length} plan adımı`,`${R.notVar.length} öğe · ${p.plan.filter(x=>x.d).length} plan adımı`,(R.mNot+R.mPlan)/2,GB.not(V,S,R)+GB.plan(V,S))}</ol>
    ${s.ipucu?`<p class="pk-tipp">${zenginMetin(s.ipucu,{bolge:b})}</p>`:''}`,
    `<button class="pk-dugme ana" data-tekrar data-k="tekrar">↺ Tekrar</button><a class="pk-dugme" data-siradaki href="#/poliklinik/${b}">Sıradaki hasta →</a><a class="pk-dugme" href="#/senaryo/${b}/${i+1}">Senaryo sayfasını aç</a><a class="pk-dugme" href="#/poliklinik/${b}">Bekleme salonu</a>`)}};

 // ---- çizim döngüsü ----
 function ciz({odak,bas}={}){const onceki=document.activeElement?.dataset?.k;sakla();rayCiz();mentorCiz();dosyaCiz();sahne.dataset.durak=dk();girAnim=!!bas;const hk=bas?0:$('.pk-harita-kap',sahne)?.scrollLeft;sahne.innerHTML=CIZ[dk()]();girAnim=false;if(hk)$('.pk-harita-kap',sahne)?.scrollTo(hk,0);
  const e=bas?$('h1',sahne):$$('[data-k]',sahne).find(x=>x.dataset.k===(odak||onceki)&&!x.disabled);e?.focus({preventScroll:!bas});if(bas)(is||document.scrollingElement).scrollTop=0;
  (async()=>{for(const el of $$('[data-yaz]',sahne)){const m=el.dataset.metin,a=dk()+el.dataset.yaz;if(yazilan.has(a)||S.dur<S.enIleri){el.textContent=m;continue}yazilan.add(a);await yaz(el,m,el.dataset.yaz==='soz'?40:60);if(!canli)return}})()}
 const git=i=>{ses.sus();S.dur=i;S.enIleri=Math.max(S.enIleri,i);if(DURAK[i][0]==='sonuc')bitir();ciz({bas:true})};
 function bitir(){if(S.ok.sonuc)return;S.ok.sonuc=1;const R=puanla(V,S),poli=D().poli,es=poli[V.key];S.xp=odul('poli:'+V.key,20)+(R.toplam>=85?odul('poli-usta:'+V.key,15):0);
  if(!es||R.toplam>=es.puan)poli[V.key]={puan:R.toplam,kip:S.kip,z:Date.now(),g:R.g,v:R.v,m:R.m};else es.z=Date.now();kaydet();try{sessionStorage.removeItem(DEPO)}catch{}}
 async function dinle(ilk){const el=$('[data-yaz=soz]',sahne),r=await ses.soyle(s.sikayet.soz,s.hasta,V.ses);if(!canli)return ses.sus();if(r.iptal)return 40;sesDurum=r.tur?`Ses: ${r.tur}`:'Bu tarayıcıda Türkçe ses yok: yalnız metin';const d=$('[data-sesdurum]',sahne);if(d)d.textContent=sesDurum;return r.sure?s.sikayet.soz.length/r.sure:40}
 const konus=m=>{if(sesAcik())ses.soyle(m,s.hasta,null)};

 // ---- olaylar ----
 // Harita dokunma hedefi: 56 nokta küçük ve sık. Basılan yere ekranda en yakın nokta (≤ YARICAP px) seçilir; komşular arasında en yakını kazanır.
 // Görünüm değişmez. Klavye yolu (tus → yapay click) e.isTrusted olmadığı için hedef öğeyi aynen kullanır.
 const yakinYer=e=>{const svg=e.target.closest?.('.pk-harita');if(!svg||S.ok.lok||!(e.clientX||e.clientY))return null;const m=svg.getScreenCTM();if(!m||!m.a)return null;
  const x=(e.clientX-m.e)/m.a,y=(e.clientY-m.f)/m.d;let en=null,ed=YARICAP/m.a;for(const [ad,[a,c]] of Object.entries(YER)){const u=Math.hypot(a-x,c-y);if(u<ed){ed=u;en=ad}}return en&&$(`[data-yer="${en}"]`,svg)};
 const tik=async e=>{let t=e.target.closest('button,a,[role=button]');if(e.isTrusted&&(!t||t.dataset.yer))t=yakinYer(e)||t;if(!t||!k.contains(t)||t.disabled||t.getAttribute('aria-disabled')==='true')return;const d=t.dataset,key=dk();
  if(d.git!==undefined)return git(+d.git);
  if(d.bastan!==undefined||d.tekrar!==undefined){ses.sus();try{sessionStorage.removeItem(DEPO)}catch{}S=yeniS(V,kipAl());yazilan.clear();return ciz({bas:true})}
  if(d.sesayar!==undefined){D().ayar.poliSes=!sesAcik();kaydet(true);t.setAttribute('aria-pressed',sesAcik());if(!sesAcik())ses.sus();return}
  if(d.ipucu!==undefined){S.ip[key]=1;sakla();return mentorCiz()}
  if(d.siradaki!==undefined){e.preventDefault();const poli=D().poli,l=SEN.filter(x=>P[x.id]&&x.id!==id).map(x=>x.id),yeni=l.filter(x=>!poli[`${b}/${x}`]);location.hash=`#/poliklinik/${b}`+(l.length?'/'+karis(yeni.length?yeni:l)[0]:'');return}
  if(d.ileri!==undefined)return git(S.dur+1);
  if(d.al!==undefined){S.ok.karsila=1;S.kip=kipAl();const cps=dinle();sakla();rayCiz();mentorCiz();dosyaCiz();girAnim=true;sahne.innerHTML=CIZ.karsila();girAnim=false;const el=$('[data-yaz=soz]',sahne);yazilan.add('karsilasoz');$('[data-k=ileri]',sahne)?.focus();yaz(el,s.sikayet.soz,await new Promise(r=>{clearTimeout(sozZ);sozZ=setTimeout(r,1200,40);cps.then(v=>{clearTimeout(sozZ);r(v||40)})}));return}
  if(d.dinle!==undefined)return dinle();
  if(d.sor!==undefined){S.an.push(+d.sor);konus(p.anamnez[+d.sor].y);return ciz({odak:S.an.length>=HAK?'ileri':undefined})}
  if(d.mekanizma){S.mek=d.mekanizma;return ciz({odak:'ileri'})}
  if(d.anbitir!==undefined){ses.sus();S.ok.anamnez=1;return rehber()?ciz({odak:'ileri'}):git(S.dur+1)}
  if(d.sec){const v=isNaN(d.d)?d.d:+d.d;if(d.sec==='bkarar')S.bayrak={karar:v,acil:v==='devam'?'yok':null};else if(d.sec==='bacil')S.bayrak.acil=v;else if(d.sec==='plan')S.plan=S.plan.includes(v)?S.plan.filter(x=>x!==v):[...S.plan,v];else S[d.sec]=v;return ciz()}
  if(d.yer){if(S.ok.lok)return;S.lok=S.lok.includes(d.yer)?S.lok.filter(x=>x!==d.yer):S.lok.length<5?[...S.lok,d.yer]:(bildir('En çok 5 nokta işaretlenir.'),S.lok);return ciz({odak:'yer:'+d.yer})}
  if(d.yercikar){S.lok=S.lok.filter(x=>x!==d.yercikar);return ciz({odak:'ileri'})}
  if(d.ekle){S.sec=S.sec.includes(d.ekle)?S.sec.filter(x=>x!==d.ekle):[...S.sec,d.ekle];return ciz({odak:'ekle:'+d.ekle})}
  if(d.tasi){const i=+d.i,j=i+ +d.tasi,x=S.sec[i];[S.sec[i],S.sec[j]]=[S.sec[j],S.sec[i]];return ciz({odak:(j===0?'as:':j===S.sec.length-1?'yu:':d.tasi<0?'yu:':'as:')+x})}
  if(d.sevk!==undefined){S.sevk=!S.sevk;return ciz()}
  if(d.adim){S.adim+=+d.adim;return ciz({odak:T[S.sec[S.uy]].adim[S.adim+ +d.adim]?undefined:d.adim>0?'ileri':'adim+'})}
  if(d.oku!==undefined){S.acik[S.uy]=1;return ciz({odak:'ileri'})}
  if(d.sonraki!==undefined){S.acik[S.uy]=1;S.uy++;S.adim=0;return ciz({bas:true})}
  if(d.iskelet!==undefined){const a=$('#pk-not',sahne);a.value=(a.value?a.value+'\n':'')+'Yakınma: \nBakı / palpasyon: \nTestler: \nÖn tanı: \nPlan: ';S.not=a.value;sakla();a.focus();return notGuncelle()}
  if(d.kilit){if(d.kilit==='uygula')S.acik[S.uy]=1;if(d.kilit==='ontani')S.kesin=S.on;if(d.kilit==='secim'&&S.sevk)S.sec=[];S.ok[d.kilit]=1;
   return rehber()&&d.kilit!=='uygula'||d.kilit==='lok'?ciz({odak:'ileri'}):git(S.dur+1)}};
 const notGuncelle=()=>{const R=puanla(V,S),l=$('[data-kontrol]',sahne);if(l)[...l.children].forEach((li,i)=>{li.className=R.notVar[i]?'var':'yok';li.textContent=`${R.notVar[i]?'✓':'○'} ${p.notAnahtar[i].e}`})};
 const girdi=e=>{if(e.target.id==='pk-not'){S.not=e.target.value;sakla();notGuncelle()}};
 const yerAd=e=>{const svg=e.target.closest?.('.pk-harita'),g=e.type==='pointermove'?yakinYer(e):e.target.closest?.('[data-yer]'),el=$('[data-yerad]',sahne);
  if(e.type==='pointermove'){if(!svg)return;const o=$('.pk-n.yakin',svg);if(o!==g){o?.classList.remove('yakin');g?.classList.add('yakin');svg.classList.toggle('pk-isaret',!!g)}}
  if(g&&el&&!S.ok.lok)el.textContent=g.getAttribute('aria-label')};
 const yerCik=e=>{if(e.target.classList?.contains('pk-harita')){$('.pk-n.yakin',e.target)?.classList.remove('yakin');e.target.classList.remove('pk-isaret')}};
 const tus=e=>{const g=e.target.closest?.('[data-yer]');if(!g)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();return g.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
  const yon={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(!yon)return;e.preventDefault();const [x,y]=YER[g.dataset.yer];let en=null,ed=1e9;
  for(const [ad,[a,c]] of Object.entries(YER)){const dx=a-x,dy=c-y,ileri=dx*yon[0]+dy*yon[1],yan=Math.abs(dx*yon[1]-dy*yon[0]);if(ileri<=.5)continue;const m=ileri+yan*2.2;if(m<ed){ed=m;en=ad}}
  if(en){const h=$(`[data-yer="${en}"]`,sahne);$$('[data-yer]',sahne).forEach(n=>n.tabIndex=-1);h.tabIndex=0;h.focus()}};
 k.addEventListener('click',tik);k.addEventListener('input',girdi);k.addEventListener('pointermove',yerAd);k.addEventListener('pointerleave',yerCik,true);k.addEventListener('focusin',yerAd);k.addEventListener('keydown',tus);
 ciz({bas:true});if(surdu)bildir('Görüşme kaldığın yerden sürüyor.');
 return()=>{canli=false;clearTimeout(sozZ);ses.sus();k.removeEventListener('click',tik);k.removeEventListener('input',girdi);k.removeEventListener('pointermove',yerAd);k.removeEventListener('pointerleave',yerCik,true);k.removeEventListener('focusin',yerAd);k.removeEventListener('keydown',tus)}}

export async function poliklinik(k,b,id){cssYukle('css/poliklinik.css','css/anamnez.css');D().poli??={};
 if(b&&!BOLGELER.includes(b)){k.innerHTML='<div class="pk"><h1>Böyle bir poliklinik yok</h1><a class="pk-dugme ana" href="#/poliklinik">Polikliniğe dön</a></div>';return}
 return id?gorusme(k,b,id):lobi(k,b)}
