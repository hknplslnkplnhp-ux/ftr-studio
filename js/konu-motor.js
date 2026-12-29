// Konu çalışma motoru (saf: DOM yok, depo yok). js/konu.js, tests/konu.test.mjs ve taslak içe aktarma aynı işlevleri kullanır.
// Fikir: "bilgi triyajı". Her konu P1–P4 sınıfı taşır; günlük sıra beş ölçütten hesaplanır (sıklık, atlanma riski, pratikte
// kullanım, kişisel eksik, rotasyon) + bugün görülen hasta ve hocanın sorusu öne çeker. Ağırlıklar tasarım kararıdır,
// doğrulanmış bir klinik puan değildir. Atlanması tehlikeli (acil) konular puandan bağımsız en üstte tutulur.
export const GUN=864e5,ARA=[1,3,7,14,30];
export const SEVIYE=[null,{ad:'Tanı',uzun:'Hastalığı tanı',dk:1},{ad:'Tanı koy',uzun:'Tanı koymayı öğren',dk:3},{ad:'Ayır',uzun:'Ayırıcı tanı yap',dk:3},{ad:'Yönet',uzun:'Tedaviyi yönet',dk:5},{ad:'Uzmanlaş',uzun:'İleri bilgiler',dk:0}];
export const YET={anatomi:'Klinik anatomi',anamnez:'Anamnez',muayene:'Fizik muayene',tani:'Tanı',ayirici:'Ayırıcı tanı',tetkik:'Laboratuvar ve görüntüleme',tedavi:'Tedavi ve rehabilitasyon'};
export const PAD={1:'Mutlaka bil',2:'İyi bil',3:'Tanı',4:'Gerekince araştır'};
export const YER=['Servis','Poliklinik','Konsültasyon'];
export const AGIRLIK={sik:.25,risk:.2,pratik:.2,eksik:.2,rot:.15};

export const bosDurum=()=>({k:{},yet:{},gun:[],hoca:[],istek:[],taslak:{},yildiz:{},rot:'',sure:30});
const duz=x=>!!x&&typeof x==='object'&&!Array.isArray(x),dizi=Array.isArray,say=Number.isFinite;
/** Bozuk kayıt sayfayı düşürmesin: türü tutmayan alan varsayılana döner. */
export function onarDurum(j){const b=bosDurum();if(!duz(j))return b;const o={...b,...j};
 for(const a of['k','yet','taslak','yildiz'])if(!duz(o[a]))o[a]={};
 for(const a of['gun','hoca','istek'])o[a]=dizi(o[a])?o[a].filter(duz):[];
 for(const[id,v]of Object.entries(o.k)){if(!duz(v)){delete o.k[id];continue}if(!duz(v.tm))v.tm={};if(!duz(v.kart))v.kart={}}
 for(const[f,v]of Object.entries(o.yet))if(!dizi(v)||v.length!==2||!v.every(say))delete o.yet[f];
 if(typeof o.rot!=='string')o.rot='';if(![15,30,60].includes(o.sure))o.sure=30;return o}

