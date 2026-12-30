// Ana kitap · çalışma sayfası: bölüme yüklenen sayfa fotoğraflarından SIFIRDAN dizilmiş yeni sayfa (fotoğrafın kendisi sayfada yer almaz).
// Akış: fotoğraf (+ cihazda okunmuş metni) → /api/rag/sayfa (rag/engine.mjs › sayfaHazirla; yapay zekâ modeli) → {baslik, bloklar} → fotoğraf kaydına yazılır (f.cs, yalnız bu cihazda)
//       → ekranda HTML olarak gösterilir; "PDF" istenince csDiz ile A4 sayfalara dizilir, tuvale çizilir, pdfYaz ile aranabilir PDF olur.
// Bloklar: baslik · madde · tablo · kutu · paragraf (sunucu sayfaTemizle ile sınırlar); 'bolum' yalnız burada, fotoğraflar arası ayraç olarak eklenir.
import {$,esc,bildir} from './ortak.js';
import {B,pdfYaz} from './kitap-motor.js';
import {RAG_SUNUCU} from '../data/kaynak-arama.js';

// ---------- dizgi (saf): belge → sayfalar → çizim işleri ----------
// Yazı düzeni claudia.gallery'den (DINish Cn 900 büyük harf başlık · Heros metin · Plex Mono etiket), renkler uygulamanın "Auslander · Mimari & Sinema" kombininden (Bone kâğıt, karbon, Kinetik Lime, Blaze Orange).
const DIN='"DINish Cn", "Arial Narrow", sans-serif',HEROS='Heros, Arial, sans-serif',MONO='"Plex Mono", ui-monospace, monospace';
export const YAZI={ana:`900 84px ${DIN}`,bol:`900 54px ${DIN}`,bas:`700 32px ${HEROS}`,gov:`400 28px ${HEROS}`,tab:`400 25px ${HEROS}`,tabk:`500 20px ${MONO}`,kuc:`500 19px ${MONO}`,fikir:`400 42px ${HEROS}`};
const R={koyu:'#141414',yazi:'#141414',soluk:'#5f5f5b',vurgu:'#141414',nokta:'#ff5a1f',cizgi:'#d5d2c6',kutu:'#e9e6dc',zebra:'#f0ede4',ak:'#ffffff',kagit:'#f8f7f3'};
const BUYUK=m=>String(m??'').toLocaleUpperCase('tr');
/** Sözcük kaydırma: en'e sığmayan tek sözcük harf harf bölünür. olc(yazi,metin) → piksel eni. */
export function sar(olc,yazi,m,en){const st=[];let s='';for(const w of String(m??'').split(/\s+/).filter(Boolean)){
  if(olc(yazi,w)>en){if(s){st.push(s);s=''}let k=w;while(k.length>1&&olc(yazi,k)>en){let n=k.length-1;while(n>1&&olc(yazi,k.slice(0,n))>en)n--;st.push(k.slice(0,n));k=k.slice(n)}s=k;continue}
  const d=s?s+' '+w:w;if(olc(yazi,d)<=en)s=d;else{st.push(s);s=w}}
 if(s)st.push(s);return st}
/** belge: {baslik, alt, dip, bloklar} → [sayfa: [iş]]. İş: {t:'yazi',yazi,renk,m,x,y(taban çizgisi),ust,w,h,dip?} | {t:'dolgu',x,y,w,h,renk}. Varsayılan A4, 200 dpi. */
export function csDiz(belge,olc,{W=1654,H=2339,kenar=150}={}){const ic=W-2*kenar,taban=H-kenar-30,sayfalar=[];let ops,y,ilkY=kenar; // ilkY: sayfada içerik başlamadan önceki yer (belge başlığının altı)
 const yeni=()=>{ops=[];sayfalar.push(ops);y=ilkY=kenar},yer=h=>{if(y+h>taban&&y>kenar)yeni()},dolgu=(x,yy,w,h,renk)=>ops.push({t:'dolgu',x,y:yy,w,h,renk});
 const yaz=(yazi,renk,m,x,lh,ust=y)=>ops.push({t:'yazi',yazi,renk,m,x,y:ust+lh*.74,ust,w:olc(yazi,m),h:lh});
 const akit=(yazi,renk,m,x,en,lh)=>{for(const l of sar(olc,yazi,m,en)){if(y+lh>taban)yeni();yaz(yazi,renk,l,x,lh);y+=lh}};
 yeni();
 if(belge.baslik){akit(YAZI.ana,R.koyu,BUYUK(belge.baslik),kenar,ic,80);y+=8;if(belge.alt)akit(YAZI.kuc,R.soluk,BUYUK(belge.alt),kenar,ic,30);y+=14;dolgu(kenar,y,ic,6,R.koyu);y+=40;ilkY=y}
 for(const b of belge.bloklar||[]){
  if(b.tur==='bolum'&&b.afis){ // afiş kapağı: yeni sayfa, dev başlık, ana fikir, sağda kilit sayı
   if(y>ilkY)yeni();const p=b.afis.boy==='xl'?190:b.afis.boy==='l'?132:96,yz=`900 ${p}px ${DIN}`,sy=b.afis.sayi;y+=30;akit(yz,R.koyu,BUYUK(b.metin),kenar,ic,Math.round(p*.9));y+=26;dolgu(kenar,y,150,10,R.nokta);y+=46;
   if(b.afis.fikir)akit(YAZI.fikir,R.koyu,b.afis.fikir,kenar,sy?ic*.62:ic*.8,56);
   if(sy){const dy=`900 230px ${DIN}`,dw=olc(dy,sy.deger),et=BUYUK(sy.etiket),ust=Math.max(y-150,kenar);if(dw<=ic*.34){ops.push({t:'yazi',yazi:dy,renk:R.koyu,m:sy.deger,x:W-kenar-dw,y:ust+200,ust,w:dw,h:220});const ew=olc(YAZI.kuc,et);ops.push({t:'yazi',yazi:YAZI.kuc,renk:R.soluk,m:et,x:W-kenar-Math.min(ew,ic*.34),y:ust+246,ust:ust+224,w:Math.min(ew,ic*.34),h:30});y=Math.max(y,ust+262)}}
   y+=34;dolgu(kenar,y,ic,3,R.koyu);y+=44}
  else if(b.tur==='bolum'){if(y>kenar)y+=34;yer(54+90);akit(YAZI.bol,R.vurgu,BUYUK(b.metin),kenar,ic,54);dolgu(kenar,y+6,ic,3,R.koyu);y+=28}
  else if(b.tur==='baslik'){y+=14;yer(46+60);akit(YAZI.bas,R.koyu,b.metin,kenar,ic,46);y+=6}
  else if(b.tur==='paragraf'){y+=8;akit(YAZI.gov,R.yazi,b.metin,kenar,ic,42);y+=12}
  else if(b.tur==='madde'){y+=8;if(b.baslik){yer(46+50);akit(YAZI.bas,R.koyu,b.baslik,kenar,ic,46);y+=4}
   for(const m of b.maddeler){sar(olc,YAZI.gov,m,ic-44).forEach((l,i)=>{if(y+42>taban)yeni();if(!i)dolgu(kenar+10,y+16,10,10,R.koyu);yaz(YAZI.gov,R.yazi,l,kenar+44,42);y+=42});y+=8}y+=8}
  else if(b.tur==='kutu'){const bs=b.baslik?sar(olc,YAZI.bas,b.baslik,ic-72):[],ms=sar(olc,YAZI.gov,b.metin,ic-72),h=26+bs.length*46+ms.length*42+24;y+=12;if(h<=taban-kenar)yer(h);
   const tek=y+h<=taban,ky=tek?R.kagit:R.yazi;if(tek){dolgu(kenar,y,ic,h,R.koyu);y+=26} // ters panel: karbon zemin, kâğıt yazı
   for(const l of bs){if(y+46>taban)yeni();yaz(YAZI.bas,ky,l,kenar+36,46);y+=46}for(const l of ms){if(y+42>taban)yeni();yaz(YAZI.gov,ky,l,kenar+36,42);y+=42}y+=tek?38:14}
  else if(b.tur==='tablo'){const pad=14,lh=35;y+=12;
   const sutun=b.sutun.map(BUYUK),dogal=sutun.map((c,i)=>Math.max(olc(YAZI.tabk,c),...b.satir.map(r=>Math.min(olc(YAZI.tab,r[i]||''),ic*.55)))+2*pad),t1=dogal.reduce((a,v)=>a+v,0),e1=dogal.map(v=>Math.max(ic*.12,v/t1*ic)),t2=e1.reduce((a,v)=>a+v,0),en=e1.map(v=>v/t2*ic),xs=[];en.reduce((a,v,i)=>(xs[i]=a,a+v),kenar);
   const hesap=(r,yazi)=>{const st=r.map((c,i)=>sar(olc,yazi,c||'',en[i]-2*pad));return{st,h:Math.max(1,...st.map(s=>s.length))*lh+20}};
   const koy=({st,h},yazi,renk)=>{st.forEach((ls,i)=>ls.forEach((l,k)=>yaz(yazi,renk,l,xs[i]+pad,lh,y+10+k*lh)));y+=h},bas=hesap(sutun,YAZI.tabk),ust=()=>{dolgu(kenar,y,ic,bas.h,R.koyu);koy(bas,YAZI.tabk,R.ak)};
   const ilk=b.satir.length?hesap(b.satir[0],YAZI.tab).h:0;yer((b.baslik?50:0)+bas.h+ilk);if(b.baslik){akit(YAZI.bas,R.koyu,b.baslik,kenar,ic,46);y+=6}ust();
   b.satir.forEach((r,ri)=>{const s=hesap(r,YAZI.tab);if(y+s.h>taban&&y>kenar){yeni();ust()}if(ri%2)dolgu(kenar,y,ic,s.h,R.zebra);dolgu(kenar,y+s.h-1,ic,1,R.cizgi);koy(s,YAZI.tab,R.yazi)});y+=20}}
 sayfalar.forEach((s,i)=>{const yy=H-kenar+34,no=`${i+1} / ${sayfalar.length}`;s.push({t:'dolgu',x:kenar,y:yy-14,w:ic,h:1,renk:R.cizgi});
  if(belge.dip)s.push({t:'yazi',dip:1,yazi:YAZI.kuc,renk:R.soluk,m:BUYUK(belge.dip),x:kenar,y:yy+22,ust:yy,w:olc(YAZI.kuc,BUYUK(belge.dip)),h:30});
  s.push({t:'yazi',dip:1,yazi:YAZI.kuc,renk:R.soluk,m:no,x:W-kenar-olc(YAZI.kuc,no),y:yy+22,ust:yy,w:olc(YAZI.kuc,no),h:30})});
 return sayfalar}
