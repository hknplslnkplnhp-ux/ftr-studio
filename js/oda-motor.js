// Oda (servis) motoru: saf, DOM yok. Yatak durumu, "hocam sorarsa" yanıtları, Excel çizelgesinin okunması, tanı → konu eşleşmesi.
// Gizlilik kuralı bu dosyada uygulanır: çizelgeden okunan ad soyad hastaAd() ile hemen "Ad S." biçimine iner, soyadı hiçbir yapıya tam yazılmaz.
import {DUZEN,KOTA,TAKMA} from '../data/oda.js';import {isimCins,bilinenAd} from '../data/isim-cins.js';
const tr=s=>String(s??'').toLocaleLowerCase('tr').replace(/\s+/g,' ').trim();
/** Arama için: küçük harf + Türkçe harflerin sadeleşmesi (ı→i, ö→o…). */
export const sade=s=>tr(s).replace(/[ıİi̇]/g,'i').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/â/g,'a');
const GUNLER=['pazartesi','sali','carsamba','persembe','cuma','cumartesi','pazar'];
/** Görünen hasta adı: ilk ad tam, kalanı baş harf. "selim öztürk" → "Selim Ö."  ·  "BERNA" → "Berna"  ·  "ayşe nur yılmaz" → "Ayşe N.Y."
 *  Soyadı hiçbir zaman tam kalmaz (üç sözcükte ortadaki ikinci ad mı soyadı mı bilinemez, o da harfe iner). Eski "S.Ö." kayıtları olduğu gibi durur. */
const bh=x=>x[0].toLocaleUpperCase('tr')+'.';
export function hastaAd(ad,siki=false){let s=String(ad??'');const v=/^([^,]+),([^,]+)$/.exec(s);if(v)s=v[2]+' '+v[1]; // "Soyad, Ad"
 // harf olmayan her şey ayırıcıdır: "Ad/Soyad", "(Soyad) Ad", "Ad_Soyad" tek sözcüğe yapışıp tam kalamaz
 const p=s.split(/[^\p{L}]+/u).filter(Boolean).slice(0,3);if(!p.length)return'';if(p[0].length===1)return p.map(bh).join('');
 // siki: ilk sözcük ad değil de sonraki bilinen bir adsa soyadı öne yazılmıştır ("(Soyad) Ad"): ad başa alınır
 if(siki&&p.length>1&&!bilinenAd(p[0])){const i=p.findIndex(x=>x.length>1&&bilinenAd(x));if(i>0)p.unshift(...p.splice(i,1))}
 // siki (çizelge ve fotoğraf): tek sözcük bilinen bir ad değilse soyadı olabilir, baş harfe iner
 if(siki&&p.length===1&&!bilinenAd(p[0]))return bh(p[0]);
 const ilk=p[0][0].toLocaleUpperCase('tr')+p[0].slice(1,20).toLocaleLowerCase('tr');return p.length>1?ilk+' '+p.slice(1).map(bh).join(''):ilk}
/** Hasta hücresinde yazan şey: 'bos' (boş, tire, yalnız rakam/tarih) · 'gun' (yatış günü) · 'rez' (izolasyon, kapalı) · 'ad'. */
export const hucreTur=ham=>{const s=sade(ham).replace(/[^a-z]+/g,' ').trim();return!s||/^bos( yatak| oda)?$/.test(s)?'bos':GUNLER.includes(s)?'gun':/^(izolasyon|izole|kapali|ariza|arizali)( oda| yatak)?$/.test(s)?'rez':'ad'};
const harfler=h=>String(h||'').replace(/[.]/g,' ').split(/\s+/).filter(Boolean).map(x=>x[0].toLocaleUpperCase('tr')).join('');
/** Aynı hasta mı? Biri eski biçimdeyse ("S.Ö.") baş harfler karşılaştırılır; böylece eski kaydın tanısı yeni biçime geçerken kaybolmaz. */
export const ayniHasta=(a,b)=>a===b||!!a&&!!b&&(/^(\p{L}\.)+$/u.test(a)||/^(\p{L}\.)+$/u.test(b))&&harfler(a)===harfler(b);
/** Hoca adı → tek harf. "Ad Hoca" → adın ilk harfi; "Ad Soyad" (çizelgede soyadıyla yazılan hoca) → soyadın ilk harfi. Koda hiçbir hoca adı yazılmaz. */
export function hocaHarf(ad){const p=String(ad??'').trim().split(/\s+/).filter(Boolean);if(!p.length)return'';const unvan=p.some(x=>sade(x)==='hoca'),k=p.filter(x=>sade(x)!=='hoca');if(!k.length)return'';return(unvan?k[0]:k.at(-1))[0].toLocaleUpperCase('tr')}

