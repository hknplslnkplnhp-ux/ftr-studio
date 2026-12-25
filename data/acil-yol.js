// Lab masası "Acil yol": kritik değerde ilk adımlar. Saf işlev: acilYol(g,ek,isaret) → yol listesi (DOM yok; tests/acil-yol.test.mjs).
// g: laboratuvar değerleri (tahlil.js birimleri).  ek: hekimin yanıtları (kilo, keton, bilinc, ekg, noro, tetani, kalp, risk); saklanmaz.
// Doz ve eşikler aşağıdaki kaynak metinlerinden alındı (okuma: 25.12.2026). k:null adım genel yaklaşımdır, kılavuz alıntısı değildir.
// Yeni doz eklerken kaynağı oku ve k ver. İçerik hekim kontrolü bekler.
export const KAYNAK={
 kriz:['Erişkinde hiperglisemik krizler, uluslararası konsensüs 2024','https://pmc.ncbi.nlm.nih.gov/articles/PMC11343900/'],
 jbds:['JBDS: hastanede hipoglisemi, 4. baskı','https://www.mkuh.nhs.uk/wp-content/uploads/2021/03/JBDS_HypoGuideline_4th_edition_FINAL.pdf'],
 ukka:['UKKA: erişkinde hiperkalemi 2023','https://www.ukkidney.org/sites/renal.org/files/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20191223_0.pdf'],
 sps:['NHS Specialist Pharmacy Service: hipokalemi 2026','https://www.sps.nhs.uk/articles/hypokalaemia/'],
 glos:['Gloucestershire Hospitals NHS: erişkinde hipokalemi 2023','https://gloshospitals.nhs.uk/documents/2047/Hypokalaemia_9DYirkN.pdf'],
 sfeNa:['Society for Endocrinology: ağır belirtili hiponatremi 2016','https://pmc.ncbi.nlm.nih.gov/articles/PMC5314809/'],
 ckj:['Clinical Kidney Journal: hiponatremi yönetimi, derleme 2026','https://pmc.ncbi.nlm.nih.gov/articles/PMC13627832/'],
 ksn:['Kore Nefroloji Derneği: hiponatremi önerileri 2022','https://pmc.ncbi.nlm.nih.gov/articles/PMC9666265/'],
 sfeCaY:['Society for Endocrinology: akut hiperkalsemi 2016','https://pmc.ncbi.nlm.nih.gov/articles/PMC5314807/'],
 sfeCaD:['Society for Endocrinology: akut hipokalsemi, 2019 eki','https://pmc.ncbi.nlm.nih.gov/articles/PMC8117371/']};
const var_=x=>Number.isFinite(x),n=(x,o=1)=>(Math.round(x*10**o)/10**o).toLocaleString('tr',{maximumFractionDigits:o});
const EH=[['e','Evet'],['h','Hayır']];
export const SORU={
 kilo:{ad:'Kilo (kg)',tur:'sayi',min:30,max:250},keton:{ad:'Kan ketonu (mmol/L)',tur:'sayi',min:0,max:20},
 kalp:{ad:'Kalp ya da böbrek yetersizliği var mı?',sec:EH},yutar:{ad:'Uyanık ve güvenle yutabiliyor mu?',sec:EH},
 ekg:{ad:'EKG’de değişiklik var mı?',sec:EH},noro:{ad:'Nöbet, bilinç bozukluğu ya da kusma var mı?',sec:EH},
 belirti:{ad:'Belirti var mı?',sec:EH},risk:{ad:'Alkol, malnütrisyon ya da ileri karaciğer hastalığı var mı?',sec:EH}};
const A=(z,b,m,k=null)=>({z,b,m:[m].flat().filter(Boolean),k});
export const kiloOku=ek=>var_(ek.kilo)&&ek.kilo>=30&&ek.kilo<=250?ek.kilo:null;
export const etkinOzm=g=>var_(g.na)&&var_(g.glu)?2*g.na+g.glu/18:null;

