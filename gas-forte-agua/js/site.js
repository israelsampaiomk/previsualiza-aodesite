// Gás Forte e Água — interações leves
(function () {
  document.documentElement.classList.add('js');
  var topo = document.getElementById('topo');
  var hamb = document.getElementById('hamb');
  var menu = document.getElementById('menu');
  var zap = document.querySelector('.zap');
  var hero = document.getElementById('inicio');

  // Cabeçalho compacto ao rolar
  function aoRolar() { topo.classList.toggle('rolou', window.scrollY > 20); }
  aoRolar();
  window.addEventListener('scroll', aoRolar, { passive: true });

  // Menu do celular
  function fecharMenu() {
    menu.classList.remove('aberto');
    hamb.setAttribute('aria-expanded', 'false');
    hamb.setAttribute('aria-label', 'Abrir menu');
  }
  hamb.addEventListener('click', function () {
    var abrir = !menu.classList.contains('aberto');
    menu.classList.toggle('aberto', abrir);
    hamb.setAttribute('aria-expanded', String(abrir));
    hamb.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) fecharMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharMenu(); });
  document.addEventListener('click', function (e) {
    if (menu.classList.contains('aberto') && !e.target.closest('#topo')) fecharMenu();
  });

  if ('IntersectionObserver' in window) {
    // Entrada suave das seções
    var io = new IntersectionObserver(function (itens) {
      itens.forEach(function (it) {
        if (it.isIntersecting) { it.target.classList.add('vis'); io.unobserve(it.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.rv').forEach(function (el, i) {
      var irmaos = el.parentElement.querySelectorAll(':scope > .rv');
      var pos = Array.prototype.indexOf.call(irmaos, el);
      if (pos > 0) el.style.transitionDelay = Math.min(pos * 90, 360) + 'ms';
      io.observe(el);
    });

    // Botão flutuante: some enquanto a primeira dobra (que já tem botões) está na tela
    new IntersectionObserver(function (e) {
      zap.classList.toggle('oculto', e[0].isIntersecting);
    }, { threshold: 0.35 }).observe(hero);

    // Menu: destaca a seção atual
    var links = {};
    menu.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var secs = new IntersectionObserver(function (itens) {
      itens.forEach(function (it) {
        var a = links[it.target.id];
        if (a) a.classList.toggle('ativo', it.isIntersecting);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) secs.observe(s); });

    // Mapa carregado só quando chega perto (página mais leve)
    var mapa = document.getElementById('mapa');
    new IntersectionObserver(function (e, obs) {
      if (!e[0].isIntersecting) return;
      obs.disconnect();
      var f = document.createElement('iframe');
      f.src = mapa.dataset.src;
      f.title = 'Mapa: Av. Vitória Régia, 953, Jardim Colorado, Vila Velha – ES';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.addEventListener('load', function () { var c = mapa.querySelector('.local__carregando'); if (c) c.remove(); });
      mapa.appendChild(f);
    }, { rootMargin: '300px' }).observe(mapa);
  } else {
    document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('vis'); });
  }

  // Destaca o dia de hoje na tabela de horários
  var hoje = String(new Date().getDay());
  document.querySelectorAll('#horarios [data-dias]').forEach(function (l) {
    if (l.dataset.dias.split(',').indexOf(hoje) > -1) l.classList.add('hoje');
  });

  // Bairros: no celular mostra os primeiros e um botão para ver todos
  var lista = document.getElementById('bairros-lista'), mais = document.getElementById('bairros-mais');
  if (lista && mais) {
    var txt = mais.textContent;
    mais.addEventListener('click', function () {
      var aberta = lista.classList.toggle('aberta');
      mais.setAttribute('aria-expanded', String(aberta));
      mais.textContent = aberta ? 'Mostrar menos' : txt;
      if (!aberta) document.getElementById('bairros').scrollIntoView();
    });
  }

  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