// ---- durum ----
export const yatakKimlik=(oda,no)=>oda+'-'+no;
const bosYatak=(hoca,cins)=>({hoca,cins,h:'',tani:'',konu:'',not:'',rez:'',z:0});
export function bosOda(){const yatak={},oda={};for(const[id,ad,tur,l]of DUZEN){oda[id]={ad,tur};l.forEach((x,i)=>yatak[yatakKimlik(id,i+1)]=bosYatak(x[0],x[1]))}
 return{oda,yatak,kota:Object.fromEntries(Object.entries(KOTA).map(([h,[o,n]])=>[h,{ozel:o,normal:n}])),bekleyen:[],guncel:0}}
const duz=x=>!!x&&typeof x==='object'&&!Array.isArray(x),yazi=x=>typeof x==='string'?x:'';
// telefon numarası gibi uzun rakam dizileri not alanına da yazılmaz
// (gg.aa.yyyy gibi tarih kalır; 7 ve üstü rakamlı diziler ve 05xx/xxx/xx/xx biçimi silinir)
export const telsiz=s=>yazi(s).replace(/\+?\d[\d\s()./-]{5,}\d/g,m=>{const r=m.replace(/\D/g,'').length;return r>=9||r>=7&&!/^\d{1,2}[./-]\d{1,2}[./-]\d{2,4}$/.test(m.trim())?'':m}).replace(/\s+/g,' ').trim();
// yedekten gelen kimlik ve hoca harfi sayfaya yazılır: yalnız beklenen biçim kabul edilir
const kimlik=x=>/^[a-z0-9]{1,16}$/.test(yazi(x))?x:'b'+Math.random().toString(36).slice(2,9),harf=x=>/^\p{L}{1,2}$/u.test(yazi(x))?x:'';
const bekleyenDuz=x=>({id:kimlik(x.id),h:hastaAd(yazi(x.h).replace(/\d/g,'')),hoca:harf(x.hoca),cins:x.cins==='E'||x.cins==='K'?x.cins:isimCins(yazi(x.h)),tani:telsiz(x.tani).slice(0,120),not:telsiz(x.not).slice(0,300),z:Number.isFinite(x.z)?x.z:0});
export function onarOda(j){const b=bosOda();if(!duz(j)||!duz(j.yatak)||!duz(j.oda)||!Object.keys(j.yatak).length)return duz(j)&&Array.isArray(j.bekleyen)?{...b,bekleyen:j.bekleyen.filter(duz).map(bekleyenDuz).filter(x=>x.h)}:b;const o={oda:{},yatak:{},kota:{},bekleyen:(Array.isArray(j.bekleyen)?j.bekleyen:[]).filter(duz).map(bekleyenDuz).filter(x=>x.h),guncel:Number.isFinite(j.guncel)?j.guncel:0};
 for(const[id,v]of Object.entries(j.oda))if(duz(v)&&/^[no]\d+$/.test(id))o.oda[id]={ad:yazi(v.ad)||id,tur:v.tur==='ozel'?'ozel':'normal'};
 for(const[k,v]of Object.entries(j.yatak)){const m=/^([no]\d+)-(\d+)$/.exec(k);if(!m||!o.oda[m[1]]||!duz(v))continue;o.yatak[k]={hoca:harf(v.hoca),cins:v.cins==='E'?'E':'K',h:hastaAd(yazi(v.h)),tani:telsiz(v.tani).slice(0,120),konu:/^[\w-]{1,60}$/.test(yazi(v.konu))?v.konu:'',not:telsiz(v.not).slice(0,300),rez:yazi(v.rez).slice(0,40),z:Number.isFinite(v.z)?v.z:0,...(v.ce===true&&v.h?{ce:true}:{})}}
 for(const[h,v]of Object.entries(duz(j.kota)?j.kota:{}))if(duz(v)&&harf(h))o.kota[h]={ozel:+v.ozel||0,normal:+v.normal||0};
 return Object.keys(o.yatak).length?cinsDuzelt(o):{...b,bekleyen:o.bekleyen}}
