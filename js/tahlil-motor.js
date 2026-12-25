// Lab masası motoru: saf işlevler (DOM yok; tests/tahlil.test.mjs ile sınanır).
// ayristir(metin) → {id:değer};  durum(p,v,cins) → yön/derece/kritik;  yorumla(g,bağlam) → bulgular + örüntüler + eksikler + asit-baz.
import {PARAM,ISARET} from '../data/tahlil.js';

export const P=Object.fromEntries(PARAM.map(p=>[p.id,p]));
const sade=s=>String(s).toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[₂]/g,'2').replace(/[₃]/g,'3').replace(/[⁻]/g,'');
// p.carp: {takma ad: çarpan}. Başka bir büyüklüğün adıyla yazılan değer parametrenin birimine çevrilir (bun × 2,14 = üre).
const ESAD=PARAM.flatMap(p=>[...[p.id,...(p.es||[])].map(a=>[sade(a),p.id,1]),...Object.entries(p.carp||{}).map(([a,c])=>[sade(a),p.id,c])]).sort((a,b)=>b[0].length-a[0].length);
const harf=c=>!!c&&/[a-z]/.test(c),alnum=c=>!!c&&/[a-z0-9]/.test(c);
// Sonucu 1000'i aşabilen tam sayılı parametreler: "4.200" ve "4,200" binlik yazımdır (CK 4200), ondalık değil. Yazım denetimidir, klinik eşik değildir.
const BINLIK=new Set(['ck','fer','ld','b12','alt','ast','alp','ggt','plt','glu','pth']);
/** Tek sayıyı okur: virgül ondalıktır; eksi ve sıfırdan küçük değer kabul edilmez (laboratuvar sonucu negatif olmaz). Okunamazsa null. */
export function sayiOku(v,id){const t=String(v??'').trim().replace(/\s+/g,'');if(!/^\d+(?:[.,]\d+)*$/.test(t))return null;
 const n=BINLIK.has(id)&&/^\d{1,3}(?:[.,]\d{3})+$/.test(t)?+t.replace(/[.,]/g,''):/^\d+(?:[.,]\d+)?$/.test(t)?+t.replace(',','.'):NaN;return Number.isFinite(n)?n:null}
const BIRIM=/^(?:mmol|meq|mosm|mmhg|mg|ng|pg|mcg|ug|g|miu|iu|u|fl|mm)(?:\/[a-z0-9.,]+)*/;

// "na 130, k: 3,1 cl=98" → {na:130,k:3.1,cl:98}. İyon eki (k+), bitişik birim (130mmol/L) ve ayraç olarak tire (na-130) okunur.
// kalan: ardından sayı gelen ama tanınmayan yazımlar ("co2 24"); arayüz bunları kutuda bırakır, sessizce atmaz.
export function ayristirTam(metin){const s=sade(metin),g={},kalan=[];let i=0;const SAYI=/^[+]?[\s:=\-]*(\d+(?:[.,]\d+)*)/;
 while(i<s.length){if(alnum(s[i-1])||!harf(s[i])){i++;continue}let es=null;
  for(const[a,id,c]of ESAD){if(!s.startsWith(a,i)||harf(s[i+a.length]))continue;const m=SAYI.exec(s.slice(i+a.length));if(!m)continue;let son=i+a.length+m[0].length;const b=BIRIM.exec(s.slice(son));if(b)son+=b[0].length;if(alnum(s[son]))continue;const v=sayiOku(m[1],id);if(v==null)continue;es=[id,c===1?v:Math.round(v*c*100)/100,son];break}
  if(es){g[es[0]]=es[1];i=es[2]}else{const b=i;while(alnum(s[i]))i++;const m=SAYI.exec(s.slice(i));if(m){kalan.push(s.slice(b,i)+' '+m[1]);i+=m[0].length}}}
 return{g,kalan}}
export const ayristir=metin=>ayristirTam(metin).g;

export const aralik=(p,cins='E')=>Array.isArray(p.ref)?p.ref:p.ref[cins]||p.ref.E;
export const bicim=(v,ond=1)=>(Math.round(v*10**ond)/10**ond).toLocaleString('tr',{maximumFractionDigits:ond});

export function durum(p,v,cins='E'){const[lo,hi]=aralik(p,cins),alt=p.dusuk?.sinirda?Math.max(lo,p.dusuk.sinirda):lo,yon=v<alt?-1:v>hi?1:0;
 const taraf=yon<0?p.dusuk:yon>0?p.yuksek:null;let derece='',agir=0;
 if(taraf?.derece){const x=taraf.kat?v/hi:v;taraf.derece.forEach((d,i)=>{if(i===0||(yon<0?x<d[0]:x>=d[0])){derece=d[1];agir=i}});
  // Aralığın altında ama ilk derece sınırına inmemiş (glukoz 70–73): derece adı verilmez
  if(yon<0&&x>=taraf.derece[0][0]){derece='sınırda';agir=0}}
 // Üst sınırda eşitlik de kritiktir (potasyum 6,5 = "ağır (≥6,5)")
 const k=p.kritik,kritik=!!k&&((k[0]!=null&&v<k[0])||(k[1]!=null&&v>=k[1]));
 return{yon,taraf,derece,agir,kritik,lo,hi}}

// ---- türetilmiş değerler ----
const var_=(g,...l)=>l.every(i=>Number.isFinite(g[i]));
// Albumin kutusu g/L bekler. 10'un altı büyük olasılıkla g/dL yazılmıştır (3,5 g/dL = 35 g/L): giriş denetimidir, klinik eşik değildir.
// Bu durumda kalsiyum ve anyon açığı albumine göre DÜZELTİLMEZ (yanlış birim yalancı hiperkalsemi üretir).
export const ALB_ALT=10;
export const albVar=g=>var_(g,'alb')&&g.alb>=ALB_ALT;
export const etkinOzm=g=>2*g.na+g.glu/18;                      // tonisite: üre hücre zarını geçer, etkin ozmolariteye katılmaz
export const duzCa=g=>g.ca+0.8*(4-g.alb/10);
export const ozmolarite=g=>2*g.na+g.glu/18+g.ure/6;           // üre mg/dL: BUN = üre/2,14 → BUN/2,8 ≈ üre/6
export const duzNa=g=>g.na+1.6*(g.glu-100)/100;
export const bunKre=g=>(g.ure/2.14)/g.kre;
export const anyonAcigi=g=>g.na-g.cl-g.hco3;
export const duzAG=g=>anyonAcigi(g)+2.5*(4-g.alb/10);

