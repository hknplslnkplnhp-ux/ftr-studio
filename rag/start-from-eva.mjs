import {readFile} from 'node:fs/promises';
import {homedir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseEnv} from 'node:util';
import {spawn} from 'node:child_process';
import {chat,providers} from './engine.mjs';

const BASE_URL='http://127.0.0.1:8787';
const DEMO_QUESTION='Diz osteoartritinde egzersizin rolü nedir?';
const missingKey=()=>Error('NVIDIA_API_KEY bulunamadı. EVA Studio .env.local dosyasının yolunu komuta ekleyin.');
// Only inspect the explicitly known EVA project locations, not arbitrary user files.
export function evaCandidates(home=homedir()){
 const dirs=[join(home,'eva projects','eva-studio'),join(home,'Documents','Codex','EVA-Studio-Voice','eva-studio')];
 return dirs.flatMap(dir=>['.env.local','.env','server/.env.local','server/.env'].map(name=>join(dir,name)));
}
export async function resolveNvidiaKey({env=process.env,envFile,candidates=evaCandidates(),read=readFile}={}){
 // An explicitly chosen file takes precedence. Otherwise reuse an environment key if already present.
 if(!envFile&&env.NVIDIA_API_KEY?.trim())return env.NVIDIA_API_KEY.trim();
 for(const file of envFile?[envFile]:candidates){
  try{
   const key=parseEnv((await read(file,'utf8')).replace(/^\uFEFF/,'')).NVIDIA_API_KEY?.trim();
   if(key)return key;
  }catch{/* Do not print file contents, errors, or secrets. */}
 }
 throw missingKey();
}
export async function checkNvidia(key,fetcher=fetch){
 // Only the NVIDIA provider is configured for this test.
 const result=await chat(providers({NVIDIA_API_KEY:key}),[{role:'user',content:'Reply with OK.'}],fetcher,32);
 return result.provider==='NVIDIA';
}
export async function checkRag(fetcher=fetch){
 const health=await fetcher(BASE_URL+'/api/rag/health',{signal:AbortSignal.timeout(7000)});
 if(!health.ok||!(await health.json()).configured)throw Error('Yerel RAG sunucusu yapılandırılmamış.');
 const response=await fetcher(BASE_URL+'/api/rag/ask',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({question:DEMO_QUESTION,mode:'quick'}),signal:AbortSignal.timeout(180000)});
 if(!response.ok)throw Error('Dinamik RAG isteği başarısız oldu.');
 const result=await response.json();
 if(result.provider!=='NVIDIA'||typeof result.answer!=='string'||!result.answer.trim()||!Array.isArray(result.sources)||!result.sources.length)throw Error('NVIDIA kaynaklı yanıt veya bilimsel kaynak alınamadı.');
 const citations=[...result.answer.matchAll(/\[(\d+)\]/g)].map(m=>Number(m[1]));
 if(!citations.length||citations.some(id=>!result.sources.some(s=>s.id===id)))throw Error('Geçerli kaynak numarası doğrulanamadı.');
 return {provider:'NVIDIA',sourceCount:result.sources.length,ftrCount:Array.isArray(result.ftr)?result.ftr.length:0,ftrStatus:['ok','unavailable','robots_unavailable','blocked','no_match'].includes(result.sourceStatus?.ftr)?result.sourceStatus.ftr:'unknown'};
}
function openServer(key){
 // Do not persist the secret or transfer it to another provider.
 // Deliberately loopback-only. Use README's separate secure deployment setup for remote devices.
 const env={...process.env,NVIDIA_API_KEY:key,GROQ_API_KEY:'',OPENROUTER_API_KEY:'',RAG_HOST:'127.0.0.1',PORT:'8787',RAG_ACCESS_TOKEN:'',RAG_ALLOWED_ORIGINS:''};
 const child=spawn(process.execPath,[fileURLToPath(new URL('./server.mjs',import.meta.url))],{env,stdio:['ignore','pipe','ignore'],windowsHide:true});
 const ready=new Promise((ok,fail)=>{
  let output='';
  const timeout=setTimeout(()=>fail(Error('Yerel sunucu başlatılamadı. 8787 portunun boş olduğunu kontrol edin.')),10000);
  child.once('error',()=>{clearTimeout(timeout);fail(Error('Yerel sunucu başlatılamadı.'))});
  child.once('exit',()=>{clearTimeout(timeout);fail(Error('Yerel sunucu kapandı. 8787 portunu kontrol edin.'))});
  child.stdout.on('data',chunk=>{
   // Only recognize the fixed startup signal; never forward child stdout.
   output=(output+chunk.toString()).slice(-300);
   if(output.includes('FTR Studio RAG: '+BASE_URL)){clearTimeout(timeout);ok()}
  });
 });
 return {child,ready};
}
async function main(){
 let child,stage='EVA API anahtarı bulunamadı; .env.local dosyasının yolunu kontrol edin.';
 try{
  const key=await resolveNvidiaKey({envFile:process.argv[2]});
  console.log('NVIDIA anahtarı bulundu (değer gizli).');
  stage='NVIDIA API bağlantısı doğrulanamadı; anahtar, kota ve internet erişimini kontrol edin.';
  console.log('NVIDIA bağlantısı sınanıyor...');
  if(!await checkNvidia(key))throw Error('NVIDIA bağlantısı doğrulanamadı.');
  console.log('NVIDIA API: başarılı.');
  stage='Yerel RAG sunucusu başlatılamadı; 8787 portunun boş olduğunu kontrol edin.';
  const server=openServer(key);child=server.child;await server.ready;
  stage='NVIDIA canlı bağlantısı başarılı; dinamik RAG testi tamamlanamadı. Bilimsel kaynak erişimini tekrar kontrol edin.';
  console.log('Dinamik kaynaklı eğitim sorusu sınanıyor...');
  const result=await checkRag();
  console.log('Dinamik RAG: başarılı. Bilimsel kaynak sayısı:',result.sourceCount);
  console.log('FTR Online bağlantıları:',result.ftrCount,'| durum:',result.ftrStatus);
  console.log('FTR Studio hazır:',BASE_URL);
  console.log('Durdurmak için Ctrl+C. Anahtar yalnız bu çalıştırmanın işlem ortamında kalır.');
  stage='Yerel RAG sunucusu beklenmedik biçimde kapandı.';
  const stop=()=>{child.kill();};
  process.once('SIGINT',stop);process.once('SIGTERM',stop);
  await new Promise((done,fail)=>child.once('exit',(code,signal)=>{if(code===0||signal)done();else fail(Error('Yerel sunucu kapandı.'))}));
 }catch{
  // Never display arbitrary exception text or response data which could contain sensitive values.
  console.error(stage);
  child?.kill();process.exitCode=1;
 }
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))await main();
