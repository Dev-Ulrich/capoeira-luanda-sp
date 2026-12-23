(() => {
  'use strict';
  let active = null;
  function getItems(teacher, config, drive) {
    // Uma lista local definida substitui o Drive; somente arquivos revisados entram no player.
    if (Object.hasOwn(config.teacherVideos || {}, teacher.id)) {
      return config.teacherVideos[teacher.id].filter(item => item.reviewed === true && item.src)
        .map(item => ({...item, type:'local'}));
    }
    return teacher.videoIds.map((id, index) => ({type:'drive', src:drive.preview(id), external:drive.view(id), title:'Vídeo de aula '+(index+1)}));
  }
  function stopAll() { if (active) active(); }
  function mount(host, teacher, config, drive) {
    const items = getItems(teacher, config, drive);
    if (!items.length) { host.textContent = 'Vídeos em preparação.'; return; }
    const root = document.getElementById('lesson-carousel-template').content.firstElementChild.cloneNode(true);
    host.replaceChildren(root);
    const find = selector => root.querySelector(selector);
    const launch = find('.lesson-launch'), media = find('.lesson-media');
    const nav = find('.lesson-nav'), status = find('.lesson-count'), title = find('.lesson-title');
    const external = find('.lesson-external'), fullscreen = find('.lesson-fullscreen'), message = find('.lesson-message');
    const poster = find('.lesson-poster');
    let index = 0, player = null;
    root.setAttribute('aria-label','Vídeos de aula — '+teacher.name);
    if (items.length > 1) root.setAttribute('aria-roledescription','carrossel');
    nav.hidden = items.length < 2;
    function stop() {
      if (player?.tagName === 'VIDEO') { player.pause(); player.removeAttribute('src'); player.load(); }
      media.replaceChildren(); player = null; launch.hidden = false; fullscreen.disabled = true;
      if (active === stop) active = null;
    }
    function select(next) {
      stop(); index = (next + items.length) % items.length;
      const item = items[index];
      title.textContent = item.title || 'Vídeo de aula';
      status.textContent = (index+1)+' de '+items.length;
      launch.setAttribute('aria-label','Reproduzir '+title.textContent+' — '+teacher.name);
      const posterSrc = item.poster;
      poster.hidden = !posterSrc;
      if (posterSrc) poster.src = posterSrc; else poster.removeAttribute('src');
      external.href = item.external || item.src;
      external.textContent = item.type === 'drive' ? 'Abrir no Drive ↗' : 'Abrir vídeo ↗';
      message.textContent = '';
    }
    launch.addEventListener('click', () => {
      stopAll();
      document.getElementById('hero-video')?.pause();
      const item = items[index];
      player = document.createElement(item.type === 'local' ? 'video' : 'iframe');
      player.src = item.src; player.tabIndex = 0;
      if (item.type === 'local') {
        player.controls = true; player.playsInline = true; player.preload = 'none';
        player.setAttribute('aria-label',title.textContent+' — '+teacher.name);
        if (item.poster) player.poster = item.poster;
        player.addEventListener('error', () => { message.textContent = 'Não foi possível carregar. Tente abrir o vídeo pelo link abaixo.'; });
        // Retomar um vídeo também interrompe qualquer outro player ativo.
        player.addEventListener('play', () => { if (active !== stop) stopAll(); active = stop; document.getElementById('hero-video')?.pause(); });
      } else {
        player.title = title.textContent+' — '+teacher.name;
        player.allow = 'fullscreen'; player.allowFullscreen = true;
        player.referrerPolicy = 'strict-origin-when-cross-origin';
        message.textContent = 'Se o Drive pedir acesso, use o link abaixo.';
      }
      media.replaceChildren(player); launch.hidden = true; fullscreen.disabled = false; active = stop;
      if (item.type === 'local') player.play().catch(() => { message.textContent = 'Use o controle de reprodução para iniciar.'; });
      player.focus();
    });
    find('.lesson-prev').addEventListener('click', () => select(index-1));
    find('.lesson-next').addEventListener('click', () => select(index+1));
    fullscreen.addEventListener('click', async () => {
      if (!player) return;
      try {
        if (player.requestFullscreen) await player.requestFullscreen();
        else if (player.webkitEnterFullscreen) player.webkitEnterFullscreen();
        else message.textContent = 'Use a tela cheia do player ou abra o vídeo pelo link abaixo.';
      } catch { message.textContent = 'Use a tela cheia do player ou abra o vídeo pelo link abaixo.'; }
    });
    poster.addEventListener('error', () => { poster.hidden = true; });
    select(0);
  }
  globalThis.LuandaVideos = {getItems, mount, stopAll};
})();