// ---- birlikte okuma kuralları ----
// tetik(g,d): kural bu girdilerle ilgili mi?  gerek: yorum için şart olan girdiler.  eksik: şart yokken gösterilecek "bunu da girersen" cümlesi.
// yap(g,d,b) → {ton,baslik,metin:[...],iste:[[id,neden]...]} ya da null.  ton: acil | uyari | bilgi
const KURAL=[
 {id:'ornek',tetik:(g,d,b)=>b.isaret.size>0,gerek:[],yap(g,d,b){const m=[];
   if(b.isaret.has('hemoliz')){const e=['k','ld','ast','p','mg'].filter(i=>d[i]?.yon>0).map(i=>P[i].ad);m.push(e.length?`Hemoliz işareti var: ${e.join(', ')} yüksekliği örnekten kaynaklanabilir. Karar değiştirecekse yeni örnekle doğrula.`:'Hemoliz işareti var: potasyum, LD, AST, fosfor ve magnezyum olduğundan yüksek ölçülmüş olabilir.')}
   if(b.isaret.has('lipemi'))m.push(d.na?.yon<0?'Lipemi işareti var: hiponatremi yalancı olabilir. Ölçülen ozmolarite ya da kan gazı cihazındaki (doğrudan elektrot) sodyum ile doğrula.':'Lipemi işareti var: sodyum yalancı düşük, hemoglobin ve MCHC yalancı yüksek ölçülebilir.');
   if(b.isaret.has('ikter'))m.push('İkterus işareti var: kreatinin ve bazı enzimatik ölçümler etkilenebilir.');
   return{ton:'uyari',baslik:'Önce örnek güvenilir mi?',metin:m}}},
 {id:'albbirim',tetik:g=>var_(g,'alb')&&!albVar(g),gerek:[],yap:g=>({ton:'uyari',baslik:'Albumin g/L olarak mı girildi?',metin:[`Albumin ${bicim(g.alb,1)}: bu kutu g/L bekler. Sonuç g/dL ise 10 ile çarpıp gir (3,5 g/dL = 35 g/L).`,'Doğrulanana kadar kalsiyum ve anyon açığı albumine göre düzeltilmedi.']})},
 {id:'duzca',tetik:(g,d)=>var_(g,'ca')&&(!var_(g,'alb')||albVar(g))&&(d.ca.yon!==0||d.alb?.yon<0),gerek:['ca','alb'],eksik:'Albumin girersen kalsiyumu albumine göre düzeltirim: düşük albuminde total kalsiyum olduğundan düşük görünür.',
  yap(g){const c=duzCa(g),s=c<8.8?'düşük':c>10.6?'yüksek':'normal aralıkta';return{ton:c>=14||c<7?'acil':c<8.8||c>10.6?'uyari':'bilgi',baslik:`Düzeltilmiş kalsiyum ${bicim(c,2)} mg/dL: ${s}`,
   metin:[`Total kalsiyum ${bicim(g.ca,2)}, albumin ${bicim(g.alb,1)} g/L. Albumin 40 g/L’nin altındaki her 10 g/L için 0,8 mg/dL eklenir.`,g.ca<8.8&&c>=8.8?'Görünen hipokalsemi albumin düşüklüğüne bağlı: gerçek hipokalsemi yok.':c>10.6&&g.ca<=10.6?'Total kalsiyum normal görünse de düzeltilince yüksek: hiperkalsemi gizlenmiş.':'','Asit-baz bozukluğu, böbrek yetersizliği ve ağır hastalıkta formül yanıltır; kuşkuda iyonize kalsiyum iste.'].filter(Boolean),
   hesap:[['Düzeltilmiş kalsiyum',bicim(c,2)+' mg/dL']]}}},
 {id:'capth',tetik:(g,d)=>var_(g,'ca')&&(d.ca.yon!==0||(albVar(g)&&(duzCa(g)>10.6||duzCa(g)<8.8))),gerek:['ca','pth'],eksik:'PTH girersen kalsiyum bozukluğunun paratiroide bağlı olup olmadığını ayırırım; ayrımın tamamı buna dayanır.',
  yap(g,d){const c=albVar(g)?duzCa(g):g.ca,m=[],iste=[];let b,ton='uyari';
   if(c>10.6){if(g.pth>65){b='Yüksek kalsiyum + yüksek PTH: primer hiperparatiroidi ile uyumlu';m.push('Tiyazid ve lityum da aynı tabloyu yapar. Ailesel hipokalsiürik hiperkalsemiyi ayırmak için 24 saatlik idrar kalsiyumu gerekir.')}
     else if(g.pth>=20){b='Yüksek kalsiyum + baskılanmamış PTH: yine paratiroide bağlı';m.push('Kalsiyum yüksekken PTH’nin “normal” olması uygunsuzdur; sağlıklı paratiroid baskılanırdı.')}
     else{b='Yüksek kalsiyum + baskılı PTH: paratiroid dışı neden';m.push('Sırayla düşün: malignite (PTHrP, kemik metastazı, miyelom), immobilizasyon, D vitamini fazlalığı, granülomatöz hastalık, tirotoksikoz.','FTR: omurilik yaralanmasından haftalar-aylar sonra, özellikle genç erkekte bu tablo immobilizasyon hiperkalsemisidir.')}
     if(var_(g,'p'))m.push(d.p.yon<0?'Fosfor düşük: PTH ya da PTHrP etkisini destekler.':d.p.yon>0?'Fosfor yüksek: D vitamini fazlalığı, böbrek yetersizliği ya da kemik yıkımı lehine.':'');else iste.push(['p','PTH etkisini (düşük fosfor) D vitamini fazlalığından (yüksek fosfor) ayırır'])}
   else if(c<8.8){if(g.pth>65){b='Düşük kalsiyum + yüksek PTH: ikincil hiperparatiroidi';m.push('Paratiroid doğru yanıt veriyor; sorun kalsiyumun kaynağında: D vitamini eksikliği, malabsorbsiyon, böbrek yetersizliği, denosumab/bifosfonat sonrası.');if(var_(g,'p'))m.push(d.p.yon>0?'Fosfor yüksek: böbrek yetersizliği lehine.':d.p.yon<0?'Fosfor düşük: D vitamini eksikliği/osteomalazi lehine.':'')}
     else{b='Düşük kalsiyum + yükselmemiş PTH: paratiroid yanıt vermiyor';m.push('Hipoparatiroidi (boyun cerrahisi sonrası) ya da hipomagnezemi. Magnezyum düşükse PTH salınamaz.');if(!var_(g,'mg'))iste.push(['mg','hipomagnezemi PTH salınımını durdurur'])}}
   else{b='Kalsiyum (düzeltilmiş) normal aralıkta';m.push(g.pth>65?'PTH yüksek, kalsiyum normal: en sık D vitamini eksikliğine bağlı ikincil hiperparatiroidi; nadiren normokalsemik primer hiperparatiroidi.':'PTH ile birlikte uyumlu.');ton='bilgi'}
   return{ton,baslik:b,metin:m.filter(Boolean),iste}}},
 {id:'naozm',tetik:(g,d)=>var_(g,'na')&&d.na.yon!==0,gerek:['na','glu'],eksik:'Glukoz girersen etkin ozmolariteyi hesaplar, hiponatreminin gerçek (hipotonik) olup olmadığını ve glukoza göre düzeltilmiş sodyumu söylerim. Üre eklenirse toplam ozmolariteyi de gösteririm.',
  // Sınıflama ETKİN ozmolarite ile yapılır: üre toplamı yükseltir ama suyu hücreden çekmez; üremik hastada toplamla sınıflamak gerçek hiponatremiyi gizler.
  yap(g,d){const o=etkinOzm(g),m=[`Etkin ozmolarite ${bicim(o,0)} mOsm/kg (2×Na + glukoz/18). Sınıflama bununla yapılır: üre hücre zarını geçtiği için suyu yerinden oynatmaz.`],iste=[],hs=[['Etkin ozmolarite',bicim(o,0)+' mOsm/kg']];let b,ton='uyari';
   if(var_(g,'ure')){const t=ozmolarite(g);hs.push(['Hesaplanan toplam ozmolarite',bicim(t,0)+' mOsm/kg']);m.push(`Toplam hesaplanan ozmolarite ${bicim(t,0)} mOsm/kg (+ üre/6); ölçülen ozmolariteyle karşılaştırmak içindir.`)}
   if(d.na.yon<0){if(g.glu>200){const n=duzNa(g);hs.push(['Glukoza göre düzeltilmiş Na',bicim(n,0)+' mmol/L']);m.push(`Glukoz ${bicim(g.glu,0)}: düzeltilmiş sodyum ${bicim(n,0)} mmol/L (100’ün üstündeki her 100 mg/dL için +1,6; çok yüksek glukozda +2,4 önerilir).`)}
     if(o>295){b='Hipertonik hiponatremi: su hücreden dışarı çekilmiş';m.push('Neden çoğu kez hiperglisemidir (ya da mannitol). Sodyumun kendisi tedavi hedefi değildir.')}
     else if(o>=275){b='Ozmolarite normal: yalancı hiponatremi olabilir';m.push('Belirgin lipemi ya da paraproteinemi dolaylı elektrot yöntemini yanıltır. Ölçülen ozmolarite ya da kan gazı cihazının sodyumu ile doğrula.')}
     else{b='Hipotonik (gerçek) hiponatremi';m.push('Sonraki adım idrardadır: idrar ozmolaritesi 100’ün altındaysa su fazlası (polidipsi, az çözünen alımı). Üstündeyse ADH etkin: idrar sodyumu 30’un altında hacim azlığı ya da kalp/karaciğer yetersizliği; üstünde SIADH, tiyazid, tuz kaybı, adrenal yetersizlik.','Hacim durumu muayenesi sınıflamanın yarısıdır.');
      if(var_(g,'ua'))m.push(g.ua<4?'Ürik asit 4 mg/dL’nin altında: SIADH (ya da serebral tuz kaybı) lehine.':'Ürik asit düşük değil: hacim azlığı lehine.');else iste.push(['ua','4 mg/dL’nin altı SIADH lehinedir']);
      if(!var_(g,'k'))iste.push(['k','hiponatremi + hiperkalemi adrenal yetersizliği düşündürür']);if(!var_(g,'tsh'))iste.push(['tsh','hipotiroidi dışlanmadan SIADH denmez'])}}
   else{b='Hipernatremi: su açığı';m.push(g.glu>250?'Glukoz yüksek: ozmotik diürez su kaybettiriyor.':'İdrar ozmolaritesi yol gösterir: yüksekse böbrek dışı kayıp ya da az alım; düşükse diyabetes insipidus.')}
   return{ton,baslik:b,metin:m,iste,hesap:hs}}},
 {id:'nak',tetik:(g,d)=>d.na?.yon<0&&d.k?.yon>0,gerek:[],yap:()=>({ton:'uyari',baslik:'Hiponatremi + hiperkalemi birlikte',metin:['Bu ikili adrenal yetersizliği akla getirmeli (özellikle steroid yeni kesildiyse ya da hipotansiyon varsa). Diğer nedenler: böbrek yetersizliği, ACE inhibitörü/ARB + spironolakton, trimetoprim.'],iste:[['kre','böbrek yetersizliğini ayırır'],['glu','adrenal yetersizlikte düşük olabilir']]})},
 {id:'nacl',tetik:(g,d)=>(var_(g,'na')||var_(g,'cl'))&&!var_(g,'ph','pco2','hco3')&&[d.na,d.cl,d.k].some(x=>x&&x.yon!==0),gerek:['na','cl'],eksik:'Sodyum ve klor birlikte girilirse Na − Cl farkından, kan gazı olmadan da asit-baz durumu hakkında ipucu veririm.',
  yap(g){const f=g.na-g.cl,m=[`Na − Cl = ${bicim(f,0)} mmol/L (olağan yaklaşık 34–38).`];let b,ton='bilgi';
   if(f<32){b='Klor sodyuma göre fazla: asidoz ipucu';ton='uyari';m.push('Anyon açığı normal (hiperkloremik) metabolik asidoz ya da süreğen solunumsal alkalozun böbrek kompanzasyonu olası. İshal/laksatif, bol serum fizyolojik, renal tübüler asidoz, topiramat/asetazolamid, bağırsak segmentli idrar diversiyonu.')}
   else if(f>40){b='Klor sodyuma göre az: alkaloz ipucu';ton='uyari';m.push('Metabolik alkaloz (kusma, diüretik, hipokalemi) ya da süreğen CO₂ retansiyonunun böbrek kompanzasyonu olası. Nöromüsküler hastada ikincisi gece hipoventilasyonunun dolaylı işareti olabilir.')}
   else{b='Na − Cl farkı olağan';m.push('Belirgin hiperkloremik asidoz ya da hipokloremik alkaloz ipucu yok. Anyon açığı yüksek asidozu dışlamaz.')}
   m.push('Bu bir yatak başı ipucudur; kan gazının yerini tutmaz.');
   return{ton,baslik:b,metin:m,iste:[['hco3','bikarbonat (ya da total CO₂) ile anyon açığını hesaplarım'],['ph','pH + pCO₂ + HCO₃ ile tam asit-baz okuması yaparım']],hesap:[['Na − Cl',bicim(f,0)+' mmol/L']]}}},
 {id:'urekre',tetik:(g,d)=>d.ure?.yon>0||d.kre?.yon>0,gerek:['ure','kre'],eksik:'Üre ve kreatinin birlikte girilirse oranından prerenal/renal ayrımı için ipucu veririm.',
  yap(g,d){const o=bunKre(g),m=[`BUN/kreatinin = ${bicim(o,0)} (BUN = üre/2,14).`];let b;
   if(o>20){b='Üre kreatinine göre orantısız yüksek';m.push('Prerenal neden (hacim azlığı, kalp yetersizliği), üst sindirim sistemi kanaması, kortikosteroid ya da katabolik durum lehine.',d.kre.yon<=0?'Kreatinin normalken üre yüksekliği: kas kütlesi az hastada gerçek böbrek işlevi kreatininin gösterdiğinden kötü olabilir.':'')}
   else if(o<10){b='Kreatinin üreye göre orantısız yüksek';m.push('İntrinsik böbrek hasarı, rabdomiyoliz, az protein alımı ya da karaciğer yetersizliği lehine.')}
   else{b='Üre/kreatinin oranı olağan';m.push('Oran yol göstermiyor: intrinsik böbrek hastalığı ya da postrenal neden olabilir. Nörojen mesanede rezidü idrara bak.')}
   return{ton:'uyari',baslik:b,metin:m.filter(Boolean),iste:[['k','böbrek yetersizliğinde ilk tehlike'],['ck','rabdomiyolizi ayırır']].filter(([i])=>!var_(g,i)),hesap:[['BUN/kreatinin',bicim(o,0)]]}}},
 {id:'krekas',tetik:(g,d)=>d.kre?.yon<0,gerek:[],yap:(g)=>({ton:'bilgi',baslik:'Düşük kreatinin: az kas kütlesi',metin:['Kreatinin kas kütlesiyle orantılı üretilir. Sarkopeni, omurilik yaralanması, uzun yatış, ampütasyon ya da nöromüsküler hastalıkta düşük çıkar.',var_(g,'egfr')?`eGFR ${bicim(g.egfr,0)} büyük olasılıkla gerçek böbrek işlevinden yüksek. Böbrekten atılan ilaçlarda (baklofen, gabapentin, pregabalin, düşük molekül ağırlıklı heparin) dozu buna güvenerek artırma.`:'Kreatinin temelli eGFR bu hastada böbrek işlevini olduğundan iyi gösterir.','Karar değiştirecekse sistatin C temelli eGFR iste.']})},
 {id:'deritis',tetik:(g,d)=>d.ast?.yon>0||d.alt?.yon>0,gerek:['ast','alt'],eksik:'AST ve ALT birlikte girilirse oranlarından (De Ritis) nedene yönelik ipucu veririm.',
  yap(g,d){const o=g.ast/g.alt,m=[`AST/ALT = ${bicim(o,1)}.`],iste=[];let b;
   if(d.ast.yon>0&&d.alt.yon<=0){b='AST yüksek, ALT normal: karaciğer dışı kaynak olası';m.push(d.ck?.yon>0?'CK de yüksek: kaynak büyük olasılıkla kas. Karaciğer hastalığı sanma.':var_(g,'ck')?'CK normal: kas kaynağı olası değil; hemoliz (örnekte ya da damar içinde) ve alkolü düşün.':'Kas hasarı, hemoliz (örnekte ya da damar içinde) ya da alkol. Karaciğer yorumundan önce CK’ya bak.');if(!var_(g,'ck'))iste.push(['ck','yüksekse AST kastan geliyor'])}
   else if(o>=2){b='AST/ALT ≥ 2';m.push('Alkole bağlı karaciğer hasarı lehine (GGT yüksekliği destekler). Kas hasarında da oran yüksektir.');if(!var_(g,'ggt'))iste.push(['ggt','alkol lehine destek']);if(!var_(g,'ck'))iste.push(['ck','kas kaynağını dışlar'])}
   else if(o>1){b='AST/ALT 1–2 arası';m.push('Süreğen karaciğer hastalığında oranın 1’in üstüne çıkması ilerlemiş fibrozu düşündürür. Trombosit ve albumin ile birlikte değerlendir.')}
   else{b='ALT baskın yükseklik';m.push('Yağlı karaciğer, ilaç ve viral hepatit için tipik örüntü.')}
   const enY=Math.max(g.ast,g.alt);if(enY>750)m.push('15 katın üstü: iskemik hepatit, toksik hasar (parasetamol), akut viral hepatit ya da akut safra yolu tıkanması. INR ve bilirubin ile sentez işlevine bak.');
   return{ton:enY>750?'acil':'uyari',baslik:b,metin:m,iste,hesap:[['AST/ALT',bicim(o,1)]]}}},
 {id:'rfaktor',tetik:(g,d)=>d.alt?.yon>0||(d.alp?.yon>0&&d.ggt?.yon>0),gerek:['alt','alp'],eksik:'ALT ve ALP birlikte girilirse karaciğer hasarının tipini (hepatoselüler / kolestatik / karma) R değeri ile sınıflarım.',
  yap(g){const r=(g.alt/50)/(g.alp/120),t=r>=5?'hepatoselüler':r<=2?'kolestatik':'karma';return{ton:'bilgi',baslik:`Hasar tipi: ${t} (R = ${bicim(r,1)})`,metin:['R = (ALT / üst sınır) ÷ (ALP / üst sınır). 5 ve üstü hepatoselüler, 2 ve altı kolestatik, arası karma.',t==='kolestatik'?'Kolestatik örüntüde ilk inceleme karın ultrasonudur (safra yolu genişlemesi).':t==='hepatoselüler'?'Hepatoselüler örüntüde ilaç listesi, alkol ve viral seroloji öne geçer.':'Karma örüntüde ilaçlar en sık nedendir.'],hesap:[['R değeri',bicim(r,1)]]}}},
 {id:'alpggt',tetik:(g,d)=>d.alp?.yon>0,gerek:['alp','ggt'],eksik:'GGT girersen ALP yüksekliğinin kemikten mi karaciğerden mi geldiğini ayırırım.',
  yap(g,d){const m=[],iste=[];let b;if(d.ggt.yon>0){b='ALP + GGT yüksek: kaynak karaciğer/safra yolu';m.push('Kolestaz, infiltratif hastalık ya da enzim indükleyen ilaç. Bilirubin ve ultrason ile sürdür.')}
   else{b='ALP yüksek, GGT normal: kaynak kemik';m.push('Kırık iyileşmesi, Paget hastalığı, osteomalazi, kemik metastazı, hiperparatiroidi, heterotopik ossifikasyon.');
    if(var_(g,'p')&&d.p.yon<0)m.push('Fosfor düşük: osteomalazi ya da hiperparatiroidi lehine.');if(var_(g,'ca')&&d.ca.yon===0&&!(d.p?.yon<0))m.push('Kalsiyum normal: Paget hastalığı, kırık iyileşmesi ya da heterotopik ossifikasyon öne çıkar.');
    for(const[i,n]of[['ca','hiperparatiroidi ve metastazı ayırır'],['p','düşükse osteomalazi lehine'],['pth','ikincil hiperparatiroidiyi gösterir']])if(!var_(g,i))iste.push([i,n])}
   return{ton:'uyari',baslik:b,metin:m,iste}}},
 {id:'kas',tetik:(g,d)=>d.ck?.yon>0||((d.ast?.yon>0||d.ld?.yon>0)&&!var_(g,'ck')),gerek:['ck'],eksik:'CK girersen AST ya da LD yüksekliğinin kastan gelip gelmediğini ayırırım.',
  yap(g,d,b_){const kat=g.ck/d.ck.hi,m=[`CK üst sınırın ${bicim(kat,1)} katı.`],iste=[];let b='CK yüksek: kas kaynaklı enzim salınımı',ton='uyari';
   if(d.ast?.yon>0&&(d.alt?.yon<=0||g.ast>g.alt))m.push('AST yüksekliği büyük olasılıkla kastan geliyor; karaciğer hastalığı sanma.');
   if(kat>=5){const kt=[d.kre?.yon>0&&'kreatinin yüksek',d.k?.yon>0&&'potasyum yüksek',d.p?.yon>0&&'fosfor yüksek',d.ca?.yon<0&&'kalsiyum düşük'].filter(Boolean);
    if(kat>=10||kt.length){b='Rabdomiyoliz olasılığı';ton=kt.length||kat>=50?'acil':'uyari';m.push(kt.length?`Eşlik eden: ${kt.join(', ')}. Bu, kas yıkımının böbreği ve elektrolitleri etkilediğini gösterir.`:'Böbrek ve elektrolit etkilenmesi için kreatinin, potasyum, kalsiyum ve fosfora bak.','İdrar rengi (çay rengi) ve idrar çubuğunda eritrositsiz “kan” pozitifliği miyoglobini düşündürür. Sıvı tedavisi geciktirilmez.')}
    for(const[i,n]of[['kre','böbrek hasarı'],['k','hayatı tehdit eden ilk elektrolit'],['ca','erken dönemde düşer'],['p','kas yıkımıyla yükselir']])if(!var_(g,i))iste.push([i,n])}
   else m.push('5 katın altı: egzersiz, kas içi enjeksiyon, EMG, düşme, statin ve hipotiroidi en sık nedenler. Egzersizden uzak bir günde yinele.');
   if(!var_(g,'tsh'))iste.push(['tsh','hipotiroidi CK yükseltir']);
   m.push('FTR: örnek seans, EMG ya da enjeksiyon sonrası mı alındı? Statin, intratekal baklofen pompası, yeni artan spastisite ve uzun süre yerde kalma öyküsünü sor.');
   return{ton,baslik:b,metin:m,iste,hesap:[['CK / üst sınır',bicim(kat,1)+' kat']]}}},
 {id:'anemi',tetik:(g,d)=>d.hgb?.yon<0,gerek:['hgb','mcv'],eksik:'MCV girersen anemiyi tipine ayırırım (mikrositer / normositer / makrositer); ayırıcı tanı buna göre kurulur.',
  yap(g,d){const m=[],iste=[],hs=[];let b;const ek=(i,n)=>{if(!var_(g,i))iste.push([i,n])};
   if(d.mcv.yon<0){b='Mikrositer anemi';
    if(var_(g,'fer')){if(g.fer<30)m.push(`Ferritin ${bicim(g.fer,0)}: demir eksikliği anemisi. Sıradaki soru “neden?”: erkekte ve menopoz sonrası kadında sindirim sistemi kanaması dışlanır.`);else if(g.fer<100&&d.crp?.yon>0)m.push('Ferritin 30–100 arasında ve CRP yüksek: yangı ferritini yükseltir, demir eksikliği dışlanamaz. Transferrin satürasyonu iste.');else m.push('Ferritin düşük değil: talasemi taşıyıcılığı ya da süreğen hastalık anemisi öne çıkar.')}else ek('fer','düşükse demir eksikliğini tek başına gösterir');
    if(var_(g,'rbc')){const mz=g.mcv/g.rbc;hs.push(['Mentzer indeksi (MCV/RBC)',bicim(mz,1)]);m.push(`Mentzer indeksi ${bicim(mz,1)}: ${mz<13?'13’ün altı talasemi taşıyıcılığı lehine (eritrosit sayısı korunmuş).':'13’ün üstü demir eksikliği lehine.'}`)}else ek('rbc','MCV/RBC oranı talasemi taşıyıcılığını demir eksikliğinden ayırır');
    if(var_(g,'rdw'))m.push(d.rdw.yon>0?'RDW yüksek: demir eksikliği lehine.':'RDW normal: talasemi taşıyıcılığı ya da süreğen hastalık lehine.');else ek('rdw','yüksekliği demir eksikliği lehine');
    if(d.plt?.yon>0)m.push('Trombositoz eşlik ediyor: demir eksikliğinde sık görülen reaktif bulgu.')}
   else if(d.mcv.yon>0){b='Makrositer anemi';
    if(var_(g,'b12'))m.push(g.b12<200?`B12 ${bicim(g.b12,0)}: B12 eksikliği. Nörolojik muayene yap (titreşim, pozisyon duyusu, Romberg); folat tek başına verilirse nörolojik tablo ilerleyebilir.`:g.b12<300?'B12 sınırda (200–300): homosistein ya da metilmalonik asit ile doğrula.':'B12 düşük değil: folat, alkol, karaciğer hastalığı, hipotiroidi, ilaç (metotreksat, hidroksiüre) ve miyelodisplaziyi düşün.');else ek('b12','en sık tedavi edilebilir neden');
    ek('tsh','hipotiroidi makrositoz yapar');ek('ggt','alkol ve karaciğer hastalığı');
    if(d.ld?.yon>0)m.push('LD yüksek: megaloblastik anemide kemik iliği içi yıkımla ya da hemolizle uyumlu.')}
   else{b='Normositer anemi';m.push('Süreğen hastalık/yangı anemisi, böbrek yetersizliği, akut kanama, erken ya da karışık eksiklik ve kemik iliği hastalığı.');
    if(var_(g,'crp'))m.push(d.crp.yon>0?'CRP yüksek: yangı anemisi olası.':'CRP normal: yangı anemisi daha az olası.');else ek('crp','yangı anemisini destekler');
    if(var_(g,'kre'))m.push(d.kre.yon>0?'Kreatinin yüksek: böbrek kaynaklı anemi olası.':'');else ek('kre','böbrek yetersizliği anemisi');
    if(d.rdw?.yon>0)m.push('RDW yüksek: karışık eksiklik (demir + B12/folat) normal MCV arkasına saklanabilir.');
    ek('fer','erken demir eksikliği normositerdir');
    if(d.ld?.yon>0&&(d.ibil?.yon>0||d.tbil?.yon>0))m.push('LD ve bilirubin yüksek: hemolizi düşün; retikülosit, haptoglobin ve yayma iste.')}
   m.push('Retikülosit sayısı her anemide “yapım mı azaldı, yıkım/kayıp mı arttı” sorusunu yanıtlar.');
   return{ton:g.hgb<7?'acil':'uyari',baslik:b,metin:m.filter(Boolean),iste,hesap:hs}}},
 {id:'sitopeni',tetik:(g,d)=>[d.hgb?.yon<0,d.wbc?.yon<0||d.neu?.yon<0,d.plt?.yon<0].filter(Boolean).length>=2,gerek:[],
  yap(g,d){const n=[d.hgb?.yon<0,d.wbc?.yon<0||d.neu?.yon<0,d.plt?.yon<0].filter(Boolean).length;return{ton:'uyari',baslik:n===3?'Pansitopeni: üç seri birlikte düşük':'Bisitopeni: iki seri birlikte düşük',metin:['Tek tek açıklamak yerine ortak nedeni ara: B12/folat eksikliği, ilaç (metotreksat, azatiyoprin, sülfasalazin, valproat, linezolid), hipersplenizm/karaciğer hastalığı, sepsis, otoimmün hastalık, kemik iliği hastalığı.','Periferik yayma bir sonraki adımdır.'],iste:[['b12','geri döndürülebilir neden'],['mcv','makrositoz megaloblastik süreci gösterir']].filter(([i])=>!var_(g,i))}}},
 {id:'tiroid',tetik:(g,d)=>(d.tsh&&d.tsh.yon!==0)||(d.st4&&d.st4.yon!==0),gerek:['tsh','st4'],eksik:'TSH ve serbest T4 birlikte girilirse tiroid bozukluğunu (belirgin / gizli / santral) sınıflarım.',
  yap(g,d){const t=d.tsh.yon,f=d.st4.yon,m=[],iste=[];let b;
   if(t>0&&f<0){b='Belirgin primer hipotiroidi';m.push('Levotiroksin alıyorsa uyum ve emilimi sorgula (demir, kalsiyum, PPI ile birlikte alma).','FTR: kas ağrısı, kramp, CK yüksekliği, karpal tünel sendromu ve geç gevşeyen refleksleri bu tabloya bağla.')}
   else if(t>0&&f===0){b='Gizli (subklinik) hipotiroidi';m.push('Yatan ya da yeni hastalık geçirmiş hastada geçici olabilir: 6–8 hafta sonra yinele. TSH 10’un üstündeyse ya da belirti/anti-TPO pozitifliği varsa tedavi tartışılır.')}
   else if(t<0&&f>0){b='Belirgin hipertiroidi';m.push('Graves, toksik nodül, tiroidit ya da fazla levotiroksin. Nabız ve ritme bak.','FTR: proksimal miyopati, tremor, kemik kaybı ve egzersizde taşikardi.')}
   else if(t<0&&f===0){b='Gizli (subklinik) hipertiroidi';m.push('Kemik kaybı ve atriyal fibrilasyon riski artar. Akut hastalık, yüksek doz steroid ve dopamin TSH’yi geçici baskılar.');if(var_(g,'st3')){if(d.st3.yon>0)m.push('Serbest T3 yüksek: T3 toksikozu.')}else iste.push(['st3','T4 normalken T3 toksikozu olabilir'])}
   else if(t<=0&&f<0){b='Düşük serbest T4 + yükselmemiş TSH';m.push('İki olasılık: santral (hipofiz/hipotalamus) hipotiroidi ya da ağır tiroid dışı hastalık.','FTR: travmatik beyin hasarı ve subaraknoid kanamadan sonra hipofiz yetersizliği olabilir; kortizol eksikliği dışlanmadan levotiroksin başlanmaz.')}
   else if(t>=0&&f>0){b='Yüksek serbest T4 + baskılanmamış TSH';m.push('Önce ölçüm etkileşimi: yüksek doz biotin kullanımı. Sonra amiodaron, heparin; nadiren TSH salgılayan adenom ya da tiroid hormon direnci.')}
   else{b='Tiroid testleri uyumlu';m.push('TSH ve serbest T4 birbirini doğruluyor.')}
   return{ton:'uyari',baslik:b,metin:m,iste}}},
 {id:'kmg',tetik:(g,d)=>d.k?.yon<0||d.ca?.yon<0,gerek:['mg'],eksik:'Magnezyum girersen dirençli hipokalemi/hipokalseminin nedenini söyleyebilirim: magnezyum düzelmeden ikisi de düzelmez.',
  yap(g,d){return d.mg.yon>0?{ton:'uyari',baslik:'Magnezyum yüksek',metin:['Düşük potasyum ya da kalsiyumu magnezyum eksikliği açıklamıyor: başka neden ara.','Yüksek magnezyumun kendisi ayrıca değerlendirilir: böbrek işlevi, magnezyumlu laksatif ya da antiasit, infüzyon.']}:d.mg.yon<0?{ton:'uyari',baslik:'Magnezyum da düşük: önce onu düzelt',metin:['Hipomagnezemi böbrekten potasyum kaybını sürdürür ve PTH salınımını baskılar. Magnezyum yerine konmadan potasyum ve kalsiyum kalıcı düzelmez.','Neden: proton pompa inhibitörü, diüretik, ishal/laksatif, alkol.']}:{ton:'bilgi',baslik:'Magnezyum normal aralıkta',metin:['Serum düzeyi depoyu iyi yansıtmaz; potasyum yerine koymaya dirençliyse magnezyum eksikliği yine de olasıdır.']}}},
 {id:'beslenme',tetik:(g,d)=>[d.p?.yon<0,d.k?.yon<0,d.mg?.yon<0].filter(Boolean).length>=2,gerek:[],yap:()=>({ton:'uyari',baslik:'Fosfor, potasyum ve magnezyumdan en az ikisi birlikte düşük',metin:['Uzun süre az beslenmiş hastada beslenme (ağızdan, tüple ya da damardan) yeni başlandıysa yeniden beslenme sendromunu düşün: kalp ritmi ve solunum kası etkilenir. Tiamin verilir, kalori yavaş artırılır.','Diğer ortak nedenler: alkol, diüretik, ishal/laksatif, kötü kontrollü diyabet.']})},
 {id:'enfeksiyon',tetik:(g,d)=>d.crp?.yon>0&&g.crp>10,gerek:[],
  yap(g,d){const m=[],iste=[];let b='CRP yüksek: bakteriyel enfeksiyon olasılığı',ton='uyari';
   if(var_(g,'pct')){if(g.pct>=2){b='CRP + prokalsitonin yüksek: sepsis olasılığı yüksek';ton='acil';m.push('Prokalsitonin 2 ng/mL ve üstü. Klinik (ateş, nabız, tansiyon, bilinç), kültür ve laktat ile hemen değerlendir.')}else if(g.pct>=0.5)m.push('Prokalsitonin 0,5 ve üstü: sistemik bakteriyel enfeksiyon lehine.');else if(g.pct<0.25)m.push('Prokalsitonin 0,25’in altında: sistemik bakteriyel enfeksiyon lehine değil. Apse, osteomiyelit ve protez enfeksiyonu gibi sınırlı odakları dışlamaz.');else m.push('Prokalsitonin gri bölgede (0,25–0,5): 6–24 saat sonra yinele.')}else iste.push(['pct','bakteriyel sistemik enfeksiyonu diğer yangı nedenlerinden ayırır']);
   if(var_(g,'neu'))m.push(d.neu.yon>0?'Nötrofili eşlik ediyor: bakteriyel enfeksiyon lehine (steroid kullanımını dışla).':d.neu.yon<0?'Nötropeni + CRP yüksekliği: ateş varsa acildir.':'Nötrofil normal: enfeksiyonu dışlamaz, özellikle yaşlıda.');else if(!var_(g,'wbc'))iste.push(['neu','nötrofili bakteriyel enfeksiyonu destekler']);
   if(d.neu?.yon<0&&g.neu<0.5)ton='acil';
   if(!var_(g,'sed'))iste.push(['sed','kemik-eklem enfeksiyonu ve romatizmal hastalıkta izlem']);
   m.push('FTR’de odak sırası: idrar yolu (nörojen mesane, kateter), akciğer (aspirasyon), cilt ve bası yarası, kemik-eklem-omurga, protez. Enfeksiyon dışı: derin ven trombozu, heterotopik ossifikasyon, kristal artriti, ilaç ateşi.');
   return{ton,baslik:b,metin:m,iste}}},
 {id:'sedcrp',tetik:(g,d)=>d.sed?.yon>0&&d.crp&&d.crp.yon===0,gerek:[],yap:(g)=>({ton:'bilgi',baslik:'Sedimentasyon yüksek, CRP normal: uyumsuzluk',metin:['Sedimentasyonu yangı dışı etkenler yükseltir: anemi, ileri yaş, böbrek hastalığı, gebelik ve özellikle artmış globulin (paraproteinemi).','Lupus ve Sjögren’de de CRP normal kalabilir.'],iste:[['glob','yüksekse protein elektroforezi gerekir'],['hgb','anemi sedimentasyonu artırır']].filter(([i])=>!var_(g,i))})},
 {id:'globulin',tetik:(g)=>var_(g,'glob')||var_(g,'tp','alb'),gerek:[],
  yap(g,d){if(!var_(g,'glob')&&!albVar(g))return null;const gl=var_(g,'glob')?g.glob:g.tp-g.alb;if(gl<=30)return null;const c=var_(g,'ca')?(albVar(g)?duzCa(g):g.ca):null,crab=[c!=null&&c>10.6&&'kalsiyum yüksek',d.kre?.yon>0&&'kreatinin yüksek',d.hgb?.yon<0&&'anemi'].filter(Boolean);
   return{ton:crab.length?'uyari':'bilgi',baslik:`Globulin ${bicim(gl,1)} g/L: yüksek`,metin:[gl>=40?'40 g/L ve üstü: serum protein elektroforezi ve immünfiksasyon iste.':'Hafif yükseklik çoğu kez poliklonaldir (süreğen yangı, otoimmün hastalık, karaciğer hastalığı); kalıcıysa elektroforez ile ayır.',crab.length?`Eşlik eden: ${crab.join(', ')}. Yüksek globulin ile birlikte multipl miyelom bulgularıdır; kemik ağrısı ve kompresyon kırığı varsa gecikme.`:''].filter(Boolean),iste:[['ca','miyelom bulgusu'],['kre','miyelom bulgusu'],['hgb','miyelom bulgusu'],['sed','paraproteinemide çok yüksek olur']].filter(([i])=>!var_(g,i)),hesap:var_(g,'glob')?[]:[['Hesaplanan globulin',bicim(gl,1)+' g/L']]}}},
 {id:'bili',tetik:(g,d)=>d.tbil?.yon>0,gerek:['tbil','dbil'],eksik:'Direkt bilirubin girersen yüksekliğin karaciğer öncesi mi (hemoliz, Gilbert) karaciğer/safra yolu kaynaklı mı olduğunu ayırırım.',
  yap(g,d){const o=g.dbil/g.tbil,m=[`Direkt oran %${bicim(o*100,0)}.`],iste=[];let b;
   if(o<0.2){b='İndirekt baskın hiperbilirubinemi';m.push('Hemoliz, Gilbert sendromu, hematom emilimi ya da etkisiz eritropoez.');if(d.hgb?.yon<0&&d.ld?.yon>0)m.push('Anemi ve LD yüksekliği eşlik ediyor: hemoliz lehine. Retikülosit, haptoglobin ve yayma iste.');else if(d.hgb&&d.hgb.yon===0&&d.alt&&d.alt.yon===0)m.push('Hemoglobin ve ALT normal: Gilbert sendromu en olası açıklama.');for(const[i,n]of[['hgb','hemoliz varsa düşer'],['ld','hemolizde yükselir']])if(!var_(g,i))iste.push([i,n])}
   else if(o>0.5){b='Direkt baskın hiperbilirubinemi';m.push('Karaciğer ya da safra yolu kaynaklı: kolestaz, hepatit, ilaç, sepsis.');for(const[i,n]of[['alp','kolestazı gösterir'],['alt','hepatoselüler hasarı gösterir']])if(!var_(g,i))iste.push([i,n])}
   else{b='Karma hiperbilirubinemi';m.push('Hepatoselüler hasarda her iki fraksiyon birlikte yükselir.')}
   return{ton:'uyari',baslik:b,metin:m,iste}}},
 {id:'trombositoz',tetik:(g,d)=>d.plt?.yon>0&&(d.crp?.yon>0||(var_(g,'fer')&&g.fer<30)),gerek:[],yap:(g,d)=>({ton:'bilgi',baslik:'Trombositoz büyük olasılıkla reaktif',metin:[d.crp?.yon>0?'CRP yüksek: yangıya ikincil.':'',var_(g,'fer')&&g.fer<30?'Ferritin düşük: demir eksikliğine ikincil.':'','Neden düzelince sayı normale dönmeli; dönmezse yayma ve hematoloji.'].filter(Boolean)})}
];