// DKA / HHS sınıflaması: eksik veri varsa "belirsiz" kalır, hiçbir zaman eksik veriyle dışlamaz.
export function krizSinif(g,ek={}){const o=etkinOzm(g),kt=var_(ek.keton)?ek.keton:null;
 const asidoz=(var_(g.ph)&&g.ph<7.3)||(var_(g.hco3)&&g.hco3<18)?true:var_(g.ph)&&var_(g.hco3)?false:null,ketoz=kt==null?null:kt>=3;
 const hiper=g.glu<600?false:o==null?null:o>300;
 const eksik=[kt==null&&'kan ketonu',asidoz==null&&'pH ve HCO₃ (venöz kan gazı)',!var_(g.na)&&'sodyum',!var_(g.k)&&'potasyum'].filter(Boolean);
 const tip=ketoz&&asidoz?(hiper?'karma':'dka'):hiper&&ketoz===false&&asidoz===false?'hhs':ketoz===false&&asidoz===false&&hiper===false?'yok':'belirsiz';
 return{tip,o,asidoz,ketoz,hiper,eksik,agir:(var_(g.ph)&&g.ph<7)||(var_(g.hco3)&&g.hco3<10)||(kt!=null&&kt>6)||tip==='hhs'||tip==='karma'}}

function yuksekGlukoz(g,ek){const s=krizSinif(g,ek),kg=kiloOku(ek),K=g.k,a=[];
 const ad={dka:'Diyabetik ketoasidoz ölçütleri dolu',karma:'Ketoasidoz + hiperozmolar durum birlikte',hhs:'Hiperozmolar hiperglisemik durum ile uyumlu',yok:'Girilen değerlerle hiperglisemik kriz ölçütleri dolmuyor',belirsiz:'Kriz dışlanamadı: önce eksik sonuçları tamamla'}[s.tip];
 a.push(A('0–10 dk','Hastayı gör, değeri doğrula',['Bilinç, solunum, nabız, tansiyon, ateş, idrar. Parmak ucundan yeniden ölç; örnek glukozlu sıvı giden koldan alındıysa öbür koldan tekrarla.','Damar yolu aç; keton, venöz kan gazı, sodyum, potasyum, kreatinin, hemogram ve EKG iste. Sonuç beklerken nöbetçi dahiliye hekimine haber ver.']));
 if(s.tip==='yok')a.push(A('Bugün','İnsülin infüzyonu gerekmez, nedeni ve tedaviyi düzenle',['Atlanan insülin, steroid, enfeksiyon, beslenme ve ilaçları gözden geçir. Bazal ve öğün insülinini dahiliye ile düzenle.','Kusma, bilinç değişikliği ya da hızlı solunum çıkarsa keton ve kan gazını yinele: tablo değişebilir.']));
 else{
  const kriz=s.tip!=='belirsiz';
  a.push(A('İlk 2–4 saat',kriz?'Önce sıvı':'Kriz doğrulanırsa önce sıvı',ek.kalp==='e'?['Kalp ya da böbrek yetersizliğinde standart hızı uygulama. Küçük hacimlerle, her seferinde akciğer ve tansiyonu dinleyerek dahiliye/yoğun bakım ile ver.']:['İzotonik NaCl ya da dengeli kristaloid saatte 500–1000 mL. Bu hız yalnız kalp ve böbrek yetersizliği olmayan erişkin içindir.',ek.kalp?'':'Başlamadan önce kalp ve böbrek yetersizliğini sor.','Yaşlıda sıvı yüklenmesini yakından izle. Açık 24–48 saatte kapatılır.'],'kriz'));
  a.push(A('İnsülinden önce','Potasyuma bak',!var_(K)?['Potasyum sonucu gelmeden insülin başlama.']:K<3.5?[`Potasyum ${n(K)}: insülini BEKLET. Saatte 10 mmol potasyum ile başla, 3,5’in üstüne çıkınca insüline geç. İdrar çıkışını ve EKG’yi izle.`]:K<5?[`Potasyum ${n(K)}: insülin başlanabilir. Verilen her litre sıvıya 20–30 mmol potasyum ekle; hedef 4–5 mmol/L.`]:[`Potasyum ${n(K)}: şimdilik potasyum ekleme. 5,0’ın altına inince her litreye 20–30 mmol ekle.`,K>=6?'Potasyum aynı zamanda acil düzeyde yüksek: hiperkalemi yolunu da izle.':'']
   .concat('İnsülinden 2 saat sonra, sonra 4 saatte bir ölç.'),'kriz'));
  const h=s.tip==='hhs'?.05:.1;
  a.push(A('Potasyum uygunsa','Kısa etkili insülin infüzyonu',!kriz?['Önce tanıyı kesinleştir. Ketoasidozda saatte 0,1 ünite/kg, asidozsuz hiperozmolar durumda saatte 0,05 ünite/kg kullanılır.']:var_(K)&&K<3.5?['Potasyum 3,5’in üstüne çıkana kadar başlatma.']:[`Saatte ${n(h,2)} ünite/kg damardan sabit hız${kg?`: ${n(kg,0)} kg için saatte ${n(kg*h,1)} ünite`:'. Ünite hesabı için kiloyu gir'}.`,s.tip==='hhs'?'Glukoz yalnız sıvıyla düşüyorken insülini bekletmeyi öneren kılavuzlar da var; dahiliye ile karar ver.':''],'kriz'));
  a.push(A('Glukoz 250’nin altına inince','Dekstroz ekle, insülini kesme',['Sıvıya %5–10 dekstroz ekle.',s.tip==='hhs'?'':`İnsülini saatte 0,05 ünite/kg’a indir${kg?` (${n(kg*.05,1)} ünite)`:''}; glukozu 200 dolayında tut, ketoasidoz düzelene kadar sürdür.`],'kriz'));
  if(s.tip!=='dka')a.push(A('Hiperozmolar durumda','Yavaş düzelt',['Glukoz saatte 90–120 mg/dL’den, ozmolarite saatte 3–8 mOsm/kg’dan, sodyum 24 saatte 10 mmol/L’den hızlı düşmesin.'],'kriz'));
  if(var_(g.ph)&&g.ph<7)a.push(A('pH 7,0’ın altında','Bikarbonatı yoğun bakım ile değerlendir',['100 mmol sodyum bikarbonat, 400 mL steril su içinde, pH 7,0’ı geçene kadar 2 saatte bir verilebilir. pH 7,0 ve üstünde rutin verilmez.'],'kriz'));
  a.push(A('İzlem','Saatlik takip',['Glukoz 1–2 saatte bir; elektrolit, kreatinin, venöz pH ve keton 4 saatte bir.','Ketoasidoz düzeldi: keton 0,6’nın altında ve pH ≥ 7,3 ya da bikarbonat ≥ 18. Deri altı insülini, infüzyonu kesmeden 1–2 saat önce yap.'],'kriz'))}
 return{id:'glu-y',sinyal:'hiperglisemi',ad:`Glukoz ${n(g.glu,0)} mg/dL`,karar:ad,ton:s.tip==='yok'||(s.tip==='belirsiz'&&g.glu<400)?'uyari':'acil',eksik:s.eksik,soru:['keton','kilo','kalp'],adim:a,
  hesap:s.o!=null?`Etkin ozmolarite ${n(s.o,0)} mOsm/kg (2×Na + glukoz/18)`:'',
  cagir:s.agir?'Ağır tablo: yoğun bakım düzeyinde izlem gerekir, şimdi ara.':'Bilinç değişikliği, şok, pH 7,0’ın altı ya da hiperozmolar durum varsa yoğun bakımı ara.',
  dusun:[['Ketoasidoz','keton ve kan gazı; SGLT2 inhibitörü alanda glukoz 200’ün altında da olabilir'],['Hiperozmolar durum','glukoz 600 ve üstü, etkin ozmolarite 300’ün üstü, belirgin susuzluk'],['Enfeksiyon','ateş, akciğer, idrar, bası yarası, CRP'],['Atlanan insülin ya da steroid','ilaç çizelgesi, eklem ya da epidural steroid iğnesi'],['Kalp krizi, inme, pankreatit','EKG ve troponin, nöroloji muayenesi, lipaz']],
  yanlis:['Potasyumu görmeden insülin başlamak.','Glukoz düşünce insülini kesmek: ketoasidoz sürüyor olabilir.','Yalnız kaydırma ölçeğiyle beklemek.']}}