/** Cinsiyeti hastadan türetir (yerinde değiştirir). Sıra: hekimin elle seçtiği (ce) → ilk ad → odadaki diğer hastalar → çizelgedeki etiket.
 *  Odada yatan varsa boş ve ayrılmış yataklar onun cinsiyetine geçer; karma odada ve tümüyle boş odada etiketlere dokunulmaz. */
export function cinsDuzelt(d){const oda={};for(const[k,y]of Object.entries(d.yatak))(oda[k.split('-')[0]]??=[]).push(y);
 for(const l of Object.values(oda)){const h=l.filter(y=>y.h),belli=y=>y.ce?y.cins:isimCins(y.h),s=new Set(h.map(belli).filter(Boolean));
  for(const y of h)y.cins=belli(y)||(s.size===1?[...s][0]:y.cins);
  const c=new Set(h.map(y=>y.cins));if(c.size===1)for(const y of l)if(!y.h)y.cins=[...c][0]}
 return d}
const sayi=s=>+s.replace(/\D/g,'');
/** Sıralı oda listesi: [{id,ad,tur,yatak:[{k,no,...yatak}]}], normal odalar önce. */
export function odalar(d){return Object.entries(d.oda).map(([id,o])=>({id,...o,yatak:Object.entries(d.yatak).filter(([k])=>k.startsWith(id+'-')).map(([k,y])=>({k,no:+k.split('-')[1],...y})).sort((a,b)=>a.no-b.no)}))
 .sort((a,b)=>(a.tur==='ozel')-(b.tur==='ozel')||sayi(a.id)-sayi(b.id))}
const hepsi=d=>odalar(d).flatMap(o=>o.yatak.map(y=>({...y,oda:o.id,odaAd:o.ad,tur:o.tur})));
export const dolu=y=>!!y.h,bos=y=>!y.h&&!y.rez;
export const yer=y=>`${y.odaAd}, yatak ${y.no}`;
/** Odanın bugünkü cinsiyeti: yatan hasta varsa onların yatak cinsiyeti; oda tümüyle boşsa '' (her iki cinse açılabilir). */
export function doluluk(d){const y=hepsi(d);return{toplam:y.length,dolu:y.filter(dolu).length,rez:y.filter(x=>x.rez&&!x.h).length,bosK:y.filter(x=>bos(x)&&x.cins==='K').length,bosE:y.filter(x=>bos(x)&&x.cins==='E').length,tanisiz:y.filter(x=>dolu(x)&&!x.tani).length}}

// ---- hocam sorarsa ----
/** "Kadın yerim var mı?": hocanın kendi boş yatakları, yoksa başka hocaların o cinsteki boş yatakları, kota durumu. */
export function yerSor(d,hoca,cins){const y=hepsi(d),benim=y.filter(x=>x.hoca===hoca),kendi=benim.filter(x=>bos(x)&&x.cins===cins),karsi=benim.filter(x=>bos(x)&&x.cins!==cins),
 baska=y.filter(x=>x.hoca!==hoca&&bos(x)&&x.cins===cins),rez=benim.filter(x=>x.rez&&!x.h&&x.cins===cins),k=d.kota[hoca]||{ozel:0,normal:0},
 kota={normal:{dolu:benim.filter(x=>x.tur==='normal'&&dolu(x)).length,hak:k.normal},ozel:{dolu:benim.filter(x=>x.tur==='ozel'&&dolu(x)).length,hak:k.ozel}};
 return{hoca,cins,kendi,karsi,baska,rez,kota}}
