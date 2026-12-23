const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
require('../js/config.js');require('../js/data.js');require('../js/logic.js');
const {enrollment}=LuandaConfig;
const {teachers}=LuandaData;
const {buildWhatsAppLead,normalizePhone,guardianRelation}=LuandaLogic;
const teacher=id=>teachers.find(t=>t.id===id);
const expected={sofrimento:'5519981141485',baixinho:'5519996719087',sombra:'5519998284279',gringo:'17135578022',flavio:'5511997971804',japones:'5511993262125',gua:'5511939210880'};
function fields(id,extra={}){const c=enrollment[id].classes[0];return {name:'Pessoa de Teste',phone:'(11) 99999-9999',age:'18 a 59 anos',relation:'Eu mesmo(a)',consent:true,classId:c.id,schedule:c.schedules[0],...extra};}
test('todos os núcleos e horários encaminham ao contato exato, sem duplicar códigos de país',()=>{
 for(const [id,number] of Object.entries(expected))for(const c of enrollment[id].classes)for(const schedule of c.schedules){
  const result=buildWhatsAppLead(fields(id,{classId:c.id,schedule}),teacher(id),enrollment);
  assert.ok(!result.error,result.error);const url=new URL(result.url);
  assert.equal(url.origin,'https://wa.me');assert.equal(url.pathname,'/'+number);
  assert.equal(url.searchParams.get('text'),result.message);
  for(const value of [c.label,schedule,teacher(id).name,'Pessoa de Teste','+5511999999999'])assert.ok(result.message.includes(value));
 }
});
test('responsável inclui nome do aluno e menor não pode solicitar sozinho',()=>{
 const t=teacher('flavio');
 const base=fields('flavio',{age:'6 a 11 anos'});
 assert.equal(buildWhatsAppLead(base,t,enrollment).field,'relation');
 assert.equal(buildWhatsAppLead({...base,relation:guardianRelation},t,enrollment).field,'studentName');
 const ok=buildWhatsAppLead({...base,relation:guardianRelation,studentName:'Aluno de Teste'},t,enrollment);
 assert.ok(ok.message.includes('Aluno de Teste'));assert.ok(ok.message.includes('responsável legal'));
 const adult=buildWhatsAppLead(fields('flavio',{studentName:'Nome antigo'}),t,enrollment);
 assert.ok(!adult.message.includes('Nome antigo'));
});
test('rejeita horário de outra turma, falta de consentimento, telefone ou nome inválido',()=>{
 const t=teacher('gringo');
 assert.equal(buildWhatsAppLead(fields('gringo',{schedule:'Sábados — 11h15'}),t,enrollment).field,'schedule');
 assert.equal(buildWhatsAppLead(fields('gringo',{classId:'inexistente'}),t,enrollment).field,'classId');
 assert.equal(buildWhatsAppLead(fields('gringo',{consent:false}),t,enrollment).field,'consent');
 assert.equal(buildWhatsAppLead(fields('gringo',{phone:'123'}),t,enrollment).field,'phone');
 assert.equal(buildWhatsAppLead(fields('gringo',{name:'  '}),t,enrollment).field,'name');
 assert.equal(buildWhatsAppLead(fields('gringo'),undefined,enrollment).field,'teacher');
});
test('texto com acentos e símbolos permanece completo, e contatos internacionais não recebem +55',()=>{
 assert.equal(normalizePhone('+1 713 555 0123'),'+17135550123');
 const result=buildWhatsAppLead(fields('japones',{name:'José & Ana + Família',phone:'+1 713 555 0123'}),teacher('japones'),enrollment);
 assert.ok(new URL(result.url).searchParams.get('text').includes('José & Ana + Família'));
 assert.ok(result.message.includes('+17135550123'));
 assert.ok(enrollment.baixinho.classes[0].schedules[0].includes('a confirmar'));
});
// Exercita as funções de atualização reais do formulário, sem abrir WhatsApp.
test('troca de núcleo/turma descarta horário anterior e responsável controla o campo de aluno',()=>{
 const controls={};
 const $=id=>controls[id]??=( {value:'',textContent:'',hidden:false,disabled:false,required:false,setCustomValidity(){},set innerHTML(value){this.html=value;this.value='';},get innerHTML(){return this.html}} );
 const source=fs.readFileSync(require.resolve('../js/app.js'),'utf8');
 const start=source.indexOf('  function updateLeadSchedules(){'),end=source.indexOf('  function openDialog(',start);
 const ctx={$ ,config:LuandaConfig,teacherById:teacher,esc:x=>String(x),guardianRelation};vm.createContext(ctx);vm.runInContext(source.slice(start,end),ctx);
 $('lead-teacher').value='gringo';ctx.updateLeadLocation();
 assert.equal($('lead-class').value,'');assert.equal($('lead-schedule').disabled,true);
 $('lead-class').value='adultos';ctx.updateLeadSchedules();
 assert.equal($('lead-schedule').value,'Segundas e quartas — 19h às 20h');
 $('lead-teacher').value='flavio';ctx.updateLeadLocation();
 assert.equal($('lead-schedule').value,'');assert.equal($('lead-schedule').disabled,true);
 $('lead-class').value='adultos';ctx.updateLeadSchedules();
 $('lead-schedule').value='Quartas — 20h30';
 $('lead-class').value='infantil';ctx.updateLeadSchedules();
 assert.equal($('lead-schedule').value,'');assert.ok(!$('lead-schedule').innerHTML.includes('20h30'));
 $('lead-teacher').value='baixinho';ctx.updateLeadLocation();
 assert.equal($('lead-class').value,'geral');assert.ok($('lead-schedule').value.includes('a confirmar'));
 $('lead-relation').value=guardianRelation;ctx.updateLeadStudent();
 assert.equal($('lead-student-name').required,true);assert.equal($('lead-student-name').disabled,false);assert.equal($('lead-student-field').hidden,false);
 $('lead-student-name').value='Aluno';$('lead-relation').value='Eu mesmo(a)';ctx.updateLeadStudent();
 assert.equal($('lead-student-name').required,false);assert.equal($('lead-student-name').disabled,true);assert.equal($('lead-student-name').value,'');
});