/** Bölümün fotoğraflarındaki çalışma sayfalarını tek belgede toplar (her fotoğraf bir ara bölüm). */
export function csBelge(no,liste){const b=B[no],hazir=liste.filter(f=>f.cs?.bloklar?.length);if(!hazir.length)return null;
 return{baslik:`${no}. ${b?.ad||'Bölüm '+no}`,alt:`Çalışma sayfası · Fiziksel Tıp ve Rehabilitasyon${b?.sayfa?` · s. ${b.sayfa}${b.bitis?'–'+b.bitis:''}`:''} · ${hazir.length} sayfa fotoğrafından`,dip:'Yapay zekâ ile hazırlandı; doz ve sayıları kitaptan doğrula. Kişisel çalışma içindir.',
  bloklar:hazir.flatMap(f=>[...(f.cs.baslik?[{tur:'bolum',metin:f.cs.baslik,afis:afisVeri(f.cs)}]:[]),...f.cs.bloklar])}}

// ---------- afiş kapağı (poster kuralları) ----------
// Her bölüm bir afişle açılır: dev başlık (yazı görsel olur), tek cümlelik ana fikir, tek kilit sayı. Üç okuma mesafesi: afiş → kilit maddeler → tablo ve ayrıntı.
/** Kapak verisi. Model fikir/sayi vermediyse sayfadan türetilir: fikir = ilk dikkat kutusunun ilk cümlesi; sayı = en büyük tablonun satır sayısı ya da madde sayısı. boy: başlık uzunluğuna göre punto sınıfı. */
export function afisVeri(cs){const bl=cs?.bloklar||[],ad=String(cs?.baslik||''),ilk=t=>{const m=String(t||'').match(/^.{12,170}?[.!?](?=\s|$)/);return m?m[0]:String(t||'').slice(0,170)};
 let fikir=(cs?.fikir&&cs.fikir.length<=130?cs.fikir:'')||ilk(bl.find(b=>b.tur==='kutu')?.metin)||ilk(bl.find(b=>b.tur==='paragraf')?.metin),sayi=cs?.sayi?.deger&&cs.sayi.etiket&&cs.sayi.deger.length<=7&&cs.sayi.etiket.length<=32&&/\d/.test(cs.sayi.deger)?cs.sayi:null;
 if(!sayi){const t=bl.filter(b=>b.tur==='tablo').sort((a,b)=>b.satir.length-a.satir.length)[0],m=bl.filter(b=>b.tur==='madde').reduce((n,b)=>n+b.maddeler.length,0);
  sayi=t&&t.satir.length>=3?{deger:String(t.satir.length),etiket:(t.sutun[anahtarSutun(t)]||'satır').toLocaleLowerCase('tr')}:m?{deger:String(m),etiket:'madde'}:null}
 return{fikir,sayi,boy:ad.length<=16?'xl':ad.length<=38?'l':'m'}}

// ---------- ekranda: Oku · Hatırla · Kartlar · Sına ----------
// Her madde ve tablo hücresi bir düğmedir (anahtar: "<foto id>:<blok>:<sıra>"). Oku kipinde dokununca fosforluyla işaretlenir (kalıcı, f.cs.isaret);
// Kapat kipinde sansür bandıyla örtülüdür, dokununca açılır (geçici). Sına kipi csSorular ile tablolardan ve madde başlıklarından soru üretir.
/** Tablonun anahtar sütunu: en çok farklı değer taşıyan sütun (eşitlikte soldaki). Kapat kipinde açık kalan ipucu ve sorularda sorulan şey budur. */
export const anahtarSutun=b=>{let en=0,say=-1;b.sutun.forEach((_,c)=>{const n=new Set(b.satir.map(r=>r[c]).filter(Boolean)).size;if(n>say){say=n;en=c}});return en};
/** Tablo şemaya çevrilebilir mi? Anahtar dışındaki bir sütunda değerler yineleniyorsa (2–12 grup, grup başına ortalama en az 1,5 satır) o sütuna göre gruplar.
 *  Dönen {sutun, anahtar, grup:[[değer,[anahtar hücreleri]]]} ya da null. Poster kuralı: "hangi hedefte kimler var" bir bakışta görünsün. */
export function semaGrup(b){const a=anahtarSutun(b);let en=null;b.sutun.forEach((ad,c)=>{if(c===a)return;const g=new Map;for(const r of b.satir)if(r[c]&&r[a])(g.get(r[c])||g.set(r[c],[]).get(r[c])).push(r[a]);
  const say=[...g.values()].reduce((n,l)=>n+l.length,0);if(g.size>=2&&g.size<=12&&say/g.size>=1.5&&(!en||g.size>en.grup.length))en={sutun:ad,anahtar:b.sutun[a],grup:[...g]}});return en}