function dusukGlukoz(g,ek){const a=[],oral=['15–20 g hızlı karbonhidrat ver (örneğin glukoz tableti ya da meyve suyu). Çikolata ve yağlı yiyecek geç etki eder.','10–15 dakika sonra ölç; 70’in altındaysa yinele.'],iv=['Hava yolu, solunum, dolaşım. Ağızdan hiçbir şey verme. İnsülin infüzyonu varsa durdur.','Damar yolu var: 15 dakikada %10 glukoz 150–200 mL ya da %20 glukoz 75–100 mL. 10 dakika sonra ölç, hâlâ düşükse yinele.','Damar yolu yok: glukagon 1 mg kas içine. Sülfonilüre, uzun açlık, alkol ve ağır karaciğer hastalığında daha az etkilidir.'];
 if(ek.yutar!=='h')a.push(A('Hemen',ek.yutar==='e'?'Ağızdan hızlı şeker':'Uyanık ve yutabiliyorsa: ağızdan hızlı şeker',oral,'jbds'));
 if(ek.yutar!=='e')a.push(A('Hemen',ek.yutar==='h'?'Damardan glukoz':'Bilinç bozuk ya da yutamıyorsa: damardan glukoz',iv,'jbds'));
 a.push(A('Düzelince','Uzun etkili karbonhidrat ver',['Bir dilim ekmek, iki bisküvi, bir bardak süt ya da saati geldiyse öğün. Glukagon verildiyse bunun iki katı.','Saati gelen insülini atlama; dozunu gözden geçir.'],'jbds'));
 a.push(A('Sonraki saatler','Yinelemeyi önle',['Sülfonilüre ya da uzun etkili insülin aldıysa hipoglisemi saatler sonra yineler: uzun süre izle, dahiliyeye danış.','Nedeni bul: öğün atlama, doz fazlalığı, böbrek işlevinde bozulma, egzersiz.']));
 return{id:'glu-d',sinyal:'hipoglisemi',ad:`Glukoz ${n(g.glu,0)} mg/dL`,karar:g.glu<54?'Klinik olarak önemli hipoglisemi: şimdi tedavi et':'Hipoglisemi: şimdi tedavi et',ton:'acil',eksik:[],soru:['yutar'],adim:a,cagir:'Bilinç kapalıysa ya da nöbet varsa acil ekibi çağır.',
  dusun:[['İnsülin ya da sülfonilüre','son doz saati ve miktarı'],['Böbrek yetersizliği','kreatinin: ilaç birikir'],['Adrenal yetersizlik','düşük sodyum, yüksek potasyum, kesilmiş steroid'],['Sepsis, karaciğer yetersizliği, alkol','klinik ve karaciğer testleri']],yanlis:['Bilinci bozuk hastaya ağızdan sıvı vermek.','Bir kez düzelince izlemi bırakmak.']}}

