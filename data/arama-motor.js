// Birleşik arama ve bölge içerik toplayıcısı (saf veri katmanı: tarayıcı ve Node testlerinde çalışır).
// Bir bölge adı (ör. "omuz", "diz", "bel", "boyun", "kalça", "el", "ayak", "dirsek", "sırt", "baş", "sakroiliak")
// ya da herhangi bir klinik terim/bölüm arandığında uygulamadaki tüm ilgili içerikleri kategorilere ayırarak döndürür.
import {TESTLER,T,GRUP,BOLGE,BOLGEAD,HAZIR,bolgeTest} from './testler.js';
import {BOLGELER} from './bolge-kayit.js';
import {MINDMAP} from './mindmap.js';
import {SENARYO_BOLGE} from './senaryo-kayit.js';
import {VAKALAR} from './vakalar.js';
import {RADYO} from './radyoloji.js';
import {YAPI} from './yapilar.js';
import {KAVRAM,KAVRAM_TUR} from './kavramlar.js';
import {MRC,MASH,BRUNN,TONUS,KOK,REFLEKS,NORON,PERIFERIK,METAFOR} from './klinik.js';
import {KOK_ATLAS,SINIR_TUZAK,SEVIYE_PRESET} from './noro-veri.js';

export const norm=s=>String(s??'').toLocaleLowerCase('tr')
 .replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ç/g,'c')
 .replace(/[âîû]/g,c=>({â:'a',î:'i',û:'u'}[c]))
 .replace(/[^\p{L}\d]+/gu,' ').trim();

export const kelimeler=s=>norm(s).split(/\s+/).filter(Boolean);

// Bölge eşanlamlıları: kısa sözcüklerde ("bel" ≠ "belly/belirgin", "el" ≠ "elevasyon", "si" ≠ "sinir", "bas" ≠ "basparmak")
// yanlış eşleşmeyi önlemek için kelime tabanlı denetim kullanılır.
const BOLGE_KURAL=[
 ['omuz',w=>/^omuz|^omzu|^glenohumeral|^subakromiyal|^akromiyoklavikul/.test(w)],
 ['servikal',w=>/^servikal|^boyun|^boynu/.test(w)],
 ['bas',w=>/^(bas|basi|basta|basim)$|^vestibul|^bppv$|^vertigo|^tme$|^temporomandibul|^cene|^nistagmus/.test(w)],
 ['dirsek',w=>/^dirsek|^dirseg|^olekranon|^epikondil|^kubital/.test(w)],
 ['el',w=>/^(el|eli|elde|elin|elim|eller)$|^bilek|^bileg|^karpal|^tfcc$|^tenar/.test(w)],
 ['torakal',w=>/^torakal|^sirt|^gogus|^kaburga|^skolyoz/.test(w)],
 ['lomber',w=>/^lomber|^lumbal|^lumbago|^(bel|beli|belim|belimde|belde|belden|belin|bele)$/.test(w)],
 ['si',w=>/^sakroiliak|^(si|sie)$/.test(w)],
 ['kalca',w=>/^kalca|^femoroasetabul|^asetabul|^trokanter|^kasik|^inguinal/.test(w)],
 ['diz',w=>/^(diz|dizi|dizim|dizimde|dizde|dizden|dizin|dize|dizler)$|^menisk|^patella/.test(w)],
 ['ayak',w=>/^ayak|^ayag|^asil$|^plantar|^topuk|^malleol|^tarsal|^sindesmoz/.test(w)]
];
const DOLGU=new Set(['ve','veya','ile','icin','bolge','bolgesi','eklem','eklemi','omurga','omurgasi','muayene','muayenesi','test','testi','testleri']);

export function tokenBolgeleri(tk){
 const b=[];
 for(const[id,fn]of BOLGE_KURAL)if(fn(tk))b.push(id);
 if(tk==='boyun'&&!b.includes('bas'))b.push('bas');
 return b;
}

export function eslesenBolgeler(sorgu){
 const ks=kelimeler(sorgu),cikti=[];
 if( norm(sorgu).includes('bas boyun') )cikti.push('bas');
 for(const k of ks)for(const b of tokenBolgeleri(k))if(!cikti.includes(b))cikti.push(b);
 return cikti.filter(b=>HAZIR.includes(b));
}