// --- sözcük vurgusu: kullanıcı Oku kipinde bir sözcük seçer; o sözcük sayfanın her yerinde yeşille işaretlenir ve sağda bilgi penceresi açılır.
const kucuk=t=>String(t??'').toLocaleLowerCase('tr'),harfMi=c=>!!c&&/[\p{L}\p{N}]/u.test(c);
/** Seçilen metni terime çevirir: baştaki/sondaki noktalama atılır; 2–48 harf ve en çok 4 sözcük değilse null. */
export const terimAl=t=>{const m=String(t??'').replace(/\s+/g,' ').trim().replace(/^[^\p{L}\p{N}%]+|[^\p{L}\p{N}%)]+$/gu,'');return m.length>=2&&m.length<=48&&m.split(' ').length<=4?m:null};
/** Metindeki terimleri <mark> ile sarar (büyük-küçük harf Türkçe kuralıyla yok sayılır, yalnız sözcük başında eşleşir, çakışmada uzun terim kazanır). Dönen güvenli HTML. */
export function vurgula(t,terimler=[]){t=String(t??'');const l=kucuk(t),ar=[];
 for(const v of[...terimler].sort((a,b)=>b.length-a.length)){const k=kucuk(v);if(k.length<2)continue;for(let i=l.indexOf(k);i>=0;i=l.indexOf(k,i+1)){if(harfMi(l[i-1])||ar.some(([a,b])=>i<b&&i+k.length>a))continue;ar.push([i,i+k.length,v])}}
 if(!ar.length)return esc(t);ar.sort((a,b)=>a[0]-b[0]);let h='',son=0;for(const[a,b,v]of ar){h+=esc(t.slice(son,a))+`<mark class="cs-v" data-v="${esc(v)}">${esc(t.slice(a,b))}</mark>`;son=b}return h+esc(t.slice(son))}
/** Terimin bu bölümdeki can alıcı bilgisi: geçtiği tablo satırları (sütun → değer) ve geçtiği madde, kutu, paragraflar. */
export function terimBilgi(liste,terim,{enCok=6}={}){const k=kucuk(terim),var_=x=>{const l=kucuk(x);for(let i=l.indexOf(k);i>=0;i=l.indexOf(k,i+1))if(!harfMi(l[i-1]))return true;return false},satir=[],metin=[];
 for(const f of liste)for(const b of f.cs?.bloklar||[]){
  if(b.tur==='tablo'){const a=anahtarSutun(b);for(const r of b.satir)if(r.some(var_))satir.push({ust:b.baslik||f.cs.baslik||'',ad:r[a]||'',anahtar:var_(r[a]||''),alan:b.sutun.map((c,i)=>i!==a&&r[i]?[c,r[i]]:null).filter(Boolean)})}
  else if(b.tur==='madde'){for(const m of b.maddeler)if(var_(m))metin.push({ust:b.baslik||f.cs.baslik||'',t:m})}
  else if((b.tur==='kutu'||b.tur==='paragraf')&&var_(b.metin))metin.push({ust:b.baslik||f.cs.baslik||'',t:b.metin,kutu:b.tur==='kutu'})}
 for(const r of satir){const g=new Set;r.alan=r.alan.filter(a=>!satir.some(o=>o!==r&&satir.indexOf(o)<satir.indexOf(r)&&o.ad===r.ad&&o.alan.some(x=>x[0]===a[0]&&x[1]===a[1]))&&!g.has(a.join())&&g.add(a.join()))} // aynı bilgi iki tabloda geçiyorsa bir kez gösterilir
 const dolu=satir.filter(r=>r.alan.length);satir.length=0;satir.push(...dolu);
 satir.sort((x,y)=>y.anahtar-x.anahtar);metin.sort((x,y)=>(y.kutu?1:0)-(x.kutu?1:0)||x.t.length-y.t.length); // önce terimin kendi satırı; uyarı kutuları ve kısa maddeler öne
 return{satir:satir.slice(0,3),metin:metin.slice(0,enCok),toplam:satir.length+metin.length}}
// dugme:false (Oku) → seçilebilir düz yazı + vurgular; dugme:true (Hatırla ve varsayılan) → dokunulabilir sansür bandı.
const yaz=(t,o)=>o.vurgu?vurgula(t,o.vurgu):esc(t);
const hucre=(k,t,o)=>o.dugme===false?`<span class="cs-y">${yaz(t,o)}</span>`:`<button type="button" class="cs-m${o.acik?.has(k)?' acik':''}" data-m="${esc(k)}" aria-pressed="${!!o.isaret?.has(k)}"><span>${esc(t)}</span></button>`;
const blokHtml=(b,bi,o)=>{const k=j=>`${o.id}:${bi}:${j}`;
 return b.tur==='baslik'?`<h4 data-b="${bi}">${esc(b.metin)}</h4>`:b.tur==='paragraf'?`<p data-b="${bi}">${yaz(b.metin,o)}</p>`
 :b.tur==='madde'?`${b.baslik?`<h4>${esc(b.baslik)}</h4>`:''}<ul data-b="${bi}">${b.maddeler.map((m,j)=>`<li>${hucre(k(j),m,o)}</li>`).join('')}</ul>`
 :b.tur==='kutu'?`<aside class="cs-kutu" data-b="${bi}">${b.baslik?`<b>${esc(b.baslik)}</b>`:''}<p>${yaz(b.metin,o)}</p></aside>`
 :b.tur==='tablo'?(sg=>`<figure class="cs-tablo" data-b="${bi}">${b.baslik||sg?`<figcaption>${esc(b.baslik||'')}${sg?`<button type="button" data-sema="${o.id}:${bi}" aria-pressed="${!!o.sema?.has(o.id+':'+bi)}">${o.sema?.has(o.id+':'+bi)?'Tablo':'Şema'}</button>`:''}</figcaption>`:''}${sg&&o.sema?.has(o.id+':'+bi)?`<div class="cs-sema" role="group" aria-label="${esc(sg.sutun)} başlığına göre ${esc(sg.anahtar)}">${sg.grup.map(([d,l])=>`<section><h5>${yaz(d,o)}</h5><p>${l.length} ${esc(sg.anahtar.toLocaleLowerCase('tr'))}</p><ul>${l.map(x=>`<li>${yaz(x,o)}</li>`).join('')}</ul></section>`).join('')}</div>`:`<div><table><thead><tr>${b.sutun.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${(a=>b.satir.map((r,ri)=>`<tr>${r.map((c,ci)=>ci!==a?`<td>${c?hucre(k(ri+'.'+ci),c,o):''}</td>`:`<th scope="row">${yaz(c,o)}</th>`).join('')}</tr>`).join(''))(anahtarSutun(b))}</tbody></table></div>`}</figure>`)(o.dugme===false?semaGrup(b):null):''};
export const csHtml=(cs,o={})=>(cs?.bloklar||[]).map((b,bi)=>blokHtml(b,bi,{id:0,...o})).join('');
/** Bölüm içi arama için notun satırları: [{t: aranacak metin, ust: nerede, bi: blok sırası, j: blok içindeki sıra}]. Tablo satırı "sütun adı: değer" çiftleriyle yazılır; böylece "golimumab doz" gibi aramalar da bulur. */
export function csSatirlar(cs){const l=[];(cs?.bloklar||[]).forEach((b,bi)=>{const ust=b.baslik||cs.baslik||'';
  if(b.tur==='baslik')l.push({t:b.metin,ust:cs.baslik||'',bi,j:0});else if(b.tur==='paragraf'||b.tur==='kutu')l.push({t:b.metin,ust,bi,j:0});
  else if(b.tur==='madde')b.maddeler.forEach((m,j)=>l.push({t:m,ust,bi,j}));else if(b.tur==='tablo')b.satir.forEach((r,j)=>l.push({t:r.map((c,i)=>c?`${b.sutun[i]}: ${c}`:'').filter(Boolean).join(' · '),ust,bi,j}))});return l}
/** Soru üretir (saf). Tablo: satırın ilk hücresi verilir, bir sütunun değeri sorulur (o sütunda en az 3 farklı değer varsa).
 *  Tablo sorusunda verilen şey anahtar sütundaki değerdir (anahtarSutun); anahtarı tablo içinde yinelenen satır atlanır.
 *  Madde: bir madde verilir, hangi başlığın altında olduğu sorulur (en az 3 farklı başlık varsa). Dönen: [{s, ek, d, y:[3 yanlış]}], en çok `adet`. */
export function csSorular(liste,{adet=10,rnd=Math.random}={}){const karis=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},hz=liste.filter(f=>f.cs?.bloklar),tab=[],mad=[];
 // fid + kart: sorunun karşılığı olan kart (csKartlar ile aynı anahtar). Yanlış yanıtta o kart başa döner.
 for(const f of hz)f.cs.bloklar.forEach((b,bi)=>{if(b.tur!=='tablo')return;const a=anahtarSutun(b),tek=v=>v&&b.satir.filter(r=>r[a]===v).length===1; // anahtarı yinelenen satır sorulmaz: tek doğru yanıtı olmaz
  for(let c=0;c<b.sutun.length;c++){if(c===a)continue;const D=[...new Set(b.satir.map(r=>r[c]).filter(Boolean))];if(D.length<3)continue;
   b.satir.forEach((r,ri)=>{if(tek(r[a])&&r[c])tab.push({s:r[a],ek:`${b.sutun[c]}${b.baslik?' · '+b.baslik:''}`,d:r[c],y:karis(D.filter(x=>x!==r[c])).slice(0,3),fid:f.id,kart:`${bi}:r${ri}`})})}});
 const B=[...new Set(hz.flatMap(f=>f.cs.bloklar).filter(b=>b.tur==='madde'&&b.baslik).map(b=>b.baslik))];
 if(B.length>=3)for(const f of hz)f.cs.bloklar.forEach((b,bi)=>{if(b.tur==='madde'&&b.baslik)for(const m of b.maddeler)mad.push({s:m,ek:'Bu madde hangi başlığın altında?',d:b.baslik,y:karis(B.filter(x=>x!==b.baslik)).slice(0,3),fid:f.id,kart:`${bi}:m`})});
 const t=karis(tab),m=karis(mad),sec=[];while(sec.length<adet&&(t.length||m.length)){if(t.length)sec.push(t.pop());if(sec.length<adet&&m.length)sec.push(m.pop())}
 return sec.map(q=>({...q,sik:karis([q.d,...q.y])}))}

