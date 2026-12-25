import test from 'node:test';import assert from 'node:assert/strict';
import {paletteActions,queryPrivacy,endpoint,safeSourceLink,suggestedMode,directLiterature} from '../data/kaynak-arama.js';
test('critical clinical query prioritizes a local verified reference',()=>{
 const a=paletteActions('şeker 500');assert.equal(a[0].kind,'signal');assert.equal(a[0].key,'hiperglisemi');assert(a.some(x=>x.kind==='ask'));assert(a.some(x=>x.kind==='book'&&x.key==='pocket'));assert(a.some(x=>x.kind==='url'&&x.title.includes('ADA')));
});
test('filters keep source roles separate',()=>{
 assert(paletteActions('spastisite','books').every(x=>['book','library'].includes(x.kind)));
 assert(paletteActions('Wegener','ftr').every(x=>['live','url'].includes(x.kind)&&(!x.url||x.url.startsWith('https://www.ftronline.com/'))));
 assert.deepEqual(paletteActions('Wegener','ai').map(x=>x.kind),['ask']);
 assert.equal(suggestedMode('Wegener tanı ve ayırıcı tanı'),'diagnosis');
});
test('protected question never becomes a live request or third-party query',()=>{
 const q='TC kimlik 12345678901';assert(queryPrivacy(q));assert(!paletteActions(q).some(x=>x.kind==='ask'||x.kind==='live'||x.id==='pubmed'));
});
test('only HTTPS and loopback endpoints; secrets and suspicious URLs blocked',()=>{
 assert.equal(endpoint('https://rag.example.org/','https://example.github.io'),'https://rag.example.org/api/rag');
 assert.equal(endpoint('','http://127.0.0.1:8787'),'http://127.0.0.1:8787/api/rag');
 for(const u of ['http://rag.example.org','https://secret@rag.example.org','https://rag.example.org?token=secret','https://rag.example.org/api/rag/ask'])assert.throws(()=>endpoint(u,'https://example.github.io'));
 assert.equal(safeSourceLink('javascript:alert(1)'),null);assert.equal(safeSourceLink('https://untrusted.example/'),null);assert(safeSourceLink('https://pmc.ncbi.nlm.nih.gov/articles/PMC123/'));
});
test('direct literature fallback is public metadata only and no model',async()=>{
 let target;const f=async u=>{target=new URL(u);return new Response(JSON.stringify({resultList:{result:[{title:'Example',pmcid:'PMC123',pubYear:'2025'},{title:'Retracted',pmcid:'PMC456',pubTypeList:{pubType:['Retracted Publication']}}]}}))};
 const r=await directLiterature('Wegener',undefined,f);assert.equal(target.hostname,'www.ebi.ac.uk');assert(target.searchParams.get('query').includes('OPEN_ACCESS:Y'));assert.equal(r.sources.length,1);assert.equal(r.answer,null);
});