// Sorgudaki her kelime ya bir bölge adı ya da "eklem/omurga/ve" gibi bölge tamamlayıcısı mı?
export function safBolgeSorgusuMu(sorgu){
 const ks=kelimeler(sorgu);if(!ks.length)return false;
 let bolgeVar=false;
 for(const k of ks){const b=tokenBolgeleri(k);if(b.length)bolgeVar=true;else if(!DOLGU.has(k))return false}
 return bolgeVar;
}

// Kısa/belirsiz kelimelerde güvenli kelime eşleşmesi ("bel" ≠ "belirgin/belly", "el" ≠ "elevasyon")
const KISA_OZEL={
 bel:w=>/^(bel|beli|belim|belimde|belde|belden|belin|bele)$/.test(w),
 el:w=>/^(el|eli|elde|elin|elim|eller)$/.test(w),
 bas:w=>/^(bas|basi|basta|basim)$/.test(w),
 diz:w=>/^(diz|dizi|dizim|dizimde|dizde|dizden|dizin|dize|dizler)$/.test(w),
 si:w=>/^(si|sie)$/.test(w)
};

function tokenMetindeVar(kayit,tk){
 if(KISA_OZEL[tk])return kayit.kelime.some(KISA_OZEL[tk]);
 if(tk.length<=2)return kayit.kelimeSet.has(tk);
 if(tk.length===3)return kayit.kelime.some(w=>w.startsWith(tk));
 return kayit.metin.includes(tk);
}

function indeksle(bolgeler,parcalar){
 const ham=parcalar.filter(Boolean).join(' '),metin=norm(ham),kelime=metin?metin.split(/\s+/):[];
 return{bolgeler,metin,kelime,kelimeSet:new Set(kelime)};
}

function kayitEslesir(kayit,ks,safBolgeler){
 if(!ks.length)return false;
 if(safBolgeler.length)return kayit.bolgeler.some(b=>safBolgeler.includes(b));
 return ks.every(tk=>{
  const tb=tokenBolgeleri(tk);
  if(tb.length&&kayit.bolgeler.some(b=>tb.includes(b)))return true;
  return tokenMetindeVar(kayit,tk);
 });
}

// ---- YAPI -> bölge haritası ----
const SERVIKAL_YAPI=new Set(['kok_servikal','foramen','disk_servikal','faset_servikal','omurilik','atlas','dens','lig_trans','longus','scm','skalen_on','skalen_orta','pleksus','n_medianus','kot1','a_subclavia']);
const DIGER_YAPI=new Map();
for(const[b,m]of BOLGELER)for(const k of Object.keys(m.YAPI||{})){if(!DIGER_YAPI.has(k))DIGER_YAPI.set(k,new Set());DIGER_YAPI.get(k).add(b)}

const YAPI_LISTE=(()=>{
 const gorulen=new Set(),cikti=[];
 for(const[key,y]of Object.entries(YAPI)){
  if(gorulen.has(y))continue;gorulen.add(y);
  const bs=new Set(DIGER_YAPI.get(key)||[]);
  if(SERVIKAL_YAPI.has(key))bs.add('servikal');
  if(!bs.size)bs.add('omuz');
  for(const tid of y.test||[])if(T[tid])bs.add(T[tid].bolge);
  for(const t of TESTLER)if(t.hedef?.includes(key))bs.add(t.bolge);
  const bolgeler=[...bs];
  cikti.push({key,y,bolgeler,ix:indeksle(bolgeler,[
   'anatomi anatomik yapi',y.katman,y.ad,y.en,y.konum,y.origo,y.insertio,y.fonk,y.inn,y.palp,y.klinik,y.pato,y.gor,y.reh,
   ...(y.test||[]).map(i=>T[i]?.ad),...bolgeler.map(b=>BOLGEAD[b])
  ])});
 }
 return cikti;
})();

