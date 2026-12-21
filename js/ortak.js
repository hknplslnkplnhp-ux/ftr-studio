import {T} from '../data/testler.js';import {YAPI,TERIM,KISALTMA} from '../data/yapilar.js';import {KAVRAM,KAVRAM_TERIM} from '../data/kavramlar.js';import {D,kaydet} from './depo.js';import {YAPI_GORSEL} from '../data/anatomi-harita.js';import {ANATOMI_GORSEL} from '../data/anatomi-gorsel.js';import {STATIK} from './mobil.js';
export const $=(q,k=document)=>k.querySelector(q),$$=(q,k=document)=>[...k.querySelectorAll(q)];
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const karis=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
export const sure=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
export const KARE=await fetch('assets/stills/kareler.json').then(r=>r.json());
const kucuk=s=>s.toLocaleLowerCase('tr');
// düz metni tıklanabilir görselli klinik kavramlara ve anatomik yapılara çevirir (her kavram/yapı metinde bir kez)
export function terimli(metin){let p=[{t:String(metin)}];const gorulen=new Set();
 const bol=(ara,yap,kelime)=>{for(let i=0;i<p.length;i++){if(p[i].h)continue;const a=p[i].t,k=kelime?a.indexOf(ara):kucuk(a).indexOf(ara);if(k<0)continue;const once=a[k-1],son=a[k+ara.length];if(once&&/[\p{L}\d]/u.test(once)||kelime&&son&&/[\p{L}\d]/u.test(son))continue;
   p.splice(i,1,{t:a.slice(0,k)},{h:yap(a.slice(k,k+ara.length))},{t:a.slice(k+ara.length)});return true}return false};
 for(const [ara,id] of KAVRAM_TERIM){if(gorulen.has('k:'+id))continue;if(bol(kucuk(ara),x=>`<button type="button" class="terim kv-terim" data-kavram="${id}" title="${esc(KAVRAM[id].ad)} — görselli bilgi kartı">${esc(x)}</button>`,ara.length<=4))gorulen.add('k:'+id)}
 for(const [ara,k] of TERIM){if(gorulen.has('y:'+k))continue;if(bol(kucuk(ara),x=>`<button type="button" class="terim" data-yapi="${k}" title="${esc(YAPI[k].ad)} — görselli anatomi kartı">${esc(x)}</button>`,ara.length<=4))gorulen.add('y:'+k)}
 for(const k in KISALTMA)bol(k,x=>`<abbr tabindex="0" title="${esc(KISALTMA[k])}">${esc(x)}</abbr>`,true);
 return p.map(x=>x.h||esc(x.t)).join('')}
