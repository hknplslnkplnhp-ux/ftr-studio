// İlaçlar (#/ilac): FTR ve romatolojide kullanılan ilaçların öğrenme kartları. Görünüm: js/tedavi.js. Denetim: tools/kart-denetle.mjs (şema orada yazılı).
// Kartlar parça dosyalarında durur (data/ilac/<parça>.js); kimlikler ve sıra buradaki ILAC_PARCA ile sabittir.
// Dozlar ve izlem aralıkları kaynak adıyla birlikte yazılır (kart.kaynak). HEKİM KONTROLÜ BEKLİYOR; reçete yazarken güncel KÜB esas alınır.
import {ILAC as A} from './ilac/dmard.js';import {ILAC as B} from './ilac/biyolojik.js';import {ILAC as C} from './ilac/agri.js';import {ILAC as D} from './ilac/kemik.js';import {ILAC as E} from './ilac/spastisite.js';
export {HASTALIK} from './ilac/basamak.js';
export const ILAC_GRUP=[['csdmard','Konvansiyonel DMARD'],['steroid','Kortikosteroid'],['biyolojik','Biyolojik DMARD'],['tsdmard','Hedefe yönelik sentetik'],['agri','Ağrı ve inflamasyon'],['noropatik','Nöropatik ağrı'],['gut','Gut'],['kemik','Osteoporoz'],['spastisite','Spastisite']];
/** "Hastamda … var" süzgeci: her kart bu sekiz durumun hepsi için [kod, neden] verir. kod: 'x' kullanma · 'd' dikkat ya da doz ayarı · 'ok' kullanılabilir. */
export const ILAC_DURUM=[['gebelik','Gebelik'],['emzirme','Emzirme'],['bobrek','Böbrek yetmezliği'],['karaciger','Karaciğer hastalığı'],['enfeksiyon','Aktif enfeksiyon ya da tüberküloz öyküsü'],['kalp','Kalp yetmezliği ya da damar riski'],['mide','Ülser ya da mide kanaması öyküsü'],['yasli','İleri yaş']];
export const ILAC_PARCA={
 dmard:['metotreksat','sulfasalazin','hidroksiklorokin','leflunomid','azatioprin','glukokortikoid','kortikosteroid-enjeksiyon'],
 biyolojik:['tnf-inhibitorleri','tosilizumab','il17-inhibitorleri','il23-inhibitorleri','rituksimab','abatasept','jak-inhibitorleri','apremilast'],
 agri:['nsaii','parasetamol','tramadol','topikal-ajanlar','gabapentin','pregabalin','duloksetin','amitriptilin'],
 kemik:['kolsisin','allopurinol','febuksostat','oral-bifosfonat','zoledronik-asit','denosumab','teriparatid','kalsiyum-d'],
 spastisite:['baklofen','tizanidin','botulinum-toksin']};
/** Kimlik → grup (denetim, kartın grubunun buna uyduğunu arar). */
export const ILAC_GRUBU={metotreksat:'csdmard',sulfasalazin:'csdmard',hidroksiklorokin:'csdmard',leflunomid:'csdmard',azatioprin:'csdmard',glukokortikoid:'steroid','kortikosteroid-enjeksiyon':'steroid',
 'tnf-inhibitorleri':'biyolojik',tosilizumab:'biyolojik','il17-inhibitorleri':'biyolojik','il23-inhibitorleri':'biyolojik',rituksimab:'biyolojik',abatasept:'biyolojik','jak-inhibitorleri':'tsdmard',apremilast:'tsdmard',
 nsaii:'agri',parasetamol:'agri',tramadol:'agri','topikal-ajanlar':'agri',gabapentin:'noropatik',pregabalin:'noropatik',duloksetin:'noropatik',amitriptilin:'noropatik',
 kolsisin:'gut',allopurinol:'gut',febuksostat:'gut','oral-bifosfonat':'kemik','zoledronik-asit':'kemik',denosumab:'kemik',teriparatid:'kemik','kalsiyum-d':'kemik',baklofen:'spastisite',tizanidin:'spastisite','botulinum-toksin':'spastisite'};
export const HASTALIK_ID=['ra','psa','akspa','gut','osteoporoz','oa','noropatik','spastisite'];
export const ILAC=[...A,...B,...C,...D,...E];