function yuksekK(g,ek,isaret){const k=g.k,ekg=ek.ekg==='e',agir=k>=6.5||ekg,orta=k>=6,a=[];
 a.push(A('0–5 dk','EKG çek, monitöre bağla',[k>=6?'12 derivasyonlu EKG acil. Sivri T, silik P, uzun PR, geniş QRS ara.':'EKG’ye bak; sivri T, silik P, geniş QRS ara.',k>=6.5?'Sürekli monitör izlemi gerekir.':'','Kan gazı cihazında potasyumu hemen doğrula.',isaret?.includes('hemoliz')?'Hemoliz işareti var: turnikeyi gevşek tutup yeni örnek al. EKG bozuksa tedaviyi bekletme.':''],'ukka'));
 if(ek.ekg!=='h')a.push(A(ekg?'Hemen':'EKG bozuksa hemen','Kalbi koru: kalsiyum',['%10 kalsiyum glukonat 30 mL, 10 dakikada damardan. Potasyumu düşürmez, kalbi korur.','Kalp durması ya da eşiğinde: %10 kalsiyum klorür 10 mL, 5 dakikada.'],'ukka'));
 if(orta||ekg)a.push(A('İlk 30 dk','Potasyumu hücre içine it',[`10 ünite kısa etkili insülin + 25 g glukoz damardan${agir?'.':' (6,0–6,4 arasında önerilir, zorunlu değil).'}`,var_(g.glu)?g.glu<126?`Glukoz ${n(g.glu,0)}: ardından %10 glukoz saatte 50 mL, 5 saat (hipoglisemiyi önler).`:'':'Tedavi öncesi glukoz 126’nın altındaysa ardından %10 glukoz saatte 50 mL, 5 saat ver.','Yanına nebül salbutamol 10–20 mg. Ağır hiperkalemide tek başına kullanma; kalp hastasında dikkat.'],'ukka'));
 a.push(A(agir?'Aynı anda':'Bugün','Vücuttan uzaklaştır, nedeni kes',[orta||ekg?'Sodyum zirkonyum siklosilikat ya da patiromer (varsa).':'','ACE inhibitörü/ARB, spironolakton, NSAİİ, trimetoprim ve potasyumlu sıvıyı gözden geçir, gerekirse durdur.','İdrar yoksa, diyalize giriyorsa ya da yanıt yoksa nefrolojiyi ara: diyaliz.'],'ukka'));
 a.push(A('İzlem','Potasyum ve glukozu yinele',[orta||ekg?'Potasyum 1, 2, 4, 6 ve 24. saatte.':'Potasyumu en geç ertesi gün yinele; böbrek işlevi bozuksa daha erken.',orta||ekg?'İnsülin verdiysen glukoz 0, 30, 60, 90, 120. dakikada, sonra 6. saate kadar saatte bir.':''],orta||ekg?'ukka':null));
 return{id:'k-y',sinyal:'hiperkalemi',ad:`Potasyum ${n(k)} mmol/L`,karar:agir?'Ağır hiperkalemi: şimdi tedavi et':orta?'Orta hiperkalemi: acil EKG':'Hafif hiperkalemi: EKG ve neden',ton:orta||ekg?'acil':'uyari',eksik:[!var_(g.kre)&&'kreatinin',!var_(g.glu)&&'glukoz',!var_(g.hco3)&&'HCO₃'].filter(Boolean),soru:['ekg'],adim:a,cagir:'EKG değişikliği, 6,5 ve üstü ya da idrar yokluğunda yoğun bakım/nefrolojiyi şimdi ara.',
  dusun:[['Yalancı yükseklik','hemoliz, uzun turnike, çok yüksek trombosit ya da lökosit'],['Böbrek yetersizliği, idrar retansiyonu','kreatinin, mesane rezidüsü'],['İlaç','ACE inhibitörü/ARB, spironolakton, NSAİİ, trimetoprim, heparin'],['Doku yıkımı','CK, koyu idrar'],['Asidoz ya da adrenal yetersizlik','kan gazı; sodyum düşük mü']],yanlis:['EKG bozukken yeni sonucu beklemek.','İnsülinden sonra glukozu izlememek.','Bikarbonatı rutin vermek.']}}