const OKRENK={hareket:'var(--hareket)',kuvvet:'var(--kuvvet)',caba:'var(--caba)',patoloji:'var(--patoloji)'};
export const OKAD={hareket:'Hareket yönü',kuvvet:'Hekimin kuvveti',caba:'Hastanın çabası',patoloji:'Pozitif bulgu'};
let n=0;
export function oklar(ok){const u='o'+n++;return ok.map(([t,p],i)=>{const r=OKRENK[t];if(p.length<2)return`<circle cx="${p[0][0]}" cy="${p[0][1]}" r="4" fill="none" stroke="${r}" stroke-width="1.3"/>`;return`<defs><marker id="${u}${i}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="${r}"/></marker></defs><polyline points="${p.map(a=>a.join()).join(' ')}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3"/><polyline points="${p.map(a=>a.join()).join(' ')}" fill="none" stroke="${r}" stroke-width="1.7" marker-end="url(#${u}${i})"/>`}).join('')}
export function kare(id,i,{ok=true,ad=true,sinif=''}={}){const k=KARE[id][i],t=T[id];return`<figure class="kare ${sinif}"><img src="assets/stills/${id}-${i+1}.webp" width="900" height="900" loading="lazy" alt="${ad?esc(`${t.ad}, ${i+1}. adım: ${t.adim[i][0]}`):'Adı gizlenmiş muayene karesi'}">${ok?`<svg viewBox="0 0 100 100" aria-hidden="true">${oklar(k.ok)}</svg>`:''}</figure>`}
export const okAciklama=id=>{const v=[...new Set(KARE[id].flatMap(k=>k.ok.map(o=>o[0])))];return v.length?`<ul class="ok-anahtar">${v.map(x=>`<li><i style="background:${OKRENK[x]}"></i>${OKAD[x]}</li>`).join('')}</ul>`:''};
export const tipo=(t,s='')=>`<div class="tipo ${s}" aria-hidden="true">${t.tipo.map(([m,b])=>`<span class="t-${b}">${esc(m)}</span>`).join('')}</div>`;
export const foto=t=>t.foto?`<img loading="lazy" referrerpolicy="no-referrer" src="https://i.ytimg.com/vi/${t.video[0]}/hq${t.foto}.jpg" alt="${esc(t.ad)} testinin gerçek uygulaması" onerror="this.replaceWith(Object.assign(document.createElement('p'),{className:'cevrimdisi',textContent:'Fotoğraf yüklenemedi. İnternet bağlantısı gerekiyor.'}))">`:`<p class="cevrimdisi">Bu video için uygulamayı gösteren bağımsız kare yok. Videoyu aç.</p>`;
export const bildir=m=>{const b=$('#bildirim');b.textContent=m;b.hidden=false;clearTimeout(bildir.z);bildir.z=setTimeout(()=>b.hidden=true,4200)};
// yapı popover'ı
const anatomiFig=k=>{const a=YAPI_GORSEL[k],g=a&&ANATOMI_GORSEL[a.img];return g?`<figure class="anatomi"><img src="assets/anatomi/${a.img}.webp" width="${g.w}" height="${g.h}" alt="${esc(a.yazi)}"><figcaption>${esc(a.yazi)}<small>${esc(g.yazar)}, <a href="${esc(g.url)}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, ${esc(g.lisans)}</small></figcaption></figure>`:''};
export function yapiAc(k,e){const y=YAPI[k];if(!y)return;const p=$('#pop'),s=(a,b)=>b?`<dt>${a}</dt><dd>${esc(b)}</dd>`:'';
 p.innerHTML=`<header><div><h3>${esc(y.ad)}</h3><p lang="en">${esc(y.en)}</p></div><button class="kapat" data-pop-kapat aria-label="Kapat">×</button></header>${anatomiFig(k)}<dl>${s('Konum',y.konum)}${s('Origo',y.origo)}${s('İnsersiyo',y.insertio)}${s('İşlev',y.fonk)}${s('İnnervasyon',y.inn)}${s('Palpasyon',y.palp)}${s('Güç testi',y.guc)}${s('Klinik önem',y.klinik)}${s('Patoloji',y.pato)}${s('Görüntüleme',y.gor)}${s('Rehabilitasyon',y.reh)}</dl><footer>${y.test.map(i=>`<a class="cip" href="#/test/${i}">${T[i].ad}</a>`).join('')}</footer>`;
 const x=e?.clientX??innerWidth/2,yy=e?.clientY??innerHeight/3;p.hidden=false;const g=p.getBoundingClientRect();p.style.left=Math.max(8,Math.min(innerWidth-g.width-8,x-40))+'px';p.style.top=Math.max(8,Math.min(innerHeight-g.height-8,yy+16))+'px';p.odak=document.activeElement;$('.kapat',p).focus({preventScroll:true})}
export const popKapat=()=>{const p=$('#pop');if(!p.hidden){p.hidden=true;p.odak?.focus?.({preventScroll:true})}};
// ---- SES: yalnız kullanıcı düğmeye basınca istenir; hız yalnız oynatıcıda değişir ----
// Statik (telefon/internet) sürümde sunucu yok: kayıtlı sesler ses/dizin.json'dan, metnin SHA-256 özetiyle bulunur (sunucudaki normalize ile aynı).
let sesDizin=null;const statikSes=async m=>{sesDizin??=await fetch('ses/dizin.json').then(r=>r.ok?r.json():{}).catch(()=>({}));if(!crypto.subtle)return null;
 const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(String(m).normalize('NFC').replace(/\r\n?/g,'\n').trim())))].map(x=>x.toString(16).padStart(2,'0')).join('');return sesDizin[h]?'ses/'+sesDizin[h]:null};
