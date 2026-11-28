/* =================================================================
   COMPORTAMENTO — LIGEIRINHO GÁS E ÁGUA MINERAL
   Lê os dados de js/dados.js e cuida de links, mapa, horário,
   menu do celular, animações de entrada e do mascote corredor.
   ================================================================= */
(function () {
  'use strict';
  var C = window.CONFIG;
  document.documentElement.classList.add('js');
  if (!C) return;

  // ---- WhatsApp com mensagem pronta (data-wa="gas" | "agua" | "combo" | "geral") ----
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var msg = C.mensagens[a.getAttribute('data-wa')] || C.mensagens.geral;
    a.href = 'https://wa.me/' + C.whatsapp.numero + '?text=' + encodeURIComponent(msg);
  });
  document.querySelectorAll('[data-tel]').forEach(function (a) { a.href = 'tel:' + C.telefone.e164; });

  // ---- Google Maps ----
  var busca = encodeURIComponent(C.buscaMaps);
  document.querySelectorAll('[data-rota]').forEach(function (a) {
    a.href = 'https://www.google.com/maps/search/?api=1&query=' + busca;
  });
  var mapa = document.querySelector('[data-mapa] iframe');
  if (mapa) {
    var src = 'https://www.google.com/maps?q=' + busca + '&output=embed';
    var carregar = function () { if (mapa.getAttribute('src') !== src) mapa.setAttribute('src', src); };
    if ('IntersectionObserver' in window) {
      var ioMapa = new IntersectionObserver(function (e) {
        if (e[0].isIntersecting) { carregar(); ioMapa.disconnect(); }
      }, { rootMargin: '600px 0px' });
      ioMapa.observe(mapa);
    } else carregar();
  }

  // ---- Aberto agora / fechado (horário de Vitória) ----
  function paraMin(h) { var x = h.split(':'); return +x[0] * 60 + +x[1]; }
  function hora(h) { return h.replace(':00', 'h').replace(/^0/, ''); }
  function turno(d) { return C.horarios.filter(function (t) { return t.dias.indexOf(d) > -1; })[0]; }
  try {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: C.fusoHorario, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
    var dia = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[o.weekday];
    var min = parseInt(o.hour, 10) * 60 + parseInt(o.minute, 10);
    var hoje = turno(dia);
    var aberto = min >= paraMin(hoje.abre) && min < paraMin(hoje.fecha);
    var texto = aberto ? 'Aberto agora · até ' + hora(hoje.fecha)
      : min < paraMin(hoje.abre) ? 'Fechado · abre às ' + hora(hoje.abre)
      : 'Fechado · abre amanhã às ' + hora(turno((dia + 1) % 7).abre);
    document.querySelectorAll('[data-status]').forEach(function (el) {
      el.textContent = texto;
      el.classList.add(aberto ? 'is-aberto' : 'is-fechado');
    });
  } catch (e) { /* mantém o texto padrão */ }

  // ---- Menu do celular ----
  var burger = document.querySelector('.burger'), menu = document.getElementById('menu');
  function fecharMenu() {
    burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Abrir menu');
    menu.classList.remove('is-aberto');
  }
  burger.addEventListener('click', function () {
    if (burger.getAttribute('aria-expanded') === 'true') return fecharMenu();
    burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Fechar menu');
    menu.classList.add('is-aberto');
  });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', fecharMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharMenu(); });
  window.matchMedia('(min-width: 900px)').addEventListener('change', fecharMenu);

  // ---- Animações de entrada ao rolar ----
  var revelar = document.querySelectorAll('.revela');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visivel'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revelar.forEach(function (el) { io.observe(el); });
  } else revelar.forEach(function (el) { el.classList.add('is-visivel'); });

  // ---- Cabeçalho + mascote corredor ----
  var topo = document.getElementById('topo');
  var corredor = document.querySelector('.corredor');
  var semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ultimoY = window.scrollY, parado, agendado = false;

  function posicionar() {
    agendado = false;
    var y = window.scrollY;
    topo.classList.toggle('is-rolado', y > 8);
    if (!corredor) return;

    // Caminho: do canto esquerdo até antes do botão do WhatsApp
    var largura = window.innerWidth;
    var reserva = largura >= 900 ? 110 : 88;           // espaço do botão flutuante
    var trilha = Math.max(0, largura - corredor.offsetWidth - reserva - 8);
    var total = document.documentElement.scrollHeight - window.innerHeight;
    var prog = total > 0 ? Math.min(1, Math.max(0, y / total)) : 0;
    corredor.style.transform = 'translate3d(' + (8 + prog * trilha).toFixed(1) + 'px,0,0)';

    if (semMovimento || y === ultimoY) return;
    corredor.classList.toggle('is-volta', y < ultimoY);   // vira para o lado que está correndo
    corredor.classList.add('is-correndo');
    clearTimeout(parado);
    parado = setTimeout(function () { corredor.classList.remove('is-correndo'); }, 160);
    ultimoY = y;
  }
  function agendar() { if (!agendado) { agendado = true; requestAnimationFrame(posicionar); } }
  window.addEventListener('scroll', agendar, { passive: true });
  window.addEventListener('resize', agendar);
  posicionar();

  // ---- Ano no rodapé ----
  document.querySelectorAll('[data-ano]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
