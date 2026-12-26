import test from 'node:test';
import assert from 'node:assert/strict';
import {handleConsensus,mapPaper} from './consensus.mjs';
import {FILTERS,paletteActions,queryPrivacy,safeSourceLink,endpoint} from '../data/kaynak-arama.js';

const env={CONSENSUS_API_KEY:'test-secret-not-real'};
const auth={authorized:true,rateAllowed:true};
const req=(body={question:'What is the diagnostic accuracy of the slump test?',confirmedGeneral:true},headers={},method='POST')=>new Request('https://example.test/api/rag/consensus',{method,headers:{'content-type':'application/json',...headers},...(method==='POST'?{body:typeof body==='string'?body:JSON.stringify(body)}:{})});
const notCalled=async()=>assert.fail('Upstream must not be called');
const fixture={title:'Synthetic test paper',study_type:'systematic review',takeaway:'Synthetic result for test only.',doi:'10.1234/example',journal_name:'Synthetic journal',publish_year:2024};

test('medical/free search: one GET, only documented parameters, no full text and safe metadata',async()=>{
 let calls=0;
 const r=await handleConsensus(req(),env,{...auth,fetcher:async(url,options)=>{
  calls++;const u=new URL(url);
  assert.equal(u.origin,'https://api.consensus.app');assert.equal(u.pathname,'/v1/search');
  assert.equal(u.searchParams.get('medical_mode'),'true');assert.equal(u.searchParams.get('exclude_preprints'),'true');
  assert.equal(u.searchParams.get('include_full_text_chunks'),'false');assert.equal(u.searchParams.get('page_size'),'5');
  assert.equal(options.method,'GET');assert.equal(options.redirect,'error');assert.equal(options.headers['x-api-key'],env.CONSENSUS_API_KEY);
  return Response.json({results:[fixture,fixture,fixture,fixture,fixture,fixture]});
 }});
 assert.equal(calls,1);assert.equal(r.status,200);assert.equal(r.headers.get('cache-control'),'no-store');
 const j=await r.json();assert.equal(j.provider,'Consensus');assert.equal(j.sources.length,5);
 assert.equal(j.sources[0].publicationType,'Sistematik derleme');assert.equal(j.sources[0].url,'https://doi.org/10.1234/example');
 assert.match(j.sources[0].note,/Synthetic result/);assert.equal(j.answer,null);assert.ok(!JSON.stringify(j).includes(env.CONSENSUS_API_KEY));
});
test('authorization fails closed',async()=>{
 assert.equal((await handleConsensus(req(),env,{rateAllowed:true,fetcher:notCalled})).status,401);
});
test('rate limit fails closed',async()=>{
 assert.equal((await handleConsensus(req(),env,{authorized:true,fetcher:notCalled})).status,429);
});
test('missing server key performs no request',async()=>{
 assert.equal((await handleConsensus(req(),{}, {...auth,fetcher:notCalled})).status,503);
});
test('confirmation required and unexpected patient context rejected',async()=>{
 for(const body of [{question:'knee pain'},{question:'knee pain',confirmedGeneral:false},{question:'knee pain',confirmedGeneral:true,patient:'synthetic'}]){
  assert.equal((await handleConsensus(req(body),env,{...auth,fetcher:notCalled})).status,400);
 }
});
test('recognizable identifiers, epikriz, record numbers and contact information blocked',async()=>{
 for(const question of ['T.C. kimlik 12345678901','Hasta adı: TEST KİŞİ','dosya no: 123','protokol: 348','epikriz: özet','test@example.test','0555 123 45 67','yatak no 12','patient name: Example','01/01/1990']){
  assert.equal((await handleConsensus(req({question,confirmedGeneral:true}),env,{...auth,fetcher:notCalled})).status,400, question);
 }
});
test('malformed, oversized and non-POST requests rejected',async()=>{
 for(const [request,status] of [[req('{bad'),400],[req('x'.repeat(4097)),413],[req(undefined,{},'GET'),405],[req({}, {'content-type':'text/plain'}),415]]){
  assert.equal((await handleConsensus(request,env,{...auth,fetcher:notCalled})).status,status);
 }
});
test('quota error returned without retry or upstream details',async()=>{
 let calls=0;
 const r=await handleConsensus(req(),env,{...auth,fetcher:async()=>{calls++;return new Response('test-secret-not-real',{status:429})}});
 assert.equal(r.status,429);assert.equal(calls,1);assert.ok(!(await r.text()).includes(env.CONSENSUS_API_KEY));
});
test('provider auth or plan error is never retried',async()=>{
 for(const status of [401,403]){let calls=0;const r=await handleConsensus(req(),env,{...auth,fetcher:async()=>{calls++;return new Response('secret',{status})}});assert.equal(r.status,503);assert.equal(calls,1)}
});
test('invalid response or unreachable provider fails safely',async()=>{
 for(const fetcher of [async()=>Response.json({unexpected:true}),async()=>{throw new Error('secret-test')}]){
  const r=await handleConsensus(req(),env,{...auth,fetcher});assert.equal(r.status,502);assert.ok(!(await r.text()).includes('secret-test'));
 }
});
test('unsafe URL discarded, missing source data explicitly indicated, preprints omitted',()=>{
 assert.equal(mapPaper({title:'Paper',url:'javascript:alert(1)'},0).url,null);
 assert.equal(mapPaper({title:'Paper',url:'https://consensus.app.evil.test/paper'},0).url,null);
 assert.equal(mapPaper({title:'Paper',doi:'10.1234/example',is_preprint:true},0),null);
 assert.match(mapPaper({title:'Paper',abstract:'Background only'},0).note,/bulgu olmayabilir/);
});
test('palette exposes Consensus only on valid explicit search, NVIDIA and existing literature preserved',()=>{
 const q='lomber radikülopati';
 assert.ok(FILTERS.some(([id])=>id==='consensus'));
 assert.ok(paletteActions(q,'consensus').some(x=>x.kind==='consensus'));
 assert.ok(!paletteActions('','consensus').some(x=>x.kind==='consensus'));
 assert.ok(!paletteActions('T.C. kimlik 12345678901','consensus').some(x=>x.kind==='consensus'));
 const all=paletteActions(q,'all');
 assert.ok(all.some(x=>x.kind==='consensus'));assert.ok(all.some(x=>x.kind==='quick'));assert.ok(all.some(x=>x.kind==='ask'));
 assert.ok(all.some(x=>x.scope==='literature'));assert.ok(all.some(x=>x.scope==='ftr'));
 assert.ok(queryPrivacy('Hasta adı: Test'));
 assert.equal(safeSourceLink('https://doi.org/10.1234/example'),'https://doi.org/10.1234/example');
 assert.equal(safeSourceLink('https://consensus.app.evil.test/'),null);
 assert.equal(endpoint('https://example.test','https://ftr.test')+'/consensus','https://example.test/api/rag/consensus');
 assert.throws(()=>endpoint('https://example.test/api/rag/consensus','https://ftr.test'));
});