export const api=async(yol,o={})=>{if(STATIK)throw Error('Bu bölüm yalnız bilgisayardaki FTR STUDIO’da çalışır.');let r;try{r=await fetch('/api'+yol,{...o,headers:o.body?{'content-type':'application/json'}:undefined})}catch{throw Error('Yerel sunucuya ulaşılamadı.')}const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(Error(j.hata||'İşlem tamamlanamadı.'),{kod:j.kod});return j};
const cal=new Audio;let aktif=null;export const oynatici=cal;
const tazele=()=>{$$('.ses').forEach(b=>{const b1=b===aktif;$('[data-ses="oynat"]',b).textContent=b1&&!cal.paused?'Duraklat':'Oynat'})};
for(const e of['play','pause','ended'])cal.addEventListener(e,tazele);
export const sesKutu=({metin,bolum,ders,baslik='Sesli anlatım'})=>`<div class="ses" data-metin="${esc(metin)}" data-bolum="${esc(bolum)}" data-ders="${esc(ders)}"><strong>${esc(baslik)}</strong><button class="dg" data-ses="oynat">Oynat</button><button class="dg ikincil" data-ses="durdur">Durdur</button><button class="dg ikincil" data-ses="tekrar">Baştan</button><label>Hız <select data-ses="hiz">${[.75,1,1.25,1.5].map(x=>`<option ${x===D().ayar.hiz?'selected':''} value="${x}">${x}×</option>`).join('')}</select></label><span class="ses-durum" role="status">mehmet türkçe</span></div>`;
export async function sesOlay(e){const d=e.target.closest('[data-ses]');if(!d)return;const b=d.closest('.ses'),i=d.dataset.ses,du=$('.ses-durum',b);
 if(i==='hiz'){if(e.type==='change'){D().ayar.hiz=+d.value;cal.playbackRate=+d.value;kaydet(true)}return}if(e.type!=='click')return;
 if(!D().ayar.ses){du.textContent='Ses kapalı. Ayarlardan açabilirsin.';return}
 if(i==='durdur'){cal.pause();if(cal.src)cal.currentTime=0;return}
 if(aktif===b&&cal.src){if(i==='tekrar'){cal.currentTime=0;cal.play()}else cal.paused?cal.play():cal.pause();return}
 if(STATIK){d.disabled=true;try{const u=await statikSes(b.dataset.metin);if(!u){du.textContent='Bu anlatımın kaydı yok. Metin ekranda okunabilir.';return}aktif=b;cal.src=u;cal.playbackRate=D().ayar.hiz;cal.volume=D().ayar.duzey;await cal.play();du.textContent='Kayıttan çalıyor.'}catch(x){du.textContent=(x.message||'Çalınamadı.')+' Metin ekranda okunabilir.'}finally{d.disabled=false}return}
 d.disabled=true;try{const g={metin:b.dataset.metin,bolum:b.dataset.bolum,ders:b.dataset.ders};let r=await api('/ses',{method:'POST',body:JSON.stringify({...g,uret:false})});
  let k=r.key;if(!k){if(!b.onay){b.onay=true;du.textContent=`Henüz kaydedilmemiş. Bir kez üretmek ${r.karakter} karakter kredi kullanır; sonra hep kayıttan çalar. Üretmek için yeniden Oynat’a bas.`;return}du.textContent='Üretiliyor…';r=await api('/ses',{method:'POST',body:JSON.stringify(g)});k=r.key}
  aktif=b;cal.src=`/api/ses/dosya/${k}.mp3`;cal.playbackRate=D().ayar.hiz;cal.volume=D().ayar.duzey;await cal.play();du.textContent='Kayıttan çalıyor. Yeni kredi kullanılmadı.';if(r.kaynak==='uretim')du.textContent='Üretildi ve kaydedildi.';api('/ses/dinlendi',{method:'POST',body:JSON.stringify({key:k})}).catch(()=>{})}
 catch(x){du.textContent=x.message+' Metin ekranda okunabilir.'}finally{d.disabled=false}}