// ---------- PDF: tuvale çiz, pdfYaz ile sar ----------
async function csPdf(no,liste){const belge=csBelge(no,liste);if(!belge)return null;const W=1654,H=2339;
 try{await Promise.all(Object.values(YAZI).map(y=>document.fonts.load(y,'ğİşçöü')))}catch{}
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),olc=(yazi,m)=>{x.font=yazi;return x.measureText(m).width},sayfalar=[];
 for(const ops of csDiz(belge,olc,{W,H})){x.fillStyle=R.kagit;x.fillRect(0,0,W,H);x.textBaseline='alphabetic';
  for(const o of ops){x.fillStyle=o.renk;if(o.t==='dolgu')x.fillRect(o.x,o.y,o.w,o.h);else{x.font=o.yazi;x.fillText(o.m,o.x,o.y)}}
  const blob=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.9));
  sayfalar.push({jpeg:new Uint8Array(await blob.arrayBuffer()),satir:ops.filter(o=>o.t==='yazi'&&!o.dip&&o.w>0).map(o=>[o.m,o.x/W,o.ust/H,(o.x+o.w)/W,(o.ust+o.h)/H])})}
 const pdf=pdfYaz(no,sayfalar,new Date().toISOString().slice(0,10));return pdf?new Blob([pdf],{type:'application/pdf'}):null}

