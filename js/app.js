(() => {
  'use strict';
  const {teachers, stateNames, drive} = globalThis.LuandaData;
  const config = globalThis.LuandaConfig;
  const { filterTeachers, guardianRelation, buildWhatsAppLead } = globalThis.LuandaLogic;
  const $ = (id) => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const teacherById = id => teachers.find(t=>t.id===id);
  const regionLabel = t => t.city+' · '+t.region;
  const areaKey = t => 'region:'+t.id;
  let state = 'ALL', city = '', mapAnimation = 0, triggerFocus = null;
  const bounds = {ALL:[0,0,760,450],SP:[0,20,530,430],RJ:[490,80,250,250]};
  const map = $('region-map'), grid = $('cards');
  const stateFilters = $('state-filters'), cityFilter = $('city-filter');
  const profileDialog = $('profile-dialog');
  const leadDialog = $('lead-dialog'), form = $('lead-form');
  const svgNS='http://www.w3.org/2000/svg';

  function makeFilters(){
    const counts=teachers.reduce((acc,t)=>(acc[t.state]=(acc[t.state]||0)+1,acc),{});
    stateFilters.innerHTML=[['ALL','Todos os estados',teachers.length+' núcleos'],...Object.entries(stateNames).map(([k,v])=>[k,v,counts[k]?counts[k]+' '+(counts[k]===1?'núcleo':'núcleos'):'Sem núcleos nesta página'])].map(([k,v,n])=>
      '<button type="button" class="state-btn" data-state-filter="'+k+'" aria-pressed="'+(k===state)+'"><strong>'+esc(v)+'</strong><small>'+esc(n)+'</small></button>').join('');
  }
  function available(){return filterTeachers(teachers,state)}
  function filtered(){return filterTeachers(teachers,state,city)}
  function populateCities(){
    const list=available(), cities=[...new Set(list.map(t=>t.city))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
    cityFilter.innerHTML='<option value="">Todas as cidades e bairros</option>'+cities.map(c=>{
      const items=list.filter(t=>t.city===c);
      const wholeCity=c==='São Paulo'?'<option value="'+esc('city:'+c)+'">Toda São Paulo</option>':'';
      return '<optgroup label="'+esc(c)+'">'+wholeCity+items.map(t=>'<option value="'+esc(areaKey(t))+'">'+esc(t.region)+'</option>').join('')+'</optgroup>';
    }).join('');
    cityFilter.disabled=!list.length;
    cityFilter.value=city;
  }
  function animateMap(target){
    cancelAnimationFrame(mapAnimation);
    const start=map.getAttribute('viewBox').split(' ').map(Number);
    const end=bounds[target]||bounds.ALL;
    if(reducedMotion.matches){map.setAttribute('viewBox',end.join(' '));return;}
    const time=performance.now();
    const step=now=>{
      const p=Math.min((now-time)/360,1), smooth=1-Math.pow(1-p,3);
      map.setAttribute('viewBox',start.map((n,i)=>n+(end[i]-n)*smooth).join(' '));
      if(p<1)mapAnimation=requestAnimationFrame(step);
    };
    mapAnimation=requestAnimationFrame(step);
  }
  function setState(next,region=''){
    if(!Object.hasOwn(bounds,next))return;
    state=next;city=region;
    document.documentElement.dataset.state=next==='ALL'?'SP':next;
    document.querySelector('meta[name="theme-color"]').content=getComputedStyle(document.documentElement).getPropertyValue('--navy').trim();
    document.querySelectorAll('[data-state-filter]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.stateFilter===state)));
    document.querySelectorAll('[data-map-state]').forEach(el=>{el.classList.toggle('selected',el.dataset.mapState===state);el.setAttribute('aria-pressed',String(el.dataset.mapState===state));});
    populateCities();animateMap(next);render();
  }
  function createPins(){
    teachers.forEach(t=>{
      const [x,y]=t.mapMarker||t.map;
      const pin=document.createElementNS(svgNS,'g');
      pin.setAttribute('transform','translate('+x+' '+y+')');pin.setAttribute('class','map-pin');pin.setAttribute('role','button');pin.setAttribute('tabindex','0');pin.setAttribute('aria-label',t.name+', '+regionLabel(t));pin.dataset.pin=t.id;
      const leader=document.createElementNS(svgNS,'line');leader.setAttribute('x1',t.map[0]-x);leader.setAttribute('y1',t.map[1]-y);leader.setAttribute('x2','0');leader.setAttribute('y2','0');leader.setAttribute('class','pin-leader');pin.append(leader);
      const location=document.createElementNS(svgNS,'circle');location.setAttribute('cx',t.map[0]-x);location.setAttribute('cy',t.map[1]-y);location.setAttribute('r','3');location.setAttribute('class','pin-location');pin.append(location);
      for(const [cls,r] of [['halo',25],['dot',20]]){const circle=document.createElementNS(svgNS,'circle');circle.setAttribute('r',r);circle.setAttribute('class',cls);pin.append(circle)}
      const asset=config.portraits[t.id];
      const photo=document.createElementNS(svgNS,'foreignObject');
      photo.setAttribute('x','-19');photo.setAttribute('y','-19');photo.setAttribute('width','38');photo.setAttribute('height','38');photo.setAttribute('aria-hidden','true');photo.setAttribute('class','pin-photo');
      const frame=document.createElement('div');frame.className='pin-photo-frame';
      const fallback=document.createElement('span');fallback.textContent=t.name.split(' ').at(-1).slice(0,2).toUpperCase();
      const img=document.createElement('img');img.src=asset?.src||drive.photo(t.photoId);img.alt='';img.decoding='async';
      img.style.objectPosition=asset?.position||'50% 20%';img.style.transform='scale('+(asset?.zoom||1)+')';img.style.transformOrigin=asset?.position||'50% 20%';
      img.addEventListener('error',()=>img.remove());
      frame.append(fallback,img);photo.append(frame);pin.append(photo);
      const title=document.createElementNS(svgNS,'title');title.textContent=t.name+' — '+regionLabel(t);pin.append(title);
      const selectPin=()=>{setState(t.state,areaKey(t));$('cards').scrollIntoView({behavior:reducedMotion.matches?'auto':'smooth',block:'start'});};
      pin.addEventListener('click',selectPin);pin.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectPin()}});
      $('map-pins').append(pin);

    });
  }
  function portraitHTML(t){
    // Nenhuma foto de terceiros é usada como retrato de um professor.
    const asset=config.portraits[t.id],name=t.name.split(' ').at(-1);
    const initial=name.slice(0,2).toUpperCase();
    return '<div class="portrait" style="--portrait-position:'+esc(asset?.position||'50% 20%')+';--portrait-zoom:'+esc(asset?.zoom||1)+'"><div class="portrait-fallback"><b>'+esc(initial)+'</b><small>Foto do núcleo no Drive</small></div>'+
      '<img src="'+esc(asset?.src||drive.photo(t.photoId))+'" '+(asset?.srcSet?'srcset="'+esc(asset.srcSet)+'" sizes="(max-width:700px) 100vw, (max-width:950px) 50vw, 33vw" ':'')+'alt="'+esc('Foto de apresentação de '+t.name)+'" loading="lazy" decoding="async" data-photo="'+esc(t.id)+'">'+
      '<span class="card-stamp">'+esc(t.state+' · '+t.city)+'</span></div>';
  }
  function teacherCard(t){
    const maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(t.address+', '+t.region+', '+t.city+' - '+t.state+', CEP '+t.cep+', Brasil');
    return '<article class="teacher-card" id="teacher-'+esc(t.id)+'">'+portraitHTML(t)+'<div class="card-body"><h3>'+esc(t.name)+'</h3><p class="card-region">'+esc(regionLabel(t))+'</p><dl class="details">'+
      '<div><dt>Local de treino</dt><dd>'+esc(t.address)+'<br>CEP '+esc(t.cep)+' · <a class="text-link dark-link" target="_blank" rel="noopener noreferrer" href="'+maps+'">Como chegar ↗</a></dd></div>'+
      '<div><dt>Dias e horários</dt><dd>'+t.schedules.map(s=>'<div class="schedule-line">'+(s.day?'<strong>'+esc(s.day)+'</strong>':'')+esc(s.time)+'</div>').join('')+'</dd></div>'+
      '<div><dt>Faixa etária</dt><dd>'+esc(t.ages)+'</dd></div></dl>'+
      (t.details?'<p class="card-note">'+esc(t.details)+'</p>':'')+
      '<div class="card-actions"><button type="button" class="text-link dark-link profile-link" data-profile="'+esc(t.id)+'" aria-haspopup="dialog" aria-controls="profile-dialog" aria-label="Conheça mais sobre '+esc(t.name)+'">Conheça mais <span aria-hidden="true">↗</span></button><div data-lesson="'+esc(t.id)+'"> </div>'+
      '<button class="btn btn-primary" data-lead="'+esc(t.id)+'">Quero aula experimental neste núcleo <span aria-hidden="true">↗</span></button></div></div></article>';
  }
  function render(){
    const items=filtered();
    $('result-count').textContent=items.length+' '+(items.length===1?'núcleo encontrado':'núcleos encontrados');
    $('map-status').textContent=items.length?items.length+' '+(items.length===1?'núcleo disponível':'núcleos disponíveis')+' nesta seleção.':'Nenhum núcleo corresponde ao filtro.';
    globalThis.LuandaVideos.stopAll();
    grid.innerHTML=items.length?items.map(teacherCard).join(''):'<div class="empty"><h3>AINDA NÃO TEMOS UM NÚCLEO AQUI.</h3><p>Os cadastros desta página abrangem São Paulo e Rio de Janeiro. Conheça os demais núcleos ou consulte o site oficial.</p><button class="btn btn-primary" data-reset>Ver todos os núcleos ↗</button></div>';
    // Eventos de imagem adicionados antes de testar carregamento em cache.
    loadPortraits(grid);
    grid.querySelectorAll('[data-lesson]').forEach(host => globalThis.LuandaVideos.mount(host, teacherById(host.dataset.lesson), config, drive));
    const visible=new Set(items.map(t=>t.id));
    document.querySelectorAll('[data-pin]').forEach(pin=>{
      const active=visible.has(pin.dataset.pin);pin.classList.toggle('hidden',!active);pin.setAttribute('tabindex',active?'0':'-1');pin.classList.toggle('is-selected',city===areaKey(teacherById(pin.dataset.pin)));
    });
  }
  function loadPortraits(container){
    container.querySelectorAll('[data-photo]').forEach(img=>{
      const mark=()=>{if(img.naturalWidth)img.classList.add('loaded')};
      img.addEventListener('load',mark);
      img.addEventListener('error',()=>{
        if(config.portraits[img.dataset.photo]&&!img.dataset.fallback){
          img.dataset.fallback='true';img.removeAttribute('srcset');img.src=drive.photo(teacherById(img.dataset.photo).photoId);
        }else{img.hidden=true;img.classList.remove('loaded')}
      });
      if(img.complete)mark();
    });
  }
  function openProfile(id){
    const t=teacherById(id);if(!t)return;
    $('profile-title').textContent=t.name;
    $('profile-location').textContent=regionLabel(t);
    $('profile-portrait').innerHTML=portraitHTML(t);
    $('profile-bio').innerHTML=t.bio.map(p=>'<p>'+esc(p)+'</p>').join('');
    $('profile-socials').innerHTML=t.socials.map(s=>'<a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.label)+' <span aria-hidden="true">↗</span></a>').join('');
    loadPortraits(profileDialog);
    openDialog(profileDialog);
    profileDialog.scrollTop=0;
  }
  function fillLeadOptions(id){
    // Todos os núcleos permanecem disponíveis mesmo que a listagem esteja filtrada.
    $('lead-teacher').innerHTML='<option value="">Selecione seu núcleo</option>'+teachers.map(t=>'<option value="'+esc(t.id)+'">'+esc(t.name+' — '+t.city+', '+t.region)+'</option>').join('');
    $('lead-teacher').value=id||'';
    updateLeadLocation();
  }
  function updateLeadSchedules(){
    const contact=config.enrollment[$('lead-teacher').value];
    const selected=contact?.classes.find(item=>item.id===$('lead-class').value);
    const select=$('lead-schedule');select.setCustomValidity('');
    select.innerHTML='<option value="">'+(selected?'Selecione o dia e horário':'Selecione primeiro uma turma')+'</option>'+(selected?selected.schedules.map(label=>'<option value="'+esc(label)+'">'+esc(label)+'</option>').join(''):'');
    select.disabled=!selected;
    if(selected?.schedules.length===1)select.value=selected.schedules[0];
  }
  function updateLeadLocation(){
    const t=teacherById($('lead-teacher').value),contact=config.enrollment[t?.id];
    $('lead-location').textContent=t?t.city+' / '+t.state+' · '+t.region+' · '+t.ages:'';
    $('lead-contact').textContent=contact?'WhatsApp do núcleo: +'+contact.whatsapp:'';
    const select=$('lead-class');select.setCustomValidity('');
    select.innerHTML='<option value="">'+(contact?'Selecione uma turma':'Selecione primeiro um núcleo')+'</option>'+(contact?contact.classes.map(item=>'<option value="'+esc(item.id)+'">'+esc(item.label)+'</option>').join(''):'');
    select.disabled=!contact;
    if(contact?.classes.length===1)select.value=contact.classes[0].id;
    updateLeadSchedules();
  }
  function updateLeadStudent(){
    const guardian=$('lead-relation').value===guardianRelation;
    const input=$('lead-student-name');
    $('lead-student-field').hidden=!guardian;input.disabled=!guardian;input.required=guardian;
    input.setCustomValidity('');
    if(!guardian)input.value='';
  }
  function openDialog(dialog){
    globalThis.LuandaVideos.stopAll();
    triggerFocus=document.activeElement;dialog.showModal();document.body.style.overflow='hidden';
  }
  function openLead(id){
    form.reset();$('lead-result').replaceChildren();
    for(const field of form.elements)field.setCustomValidity?.('');
    fillLeadOptions(id);updateLeadStudent();
    openDialog(leadDialog);(id?$('lead-name'):$('lead-teacher')).focus();
  }
  function leadMessage(title,body,error=false){
    const div=document.createElement('div');div.className='lead-message'+(error?' error':'');
    const strong=document.createElement('strong');strong.textContent=title;
    const p=document.createElement('p');p.textContent=body;div.append(strong,p);
    $('lead-result').replaceChildren(div);return div;
  }
  form.addEventListener('input',e=>{e.target.setCustomValidity?.('');$('lead-result').replaceChildren()});
  form.addEventListener('change',e=>{e.target.setCustomValidity?.('');$('lead-result').replaceChildren()});
  $('lead-teacher').addEventListener('change',updateLeadLocation);
  $('lead-class').addEventListener('change',updateLeadSchedules);
  $('lead-age').addEventListener('change',()=> $('lead-relation').setCustomValidity(''));
  $('lead-relation').addEventListener('change',updateLeadStudent);
  form.addEventListener('submit',e=>{
    e.preventDefault();$('lead-result').replaceChildren();
    if(!form.reportValidity())return;
    const data=new FormData(form),fields=Object.fromEntries(data.entries());
    fields.consent=data.has('consent');
    const result=buildWhatsAppLead(fields,teacherById(fields.teacher),config.enrollment);
    if(result.error){
      const field=form.elements.namedItem(result.field);
      if(field){field.setCustomValidity(result.error);field.reportValidity();field.focus()}
      else leadMessage('Confira os dados',result.error,true);
      return;
    }
    const status=leadMessage('Mensagem pronta','Revise a mensagem no WhatsApp e toque em enviar para falar com o professor.');
    const link=document.createElement('a');link.href=result.url;link.className='text-link dark-link';link.textContent='Abrir conversa no WhatsApp ↗';status.append(link);
    // Navegação direta: funciona sem pop-ups e não confirma nem envia a mensagem pelo usuário.
    window.location.assign(result.url);
  });
  // Delegação para elementos recriados pelos filtros.
  document.addEventListener('click',e=>{
    const button=e.target.closest('button');if(!button)return;
    if(button.hasAttribute('data-lead'))openLead(button.dataset.lead||(filtered().length===1?filtered()[0].id:''));
    else if(button.hasAttribute('data-profile'))openProfile(button.dataset.profile);
    else if(button.hasAttribute('data-state-filter'))setState(button.dataset.stateFilter);
    else if(button.hasAttribute('data-reset'))setState('ALL');
    else if(button.hasAttribute('data-close'))button.closest('dialog').close();
  });
  for(const dialog of [leadDialog,profileDialog]){
    dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
    dialog.addEventListener('close',()=>{document.body.style.overflow='';if(triggerFocus?.isConnected)triggerFocus.focus()});
  }
  document.querySelectorAll('[data-map-state]').forEach(el=>{
    const select=()=>setState(el.dataset.mapState);
    el.addEventListener('click',select);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select()}});
  });
  $('map-reset').addEventListener('click',()=>setState('ALL'));$('clear-filters').addEventListener('click',()=>setState('ALL'));
  cityFilter.addEventListener('change',()=>{city=cityFilter.value;render()});
  const graduationLabels={completa:'Todas as faixas etárias',crianca:'Criança · até 11 anos',adolescente:'Adolescente · 12 a 17 anos',adulto:'Adulto · a partir de 18 anos'};
  document.querySelectorAll('[data-graduation]').forEach(button=>{
    button.addEventListener('click',()=>{
      const selected=button.dataset.graduation;
      document.querySelectorAll('[data-graduation]').forEach(item=>item.setAttribute('aria-pressed',String(item.dataset.graduation===selected)));
      document.querySelectorAll('[data-graduation-panel]').forEach(panel=>{panel.hidden=panel.dataset.graduationPanel!==selected});
      $('graduation-status').textContent=graduationLabels[selected];
    });
  });
  // Apenas um vídeo de fundo. Reprodução automática limitada a desktop e conexões apropriadas.
  const hero=$('hero-video'), poster=$('hero-poster'), motion=$('motion-toggle');
  const desktopHero=matchMedia('(min-width: 701px)').matches;
  const heroSource=desktopHero&&config.heroVideoDesktop?config.heroVideoDesktop:config.heroVideo;
  const heroPoster=desktopHero&&config.heroPosterDesktop?config.heroPosterDesktop:config.heroPoster;
  poster.src=heroPoster;hero.poster=heroPoster;
  poster.addEventListener('error',()=>{poster.hidden=true});$('story-photo').addEventListener('error',()=>{$('story-photo').hidden=true});
  function setMotion(playing){motion.textContent=playing?'Ⅱ':'▶';motion.setAttribute('aria-label',playing?'Pausar vídeo':'Reproduzir vídeo');motion.title=playing?'Pausar vídeo':'Reproduzir vídeo'}
  function playHero(){if(!heroSource)return;if(!hero.src){hero.src=heroSource;hero.muted=true;}hero.play().catch(()=>setMotion(false));}
  hero.addEventListener('playing',()=>{hero.classList.add('ready');setMotion(true)});hero.addEventListener('pause',()=>setMotion(false));hero.addEventListener('error',()=>{hero.classList.remove('ready');setMotion(false);motion.title='Vídeo indisponível; tente novamente';});
  motion.addEventListener('click',()=>hero.paused?playHero():hero.pause());
  if(!reducedMotion.matches&&!navigator.connection?.saveData&&!['slow-2g','2g','3g'].includes(navigator.connection?.effectiveType)&&matchMedia('(min-width: 701px)').matches){window.addEventListener('load',()=>{setTimeout(playHero,500)},{once:true})}
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&!hero.paused)hero.pause()});
  $('footer-year').textContent=new Date().getFullYear();
  makeFilters();createPins();populateCities();render();
})();
