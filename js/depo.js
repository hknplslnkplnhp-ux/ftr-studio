// Tek durum deposu: localStorage. Sunucuya kişisel veri gönderilmez.
const K='ftr-studio-v2',GUN=864e5,ARA=[1,3,7,14,30];
export const YET={anatomi:'Anatomi',manuel:'Manuel muayene',test:'Özel testler',muhakeme:'Klinik muhakeme',goruntu:'Görüntüleme',tedavi:'Tedavi',rehab:'Rehabilitasyon',form:'Dokümantasyon'};
const bos=()=>({xp:0,odul:{},ders:{},yanlis:[],yet:{},karisik:{},vaka:{},not:{},form:{},panel:{sol:250,sag:330,alt:210,solAc:true,sagAc:true,altAc:false},ayar:{yazi:1,tema:'auslander',seviye:'asistan',ses:true,hiz:1,duzey:.9},sonuc:[],son:null});
// Bozuk ya da eski biçimli kayıt uygulamayı çökertmesin, ekrana NaN/undefined çıkmasın: türü tutmayan alan varsayılana döner; bilinmeyen alanlar korunur.
const duz=x=>!!x&&typeof x==='object'&&!Array.isArray(x),say=Number.isFinite;
export function onar(j){const b=bos();if(!duz(j))return b;const o={...b,...j};o.xp=say(+j.xp)&&+j.xp>0?Math.floor(+j.xp):0;
 for(const k of['odul','ders','yet','karisik','vaka','not','form'])if(!duz(o[k]))o[k]={};
 for(const k of['yanlis','sonuc'])o[k]=Array.isArray(o[k])?o[k].filter(duz):[];
 for(const[k,v]of Object.entries(o.ders))if(!duz(v))delete o.ders[k];
 for(const[k,v]of Object.entries(o.yet))if(!Array.isArray(v)||v.length!==2||!v.every(say))delete o.yet[k];
 for(const a of['karisik','vaka'])for(const[k,v]of Object.entries(o[a]))if(!say(v))delete o[a][k];
 for(const a of['panel','ayar']){o[a]={...b[a],...(duz(j[a])?j[a]:{})};for(const k in b[a]){const v=o[a][k];if(typeof v!==typeof b[a][k]||typeof v==='number'&&!say(v))o[a][k]=b[a][k]}}
 return o}
let s=bos();try{const j=JSON.parse(localStorage.getItem(K));if(j)s=onar(j);else{const e=JSON.parse(localStorage.getItem('ftr-studio-v1'))?.stats;if(e){s.xp=e.xp||0;for(const id of e.learned||[])s.ders[id]={okundu:Date.now()}}}}catch{}
const dinle=new Set;let hataVar=false;
// Başka sekme kaydedince bu sekmenin eski kopyası onun üstüne yazmasın: kayıt yeniden okunur. Olay yalnız ÖTEKİ sekmelerde doğar (döngü olmaz);
// sayfa yeniden çizilmez, açık form ve yazılmakta olan alan bozulmaz; yeni veri bir sonraki çizimde görünür.
if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('storage',e=>{if(e.key!==K||!e.newValue||e.storageArea!==localStorage)return;try{const j=JSON.parse(e.newValue);if(j)s=onar(j)}catch{}});
export const D=()=>s;export const degisince=f=>dinle.add(f);
export function kaydet(sessiz){try{localStorage.setItem(K,JSON.stringify(s));hataVar=false}catch{hataVar=true}if(!sessiz)dinle.forEach(f=>f(s))}
export const kayitHatasi=()=>hataVar;
export const seviye=()=>1+Math.floor(Math.sqrt(s.xp/60));
export const seviyeXp=n=>60*(n-1)**2;
// XP aynı başarı için yalnız bir kez verilir
export function odul(anahtar,xp){if(s.odul[anahtar])return 0;s.odul[anahtar]=Date.now();s.xp+=xp;return xp}
export function cevap({id,tur,yet='test',dogru,soru,neden,secilen,dogruCevap,karisan}){const y=s.yet[yet]??=[0,0];y[1]++;if(dogru)y[0]++;
 if(id){const d=s.ders[id]??={};d.kademe=dogru?Math.min((d.kademe??-1)+1,4):0;d.sonraki=Date.now()+(dogru?ARA[d.kademe]:.25)*GUN;d[dogru?'dogru':'yanlis']=(d[dogru?'dogru':'yanlis']||0)+1}
 if(dogru)odul(`${tur}:${id||''}:${soru}`,10);else{s.yanlis.unshift({id,tur,soru,neden,secilen,dogruCevap,z:Date.now()});s.yanlis.length=Math.min(s.yanlis.length,200);if(karisan&&id){const k=[id,karisan].sort().join('|');s.karisik[k]=(s.karisik[k]||0)+1}}
 s.sonuc.unshift({id,tur,dogru,z:Date.now()});s.sonuc.length=Math.min(s.sonuc.length,400);kaydet()}
