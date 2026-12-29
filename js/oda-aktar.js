// Servis listesini iki cihaz arasında taşır: bu ekranda karekod, öbür cihazın kamerası okur. İNTERNETE ÇIKMAZ, sunucu yok.
// Yalnız servis (D().oda) gider; ilerleme, notlar ve öbür kayıtlar yerinde kalır. Yedek yol: dosya (kamera okuyamazsa).
// GİZLİLİK: paket yalnız bellekte durur; kamera görüntüsü saklanmaz; indirilen dosyada hasta adları açık yazar, uyarısı ekranda.
import {qrMatris,qrSvg} from './qr.js';import {parcala,toplayici} from './aktar-kod.js';import {esc,bildir} from './ortak.js';
const akit=async(veri,S)=>new Uint8Array(await new Response(new Blob([veri]).stream().pipeThrough(new S('deflate-raw'))).arrayBuffer());
export const paketle=oda=>akit(JSON.stringify(oda),CompressionStream);
export const paketAc=async bayt=>JSON.parse(new TextDecoder().decode(await akit(bayt,DecompressionStream)));
const say=o=>({h:Object.values(o?.yatak||{}).filter(y=>y&&y.h).length,b:(o?.bekleyen||[]).length});
const ozet=o=>{const s=say(o);return`${s.h} yatan hasta${s.b?`, ${s.b} bekleyen`:''}`};
/** p: <dialog>. ver: {durum:()=>servis, al:(yeniServis)=>void} */
export function aktarAc(p,ver){let zam=0,akis=null,dur=false;
 const temizle=()=>{dur=true;clearInterval(zam);zam=0;akis?.getTracks().forEach(t=>t.stop());akis=null};
 const kapat=()=>{temizle();if(p.open)p.close()};
 const cerceve=ic=>{p.innerHTML=`<div class="oa"><header><h2>Cihazlar arası aktar</h2><button type="button" class="kt-sil" data-oa-kapat aria-label="Kapat">×</button></header>${ic}</div>`};
 const ana=()=>{temizle();dur=false;cerceve(`<p>Servis listesini bilgisayar ile telefon arasında taşır. İnternete çıkmaz; yalnız servis listesi değişir, ilerlemen yerinde kalır.</p>
  <div class="oa-sec"><button type="button" class="dg" data-oa="gonder"><b>Bu cihazdan gönder</b><small>${esc(ozet(ver.durum()))} · ekranda karekod gösterir</small></button>
  <button type="button" class="dg ikincil" data-oa="al"><b>Öbür cihazdan al</b><small>kamerayla karekodu okur</small></button></div>
  <details class="oa-dosya"><summary>Kamera olmuyorsa: dosyayla aktar</summary><p>Dosyada hasta adları açık yazar. Kabloyla taşı, mesajla ya da e-postayla gönderme; iş bitince iki cihazdan da sil.</p>
  <div class="oa-sec"><button type="button" class="dg ikincil" data-oa="indir">Servis dosyasını indir</button><label class="dg ikincil od-dosya">Servis dosyasından al<input type="file" accept="application/json,.json" data-oa-dosya></label></div></details>`)};
 const gonder=async()=>{const o=ver.durum();if(!say(o).h&&!say(o).b)return bildir('Bu cihazda aktarılacak hasta yok.');let pr;try{pr=parcala(await paketle(o))}catch(x){return bildir(x.message||'Karekod hazırlanamadı.')}
  const svg=pr.map((s,i)=>qrSvg(qrMatris(s),`Aktarım karekodu ${i+1}/${pr.length}`));let i=0;
  cerceve(`<p class="oa-adim"><b>Öbür cihazda:</b> Oda → Cihazlar arası aktar → “Öbür cihazdan al”. Kamerayı bu koda tut${pr.length>1?'; kod kendiliğinden değişir, hepsi okununca biter':''}.</p>
  <div class="oa-kod" data-oa-kod>${svg[0]}</div><p class="oa-durum" role="status">${esc(ozet(o))}${pr.length>1?` · <span data-oa-no>1</span>/${pr.length}. kod`:''}</p>
  <p class="oa-not">Kodda hasta adları vardır: ekranı başkası görmesin, işin bitince kapat.</p><div class="oa-sec"><button type="button" class="dg ikincil" data-oa="ana">← Geri</button></div>`);
  if(pr.length>1)zam=setInterval(()=>{i=(i+1)%pr.length;const k=p.querySelector('[data-oa-kod]');if(!k)return clearInterval(zam);k.innerHTML=svg[i];p.querySelector('[data-oa-no]').textContent=i+1},1100)};
 const onay=gelen=>{temizle();if(!gelen||typeof gelen!=='object'||!gelen.yatak||typeof gelen.yatak!=='object')return hata('Bu, FTR Studio servis listesi değil.');
  cerceve(`<p class="oa-adim"><b>Liste okundu:</b> ${esc(ozet(gelen))}.</p><p>Bu cihazdaki servis listesinin (${esc(ozet(ver.durum()))}) <b>yerine</b> gelsin mi? Sonradan “Yüklemeyi geri al” ile dönebilirsin.</p>
  <div class="oa-sec"><button type="button" class="dg" data-oa="uygula">Evet, bu listeyi al</button><button type="button" class="dg ikincil" data-oa="ana">Vazgeç</button></div>`);
  p.querySelector('[data-oa="uygula"]').onclick=()=>{ver.al(gelen);kapat()}};
 const hata=m=>{temizle();cerceve(`<p class="oa-adim" role="alert">${esc(m)}</p><div class="oa-sec"><button type="button" class="dg ikincil" data-oa="ana">← Geri</button></div>`)};
 const al=async()=>{if(!('BarcodeDetector'in window)||!navigator.mediaDevices?.getUserMedia)return hata('Bu tarayıcı karekod okuyamıyor (telefonda Chrome okur). Aşağıdaki “dosyayla aktar” yolunu kullan ya da listeyi bu cihazdan gönderip öbüründe oku.');
  cerceve(`<p class="oa-adim"><b>Kamerayı öbür ekrandaki karekoda tut.</b> Kod ekranın çoğunu doldursun, parlamasın.</p><div class="oa-kamera"><video playsinline muted></video></div>
  <p class="oa-durum" role="status" data-oa-ilerleme>Kamera açılıyor…</p><div class="oa-sec"><button type="button" class="dg ikincil" data-oa="ana">← Geri</button></div>`);
  const v=p.querySelector('video'),dr=p.querySelector('[data-oa-ilerleme]'),top=toplayici();let det;
  try{det=new BarcodeDetector({formats:['qr_code']});akis=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false});if(dur){temizle();return}v.srcObject=akis;await v.play()}
  catch(x){return hata(x?.name==='NotAllowedError'?'Kamera izni verilmedi. Tarayıcının adres çubuğundan kamera iznini aç ve yeniden dene.':'Kamera açılamadı. Dosyayla aktarmayı dene.')}
  dr.textContent='Karekod aranıyor…';let mesgul=false;
  zam=setInterval(async()=>{if(mesgul||dur||!v.videoWidth)return;mesgul=true;try{for(const k of await det.detect(v)){const r=top.ekle(k.rawValue);
     if(r.durum==='yeni'||r.durum==='var')dr.textContent=`Okunan kod: ${r.var}/${r.toplam}`;else if(r.durum==='baska')dr.textContent='Bu başka bir aktarımın kodu. Geri dönüp yeniden başla.';
     else if(r.durum==='tamam'){clearInterval(zam);zam=0;navigator.vibrate?.(60);let o;try{o=await paketAc(r.bayt)}catch{return hata('Kod okundu ama açılamadı. Yeniden dene.')}return onay(o)}}}catch{}finally{mesgul=false}},160)};
 const indir=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({ftrServis:1,tarih:new Date().toISOString(),oda:ver.durum()})],{type:'application/json'}));Object.assign(document.createElement('a'),{href:u,download:'ftr-servis.json'}).click();setTimeout(()=>URL.revokeObjectURL(u),2e3);bildir('Servis dosyası indirildi. Hasta adları içerir: işin bitince sil.')};
 p.onclick=e=>{if(e.target===p)return kapat();const b=e.target.closest('button');if(!b)return;if('oaKapat'in b.dataset)return kapat();const i=b.dataset.oa;if(i==='ana')ana();else if(i==='gonder')gonder();else if(i==='al')al();else if(i==='indir')indir()};
 p.onchange=async e=>{const f=e.target.closest('[data-oa-dosya]')?.files?.[0];if(!f)return;try{if(f.size>2e6)throw 0;const j=JSON.parse(await f.text());if(j?.ftrServis!==1)throw 0;onay(j.oda)}catch{hata('Bu dosya FTR Studio servis dosyası değil.')}};
 p.addEventListener('close',temizle);p.addEventListener('cancel',temizle);addEventListener('hashchange',kapat,{once:true});
 ana();if(!p.open)p.showModal()}
