import { business } from '../config/business';
import { esc } from '../lib/utils';
import { icon } from './icons';

export const Hero = (): string => {
  const { hero } = business;
  return `
<section class="hero" id="inicio" aria-labelledby="hero-title">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow eyebrow--light">${esc(hero.eyebrow)}</p>
      <h1 id="hero-title">
        <span class="hero-lead">${esc(hero.titleLead)}</span>
        <span class="hero-rest">${esc(hero.titleRest)}</span>
      </h1>
      <p class="hero-sub">${esc(hero.subtitle)}</p>
      <div class="hero-actions">
        <a class="btn btn-yellow btn-lg" href="#unidades">Encontrar uma unidade ${icon('arrowDown')}</a>
        <a class="btn btn-outline-light btn-lg" href="#produtos">Conhecer nossos produtos</a>
      </div>
      <ul class="hero-units" aria-label="Nossas unidades">
        ${business.units
          .map(
            (u) =>
              `<li><a href="#unidade-${u.id}">${icon('pin')}<span><strong>${esc(u.shortName)}</strong> ${esc(u.city)}</span></a></li>`,
          )
          .join('')}
      </ul>
    </div>

    <div class="hero-media">
      <div class="hero-frame">
        <picture>
          <source media="(max-width: 720px)" srcset="${hero.image.srcSmall}" />
          <img src="${hero.image.src}" alt="${esc(hero.image.alt)}" width="${hero.image.width}" height="${hero.image.height}" fetchpriority="high" decoding="async" />
        </picture>
      </div>
      <p class="hero-badge"><img src="${business.liquigas.logo.src}" alt="${esc(business.liquigas.logo.alt)}" width="${business.liquigas.logo.width}" height="${business.liquigas.logo.height}" decoding="async" /><span>Somos<strong>revendedora</strong></span></p>
    </div>
  </div>
  <svg class="hero-curve" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 80V40C240 0 480 0 720 22s480 46 720 6v52z"/></svg>
</section>`;
};
