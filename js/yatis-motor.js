// Yatış motoru (saf: DOM yok). Derin anlatım (monografi) şeması, doğrulama, konu kartından kısa sürüm üretme,
// yatan hastalıkların listesi, okuma ilerlemesi, "Claude'a sor" derin anlatım istemi.
// Bir anlatım = sıralı bölümler (anamnezden tedaviye) ve her bölümde türlü bloklar. Düz yazı değil: her blok türü ayrı çizilir.
export const BOLUM={ozet:'Otuz saniyede',temel:'Neden olur',anamnez:'Anamnez',muayene:'Muayene',tetkik:'Tetkik',ayirici:'Ayırıcı tanı',tedavi:'Tedavi',rehab:'Rehabilitasyon',izlem:'Komplikasyon ve izlem',vizit:'Vizitte sorulur'};
export const SIRA=Object.keys(BOLUM);
// blok türü → zorunlu alanların denetimi. m: metin ya da dizi; b: isteğe bağlı küçük başlık.
const metin=x=>typeof x==='string'&&x.trim().length>0,dizi=Array.isArray;
const metinler=(a,en=1)=>dizi(a)&&a.length>=en&&a.every(metin),satirlar=(a,n,en=1)=>dizi(a)&&a.length>=en&&a.every(r=>dizi(r)&&r.length>=n&&r.every(metin));
export const BLOK={
 tez:b=>metin(b.m),                       // tek cümlelik büyük savunu
 p:b=>metin(b.m),                         // kısa paragraf
 liste:b=>metinler(b.m,2),                // madde listesi
 adim:b=>satirlar(b.m,2,2),               // sıralı adımlar [başlık, açıklama]
 sor:b=>satirlar(b.m,2,2),                // anamnez: [soru, neden sorulur / yanıt neyi gösterir]
 bulgu:b=>satirlar(b.m,2,2),              // [bulgu, anlamı]
 karar:b=>satirlar(b.m,2,2),              // [eğer…, o halde…]
 tablo:b=>metinler(b.sutun,2)&&dizi(b.satir)&&b.satir.length>=2&&b.satir.every(r=>dizi(r)&&r.length===b.sutun.length&&r.every(metin)),
 olcek:b=>metin(b.ad)&&satirlar(b.m,2,2), // ölçek/evreleme basamakları [derece, tanım]
 ilac:b=>satirlar(b.m,3,1),               // [ilaç ya da grup, etkisi, dikkat]
 uyari:b=>metinler(b.m,1),                // atlanmayacaklar
 hata:b=>metinler(b.m,1),                 // sık yapılan hata
 inci:b=>metin(b.m),                      // klinik inci
 kendin:b=>metin(b.s)&&metin(b.c)};       // kendini sına: soru + yanıt
export function dogrula(a){const h=[],e=(k,m)=>{if(!k)h.push(m)};if(!a||typeof a!=='object')return['Anlatım bir nesne değil'];
 e(/^[a-z0-9_]{2,40}$/.test(a.id||''),'id');e(metin(a.ad),'ad');e(metin(a.tez),'tez (tek cümle)');e(dizi(a.bolum)&&a.bolum.length>=6,'en az 6 bölüm');e(dizi(a.kaynak)&&a.kaynak.length>=1&&a.kaynak.every(metin),'kaynak adları');
 const gorulen=[];for(const s of dizi(a.bolum)?a.bolum:[]){e(SIRA.includes(s?.id),'bölüm kimliği tanımsız: '+s?.id);e(!gorulen.includes(s?.id),'bölüm tekrarı: '+s?.id);gorulen.push(s?.id);e(metin(s?.soru),s?.id+': soru (bölümün yanıtladığı soru)');
  e(dizi(s?.blok)&&s.blok.length>=2,s?.id+': en az 2 blok');for(const[i,b]of(dizi(s?.blok)?s.blok:[]).entries()){const d=BLOK[b?.t];e(!!d,`${s.id} blok ${i+1}: tür tanımsız (${b?.t})`);if(d)e(d(b),`${s.id} blok ${i+1} (${b.t}): alan eksik`)}}
 e(gorulen.join()===SIRA.filter(x=>gorulen.includes(x)).join(),'bölümler sırada değil: '+SIRA.join(' → '));for(const z of['ozet','anamnez','muayene','tedavi','rehab','vizit'])e(gorulen.includes(z),'zorunlu bölüm yok: '+z);
 return h}

