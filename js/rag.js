// Separate educational assistant. Provider credentials remain server-side.
import {cssYukle} from './daktilo.js';
const $=(q,k)=>k.querySelector(q);
const modeLabels={quick:'3 dk klinik özet',diagnosis:'Tanı / ayırıcı tanı',treatment:'Tedavi ve rehabilitasyon',case:'Mini klinik vaka'};
const examples=['Wegener hastalığında nörolojik tutulum','Efüzyon ile sinovit arasındaki fark','L5 radikülopati muayenesi','Gonartrozda rehabilitasyon'];
let prefs={endpoint:'',token:''};
try{prefs.endpoint=sessionStorage.getItem('ftr-rag-endpoint')||'';prefs.token=sessionStorage.getItem('ftr-rag-token')||''}catch{}
function endpoint(v){if(!v.trim())return location.origin+'/api/rag/ask';const u=new URL(v.trim());if(u.username||u.password||u.search||u.hash||u.protocol!=='https:'&&!(u.protocol==='http:'&&['localhost','127.0.0.1','[::1]'].includes(u.hostname)))throw Error('HTTPS bir RAG sunucu adresi ya da yerel localhost kullan.');return u.href.replace(/\/+$/,'')+'/api/rag/ask'}
function safeLink(u){try{const a=new URL(u);return a.protocol==='https:'&&!a.username&&!a.password?a.href:null}catch{return null}}
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
function cards(box,list,heading,empty){
 box.replaceChildren(el('h3',heading));
 if(!list?.length){box.append(el('p',empty,'rag-muted'));return}
 for(const s of list){const a=el('a',s.title||'Kaynak','rag-source');const url=safeLink(s.url);if(url){a.href=url;a.target='_blank';a.rel='noopener noreferrer'}else a.removeAttribute('href');const meta=[s.id?'['+s.id+']':'',s.source,s.year,s.publicationType,s.note].filter(Boolean).join(' · ');a.prepend(el('small',meta));box.append(a)}
}
export function rag(k,topic=''){
 cssYukle('css/rag.css');
 k.innerHTML='<section class="rag"><a class="rag-back" href="#/konu">‹ Konu çalışma</a><header><p class="rag-eyebrow">FTR STUDIO / DİNAMİK RAG</p><h1>Klinik AI Asistanı</h1><p>Bir eğitim sorusu sor. Canlı bilimsel kaynaklardan yanıt al, FTR Online bağlantılarını gör.</p></header><form id="rag-form" class="rag-card"><label for="rag-q">Ne öğrenmek istiyorsun?</label><textarea id="rag-q" rows="4" maxlength="700" required placeholder="Örn. Wegener hastalığında nörolojik tutulum nasıl olur?"></textarea><div class="rag-examples" aria-label="Örnek sorular"></div><label for="rag-mode">Çalışma modu</label><select id="rag-mode"><option value="quick">3 dk klinik özet</option><option value="diagnosis">Tanı / ayırıcı tanı</option><option value="treatment">Tedavi ve rehabilitasyon</option><option value="case">Mini klinik vaka</option></select><p class="rag-privacy">Yalnız genel eğitim soruları yaz. İsim, kimlik numarası, epikriz veya tanımlayıcı hasta bilgisi gönderme. Soru, bilimsel arama servisine ve seçili LLM sağlayıcısına gönderilebilir.</p><div class="rag-actions"><button class="dg" type="submit" data-action="ask">Kaynaklı cevap al</button><button class="dg ikincil" type="submit" data-action="search">Sadece kaynak bul</button></div></form><details class="rag-card rag-settings"><summary>Bağlantı ayarları</summary><label for="rag-url">RAG sunucu adresi</label><input id="rag-url" type="url" placeholder="https://kisisel-rag-sunucun.example"><p class="rag-muted">Boş bırakılırsa aynı sunucu kullanılır. GitHub Pages sürümünde ayrı HTTPS RAG sunucusu gerekir.</p><label for="rag-token">Kişisel RAG erişim anahtarı (varsa)</label><input type="password" id="rag-token" autocomplete="off" placeholder="Sunucu erişim anahtarı"><p class="rag-muted">Bu bir NVIDIA veya başka LLM sağlayıcısı API anahtarı değildir. LLM anahtarları sunucuda tutulur. Ayarlar yalnız bu tarayıcı oturumunda saklanır.</p><button type="button" class="dg ikincil" id="rag-save">Bağlantıyı kaydet</button><p id="rag-conf" role="status"></p></details><p id="rag-status" class="rag-status" role="status" aria-live="polite"></p><section id="rag-result" class="rag-result" hidden><div class="rag-card"><h2>Yanıt</h2><p id="rag-meta" class="rag-muted"></p><div id="rag-answer" class="rag-answer"></div><p id="rag-note" class="rag-muted"></p></div><div class="rag-card" id="rag-evidence"></div><div class="rag-card" id="rag-ftr"></div></section></section>';
 const q=$('#rag-q',k),form=$('#rag-form',k),status=$('#rag-status',k),result=$('#rag-result',k),url=$('#rag-url',k),token=$('#rag-token',k),conf=$('#rag-conf',k);
 q.value=topic?topic+' hakkında klinik özet hazırla.':'';
 url.value=prefs.endpoint;token.value=prefs.token;$('#rag-mode',k).title=Object.values(modeLabels).join(' · ');
 for(const ex of examples){const b=el('button',ex,'rag-example');b.type='button';b.onclick=()=>{q.value=ex;q.focus()};$('.rag-examples',k).append(b)}
 function save(){const v=url.value.trim();endpoint(v);prefs={endpoint:v,token:token.value.trim()};try{sessionStorage.setItem('ftr-rag-endpoint',v);sessionStorage.setItem('ftr-rag-token',prefs.token)}catch{}}
 $('#rag-save',k).onclick=()=>{try{save();conf.textContent='Oturum ayarları kaydedildi.'}catch(e){conf.textContent=e.message}};
 let abort=null;
 form.onsubmit=async e=>{e.preventDefault();if(abort)return;const onlySearch=e.submitter?.dataset.action==='search';
 const question=q.value.trim();if(question.length<3){status.textContent='Bir klinik soru yaz.';return}
 let target;try{save();target=endpoint(prefs.endpoint)}catch(err){status.textContent=err.message;return}
 if(!prefs.endpoint&&document.querySelector('meta[name=ftr-statik]')&&location.hostname.endsWith('github.io')){status.textContent='GitHub Pages tek başına güvenli LLM çalıştıramaz. Bağlantı ayarlarına kişisel HTTPS RAG sunucusunu gir.';$('.rag-settings',k).open=true;return}
 abort=new AbortController();const timer=setTimeout(()=>abort?.abort(),180000);form.querySelectorAll('button[type=submit]').forEach(b=>b.disabled=true);result.hidden=true;status.textContent=onlySearch?'Çevrimiçi kaynaklar aranıyor…':'Kaynaklar araştırılıyor, ilgili özetler değerlendiriliyor…';
 try{const r=await fetch(target,{method:'POST',signal:abort.signal,headers:{'content-type':'application/json',...(prefs.token?{authorization:'Bearer '+prefs.token}:{})},body:JSON.stringify({question,mode:$('#rag-mode',k).value,onlySearch})});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw Error(j.error||'RAG sunucusu cevap vermedi ('+r.status+').');
 $('#rag-meta',k).textContent=[j.provider,j.model,j.retrievedAt?new Date(j.retrievedAt).toLocaleString('tr-TR'):'',j.query?'Arama: '+j.query:''].filter(Boolean).join(' · ');
 $('#rag-answer',k).textContent=j.answer||j.error||(onlySearch?'Kaynak araması tamamlandı.':'Kaynaklardan yanıt oluşturulamadı.');
 $('#rag-note',k).textContent=j.warning||'';
 cards($('#rag-evidence',k),j.sources,'Bilimsel kaynaklar (özet düzeyi)','Aramaya uygun bilimsel özet bulunamadı.');
 cards($('#rag-ftr',k),j.ftr,'FTR Online · ilgili okuma bağlantıları','Canlı katalogdan eşleşme alınamadı; erişim veya robots kısıtlı olabilir.');
 const catalog=el('a','FTR Online akademik bölümünü aç','rag-source');catalog.href='https://www.ftronline.com/akademik/';catalog.target='_blank';catalog.rel='noopener noreferrer';$('#rag-ftr',k).append(catalog,el('p','FTR Online yalnız bağlantı keşfi için kullanılır; üyelikli dosyalar indirilmez, başlıklardan tıbbi iddia üretilmez.','rag-muted'));
 result.hidden=false;status.textContent=j.answer?'Kaynaklı eğitim yanıtı hazır.':onlySearch?'Kaynak araması tamamlandı.':'Yanıt oluşturulamadı; açıklama ve mevcut kaynaklar aşağıda.';
 }catch(err){status.textContent=err.name==='AbortError'?'İstek zaman aşımına uğradı.':'Bağlantı hatası: '+err.message+' Sunucunun ve erişim ayarlarının doğru olduğunu kontrol et.'}finally{clearTimeout(timer);abort=null;form.querySelectorAll('button[type=submit]').forEach(b=>b.disabled=false)}};
 return ()=>abort?.abort();
}
