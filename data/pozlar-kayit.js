import {lomberPoz} from './pozlar-lomber.js';
import {ayakPoz} from './pozlar-ayak.js';
import {kalcaPoz} from './pozlar-kalca.js';
import {siPoz} from './pozlar-si.js';
import {dizPoz} from './pozlar-diz.js';
import {elPoz} from './pozlar-el.js';
import {dirsekPoz} from './pozlar-dirsek.js';
import {basPoz} from './pozlar-bas.js';
import {torakalPoz} from './pozlar-torakal.js';
// Bölge poz işlevleri (data/pozlar-<b>.js -> <b>Poz). Yeni bölge = bir satır.
export const POZ_ISLEV=[
torakalPoz,
basPoz,
dirsekPoz,
elPoz,
dizPoz,
siPoz,
kalcaPoz,
ayakPoz,
lomberPoz,
];
