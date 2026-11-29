/* Clis Gás e Água — interações do site */
(function () {
  'use strict';

  /* Horário geral (fuso de Vila Velha). Para mudar: [abre, fecha] em horas, por dia (0 = domingo). */
  var HORARIO = { 0: [8, 20], 1: [7, 22], 2: [7, 22], 3: [7, 22], 4: [7, 22], 5: [7, 22], 6: [7, 20] };

  var html = document.documentElement;
  var cab = document.querySelector('.cabecalho');

  /* ---------- cabeçalho com sombra ao rolar ---------- */
  function aoRolar() { cab.classList.toggle('rolou', window.scrollY > 8); }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  /* ---------- menu do celular ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu-movel');
  function fecharMenu() {
    html.classList.remove('menu-aberto');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menu');
  }
  menuBtn.addEventListener('click', function () {
    var abrir = !html.classList.contains('menu-aberto');
    html.classList.toggle('menu-aberto', abrir);
    menuBtn.setAttribute('aria-expanded', String(abrir));
    menuBtn.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  });
  menu.addEventListener('click', function (e) {
    if (e.target === menu || e.target.closest('a')) fecharMenu();
  });

  /* ---------- link ativo no menu ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var secoes = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window) {
    var obsNav = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('ativo', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secoes.forEach(function (s) { obsNav.observe(s); });
  }

  /* ---------- animação de entrada ---------- */
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var obs = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visivel'); obs.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (el) { obs.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('visivel'); });
  }

  /* ---------- aberto agora / dia de hoje ---------- */
  try {
    var partes = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var p = {}; partes.forEach(function (x) { p[x.type] = x.value; });
    var dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
    var hora = (parseInt(p.hour, 10) % 24) + parseInt(p.minute, 10) / 60;
    var h = HORARIO[dia];
    var aberto = h && hora >= h[0] && hora < h[1];
    document.querySelectorAll('[data-aberto]').forEach(function (el) {
      el.textContent = aberto ? 'Aberto agora' : 'Fechado agora';
      el.classList.toggle('sim', aberto);
    });
    document.querySelectorAll('[data-dias]').forEach(function (li) {
      if (li.getAttribute('data-dias').split(',').indexOf(String(dia)) > -1) li.classList.add('hoje');
    });
  } catch (e) { /* navegador sem suporte: mantém só o horário escrito */ }

  /* ---------- ano no rodapé ---------- */
  var ano = document.querySelector('[data-ano]');
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---------- WhatsApp flutuante: escolha entre os dois números ---------- */
  var zap = document.querySelector('[data-zap]');
  var zapBtn = zap.querySelector('[data-zap-btn]');
  function zapAbrir(abrir) {
    zap.classList.toggle('aberto', abrir);
    zapBtn.setAttribute('aria-expanded', String(abrir));
  }
  zapBtn.addEventListener('click', function (e) {
    e.preventDefault();
    zapAbrir(!zap.classList.contains('aberto'));
  });
  zap.querySelector('[data-zap-fechar]').addEventListener('click', function () { zapAbrir(false); zapBtn.focus(); });
  zap.querySelectorAll('.zap-op').forEach(function (a) { a.addEventListener('click', function () { zapAbrir(false); }); });
  document.addEventListener('click', function (e) { if (!zap.contains(e.target)) zapAbrir(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (zap.classList.contains('aberto')) { zapAbrir(false); zapBtn.focus(); }
    if (html.classList.contains('menu-aberto')) fecharMenu();
  });
})();
