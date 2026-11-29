import { business } from '../config/business';
import { esc } from '../lib/utils';
import { icon } from './icons';
import { SectionHead } from './SectionHead';

export const Differentials = (): string => {
  const photo = business.storePhoto;
  return `
<section class="section section--green" id="diferenciais" aria-labelledby="diferenciais-title">
  <div class="container diff-grid">
    <figure class="diff-photo reveal">
      <picture>
        <source media="(max-width: 720px)" srcset="${photo.srcSmall}" />
        <img src="${photo.src}" alt="${esc(photo.alt)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async" />
      </picture>
      <figcaption>${icon('pin')} ${esc(photo.caption)}</figcaption>
    </figure>

    <div class="diff-content">
      ${SectionHead({
        id: 'diferenciais-title',
        eyebrow: 'Diferenciais',
        title: 'Por que escolher a Maracanã Gases?',
        light: true,
        align: 'left',
      })}
      <ul class="diff-list">
        ${business.differentials
          .map(
            (d, i) => `
        <li class="diff-item reveal" style="--i:${i}">
          <span class="diff-icon">${icon(d.icon)}</span>
          <div>
            <h3>${esc(d.title)}</h3>
            <p>${esc(d.text)}</p>
          </div>
        </li>`,
          )
          .join('')}
      </ul>
    </div>
  </div>
</section>`;
};