function dusukK(g,ek){const k=g.k,agir=k<2.5||ek.ekg==='e'||ek.belirti==='e',orta=!agir&&k<3,kg=kiloOku(ek),a=[];
 a.push(A('0–10 dk','EKG, kas gücü, solunum',['U dalgası, düz T, ST çökmesi ve ritim bozukluğu ara. Bacaktan yükselen güçsüzlük ve nefes darlığını sor.','Magnezyum ve kreatinin iste.'],'glos'));
 if(agir)a.push(A('Hemen','Damardan potasyum',['%0,9 NaCl içinde litrede 40 mmol potasyum klorür, hazır karışım ve infüzyon pompası ile. Periferik damarda bu yoğunluğu geçme.','Hız normalde saatte 10 mmol’ü geçmez. Daha hızlısı kıdemli hekim kararıdır; saatte 20 mmol’ün üstü sürekli kalp monitörü gerektirir.',kg?`24 saatlik üst sınır 2–3 mmol/kg: ${n(kg,0)} kg için ${n(kg*2,0)}–${n(kg*3,0)} mmol.`:'24 saatlik üst sınır 2–3 mmol/kg.','Glukozlu sıvı kullanma: potasyumu daha da düşürür.'],'sps'));
 else a.push(A('Bugün','Ağızdan potasyum',[orta?'Günde 3–4 kez 24–36 mmol.':'Günde 2–3 kez 24 mmol.','Yemekle ve bol suyla. Yutamıyor ya da kusuyorsa damardan.'],'sps'));
 a.push(A('Birlikte','Magnezyumu düzelt',[var_(g.mg)&&g.mg<1.8?`Magnezyum ${n(g.mg,2)} düşük: yerine koymadan potasyum zor düzelir.`:'Magnezyum düşükse yerine koy; potasyumla aynı torbaya karıştırma.'],'glos'));
 a.push(A('İzlem',agir?'Her 40 mmol’den sonra potasyum':'Günlük potasyum',['Böbrek yetersizliğinde dozu azalt, daha sık ölç.','Diüretik, laksatif, ishal, kusma, beta-agonist ve insülini gözden geçir.'],'glos'));
 return{id:'k-d',ad:`Potasyum ${n(k)} mmol/L`,karar:agir?'Ağır ya da belirtili hipokalemi: damardan yerine koy':orta?'Orta hipokalemi':'Hafif hipokalemi',ton:agir?'acil':'uyari',eksik:[!var_(g.mg)&&'magnezyum',!var_(g.kre)&&'kreatinin'].filter(Boolean),soru:['ekg','belirti','kilo'],adim:a,cagir:'Ritim bozukluğu, yükselen güçsüzlük ya da solunum sıkıntısında yoğun bakımı ara.',
  dusun:[['Diüretik, laksatif, ishal, kusma','ilaç listesi, bikarbonat'],['Magnezyum eksikliği','magnezyum'],['Hücre içine kayma','insülin, salbutamol, alkaloz'],['Aldosteron fazlalığı','yüksek tansiyon, alkaloz'],['Renal tübüler asidoz (Sjögren)','düşük bikarbonat, normal anyon açığı']],yanlis:['Potasyumu damardan hızlı itmek: öldürür.','Magnezyuma bakmamak.']}}