const CINS={K:'kadın',E:'erkek'};
/** Hocaya söylenecek cümle. */
export function yerCumle(r){const c=CINS[r.cins],kota=`Normal odada ${r.kota.normal.dolu}/${r.kota.normal.hak}, özelde ${r.kota.ozel.dolu}/${r.kota.ozel.hak} hastanız yatıyor.`;
 if(r.kendi.length)return`Evet hocam, ${c} için ${r.kendi.length} boş yatağınız var: ${r.kendi.map(yer).join('; ')}. ${kota}`;
 const ek=[];if(r.rez.length)ek.push(`${r.rez.map(x=>yer(x)+' '+x.rez+' için ayrılmış').join('; ')}.`);
 if(r.karsi.length)ek.push(`Boş yatağınız ${CINS[r.cins==='K'?'E':'K']} odasında: ${r.karsi.map(yer).join('; ')}.`);
 // çok seçenek varsa tek tek saymak yerine hoca başına özet: cümle söylenebilir kalsın
 if(r.baska.length>3){const s={};for(const x of r.baska)s[x.hoca]=(s[x.hoca]||0)+1;ek.push(`Serviste başka hocalara ait ${r.baska.length} boş ${c} yatağı var: ${Object.entries(s).sort((a,b)=>b[1]-a[1]).map(([h,n])=>`${h} hocanın ${n}`).join(', ')}.`)}
 else if(r.baska.length)ek.push(`Başka hocaların boş ${c} yatağı: ${r.baska.map(x=>`${yer(x)} (${x.hoca})`).join('; ')}.`);else ek.push(`Serviste boş ${c} yatağı yok.`);
 return`Hayır hocam, ${c} yatağınız dolu. ${ek.join(' ')} ${kota}`}
export const hocaHastalari=(d,hoca)=>hepsi(d).filter(x=>x.hoca===hoca&&dolu(x));
export const turHastalari=(d,tur)=>hepsi(d).filter(x=>x.tur===tur&&dolu(x));
export const hastaCumle=y=>`${yer(y)}: ${y.h} (${CINS[y.cins]}, ${y.hoca} hoca), ${y.tani||'tanı girilmemiş'}`;
export const hocaOzet=d=>{const y=hepsi(d);return Object.keys(d.kota).map(h=>{const b=y.filter(x=>x.hoca===h),say=t=>{const l=b.filter(x=>x.tur===t);return{dolu:l.filter(dolu).length,toplam:l.length}};return{h,dolu:b.filter(dolu).length,toplam:b.length,ozel:say('ozel'),normal:say('normal'),bosK:b.filter(x=>bos(x)&&x.cins==='K').length,bosE:b.filter(x=>bos(x)&&x.cins==='E').length}})};

// ---- tanı → konu ----
/** Yazılan tanıyı kütüphanedeki konuya bağlar. Önce tam ad/kimlik, sonra servis kısaltmaları, sonra içerme. Bulamazsa ''. */
export function eslestir(tani,KONU){const s=sade(tani);if(s.length<2)return'';const soz=s.split(/[^a-z0-9]+/).filter(Boolean);
 for(const k of Object.values(KONU))if(sade(k.ad)===s||k.id.replace(/_/g,' ')===s||sade(k.en||'')===s)return k.id;
 let en='',boy=0;for(const[id,l]of Object.entries(TAKMA)){if(!KONU[id])continue;for(const t of l){const a=sade(t);if(a.length>boy&&(a.length<=3?soz.includes(a):s.includes(a))){en=id;boy=a.length}}}
 if(en)return en;if(s.length<4)return'';
 const ad=Object.values(KONU).filter(k=>sade(k.ad+' '+(k.en||'')).includes(s)).sort((a,b)=>a.ad.length-b.ad.length)[0];return ad?ad.id:''}
/** Serviste yatan konular: {konuId:['Oda 3', …]}. Konu çalışma önceliği bunu kullanır. */
export function yatan(d){const o={};if(!duz(d)||!duz(d.yatak))return o;for(const y of hepsi(d))if(dolu(y)&&y.konu)(o[y.konu]??=[]).includes(y.odaAd)||o[y.konu].push(y.odaAd);return o}

// ---- yatak işlemleri ----
export function yatakYaz(d,k,{h,tani,konu,hoca,cins,cinsEl,not},simdi=Date.now()){const y=d.yatak[k];if(!y)return;const yeni=hastaAd(h);if(yeni!==y.h){y.z=yeni?simdi:0;delete y.ce}if(yeni&&cinsEl)y.ce=true;
 Object.assign(y,{h:yeni,tani:yeni?telsiz(tani).slice(0,120):'',konu:yeni?konu||'':'',not:yeni?telsiz(not).slice(0,300):'',rez:yeni?'':y.rez});if(hoca)y.hoca=hoca;if(cins==='E'||cins==='K')y.cins=cins;cinsDuzelt(d);d.guncel=simdi}
