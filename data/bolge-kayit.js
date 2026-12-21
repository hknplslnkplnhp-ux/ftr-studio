import * as LOMBER from './testler-lomber.js';
import * as AYAK from './testler-ayak.js';
import * as KALCA from './testler-kalca.js';
import * as SI from './testler-si.js';
import * as DIZ from './testler-diz.js';
import * as EL from './testler-el.js';
import * as DIRSEK from './testler-dirsek.js';
import * as BAS from './testler-bas.js';
import * as TORAKAL from './testler-torakal.js';
// Omuz ve servikal dışındaki bölge modülleri (docs/BOLGE-REHBERI.md). Yeni bölge = buraya bir satır + js/sema-kayit.js + data/pozlar-kayit.js.
// Her modül: GRUP, TESTLER, KAYNAK, YAPI, ANLATIM, METAFOR, DURUM, SEMA_V
export const BOLGELER=[
['torakal',TORAKAL],
['bas',BAS],
['dirsek',DIRSEK],
['el',EL],
['diz',DIZ],
['si',SI],
['kalca',KALCA],
['ayak',AYAK],
['lomber',LOMBER],
];