// ---- asit-baz: beş adımlı okuma ----
const NEDEN={
 hagma:{ad:'Anyon açığı yüksek metabolik asidoz',neden:['Laktik asidoz: sepsis, hipoperfüzyon, hipoksi, nöbet, metformin','Ketoasidoz: diyabetik, açlık, alkol','Böbrek yetersizliği (üremi)','Toksik: metanol, etilen glikol, salisilat','Piroglutamik asit: süreğen parasetamol + malnütrisyon'],bak:['Laktat','Glukoz ve keton','Kreatinin','Ozmolar açık (ölçülen − hesaplanan > 10 ise toksik alkol)','Salisilat ve parasetamol öyküsü']},
 nagma:{ad:'Anyon açığı normal (hiperkloremik) metabolik asidoz',neden:['Bağırsaktan bikarbonat kaybı: ishal, laksatif, ileal kondüit/bağırsakla mesane büyütme','Renal tübüler asidoz','Bol serum fizyolojik','Karbonik anhidraz inhibitörü: asetazolamid, topiramat, zonisamid','Erken böbrek yetersizliği'],bak:['İdrar anyon açığı (negatifse bağırsak, pozitifse böbrek kaynaklı)','Potasyum: düşükse ishal ya da tip 1–2 RTA, yüksekse tip 4 RTA','İdrar pH’si','İlaç listesi']},
 malk:{ad:'Metabolik alkaloz',neden:['Klora yanıtlı (idrar Cl < 20): kusma, nazogastrik drenaj, önceki diüretik kullanımı, hiperkapni sonrası','Klora dirençli (idrar Cl > 20): mineralokortikoid fazlalığı, süren diüretik, ağır hipokalemi, Bartter/Gitelman','Alkali alımı (antiasit, bikarbonat)'],bak:['İdrar kloru','Potasyum ve magnezyum','Tansiyon ve hacim durumu','İlaçlar: diüretik, steroid, laksatif']},
 rasid:{ad:'Solunumsal asidoz (hipoventilasyon)',neden:['Solunum merkezi baskılanması: opioid, benzodiazepin, baklofen, gabapentinoid birikimi','Nöromüsküler: ALS, Guillain-Barré, miyastenia gravis, yüksek omurilik yaralanması, kas distrofisi, frenik sinir hasarı','Akciğer/havayolu: KOAH, ağır astım, sekresyon tıkacı','Göğüs duvarı: kifoskolyoz, obezite hipoventilasyonu'],bak:['Solunum sayısı ve derinliği, bilinç','İlaç listesi ve böbrek işlevi (birikim)','Vital kapasite, öksürük tepe akımı','Akciğer grafisi']},
 ralk:{ad:'Solunumsal alkaloz (hiperventilasyon)',neden:['Ağrı, anksiyete, ateş','Hipoksi: akciğer embolisi, pnömoni, ödem','Erken sepsis','Karaciğer yetersizliği, gebelik','Salisilat','Beyin sapı lezyonu'],bak:['Oksijen satürasyonu','Nabız, alt ekstremite (derin ven trombozu)','Ateş, CRP','İlaçlar']}
};
const FTR_AB={
 hagma:'Metformin kullanan ve böbrek işlevi bozulan hastada laktik asidozu, uzun süre düzenli parasetamol alan zayıf ve yaşlı hastada piroglutamik asidozu düşün.',
 nagma:'Nörojen bağırsak programında yoğun laksatif/lavman, topiramat ve bağırsak segmenti kullanılan mesane ameliyatları FTR’de bu tablonun tipik nedenleridir.',
 malk:'Diüretik + hipokalemi sık görülen ikilidir. Yüksek bikarbonatı metabolik alkaloz saymadan önce pCO₂’ye bak: süreğen hipoventilasyonun kompanzasyonu olabilir.',
 rasid:'Nöromüsküler hastada ve yüksek omurilik yaralanmasında oksijen satürasyonunun normal olması hipoventilasyonu dışlamaz; ilk ipucu çoğu kez yüksek bikarbonat ve sabah baş ağrısıdır. Oksijen vermek sorunu çözmez, gizleyebilir: gereken ventilasyon desteğidir. Baklofen ve gabapentinoid dozunu böbrek işlevine göre gözden geçir.',
 ralk:'Hareketsiz hastada yeni solunumsal alkaloz + taşikardi akciğer embolisi için uyarıdır. Ağrı ve anksiyeteye bağlamadan önce hipoksi ve sepsisi dışla.'
};

