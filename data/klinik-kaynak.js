// Kullanıcının sağladığı kitap listesi. Bunlar bibliyografik yönlendirmedir; kitap metni değildir.
export const GRUPLAR=[['genel','Genel FTR'],['dahiliye','Dahiliye'],['kardiyo','Kardiyoloji'],['noro','Nörorehabilitasyon'],['agri','Ağrı / omurga'],['spor','Spor / egzersiz'],['pediatri','Pediatrik FTR'],['romato','Romatoloji'],['ortez','Ortez / protez'],['kardiyak','Kardiyopulmoner rehab']];
const b=(id,grup,ad,yazar,tur,odak,etiket)=>({id,grup,ad,yazar,tur,odak,etiket});
export const KITAPLAR=[
 b('braddom','genel',"Braddom's Physical Medicine and Rehabilitation",'','derin','Genel FTR uzmanlık başvurusu','ftr rehabilitasyon inme spastisite kas iskelet omurilik romatoloji'),
 b('frontera','genel','Essentials of Physical Medicine and Rehabilitation','Walter R. Frontera','klinik','Vaka odaklı genel FTR başvurusu','ftr rehabilitasyon kas iskelet ağrı osteoartrit gonartroz omuz bel spastisite'),
 b('pocket','dahiliye','Pocket Medicine: The Massachusetts General Hospital Handbook of Internal Medicine','Marc S. Sabatine','cep','Nöbet, elektrolit, metabolik acil, anemi, tromboz','şeker glukoz hiperglisemi hipoglisemi dka hhs diyabet insülin potasyum hiperkalemi hipokalemi sodyum böbrek enfeksiyon anemi dvt emboli'),
 b('washington','dahiliye','The Washington Manual of Medical Therapeutics','','cep','Yatan hastada değerlendirme ve tedavi yaklaşımı','şeker glukoz hiperglisemi hipoglisemi dka hhs diyabet potasyum hiperkalemi böbrek enfeksiyon anemi dvt emboli'),
 b('cmdt','dahiliye','CURRENT Medical Diagnosis & Treatment','','klinik','Tanı ve tedavinin güncel klinik başvurusu','diyabet hiperglisemi hipoglisemi dka hhs şeker hipertansiyon anemi potasyum enfeksiyon böbrek'),
 b('harrison','dahiliye',"Harrison's Principles of Internal Medicine",'','derin','Patofizyoloji ve karmaşık ayırıcı tanı','diyabet hiperglisemi metabolik kriz potasyum vaskülit anemi enfeksiyon böbrek'),
 b('cecil','dahiliye','Goldman-Cecil Medicine','','derin','İç hastalıklarında klinik ayrıntı','diyabet elektrolit hiperglisemi potasyum enfeksiyon böbrek anemi'),
 b('hacettepe','dahiliye','Hacettepe İç Hastalıkları Kitabı','','derin','Türkçe iç hastalıkları başvurusu','diyabet potasyum hiperglisemi enfeksiyon böbrek'),
 b('ilicin','dahiliye','İliçin İç Hastalıkları','','derin','Türkçe iç hastalıkları başvurusu','diyabet potasyum hiperglisemi enfeksiyon böbrek'),
 b('griffin','kardiyo','Manual of Cardiovascular Medicine','Brian P. Griffin','cep','Servis, konsültasyon ve kardiyoloji rotasyonu','göğüs ağrısı kalp yetmezliği dispne koroner aritmi af hipertansiyon ekg'),
 b('thaler','kardiyo',"The Only EKG Book You'll Ever Need",'Malcolm S. Thaler','klinik','Sistematik EKG yorumlama','ekg elektrokardiyografi aritmi af blok iskemi hiperkalemi potasyum'),
 b('lilly','kardiyo','Pathophysiology of Heart Disease','Leonard S. Lilly','klinik','Kalp hastalıklarının mekanizması','kalp yetmezliği hipertansiyon koroner kapak aritmi'),
 b('braunwald','kardiyo',"Braunwald's Heart Disease: A Textbook of Cardiovascular Medicine",'','derin','Karmaşık kardiyoloji soruları','aritmi kalp yetmezliği koroner göğüs ağrısı hipertansiyon'),
 b('hurst','kardiyo',"Hurst's The Heart",'','derin','Kardiyoloji ayrıntılı başvuru','aritmi kalp yetmezliği koroner hipertansiyon'),
 b('stroke','noro','Stroke Recovery and Rehabilitation','Joel Stein ve ark.','klinik','İnme ve işlevsel rehabilitasyon','inme svo hemipleji spastisite disfaji afazi'),
 b('spinal','noro','Spinal Cord Medicine','Steven Kirshblum, Vernon W. Lin','klinik','Omurilik yaralanması ve komplikasyonları','omurilik parapleji tetrapleji nörojen mesane disrefleksi bası yarası'),
 b('brain','noro','Brain Injury Medicine: Principles and Practice','Nathan D. Zasler','derin','Beyin hasarı, biliş ve davranış','travmatik beyin hasarı kognitif ajitasyon'),
 b('botulinum','noro','Atlas of Botulinum Toxin Injection','Wolfgang Jost','klinik','Botulinum toksin ve anatomik hedefler','spastisite botoks botulinum distoni kas'),
 b('bogduk','agri','Clinical and Radiological Anatomy of the Lumbar Spine','Nikolai Bogduk','derin','Lomber anatomi ve biyomekanik','bel lomber radikülopati disk spinal omurga faset'),
 b('furman','agri','Atlas of Image-Guided Spinal Procedures','Michael B. Furman','derin','Görüntüleme eşliğinde omurga girişimleri','enjeksiyon epidural faset sakroiliak omurga'),
 b('bonica','agri',"Bonica's Management of Pain",'','derin','Ağrı mekanizmaları ve tedavi','ağrı nöropatik ağrı algoloji'),
 b('benzon','agri','Practical Management of Pain','Honorio T. Benzon','klinik','Pratik ağrı yönetimi','ağrı nöropatik ağrı algoloji'),
 b('maigne','agri','Diagnosis and Treatment of Pain of Vertebral Origin','Robert Maigne','derin','Vertebral ağrı muayenesi','bel boyun omurga manuel mobilizasyon'),
 b('brukner','spor',"Brukner & Khan's Clinical Sports Medicine",'','klinik','Kas-iskelet yaralanmaları ve spora dönüş','omuz diz kalça tendinopati menisküs rotator spor yaralanma'),
 b('kisner','spor','Therapeutic Exercise: Foundations and Techniques','Carolyn Kisner, Lynn Allen Colby','klinik','Egzersiz seçimi ve progresyon','egzersiz fleksibilite kas güçlendirme osteoartrit gonartroz bel omuz rehabilitasyon'),
 b('maxey','spor','Rehabilitation for the Postsurgical Orthopedic Patient','Lisa Maxey, Jim Magnusson','klinik','Ameliyat sonrası rehabilitasyon','protez menisküs rotator manşet ön çapraz bağ cerrahi'),
 b('pediatric','pediatri','Pediatric Rehabilitation: Principles and Practice','Michael A. Alexander, Dennis J. Matthews','klinik','Pediatrik rehabilitasyon','serebral palsi spina bifida skolyoz brakiyal pleksus nöromüsküler'),
 b('miller','pediatri','Cerebral Palsy','Freeman Miller','derin','Yürüme analizi ve serebral palsi','serebral palsi cp ortez yürüme spastisite'),
 b('west','romato','Rheumatology Secrets','Sterling West','cep','Vizit soruları ve ayırıcı tanı','romatoloji vaskülit wegener gpa granülomatoz sjögren ra lupus ankilozan spondilit aksiyel spa'),
 b('oxford','romato','Oxford Handbook of Rheumatology','','cep','Romatolojik tanı, takip ve ilaç başvurusu','romatoloji vaskülit wegener gpa sjögren lupus romatoid artrit spondilit dmard'),
 b('atlas-spa','romato','Atlas of Spondyloarthritis','','derin','Sakroiliak ve aksiyel görüntüleme','ankilozan spondilit spondiloartrit sakroiliit mr asas'),
 b('orthoses','ortez','Atlas of Orthoses and Assistive Devices','AAOS / John D. Hsu','klinik','Ortez ve yardımcı cihaz seçimi','ortez afo kafo korse düşük ayak'),
 b('amputations','ortez','Atlas of Amputations and Limb Deficiencies','','derin','Amputasyon ve protez bileşenleri','amputasyon protez güdük'),
 b('perry','ortez','Gait Analysis: Normal and Pathological Function','Jacquelin Perry','klinik','Normal ve patolojik yürüme','yürüme yürüyüş gait biyomekanik'),
 b('foldi','ortez',"Földi's Textbook of Lymphology",'','derin','Lenfödem rehabilitasyonu','lenfödem ödem onkoloji'),
 b('aacvpr','kardiyak','Guidelines for Cardiac Rehabilitation Programs','AACVPR','klinik','Kardiyak rehabilitasyon ve işlevsel değerlendirme','kardiyak rehabilitasyon kalp enfarktüsü bypass egzersiz kpet'),
 b('acsm','kardiyak',"ACSM's Guidelines for Exercise Testing and Prescription",'ACSM','klinik','Egzersiz testi, reçete ve güvenlik','egzersiz kardiyak rehabilitasyon metabolik diyabet kpet met')
];
// Kılavuz bağlantıları 25.12.2026 tarihinde kontrol edildi. Tanı/tedavi emri değildir.
export const KILAVUZ={
 kriz:{ad:'Hyperglycaemic crises in adults with diabetes: a consensus report (2024)',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11343900/',bolum:'Tanı kriterleri; tedavi yaklaşımları (Şekil 2 ve 4)',tip:'Uluslararası konsensüs'},
 ada:{ad:'ADA Standards of Care in Diabetes — 2026, Bölüm 6',url:'https://diabetesjournals.org/care/article/49/Supplement_1/S132/163927/6-Glycemic-Goals-Hypoglycemia-and-Hyperglycemic',bolum:'Hipoglisemi ve hiperglisemik krizler',tip:'Kılavuz'},
 ukka:{ad:'UK Kidney Association — Hyperkalaemia in Hospital, 2023',url:'https://guidelines.ukkidney.org/hyperkalaemia/11-1-ii-hyperkalaemia-in-hospital/11-1-2-ii-hyperkalaemia-in-hospital-14-1-14-2/',bolum:'14.1–14.2: EKG ve kardiyak monitörizasyon',tip:'Kılavuz'},
 ukkaAlg:{ad:'UKKA — Management of Hyperkalaemia in Adults, 2023',url:'https://www.ukkidney.org/sites/renal.org/files/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20191223_0.pdf#page=167',bolum:'Ek 7: Hastane acil yaklaşımı',tip:'Kılavuz'},
 esc:{ad:'European Society of Cardiology — Clinical Practice Guidelines',url:'https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines',bolum:'Kardiyoloji klinik kılavuz kataloğu',tip:'Kılavuz kataloğu'},
 tkd:{ad:'Türk Kardiyoloji Derneği — Kılavuzlar',url:'https://www.tkd.org.tr/menu/4/kilavuzlar',bolum:'Ulusal ve uluslararası kardiyoloji kılavuzları',tip:'Kılavuz kataloğu'},
 ftr:{ad:'FTR Online',url:'https://www.ftronline.com/',bolum:'Konu ve seminer kataloğu; erişim koşullarına göre',tip:'Kaynak kataloğu'}
};
export const SINYAL={
 hiperglisemi:{ad:'Yüksek glukoz · hiperglisemik krizleri dışla',grup:'dahiliye',pubmed:'diabetic ketoacidosis hyperosmolar hyperglycemic state consensus treatment',ara:'hiperglisemi diyabet dka hhs glukoz şeker steroid',once:'Belirgin hiperglisemide klinik durumu gecikmeden değerlendir; bilinç değişikliği, kusma, dehidratasyon veya solunum değişikliği varsa acil değerlendirme gerekir.',dusun:['Diyabetik ketoasidoz (DKA): ketoz ve metabolik asidoz da aranır.','Hiperozmolar hiperglisemik durum (HHS) ve örtüşen tablolar; tek şeker ölçümüyle tanı konmaz.','Enfeksiyon, insülinin atlanması, akut hastalık ve ilaçlar gibi tetikleyiciler.'],bak:['Vital bulgular, bilinç, hidrasyon ve yeniden doğrulanmış glukoz.','Kan beta-hidroksibütirat/keton, venöz kan gazı (pH ve bikarbonat), elektrolitler (özellikle potasyum).','Kreatinin, osmolalite ve tetikleyici nedenin değerlendirilmesi.'],tedavi:'Kriz tedavisinde sıvı, insülin, elektrolit yönetimi ve tetikleyici nedenin tedavisi birlikte planlanır. Uygulama hızı ve doz için acil kurum protokolü, kalp/böbrek işlevi, potasyum ve uzman değerlendirmesi gerekir. Sadece glukoz değerinden tedavi emri oluşturulmaz.',kitap:['pocket','washington','cmdt','harrison'],kilavuz:['kriz','ada']},
 hipoglisemi:{ad:'Düşük glukoz · hipoglisemi',grup:'dahiliye',pubmed:'hypoglycemia diabetes hospital management guideline',ara:'hipoglisemi düşük glukoz düşük şeker insülin',once:'Hipoglisemiyi gecikmeden değerlendir ve kurumun hipoglisemi protokolünü uygula. Bilinç/yutma bozukluğu varsa ağızdan sıvı veya gıda verme; acil ekip desteği al.',dusun:['<70 mg/dL klinik olarak önemlidir; <54 mg/dL düzey 2 hipoglisemidir.','Yardım gerektiren ciddi işlev/bilinç bozukluğu, glukoz değerinden bağımsız ağır hipoglisemi olabilir.','İnsülin, ilaçlar, beslenme ve böbrek işlevi ile ilişkisini değerlendir.'],bak:['Bilinç ve güvenli yutma, glukoz doğrulaması, zamanında tekrar ölçüm.','Tedavi ve beslenme zamanı, tekrarlama riski.'],tedavi:'Güvenli yutabilen uyanık hastada oral glukoz; ağızdan alamıyorsa acil kurum protokolü. Tedavi sonrası yeniden ölçüm ve nedenin değerlendirilmesi gerekir.',kitap:['pocket','washington','cmdt'],kilavuz:['ada']},
 hiperkalemi:{ad:'Yüksek potasyum · hiperkalemi',grup:'dahiliye',pubmed:'hyperkalemia acute treatment hospital guideline',ara:'hiperkalemi potasyum ekg aritmi böbrek',once:'Potasyum ≥6,0 mmol/L ise hastanede 12 derivasyonlu EKG ile acil değerlendirme; ≥6,5 mmol/L, EKG değişikliği veya klinik bozulmada acil ekip ve monitörizasyon gerekir.',dusun:['Böbrek işlevi, potasyum yükselten ilaçlar, asidoz ve hücre hasarı.','Hemoliz/örnek hatası olasılığı; acil risk varsa değerlendirmeyi geciktirme.'],bak:['Vital bulgular, 12 derivasyonlu EKG ve gerektiğinde kardiyak monitörizasyon.','Kreatinin, asit-baz durumu, potasyumun yeniden doğrulanması ve önceki değerler.'],tedavi:'Kardiyak risk, potasyumun hücre içine kaydırılması/uzaklaştırılması ve nedenin düzeltilmesi uzman ekip ve acil protokolle birlikte yönetilir. Otomatik ilaç veya doz önerilmez.',kitap:['pocket','washington','thaler','cmdt'],kilavuz:['ukka','ukkaAlg']}
};
export const REHBER_TARIH='25.12.2026';
// Aramada anlam taşımayan sözcükler (norm() çıktısıyla karşılaştırılır): uygulamadaki BÜTÜN aramalar bu tek kümeyi kullanır.
// (public/rag/sources.mjs ayrı liste tutar: bulut sunucusu ../data içe aktaramaz, İngilizceyi de kapsar.)
export const DOLGU=new Set('nedir nasil neden hangi ne ve ile veya ya da de mi bir bu icin hasta hastasi hastada hastalik hastaligi hastaliginda tedavi tedavisi tedavisinde tani tanisi tanisinda ayirici belirtileri bulgulari yapilir olmali olan olur hakkinda farki fark arasindaki yaklasim rehabilitasyon rehabilitasyonu nelerdir kisa ozet sonra sonrasi once oncesi'.split(' '));
export const norm=s=>String(s??'').toLocaleLowerCase('tr').replace(/[ıİi̇]/g,'i').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/[^a-z0-9]+/g,' ').trim();
const oncelik={cep:0,klinik:1,derin:2};
export function kitapAra(q='',grup='',tur=''){
 const ar=norm(q),kelime=ar.split(' ').filter(x=>x.length>1);
 return KITAPLAR.filter(k=>(!grup||grup===k.grup)&&(!tur||tur===k.tur)).map(k=>{
  const h=norm([k.ad,k.yazar,k.odak,k.etiket,GRUPLAR.find(x=>x[0]===k.grup)?.[1]].join(' '));
  const puan=!ar?1:(h.includes(ar)?100:0)+kelime.filter(x=>h.includes(x)).length;
  return{k,puan};
 }).filter(x=>x.puan).sort((a,b)=>b.puan-a.puan||oncelik[a.k.tur]-oncelik[b.k.tur]).map(x=>x.k)
}
export function konuSinyali(q){
 const n=norm(q);
 if(/\b(hipoglisemi|hypoglycemia)\b|dusuk (kan )?(seker|glukoz)/.test(n))return 'hipoglisemi';
 if(/\b(hiperglisemi|hyperglycemia|dka|hhs)\b|ketoasidoz|yuksek (kan )?(seker|glukoz)|glukoz\s+[2-9]\d{2}\b|sekeri?\s+[2-9]\d{2}\b/.test(n))return 'hiperglisemi';
 if(/\b(hiperkalemi|hyperkalemia)\b|yuksek potasyum/.test(n))return 'hiperkalemi';
 return '';
}
export function labSinyal(g={}){
 const r=[],glu=g.glu,k=g.k;
 if(typeof glu==='number'&&Number.isFinite(glu)&&glu>=200)r.push({id:'hiperglisemi',etiket:'Glukoz',deger:glu,birim:'mg/dL',acil:glu>=400}); // 400 mevcut Lab masası uyarı sınırı; tanı sınırı değil.
 if(typeof glu==='number'&&Number.isFinite(glu)&&glu>=0&&glu<70)r.push({id:'hipoglisemi',etiket:'Glukoz',deger:glu,birim:'mg/dL',acil:true});
 if(typeof k==='number'&&Number.isFinite(k)&&k>=5.5)r.push({id:'hiperkalemi',etiket:'Potasyum',deger:k,birim:'mmol/L',acil:k>=6});
 return r.sort((a,b)=>Number(b.acil)-Number(a.acil))
}
export const kitapUrl=k=>'https://books.google.com/books?q='+encodeURIComponent(k.ad+(k.yazar?' '+k.yazar:''));
// Sorgunun anlam taşıyan sözcükleri. yedek: hepsi dolguysa süzülmemiş sözcükler döner (boş sonuç yerine tam eşleşme denensin).
export const anlamli=(q,enAz=3,yedek=false)=>{const w=norm(q).split(' ').filter(x=>x.length>=enAz),o=w.filter(x=>!DOLGU.has(x));return o.length||!yedek?o:w};
// Sorguyla eşleşen kılavuz anahtarları: klinik sinyal varsa onun kılavuzları, yoksa ad/bölüm eşleşmesi. Kaynak masası ve palet aynı işlevi kullanır.
export function kilavuzAra(q){const s=konuSinyali(q);if(s)return SINYAL[s].kilavuz.filter(k=>KILAVUZ[k]);const t=anlamli(q);return Object.keys(KILAVUZ).filter(k=>k!=='ftr'&&t.some(x=>norm(KILAVUZ[k].ad+' '+KILAVUZ[k].bolum).includes(x)))}