/** Derin anlatımı henüz yazılmamış konu için konu kartından kısa sürüm (aynı tasarımda görünür, "kısa" damgalı). */
export function karttan(k){const B=(id,soru,blok)=>({id,soru,blok});return{id:k.id,ad:k.ad,en:k.en,tez:k.tani.tanim,kisa:true,guncel:k.guncel,kaynak:['Konu kartından üretilen kısa sürüm'],bolum:[
 B('ozet','Bu hastada neyi kaçırmamalıyım?',[{t:'tez',m:k.cep[0]},{t:'liste',b:'Cep',m:k.cep.slice(1)},{t:'uyari',b:'Asla atlama',m:k.bayrak}]),
 B('anamnez','Hangi hastada şüphelenirim?',[{t:'p',m:k.tani.profil},{t:'liste',b:'Şüphe ettirir',m:k.koy.suphe.length>1?k.koy.suphe:[...k.koy.suphe,k.tani.profil]}]),
 B('muayene','Tanıyı ne destekler, ne bozar?',[{t:'liste',b:'Karakteristik',m:k.tani.uclu},{t:'liste',b:'Destekler',m:k.koy.destek},{t:'hata',b:'Uyumsuz bulgular',m:k.koy.uyumsuz}]),
 B('tetkik','Hangi tetkik, ne zaman?',[{t:'bulgu',b:'Tetkik',m:k.koy.tetkik.length>1?k.koy.tetkik:[...k.koy.tetkik,['Klinik izlem','Tetkik kliniğin yerine geçmez']]},{t:'hata',b:'Tuzak',m:k.koy.tuzak}]),
 B('ayirici','Neyle karışır?',[{t:'bulgu',b:'Karışan · ayırt eden',m:k.ayir},{t:'inci',m:k.koy.tuzak[0]}]),
 B('tedavi','İlk ne yaparım?',[{t:'liste',b:'İlk yaklaşım',m:k.yonet.ilk},...(k.yonet.ilac.length?[{t:'ilac',m:k.yonet.ilac.map(([a,g])=>[a,g,'Doz ve uyarılar için güncel kılavuz'])}]:[]),{t:'uyari',b:'Danış, sevk et',m:k.yonet.sevk},{t:'hata',m:k.yonet.hata}]),
 B('rehab','FTR hekimi olarak ne yaparım?',[{t:'liste',b:'Program',m:k.yonet.rehab.length>1?k.yonet.rehab:[...k.yonet.rehab,...k.ftr]},{t:'liste',b:'FTR’yi ilgilendiren',m:k.ftr.length>1?k.ftr:[...k.ftr,...k.yonet.rehab]}]),
 B('vizit','Hocam ne sorar?',k.soru.map(q=>({t:'kendin',s:q.s,c:q.sec[q.d]+'. '+q.n})))]}}

// ---- yatan hastalıklar ----
/** Oda durumundan (O.odalar çıktısı) yatan hastalık listesi: aynı konu tek satır, altında yatak notları. */
export function yatanlar(odaListesi,KONU){const g=new Map;for(const o of odaListesi)for(const y of o.yatak){if(!y.h||!y.tani)continue;const id=y.konu&&KONU[y.konu]?y.konu:'',anahtar=id||'serbest:'+y.tani.toLocaleLowerCase('tr').trim();
  if(!g.has(anahtar))g.set(anahtar,{id,ad:id?KONU[id].ad:y.tani,not:[]});g.get(anahtar).not.push({oda:o.ad,no:y.no,hoca:y.hoca,h:y.h,k:y.k,ek:y.not})}
 return[...g.values()]}
