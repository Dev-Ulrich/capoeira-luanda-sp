const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
require('../js/config.js');
require('../js/data.js');
require('../js/videos.js');
const root=path.resolve(__dirname,'..');
const expected={japones:1,baixinho:1,sofrimento:1,gringo:3,sombra:1,gua:1,flavio:5};
const folders={japones:'Japones',baixinho:'Baixinho',sofrimento:'Sofrimento',gringo:'Gringo',sombra:'Sombra',gua:'Guá',flavio:'Flavio'};
test('os 13 vídeos revisados pertencem ao professor correto e substituem o Drive',()=>{
 const used=new Set();
 for(const teacher of globalThis.LuandaData.teachers){
  const items=globalThis.LuandaVideos.getItems(teacher,globalThis.LuandaConfig,globalThis.LuandaData.drive);
  assert.equal(items.length,expected[teacher.id]);
  for(const item of items){
   assert.equal(item.type,'local');assert.equal(item.reviewed,true);
   assert.ok(item.src.startsWith(`media/Videos/${folders[teacher.id]}/`));
   assert.ok(!used.has(item.src));used.add(item.src);
   assert.ok(fs.statSync(path.join(root,item.src)).size>0);
   assert.ok(fs.statSync(path.join(root,item.poster)).size>0);
  }
 }
 assert.equal(used.size,13);
});
test('MP4s têm metadados antes da mídia para iniciar sem baixar o arquivo inteiro',()=>{
 for(const items of Object.values(globalThis.LuandaConfig.teacherVideos))for(const item of items){
  const fd=fs.openSync(path.join(root,item.src),'r');
  try{
   let position=0,moov=-1,mdat=-1;const size=fs.fstatSync(fd).size;
   while(position<size){
    const header=Buffer.alloc(16);fs.readSync(fd,header,0,16,position);
    let length=header.readUInt32BE(0);const type=header.toString('ascii',4,8);
    if(length===1)length=Number(header.readBigUInt64BE(8));
    if(type==='moov')moov=position;if(type==='mdat')mdat=position;
    if(!length)break;assert.ok(length>=8);position+=length;
   }
   assert.ok(moov>=0&&mdat>moov,item.src);
  }finally{fs.closeSync(fd);}
 }
});
