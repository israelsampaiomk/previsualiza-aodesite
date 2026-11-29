import { business } from '../config/business';
import { esc } from '../lib/utils';
import { icon, whatsappIcon } from './icons';

/** Faixa "Revendedora Liquigás" com a imagem do entregador e o logotipo */
export const Liquigas = (): string => {
  const l = business.liquigas;
  return `
<section class="lqg" aria-labelledby="liquigas-title">
  <div class="container lqg-grid">
    <div class="lqg-media reveal">
      <img src="${l.image.src}" alt="${esc(l.image.alt)}" width="${l.image.width}" height="${l.image.height}" loading="lazy" decoding="async" />
    </div>
    <div class="lqg-copy">
      <p class="lqg-logo reveal"><img src="${l.logo.src}" alt="${esc(l.logo.alt)}" width="${l.logo.width}" height="${l.logo.height}" loading="lazy" decoding="async" /><span>Revendedora</span></p>
      <h2 id="liquigas-title" class="reveal" style="--i:1">${esc(l.title)}</h2>
      <p class="lqg-text reveal" style="--i:2">${esc(l.text)}</p>
      <ul class="lqg-points">
        ${l.points.map((pt, i) => `<li class="reveal" style="--i:${i + 3}">${icon('flame')}<span>${esc(pt)}</span></li>`).join('')}
      </ul>
      <a class="btn btn-yellow btn-lg reveal" style="--i:6" href="#unidades" data-open-picker>${whatsappIcon()} Fazer meu pedido</a>
    </div>
  </div>
</section>`;
};
