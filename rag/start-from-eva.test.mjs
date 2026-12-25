import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveNvidiaKey,evaCandidates,checkNvidia,checkRag} from './start-from-eva.mjs';

test('existing environment key can be reused without reading files',async()=>{
 const key=await resolveNvidiaKey({env:{NVIDIA_API_KEY:'mock-existing'},read:()=>assert.fail('unnecessary read')});
 assert.equal(key,'mock-existing');
});
test('loads only NVIDIA value from explicit EVA dotenv without mutation',async()=>{
 const env={NVIDIA_API_KEY:'mock-other'};
 const key=await resolveNvidiaKey({env,envFile:'eva.env',read:async(path,encoding)=>{
  assert.equal(path,'eva.env');assert.equal(encoding,'utf8');
  return '\uFEFF# sample\nOTHER_SECRET=mock-unrelated\nexport NVIDIA_API_KEY="mock-eva"\n';
 }});
 assert.equal(key,'mock-eva');assert.deepEqual(env,{NVIDIA_API_KEY:'mock-other'});
});
test('only known EVA candidates attempted; missing key safely fails',async()=>{
 const candidates=evaCandidates('/home/test');
 assert.equal(candidates.length,8);
 assert.ok(candidates.every(path=>path.includes('eva-studio')));
 const attempted=[];
 await assert.rejects(resolveNvidiaKey({env:{},candidates,read:async(path)=>{attempted.push(path);throw Error('mock confidential text')}}),e=>!e.message.includes('mock confidential text'));
 assert.deepEqual(attempted,candidates);
});
test('NVIDIA-only authentication request is handled without other providers',async()=>{
 const ok=await checkNvidia('mock-key',async(url,options)=>{
  assert.equal(url,'https://integrate.api.nvidia.com/v1/chat/completions');
  assert.equal(options.headers.authorization,'Bearer mock-key');
  assert.equal(JSON.parse(options.body).stream,false);
  return Response.json({choices:[{message:{content:'OK'}}]});
 });
 assert.equal(ok,true);
});
test('live-check validates provider, scientific citations and source count',async()=>{
 const checks=[];
 const mock=async(url,options={})=>{
  checks.push(url);
  if(url.endsWith('/health'))return Response.json({configured:true});
  assert.equal(JSON.parse(options.body).mode,'quick');
  return Response.json({provider:'NVIDIA',answer:'Mock evidence [1]',sources:[{id:1}],ftr:[],sourceStatus:{ftr:'blocked'}});
 };
 assert.deepEqual(await checkRag(mock),{provider:'NVIDIA',sourceCount:1,ftrCount:0,ftrStatus:'blocked'});
 assert.equal(checks.length,2);
});
test('check rejects uncertain or non-NVIDIA result',async()=>{
 const mock=answer=>async url=>url.endsWith('/health')?Response.json({configured:true}):Response.json(answer);
 await assert.rejects(checkRag(mock({provider:'Groq',answer:'Mock [1]',sources:[{id:1}]})));
 await assert.rejects(checkRag(mock({provider:'NVIDIA',answer:'Mock [99]',sources:[{id:1}]})));
});