function dusukNa(g,ek){const na=g.na,duz=var_(g.glu)&&g.glu>200?na+1.6*(g.glu-100)/100:null,glk=duz!=null&&duz>=130,ag=ek.noro==='e',risk=ek.risk==='e'||na<=105||(var_(g.k)&&g.k<3.5),sinir=risk?8:10,a=[];
 a.push(A('0–10 dk','Belirtiye göre karar ver, sayıya göre değil',['Nöbet, bilinç bozukluğu, kusma, solunum sıkıntısı ağır belirtidir. Baş ağrısı, bulantı ve konfüzyon orta ağırlıktadır.',na>130?'Sodyum 130’un üstündeyken ağır belirti beklenmez: inme, nöbet, enfeksiyon gibi başka neden ara.':''],'sfeNa'));
 if(glk)a.push(A('Önce','Glukozu tedavi et',[`Glukoza göre düzeltilmiş sodyum ${n(duz,0)}: düşüklüğün çoğu glukozdan. Hipertonik tuz verme, glukoz yolunu izle.`]));
 else if(ek.noro!=='h')a.push(A(ag?'Hemen':'Ağır belirti varsa hemen','Hipertonik tuz (kıdemli hekim ile)',['%3 NaCl 150 mL, 20 dakikada damardan. Sodyumu ölç.','Belirti sürüyorsa toplam 2–3 kez yinele. Amaç ilk saatlerde 4–6 mmol/L yükselme; belirti düzelince dur.'],'ckj'));
 a.push(A('İlk 24 saat',`Sodyum ${n(na+sinir,0)} mmol/L’yi geçmesin`,[`${risk?'Demiyelinizasyon riski yüksek: 24 saatte en çok 8 mmol/L.':'24 saatte en çok 10, 48 saatte en çok 18 mmol/L.'}`,risk?'':'Sodyum 105 ve altı, düşük potasyum, alkol, malnütrisyon ya da ileri karaciğer hastalığında sınır 8’dir.','Sınır aşılırsa hipertonik sıvıyı durdur; %5 dekstroz ve/veya desmopressin için nefroloji/endokrini ara.'],risk?'ksn':'sfeNa'));
 a.push(A('Tedaviden önce örnek al','Nedeni ayır',['İdrar ozmolaritesi ve idrar sodyumu iste; hacim durumunu muayene et. Tiyazid, SSRI, karbamazepin ve desmopressini gözden geçir.',''],'sfeNa'));
 a.push(A('İzlem','Sodyumu sık ölç',['Aktif tedavide birkaç saatte bir ölç ve idrar çıkışını izle: idrar birden artarsa sodyum hızla yükselir.']));
 return{id:'na-d',ad:`Sodyum ${n(na,0)} mmol/L`,karar:glk?'Glukoza bağlı görünen sodyum düşüklüğü':ag?'Ağır belirtili hiponatremi: şimdi tedavi et':na<125?'Derin hiponatremi: belirtiyi hemen değerlendir':'Hiponatremi: belirti ve nedene göre ilerle',ton:ag||na<125?'acil':'uyari',eksik:[!var_(g.glu)&&'glukoz',!var_(g.k)&&'potasyum',!var_(g.tsh)&&'TSH'].filter(Boolean),soru:['noro','risk'],adim:a,cagir:'Ağır belirtide yoğun bakımı şimdi ara.',
  dusun:[['İlaç','tiyazid, SSRI, karbamazepin, desmopressin'],['Uygunsuz ADH','akciğer, beyin, ağrı, ameliyat sonrası; idrar sodyumu ve ozmolaritesi yüksek'],['Hacim azlığı ya da ödemli durum','muayene, idrar sodyumu'],['Adrenal yetersizlik','kesilmiş steroid, yüksek potasyum, düşük tansiyon; kortizol'],['Serebral tuz kaybı','subaraknoid kanama ya da kafa travması']],yanlis:['Hızlı düzeltmek.','Nedeni bilmeden sıvı kısıtlamak ya da serum fizyolojik vermek: uygunsuz ADH ile hacim azlığının tedavisi zıttır.','Beyin kanamalı hastada sıvı kısıtlamak.']}}

