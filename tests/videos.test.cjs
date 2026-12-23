const test = require('node:test');
const assert = require('node:assert/strict');
require('../js/videos.js');
const {getItems,mount,stopAll}=globalThis.LuandaVideos;
const teacher={id:'flavio',name:'Mestre Flávio',videoIds:['first','second']};
const drive={preview:id=>'preview/'+id,view:id=>'view/'+id};
test('Drive provisório é substituído apenas pelos arquivos locais revisados',()=>{
  assert.equal(getItems(teacher,{},drive).length,2);
  const config={teacherVideos:{flavio:[{src:'final.mp4',reviewed:true},{src:'raw.mp4',reviewed:false},{reviewed:true}]}};
  assert.deepEqual(getItems(teacher,config,drive).map(v=>v.src),['final.mp4']);
  assert.deepEqual(getItems(teacher,{teacherVideos:{flavio:[]}},drive),[]);
});
// DOM mínimo para exercitar navegação e ciclo de vida sem bibliotecas externas.
class Element {
  constructor(tag='DIV'){this.tagName=tag;this.children=[];this.events={};this.attrs={};}
  setAttribute(k,v){this.attrs[k]=v;}
  removeAttribute(k){delete this.attrs[k];}
  replaceChildren(...children){this.children=children;}
  addEventListener(k,fn){this.events[k]=fn;}
  click(){return this.events.click?.();}
  focus(){}
  pause(){this.paused=true;}
  load(){}
  play(){this.events.play?.();return Promise.resolve();}
  requestFullscreen(){this.fullscreen=true;return Promise.resolve();}
}
function setup(){
  const roots=[];
  global.document={
    getElementById:id=>id==='lesson-carousel-template'?{content:{firstElementChild:{cloneNode(){
      const root=new Element();root.parts={};root.querySelector=s=>root.parts[s]??=new Element();roots.push(root);return root;
    }}}}:new Element('VIDEO'),
    createElement:tag=>new Element(tag.toUpperCase())
  };
  return roots;
}
test('carrossel manual: sem download inicial, navegação circular e descarte do iframe',()=>{
  const roots=setup();mount(new Element(),teacher,{},drive);
  const p=roots[0].parts;
  assert.equal(p['.lesson-nav'].hidden,false);
  assert.equal(p['.lesson-count'].textContent,'1 de 2');
  assert.equal(p['.lesson-media'].children.length,0);
  p['.lesson-launch'].click();
  assert.equal(p['.lesson-media'].children[0].src,'preview/first');
  p['.lesson-next'].click();
  assert.equal(p['.lesson-media'].children.length,0);
  assert.equal(p['.lesson-count'].textContent,'2 de 2');
  p['.lesson-next'].click();assert.equal(p['.lesson-count'].textContent,'1 de 2');
  p['.lesson-prev'].click();assert.equal(p['.lesson-count'].textContent,'2 de 2');
  stopAll();
});
test('vídeo único sem navegação, fullscreen e somente um professor reproduzindo',async()=>{
  const roots=setup(),config={teacherVideos:{flavio:[{src:'final.mp4',reviewed:true}]}};
  mount(new Element(),teacher,config,drive);
  const a=roots[0].parts;
  assert.equal(a['.lesson-nav'].hidden,true);
  a['.lesson-launch'].click();
  const video=a['.lesson-media'].children[0];
  assert.equal(video.controls,true);assert.equal(video.playsInline,true);
  await a['.lesson-fullscreen'].click();assert.equal(video.fullscreen,true);
  mount(new Element(),{...teacher,id:'gringo'}, {},drive);
  roots[1].parts['.lesson-launch'].click();
  assert.equal(video.paused,true);assert.equal(a['.lesson-media'].children.length,0);
  stopAll();assert.equal(roots[1].parts['.lesson-media'].children.length,0);
});
test('dois vídeos mostram somente 1 de 2 e 2 de 2, sem terceiro slide',()=>{
 const roots=setup();
 const config={teacherVideos:{flavio:[{src:'um.mp4',reviewed:true},{src:'dois.mp4',reviewed:true}]}};
 mount(new Element(),teacher,config,drive);
 const p=roots[0].parts;
 assert.equal(p['.lesson-count'].textContent,'1 de 2');
 p['.lesson-next'].click();assert.equal(p['.lesson-count'].textContent,'2 de 2');
 p['.lesson-next'].click();assert.equal(p['.lesson-count'].textContent,'1 de 2');
 p['.lesson-prev'].click();assert.equal(p['.lesson-count'].textContent,'2 de 2');
 stopAll();
});
