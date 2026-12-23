const test = require('node:test');
const assert = require('node:assert/strict');
require('../js/data.js');
require('../js/logic.js');
const {teachers,drive}=globalThis.LuandaData;
const {normalizePhone,filterTeachers}=globalThis.LuandaLogic;
test('sete professores únicos cadastrados em SP e RJ',()=>{
  assert.equal(teachers.length,7);
  assert.equal(new Set(teachers.map(t=>t.id)).size,7);
  assert.equal(filterTeachers(teachers,'SP').length,6);
  assert.equal(filterTeachers(teachers,'RJ').length,1);
  assert.equal(filterTeachers(teachers,'MG').length,0);
  assert.equal(filterTeachers(teachers,'ES').length,0);
});
test('cidade e região distinguem os núcleos da capital',()=>{
  assert.equal(filterTeachers(teachers,'ALL','city:São Paulo').length,2);
  assert.deepEqual(filterTeachers(teachers,'SP','region:gua').map(t=>t.id),['gua']);
  assert.equal(filterTeachers(teachers,'RJ','region:gua').length,0);
});
test('CEP, foto e vídeo de cada núcleo válidos estruturalmente',()=>{
  teachers.forEach(t=>{
    assert.match(t.cep,/^\d{5}-\d{3}$/);
    assert.match(t.photoId,/^[A-Za-z0-9_-]{20,}$/);
    assert.ok(t.videoIds.length>=1);
    t.videoIds.forEach(id=>assert.match(id,/^[A-Za-z0-9_-]{20,}$/));
    assert.ok(drive.preview(t.videoIds[0]).endsWith('/preview'));
  });
  assert.equal(teachers.find(t=>t.id==='gringo').videoIds.length,3);
  assert.equal(teachers.find(t=>t.id==='flavio').videoIds.length,5);
});
test('dados desconhecidos ficam explícitos e turma babys é futura',()=>{
  assert.equal(teachers.find(t=>t.id==='baixinho').schedules[0].time,'Horário a confirmar');
  assert.match(teachers.find(t=>t.id==='flavio').bio.join(' '),/está organizando turmas/);
});
test('normalização de WhatsApp nacional',()=>{
  assert.equal(normalizePhone('(11) 99999-9999'),'+5511999999999');
  assert.equal(normalizePhone('+55 21 99814-0467'),'+5521998140467');
  assert.equal(normalizePhone('119123'),null);
  assert.equal(normalizePhone(''),null);
});
