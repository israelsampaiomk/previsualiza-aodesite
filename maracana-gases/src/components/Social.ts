import { business } from '../config/business';
import { esc, ext } from '../lib/utils';
import { icon, whatsappIcon } from './icons';

/** Faixa de chamada para o pedido + redes sociais */
export const Social = (): string => `
<section class="section section--cream section--tight" aria-labelledby="redes-title">
  <div class="container">
    <div class="cta-band reveal">
      <div>
        <h2 class="cta-title">Pronto para fazer seu pedido?</h2>
        <p>Escolha a unidade e fale direto com a equipe pelo WhatsApp.</p>
      </div>
      <a class="btn btn-wa btn-lg" href="#unidades" data-open-picker>${whatsappIcon()} Escolher unidade</a>
    </div>

    <div class="social-wrap">
      <header class="social-head reveal">
        <p class="eyebrow">Redes sociais</p>
        <h2 id="redes-title">Acompanhe a Maracanã Gases</h2>
      </header>
      <ul class="social-grid">
        ${business.social
          .map(
            (s, i) => `
        <li class="reveal" style="--i:${i}">
          <a class="social-card social-card--${s.icon}" href="${s.url}" ${ext}>
            <span class="social-icon">${icon(s.icon)}</span>
            <span class="social-text"><strong>${esc(s.label)}</strong><small>${esc(s.handle)}</small></span>
            ${icon('external', 'icon social-arrow')}
          </a>
        </li>`,
          )
          .join('')}
      </ul>
    </div>
  </div>
</section>`;