// ---- Uygulama modülleri ----
export const UYGULAMA_MODULLERI=[
 {id:'oda',ad:'Oda (Servis Krokisi)',yol:'#/oda',etiket:'Yataklar · hocam sorarsa · vizite hazırlık',aciklama:'Hangi odada kim yatıyor, hangi hocanın boş kadın ya da erkek yatağı var; yatan hastalıklar konu planına bağlanır.',anahtar:'oda odalar servis yatak yatan hasta hoca bos yer kadin erkek ozel oda vizit cizelge excel'},
 {id:'konu',ad:'Konu Çalışma (Bilgi Triyajı)',yol:'#/konu',etiket:'Günün planı · cep kartları · ayırıcı tanı masaları',aciklama:'Bugün ne çalışacağına uygulama karar verir: P1–P4 öncelik, beş derinlik, şikâyetten konuya, gördüğün hasta ve hocanın sorusu.',anahtar:'konu konular calisma hastalik triyaj oncelik plan cep vurgu ayirici tani tekrar gunluk hoca sordu romatoloji norolojik rehabilitasyon tedavi'},
 {id:'poliklinik',ad:'Poliklinik (Hekim Simülasyonu)',yol:'#/poliklinik',etiket:'110 hasta · 11 bölge',aciklama:'Hastayı içeri al, öykü ve kırmızı bayrakları sorgula, uygun testleri seçip uygula ve muayene notunu yaz.',anahtar:'poliklinik hekim simulasyonu hasta gorusme muayene anamnez'},
 {id:'video',ad:'Video Akademisi',yol:'#/video',etiket:'107 gerçek muayene videosu',aciklama:'Bütün bölgelerin gerçek klinik muayene videoları (Physiotutors) ve hızlı test özeti kartları.',anahtar:'video videolar akademisi gercek muayene youtube izle'},
 {id:'tahlil',ad:'Lab Masası',yol:'#/tahlil',etiket:'Biyokimya · Hemogram · Hormon · Asit-baz',aciklama:'Laboratuvar değerini yaz: derecesi, olası nedenler, eksik tetkik önerisi, birlikte okuma ve FTR’deki anlamı. Kan gazında beş adımlı asit-baz okuması ve harita.',anahtar:'lab laboratuvar tahlil kan biyokimya hemogram hormon sodyum potasyum klor kalsiyum kreatinin ck crp anemi asit baz kan gazi anyon acigi hiponatremi'},
 {id:'noro',ad:'İnteraktif Nöroloji Stüdyosu',yol:'#/noro',etiket:'C4–S4 kök · Tuzak · Seviye · Ashworth',aciklama:'Üst ve alt ekstremite dermatom/miyotom/tuzak nöropati atlası, Lezyon Nerede? nöral yol simülatörü, MRC, Ashworth, Brunnstrom ve 14 klinik lokalizasyon vakası.',anahtar:'noroloji norolojik laboratuvar kok dermatom miyotom refleks mrc ashworth brunnstrom tonus spastisite kauda miyelopati dusuk ayak'},
 {id:'yatis',ad:'Yatış (Yatan Hastalıklar)',yol:'#/yatis',etiket:'Derin anlatım · anamnezden tedaviye',aciklama:'Serviste yatan hastaların hastalıkları; oda, yatak ve hoca notuyla. Her hastalığın anamnez, muayene, tetkik, ayırıcı tanı, tedavi ve rehabilitasyon anlatımı.',anahtar:'yatis yatan hasta hastalik servis derin anlatim konu anlatimi anamnez tedavi rehabilitasyon vizit'},
 {id:'ilerleme',ad:'İlerleme ve Tekrar Takvimi',yol:'#/ilerleme',etiket:'Aralıklı tekrar · rozetler',aciklama:'Yeterlik çubukları, aralıklı tekrar takvimi, karıştırılan test çiftleri ve yanlış defteri.',anahtar:'ilerleme tekrar takvim rozet yanlis defteri xp seviye'},
 {id:'ses',ad:'Ses Kütüphanesi',yol:'#/ses',etiket:'Kayıtlı sesli anlatımlar',aciklama:'Derslerde üretilmiş ve önbelleğe alınmış Türkçe sesli anlatım kayıtları.',anahtar:'ses sesli anlatim kutuphane dinle'},
 {id:'ayarlar',ad:'Ayarlar ve Yedekleme',yol:'#/ayarlar',etiket:'Renk kombinleri · ses · yedek',aciklama:'Renk kombinleri, yazı boyutu, panel düzeni, ses ayarları ve ilerleme dışa/içe aktarma.',anahtar:'ayarlar renk kombin tema yazi boyutu yedek disa ice aktar'}
].map(m=>({...m,ix:indeksle([],[m.ad,m.etiket,m.aciklama,m.anahtar])}));

