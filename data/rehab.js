// Rehabilitasyon (#/rehab): fizik tedavi ajanları ve egzersiz yöntemlerinin öğrenme kartları. Görünüm: js/tedavi.js. Denetim: tools/kart-denetle.mjs (şema orada yazılı).
// Kartlar parça dosyalarında durur (data/rehab/<parça>.js); kimlikler ve sıra buradaki REHAB_PARCA ile sabittir.
// Parametreler kaynak adıyla birlikte yazılır (kart.kaynak). HEKİM KONTROLÜ BEKLİYOR; cihazın kullanım kılavuzu ve kliniğin protokolü esas alınır.
import {REHAB as A} from './rehab/elektro.js';import {REHAB as B} from './rehab/isi.js';import {REHAB as C} from './rehab/mekanik.js';
export const REHAB_GRUP=[['elektro','Elektroterapi'],['isi-yuzeyel','Yüzeyel ısı'],['isi-derin','Derin ısı'],['soguk','Soğuk'],['isik','Işık'],['mekanik','Mekanik'],['egzersiz','Egzersiz']];
/** "Hastamda … var" süzgeci: her kart bu sekiz durumun hepsi için [kod, neden] verir. kod: 'x' uygulama · 'd' dikkat · 'ok' uygulanabilir. */
export const REHAB_DURUM=[['pil','Kalp pili ya da ICD'],['gebelik','Gebelik'],['malignite','Malignite'],['metal','Metal implant'],['duyu','Duyu kaybı'],['akut','Akut inflamasyon ya da enfeksiyon'],['tromboz','Derin ven trombozu'],['dolasim','Dolaşım bozukluğu']];
export const REHAB_PARCA={
 elektro:['tens','enterferansiyel','nmes-fes','iyontoforez','biofeedback','soguk-uygulama','lazer'],
 isi:['hotpack','parafin','infraruj','girdap-banyosu','kontrast-banyo','ultrason','kisa-dalga'],
 mekanik:['eswt','traksiyon','masaj','cpm','kompresyon','manyetik-alan','eha-germe','guclendirme','aerobik','denge']};
export const REHAB_GRUBU={tens:'elektro',enterferansiyel:'elektro','nmes-fes':'elektro',iyontoforez:'elektro',biofeedback:'elektro','soguk-uygulama':'soguk',lazer:'isik',
 hotpack:'isi-yuzeyel',parafin:'isi-yuzeyel',infraruj:'isi-yuzeyel','girdap-banyosu':'isi-yuzeyel','kontrast-banyo':'isi-yuzeyel',ultrason:'isi-derin','kisa-dalga':'isi-derin',
 eswt:'mekanik',traksiyon:'mekanik',masaj:'mekanik',cpm:'mekanik',kompresyon:'mekanik','manyetik-alan':'mekanik','eha-germe':'egzersiz',guclendirme:'egzersiz',aerobik:'egzersiz',denge:'egzersiz'};
export const REHAB=[...A,...B,...C];