// ---------- modele sor ----------
const b64=async blob=>{const u=new Uint8Array(await blob.arrayBuffer());let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
/** Modele gidecek küçük kopya: uzun kenar 1500, JPEG. Sınırı aşarsa görsel gönderilmez (metinle yetinilir). */
async function kucukGorsel(blob){try{const b=await createImageBitmap(blob),o=Math.min(1,1500/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*o);c.height=Math.round(b.height*o);c.getContext('2d').drawImage(b,0,0,c.width,c.height);b.close?.();
  for(const k of[.8,.6]){const s=await b64(await new Promise(ok=>c.toBlob(ok,'image/jpeg',k)));if(s.length<=680000)return s}}catch{}return''}
const statik=()=>location.hostname.endsWith('github.io');
const sifre=()=>{try{return localStorage.getItem('ftr-rag-token')||sessionStorage.getItem('ftr-rag-token')||''}catch{return''}};
async function modeleSor(f,gorselGonder){const metin=(f.satir||[]).map(l=>l[0]).join('\n'),gorsel=gorselGonder||metin.length<200?await kucukGorsel(f.blob):'';
 if(metin.length<200&&!gorsel)throw Error('Bu fotoğraf okunamadı.');
 for(let deneme=0;;deneme++){let r;try{r=await fetch((statik()?RAG_SUNUCU+'/':'')+'api/rag/sayfa',{method:'POST',headers:{'content-type':'application/json',...(sifre()?{authorization:'Bearer '+sifre()}:{})},body:JSON.stringify({metin,gorsel}),signal:AbortSignal.timeout(170000)})}
  catch{throw Error('Sunucuya ulaşılamadı. İnternet bağlantını denetle.')}
  if(r.status===429&&deneme<2){await new Promise(ok=>setTimeout(ok,22000));continue}
  let j=null;try{j=await r.json()}catch{}
  if(r.status===401)throw Error('Şifre gerekli: Kaynak masasında “NVIDIA’ya sor” ayarından erişim şifresini gir.');
  if(r.status===404)throw Error(statik()?'Bulut sunucusu henüz güncellenmedi.':'FTR-STUDIO sunucusu eski sürümle çalışıyor. Siyah sunucu penceresini kapat, FTR-STUDIO-Baslat ile yeniden aç, sonra bu sayfayı yenile.');
  if(!r.ok||!j?.sayfa)throw Error(j?.error||'Çalışma sayfası hazırlanamadı.');return j}}

// ---------- kartlar: aralıklı tekrar (Leitner) ----------
// Kart kaynağı: tablo satırı (ön: anahtar hücre, arka: öteki sütunlar) ve başlıklı madde bloğu (ön: başlık, arka: maddeler). Kimlik "<foto id>:<blok>:r<satır>" ya da "…:m".
// Durum fotoğraf kaydında durur: f.cs.kart["<blok>:r<satır>"] = {k: kutu 0–4, t: yeniden sorulacağı an}. Kutu büyüdükçe aralık açılır.
export const ARALIK=[0,1,3,7,21]; // gün
export function csKartlar(liste){const k=[];for(const f of liste)(f.cs?.bloklar||[]).forEach((b,bi)=>{
  if(b.tur==='tablo'){const a=anahtarSutun(b);b.satir.forEach((r,ri)=>{if(!r[a]||b.satir.filter(x=>x[a]===r[a]).length!==1)return;const arka=b.sutun.map((c,ci)=>ci!==a&&r[ci]?[c,r[ci]]:null).filter(Boolean);
    if(arka.length)k.push({id:`${f.id}:${bi}:r${ri}`,fid:f.id,anahtar:`${bi}:r${ri}`,on:r[a],ek:b.baslik||b.sutun[a],arka})})}
  else if(b.tur==='madde'&&b.baslik&&b.maddeler.length)k.push({id:`${f.id}:${bi}:m`,fid:f.id,anahtar:`${bi}:m`,on:b.baslik,ek:`${b.maddeler.length} madde${f.cs.baslik?' · '+f.cs.baslik:''}`,arka:b.maddeler.map(m=>['',m])})});
 return k}
/** puan: 'bildim' (bir kutu ileri) · 'zor' (aynı kutu, en az 1) · 'bilemedim' (başa, hemen yeniden). */
export const kartPuanla=(d,puan,simdi)=>{const k=d?.k??0,y=puan==='bildim'?Math.min(4,k+1):puan==='zor'?Math.max(1,k):0;return{k:y,t:simdi+ARALIK[y]*864e5}};
/** Bugünün sırası: önce zamanı gelmiş eski kartlar (düşük kutu önce), sonra yeniler; her grup kendi içinde karışık (konular iç içe sorulur). */
export function kartSira(kartlar,durum,simdi,{adet=20,rnd=Math.random}={}){const karis=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const eski=karis(kartlar.filter(c=>{const d=durum(c);return d&&d.t<=simdi})).sort((x,y)=>durum(x).k-durum(y).k),yeni=karis(kartlar.filter(c=>!durum(c)));return[...eski,...yeni].slice(0,adet)}
export function kartOzet(kartlar,durum,simdi){let yeni=0,bekleyen=0,usta=0,sonraki=Infinity;for(const c of kartlar){const d=durum(c);if(!d)yeni++;else{if(d.t<=simdi)bekleyen++;else sonraki=Math.min(sonraki,d.t);if(d.k>=3)usta++}}
 return{toplam:kartlar.length,yeni,bekleyen,usta,sonraki:Number.isFinite(sonraki)?sonraki:null}}

/** Terim için kısa yapay zekâ özeti (akışla). baglam: terimin bu bölümde geçtiği satırlar; yaz(metin) her parçada çağrılır. */
async function kisaBilgi(terim,baglam,yaz,sinyal){const r=await fetch((statik()?RAG_SUNUCU+'/':'')+'api/rag/quick',{method:'POST',signal:sinyal,headers:{'content-type':'application/json',...(sifre()?{authorization:'Bearer '+sifre()}:{})},
  body:JSON.stringify({question:`"${terim}" nedir? Bir FTR asistanının bilmesi gereken en can alıcı 4 bilgi: ne olduğu, ne işe yaradığı, en kritik uyarı, akılda tutma ipucu. Çok kısa yaz.`.slice(0,690),mode:'quick',context:baglam.slice(0,2900)})});
 if(r.status===401)throw Error('Şifre gerekli: Kaynak masasında “NVIDIA’ya sor” ayarından erişim şifresini gir.');if(!r.ok||!r.body)throw Error('Kısa bilgi alınamadı.');
 const o=r.body.getReader(),c=new TextDecoder();let t='';for(;;){const{done,value}=await o.read();if(done)break;t+=c.decode(value,{stream:true});yaz(t)}return t}

// ---------- bölüm sayfasına bağla ----------
const KIP=[['oku','Oku'],['kapat','Hatırla'],['kart','Kartlar'],['sina','Sına']];
const PUAN=[['bilemedim','Bilemedim'],['zor','Zor'],['bildim','Bildim']];
const neZaman=(t,simdi)=>{const g=Math.ceil((t-simdi)/864e5);return g<=1?'yarın':`${g} gün sonra`};
/** kap: bölüm sayfasındaki yer. kaydet(f): fotoğraf kaydını (f.cs ile) cihaza yazar. tazele(): fotoğraf listesini depodan yeniden okutur. Dönen {ciz(liste)}: fotoğraflar değişince çağrılır. */
export function sayfaBagla(kap,no,{kaydet,tazele}){let liste=[],calisiyor=false,durum='',kip='oku',acik=new Set,sema=new Set,tur=null,kart=null,pencere=null,iptal=null;
 // Vurgulanan sözcükler bölüm başına bu cihazda durur (yalnız sözcük listesi; kitap metni değil).
 const VA='ftr-kitap-vurgu-'+no;let vurgu=[];try{const v=JSON.parse(localStorage.getItem(VA)||'[]');if(Array.isArray(v))vurgu=v.filter(x=>typeof x==='string').slice(0,300)}catch{}
 const vurguYaz=()=>{try{localStorage.setItem(VA,JSON.stringify(vurgu))}catch{}};
 const hazirlar=()=>liste.filter(f=>f.cs?.bloklar?.length),toplam=()=>kap.querySelectorAll('.cs-m').length;
 const kd=c=>liste.find(f=>f.id===c.fid)?.cs?.kart?.[c.anahtar]||null;
 const sayac=()=>{const y=$('.cs-sayac',kap);if(!y)return;y.innerHTML=kip==='kapat'?`Açılan <b>${kap.querySelectorAll('.cs-m.acik').length}</b> / ${toplam()} <button type="button" data-cs="ort">Hepsini kapat</button>`:kip==='oku'?`Vurgulu <b>${vurgu.length}</b> sözcük`
   :kip==='kart'&&kart&&!kart.bitti?`Kart <b>${Math.min(kart.i+1,kart.q.length)}</b> / ${kart.q.length}`:kip==='sina'&&tur&&!tur.bitti&&tur.q.length?`Soru <b>${tur.i+1}</b> / ${tur.q.length}`:''};
 // Oku kipinin üstü: içindekiler + her bölümün kart durumu; bugün bekleyen kart sayısı.
 const haritaHtml=()=>{const hz=hazirlar(),tum=csKartlar(hz),simdi=Date.now(),o=kartOzet(tum,kd,simdi),bugun=o.bekleyen+o.yeni;
  return`<div class="cs-harita"><p class="cs-ozet"><span><b>${hz.length}</b> sayfa</span><span><b>${tum.length}</b> kart</span><span><b>${o.usta}</b> oturdu</span>${bugun?`<button type="button" data-kip="kart"><b>${bugun}</b> kart bugün seni bekliyor</button>`:tum.length?`<span>Bugünlük tamam${o.sonraki?`, sıradaki ${neZaman(o.sonraki,simdi)}`:''}</span>`:''}</p>
   <ol>${liste.map((f,i)=>{if(!f.cs?.bloklar?.length)return'';const k=tum.filter(c=>c.fid===f.id),u=k.filter(c=>(kd(c)?.k??0)>=3).length;return`<li><a href="#" data-git="${f.id}">${esc(f.cs.baslik||'Fotoğraf '+(i+1))}</a>${k.length?`<span class="cs-olcer" role="img" aria-label="${u} / ${k.length} kart oturdu"><i style="transform:scaleX(${k.length?u/k.length:0})"></i></span><small>${u}/${k.length}</small>`:''}</li>`}).join('')}</ol></div>`};
 const kartHtml=()=>{if(!kart)return'';const simdi=Date.now(),tum=csKartlar(hazirlar());
  if(!tum.length)return`<div class="cs-sahne"><p class="cs-s-bos">Karta dönüşecek tablo ya da başlıklı madde yok. Birkaç sayfa daha hazırlayınca burası dolar.</p></div>`;
  if(kart.bitti||!kart.q.length){const o=kartOzet(tum,kd,simdi),s=kart.say;return`<div class="cs-sahne cs-s-son"><h4 class="cs-s-soru">${kart.q.length?'Bugünün turu bitti':'Bugünlük kart kalmadı'}</h4>
    ${kart.q.length?`<p class="cs-dokum"><span><b>${s.bildim}</b> bildim</span><span><b>${s.zor}</b> zor</span><span><b>${s.bilemedim}</b> bilemedim</span></p>`:''}
    <p class="cs-s-yorum">${o.usta} / ${o.toplam} kart oturdu.${o.sonraki?` Sıradaki tekrar ${neZaman(o.sonraki,simdi)}.`:''}</p>
    <p class="cs-s-dg">${o.bekleyen+o.yeni?`<button type="button" class="cs-dgm" data-cs="kart-yeni">Sıradaki ${Math.min(20,o.bekleyen+o.yeni)} kart</button>`:`<button type="button" class="cs-dgm ikincil" data-cs="kart-hepsi">Zamanı gelmeden tekrar et</button>`} <button type="button" class="cs-dgm ikincil" data-kip="sina">Kendini sına</button></p></div>`}
  const c=kart.q[kart.i],d=kd(c);
  return`<div class="cs-sahne"><div class="cs-ilerleme" role="img" aria-label="${kart.i} / ${kart.q.length}"><i style="transform:scaleX(${kart.i/kart.q.length})"></i></div>
   <div class="cs-kart${kart.acik?' acik':''}"><p class="cs-s-ek">${esc(c.ek)}${d?` · kutu ${d.k+1}/5`:' · yeni'}</p><h4 class="cs-s-soru">${esc(c.on)}</h4>
    ${kart.acik?`<div class="cs-arka${kart.klavye?'':' canli'}">${c.arka.some(a=>a[0])?`<dl>${c.arka.map(([ad,v])=>`<div><dt>${esc(ad)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`:`<ul>${c.arka.map(([,v])=>`<li>${esc(v)}</li>`).join('')}</ul>`}</div>`:''}</div>
   <div class="cs-s-alt">${kart.acik?`<div class="cs-puan" role="group" aria-label="Ne kadar bildin?">${PUAN.map(([a,ad],i)=>`<button type="button" class="cs-dgm${a==='bildim'?'':' ikincil'}" data-puan="${a}">${ad}<kbd>${i+1}</kbd></button>`).join('')}</div>`
     :`<button type="button" class="cs-dgm" data-cs="kart-ac">Yanıtı göster<kbd>Boşluk</kbd></button><span class="cs-ipucu">Önce aklından söyle, sonra aç.</span>`}</div></div>`};
 const sinaHtml=()=>{if(!tur)return'';if(!tur.q.length)return`<div class="cs-sahne"><p class="cs-s-bos">Soru üretecek kadar tablo ya da başlıklı madde yok. Birkaç sayfa daha hazırlayınca burası dolar.</p></div>`;
  if(tur.bitti){const d=tur.c.filter(x=>x.dogru).length;return`<div class="cs-sahne cs-s-son"><p class="cs-skor" aria-label="${d} doğru, ${tur.q.length} soru"><b>${d}</b><i>/</i>${tur.q.length}</p><p class="cs-s-yorum">${d===tur.q.length?'Hepsi doğru. Bu sayfa sende.':d>=tur.q.length*.7?'İyi gidiyor. Yanlışları bir daha gör.':'Önce “Hatırla” ya da “Kartlar” ile bir tur at, sonra yeniden dene.'}</p>
    <p class="cs-s-dg"><button type="button" class="cs-dgm" data-cs="sina-yeni">Yeni tur</button>${d<tur.q.length?` <button type="button" class="cs-dgm ikincil" data-cs="sina-yanlis">Yanlışlarımı sor (${tur.q.length-d})</button>`:''}</p></div>`}
  const q=tur.q[tur.i],c=tur.c[tur.i];
  return`<div class="cs-sahne"><div class="cs-ilerleme" role="img" aria-label="${tur.i} / ${tur.q.length}"><i style="transform:scaleX(${(tur.i+(c?1:0))/tur.q.length})"></i></div><p class="cs-s-ek">${esc(q.ek)}</p><h4 class="cs-s-soru">${esc(q.s)}</h4>
   <div class="cs-s-sik" role="group" aria-label="Şıklar">${q.sik.map((x,i)=>`<button type="button" data-sik="${i}"${c?' disabled':''}${c&&x===q.d?' data-d="dogru"':c&&c.sec===x?' data-d="yanlis"':''}><kbd>${i+1}</kbd><span>${esc(x)}</span></button>`).join('')}</div>
   <div class="cs-s-alt" role="status">${c?`<span class="cs-damga" data-d="${c.dogru?'dogru':'yanlis'}">${c.dogru?'Doğru':'Yanlış'}</span> <button type="button" class="cs-dgm" data-cs="sina-ileri">${tur.i+1<tur.q.length?'Sıradaki':'Sonucu gör'}<kbd>Enter</kbd></button>`:''}</div></div>`};
 const ciz=()=>{const hazir=hazirlar(),okunmus=liste.filter(f=>f.satir?.length),bekleyen=liste.filter(f=>!f.cs&&(f.satir?.length||f.blob));
  kap.innerHTML=`<h2>Çalışma sayfası <small class="kt-alt">${liste.length?`${hazir.length} / ${liste.length} fotoğraf hazır`:'önce sayfa fotoğrafı ekle'}</small></h2>
   <p class="kt-alt">Yüklediğin fotoğraflardaki yazı ve tablolardan sıfırdan yeni bir sayfa hazırlanır. Fotoğraf ve okunan metin yapay zekâ modeline gönderilir (internet ister); sonuç yalnız bu cihazda durur. Model yanılabilir: doz ve sayıları kitaptan doğrula.</p>
   ${liste.length?`<p class="cs-dg">${bekleyen.length?`<button type="button" class="dg" data-cs="hazirla"${calisiyor?' disabled':''}>Çalışma sayfası hazırla (${bekleyen.length} fotoğraf)</button>`:''}${hazir.length?` <button type="button" class="dg${bekleyen.length?' ikincil':''}" data-cs="ac"${calisiyor?' disabled':''}>PDF’i aç</button> <button type="button" class="dg ikincil" data-cs="indir"${calisiyor?' disabled':''}>PDF indir</button>`:''}</p>`:''}
   <p class="cs-durum kt-alt" role="status">${esc(durum)}${!calisiyor&&liste.length>okunmus.length?` ${liste.length-okunmus.length} fotoğraf henüz metne çevrilmedi; çevrilince sonuç daha güvenilir olur.`:''}</p>
   ${hazir.length?`<article class="cs" data-kip="${kip}"><nav class="cs-kip"><div role="group" aria-label="Çalışma kipi">${KIP.map(([a,ad])=>`<button type="button" data-kip="${a}" aria-pressed="${kip===a}">${ad}</button>`).join('')}</div><span class="cs-sayac" role="status"></span></nav>
    ${kip==='sina'?sinaHtml():kip==='kart'?kartHtml():(kip==='oku'?haritaHtml():`<p class="cs-yonerge">Maddeler ve tablo hücreleri kapalı. Önce aklından söyle, sonra dokunup aç.</p>`)+(kip==='oku'?`<p class="cs-yonerge">Bir sözcüğü seç (çift tıkla ya da parmağını basılı tut): yeşille vurgulanır, en can alıcı bilgisi yanda açılır.</p>`:'')+liste.map((f,i)=>f.cs?.bloklar?.length?`<section id="cs-b-${f.id}">${afisHtml(f,i)}${csHtml(f.cs,kip==='oku'?{id:f.id,dugme:false,vurgu,sema}:{id:f.id,acik})}</section>`:'').join('')}</article>`:''}`;sayac();if(pencere)pencereCiz()};
 const afisHtml=(f,i)=>{const a=afisVeri(f.cs),k=csKartlar([f]),u=k.filter(c=>(kd(c)?.k??0)>=3).length;
  return`<header class="cs-afis" data-boy="${a.boy}"><div class="cs-a-kenar"><b>${String(hazirlar().indexOf(f)+1).padStart(2,'0')}</b><span>Fotoğraf ${i+1}</span>${k.length?`<span>${u} / ${k.length} kart oturdu</span>`:''}<button type="button" data-cs-yenile="${f.id}"${calisiyor?' disabled':''}>Yeniden hazırla</button></div>
   <div class="cs-a-govde"><h3>${esc(f.cs.baslik||'Fotoğraf '+(i+1))}</h3>${a.fikir?`<p class="cs-a-fikir">${esc(a.fikir)}</p>`:''}</div>${a.sayi?`<p class="cs-a-sayi"><b>${esc(a.sayi.deger)}</b><span>${esc(a.sayi.etiket)}</span></p>`:''}</header>`};
 // --- bilgi penceresi (sağda; dar ekranda alttan)
 const pencereCiz=()=>{let y=$('.cs-bilgi',kap);const ana=$('.cs',kap);if(!pencere||!ana){y?.remove();return}if(!y){y=document.createElement('aside');y.className='cs-bilgi';y.setAttribute('role','dialog');y.tabIndex=-1;ana.append(y)}
  const b=terimBilgi(hazirlar(),pencere.terim),isaretli=vurgu.some(v=>kucuk(v)===kucuk(pencere.terim));y.setAttribute('aria-label',pencere.terim+' bilgisi');
  y.innerHTML=`<header><h4>${esc(pencere.terim)}</h4><button type="button" data-cs="bilgi-kapat" aria-label="Kapat">Kapat</button></header>
   <div class="cs-b-ic">${b.satir.map(r=>`<section><p class="cs-b-et">${esc(r.ad)}${r.ust?' · '+esc(r.ust):''}</p><dl>${r.alan.map(([c,v])=>`<div><dt>${esc(c)}</dt><dd>${vurgula(v,[pencere.terim])}</dd></div>`).join('')}</dl></section>`).join('')}
    ${b.metin.length?`<section><p class="cs-b-et">Bu bölümde${b.toplam>b.satir.length+b.metin.length?` · ${b.toplam} yerde geçiyor`:''}</p><ul>${b.metin.map(m=>`<li${m.kutu?' class="uyari"':''}>${vurgula(m.t,[pencere.terim])}</li>`).join('')}</ul></section>`:''}
    ${b.toplam?'':'<p class="cs-b-bos">Bu sözcük hazırlanan sayfalarda başka yerde geçmiyor.</p>'}
    <section class="cs-b-yz"><p class="cs-b-et">Kısa bilgi · yapay zekâ</p><div class="cs-b-yanit" role="status">${pencere.yanit?yanitHtml(pencere.yanit):pencere.hata?esc(pencere.hata):pencere.bekle?'Yazıyor…':`<button type="button" class="cs-dgm ikincil" data-cs="bilgi-sor">Yapay zekâya sor</button>`}</div>${pencere.yanit?'<p class="cs-b-not">Kitaptan değil, modelin kendi bilgisi. Doz ve sayıyı doğrula.</p>':''}</section></div>
   <footer><button type="button" data-cs="bilgi-vurgu">${isaretli?'Vurguyu kaldır':'Vurgula'}</button></footer>`};
 const yanitHtml=t=>{let h='',ul=false;for(const ham of String(t).split('\n')){const s=ham.replace(/\*\*/g,'').trim();if(!s)continue;const m=/^(?:[-•*]|\d+[.)])\s+(.*)$/.exec(s);if(m){if(!ul){h+='<ul>';ul=true}h+=`<li>${esc(m[1])}</li>`}else{if(ul){h+='</ul>';ul=false}h+=`<p>${esc(s)}</p>`}}return h+(ul?'</ul>':'')};
 const pencereAc=(terim,odakla)=>{iptal?.abort();iptal=null;pencere={terim,yanit:'',hata:'',bekle:false};pencereCiz();if(odakla)$('.cs-bilgi',kap)?.focus({preventScroll:true})};
 const pencereKapat=()=>{iptal?.abort();iptal=null;pencere=null;$('.cs-bilgi',kap)?.remove()};
 async function sor(){if(!pencere||pencere.bekle)return;const p=pencere,b=terimBilgi(hazirlar(),p.terim,{enCok:12});p.bekle=true;p.hata='';pencereCiz();iptal=new AbortController;
  try{await kisaBilgi(p.terim,[...b.satir.map(r=>`${r.ad}: ${r.alan.map(a=>a.join(' = ')).join('; ')}`),...b.metin.map(m=>m.t)].join('\n'),t=>{if(pencere!==p)return;p.yanit=t;const y=$('.cs-b-yanit',kap);if(y)y.innerHTML=yanitHtml(t)},iptal.signal)}
  catch(x){if(x.name==='AbortError')return;p.hata=x.message||'Kısa bilgi alınamadı.'}p.bekle=false;if(pencere===p)pencereCiz()}
 /** Seçimi terime çevirip vurgular ve pencereyi açar. Seçim .cs içindeki okuma metninde olmalı. */
 const secimiAl=()=>{if(kip!=='oku')return;const s=getSelection();if(!s||s.isCollapsed||!s.rangeCount)return;const d=s.anchorNode?.parentElement,e=s.focusNode?.parentElement,alan=x=>x?.closest('.cs>section')&&!x.closest('.cs-afis,.cs-bilgi,button,a,figcaption');if(!alan(d)||!alan(e))return;
  const terim=terimAl(String(s));s.removeAllRanges();if(!terim)return bildir('Bir sözcük ya da en çok dört sözcüklük bir ifade seç.');
  if(!vurgu.some(v=>kucuk(v)===kucuk(terim))){vurgu.push(terim);vurguYaz()}const ana=kap.closest('main')||document.scrollingElement,yer=ana.scrollTop;pencere={terim,yanit:'',hata:'',bekle:false};ciz();ana.scrollTop=yer};
 let secZ;kap.addEventListener('pointerup',e=>{if(e.target.closest('.cs-bilgi,button,a'))return;clearTimeout(secZ);secZ=setTimeout(secimiAl,e.pointerType==='touch'?650:30)});
 document.addEventListener('selectionchange',()=>{if(!kap.isConnected||kip!=='oku'||matchMedia('(pointer:fine)').matches)return;clearTimeout(secZ);secZ=setTimeout(secimiAl,900)}); // dokunmatik: seçim tutamaçları bırakılınca
 kap.addEventListener('keydown',e=>{if(e.key==='Escape'&&pencere){e.stopPropagation();pencereKapat()}});
 const odak=s=>$(s,kap)?.focus({preventScroll:true});
 const turAc=q=>{tur={q,c:[],i:0,bitti:false};ciz();odak('.cs-s-sik button')};
 const kartAc=(hepsi)=>{const tum=csKartlar(hazirlar()),simdi=Date.now();kart={q:hepsi?kartSira(tum,()=>null,simdi):kartSira(tum,kd,simdi),i:0,acik:false,bitti:false,klavye:false,say:{bildim:0,zor:0,bilemedim:0},tekrar:new Set};ciz();odak('[data-cs="kart-ac"]')};
 const kartGoster=klavye=>{if(!kart||kart.acik||kart.bitti||!kart.q.length)return;kart.acik=true;kart.klavye=klavye;ciz();odak('[data-puan="bildim"]')};
 async function kartPuan(p){if(!kart?.acik)return;const c=kart.q[kart.i],f=liste.find(f=>f.id===c.fid);kart.say[p]++;
  if(f?.cs){(f.cs.kart??={})[c.anahtar]=kartPuanla(f.cs.kart[c.anahtar],p,Date.now());try{await kaydet(f)}catch{}}
  if(p==='bilemedim'&&!kart.tekrar.has(c.id)){kart.tekrar.add(c.id);kart.q.push(c)} // bilinmeyen kart turun sonunda bir kez daha gelir
  kart.i++;kart.acik=false;if(kart.i>=kart.q.length)kart.bitti=true;ciz();odak(kart.bitti?'.cs-s-dg button':'[data-cs="kart-ac"]')}
 const sik=i=>{if(!tur||tur.bitti||tur.c[tur.i])return;const q=tur.q[tur.i],sec=q.sik[i];if(sec==null)return;tur.c[tur.i]={sec,dogru:sec===q.d};
  if(sec!==q.d&&q.kart){const f=liste.find(f=>f.id===q.fid);if(f?.cs){(f.cs.kart??={})[q.kart]=kartPuanla(f.cs.kart[q.kart],'bilemedim',Date.now());kaydet(f).catch(()=>{})}} // yanlış bilinen, Kartlar'da bugün yeniden sorulur
  ciz();odak('[data-cs="sina-ileri"]')};
 const kipAc=k=>{if(k!=='oku')pencereKapat();kip=k;if(kip==='sina'&&!tur)tur={q:csSorular(hazirlar()),c:[],i:0,bitti:false};if(kip==='kart'&&(!kart||kart.bitti))return kartAc();ciz();odak(`.cs-kip [data-kip="${kip}"]`)};
 async function hazirla(hedef){if(calisiyor)return;calisiyor=true;let tamam=0,hata='',gorsel=true;
  for(const[i,f]of hedef.entries()){durum=`Hazırlanıyor: ${i+1} / ${hedef.length}… (sayfa başına 15–40 saniye)`;ciz();
   try{const j=await modeleSor(f,gorsel);if(j.okuyan==='metin')gorsel=false; // görsel yol kapalıysa kalan sayfalarda fotoğraf boşuna gönderilmez
    f.cs={baslik:j.sayfa.baslik,fikir:j.sayfa.fikir||'',sayi:j.sayfa.sayi||null,bloklar:j.sayfa.bloklar,okuyan:j.okuyan,z:Date.now()};await kaydet(f);tamam++}
   catch(x){hata=x.message;if(/Şifre|Sunucu|sunucu|özellik/.test(hata))break}}
  calisiyor=false;await tazele?.();durum=tamam?`${tamam} sayfa hazırlandı.${hata?' Kalanlar olmadı: '+hata:''}`:hata||'';ciz();if(tamam)bildir(`${tamam} çalışma sayfası hazır.`)}
 // Klavye: Kartlar'da Boşluk/Enter yanıtı açar, 1-2-3 puanlar; Sına'da 1-4 şık seçer. Yazı kutusundayken karışmaz.
 kap.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||!e.target.closest('.cs'))return;const n='1234'.indexOf(e.key);
  if(kip==='kart'&&kart&&!kart.bitti){if(!kart.acik&&(e.key===' '||e.key==='Enter')){e.preventDefault();return kartGoster(true)}if(kart.acik&&n>=0&&n<3){e.preventDefault();return kartPuan(PUAN[n][0])}}
  if(kip==='sina'&&tur&&!tur.bitti&&n>=0&&!tur.c[tur.i]){e.preventDefault();sik(n)}});
 kap.addEventListener('click',async e=>{let x;
  if(x=e.target.closest('mark.cs-v'))return pencereAc(x.dataset.v,true);
  if(x=e.target.closest('[data-sema]')){const k=x.dataset.sema,ana=kap.closest('main')||document.scrollingElement,yer=ana.scrollTop;sema.has(k)?sema.delete(k):sema.add(k);ciz();ana.scrollTop=yer;return kap.querySelector(`[data-sema="${k}"]`)?.focus({preventScroll:true})}
  if(x=e.target.closest('.cs-m')){const k=x.dataset.m;if(kip!=='kapat'||acik.has(k))return;acik.add(k);x.classList.add('acik');return sayac()}
  if(x=e.target.closest('[data-git]')){e.preventDefault();return document.getElementById('cs-b-'+x.dataset.git)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
  if(x=e.target.closest('button[data-kip]'))return kipAc(x.dataset.kip);
  if(x=e.target.closest('[data-sik]'))return sik(+x.dataset.sik);
  if(x=e.target.closest('[data-puan]'))return kartPuan(x.dataset.puan);
  if(x=e.target.closest('[data-cs-yenile]')){const f=liste.find(f=>f.id===+x.dataset.csYenile);return f&&hazirla([f])}
  if(!(x=e.target.closest('[data-cs]')))return;const is=x.dataset.cs;
  if(is==='ort'){acik.clear();return ciz()}
  if(is==='bilgi-kapat')return pencereKapat();if(is==='bilgi-sor')return sor();
  if(is==='bilgi-vurgu'){const k=kucuk(pencere.terim),i=vurgu.findIndex(v=>kucuk(v)===k);if(i>=0)vurgu.splice(i,1);else vurgu.push(pencere.terim);vurguYaz();const ana=kap.closest('main')||document.scrollingElement,yer=ana.scrollTop;if(i>=0)pencere=null;ciz();ana.scrollTop=yer;return}
  if(is==='kart-ac')return kartGoster(e.detail===0);
  if(is==='kart-yeni')return kartAc();if(is==='kart-hepsi')return kartAc(true);
  if(is==='sina-ileri'){if(tur.i+1<tur.q.length){tur.i++;ciz();return odak('.cs-s-sik button')}tur.bitti=true;ciz();return odak('[data-cs="sina-yeni"]')}
  if(is==='sina-yeni')return turAc(csSorular(hazirlar()));
  if(is==='sina-yanlis')return turAc(tur.q.filter((_,i)=>!tur.c[i]?.dogru).map(q=>({...q,sik:[...q.sik].reverse()})));
  if(is==='hazirla')return hazirla(liste.filter(f=>!f.cs&&(f.satir?.length||f.blob)));
  const pen=is==='ac'?window.open('','_blank'):null;x.disabled=true;let b=null;try{b=await csPdf(no,liste)}catch(h){console.error(h)}x.disabled=false;
  if(!b){pen?.close();return bildir('PDF üretilemedi.')}const adres=URL.createObjectURL(b);setTimeout(()=>URL.revokeObjectURL(adres),6e5);
  if(pen)pen.location.href=adres;else{const a=document.createElement('a');a.href=adres;a.download=`bolum-${no}-calisma.pdf`;document.body.append(a);a.click();a.remove();bildir(`bolum-${no}-calisma.pdf indirildi.`)}});
 /** Aramadan gelinir: Oku kipine geçer, notun o satırına kaydırır ve kısa süre çerçeveyle gösterir. */
 const git=(fid,bi,j=0)=>{if(kip!=='oku'){pencereKapat();kip='oku';ciz()}const b=kap.querySelector(`#cs-b-${fid} [data-b="${bi}"]`);if(!b)return;const hedef=(b.tagName==='UL'?b.children[j]:b.tagName==='FIGURE'?b.querySelectorAll('tbody tr')[j]:null)||b;
  hedef.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});hedef.classList.add('cs-bul');setTimeout(()=>hedef.classList.remove('cs-bul'),2600)};
 ciz();return{git,ciz(l){for(const f of l){const e=liste.find(x=>x.id===f.id);if(e?.cs&&!f.cs)f.cs=e.cs}liste=l;if(!calisiyor)ciz()}}}