// ---- içerik doğrulama (kütüphane testi + "Claude'a sor" taslağı aynı kapıdan geçer) ----
const metin=x=>typeof x==='string'&&x.trim().length>0,metinler=(a,en=1)=>dizi(a)&&a.length>=en&&a.every(metin);
const cift=(a,en=1)=>dizi(a)&&a.length>=en&&a.every(x=>dizi(x)&&x.length>=2&&metin(x[0])&&metin(x[1]));
export function dogrula(k,moduller){const h=[],e=(kosul,m)=>{if(!kosul)h.push(m)};if(!duz(k))return['Konu bir nesne değil'];
 e(/^[a-z0-9_]{2,40}$/.test(k.id||''),'id küçük harf/rakam/alt çizgi olmalı');e(metin(k.ad),'ad yok');
 e(!moduller||moduller.includes(k.modul),'modul tanımsız: '+k.modul);e([1,2,3,4].includes(k.p),'p 1–4 olmalı');
 for(const a of['sik','risk','pratik'])e(Number.isInteger(k[a])&&k[a]>=1&&k[a]<=5,a+' 1–5 olmalı');
 e(metinler(k.cep,4)&&k.cep.length<=7,'cep 4–7 satır olmalı');
 e(duz(k.tani)&&metin(k.tani.tanim)&&metin(k.tani.profil)&&metinler(k.tani.uclu,3),'tani eksik (tanim, profil, uclu≥3)');
 e(duz(k.koy)&&metinler(k.koy.suphe,2)&&metinler(k.koy.destek,3)&&metinler(k.koy.uyumsuz,1)&&cift(k.koy.tetkik,1)&&metinler(k.koy.tuzak,1),'koy eksik (suphe, destek≥3, uyumsuz, tetkik, tuzak)');
 e(cift(k.ayir,2),'ayir en az 2 çift olmalı');
 e(duz(k.yonet)&&metinler(k.yonet.ilk,2)&&metinler(k.yonet.rehab,1)&&dizi(k.yonet.ilac)&&(!k.yonet.ilac.length||cift(k.yonet.ilac))&&metinler(k.yonet.sevk,1)&&metinler(k.yonet.hata,1),'yonet eksik (ilk≥2, rehab, ilac, sevk, hata)');
 e(metinler(k.bayrak,1),'bayrak yok');e(metinler(k.ftr,1),'ftr yok');e(metinler(k.uzman,2),'uzman en az 2 başlık');e(metin(k.not),'not yok');
 e(dizi(k.soru)&&k.soru.length>=4,'en az 4 soru olmalı');
 for(const[i,q]of(dizi(k.soru)?k.soru:[]).entries()){const a='soru '+(i+1)+': ';e(duz(q)&&metin(q.s)&&metinler(q.sec,3)&&q.sec.length<=4,a+'s ve 3–4 seçenek');if(!duz(q))continue;
  e(Number.isInteger(q.d)&&q.d>=0&&q.d<(q.sec?.length||0),a+'d seçenek sırası olmalı');e(metin(q.n),a+'n (neden) yok');e([1,2,3,4].includes(q.sv),a+'sv 1–4');e(q.yet in YET,a+'yet tanımsız');
  e(dizi(q.sec)&&new Set(q.sec).size===q.sec.length,a+'seçenekler tekrarsız olmalı')}
 if(dizi(k.soru))for(const sv of[1,2,3,4])e(k.soru.some(q=>q?.sv===sv),'seviye '+sv+' için soru yok');
 return h}

// ---- kişisel durum ----
const kd=(d,id)=>d.k[id]??={tm:{},kart:{}};
/** Sırayla tamamlanan en yüksek seviye (0–4). 5. seviye isteğe bağlıdır, ustalığa girmez. */
export const seviye=(d,id)=>{const tm=d.k[id]?.tm||{};let n=0;while(n<4&&tm[n+1])n++;return n};
export const sonraki=(d,id)=>{const n=seviye(d,id);return n<4?n+1:0};
/** 0–1: seviyeler %70, kart hatırlama kademesi %30. */
export function ustalik(d,k){const sv=seviye(d,k.id)/4,kart=Object.values(d.k[k.id]?.kart||{}),r=kart.length?kart.reduce((t,c)=>t+Math.max(0,(c.k??-1)+1)/5,0)/k.soru.length:0;return Math.min(1,.7*sv+.3*Math.min(1,r))}
export function seviyeTamam(d,id,sv,simdi=Date.now()){kd(d,id).tm[sv]??=simdi}
/** Soru yanıtı: kart aralıklı tekrara girer, beceri haritası güncellenir. */
export function cevapla(d,k,i,dogru,simdi=Date.now()){const q=k.soru[i];if(!q)return;const c=kd(d,k.id).kart[i]??={};
 c.k=dogru?Math.min((c.k??-1)+1,4):0;c.s=simdi+(dogru?ARA[c.k]:.25)*GUN;c[dogru?'d':'y']=(c[dogru?'d':'y']||0)+1;
 const y=d.yet[q.yet]??=[0,0];y[1]++;if(dogru)y[0]++}
export const vadeli=(d,KONU,simdi=Date.now())=>Object.entries(d.k).flatMap(([id,v])=>KONU[id]?Object.entries(v.kart).filter(([i,c])=>c.s&&c.s<=simdi&&KONU[id].soru[i]).map(([i,c])=>({id,i:+i,s:c.s})):[]).sort((a,b)=>a.s-b.s);
export const hocaVadeli=(d,simdi=Date.now())=>d.hoca.map((h,i)=>({...h,i})).filter(h=>!h.sn||h.sn<=simdi);
export function hocaCevap(d,i,bildi,simdi=Date.now()){const h=d.hoca[i];if(!h)return;h.k=bildi?Math.min((h.k??-1)+1,4):0;h.sn=simdi+(bildi?ARA[h.k]:.25)*GUN}
export const harita=d=>Object.keys(YET).map(f=>{const[a,b]=d.yet[f]||[0,0];return{f,ad:YET[f],dogru:a,toplam:b,oran:b?a/b:null}});
/** En zayıf alan: en az 3 yanıtı olanlar içinde en düşük oran. */
export const zayif=d=>harita(d).filter(x=>x.toplam>=3).sort((a,b)=>a.oran-b.oran)[0]||null;