export function taburcu(d,k,simdi=Date.now()){const y=d.yatak[k];if(y){Object.assign(y,{h:'',tani:'',konu:'',not:'',rez:'',z:0});delete y.ce;cinsDuzelt(d);d.guncel=simdi}}

// ---- yatış bekleyenler ----
/** Aynı görünen ad (+ hoca) listede ya da serviste var mı? "Ali K." iki ayrı kişi olabilir: karar kullanıcınındır. */
export function bekleyenVar(d,x){const y=bekleyenDuz({...x,id:'',z:0});if(!y.h)return false;const ayni=q=>ayniHasta(q.h,y.h)&&(!q.hoca||!y.hoca||q.hoca===y.hoca);return d.bekleyen.some(ayni)||Object.values(d.yatak).some(q=>q.h&&ayni(q))}
/** Bekleyen ekler; aynı ad + hoca zaten listedeyse ya da serviste yatıyorsa eklemez (zorla: yine de ekler). Eklenen kaydı ya da null döndürür. */
export function bekleyenEkle(d,x,simdi=Date.now(),zorla=false){const y=bekleyenDuz({...x,id:'',z:simdi});if(!y.h)return null;if(!zorla&&bekleyenVar(d,x))return null;d.bekleyen.push(y);d.guncel=simdi;return y}
export const bekleyenSil=(d,id)=>{d.bekleyen=d.bekleyen.filter(x=>x.id!==id)};
/** Bekleyene uygun boş yataklar: cinsiyeti uyanlar, önce kendi hocasınınkiler. */
export function uygunYatak(d,b){const oc=odaCinsleri(d);return hepsi(d).filter(y=>{const c=oc[y.oda];return bos(y)&&c.size<2&&(!b.cins||(c.size?c.has(b.cins):y.cins===b.cins))}).sort((x,y)=>(y.hoca===b.hoca)-(x.hoca===b.hoca))}
/** Oda → içinde yatan ya da yeri ayrılmışların cinsiyet kümesi. */
const odaCinsleri=d=>{const o={};for(const y of hepsi(d)){o[y.oda]??=new Set;if(y.h||y.rez)o[y.oda].add(y.cins)}return o};
/** Kadın ve erkeğin birlikte yattığı odaların adları. */
export const karmaOdalar=d=>{const c={};for(const y of hepsi(d)){c[y.odaAd]??=new Set;if(y.h)c[y.odaAd].add(y.cins)}return Object.keys(c).filter(a=>c[a].size>1)};
/** Bekleyeni boş yatağa yerleştirir (yatağın hocası, hastanın hocası olur). Yatak doluysa false. */
export function yerlestir(d,id,k,eslesen=()=>'',simdi=Date.now()){const b=d.bekleyen.find(x=>x.id===id),y=d.yatak[k];if(!b||!y||dolu(y))return false;yatakYaz(d,k,{h:b.h,tani:b.tani,konu:b.tani?eslesen(b.tani):'',hoca:b.hoca||y.hoca,cins:b.cins||y.cins,cinsEl:!!b.cins,not:b.not},simdi);bekleyenSil(d,id);return true}

