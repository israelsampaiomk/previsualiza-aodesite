import { business } from '../config/business';
import { esc, ext } from '../lib/utils';
import { icon } from './icons';

export const Footer = (): string => `
<footer class="site-footer" id="contato" aria-labelledby="rodape-title">
  <h2 class="sr-only" id="rodape-title">Contato e informações</h2>
  <div class="container footer-grid">
    <div class="footer-brand">
      <img src="${business.logo.src}" alt="${esc(business.logo.alt)}" width="76" height="76" loading="lazy" />
      <p class="footer-name">${esc(business.name)}</p>
      <p class="footer-tag">${esc(business.tagline)}</p>
      <p class="footer-about">Gás e água com atendimento próximo em ${esc(business.region)}.</p>
      <ul class="footer-social">
        ${business.social
          .map(
            (s) =>
              `<li><a href="${s.url}" ${ext} aria-label="${esc(s.label)} (${esc(s.handle)})">${icon(s.icon)}</a></li>`,
          )
          .join('')}
      </ul>
    </div>

    <nav class="footer-nav" aria-label="Rodapé">
      <h3>Navegação</h3>
      <ul>
        <li><a href="#inicio">Início</a></li>
        ${business.nav
          .filter((n) => n.href !== '#contato')
          .map((n) => `<li><a href="${n.href}">${esc(n.label)}</a></li>`)
          .join('')}
      </ul>
    </nav>

    <div class="footer-units">
      <h3>Unidades</h3>
      <ul>
        ${business.units
          .map(
            (u) => `
        <li>
          <strong>${esc(u.name)}</strong>
          <span>${esc(u.street)}, ${esc(u.neighborhood)}, ${esc(u.city)} — ${esc(u.state)}</span>
          <span class="footer-phones">${u.phones.map((p) => `<a href="tel:${p.tel}">${esc(p.display)}</a>`).join('')}</span>
        </li>`,
          )
          .join('')}
      </ul>
    </div>
  </div>

  <div class="container footer-bottom">
    <p>© ${new Date().getFullYear()} ${esc(business.name)}. Todos os direitos reservados.</p>
    <p>${esc(business.name)} é revendedora Liquigás. A marca Liquigás pertence à sua titular.</p>
    ${business.demo ? '<p class="footer-demo">Versão de demonstração — conteúdo em revisão.</p>' : ''}
  </div>
</footer>`;