// ---- karşılaşmalar ----
const HAFTA=7*GUN;
export const gorulme=(d,id,simdi=Date.now())=>d.gun.filter(g=>g.id===id&&simdi-g.z<HAFTA).sort((a,b)=>b.z-a.z)[0]||null;
export const soruldu=(d,id,simdi=Date.now())=>d.hoca.some(h=>h.id===id&&simdi-h.z<2*HAFTA);

// ---- öncelik ----
/** {puan 0–100, kirilim (her biri 1–5), neden:[kısa gerekçeler], ust: sıralamada öne alma düzeyi} */
export function oncelik(k,d,simdi=Date.now()){const us=ustalik(d,k),eksik=1+4*(1-us),rot=!d.rot?3:d.rot===k.modul?5:2,kr={sik:k.sik,risk:k.risk,pratik:k.pratik,eksik:+eksik.toFixed(1),rot};
 let puan=20*Object.entries(AGIRLIK).reduce((t,[a,w])=>t+w*kr[a],0);const neden=[],g=gorulme(d,k.id,simdi),sv=seviye(d,k.id);let ust=0;
 if(g){const gun=Math.floor((simdi-g.z)/GUN);puan+=15*(1-gun/7);neden.push(gun?gun+' gün önce gördün':'Bugün gördün');ust=Math.max(ust,2)}
 if(soruldu(d,k.id,simdi)){puan+=10;neden.push('Hocan sordu');ust=Math.max(ust,2)}
 if(k.acil&&sv<2){neden.push('Atlanması tehlikeli');ust=Math.max(ust,3)}
 // serviste yatan hastanın konusu her şeyin önünde: yarın vizitte sorulacak olan odur (d.yatan = {konuId:[oda adları]}, js/oda-motor.js yatan())
 const yt=d.yatan?.[k.id];if(yt?.length){puan+=20;neden.unshift('Serviste yatıyor: '+yt.join(', '));if(sv<4)ust=4}
 if(d.rot&&d.rot===k.modul)neden.push('Rotasyonun');
 if(!neden.length)neden.push(k.sik>=4?'Sık görülür':k.risk>=4?'Atlanırsa riskli':k.pratik>=4?'Pratikte sık lazım':'Sırası geldi');
 return{puan:Math.max(0,Math.min(100,Math.round(puan))),kirilim:kr,neden,ust,p:k.acil?1:k.p}}
export function sirala(liste,d,simdi=Date.now()){return liste.map(k=>({k,o:oncelik(k,d,simdi)})).sort((a,b)=>b.o.ust-a.o.ust||a.o.p-b.o.p||b.o.puan-a.o.puan||a.k.ad.localeCompare(b.k.ad,'tr'))}

// ---- günlük plan ----
/** Süreye sığan sıralı iş listesi. Önce vadesi gelen tekrar, sonra görülen/sorulan/acil konuların sıradaki seviyesi, sonra en yüksek puan. */
export function plan(KONU,d,dk=d.sure||30,simdi=Date.now(),KARSI=[]){const is=[];let kalan=dk;const ekle=x=>{if(x.dk<=kalan){is.push(x);kalan-=x.dk;return true}return false};
 const v=vadeli(d,KONU,simdi),h=hocaVadeli(d,simdi).filter(x=>x.sn);
 if(v.length+h.length)ekle({tur:'tekrar',dk:Math.min(5,Math.max(2,Math.ceil((v.length+h.length)/3))),adet:v.length+h.length,neden:['Unutmadan önce']});
 const sira=sirala(Object.values(KONU),d,simdi).filter(x=>sonraki(d,x.k.id));
 const kisa=dk<=15?2:dk<=30?5:9;let konuSay=0;
 for(const{k,o}of sira){if(konuSay>=kisa||kalan<1)break;let sv=sonraki(d,k.id),eklendi=false;
  // aynı oturumda bir konuda art arda en çok iki seviye: önce tanı, hemen ardından tanı koy
  for(let n=0;n<2&&sv&&sv<=4;n++,sv++){if(!ekle({tur:'seviye',id:k.id,sv,dk:SEVIYE[sv].dk,neden:n?[]:o.neden,puan:o.puan}))break;eklendi=true;if(dk<=15||sv>=3)break}
  if(eklendi)konuSay++}
 // karıştırılan ya da hiç açılmamış bir ayırıcı tanı masası
 if(kalan>=4&&KARSI.length){const calisilan=new Set(is.filter(x=>x.id).map(x=>x.id)),m=KARSI.find(g=>g.konu?.some(id=>calisilan.has(id))&&!d.yildiz['ayir:'+g.id])||KARSI.find(g=>!d.yildiz['ayir:'+g.id]);if(m)ekle({tur:'ayir',id:m.id,dk:4,neden:['Birlikte öğren, karıştırma']})}
 return{is,toplam:dk-kalan,hedef:dk}}

