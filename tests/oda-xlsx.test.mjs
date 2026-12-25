import test from 'node:test';
import assert from 'node:assert/strict';
import {xlsxOku,xlsxCizelgeOku,cizelgeOku,birlestir,bosOda,eksikYataklar} from '../js/oda-motor.js';

// Small valid ZIP fixture containing only synthetic XML; never put hospital files in the repository.
function crc32(b){let n=0xffffffff;for(const x of b){n^=x;for(let i=0;i<8;i++)n=(n>>>1)^((n&1)?0xedb88320:0)}return (n^0xffffffff)>>>0}
function zip(entries){
 const local=[],central=[];let offset=0;
 for(const [name,xml] of Object.entries(entries)){
  const fn=Buffer.from(name),data=Buffer.from(xml),crc=crc32(data),l=Buffer.alloc(30),c=Buffer.alloc(46);
  l.writeUInt32LE(0x04034b50);l.writeUInt16LE(20,4);l.writeUInt32LE(crc,14);l.writeUInt32LE(data.length,18);l.writeUInt32LE(data.length,22);l.writeUInt16LE(fn.length,26);
  c.writeUInt32LE(0x02014b50);c.writeUInt16LE(20,4);c.writeUInt16LE(20,6);c.writeUInt32LE(crc,16);c.writeUInt32LE(data.length,20);c.writeUInt32LE(data.length,24);c.writeUInt16LE(fn.length,28);c.writeUInt32LE(offset,42);
  local.push(l,fn,data);central.push(c,fn);offset+=l.length+fn.length+data.length;
 }
 const end=Buffer.alloc(22),directory=Buffer.concat(central);
 end.writeUInt32LE(0x06054b50);end.writeUInt16LE(Object.keys(entries).length,8);end.writeUInt16LE(Object.keys(entries).length,10);end.writeUInt32LE(directory.length,12);end.writeUInt32LE(offset,16);
 return Buffer.concat([...local,directory,end]);
}
const ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const xml=(prefix,cells)=>{const p=prefix?prefix+':':'';return `<${p}worksheet ${prefix?'xmlns:'+prefix:'xmlns'}="${ns}"><${p}sheetData><${p}row>${cells(p)}</${p}row></${p}sheetData></${p}worksheet>`};
const inline=(p,a,v)=>`<${p}c r="${a}" t="inlineStr"><${p}is><${p}t>${v}</${p}t></${p}is></${p}c>`;
const numeric=(p,a,v)=>`<${p}c r="${a}"><${p}v>${v}</${p}v></${p}c>`;
const bases=(p)=>[
 ['A4','ODA 1'],['B4','YATAK 1'],['C4','Örnek Hasta'],['D4','Örnek Hoca'],['E4','K'],
 ['G8','ÖZEL ODA 2'],['H8','YATAK 1'],['J8','Örnek Hoca'],['K8','E'],
 ['M3','Toplam Kontrolü'],['Q3','OLMASI GEREKEN'],['U3','OLMASI GEREKEN'],['M5','Örnek Hoca'],
 ['M6','KONTROL NOTU'],['M7','Eksik Hoca']
].map(([a,v])=>inline(p,a,v)).join('')+numeric(p,'Q5',1)+numeric(p,'U5',2)+numeric(p,'Q7',0);
for(const prefix of ['', 'x','sheet']){
 test(`inline and numeric cells with namespace ${prefix||'default'} import all beds and quotas`,async()=>{
  const m=await xlsxOku(zip({'xl/worksheets/sheet1.xml':xml(prefix,bases)}));
  const parsed=cizelgeOku(m);
  assert.equal(parsed.yatak.length,2);
  assert.deepEqual(parsed.yatak.map(x=>[x.oda,x.no,x.h,x.cins]),[['n1',1,'Örnek H.','K'],['o2',1,'','E']]);
  assert.deepEqual(parsed.kota,{'Ö':{ozel:1,normal:2},E:{ozel:0}}); // boş hedef yazılmaz; birlestir cihazdakini korur
  assert.equal(Object.keys(birlestir(bosOda(),parsed).durum.yatak).length,2);
 });
}
test('prefixed shared strings include empty and rich-text slots',async()=>{
 const s=`<x:sst xmlns:x="${ns}"><x:si /><x:si><x:r><x:t>YATAK</x:t></x:r><x:r><x:t xml:space="preserve"> 1</x:t></x:r></x:si><x:si><x:t>ODA 1</x:t></x:si><x:si><x:t>Örnek &amp; Hasta</x:t></x:si></x:sst>`;
 const shared=(p,a,v)=>`<${p}c r="${a}" t="s"><${p}v>${v}</${p}v></${p}c>`;
 const sh=xml('x',p=>shared(p,'A4',2)+shared(p,'B4',1)+shared(p,'C4',3)+inline(p,'D4','Örnek Hoca')+inline(p,'E4','K'));
 const m=await xlsxOku(zip({'xl/sharedStrings.xml':s,'xl/worksheets/sheet1.xml':sh}));
 assert.equal(m.get('B4'),'YATAK 1');assert.equal(m.get('C4'),'Örnek & Hasta');assert.equal(cizelgeOku(m).yatak.length,1);
});
test('partial quota table keeps previously known quotas',()=>{
 const current=bosOda(),parsed=cizelgeOku(new Map([['A4','ODA 1'],['B4','YATAK 1'],['D4','Örnek Hoca'],['E4','E'],['M3','Toplam Kontrolü'],['Q3','OLMASI GEREKEN'],['U3','OLMASI GEREKEN'],['M5','Örnek Hoca'],['Q5','1'],['U5','2'],['M6','Not: eksik']]));
 const result=birlestir(current,parsed).durum;
 assert.deepEqual(result.kota.M,current.kota.M);assert.deepEqual(result.kota['Ö'],{ozel:1,normal:2});
});