const ca=g=>var_(g.alb)?g.ca+.8*(4-g.alb/10):g.ca;
function yuksekCa(g,ek){const c=ca(g),agir=c>14,a=[];
 a.push(A('0–15 dk','EKG, bilinç, hacim',['Kısa QT ve ritim bozukluğu ara. Kalsiyumu albumine göre düzelt; PTH, fosfor, üre ve elektrolit iste.'],'sfeCaY'));
 a.push(A('İlk 24 saat','Sıvı ile başla',[ek.kalp==='e'?'Kalp ya da böbrek yetersizliğinde standart hacmi uygulama; dahiliye/nefroloji ile küçük hacimlerle git, gerekirse diyaliz.':'%0,9 NaCl, 24 saatte 4–6 L. Yaşlıda ve böbrek yetersizliğinde yüklenmeyi izle.','Loop diüretik kalsiyumu düşürmez; yalnız sıvı yüklenirse kullan.'],'sfeCaY'));
 a.push(A('Sıvı yetmezse','Bifosfonat',['Zoledronik asit 4 mg, 15 dakikada damardan. Böbrek yetersizliğinde daha yavaş ver, dozu azaltmayı düşün.','En düşük düzey 2–4. günde görülür. D vitamini eksikse hipokalsemi yapabilir.'],'sfeCaY'));
 a.push(A('Nedene göre','İkinci basamak',['Lenfoma, granülomatöz hastalık ya da D vitamini zehirlenmesi: prednizolon günde 40 mg.','Kalsitonin, denosumab ve kalsimimetik uzman gözetiminde.'],'sfeCaY'));
 a.push(A('FTR','Hastayı hareket ettir',['Omurilik yaralanması ve uzun yatışta neden hareketsizlik olabilir: yüklenme ve ayakta durma tedavinin parçasıdır. Tiyazid, kalsiyum ve D vitaminini durdur.']));
 return{id:'ca-y',ad:`${var_(g.alb)?'Düzeltilmiş kalsiyum':'Kalsiyum'} ${n(c)} mg/dL`,karar:agir?'Ağır hiperkalsemi: ritim ve koma riski':'Orta hiperkalsemi: tedavi genellikle gerekir',ton:'acil',eksik:[!var_(g.alb)&&'albumin',!var_(g.pth)&&'PTH',!var_(g.kre)&&'kreatinin'].filter(Boolean),soru:['kalp'],adim:a,cagir:'14 mg/dL’nin üstü, bilinç değişikliği ya da EKG bozukluğunda dahiliye/yoğun bakımı ara.',
  dusun:[['Primer hiperparatiroidi','PTH yüksek ya da baskılanmamış'],['Malignite, miyelom','PTH baskılı; kilo kaybı, protein elektroforezi'],['Hareketsizlik','yeni omurilik yaralanması, genç erkek'],['D vitamini fazlalığı, sarkoidoz','25-OH D, 1,25-OH D']],yanlis:['Hacim dolmadan furosemid vermek.']}}