export const notMetni=n=>`${n.oda} · yatak ${n.no} · ${n.hoca} hoca · ${n.h}`;
export const bosDurum=()=>({ok:{},gecmis:{},taslak:{}});
export function onarDurum(j){const b=bosDurum(),duz=x=>!!x&&typeof x==='object'&&!dizi(x);if(!duz(j))return b;const o={...b,...j};for(const a of['ok','gecmis','taslak'])if(!duz(o[a]))o[a]={};for(const[id,v]of Object.entries(o.ok))if(!dizi(v))delete o.ok[id];return o}
/** Okunan bölüm işaretlenir. */
export function okundu(d,id,bolum){const a=d.ok[id]??=[];if(!a.includes(bolum))a.push(bolum)}
export const ilerleme=(d,a)=>a.bolum.length?(d.ok[a.id]||[]).filter(x=>a.bolum.some(s=>s.id===x)).length/a.bolum.length:0;
/** Yaklaşık okuma süresi (dk): metin uzunluğundan. */
export const sure=a=>Math.max(2,Math.round(JSON.stringify(a.bolum).length/1100));

// ---- biçim: ==vurgu== ve **terim** ----
const kacis=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
export const bicim=s=>kacis(s).replace(/==(.+?)==/g,'<mark>$1</mark>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');

export function istem(ad){return`FTR (Fiziksel Tıp ve Rehabilitasyon) asistanı için "${ad}" konusunda, serviste yatan hastaya bakarken okunacak derin bir konu anlatımı hazırla: anamnezden tedavi ve rehabilitasyona, bilimsel ama düz yazı olmayan, bloklara bölünmüş.
Kurallar: Türkçe. İlaç dozu, yüzde, duyarlılık/özgüllük yazma; ölçek ve evreleme tanımları (MRC, Ashworth, ASIA gibi) yazılabilir. Emin olmadığını yazma. Önemli sözcükler ==böyle==, terimler **böyle**.
Yalnız tek bir JSON nesnesi döndür:
{"id":"kucuk_harf","ad":"…","tez":"hastalığı tek cümlede anlatan savunu","guncel":"YYYY-AA","kaynak":["dayandığın kılavuz ya da kitap adı"],
"bolum":[{"id":"${SIRA.join('|')}","soru":"bu bölümün yanıtladığı soru","blok":[ … ]}]}
Bölümler bu sırada; ozet, anamnez, muayene, tedavi, rehab, vizit zorunlu. Blok türleri:
{"t":"tez","m":"…"} {"t":"p","m":"…"} {"t":"liste","b":"başlık","m":["…","…"]} {"t":"adim","b":"…","m":[["adım","açıklama"]]} {"t":"sor","m":[["soru","neden sorulur"]]} {"t":"bulgu","m":[["bulgu","anlamı"]]}
{"t":"karar","m":[["eğer","o halde"]]} {"t":"tablo","b":"…","sutun":["…","…"],"satir":[["…","…"]]} {"t":"olcek","ad":"ölçek adı","m":[["derece","tanım"]]} {"t":"ilac","m":[["ilaç","etkisi","dikkat"]]}
{"t":"uyari","b":"…","m":["…"]} {"t":"hata","m":["…"]} {"t":"inci","m":"klinik inci"} {"t":"kendin","s":"soru","c":"yanıt"}`}
export function taslakOku(yazi){const a=yazi.indexOf('{'),b=yazi.lastIndexOf('}');if(a<0||b<=a)throw Error('Yapıştırılan metinde JSON bulunamadı.');let j;try{j=JSON.parse(yazi.slice(a,b+1))}catch{throw Error('JSON okunamadı. Yanıtı eksiksiz kopyala.')}
 const h=dogrula(j);if(h.length)throw Error('Anlatım eksik: '+h.slice(0,3).join('; '));j.durum='taslak';return j}