export function okundu(id){const d=s.ders[id]??={};if(!d.okundu){d.okundu=Date.now();d.sonraki??=Date.now()+GUN;odul('ders:'+id,15);kaydet()}}
export const vadesi=()=>Object.entries(s.ders).filter(([,d])=>d.sonraki&&d.sonraki<=Date.now()).sort((a,b)=>a[1].sonraki-b[1].sonraki).map(([id])=>id);
export const karisan=()=>Object.entries(s.karisik).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]).map(([k,n])=>({cift:k.split('|'),n}));
export const ROZET=[['ilk','İlk muayene','Bir testi tamamla',()=>Object.values(s.ders).some(d=>d.okundu)],['ikiz','İkizleri ayıran','Neer ve Hawkins’i en az birer kez doğru bil',()=>s.ders.neer?.dogru&&s.ders.hawkins?.dogru],['omuz','Omuz turu','Omuzun 14 testinin tümünü çalış',()=>'neer hawkins arc jobe full drop er lift belly speed yergason cross app rel'.split(' ').every(k=>s.ders[k]?.okundu)],['boyun','Boyun turu','Servikal testlerin tümünü çalış',()=>'spurling distraksiyon bakody ultt lhermitte hoffmann frt sharp ccft adson roos'.split(' ').every(k=>s.ders[k]?.okundu)],['dedektif','Dedektif','Üç vakayı 70 ve üstüyle çöz',()=>Object.values(s.vaka).filter(v=>v>=70).length>=3],['emin','Güvenli el','Hiç kritik adım atlamadan bir vaka çöz',()=>!!s.odul['guvenli']],['noro','Nöro-lokalizatör','Nöroloji laboratuvarında 5 klinik lokalizasyon vakası çöz',()=>!!s.odul['noro']],['kalem','Temiz form','Bir formu eksiksiz doldur',()=>!!s.odul['form']]];
// Yedek varsayılan olarak hasta kaydı (oda) içermez; kullanıcı açıkça isterse girer.
// Servisten gelen serbest metin de hasta kaydı sayılır: Oda'dan istek defterine düşen tanılar (oda:true) ve Yatış notları (not['yt:…']).
const odaIstek=x=>!!x&&x.oda===true,ytNot=k=>k.startsWith('yt:');
export const hastasiz=v=>{const{oda,...y}=v;if(y.not)y.not=Object.fromEntries(Object.entries(y.not).filter(([k])=>!ytNot(k)));if(y.konu&&Array.isArray(y.konu.istek))y.konu={...y.konu,istek:y.konu.istek.filter(x=>!odaIstek(x))};return y};
/** Servisten kalan serbest metni siler ("Bütün hastaları sil"). */
export function odaIziSil(){for(const k of Object.keys(s.not||{}))if(ytNot(k))delete s.not[k];if(Array.isArray(s.konu?.istek))s.konu.istek=s.konu.istek.filter(x=>!odaIstek(x))}
export const disaAktar=(hastaDahil=false)=>JSON.stringify({surum:2,tarih:new Date().toISOString(),veri:hastaDahil?s:hastasiz(s)},null,1);
export function iceAktar(t){const j=JSON.parse(t);if(j?.surum!==2||typeof j.veri?.xp!=='number'||typeof j.veri.ders!=='object')throw Error('Bu dosya FTR STUDIO yedeği değil.');const e=s;s=onar(j.veri);if(!j.veri.oda){if(e.oda)s.oda=e.oda;for(const[k,v]of Object.entries(e.not||{}))if(ytNot(k)&&!(k in s.not))s.not[k]=v;const ei=(Array.isArray(e.konu?.istek)?e.konu.istek:[]).filter(odaIstek);if(ei.length&&s.konu&&typeof s.konu==='object'){const l=Array.isArray(s.konu.istek)?s.konu.istek:[];s.konu.istek=[...ei.filter(x=>!l.some(y=>y&&y.ad===x.ad)),...l]}} // hastasız yedek, cihazdaki servisi ve servis notlarını silmez
 kaydet()}
export function sifirla(){s={...bos(),panel:s.panel,ayar:s.ayar};try{localStorage.removeItem('ftr-tahlil')}catch{}kaydet()} // Lab masasının son değerleri ayrı anahtarda durur: o da silinir