// ---- Testler ----
const TEST_LISTE=TESTLER.map(t=>({
 t,
 ix:indeksle([t.bolge],[
  'test ders 3b animasyon video hafiza',t.id,t.ad,...t.diger,BOLGEAD[t.bolge],GRUP[t.grup],t.tip,
  t.amac,t.mek,t.hareket,t.poz,t.anlam,t.sinir,t.haf?.[0],t.haf?.[1],
  ...(t.hedef||[]).map(k=>YAPI[k]?.ad)
 ])
}));

// ---- Klinik dedektif vakaları ----
const VAKA_LISTE=VAKALAR.map(v=>{
 const b=v.bolge==='boyun'?'servikal':v.bolge;
 const rad=RADYO[v.id];
 const turler=rad?[...new Set([...(rad.goruntu||[]).map(g=>g.tur),...(rad.genel||[])])]:[];
 return{
  v,bolge:b,radyo:rad,radyoTurler:turler,
  ix:indeksle([b],[
   'klinik dedektif vaka form',rad?'radyoloji rontgen xray goruntuleme':'',
   ...turler,v.id,v.ad,v.bolge,BOLGEAD[b],v.meslek,v.sikayet,
   ...(v.oyku||[]).flat(),...(v.tani||[]),...(rad?.bak||[]),rad?.neden,
   ...Object.keys(v.oz||{}).map(k=>T[k]?.ad||k)
  ])
 };
});

// ---- Mindmap dalları ----
function dalMetni(d){
 const p=[d.ad,d.ust,d.motto,...(d.tipp||[])];
 for(const s of d.satir||[])p.push(s.yer,s.tani,s.man,s.hedef,s.amac,...(s.formul||[]),...[].concat(s.test||[]).map(x=>T[x]?.ad||x));
 for(const h of d.hucre||[])p.push(h.ad,h.etiket,h.metin);
 for(const a of d.adim||[])p.push(a.ne,a.bul);
 if(d.sol)p.push(T[d.sol.test]?.ad||d.sol.test,d.sol.yer,d.sol.suphe);
 if(d.sag)p.push(T[d.sag.test]?.ad||d.sag.test,d.sag.yer,d.sag.suphe);
 if(d.denklem)p.push(...(d.denklem.arti||[]),d.denklem.sonuc);
 return p.join(' ').replace(/<[^>]+>/g,' ');
}
function dalTestleri(d){
 const s=new Set();
 const ekle=x=>{if(T[x])s.add(x)};
 for(const r of d.satir||[]){if(r.test)Array.isArray(r.test)?r.test.forEach(ekle):ekle(r.test)}
 if(d.sol?.test)ekle(d.sol.test);if(d.sag?.test)ekle(d.sag.test);
 return[...s];
}
const MINDMAP_LISTE=Object.entries(MINDMAP).flatMap(([b,mm])=>(mm.dallar||[]).map((d,i)=>({
 bolge:b,no:i+1,dal:d,baslik:mm.baslik,motto:mm.motto,testler:dalTestleri(d),
 ix:indeksle([b],['mindmap zihin haritasi algoritma',BOLGEAD[b],mm.baslik,mm.motto,dalMetni(d)])
})));

// ---- Görselli klinik kavram ve patoloji kartları ----
const KAVRAM_LISTE=Object.entries(KAVRAM).map(([id,k])=>{
 const bs=k.bolge==='genel'?HAZIR:[k.bolge];
 return{
  id,k,tur:KAVRAM_TUR[k.tur]||KAVRAM_TUR.lezyon,
  ix:indeksle(bs,[
   'klinik kavram patoloji lezyon sendrom kume kirmizi bayrak',
   k.ad,k.en,BOLGEAD[k.bolge],k.ozet,k.mekanizma,k.klinik,k.ayirici,k.goruntuleme,k.yaklasim,
   ...(k.ara||[]),...(k.testler||[]).map(t=>T[t]?.ad),...(k.yapilar||[]).map(y=>YAPI[y]?.ad)
  ])
 };
});