export function asitBaz(g){const gir=['ph','pco2','hco3'].filter(i=>var_(g,i));if(!gir.length)return null;
 if(gir.length<3){const e=['ph','pco2','hco3'].filter(i=>!var_(g,i));const s={tam:false,eksik:e,adim:[],tani:[],hesap:[]};
  if(var_(g,'hco3','na','cl')){const ag=anyonAcigi(g),dz=albVar(g)?duzAG(g):null;s.hesap.push(['Anyon açığı',bicim(ag,0)+' mmol/L']);if(dz!=null)s.hesap.push(['Albumine göre düzeltilmiş',bicim(dz,0)+' mmol/L']);s.ag={ag,dz,yuksek:(dz??ag)>12}}
  return s}
 const{ph,pco2,hco3}=g,adim=[],tani=[],hesap=[],uyari=[];
 const bek=6.1+Math.log10(hco3/(0.03*pco2));if(Math.abs(bek-ph)>0.06)uyari.push(`Değerler birbiriyle tutarsız: bu pCO₂ ve HCO₃ ile beklenen pH ${bicim(bek,2)}. Giriş hatası ya da ölçüm sorunu olabilir.`);
 // 1) pH
 const asidemi=ph<7.35,alkalemi=ph>7.45;adim.push(['pH',asidemi?'Asidemi':alkalemi?'Alkalemi':'pH normal aralıkta',asidemi||alkalemi?`pH ${bicim(ph,2)}.`:`pH ${bicim(ph,2)}. Normal pH asit-baz bozukluğunu dışlamaz: iki bozukluk birbirini dengeliyor olabilir.`]);
 // 2) birincil bozukluk
 const mA=hco3<22,mK=hco3>26,rA=pco2>45,rK=pco2<35;let bir=[];
 if(asidemi){if(mA)bir.push('masid');if(rA)bir.push('rasid')}else if(alkalemi){if(mK)bir.push('malk');if(rK)bir.push('ralk')}
 else{ // pH normal: önce tek bozukluğun tam kompanzasyonu mu diye bakılır (aşağıdaki 3. adımın formülleriyle); uymuyorsa iki bozukluk
  if(mA&&rK){if(ph<7.4)bir=Math.abs(pco2-(1.5*hco3+8))<=2?['masid']:['masid','ralk'];else bir=hco3>=24-5*(40-pco2)/10-2?['ralk']:['ralk','masid']}
  else if(mK&&rA){if(ph<7.4)bir=hco3<=24+3.5*(pco2-40)/10+2?['rasid']:['rasid','malk'];else bir=Math.abs(pco2-(0.7*(hco3-24)+40))<=5?['malk']:['malk','rasid']}}
 const AD={masid:'Metabolik asidoz',malk:'Metabolik alkaloz',rasid:'Solunumsal asidoz',ralk:'Solunumsal alkaloz'};
 adim.push(['Birincil bozukluk',bir.length?bir.map(x=>AD[x]).join(' + '):'Belirgin bozukluk yok',bir.length>1?'pH’yi aynı yöne iten ya da birbirini dengeleyen iki süreç var: karma bozukluk.':bir.length?(asidemi||alkalemi?`HCO₃ ${bicim(hco3,1)}, pCO₂ ${bicim(pco2,0)}: pH’nin yönünü açıklayan değer birincil bozukluğu verir.`:`HCO₃ ${bicim(hco3,1)}, pCO₂ ${bicim(pco2,0)}: pH normal sınırda ama iki değer de aralık dışında ve birbirini beklenen ölçüde dengeliyor: kompanse tek bozuklukla uyumlu. pH’nin 7,40’ın hangi yanında kaldığı birincil bozukluğu gösterir.`):'pH, pCO₂ ve HCO₃ normal sınırlarda. Anyon açığına yine de bak.']);
 // 3) kompanzasyon
 let komp=['Kompanzasyon','Uygulanmadı','Birincil bozukluk tek değil ya da yok.'];const ek=[];
 if(bir.length===1){const b=bir[0];
  if(b==='masid'){const e=1.5*hco3+8;hesap.push(['Beklenen pCO₂ (Winter)',`${bicim(e-2,0)}–${bicim(e+2,0)} mmHg`]);if(pco2>e+2){ek.push('rasid');komp=['Kompanzasyon','Yetersiz: ek solunumsal asidoz',`Beklenen pCO₂ ${bicim(e,0)} ± 2 (1,5 × HCO₃ + 8); ölçülen ${bicim(pco2,0)}. Hasta yeterince soluyamıyor: yorgunluk, sedasyon ya da nöromüsküler güçsüzlük.`]}else if(pco2<e-2){ek.push('ralk');komp=['Kompanzasyon','Fazla: ek solunumsal alkaloz',`Beklenen pCO₂ ${bicim(e,0)} ± 2; ölçülen ${bicim(pco2,0)}. Ayrı bir hiperventilasyon nedeni var (sepsis, salisilat, ağrı, hipoksi).`]}else komp=['Kompanzasyon','Uygun',`Beklenen pCO₂ ${bicim(e,0)} ± 2 (1,5 × HCO₃ + 8); ölçülen ${bicim(pco2,0)}.`]}
  else if(b==='malk'){const e=0.7*(hco3-24)+40;hesap.push(['Beklenen pCO₂',`${bicim(e-5,0)}–${bicim(e+5,0)} mmHg`]);if(pco2>e+5){ek.push('rasid');komp=['Kompanzasyon','Ek solunumsal asidoz',`Beklenen pCO₂ ${bicim(e,0)} ± 5 (HCO₃’teki her 1 artış için +0,7); ölçülen ${bicim(pco2,0)}.`]}else if(pco2<e-5){ek.push('ralk');komp=['Kompanzasyon','Ek solunumsal alkaloz',`Beklenen pCO₂ ${bicim(e,0)} ± 5; ölçülen ${bicim(pco2,0)}.`]}else komp=['Kompanzasyon','Uygun',`Beklenen pCO₂ ${bicim(e,0)} ± 5; ölçülen ${bicim(pco2,0)}.`]}
  else if(b==='rasid'){const a=24+(pco2-40)/10,k=24+3.5*(pco2-40)/10;hesap.push(['Beklenen HCO₃ (akut / süreğen)',`${bicim(a,0)} / ${bicim(k,0)} mmol/L`]);const t=`pCO₂’deki her 10 artış için HCO₃ akutta 1, süreğende 3,5 artar: beklenen ${bicim(a,0)} (akut) – ${bicim(k,0)} (süreğen); ölçülen ${bicim(hco3,1)}.`;
   if(hco3<a-2){ek.push('masid');komp=['Kompanzasyon','Ek metabolik asidoz',t]}else if(hco3>k+2){ek.push('malk');komp=['Kompanzasyon','Ek metabolik alkaloz',t]}else if(hco3>=k-2)komp=['Kompanzasyon','Süreğen solunumsal asidoz ile uyumlu',t+' Böbrek günler içinde uyum sağlamış.'];else if(hco3<=a+2)komp=['Kompanzasyon','Akut solunumsal asidoz ile uyumlu',t+' Böbrek henüz uyum sağlamamış: tablo saatler içinde gelişmiş.'];else komp=['Kompanzasyon','Akut ile süreğen arası',t+' Süreğen zemin üzerine akut kötüleşme ya da gelişmekte olan kompanzasyon.']}
  else{const a=24-2*(40-pco2)/10,k=24-5*(40-pco2)/10;hesap.push(['Beklenen HCO₃ (akut / süreğen)',`${bicim(a,0)} / ${bicim(k,0)} mmol/L`]);const t=`pCO₂’deki her 10 azalma için HCO₃ akutta 2, süreğende 5 azalır: beklenen ${bicim(a,0)} (akut) – ${bicim(k,0)} (süreğen); ölçülen ${bicim(hco3,1)}.`;
   if(hco3>a+2){ek.push('malk');komp=['Kompanzasyon','Ek metabolik alkaloz',t]}else if(hco3<k-2){ek.push('masid');komp=['Kompanzasyon','Ek metabolik asidoz',t]}else komp=['Kompanzasyon',hco3<=k+2?'Süreğen solunumsal alkaloz ile uyumlu':'Akut solunumsal alkaloz ile uyumlu',t]}}
 adim.push(komp);
 // 4) anyon açığı  5) delta
 let ag=null,metAsid=bir.includes('masid')||ek.includes('masid'),tur=[];
 if(var_(g,'na','cl')){const ham=anyonAcigi(g),dz=albVar(g)?duzAG(g):null,kul=dz??ham,yuk=kul>12;ag={ag:ham,dz,yuksek:yuk};hesap.push(['Anyon açığı',bicim(ham,0)+' mmol/L']);if(dz!=null)hesap.push(['Albumine göre düzeltilmiş',bicim(dz,0)+' mmol/L']);
  adim.push(['Anyon açığı',yuk?'Yüksek':'Normal',`Na − (Cl + HCO₃) = ${bicim(ham,0)}`+(dz!=null?`; albumin ${bicim(g.alb,0)} g/L için düzeltilmiş ${bicim(dz,0)} (40 g/L’nin altındaki her 10 g/L için +2,5).`:'. Albumin girilirse düzeltirim: düşük albumin yüksek açığı gizler.')+' Eşik 12 alındı; laboratuvara göre 8–12 arasında değişir.']);
  const hepsiN=!asidemi&&!alkalemi&&!mA&&!mK&&!rA&&!rK;
  if(yuk&&hepsiN)adim.push(['Delta oranı','Uygulanmadı','pH, pCO₂ ve HCO₃ üçü de aralıkta: yalnız bu açığa dayanarak gizli ikinci bir bozukluk adı konmadı. Açık belirgin yüksekse laktat ve ketona bak, albumini gir.']);
  else if(yuk){const dAG=kul-12,dH=24-hco3;if(dH>0.5){const o=dAG/dH;hesap.push(['Delta oranı',bicim(o,1)]);let s,t;
     if(o<0.4){s='Baskın olarak anyon açığı normal asidoz';tur=['nagma'];t='Bikarbonattaki düşüş, anyon açığındaki artıştan çok fazla.'}
     else if(o<0.8){s='Karma: anyon açığı yüksek + normal asidoz birlikte';tur=['hagma','nagma'];t='Bikarbonat, açığın açıklayabileceğinden fazla düşmüş: ikinci bir bikarbonat kaybı var.'}
     else if(o<=2){s='Saf anyon açığı yüksek asidoz';tur=['hagma'];t='Açıktaki artış ile bikarbonattaki düşüş orantılı (ketoasidozda yaklaşık 1, laktik asidozda yaklaşık 1,6).'}
     else{s='Anyon açığı yüksek asidoz + ek metabolik alkaloz';tur=['hagma','malk'];t='Bikarbonat, açığa göre beklenenden yüksek: eşlik eden metabolik alkaloz (kusma, diüretik) ya da önceden yüksek bikarbonat (süreğen CO₂ retansiyonu).'}
     adim.push(['Delta oranı',s,`(Anyon açığı − 12) ÷ (24 − HCO₃) = ${bicim(o,1)}. ${t}`]);metAsid=true}
    else{tur=['hagma','malk'];metAsid=true;adim.push(['Delta oranı','Gizli anyon açığı yüksek asidoz + metabolik alkaloz','Anyon açığı yüksek ama bikarbonat düşük değil: iki metabolik süreç birbirini gizliyor (örnek: ketoasidoz + kusma).'])}}
  else if(metAsid)tur=['nagma']}
 else{adim.push(['Anyon açığı','Hesaplanamadı','Sodyum ve klor girersen anyon açığını ve delta oranını hesaplarım; metabolik asidozun nedeni buna göre ikiye ayrılır.']);if(metAsid)tur=['masid?']}
 // sonuç tanıları
 const son=new Set();for(const x of[...bir,...ek]){if(x==='masid')tur.filter(t=>t==='hagma'||t==='nagma').forEach(t=>son.add(t));else son.add(x)}tur.forEach(t=>{if(t!=='masid?')son.add(t)});
 for(const t of son)tani.push({id:t,...NEDEN[t],ftr:FTR_AB[t]});
 if(tur.includes('masid?'))tani.push({id:'masid',ad:'Metabolik asidoz (tipi belirsiz)',neden:['Anyon açığı hesaplanmadan nedenler ikiye ayrılamaz.'],bak:['Sodyum ve klor'],ftr:''});
 if(var_(g,'k')&&asidemi&&g.k<3.5)uyari.push('Asidemide potasyum düşük: gerçek açık göründüğünden büyük. pH düzelince potasyum daha da düşer; önce potasyumu yerine koy.');
 if(var_(g,'lak')&&g.lak>2&&son.has('hagma'))uyari.push(`Laktat ${bicim(g.lak,1)} mmol/L: anyon açığının en az bir bölümünü laktat açıklıyor.`);
 const acil=ph<7.2||ph>7.6||pco2>=70;
 const adlar=[...(tur.includes('masid?')?['Metabolik asidoz (tipi belirsiz)']:[]),...[...son].map(t=>NEDEN[t].ad)];
 return{tam:true,adim,tani,hesap,uyari,ag,acil,ozet:adlar.join(' + ')||(bir.length?bir.map(x=>AD[x]).join(' + '):'Asit-baz dengesi normal sınırlarda'),nokta:{ph,pco2,hco3}}}