function dusukCa(g,ek){const c=ca(g),ac=c<7.6||ek.belirti==='e',a=[];
 a.push(A('0–10 dk','Gerçek mi, belirtili mi?',['Ağız çevresi uyuşma, kramp, tetani, nöbet, ses kısılması sor; EKG’de uzun QT ara.',var_(g.alb)?'':'Albumin gir ya da iyonize kalsiyum iste: düşük albumin yalancı düşüklük yapar.','Magnezyum, fosfor, PTH, D vitamini ve kreatinin iste.']));
 if(ac)a.push(A('Hemen','Kalsiyum glukonat, monitörle',['%10 kalsiyum glukonat 10–20 mL, 50–100 mL %5 dekstroz içinde, 10 dakikada. Belirti geçene kadar yinelenebilir.'],'sfeCaD'),A('Ardından','Sürekli infüzyon',['100 mL %10 kalsiyum glukonatı 1 L %0,9 NaCl ya da %5 dekstroza koy, saatte 50–100 mL. Normale gelene kadar hızı ayarla.','Kalsiyum klorür yalnız santral damardan ve daha az hacimle verilir.'],'sfeCaD'));
 else a.push(A('Bugün','Ağızdan yerine koy',['Belirtisizse ağızdan kalsiyum ve nedene göre D vitamini; dozu dahiliye/endokrin ile belirle.']));
 a.push(A('Birlikte','Magnezyumu düzelt',['Magnezyum düşükse kalsiyum yanıt vermez.']));
 return{id:'ca-d',ad:`${var_(g.alb)?'Düzeltilmiş kalsiyum':'Kalsiyum'} ${n(c)} mg/dL`,karar:ac?'Ağır ya da belirtili hipokalsemi: tıbbi acil':'Hipokalsemi: belirti ve EKG’ye bak',ton:ac?'acil':'uyari',eksik:[!var_(g.alb)&&'albumin',!var_(g.mg)&&'magnezyum',!var_(g.p)&&'fosfor'].filter(Boolean),soru:['belirti'],adim:a,cagir:'Nöbet, larinks spazmı ya da ritim bozukluğunda acil ekibi çağır.',
  dusun:[['Boyun ameliyatı sonrası','PTH düşük'],['D vitamini eksikliği, böbrek yetersizliği','PTH yüksek, fosfor'],['Denosumab ya da zoledronik asit sonrası','ilaç tarihi'],['Magnezyum eksikliği','magnezyum']],yanlis:['Kalsiyumu monitörsüz ve hızlı vermek.']}}

// Yaşamla bağdaşması güç ya da olası yazım/birim hatası
const UC={glu:[10,2000],k:[1.2,10],na:[95,190],ca:[3,22]},UCAD={glu:'Glukoz',k:'Potasyum',na:'Sodyum',ca:'Kalsiyum'};
export const supheli=g=>Object.keys(UC).filter(i=>var_(g[i])&&(g[i]<UC[i][0]||g[i]>UC[i][1])).map(i=>`${UCAD[i]} ${n(g[i])}: bu değer çok sıra dışı. Önce yazımı ve birimi kontrol et, hastayı gör, örneği hemen yinele. Tedaviyi yalnız bu sayıya göre başlatma.`);
export function acilYol(g={},ek={},isaret=[]){const y=[];
 if(var_(g.glu)){if(g.glu<70)y.push(dusukGlukoz(g,ek));else if(g.glu>=250||(g.glu>=200&&krizSinif(g,ek).asidoz))y.push(yuksekGlukoz(g,ek))}
 if(var_(g.k)){if(g.k>=5.5)y.push(yuksekK(g,ek,isaret));else if(g.k<3.5)y.push(dusukK(g,ek))}
 if(var_(g.na)&&(g.na<130||(g.na<135&&ek.noro==='e')))y.push(dusukNa(g,ek));
 if(var_(g.ca)){const c=ca(g);if(c>=12)y.push(yuksekCa(g,ek));else if(c<8)y.push(dusukCa(g,ek))}
 return y.sort((a,b)=>(b.ton==='acil')-(a.ton==='acil'))}