// ---- Nöroloji kayıtları (C4–T1 & L2–S4 kökler, periferik tuzaklar, nöral yol sendromları, ölçekler) ----
const NORO_LISTE=[
 ...KOK_ATLAS.map(x=>({
  tur:'Spinal kök & tuzak ayrımı',
  baslik:`${x.kod} kökü (${x.disk})`,
  ozet:`Miyotom: ${x.miyotom} · Dermatom: ${x.dermatom} · Refleks: ${x.refleks}. Ayırıcı: ${x.ayirici.kilit}`,
  yol:`#/noro/${x.id}`,
  ix:indeksle(x.bolgeler,['noroloji kok dermatom miyotom refleks radikulopati',x.id,x.kod,x.disk,x.miyotom,x.dermatom,x.refleks,x.uyari,x.ayirici.taklit,x.ayirici.kilit,...x.kaslar])
 })),
 ...SINIR_TUZAK.map(s=>{
  const bs=s.ekstremite==='ust'?['servikal','omuz','dirsek','el']:['lomber','kalca','diz','ayak'];
  return{
   tur:'Periferik sinir & pleksus tuzağı',
   baslik:`${s.ad} (${s.kok})`,
   ozet:`Tuzak: ${s.tuzak} · Motor: ${s.motor} · Korunan: ${s.korunan}`,
   yol:'#/noro/kok',
   ix:indeksle(bs,['noroloji periferik sinir tuzak pleksus',s.ad,s.kok,s.tuzak,s.motor,s.korunan,s.duyu,s.ayir])
  };
 }),
 ...SEVIYE_PRESET.map(p=>({
  tur:'Nöro-anatomik seviye sendromu',
  baslik:p.ad,
  ozet:p.ozet,
  yol:'#/noro/seviye',
  ix:indeksle([],['noroloji seviye lezyon nerede umn amn',p.ad,p.etiket,p.ozet,p.neden,p.tuzak])
 })),
 ...REFLEKS.map(r=>{
  const bs=/Babinski|Klonus/i.test(r[0])?['ayak']:['servikal','el'];
  return{tur:'Patolojik refleks',baslik:r[0],ozet:`${r[1]} Pozitif: ${r[2]}`,yol:'#/noro/evre',metafor:r[3],ix:indeksle(bs,['noroloji patolojik refleks ust motor noron',...r])};
 }),
 ...TONUS.map(r=>({tur:'Tonus bozukluğu',baslik:`${r[0]} (${r[1]})`,ozet:r[2],yol:'#/noro/tonus',metafor:r[4],ix:indeksle([],['noroloji tonus',...r])})),
 {tur:'Ölçek',baslik:'MRC Kas Gücü Derecelendirmesi (0–5) & Biyomekanik',ozet:MRC.map(x=>`${x[0]}: ${x[1]}`).join(' · '),yol:'#/noro/guc',ix:indeksle([],['noroloji kas gucu mrc olcek yercekimi',MRC.flat().join(' ')])},
 {tur:'Ölçek',baslik:'Modifiye Ashworth Spastisite Ölçeği (0–4) & Tardieu',ozet:MASH.map(x=>`${x[0]}: ${x[2]}`).join(' · '),yol:'#/noro/tonus',ix:indeksle([],['noroloji modifiye ashworth tardieu spastisite tonus olcek',MASH.flat().join(' ')])},
 {tur:'Evreleme',baslik:'Brunnstrom Motor İyileşme Basamakları (I–VI) & Sinerjiler',ozet:BRUNN.map(x=>`${x[0]}: ${x[1]}`).join(' · '),yol:'#/noro/evre',ix:indeksle([],['noroloji brunnstrom inme hemipleji sinerji',BRUNN.flat().join(' ')])},
 {tur:'Ayırıcı tablo',baslik:'Üst Motor Nöron ve Alt Motor Nöron Ayrımı',ozet:'Güç, tonus, refleks, Babinski, atrofi ve fasikülasyon karşılaştırması.',yol:'#/noro/seviye',ix:indeksle([],['noroloji ust alt motor noron umn amn piramidal',NORON.flat().join(' ')])}
];

