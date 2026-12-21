// Vaka görüntüleme paneli: birden çok kesit/yöntem sekmesi, isteğe bağlı patoloji işaretleri ve
// "radyolojide nelere bakılır" bilgisi. İşaret ve vakaya özgü ipuçları, öğrenci X-Ray satırını yanıtladıktan
// sonra açılır (soruyu ele vermesin diye); genel okuma sırası her zaman görünür.
import {GORSEL} from '../data/gorseller.js';import {RADYO,GENEL} from '../data/radyoloji.js';import {esc} from './ortak.js';
const durum={};// vaka id -> {i: seçili görüntü, isaret: bool}
const RENK={patoloji:'#ff4d8d',olcu:'#ffd43b',normal:'#69db7c'};
// isaret: {s:'daire'|'elips'|'ok'|'cizgi', x,y (yüzde), r|rx,ry (genişliğin yüzdesi), x2,y2, e: etiket, ex,ey: etiket yeri, k: 'patoloji'|'olcu'|'normal'}
function svg(g,w,h){const X=v=>v*w/100,Y=v=>v*h/100,R=v=>v*w/100,sw=w/220,fs=w/30;
 return g.isaret.map((m,i)=>{const c=RENK[m.k||'patoloji'];let s='';
  if(m.s==='daire'||m.s==='elips')s=`<ellipse cx="${X(m.x)}" cy="${Y(m.y)}" rx="${R(m.rx??m.r)}" ry="${R(m.ry??m.r)}" fill="none" stroke="${c}" stroke-width="${sw}"/>`;
  else{const id='ra'+i;s=`${m.s==='ok'?`<defs><marker id="${id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="${c}"/></marker></defs>`:''}<line x1="${X(m.x)}" y1="${Y(m.y)}" x2="${X(m.x2)}" y2="${Y(m.y2)}" stroke="${c}" stroke-width="${sw}" ${m.s==='ok'?`marker-end="url(#${id})"`:`stroke-dasharray="${sw*3} ${sw*2}"`}/>${m.s==='cizgi'?[[m.x,m.y],[m.x2,m.y2]].map(([a,b])=>`<circle cx="${X(a)}" cy="${Y(b)}" r="${sw*1.6}" fill="${c}"/>`).join(''):''}`}
  const ex=X(m.ex??m.x),ey=Y(m.ey??(m.y-(m.ry??m.r??4)-3));
  return s+(m.e?`<text x="${ex}" y="${ey}" font-size="${fs}" fill="#fff" stroke="#000" stroke-width="${fs/5}" paint-order="stroke" text-anchor="${m.ta||'middle'}" font-weight="700">${esc(m.e)}</text>`:'')}).join('')}
export function radyoHtml(v,yanitli){const r=RADYO[v.id];if(!r)return'';const d=durum[v.id]??={i:0,isaret:false},g=r.goruntu[d.i]||r.goruntu[0];
 const sekme=r.goruntu.length>1?`<div class="radyo-sek" role="tablist" aria-label="Görüntüler">${r.goruntu.map((x,i)=>`<button type="button" role="tab" data-radyo="${i}" aria-selected="${i===d.i}"><b>${esc(x.tur)}</b> ${esc(x.kesit)}</button>`).join('')}</div>`:'';
 let kare='';if(g){const im=GORSEL[g.img],isr=yanitli&&g.isaret?.length;
  kare=`<figure class="radyo-kare"><div class="radyo-ic" style="aspect-ratio:${im.w}/${im.h};--o:${(im.w/im.h).toFixed(3)}"><img src="assets/gorsel/${g.img}.webp" width="${im.w}" height="${im.h}" alt="${esc(g.tur+', '+g.kesit)}">${isr?`<svg viewBox="0 0 ${im.w} ${im.h}" aria-hidden="true" ${d.isaret?'':'hidden'}>${svg(g,im.w,im.h)}</svg>`:''}</div>
<figcaption><span class="radyo-etk"><b>${esc(g.tur)}</b> · ${esc(g.kesit)}</span>${isr?`<button type="button" class="cip" data-radyo-isaret aria-pressed="${d.isaret}">${d.isaret?'İşaretleri gizle':'Patolojiyi göster'}</button>`:yanitli||!g.isaret?.length?'':'<span class="kucuk">İşaretler, bulguyu seçtikten sonra açılır.</span>'}
${yanitli&&g.yazi?`<p>${esc(g.yazi)}</p>`:''}<small>Örnek görüntü, bu hastaya ait değil. ${esc(im.yazar)}, <a href="${esc(im.url)}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, ${esc(im.lisans)}.</small></figcaption></figure>`}
 const tur=[...new Set(r.goruntu.map(x=>x.tur))],genel=(r.genel||tur).filter(t=>GENEL[t]);
 const bilgi=`<details class="vbilgi radyo-bilgi"><summary><span>Radyolojide nelere dikkat?</span><small>${esc(tur.join(' · ')||'Görüntüleme')}</small></summary><dl>
${r.neden?`<dt>Görüntüleme ne zaman?</dt><dd>${esc(r.neden)}</dd>`:''}
${yanitli&&r.bak?.length?`<dt>Bu vakada bak</dt><dd><ul>${r.bak.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></dd>`:r.bak?.length?'<dt>Bu vakada bak</dt><dd class="kucuk">Bulguyu seçtikten sonra açılır.</dd>':''}
${genel.map(t=>`<dt>${esc(t)} okuma sırası</dt><dd><ol>${GENEL[t].map(x=>`<li>${esc(x)}</li>`).join('')}</ol></dd>`).join('')}
${r.tuzak?`<dt>Tuzak</dt><dd>${esc(r.tuzak)}</dd>`:''}</dl></details>`;
 return`<div class="radyo" data-radyo-vaka="${v.id}" data-yanitli="${yanitli?1:0}">${sekme}${kare}${bilgi}</div>`}
// sekme ve işaret düğmeleri: yalnız bu paneli yeniden çizer (formun geri kalanına dokunmaz)
document.addEventListener('click',e=>{const b=e.target.closest('[data-radyo],[data-radyo-isaret]');if(!b)return;const p=b.closest('.radyo'),id=p.dataset.radyoVaka,d=durum[id];
 if(b.dataset.radyo!=null){d.i=+b.dataset.radyo}else d.isaret=!d.isaret;
 const ac=p.querySelector('.radyo-bilgi')?.open,yanitli=p.dataset.yanitli==='1',y=document.createElement('div');y.innerHTML=radyoHtml({id},yanitli);const n=y.firstElementChild;n.dataset.yanitli=p.dataset.yanitli;if(ac)n.querySelector('.radyo-bilgi').open=true;p.replaceWith(n);
 n.querySelector(b.dataset.radyo!=null?`[data-radyo="${d.i}"]`:'[data-radyo-isaret]')?.focus({preventScroll:true})});
