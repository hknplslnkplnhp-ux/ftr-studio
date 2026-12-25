import test from 'node:test';
import assert from 'node:assert/strict';
import {discoverFtr,ftrLinks,robotsAllows,publicFtrLink,literature,fallbackQuery} from './sources.mjs';
import {runRag,validateQuestion,providers,chat,NVIDIA_MODEL} from './engine.mjs';
const catalog='<main><a href="/wegener-gr-norolojik-tutulum/">Wegener Gr. Nörolojik Tutulum</a><a href="/secret.pdf">Wegener PDF</a><a href="https://evil.example/wegener">Wegener Evil</a><li>Wegener Kriterleri</li><a href="/diz/">Diz</a></main>';
const payload={resultList:{result:[{title:'Peripheral neuropathy in granulomatosis with polyangiitis',abstractText:'An open access review discusses peripheral neuropathy in granulomatosis with polyangiitis, clinical presentation, and evaluation. This is a mocked abstract for tests only.',pmid:'12345',pubYear:'2024',pubTypeList:{pubType:['Review']}}]}};
const env={NVIDIA_API_KEY:'mock-private-key'};
function mocked({robots='User-agent: *\nAllow: /',noScience=false,cite='[1]',failFtr=false}={}){
 const calls=[];const fetcher=async(url,opts={})=>{calls.push({url:String(url),opts});if(url.includes('robots.txt'))return new Response(robots,{status:failFtr?403:200});if(url.includes('ftronline'))return new Response(catalog);if(url.includes('europepmc'))return Response.json(noScience?{resultList:{result:[]}}:payload);if(url.includes('integrate.api.nvidia.com')){const data=JSON.parse(opts.body);return Response.json({model:'mock',choices:[{message:{content:data.messages[0].content.startsWith('Translate')?'granulomatosis with polyangiitis AND neuropathy':'Eğitim özeti '+cite}}]})}throw Error('unexpected '+url)};return {fetcher,calls}
}
test('robots longest match, wildcard and exact agent rules',()=>{assert.equal(robotsAllows('User-agent: *\nDisallow: /\nAllow: /akademik/','/akademik/'),true);assert.equal(robotsAllows('User-agent: *\nDisallow: /semi*','/seminer/'),false);assert.equal(robotsAllows('User-agent: *\nAllow: /\nUser-agent: FTRStudioLearning\nDisallow: /','/akademik/'),false)});
test('public metadata only, PDF and external links blocked',()=>{assert.equal(publicFtrLink('/x.pdf'),null);assert.equal(publicFtrLink('https://evil.example/x'),null);assert.equal(publicFtrLink('/wp-content/uploads/abc'),null);assert.equal(publicFtrLink('/x/'), 'https://www.ftronline.com/x/');assert.ok(ftrLinks(catalog,'https://www.ftronline.com/akademik/').some(x=>x.title==='Wegener Kriterleri'))});
test('FTR discovers titles at query time, no article or PDF fetch',async()=>{const m=mocked();const r=await discoverFtr('Wegener nörolojik tutulum',m.fetcher);assert.equal(r.status,'ok');assert.ok(r.links.length);assert.ok(r.links.every(x=>x.kind==='directory'&&!x.url.endsWith('.pdf')));assert.equal(m.calls.length,4);assert.ok(!m.calls.some(x=>x.url.includes('wegener-gr')))});
test('robots unavailable or disallow fails closed',async()=>{let m=mocked({failFtr:true});let r=await discoverFtr('Wegener',m.fetcher);assert.equal(r.links.length,0);assert.equal(m.calls.length,1);m=mocked({robots:'User-agent: *\nDisallow: /'});r=await discoverFtr('Wegener',m.fetcher);assert.equal(r.links.length,0);assert.equal(m.calls.length,1)});
test('English alias fallback, dynamic open literature, real source ID',async()=>{assert.match(fallbackQuery('Wegener hastalığı'),/granulomatosis/);const m=mocked();const r=await literature('GPA',m.fetcher);assert.equal(r[0].url,'https://pubmed.ncbi.nlm.nih.gov/12345/');assert.match(decodeURIComponent(m.calls[0].url),/OPEN_ACCESS:Y/)});
test('RAG answer has grounded source refs; FTR links are not evidence',async()=>{const m=mocked();const r=await runRag({question:'Wegener nöropati',mode:'diagnosis'},{env,fetcher:m.fetcher});assert.equal(r.answer,'Eğitim özeti [1]');assert.equal(r.sources[0].id,1);assert.equal(r.sources[0].abstract,undefined);assert.ok(r.ftr.length);const requests=m.calls.filter(x=>x.url.includes('integrate.api.nvidia.com'));const last=JSON.parse(requests[1].opts.body);assert.ok(!last.messages[1].content.includes('FTR Online'));assert.equal(last.model,NVIDIA_MODEL);assert.equal(r.provider,'NVIDIA');assert.equal(requests.length,2);for(const req of requests){assert.equal(req.url,'https://integrate.api.nvidia.com/v1/chat/completions');assert.equal(req.opts.headers.authorization,'Bearer mock-private-key');const body=JSON.parse(req.opts.body);assert.equal(body.stream,false);assert.equal(body.chat_template_kwargs.enable_thinking,false)}});
test('no scientific result or invalid citation = no fabricated answer',async()=>{let r=await runRag({question:'Wegener'},{env,fetcher:mocked({noScience:true}).fetcher});assert.equal(r.answer,null);r=await runRag({question:'Wegener'},{env,fetcher:mocked({cite:'[99]'}).fetcher});assert.equal(r.answer,null)});
test('source-only works without API key, paid fallback is not automatic',async()=>{const m=mocked();const r=await runRag({question:'Wegener',onlySearch:true},{env:{},fetcher:m.fetcher});assert.equal(r.answer,null);assert.ok(r.sources.length);assert.equal(m.calls.filter(x=>x.url.includes('integrate.api.nvidia.com')).length,0);assert.equal(providers({OPENROUTER_API_KEY:'x'})[0].model,'openrouter/free')});
test('obvious identifiers are rejected',()=>{assert.throws(()=>validateQuestion({question:'TC kimlik 12345678901 Wegener'}));assert.throws(()=>validateQuestion({question:'name@example.com bilgi'}));assert.equal(validateQuestion({question:'Wegener'}).mode,'quick')});

