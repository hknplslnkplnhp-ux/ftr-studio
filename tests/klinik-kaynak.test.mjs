import test from 'node:test';
import assert from 'node:assert/strict';
import {KITAPLAR,GRUPLAR,KILAVUZ,SINYAL,kitapAra,kitapUrl,labSinyal,konuSinyali} from '../data/klinik-kaynak.js';
test('bibliographic catalog IDs unique, groups and type filters valid',()=>{
 assert.equal(new Set(KITAPLAR.map(k=>k.id)).size,KITAPLAR.length);
 assert.ok(KITAPLAR.length>=30);assert.ok(KITAPLAR.every(k=>GRUPLAR.some(g=>g[0]===k.grup)));
 assert.ok(kitapAra('','dahiliye','cep').every(x=>x.grup==='dahiliye'&&x.tur==='cep'));
 assert.match(kitapUrl(KITAPLAR[0]),/^https:\/\/books.google.com\/books\?q=/);
});
test('clinical topic routes focus relevant sources, Turkish, case-insensitive',()=>{
 assert.deepEqual(kitapAra('WEGENER').map(x=>x.id).sort(),['oxford','west']);
 assert.ok(kitapAra('glukoz').some(x=>x.id==='pocket'));
 assert.equal(konuSinyali('Kan şekeri 500'),'hiperglisemi');
 assert.equal(konuSinyali('yüksek potasyum'),'hiperkalemi');
 assert.equal(konuSinyali('hipoglisemi'),'hipoglisemi');
 assert.deepEqual(kitapAra('abracadabra'),[]);
});
test('lab signal numeric thresholds: no medical diagnosis inferred',()=>{
 assert.deepEqual(labSinyal({glu:500}),[{id:'hiperglisemi',etiket:'Glukoz',deger:500,birim:'mg/dL',acil:true}]);
 assert.equal(labSinyal({glu:200})[0].acil,false);
 assert.equal(labSinyal({glu:69})[0].id,'hipoglisemi');
 assert.equal(labSinyal({k:6.1})[0].acil,true);
 assert.equal(labSinyal({k:5.5})[0].acil,false);
 assert.deepEqual(labSinyal({glu:100,k:4.1}),[]);
 assert.deepEqual(labSinyal({glu:'500',k:NaN}),[]);
});
test('each signal has cited guideline, book catalog links and action context',()=>{
 for(const s of Object.values(SINYAL)){
  assert.ok(s.once&&s.dusun.length&&s.bak.length&&s.tedavi);
  assert.ok(s.kilavuz.every(k=>KILAVUZ[k]?.url.startsWith('https://')));
  assert.ok(s.kitap.every(id=>KITAPLAR.some(k=>k.id===id)));
 }
});
