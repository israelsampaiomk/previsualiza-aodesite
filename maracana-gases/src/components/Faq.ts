import { business, type FaqLink } from '../config/business';
import { esc, ext, mapsLink, whatsappLink } from '../lib/utils';
import { icon, whatsappIcon } from './icons';
import { SectionHead } from './SectionHead';

const unitById = (id: string) => {
  const unit = business.units.find((u) => u.id === id);
  if (!unit) throw new Error(`FAQ: unidade "${id}" não existe em business.units`);
  return unit;
};

const renderLink = (l: FaqLink): string => {
  switch (l.kind) {
    case 'whatsapp':
      return `<a class="faq-link faq-link--wa" href="${esc(whatsappLink(unitById(l.unit)))}" ${ext}>${whatsappIcon()}${esc(l.label)}</a>`;
    case 'map':
      return `<a class="faq-link" href="${esc(mapsLink(unitById(l.unit)))}" ${ext}>${icon('pin')}${esc(l.label)}</a>`;
    case 'picker': {
      const product = l.product ? business.products.find((p) => p.orderLabel === l.product) : undefined;
      const data = product ? ` data-product="${esc(product.orderLabel)}" data-product-name="${esc(product.name)}"` : '';
      return `<a class="faq-link faq-link--wa" href="#unidades" data-open-picker${data}>${whatsappIcon()}${esc(l.label)}</a>`;
    }
    case 'anchor':
      return `<a class="faq-link" href="${l.href}">${icon('arrow')}${esc(l.label)}</a>`;
  }
};

/** Perguntas frequentes — conteúdo também publicado como FAQPage no JSON-LD */
export const Faq = (): string => `
<section class="section section--white" id="perguntas" aria-labelledby="perguntas-title">
  <div class="container faq-wrap">
    ${SectionHead({
      id: 'perguntas-title',
      eyebrow: 'Dúvidas',
      title: 'Perguntas frequentes',
      lead: 'Como fazer o pedido, o que a Maracanã Gases vende e onde ficam as unidades em Cariacica e Vila Velha.',
    })}
    <div class="faq-list">
      ${business.faq
        .map(
          (f, i) => `
      <details class="faq-item reveal" style="--i:${Math.min(i, 4)}" id="pergunta-${f.id}"${i === 0 ? ' open' : ''}>
        <summary>
          <h3>${esc(f.question)}</h3>
          <span class="faq-toggle" aria-hidden="true"></span>
        </summary>
        <div class="faq-answer">
          ${f.answer.map((a) => `<p>${esc(a)}</p>`).join('')}
          ${f.links?.length ? `<p class="faq-links">${f.links.map(renderLink).join('')}</p>` : ''}
        </div>
      </details>`,
        )
        .join('')}
    </div>
  </div>
</section>`;
