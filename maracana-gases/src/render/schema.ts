/**
 * Dados estruturados Schema.org (JSON-LD).
 *
 * Tudo vem de src/config/business.ts. Regras:
 * - Só entram dados confirmados: telefones com `confirmed: false` e
 *   horários não confirmados ficam de fora.
 * - Sem coordenadas, avaliações, preços ou áreas de entrega.
 */
import { business, type Unit } from '../config/business';
import { mapsLink } from '../lib/utils';

const site = business.seo.siteUrl;
const pageUrl = `${site}/`;
const abs = (path: string) => `${site}${path}`;

const ids = {
  website: `${site}/#website`,
  webpage: `${pageUrl}#webpage`,
  organization: `${site}/#organizacao`,
  faq: `${pageUrl}#perguntas`,
  unit: (u: Unit) => `${pageUrl}#unidade-${u.id}`,
};

/** Telefones confirmados, separando WhatsApp de telefone comum */
const confirmedPhones = (u: Unit) =>
  u.phones
    .filter((p) => p.confirmed !== false)
    .map((p) => ({ ...p, isWhatsApp: p.tel.replace(/\D/g, '') === u.whatsapp }));

const dayMap: Record<string, string[]> = {
  'Segunda a sexta': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  Sábado: ['Saturday'],
  Domingo: ['Sunday'],
};

const unitNode = (u: Unit) => {
  const phones = confirmedPhones(u);
  const node: Record<string, unknown> = {
    '@type': 'LocalBusiness',
    '@id': ids.unit(u),
    name: u.name,
    description: `Unidade ${u.shortName} da ${business.name}, revendedora Liquigás em ${u.neighborhood}, ${u.city} — ${u.state}. Gás GLP e água mineral com pedidos pelo WhatsApp.`,
    url: ids.unit(u),
    image: abs(business.logo.src),
    logo: abs(business.logo.src),
    telephone: phones[0]?.tel,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${u.street}, ${u.neighborhood}`,
      addressLocality: u.city,
      addressRegion: u.state,
      addressCountry: 'BR',
    },
    hasMap: mapsLink(u),
    contactPoint: phones.map((p) => ({
      '@type': 'ContactPoint',
      telephone: p.tel,
      contactType: p.isWhatsApp ? 'WhatsApp para pedidos' : 'Telefone',
      availableLanguage: 'Portuguese',
    })),
    parentOrganization: { '@id': ids.organization },
  };
  if (u.instagram) node.sameAs = [u.instagram];
  if (u.hours?.confirmed) {
    node.openingHoursSpecification = u.hours.items.map((h) => {
      const [opens, closes] = h.time.replace(/h/g, ':00').split(' às ');
      return {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: dayMap[h.days] ?? h.days,
        opens: opens.padStart(5, '0'),
        closes: closes.padStart(5, '0'),
      };
    });
  }
  // Foto real só existe da unidade Maracanã (fachada)
  if (u.id === 'maracana') node.image = [abs(business.storePhoto.src), abs(business.logo.src)];
  return node;
};

export const schemaGraph = () => {
  const products = business.products.filter((p) => p.confirmed);
  const faq = business.faq;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ids.organization,
        name: business.name,
        url: pageUrl,
        description: business.description,
        slogan: business.tagline,
        logo: { '@type': 'ImageObject', url: abs(business.logo.src) },
        image: abs(business.storePhoto.src),
        sameAs: business.social.map((s) => s.url),
        subOrganization: business.units.map((u) => ({ '@id': ids.unit(u) })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Produtos',
          itemListElement: products.map((p) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: p.name,
              description: p.description,
              ...(p.image ? { image: abs(p.image.src) } : {}),
              ...(p.id.startsWith('botijao') ? { brand: { '@type': 'Brand', name: 'Liquigás' } } : {}),
            },
          })),
        },
      },
      ...business.units.map(unitNode),
      {
        '@type': 'WebSite',
        '@id': ids.website,
        url: pageUrl,
        name: business.name,
        inLanguage: 'pt-BR',
        publisher: { '@id': ids.organization },
      },
      {
        '@type': 'WebPage',
        '@id': ids.webpage,
        url: pageUrl,
        name: business.seo.title,
        description: business.seo.description,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': ids.website },
        about: { '@id': ids.organization },
        primaryImageOfPage: { '@type': 'ImageObject', url: abs(business.seo.ogImage.src) },
      },
      {
        '@type': 'FAQPage',
        '@id': ids.faq,
        isPartOf: { '@id': ids.webpage },
        inLanguage: 'pt-BR',
        mainEntity: faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer.join(' ') },
        })),
      },
    ],
  };
};

/** JSON pronto para o <script type="application/ld+json"> (com "<" escapado) */
export const schemaScript = (): string =>
  `<script type="application/ld+json">${JSON.stringify(schemaGraph()).replace(/</g, '\\u003c')}</script>`;
