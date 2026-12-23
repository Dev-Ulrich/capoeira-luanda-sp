'use strict';
/**
 * Funções puras compartilhadas pela interface e pelos testes.
 * @param {string} value
 * @returns {string|null}
 */
function normalizePhone(value){
  let digits=value.replace(/\D/g,'');
  if(value.trim().startsWith('+')&&!digits.startsWith('55'))return /^[1-9]\d{7,14}$/.test(digits)?'+'+digits:null;
  if((digits.length===12||digits.length===13)&&digits.startsWith('55'))digits=digits.slice(2);
  return /^[1-9]\d{9,10}$/.test(digits)?'+55'+digits:null;
}
/** @param {{id:string,city:string,state:string}[]} items @param {string} state @param {string} city */
function filterTeachers(items,state,city=''){
  return items.filter(t=>(state==='ALL'||t.state===state)&&(!city||city==='city:'+t.city||city==='region:'+t.id));
}
const leadAges=['Bebê (até 2 anos)','3 a 5 anos','6 a 11 anos','12 a 17 anos','18 a 59 anos','60 anos ou mais'];
const guardianRelation='Pai, mãe ou responsável legal';
function buildWhatsAppLead(fields, teacher, enrollment){
  const fail=(field,error)=>({field,error});
  const clean=value=>String(value||'').replace(/\s+/g,' ').trim();
  const contact=enrollment[teacher?.id];
  if(!teacher||!contact||!/^\d{10,15}$/.test(contact.whatsapp))return fail('teacher','Escolha um núcleo com contato disponível.');
  const name=clean(fields.name),phone=normalizePhone(String(fields.phone||''));
  if(name.length<2||name.length>100)return fail('name','Informe seu nome completo.');
  if(!phone)return fail('phone','Informe seu WhatsApp com DDD ou com + e o código do país.');
  if(!leadAges.includes(fields.age))return fail('age','Selecione a faixa etária do aluno.');
  if(!['Eu mesmo(a)',guardianRelation].includes(fields.relation))return fail('relation','Informe quem está solicitando.');
  const guardian=fields.relation===guardianRelation;
  if(leadAges.indexOf(fields.age)<4&&!guardian)return fail('relation','Para menores, a solicitação precisa ser feita pelo responsável legal.');
  const studentName=clean(fields.studentName);
  if(guardian&&(studentName.length<2||studentName.length>100))return fail('studentName','Informe o nome completo do filho ou aluno.');
  const selected=contact.classes.find(item=>item.id===fields.classId);
  if(!selected)return fail('classId','Escolha uma turma desse núcleo.');
  if(!selected.schedules.includes(fields.schedule))return fail('schedule','Escolha um horário da turma selecionada.');
  if(!fields.consent)return fail('consent','Confirme o compartilhamento dos dados com o professor.');
  const lines=[`Olá! Meu nome é ${name}, meu WhatsApp é ${phone} e tenho interesse na turma ${selected.label}, no horário ${fields.schedule}, do núcleo ${teacher.name} — ${teacher.city} / ${teacher.state}.`];
  if(guardian)lines.push(`A solicitação é para ${studentName}, de quem sou responsável legal.`);
  lines.push(`Faixa etária do aluno: ${fields.age}. Gostaria de combinar uma aula experimental.`);
  const message=lines.join('\n\n');
  return {message,url:'https://wa.me/'+contact.whatsapp+'?text='+encodeURIComponent(message)};
}
globalThis.LuandaLogic={normalizePhone,filterTeachers,leadAges,guardianRelation,buildWhatsAppLead};
