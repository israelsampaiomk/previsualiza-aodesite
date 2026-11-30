import { business, type Unit } from '../config/business';
import { esc, ext, mapsLink, whatsappLink } from '../lib/utils';
import { icon, whatsappIcon } from './icons';
import { SectionHead } from './SectionHead';

/** Parte do nome depois do travessão: "Maracanã Gases — Cariacica" → "Cariacica" */
const splitName = (name: string): [string, string] => {
  const [brand, place] = name.split(' — ');
  return place ? [brand, place] : ['', name];
};

export const UnitCard = (unit: Unit, index: number): string => {
  const [brand, place] = splitName(unit.name);
  const hours = unit.hours?.confirmed ? unit.hours.items : null;
  return `
<article class="unit-card reveal" style="--i:${index}" id="unidade-${unit.id}" aria-labelledby="unidade-${unit.id}-titulo">
  <div class="unit-top">
    <span class="unit-pin">${icon('pin')}</span>
    <span class="unit-tag">${esc(unit.city)}</span>
    <span class="unit-num" aria-hidden="true">0${index + 1}</span>
  </div>
  <h3 class="unit-title" id="unidade-${unit.id}-titulo">
    ${brand ? `<span class="unit-brand">${esc(brand)} —</span>` : ''}
    <span class="unit-place">${esc(place)}</span>
  </h3>
  <p class="unit-area">${esc(unit.neighborhood)} · ${esc(unit.city)} — ${esc(unit.state)}</p>

  <dl class="unit-info">
    <div>
      <dt>${icon('pin')}<span class="sr-only">Endereço</span></dt>
      <dd>
        <address>${esc(unit.street)}<br />${esc(unit.neighborhood)}, ${esc(unit.city)} — ${esc(unit.state)}</address>
        <a class="unit-map" href="${mapsLink(unit)}" ${ext} aria-label="Ver a unidade ${esc(unit.shortName)} no mapa (abre em nova aba)">Ver no mapa ${icon('external')}</a>
      </dd>
    </div>
    <div>
      <dt>${icon('phone')}<span class="sr-only">Telefones</span></dt>
      <dd class="unit-phones">
        ${unit.phones.map((p) => `<a href="tel:${p.tel}">${esc(p.display)}</a>`).join('')}
      </dd>
    </div>
    ${
      hours
        ? `<div><dt>${icon('clock')}<span class="sr-only">Horário</span></dt><dd>${hours
            .map((h) => `${esc(h.days)}: <strong>${esc(h.time)}</strong>`)
            .join('<br />')}</dd></div>`
        : ''
    }
    ${
      unit.instagram
        ? `<div><dt>${icon('instagram')}<span class="sr-only">Instagram</span></dt><dd><a href="${unit.instagram}" ${ext}>@${esc(
            unit.instagram.split('instagram.com/')[1].replace(/\/$/, ''),
          )}</a></dd></div>`
        : ''
    }
  </dl>

  <a class="btn btn-wa btn-block unit-cta" href="${esc(whatsappLink(unit))}" ${ext}
     aria-label="Pedir pelo WhatsApp na unidade ${esc(unit.shortName)}">
    ${whatsappIcon()} Pedir pelo WhatsApp
  </a>
</article>`;
};

export const Units = (): string => `
<section class="section section--white" id="unidades" aria-labelledby="unidades-title">
  <div class="container">
    ${SectionHead({
      id: 'unidades-title',
      eyebrow: 'Nossas unidades',
      title: 'Encontre a unidade mais próxima de você',
      lead: 'São três revendas de gás: no bairro Maracanã, em Cariacica, e na Praia das Gaivotas e no Aribiri, em Vila Velha. Cada unidade atende pelo seu próprio WhatsApp.',
    })}
    <div class="unit-grid">
      ${business.units.map((u, i) => UnitCard(u, i)).join('')}
    </div>
  </div>
</section>`;
