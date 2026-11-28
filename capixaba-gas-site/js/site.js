/* =================================================================
   COMPORTAMENTO — CAPIXABA GÁS
   Lê os dados de js/dados.js e preenche links, mapa e horários.
   ================================================================= */
(function () {
  'use strict';
  var C = window.CONFIG;
  if (!C) return;

  // ---- Links de WhatsApp (data-wa="gas" | "agua" | "geral") ----
  function linkWhats(chave) {
    var msg = C.mensagens[chave] || C.mensagens.geral;
    return 'https://wa.me/' + C.whatsapp.numero + '?text=' + encodeURIComponent(msg);
  }
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = linkWhats(a.getAttribute('data-wa'));
  });

  // ---- Telefone (somente ligação) ----
  document.querySelectorAll('[data-tel]').forEach(function (a) {
    a.href = 'tel:' + C.telefone.e164;
  });
  document.querySelectorAll('[data-bind="whatsapp"]').forEach(function (el) { el.textContent = C.whatsapp.exibicao; });
  document.querySelectorAll('[data-bind="telefone"]').forEach(function (el) { el.textContent = C.telefone.exibicao; });

  // ---- Mapa e rota ----
  var busca = encodeURIComponent(C.buscaMaps);
  document.querySelectorAll('[data-rota]').forEach(function (a) {
    a.href = 'https://www.google.com/maps/dir/?api=1&destination=' + busca;
  });
  var mapa = document.querySelector('[data-mapa] iframe');
  if (mapa) {
    var src = 'https://www.google.com/maps?q=' + busca + '&output=embed';
    var carregar = function () { if (mapa.getAttribute('src') !== src) mapa.setAttribute('src', src); };
    // Só carrega o mapa quando ele estiver perto da tela (página mais leve)
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (e) {
        if (e[0].isIntersecting) { carregar(); io.disconnect(); }
      }, { rootMargin: '600px 0px' });
      io.observe(mapa);
    } else carregar();
  }

  // ---- Aberto agora / fechado (horário de Vitória) ----
  function agoraEmVitoria() {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: C.fusoHorario, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
    var dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { dia: dias[o.weekday], min: parseInt(o.hour, 10) * 60 + parseInt(o.minute, 10) };
  }
  function paraMin(h) { var x = h.split(':'); return +x[0] * 60 + +x[1]; }
  function hora(h) { return h.replace(':00', 'h').replace(/^0/, ''); }
  function turnoDoDia(d) {
    var H = C.horarios;
    return H.semana.dias.indexOf(d) > -1 ? H.semana : H.domingo;
  }
  try {
    var t = agoraEmVitoria(), hoje = turnoDoDia(t.dia);
    var aberto = t.min >= paraMin(hoje.abre) && t.min < paraMin(hoje.fecha);
    var texto;
    if (aberto) texto = 'Aberto agora · até ' + hora(hoje.fecha);
    else if (t.min < paraMin(hoje.abre)) texto = 'Fechado · abre às ' + hora(hoje.abre);
    else texto = 'Fechado · abre amanhã às ' + hora(turnoDoDia((t.dia + 1) % 7).abre);
    document.querySelectorAll('[data-status]').forEach(function (el) {
      el.textContent = texto;
      el.classList.add(aberto ? 'is-aberto' : 'is-fechado');
    });
  } catch (e) { /* mantém o texto padrão */ }

  // ---- Menu do celular ----
  var burger = document.querySelector('.burger'), menu = document.getElementById('menu');
  function fecharMenu() {
    burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Abrir menu');
    menu.classList.remove('is-aberto'); document.body.classList.remove('menu-aberto');
  }
  burger.addEventListener('click', function () {
    var abrir = burger.getAttribute('aria-expanded') !== 'true';
    if (!abrir) return fecharMenu();
    burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Fechar menu');
    menu.classList.add('is-aberto'); document.body.classList.add('menu-aberto');
  });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', fecharMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharMenu(); });
  window.matchMedia('(min-width: 900px)').addEventListener('change', fecharMenu);

  // ---- Cabeçalho com borda ao rolar ----
  var topo = document.getElementById('topo');
  var marcarTopo = function () { topo.classList.toggle('is-rolado', window.scrollY > 8); };
  window.addEventListener('scroll', marcarTopo, { passive: true }); marcarTopo();

  // ---- WhatsApp fixo: aparece depois que o botão da primeira dobra sai da tela ----
  var fixo = document.querySelector('[data-fixo]'), cta = document.getElementById('hero-cta');
  if (fixo && cta && 'IntersectionObserver' in window) {
    fixo.classList.add('is-oculto');
    new IntersectionObserver(function (e) {
      fixo.classList.toggle('is-oculto', e[0].isIntersecting || e[0].boundingClientRect.top > 0);
    }).observe(cta);
  }

  // ---- Pedido rápido: monta a mensagem e abre o WhatsApp ----
  var form = document.getElementById('form-pedido');
  if (form) {
    // Sugestões do campo "Bairro" vêm da lista da seção #bairros (uma fonte só)
    var lista = document.getElementById('lista-bairros');
    document.querySelectorAll('[data-bairros] li').forEach(function (li) {
      var o = document.createElement('option'); o.value = li.textContent.trim(); lista.appendChild(o);
    });
    var bairro = form.querySelector('#f-bairro'), erro = form.querySelector('#f-bairro-erro');
    bairro.addEventListener('input', function () {
      if (bairro.value.trim()) { bairro.removeAttribute('aria-invalid'); erro.hidden = true; }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var produto = (form.querySelector('input[name="produto"]:checked') || {}).value || 'Gás Supergasbras';
      var b = bairro.value.trim(), obs = form.querySelector('#f-obs').value.trim();
      if (!b) { bairro.setAttribute('aria-invalid', 'true'); erro.hidden = false; bairro.focus(); return; }
      var msg = C.pedidoRapido + '\n\nProduto: ' + produto + '\nBairro: ' + b + (obs ? '\nInformações: ' + obs : '');
      var url = 'https://wa.me/' + C.whatsapp.numero + '?text=' + encodeURIComponent(msg);
      // (sem 'noopener' na chamada: com ele o navegador devolve null e não dá para detectar bloqueio)
      var janela = window.open(url, '_blank');
      if (janela) janela.opener = null;
      else window.location.href = url;   // bloqueador de pop-up: abre na mesma aba
    });
  }

  // ---- Ano no rodapé ----
  document.querySelectorAll('[data-ano]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
