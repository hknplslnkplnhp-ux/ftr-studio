// Bölge mindmap'leri (js/mindmap.js çizer, daktilo efektiyle oluşturur). Her bölge kendi dosyasında: data/mindmap-<bölge>.js (export const MM={...} ya da null).
// test dizilerinde: TESTLER kimliği (fadir…) bağlantı olur; başka yazı düz etiket olur. Metinlerde <b> vurgu.
// dal sayısı 4–10 (ızgara kendini kurar). Dal türleri:
//  harita: satir[{yer,tani,test[],nokta}] — vücut haritası js/beden.js (nokta = YER adı ya da ['on'|'arka',x 0–100,y 0–200]; bölgeye yakınlaşır)
//  formul: satir[{test,formul[],amac}] · matris: hucre[{ad,glif,etiket,metin}] (glif: js/mindmap.js GLIF — bag, tendon, menisku, kikirdak, kirik/kemik,
//    sinir, eklem/dejenerasyon, instabilite, kas, damar, inflamasyon, sindesmoz, cam, pincer, labrum, oa; etiket serbest yazı, bilinenler renkli)
//  akis: adim[{ne,bul}] + isteğe bağlı denklem{arti[],sonuc}, glif · liste: satir[{test,hedef}] · kiyas: ust, sol/sag{test,yer,suphe}, motto · sayac: esik, satir[{test,man}]
// Her dalda ad, renk, tur; tipp[] isteğe bağlı. tests/mindmap.test.mjs bütün bölge dosyalarını denetler.
import {MM as kalca} from './mindmap-kalca.js';
import {MM as omuz} from './mindmap-omuz.js';
import {MM as servikal} from './mindmap-servikal.js';
import {MM as bas} from './mindmap-bas.js';
import {MM as dirsek} from './mindmap-dirsek.js';
import {MM as el} from './mindmap-el.js';
import {MM as torakal} from './mindmap-torakal.js';
import {MM as lomber} from './mindmap-lomber.js';
import {MM as si} from './mindmap-si.js';
import {MM as diz} from './mindmap-diz.js';
import {MM as ayak} from './mindmap-ayak.js';
export const MINDMAP=Object.fromEntries(Object.entries({kalca,omuz,servikal,bas,dirsek,el,torakal,lomber,si,diz,ayak}).filter(([,v])=>v));