test('skip cover sheet and locate a non-first ward worksheet',async()=>{
 const b=zip({'xl/worksheets/sheet1.xml':xml('',p=>inline(p,'A1','Kapak')),
  'xl/worksheets/sheet7.xml':xml('x',bases)});
 const p=await xlsxCizelgeOku(b);
 assert.equal(p.sayfa,7);assert.equal(p.yatak.length,2);
 assert.equal(eksikYataklar(bosOda(),p).length,27);
});
test('single quote attributes, lowercase cell references and namespace prefix',async()=>{
 const b=zip({'xl/worksheets/sheet1.xml':xml('x',bases).replace(/r="([A-Z]+\d+)"/g,(_,r)=>"r='"+r.toLowerCase()+"'")});
 assert.equal((await xlsxCizelgeOku(b)).yatak.length,2);
});
test('reject two different equally complete ward sheets',async()=>{
 const a=xml('',bases),b=xml('',bases).replace('Örnek Hasta','Farklı Kişi');
 await assert.rejects(xlsxCizelgeOku(zip({'xl/worksheets/sheet1.xml':a,'xl/worksheets/sheet2.xml':b})),/birden fazla farklı/);
});
test('reject repeated room-bed identity',async()=>{
 const sh=xml('',p=>inline(p,'A4','ODA 1')+inline(p,'B4','YATAK 1')+inline(p,'B5','YATAK 1'));
 await assert.rejects(xlsxCizelgeOku(zip({'xl/worksheets/sheet1.xml':sh})),/yinelenen/);
});
test('explain missing room separately from missing bed labels',async()=>{
 await assert.rejects(xlsxCizelgeOku(zip({'xl/worksheets/sheet1.xml':xml('',p=>inline(p,'B4','YATAK 1'))})),/oda numaraları/);
 await assert.rejects(xlsxCizelgeOku(zip({'xl/worksheets/sheet1.xml':xml('',p=>inline(p,'B4','Başlık'))})),/yatak hücresi bulunamadı/);
});