// ---- "Ne yapmalı?" kartının doz adımları ne zaman gizlenir ----
// Kartlar (data/tahlil-tedavi.js) hekimin yanıtlarını ve böbrek işlevini görmez; Acil yol görür. Aynı ekranda iki ayrı doz çıkmasın diye:
// o değer için Acil yol açıksa kartın adımları yerine yola gönderilir; ileri böbrek yetersizliğinde ya da "kalp/böbrek yetersizliği: Evet" yanıtında
// doz/hacim içeren kartların adımları gösterilmez. Böbrek ölçütü Acil yol'daki magnezyum kapısıyla aynıdır (eGFR < 30 ya da eGFR yokken kreatinin ≥ 2).
export const YOL_PARAM={k:['k-y','k-d'],na:['na-d','na-y'],ca:['ca-y','ca-d'],mg:['mg-d','mg-y'],glu:['glu-y','glu-d'],hgb:['hb-d'],plt:['plt-d'],lak:['lak-y']};
const KAPI_BOB=new Set(['k.dusuk','mg.dusuk','ca.yuksek','p.dusuk']),KAPI_KALP=new Set(['ca.yuksek','ck.yuksek']);
export const bobrekIleri=g=>var_(g,'egfr')?g.egfr<30:var_(g,'kre')&&g.kre>=2;
export function yapKapisi(id,yon,g={},ek={},yolIds=[]){const y=(YOL_PARAM[id]||[]).find(x=>yolIds.includes(x));if(y)return{tur:'yol',yol:y};
 if(bobrekIleri(g)&&KAPI_BOB.has(id+'.'+yon))return{tur:'bobrek'};if(ek.kalp==='e'&&KAPI_KALP.has(id+'.'+yon))return{tur:'kalp'};return null}