test('NVIDIA is primary, Groq and OpenRouter require explicit keys',()=>{
 assert.deepEqual(providers({NVIDIA_API_KEY:'  mock-nv  ',GROQ_API_KEY:'mock-groq',OPENROUTER_API_KEY:'mock-or'}).map(x=>x.name),['NVIDIA','Groq','OpenRouter']);
 assert.equal(providers({NVIDIA_API_KEY:'  mock-nv  '})[0].key,'mock-nv');
 assert.deepEqual(providers({NVIDIA_API_KEY:'  '}),[]);
 assert.deepEqual(providers({NVIDIA_API_KEY:'n'}).map(x=>x.name),['NVIDIA']);
});
test('NVIDIA rate limit only triggers configured fallback',async()=>{
 const calls=[];
 const mock=async(url,opts)=>{calls.push(url);if(url.includes('nvidia.com'))return new Response('',{status:429});assert.ok(url.includes('groq.com'));assert.equal(JSON.parse(opts.body).chat_template_kwargs,undefined);return Response.json({choices:[{message:{content:'mock [1]'}}]})};
 const messages=[{role:'user',content:'Wegener?'}];
 await assert.rejects(chat(providers({NVIDIA_API_KEY:'n'}),messages,mock),x=>x.status===503);
 assert.equal(calls.length,1);calls.length=0;
 const response=await chat(providers({NVIDIA_API_KEY:'n',GROQ_API_KEY:'g'}),messages,mock);
 assert.equal(response.provider,'Groq');assert.equal(calls.length,2);
});

test('source scopes avoid unrelated network requests',async()=>{const f=mocked();const a=await runRag({question:'Wegener',onlySearch:true,scope:'ftr'},{env:{},fetcher:f.fetcher});assert.equal(a.sourceStatus.literature,'not_requested');assert.equal(a.sources.length,0);assert(!f.calls.some(x=>x.url.includes('europepmc')));const l=mocked();const b=await runRag({question:'Wegener',onlySearch:true,scope:'literature'},{env:{},fetcher:l.fetcher});assert.equal(b.sourceStatus.ftr,'not_requested');assert(b.sources.length>0);assert(!l.calls.some(x=>x.url.includes('ftronline.com')))});