// ---- vurgu işaretleme: ==metin== fosforlu kalem ----
const kacis=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
export const vurgu=s=>kacis(s).replace(/==(.+?)==/g,'<mark>$1</mark>');
export const duzMetin=s=>String(s).replace(/==(.+?)==/g,'$1');

// ---- "Claude'a sor": kütüphanede olmayan konu için hazır istem ve geri yapıştırılan taslağın okunması ----
export function istem(ad,eksik=[],moduller=[]){return`FTR (Fiziksel Tıp ve Rehabilitasyon) asistanı için "${ad}" konusunda bir çalışma kartı hazırla. Yeni başlayan asistan hasta başında kullanacak; ayrıntıya boğma, klinik olarak doğru ve güncel ol.${eksik.length?' Özellikle şu alanlarda eksiğim var: '+eksik.join(', ')+'.':''}
Kurallar: Türkçe yaz. Doz, yüzde, duyarlılık/özgüllük gibi sayı verme. Emin olmadığın bilgiyi yazma. Önemli sözcükleri ==çift eşittir== arasına al.
Yalnız aşağıdaki biçimde tek bir JSON nesnesi döndür, başka açıklama ekleme:
{"id":"kucuk_harf_alt_cizgi","ad":"…","en":"English name","modul":"${moduller.join('|')||'genel'}","p":1-4 (1 mutlaka bil … 4 gerekince araştır),"acil":true/false (atlanması tehlikeli mi),"sik":1-5,"risk":1-5,"pratik":1-5,
"cep":["hasta başında 10 saniyede okunacak 4–7 vurgu"],
"tani":{"tanim":"tek cümle","profil":"tipik hasta","uclu":["3–5 karakteristik bulgu"]},
"koy":{"suphe":["hangi hastada şüphelen"],"destek":["tanıyı destekleyen 3–5 bulgu"],"uyumsuz":["tanıyla uyumsuz bulgular"],"tetkik":[["tetkik","ne zaman / neyi arar"]],"tuzak":["klinik tuzak"]},
"ayir":[["karışan hastalık","ayırt ettiren özellik"]],
"yonet":{"ilk":["ilk yaklaşım"],"rehab":["rehabilitasyon"],"ilac":[["ilaç ya da grup","temel görevi"]],"sevk":["ne zaman danış / sevk et"],"hata":["sık yapılan hata"]},
"bayrak":["asla atlama"],"ftr":["FTR hekimini ilgilendiren yanı"],"uzman":["ileri düzey başlıklar"],"not":"hasta dosyasına örnek kısa not",
"soru":[{"s":"soru","sec":["3–4 seçenek"],"d":doğru seçeneğin sırası (0'dan),"n":"neden doğru","sv":1-4 (1 tanı, 2 tanı koyma, 3 ayırıcı, 4 tedavi),"yet":"anatomi|anamnez|muayene|tani|ayirici|tetkik|tedavi"}] (her sv için en az bir soru)}`}
export function taslakOku(yazi,moduller){const a=yazi.indexOf('{'),b=yazi.lastIndexOf('}');if(a<0||b<=a)throw Error('Yapıştırılan metinde JSON bulunamadı.');let k;try{k=JSON.parse(yazi.slice(a,b+1))}catch{throw Error('JSON okunamadı. Claude’un yanıtını eksiksiz kopyala.')}
 if(moduller&&!moduller.includes(k.modul))k.modul='genel';k.acil=!!k.acil;const h=dogrula(k,moduller);if(h.length)throw Error('Kart eksik: '+h.slice(0,3).join('; '));k.durum='taslak';return k}
