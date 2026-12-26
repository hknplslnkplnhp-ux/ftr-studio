import {FILTERS,MODES,EXAMPLES,paletteActions,suggestedMode,queryPrivacy,endpoint,safeSourceLink,directLiterature,ragYaniti,RAG_SUNUCU} from '../data/kaynak-arama.js';
import {uygulamaAra,TURAD,baglamBul} from '../data/uygulama-ara.js';
const $=(q,root)=>root.querySelector(q);
// Satır simgeleri: aynı çizgi kalınlığında, tek aileden (sabit metin; kullanıcı verisi içermez).
const SIMGE={app:'M4 5h7v14H4zM13 5h7v14h-7z',quick:'M13 3 5 14h6l-1 7 8-11h-6z',ask:'M5 5h14v10H10l-5 4zM9 9h6M9 12h4',signal:'M12 4l9 16H3zM12 10v4M12 17v.5',book:'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11',live:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',url:'M14 5h5v5M19 5l-8 8M11 7H6v11h11v-5'};
const simge=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${SIMGE[k==='library'?'book':k]||SIMGE.url}"/></svg>`;
// Hızlı yanıt düz metin gelir: ilk satır öz, "- " ile başlayanlar madde. Yalnız metin düğümü yazılır (HTML değil).
function yanitYaz(el,metin){el.replaceChildren();let ul=null;for(const ham of String(metin).split('\n')){const t=ham.replace(/\*\*/g,'').trim();if(!t){ul=null;continue}const m=/^(?:[-•*]|\d+[.)])\s+(.*)$/.exec(t);if(m){if(!ul){ul=make('ul');el.append(ul)}ul.append(make('li',m[1]))}else{ul=null;el.append(make('p',t))}}}
const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el};
let dialog,trigger,rows=[],active=0,filter='all',abort=null,runId=0,modeManual=false;
let prefs={url:'',token:''};
try{prefs.url=localStorage.getItem('ftr-rag-endpoint')||sessionStorage.getItem('ftr-rag-endpoint')||'';prefs.token=localStorage.getItem('ftr-rag-token')||sessionStorage.getItem('ftr-rag-token')||''}catch{}
const isStatic=()=>location.hostname.endsWith('github.io');
// Yayındaki sitede yalnız hazır bulut sunucusu çalışır (sayfanın güvenlik kuralı başka adrese bağlanmayı keser); yerelde yazılan adres ya da sayfanın kendi sunucusu.
const sunucu=()=>isStatic()?RAG_SUNUCU:prefs.url;
const hasBackend=()=>!!sunucu()||!isStatic();
const sifreGerek=()=>isStatic()&&!!sunucu()&&!prefs.token;
const yetki=()=>prefs.token?{authorization:'Bearer '+prefs.token}:{};
function safeOpen(url){const u=safeSourceLink(url);if(u)window.open(u,'_blank','noopener,noreferrer')}
function resetRequest(){runId++;abort?.abort();abort=null}
function msg(s){$('#kp-status',dialog).textContent=s}
function connection(s){$('#kp-connection',dialog).textContent=s}
function saveConfig(){
 const url=isStatic()?'':$('#kp-url',dialog).value.trim(),token=$('#kp-token',dialog).value.trim();endpoint(url,location.origin);
 if(/^nvapi-/i.test(token)||/^sk-/i.test(token))throw Error('Bu alan NVIDIA veya başka LLM API anahtarı için değildir; yalnız RAG erişim anahtarı kullanılır.');
 prefs={url,token};try{localStorage.setItem('ftr-rag-endpoint',url);const kalici=$('#kp-hatirla',dialog).checked;(kalici?localStorage:sessionStorage).setItem('ftr-rag-token',token);(kalici?sessionStorage:localStorage).removeItem('ftr-rag-token')}catch{}
 connection(sifreGerek()?'Erişim şifresini yaz':sunucu()?'Kaydedildi · bağlantıyı test et':isStatic()?'NVIDIA için HTTPS sunucu gerekli':'Yerel RAG sunucusu');
}
// Pencere açılınca kendiliğinden bakar: NVIDIA bağlı mı? Sonuç düz Türkçe yazılır, gereksiz alanlar gizlenir.
// Bu bilgisayarda anahtar sunucudadır (EVA dosyasından okunur): kullanıcının buraya bir şey yazması gerekmez.
async function durumBak(){
 const baslik=$('#kp-settings summary',dialog),alan=g=>{for(const q of['#kp-url','#kp-token','#kp-hatirla'])$(q,dialog).closest('label').style.display=g&&!(q==='#kp-url'&&isStatic())?'':'none';$('#kp-save',dialog).style.display=g?'':'none';$('#kp-not',dialog).style.display=g?'':'none'};
 const yaz=(k,m,g)=>{baslik.textContent='NVIDIA bağlantısı: '+k;connection(m);alan(g)};
 if(!hasBackend())return yaz('yok','NVIDIA için sunucu gerekli.',true);
 if(sifreGerek())return yaz('şifre bekliyor','Bir kez erişim şifresini yaz ve Kaydet’e bas. Şifre bilgisayarındaki storage/rag-sifre.txt dosyasında.',true);
 yaz('denetleniyor…','',false);
 try{const r=await fetch(endpoint(sunucu(),location.origin)+'/health',{headers:yetki(),signal:AbortSignal.timeout(8000),cache:'no-store'});
  if(r.status===404&&!isStatic()&&!prefs.url)return yaz('bağlı değil','Bu bilgisayardaki FTR Studio eski sürümle açık duruyor. Siyah sunucu penceresini kapat, FTR-STUDIO-Baslat.cmd ile yeniden aç; başka bir şey yazman gerekmez.',false);
  if(!r.ok)throw 0;const j=await r.json();if(!j.ok)throw 0;
  if(j.authRequired&&j.authorized===false)return yaz('şifre yanlış','Erişim şifresi yanlış ya da eksik. Doğrusunu yaz ve Kaydet’e bas.',true);
  if(!(j.nvidiaConfigured||j.configured))return yaz('anahtar yok','Sunucu açık ama NVIDIA anahtarı bulunamadı. Anahtar EVA projesindeki .env.local dosyasında NVIDIA_API_KEY= satırı olarak durmalı; ekleyip FTR Studio’yu yeniden başlat. Anahtarı buraya yazma.',false);
  yaz('bağlı ✓',isStatic()?'Hazır. Sorunu yukarıya yaz, “NVIDIA hızlı yanıt”ı seç.':'Hazır: anahtar bu bilgisayarda sunucuda duruyor, buraya bir şey yazman gerekmez. Sorunu yukarıya yaz, “NVIDIA hızlı yanıt”ı seç.',isStatic());
 }catch{yaz('ulaşılamıyor',isStatic()?'Sunucuya ulaşılamadı. İnternetini kontrol et.':'Sunucuya ulaşılamadı. FTR Studio’yu yeniden başlat.',!!prefs.url||isStatic())}
}
async function health(){
 try{saveConfig();if(!hasBackend())throw Error('GitHub Pages üzerinde NVIDIA için bağlı HTTPS RAG sunucusu gerekir.');
 connection('Bağlantı sınanıyor…');const r=await fetch(endpoint(sunucu(),location.origin)+'/health',{headers:yetki(),signal:AbortSignal.timeout(8000),cache:'no-store'});
 if(!r.ok)throw Error('Sunucu sağlık kontrolü başarısız.');const j=await r.json();
 if(!j.ok)throw Error('RAG sunucusu doğrulanamadı.');if(j.authRequired&&j.authorized===false)throw Error(prefs.token?'Sunucu açık ama erişim şifresi yanlış.':'Sunucu açık · erişim şifresini yaz.');connection(j.nvidiaConfigured||j.configured?'Sunucu erişilebilir · model yapılandırılmış; gerçek yanıt ile doğrula':'Kaynak sunucusu erişilebilir · NVIDIA anahtarı henüz tanımlı değil');
 }catch(e){connection(e.message||'Sunucuya bağlanılamadı.')}
}
function draw(keepMode=false){
 resetRequest();const q=$('#kp-query',dialog).value.trim(),list=$('#kp-results',dialog);
 $('#kp-output',dialog).hidden=true;msg('');
 if(!keepMode&&!modeManual)$('#kp-mode',dialog).value=suggestedMode(q);
 dialog.classList.toggle('kp-yazili',q.length>0);
 rows=[...(filter==='all'||filter==='app'?uygulamaAra(q,filter==='app'?12:5).map(x=>({id:'app:'+x.tur+':'+(x.bag||x.yol),group:'Uygulamada',title:x.ad,description:x.tur==='kavram'?'Kavram · '+x.alt:x.alt,kind:'app',yol:x.yol,bag:x.bag})):[]),...paletteActions(q,filter)];active=0;list.replaceChildren();
 if(q.length>0&&queryPrivacy(q)&&q.length>=3)msg(queryPrivacy(q));
 let group;
 rows.forEach((a,i)=>{
  if(a.group!==group){group=a.group;list.append(make('p',group,'kp-group'))}
  const b=make('button',null,'kp-row');b.type='button';b.id='kp-opt-'+i;b.setAttribute('role','option');b.setAttribute('aria-selected','false');b.dataset.index=i;
  const icon=make('span',null,'kp-symbol');icon.innerHTML=simge(a.kind==='consensus'?'live':a.kind);icon.setAttribute('aria-hidden','true');
  const label=make('span',null,'kp-label');label.append(make('strong',a.title),make('small',a.description));b.append(icon,label,make('span','↵','kp-enter'));b.onclick=()=>choose(i);list.append(b);
 });
 if(!rows.length)list.append(make('p',q.length<3&&(filter==='ai'||filter==='ftr'||filter==='consensus')?'Sorunu yukarıya yaz (en az üç harf); seçenekler o zaman çıkar.':'Eşleşme bulunamadı. Daha genel bir klinik terim yaz.','kp-empty'));
 mark(false);
}
function mark(scroll=true){
 const q=$('#kp-query',dialog);dialog.querySelectorAll('.kp-row').forEach((b,i)=>b.setAttribute('aria-selected',String(i===active)));
 const b=$('#kp-opt-'+active,dialog);
 if(b){q.setAttribute('aria-activedescendant',b.id);if(scroll)b.scrollIntoView({block:'nearest'})}else q.removeAttribute('aria-activedescendant');
}
function addSources(parent,title,sources,empty,allowNoLink=false){
 const sec=make('section',null,'kp-sourceblock');sec.append(make('h3',title));if(!sources?.length)sec.append(make('p',empty,'kp-muted'));
 for(const s of sources||[]){const u=safeSourceLink(s.url);if(!u&&!allowNoLink)continue;
  const a=make(u?'a':'div',null,'kp-source');if(u){a.href=u;a.target='_blank';a.rel='noopener noreferrer'}if(s.id)a.id='kp-source-'+s.id;
  a.append(make('span',[s.id?'['+s.id+']':'',s.source,s.year,s.publicationType].filter(Boolean).join(' · '),'kp-muted'),make('strong',String(s.title||'Kaynak')),make('small',s.note|| (u?'Kaynağı aç ↗':'Kaynak bağlantısı sağlanmadı')));sec.append(a)}
 parent.append(sec);
}
function showResponse(j,scope){
 const out=$('#kp-output',dialog);out.replaceChildren();out.hidden=false;
 const h=make('div',null,'kp-answer-head');h.append(make('h2',j.answer?'Kaynaklı eğitim yanıtı':'Kaynak sonuçları'),make('small',[j.provider,j.model,j.retrievedAt?new Date(j.retrievedAt).toLocaleString('tr-TR'):'',j.query?'Arama: '+j.query:''].filter(Boolean).join(' · '),'kp-muted'));out.append(h);
 if(j.answer){const a=make('div',null,'kp-answer');for(const word of String(j.answer).split(/(\[\d+\])/g)){const id=/^\[(\d+)\]$/.exec(word)?.[1];if(id&&(j.sources||[]).some(s=>String(s.id)===id)){const b=make('button',word,'kp-cite');b.type='button';b.onclick=()=>$('#kp-source-'+id,dialog)?.scrollIntoView({block:'center',behavior:'smooth'});a.append(b)}else a.append(document.createTextNode(word))}out.append(a)}
 if(j.error)out.append(make('p',j.error,'kp-error'));if(j.warning)out.append(make('p',j.warning,'kp-muted'));
 if(scope!=='ftr')addSources(out,'Bilimsel kaynaklar',j.sources,'İlgili bilimsel kaynak bulunamadı.',j.provider==='Consensus');
 if(scope!=='literature')addSources(out,'FTR Online okuma bağlantıları',j.ftr,'Canlı katalogdan eşleşme alınamadı. Katalog erişimi ve robots kuralları geçerlidir.');
 if(scope!=='literature'){const a=make('a','FTR Online akademik kataloğunu aç ↗','kp-catalog');a.href='https://www.ftronline.com/akademik/';a.target='_blank';a.rel='noopener noreferrer';out.append(a)}
 out.scrollIntoView({block:'start',behavior:'smooth'});
}
async function live(a){
 const question=$('#kp-query',dialog).value.trim(),problem=queryPrivacy(question);if(problem){msg(problem);return}
 resetRequest();const id=runId,onlySearch=a.kind==='live',scope=a.scope||'all',c=new AbortController();abort=c;
 const timer=setTimeout(()=>c.abort(),100000);$('#kp-output',dialog).hidden=true;
 if(!hasBackend()&&scope!=='literature'){clearTimeout(timer);abort=null;$('#kp-settings',dialog).open=true;msg(scope==='ftr'?'Canlı FTR Online katalog taraması için RAG sunucusu gerekir. Katalog bağlantısını doğrudan açabilirsin.':'NVIDIA henüz bağlı değil. Bağlantı ayarlarından güvenli RAG sunucusunu tanımla.');return}
 if(sifreGerek()&&scope!=='literature'){clearTimeout(timer);abort=null;$('#kp-settings',dialog).open=true;msg('Bir kez erişim şifresini yaz ve Kaydet’e bas.');$('#kp-token',dialog).focus();return}
 msg(onlySearch?'Canlı kaynaklar aranıyor…':'Bilimsel kaynaklar aranıyor, NVIDIA yanıtı hazırlanıyor…');
 try{
  let j;if((!hasBackend()||sifreGerek())&&scope==='literature')j=await directLiterature(question,c.signal);
  else{const r=await fetch(endpoint(sunucu(),location.origin)+'/ask',{method:'POST',signal:c.signal,headers:{'content-type':'application/json',...yetki()},body:JSON.stringify({question,mode:$('#kp-mode',dialog).value,onlySearch,scope})});j=await ragYaniti(r)}
  if(id!==runId||!dialog.open)return;msg(j.answer||onlySearch?'Arama tamamlandı.':'Kaynaklar hazır; model yanıtı alınamadı.');showResponse(j,scope);
 }catch(e){if(id!==runId||!dialog.open)return;msg(e.name==='AbortError'?'İstek zaman aşımına uğradı.':e.goster?e.message:'Bağlantı hatası. Sunucu ayarını kontrol et veya PubMed bağlantısını aç.');if(e.ayar)$('#kp-settings',dialog).open=true}
 finally{clearTimeout(timer);if(id===runId)abort=null}
}
// Consensus: tek, kullanıcı tarafından başlatılan, yalnız bibliyografik arama (anahtar sunucuda).
let lastConsensusStart=0,consensusInFlight=false;
async function consensus(){
 const question=$('#kp-query',dialog).value.trim(),problem=queryPrivacy(question);if(problem){msg(problem);return}
 if(!hasBackend()||sifreGerek()){msg('Consensus için güvenli RAG sunucusu ve geçerli erişim şifresi gerekir.');$('#kp-settings',dialog).open=true;return}
 if(consensusInFlight||Date.now()-lastConsensusStart<1500){msg('Önceki Consensus aramasının tamamlanmasını bekleyin.');return}
 if(!window.confirm('Bu soru yalnız genel tıbbi araştırma içermeli. Hasta adı, kimlik, dosya numarası, oda/yatak veya epikriz bilgisi olmadığını onaylıyor musunuz?'))return;
 lastConsensusStart=Date.now();consensusInFlight=true;resetRequest();const id=runId,c=new AbortController();abort=c;const timer=setTimeout(()=>c.abort(),30000);
 $('#kp-output',dialog).hidden=true;msg('Consensus Medical Mode ile makaleler aranıyor…');
 try{
  const r=await fetch(endpoint(sunucu(),location.origin)+'/consensus',{method:'POST',signal:c.signal,headers:{'content-type':'application/json',...yetki()},body:JSON.stringify({question,confirmedGeneral:true})});
  if(r.status===404||r.status===405)throw Object.assign(Error('Consensus sunucu eklentisi henüz etkin değil. Mevcut NVIDIA araması çalışmaya devam eder.'),{goster:true});
  const j=await ragYaniti(r);
  if(j.provider!=='Consensus'||!Array.isArray(j.sources))throw Object.assign(Error('Consensus yanıtı doğrulanamadı. Sunucu eklentisini kontrol edin.'),{goster:true});
  if(id!==runId||!dialog.open)return;msg('Consensus araması tamamlandı.');showResponse(j,'literature');
 }catch(e){if(id!==runId||!dialog.open)return;msg(e.name==='AbortError'?'Consensus isteği zaman aşımına uğradı.':e.goster?e.message:'Consensus bağlantısı kurulamadı. Sunucu ayarını kontrol edin.');if(e.ayar)$('#kp-settings',dialog).open=true}
 finally{consensusInFlight=false;clearTimeout(timer);if(id===runId)abort=null}
}
// Hızlı yanıt: kaynak taraması yok, metin geldikçe yazılır. Kaynaksız olduğu yanıtın üstünde ve altında yazar.
async function hizli(){
 const question=$('#kp-query',dialog).value.trim(),problem=queryPrivacy(question);if(problem){msg(problem);return}
 resetRequest();const id=runId,c=new AbortController();abort=c;const timer=setTimeout(()=>c.abort(),60000),out=$('#kp-output',dialog);out.hidden=true;
 if(!hasBackend()||sifreGerek()){clearTimeout(timer);abort=null;$('#kp-settings',dialog).open=true;msg(sifreGerek()?'Bir kez erişim şifresini yaz ve Kaydet’e bas.':'NVIDIA henüz bağlı değil. Bağlantı ayarlarından sunucuyu tanımla.');if(sifreGerek())$('#kp-token',dialog).focus();return}
 const not=baglamBul(question);msg('NVIDIA yanıtlıyor…');
 try{
  const r=await fetch(endpoint(sunucu(),location.origin)+'/quick',{method:'POST',signal:c.signal,headers:{'content-type':'application/json',...yetki()},body:JSON.stringify({question,mode:$('#kp-mode',dialog).value,...(not.metin?{context:not.metin}:{})})});
  if(!r.ok){let j={};try{j=await r.json()}catch{/* gövde JSON değil */}if(r.status===401)$('#kp-settings',dialog).open=true;throw Error(r.status===401?'Erişim şifresi yanlış ya da eksik. Bağlantı ayarlarından düzelt.':r.status===429?'Çok sık soruldu. Bir dakika sonra tekrar dene.':r.status===404?'Sunucu hızlı yanıtı henüz tanımıyor: bilgisayarda FTR Studio’yu kapatıp yeniden başlat.':j.error||'Sunucu yanıt vermedi ('+r.status+').')}
  out.replaceChildren();const h=make('div',null,'kp-answer-head');h.append(make('h2','Hızlı yanıt'),make('small',not.ad.length?'NVIDIA · uygulamadaki ders notuyla: '+not.ad.join(', '):'NVIDIA · kaynak taraması yapılmadı','kp-muted'));const a=make('div',null,'kp-answer kp-hizli');out.append(h,a);out.hidden=false;let tum='',kare=0;
  const rd=r.body.getReader(),coz=new TextDecoder();let ilk=true;
  for(;;){const{done,value}=await rd.read();if(done)break;if(id!==runId||!dialog.open){rd.cancel().catch(()=>{});return}tum+=coz.decode(value,{stream:true});kare||=requestAnimationFrame(()=>{kare=0;if(id===runId)yanitYaz(a,tum)}); /* kare başına tek çizim */if(ilk){ilk=false;msg('Yazıyor…');out.scrollIntoView({block:'start',behavior:'smooth'})}}
  cancelAnimationFrame(kare);if(id!==runId||!dialog.open)return;yanitYaz(a,tum);msg('Yanıt tamam.');out.append(make('p','Kaynaksız model yanıtıdır; yanılabilir. Sayı, doz ve klinik karar için kılavuzdan doğrula.','kp-muted'));
  const b=make('button','Aynı soruyu kaynaklarla yanıtla (atıflı, daha yavaş) →','kp-dogrula');b.type='button';b.onclick=()=>live({kind:'ask'});out.append(b);
 }catch(e){if(id!==runId||!dialog.open)return;msg(e.name==='AbortError'||e.name==='TimeoutError'?'İstek zaman aşımına uğradı.':e instanceof TypeError?'Bağlantı hatası. İnternetini ve sunucu ayarını kontrol et.':e.message)}
 finally{clearTimeout(timer);if(id===runId)abort=null}
}
function choose(i){
 const a=rows[i];if(!a)return;active=i;mark(false);
 if(a.kind==='consensus')return consensus();
 if(a.kind==='quick')return hizli();
 if(a.kind==='ask'||a.kind==='live')return live(a);
 if(a.kind==='signal'){dialog.close();import('./klinik-kaynak.js').then(m=>m.klinikPopup(a.key));return}
 if(a.kind==='book'||a.kind==='library'){const q=a.kind==='book'?a.title:$('#kp-query',dialog).value.trim();dialog.close();location.hash='#/kaynaklar'+(q?'/'+encodeURIComponent(q):'');return}
 if(a.kind==='app'){const t=trigger;trigger=null;dialog.close();if(a.bag)import('./bag.js').then(m=>m.bagAc(a.bag,t));else location.hash=a.yol;return}
 if(a.kind==='url')safeOpen(a.url);
}
function build(){
 dialog=make('dialog',null,'kp-dialog');dialog.setAttribute('aria-labelledby','kp-title');
 dialog.innerHTML=`<div class="kp-panel"><header class="kp-head"><div><h2 id="kp-title">Klinik arama</h2><p>Kaynaklar, kılavuzlar, NVIDIA ve Consensus</p></div><button type="button" id="kp-close" aria-label="Klinik aramayı kapat">×</button></header>
 <div class="kp-searchline"><span aria-hidden="true">⌕</span><input id="kp-query" role="combobox" aria-label="Klinik sorun veya kaynak adı" aria-controls="kp-results" aria-expanded="true" aria-autocomplete="list" maxlength="700" type="search" autocomplete="off" placeholder="Örn. Şeker 500, Wegener, spastisite…" /></div>
 <div class="kp-filters" role="group" aria-label="Kaynak türü"></div>
 <div class="kp-toolbar"><label>Yanıt biçimi <select id="kp-mode"></select></label><div class="kp-keys"><kbd>↑</kbd><kbd>↓</kbd> seç <kbd>↵</kbd> aç <kbd>Esc</kbd> kapat</div></div>
 <div class="kp-scroll"><div class="kp-examples" aria-label="Örnek aramalar"></div><div id="kp-results" role="listbox" aria-label="Klinik kaynak önerileri"></div><p id="kp-status" role="status" aria-live="polite"></p><section id="kp-output" hidden></section>
 <details id="kp-settings" class="kp-settings"><summary>NVIDIA bağlantı ayarları</summary><label>Sunucu adresi (boş bırakılabilir)<input type="url" id="kp-url" autocomplete="off" placeholder="https://kisisel-rag-sunucun"></label><label>Erişim şifresi<input type="password" id="kp-token" autocomplete="off" placeholder="NVIDIA anahtarı değil"></label><label class="kp-hatirla"><input type="checkbox" id="kp-hatirla" checked> Bu cihazda hatırla</label><p id="kp-not">NVIDIA anahtarı yalnız sunucuda durur. Ortak bilgisayarda “hatırla” işaretini kaldır.</p><div class="kp-settings-actions"><button id="kp-save" type="button">Kaydet</button><button id="kp-test" type="button">Bağlantıyı test et</button></div><p id="kp-connection" role="status"></p></details>
 </div><footer class="kp-footer">Yalnız genel eğitim soruları. Hasta adı, kimlik, epikriz veya tanımlayıcı sağlık verisi yazma. Canlı arama yalnız seçim yaptığında gönderilir.</footer></div>`;
 document.body.append(dialog);
 for(const [id,label] of FILTERS){const b=make('button',label);b.type='button';b.dataset.filter=id;b.setAttribute('aria-pressed',String(id==='all'));b.onclick=()=>{filter=id;dialog.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw(true);$('#kp-query',dialog).focus()};$('.kp-filters',dialog).append(b)}
 for(const [id,label] of MODES){const o=make('option',label);o.value=id;$('#kp-mode',dialog).append(o)}
 for(const ex of EXAMPLES){const b=make('button',ex);b.type='button';b.onclick=()=>{$('#kp-query',dialog).value=ex;modeManual=false;draw();$('#kp-query',dialog).focus()};$('.kp-examples',dialog).append(b)}
 $('#kp-close',dialog).onclick=()=>dialog.close();
 $('#kp-mode',dialog).onchange=()=>{modeManual=true};
 $('#kp-query',dialog).oninput=()=>draw();
 $('#kp-query',dialog).onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(rows.length){active=(active+(e.key==='ArrowDown'?1:rows.length-1))%rows.length;mark()}}else if(e.key==='Enter'){e.preventDefault();choose(active)}};
 $('#kp-save',dialog).onclick=()=>{try{saveConfig();durumBak()}catch(e){connection(e.message)}};
 $('#kp-test',dialog).onclick=health;
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dialog.close()}});
 dialog.addEventListener('close',()=>{resetRequest();$('#kp-query',dialog).value='';$('#kp-output',dialog).replaceChildren();trigger?.focus({preventScroll:true})});
}
export function kaynakPaletiAc(button,soru=''){
 trigger=button;if(!dialog)build();if(dialog.open&&!soru){$('#kp-query',dialog).focus();return}
 modeManual=false;filter='all';dialog.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filter==='all')));
 $('#kp-query',dialog).value=soru;$('#kp-url',dialog).value=prefs.url;$('#kp-url',dialog).closest('label').style.display=isStatic()?'none':'';$('#kp-token',dialog).value=prefs.token;$('#kp-settings',dialog).open=false;
 draw();dialog.showModal();$('#kp-query',dialog).focus();durumBak();
}