// ---- Excel çizelgesi ----
const YATAK=/^yatak\s*(?:no)?[\s.:-]*(\d+)$/;
const COL=s=>[...s].reduce((n,c)=>n*26+c.charCodeAt(0)-64,0),AD=n=>{let s='';for(;n>0;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s};
/** hucre: Map('B4' → 'YATAK 1'). Çizelgenin yerleşimi değişse de çalışsın diye başlıklara göre okunur:
 *  her "YATAK n" hücresinin sağında hasta, hoca, cinsiyet; solundaki sütunda yukarı doğru ilk "… ODA n" oda adıdır. */
export function cizelgeOku(hucre){const yatak=[],kota={};const al=(c,r)=>String(hucre.get(AD(c)+r)??'').trim();let sonSatir=0;for(const a of hucre.keys())sonSatir=Math.max(sonSatir,+a.replace(/\D/g,''));
 for(const[a,v]of hucre){const m=YATAK.exec(sade(v));if(!m)continue;const c=COL(a.replace(/\d/g,'')),r=+a.replace(/\D/g,'');let oda=null;
  for(let i=r;i>=1&&!oda;i--){const o=/(ozel\s*)?oda\s*(\d+)/.exec(sade(al(c-1,i)));if(o)oda={tur:o[1]?'ozel':'normal',n:+o[2]}}
  if(!oda)continue;const ham=al(c+1,r),ht=hucreTur(ham),hoca=hocaHarf(al(c+2,r)),cx=sade(al(c+3,r)),cins=/^(e|erkek|bay)$/.test(cx)?'E':/^(k|kadin|bayan)$/.test(cx)?'K':''; // boş ya da tanınmayan cinsiyet hücresi: yatağın eski değeri kalır
  yatak.push({oda:(oda.tur==='ozel'?'o':'n')+oda.n,ad:(oda.tur==='ozel'?'Özel ':'Oda ')+oda.n,tur:oda.tur,no:+m[1],h:ht==='ad'?hastaAd(ham,true):'',rez:ht==='gun'||ht==='rez'?tr(ham).slice(0,40):'',hoca,cins})}
 // kota tablosu: "olması gereken" başlıklarının altındaki sayılar, hoca adı "Toplam Kontrolü" sütununda
 const bas=[...hucre].filter(([,v])=>sade(v).replace(/\s+/g,' ').includes('olmasi gereken')).map(([a])=>({c:COL(a.replace(/\d/g,'')),r:+a.replace(/\D/g,'')})).sort((x,y)=>x.c-y.c||x.r-y.r).filter((x,i,l)=>!i||l[i-1].c!==x.c); // birleşik hücre başlığı alt satırda yineleyebilir: sütun başına bir
 const ad=[...hucre].find(([,v])=>sade(v).includes('toplam kontrol'));
 if(bas.length>=2&&ad){const c=COL(ad[0].replace(/\d/g,''));for(let r=bas[0].r+1;r<=sonSatir;r++){const h=hocaHarf(al(c,r));if(!h)continue;const o=al(bas[0].c,r),n=al(bas[1].c,r);if(!o&&!n||!Number.isFinite(+o)||!Number.isFinite(+n))continue;kota[h]={...(o&&{ozel:+o}),...(n&&{normal:+n})}}} // boş hedef 0 değildir: birlestir eskisini korur
 return{yatak,kota}}
/** Okunan çizelgeyi cihazdaki durumla birleştirir. Aynı yatakta aynı baş harf → tanı korunur; hasta başka yatağa geçtiyse tanısı peşinden gelir. */
export function birlestir(d,okunan,simdi=Date.now()){if(!okunan.yatak.length)throw Error('Çizelgede “YATAK” hücresi bulunamadı. Doğru dosyayı seçtiğinden emin ol.');
 const eski=hepsi(d).filter(dolu),yeni={oda:{},yatak:{},kota:{...d.kota,...Object.fromEntries(Object.entries(okunan.kota).map(([h,v])=>[h,{ozel:0,normal:0,...d.kota[h],...v}]))},bekleyen:[],guncel:simdi},ozet={yeni:0,cikan:0,tasinan:0,ayni:0,tanisiz:0,bekDusen:0,bekBenzer:0},kullanilan=new Set;
 // bekleyen: adı ve hocası çizelgedekiyle aynıysa yatmıştır, listeden düşer (özet bildirir); hocası bilinmiyorsa aynı kişi olduğu söylenemez, kalır
 for(const b of d.bekleyen||[]){const es=okunan.yatak.filter(y=>y.h&&ayniHasta(y.h,b.h));if(es.some(y=>b.hoca&&b.hoca===y.hoca)){ozet.bekDusen++;continue}if(es.some(y=>!b.hoca||!y.hoca))ozet.bekBenzer++;yeni.bekleyen.push(b)}
 for(const y of okunan.yatak){yeni.oda[y.oda]={ad:y.ad,tur:y.tur};const k=yatakKimlik(y.oda,y.no),b={...bosYatak(y.hoca||d.yatak[k]?.hoca||'',y.cins||d.yatak[k]?.cins||'K'),h:y.h,rez:y.rez};
  // aynı yatak + aynı ad yetmez: hoca da aynıysa aynı hastadır ("Ayşe T." iki ayrı kişi olabilir)
  if(y.h){const ayni=ayniHasta(d.yatak[k]?.h,y.h)&&(!y.hoca||!d.yatak[k].hoca||d.yatak[k].hoca===y.hoca)?{...d.yatak[k],k}:null,tasinan=ayni?null:eski.find(e=>ayniHasta(e.h,y.h)&&e.hoca===y.hoca&&!kullanilan.has(e.k)&&!okunan.yatak.some(o=>yatakKimlik(o.oda,o.no)===e.k&&ayniHasta(o.h,e.h))),kaynak=ayni||tasinan;
   if(kaynak){kullanilan.add(kaynak.k);Object.assign(b,{tani:kaynak.tani,konu:kaynak.konu,not:kaynak.not,z:kaynak.z||simdi,...(kaynak.ce?{ce:true,cins:kaynak.cins}:{})});ozet[ayni?'ayni':'tasinan']++}else{b.z=simdi;ozet.yeni++}
   if(!b.tani)ozet.tanisiz++}
  yeni.yatak[k]=b}
 ozet.cikan=eski.filter(e=>!kullanilan.has(e.k)).length;return{durum:cinsDuzelt(yeni),ozet}}

// ---- .xlsx okuma (zip + XML; bağımlılık yok). Dosya cihazdan çıkmaz. ----
const coz=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16))).replace(/&amp;/g,'&');
const metinler=x=>[...x.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map(m=>coz(m[1])).join('');
async function zipAc(buf){const b=new Uint8Array(buf),g=new DataView(b.buffer,b.byteOffset,b.byteLength);let e=b.length-22;while(e>=0&&g.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw Error('Bu dosya Excel (.xlsx) değil.');
 const adet=g.getUint16(e+10,true),dosya={};let p=g.getUint32(e+16,true);const yazi=new TextDecoder;
 for(let i=0;i<adet;i++){if(g.getUint32(p,true)!==0x02014b50)break;const yontem=g.getUint16(p+10,true),boy=g.getUint32(p+20,true),adB=g.getUint16(p+28,true),ekB=g.getUint16(p+30,true),yorB=g.getUint16(p+32,true),yerel=g.getUint32(p+42,true),ad=yazi.decode(b.subarray(p+46,p+46+adB));
  dosya[ad]={yontem,boy,bas:yerel+30+g.getUint16(yerel+26,true)+g.getUint16(yerel+28,true)};p+=46+adB+ekB+yorB}
 const oku=async ad=>{const d=dosya[ad];if(!d)return null;const ham=b.subarray(d.bas,d.bas+d.boy);if(d.yontem===0)return yazi.decode(ham);if(d.yontem!==8)throw Error('Excel dosyası okunamadı (sıkıştırma türü desteklenmiyor).');
  return await new Response(new Blob([ham]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()};oku.adlar=Object.keys(dosya);return oku}
/** Excel dışındaki programlar aynı XML'i başka yazar: etiket ön eki (<x:c>), tek tırnak, BOM. Hepsi Excel'in kendi yazımına indirilir. */
const duzXml=x=>x&&x.replace(/^\uFEFF/,'').replace(/<!--[\s\S]*?-->/g,'').replace(/<(\/?)[\w.-]+:(?=\w)/g,'<$1').replace(/([\w:]+)\s*=\s*'([^'"<>]*)'(?=[^<>]*>)/g,'$1="$2"');
function sayfaCoz(sayfa,ortak){const h=new Map;let satir=0,sutun=0;
 for(const m of sayfa.matchAll(/<row(\s[^>]*)?>|<c(\s[^>]*?)?(?:\/>|>([\s\S]*?)<\/c>)/g)){
  if(m[0].startsWith('<row')){satir=+(/\sr="(\d+)"/.exec(m[1]||'')?.[1]||satir+1);sutun=0;continue}
  // hücre adresi isteğe bağlıdır; yazılmamışsa sıradaki sütundur
  const r=/\sr="([A-Z]+)(\d+)"/i.exec(m[2]||'');if(r){sutun=COL(r[1].toUpperCase());satir=+r[2]}else sutun++;if(m[3]==null)continue;
  const t=/\st="(\w+)"/.exec(m[2]||'')?.[1],v=/<v(?:\s[^>]*)?>([\s\S]*?)<\/v>/.exec(m[3])?.[1],deger=t==='s'?ortak[+v]:t==='inlineStr'?metinler(m[3]):v!=null?coz(v):'';
  if(deger!=null&&String(deger).trim()!=='')h.set(AD(sutun)+satir,String(deger).normalize('NFC'))}
 return h}
async function xlsxSayfalari(buf){if(buf.byteLength>20*1024*1024)throw Error('Excel dosyası 20 MB sınırını aşıyor.');
 const oku=await zipAc(buf),ss=duzXml(await oku('xl/sharedStrings.xml')),ortak=ss?[...ss.matchAll(/<si(?:\s[^>]*?)?(?:\/>|>([\s\S]*?)<\/si\s*>)/g)].map(m=>metinler(m[1]||'')):[];
 const adlar=oku.adlar.filter(a=>/^xl\/worksheets\/[^/]+\.xml$/i.test(a)).sort((a,b)=>sayi(a)-sayi(b));if(!adlar.length)throw Error('Excel dosyasında çalışma sayfası bulunamadı.');
 const l=[];for(const a of adlar)l.push(Object.assign(sayfaCoz(duzXml(await oku(a)),ortak),{no:sayi(a)}));return l}
/** İlk sayfanın hücre haritası: ArrayBuffer → Map('A1' → metin). */
export async function xlsxOku(buf){return(await xlsxSayfalari(buf))[0]}
/** Bütün sayfalarda yatak çizelgesi ara; tek ve en kapsamlı tabloyu seç. Hasta verisi yalnız cihazda kalır. */
export async function xlsxCizelgeOku(buf){
 const sayfalar=await xlsxSayfalari(buf);let adaylar=[],etiket=0;
 if(!sayfalar.some(h=>h.size))throw Error('Excel dosyasındaki sayfalar boş görünüyor.');
 for(const h of sayfalar){etiket+=[...h.values()].filter(x=>YATAK.test(sade(x))).length;
  const c=cizelgeOku(h);if(!c.yatak.length)continue;
  const kim=c.yatak.map(y=>yatakKimlik(y.oda,y.no));
  if(new Set(kim).size!==kim.length)throw Error('Excel çizelgesinde yinelenen oda/yatak numarası var. Aynı yatak iki kez okunuyor; kayıtlar değiştirilmedi.');
  adaylar.push({...c,sayfa:h.no})}
 if(!adaylar.length)throw Error(etiket?'YATAK etiketleri bulundu ancak oda numaraları eşleştirilemedi. ODA 1 / ÖZEL ODA 1 ve YATAK 1 biçimini kontrol et.':'Excel sayfalarında YATAK 1, YATAK 2 gibi yatak hücresi bulunamadı. Oda takip çizelgesini seç.');
 adaylar.sort((a,b)=>b.yatak.length-a.yatak.length);
 const a=adaylar[0],ayni=adaylar.filter(x=>x.yatak.length===a.yatak.length);
 // başka sayfada farklı (daha küçük) bir çizelge de varsa hangisinin seçildiği kullanıcıya söylenir
 a.sayfaSayisi=adaylar.length;a.farkli=adaylar.some(x=>JSON.stringify([x.yatak,x.kota])!==JSON.stringify([a.yatak,a.kota]));
 if(ayni.length>1&&ayni.some(x=>JSON.stringify([x.yatak,x.kota])!==JSON.stringify([a.yatak,a.kota])))throw Error('Excel içinde birden fazla farklı oda takip çizelgesi bulundu. Yüklemek istediğin sayfayı ayrı .xlsx dosyası olarak kaydet.');
 return a}
export function eksikYataklar(d,okunan){const kim=new Set(okunan.yatak.map(y=>yatakKimlik(y.oda,y.no)));return Object.keys(d.yatak).filter(k=>!kim.has(k))}