// ---- ana işlev ----
export function yorumla(g,{cins='E',isaret=[]}={}){const b={cins,isaret:new Set(isaret)},d={};
 for(const id of Object.keys(g))if(P[id]&&Number.isFinite(g[id]))d[id]=durum(P[id],g[id],cins);
 const bulgu=Object.keys(d).filter(id=>d[id].yon!==0&&d[id].taraf).map(id=>({id,p:P[id],v:g[id],...d[id]})).sort((x,y)=>(y.kritik-x.kritik)||(y.agir-x.agir));
 const normal=Object.keys(d).filter(id=>d[id].yon===0),dis=Object.keys(d).filter(id=>d[id].yon!==0),oruntu=[],eksik=[],hesap=[],gorulen=new Set();
 const iste=(id,neden,kural)=>{if(var_(g,id)||gorulen.has(id))return;gorulen.add(id);eksik.push({id,ad:P[id].ad,neden,kural})};
 for(const k of KURAL){let t=false;try{t=k.tetik(g,d,b)}catch{}if(!t)continue;const yok=k.gerek.filter(i=>!var_(g,i));
  if(yok.length){if(k.eksik)eksik.push({id:yok[0],hepsi:yok,ad:yok.map(i=>P[i].ad).join(' + '),neden:k.eksik,kural:k.id,ana:true});yok.forEach(i=>gorulen.add(i));continue}
  const c=k.yap(g,d,b);if(!c)continue;oruntu.push({id:k.id,...c});(c.hesap||[]).forEach(h=>hesap.push(h));(c.iste||[]).forEach(([i,n])=>iste(i,n,k.id))}
 const ab=asitBaz(g);if(ab&&!ab.tam)eksik.unshift({id:ab.eksik[0],hepsi:ab.eksik,ad:ab.eksik.map(i=>P[i].ad).join(' + '),neden:'Kan gazının üç değeri (pH, pCO₂, HCO₃) birlikte girilirse beş adımlı asit-baz okuması yaparım.',kural:'asitbaz',ana:true});
 const sira={acil:0,uyari:1,bilgi:2};oruntu.sort((x,y)=>sira[x.ton]-sira[y.ton]);
 // Acil satırı: derece metni olmayan değerler de (yalnız pH) girer; albumin geçerliyse kalsiyum düzeltilmiş değeriyle değerlendirilir.
 const acil=[];for(const id of Object.keys(d)){const p=P[id];if(id==='ca'&&albVar(g)){const c=duzCa(g);if(durum(p,c,cins).kritik)acil.push(`Düzeltilmiş kalsiyum ${bicim(c,2)} ${p.birim}`)}else if(d[id].kritik)acil.push(`${p.ad} ${bicim(g[id],p.ond??1)} ${p.birim}`.trim())}
 if(ab?.acil&&!d.ph?.kritik)acil.push('Kan gazı kritik sınırda');
 return{d,bulgu,normal,dis,oruntu,eksik,hesap,ab,acil,isaretNot:ISARET.filter(i=>b.isaret.has(i[0]))}}
