import { business } from '../config/business';
import { esc } from '../lib/utils';
import { icon, whatsappIcon } from './icons';
import { productArt } from './illustrations';
import { SectionHead } from './SectionHead';

export const Products = (): string => {
  const products = business.products.filter((p) => p.confirmed);
  return `
<section class="section section--cream" id="produtos" aria-labelledby="produtos-title">
  <div class="container">
    ${SectionHead({
      id: 'produtos-title',
      eyebrow: 'O que oferecemos',
      title: 'Nossos produtos',
      lead: 'Gás de cozinha, gás P45 e água mineral em Cariacica e Vila Velha. Escolha o produto e a unidade: a conversa no WhatsApp já começa com o seu pedido.',
    })}
    <div class="product-grid">
      ${products
        .map(
          (p, i) => `
      <article class="product-card reveal" style="--i:${i}" aria-labelledby="produto-${p.id}">
        <div class="product-art${p.image ? ' product-art--photo' : ''}">
          ${
            p.image
              ? `<img src="${p.image.src}" alt="${esc(p.image.alt)}" width="${p.image.width}" height="${p.image.height}" loading="lazy" decoding="async" />`
              : productArt(p.illustration)
          }
          ${'tag' in p && p.tag ? `<span class="product-tag">${esc(p.tag)}</span>` : ''}
        </div>
        <div class="product-body">
          <h3 id="produto-${p.id}">${esc(p.name)}</h3>
          <p>${esc(p.description)}</p>
          <a class="btn btn-wa" href="#unidades" data-open-picker data-product="${esc(p.orderLabel)}" data-product-name="${esc(p.name)}">
            ${whatsappIcon()} Pedir pelo WhatsApp
          </a>
        </div>
      </article>`,
        )
        .join('')}
    </div>
    <p class="product-note reveal">
      ${icon('chat')}
      <span>Procura outro produto? <a href="#unidades" data-open-picker>Pergunte à unidade pelo WhatsApp</a>.</span>
    </p>
  </div>
</section>`;
};