// ---- Senaryo & Poliklinik (11 bölge × 10 hasta = 110 vaka, ilk aramada yüklenir ve bellekte tutulur) ----
let senaryoOnbellek=null;
async function senaryolariYukle(){
 if(senaryoOnbellek)return senaryoOnbellek;
 const hepsi=await Promise.all(SENARYO_BOLGE.map(async b=>{
  const {SENARYO}=await import(`./senaryo-${b}.js`);
  return SENARYO.map((s,i)=>({
   bolge:b,sira:i+1,s,
   bagliTestler:(s.testler||[]).filter(x=>T[x]),
   ix:indeksle([b],[
    'poliklinik hasta sikayetten teste senaryo vaka',BOLGEAD[b],s.id,s.baslik,
    s.hasta?.meslek,s.hasta?.oyku,s.sikayet?.soz,...(s.sikayet?.ipucu||[]),...(s.kirmizi||[]),
    ...(s.lokalizasyon?.yapilar||[]),s.lokalizasyon?.aciklama,
    s.patoloji?.olasi,s.patoloji?.neden,...(s.patoloji?.ayirici||[]).flatMap(a=>[a.ad,a.fark]),
    ...(s.testler||[]).map(x=>T[x]?.ad||x),s.not
   ])
  }));
 }));
 return senaryoOnbellek=hepsi.flat();
}

export {METAFOR};

export async function araTopla(hamSorgu=''){
 const sorgu=String(hamSorgu||'').trim(),ks=kelimeler(sorgu);
 if(!ks.length)return{sorgu:'',bos:true,bolgeler:[],uygulama:[],kavramlar:[],testler:[],senaryolar:[],vakalar:[],mindmap:[],videolar:[],ekVideolar:[],hafiza:[],yapilar:[],noro:[],toplam:0};

 const esBolge=eslesenBolgeler(sorgu),saf=safBolgeSorgusuMu(sorgu)?esBolge:[];
 const uygun=ix=>kayitEslesir(ix,ks,saf);

 const senaryoHavuz=await senaryolariYukle();
 const uygulama=UYGULAMA_MODULLERI.filter(m=>uygun(m.ix));
 const oncelik=b=>{const i=esBolge.indexOf(b);return i<0?99:i};
 const kavramlar=KAVRAM_LISTE.filter(x=>saf.length?saf.includes(x.k.bolge):uygun(x.ix)).sort((a,b)=>oncelik(a.k.bolge)-oncelik(b.k.bolge));
 const testler=TEST_LISTE.filter(x=>uygun(x.ix)).map(x=>x.t);
 // Bölge eşleştiyse o bölgenin testleri önce gelsin
 testler.sort((a,b)=>oncelik(a.bolge)-oncelik(b.bolge));

 const senaryolar=senaryoHavuz.filter(x=>uygun(x.ix)).sort((a,b)=>oncelik(a.bolge)-oncelik(b.bolge)||a.sira-b.sira);
 const vakalar=VAKA_LISTE.filter(x=>uygun(x.ix)).sort((a,b)=>oncelik(a.bolge)-oncelik(b.bolge));
 const mindmap=MINDMAP_LISTE.filter(x=>uygun(x.ix)).sort((a,b)=>oncelik(a.bolge)-oncelik(b.bolge)||a.no-b.no);

 const videoIsteniyor=ks.some(k=>/^video|^izle|^youtube/.test(k));
 const videolar=videoIsteniyor&&!testler.length?TESTLER:testler;
 const ekVideolar=(esBolge.includes('omuz')||ks.some(k=>/^stanford/.test(k)))?[{ad:'The Exam for Shoulder Pain (Omuz muayenesinin bütünü)',kaynak:'Stanford Medicine 25 · 10:22 · İngilizce',url:'https://www.youtube.com/watch?v=VcCAHbiEcZo'}]:[];

 const hafiza=[];
 const yapilar=YAPI_LISTE.filter(x=>uygun(x.ix)).sort((a,b)=>Math.min(...a.bolgeler.map(oncelik))-Math.min(...b.bolgeler.map(oncelik)));
 const noro=NORO_LISTE.filter(x=>uygun(x.ix));

 // Eşleşen bölge kartları: doğrudan bölge adı yazıldıysa o bölgeler; değilse sonuçların yoğunlaştığı tek bölge varsa o bölge de modül kartı olarak sunulur
 const bolgeler=[...esBolge];
 const bolgeKartSayisi=bolgeler.length+uygulama.length;
 const toplam=bolgeKartSayisi+kavramlar.length+testler.length+senaryolar.length+vakalar.length+mindmap.length+videolar.length+ekVideolar.length+yapilar.length+noro.length;

 return{sorgu,bos:false,safBolge:saf.length===1?saf[0]:null,bolgeler,uygulama,kavramlar,testler,senaryolar,vakalar,mindmap,videolar,ekVideolar,hafiza,yapilar,noro,toplam};
}

export {BOLGE,BOLGEAD,HAZIR,bolgeTest,GRUP};
