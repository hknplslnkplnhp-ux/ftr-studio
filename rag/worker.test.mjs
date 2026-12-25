import test from 'node:test';import assert from 'node:assert/strict';
import {isle,yonlendirmesiz} from './worker.mjs';
const T='a'.repeat(30),O='https://ornek.github.io',env={NVIDIA_API_KEY:'k',RAG_ACCESS_TOKEN:T,RAG_ALLOWED_ORIGINS:O};
const ist=(yol,o={})=>new Request('https://w.dev/api/rag/'+yol,o);
const sor=(b,h={})=>ist('ask',{method:'POST',headers:{origin:O,'content-type':'application/json',authorization:'Bearer '+T,...h},body:b});
const yasak=()=>{throw Error('ağa çıkmamalı')};
const S=JSON.stringify({question:'Diz osteoartritinde egzersiz'});
test('şifresiz, yanlış şifreli ve yabancı kökenli istek ağa çıkmadan reddedilir',async()=>{
 assert.equal((await isle(sor(S,{authorization:''}),env,yasak)).status,401);
 assert.equal((await isle(sor(S,{authorization:'Bearer x'}),env,yasak)).status,401);
 const r=await isle(sor(S,{origin:'https://kotu.example'}),env,yasak);assert.equal(r.status,403);assert.equal(r.headers.get('access-control-allow-origin'),null)});
test('sunucu şifresi yoksa ya da kısaysa hizmet kapalı kalır',async()=>{for(const x of [undefined,'kisa'])assert.equal((await isle(sor(S),{...env,RAG_ACCESS_TOKEN:x},yasak)).status,503)});
test('ön uçuş ve sağlık: şifrenin doğruluğunu söyler, gizli değer döndürmez',async()=>{
 const p=await isle(ist('ask',{method:'OPTIONS',headers:{origin:O}}),env,yasak);assert.equal(p.status,204);assert.match(p.headers.get('access-control-allow-headers'),/Authorization/);
 const a=await(await isle(ist('health'),env,yasak)).json(),b=await isle(ist('health',{headers:{authorization:'Bearer '+T}}),env,yasak),m=await b.text();
 assert.equal(a.authorized,false);assert.equal(JSON.parse(m).authorized,true);assert.ok(!m.includes(T))});
test('hız sınırı, büyük istek, bozuk JSON ve kimlik içeren soru',async()=>{
 assert.equal((await isle(sor(S),{...env,SINIR:{limit:async()=>({success:false})}},yasak)).status,429);
 assert.equal((await isle(sor('x'.repeat(5000)),env,yasak)).status,413);assert.equal((await isle(sor('{'),env,yasak)).status,400);
 assert.equal((await isle(sor(JSON.stringify({question:'hasta adı Örnek, ne yapmalı'})),env,yasak)).status,400)});
test("redirect:'error' Workers'ta 'manual' olur",async()=>{let g;await yonlendirmesiz(async(u,o)=>{g=o})('https://x',{redirect:'error',method:'POST'});assert.deepEqual(g,{redirect:'manual',method:'POST'})});
test('uçtan uca: kaynaklı yanıt döner',async()=>{
 const f=async(u,o)=>{assert.notEqual(o.redirect,'error');u=String(u);
  if(u.includes('nvidia'))return Response.json({choices:[{message:{content:'Egzersiz ağrıyı azaltır [1].'}}]});
  if(u.includes('ebi.ac.uk'))return Response.json({resultList:{result:[{title:'Knee exercise',abstractText:'a'.repeat(120),pmid:'123',pubYear:'2025'}]}});
  return new Response('',{status:404})};
 const r=await isle(sor(S),env,f),j=await r.json();assert.equal(r.status,200);assert.equal(r.headers.get('access-control-allow-origin'),O);assert.equal(j.provider,'NVIDIA');assert.equal(j.sources.length,1)});
