/**
 * Monta o HTML final da página a partir do arquivo de configuração.
 * Roda no build (e no servidor de desenvolvimento), então o site
 * publicado é HTML estático: rápido e legível pelos buscadores.
 */
import { business } from '../config/business';
import { esc } from '../lib/utils';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Products } from '../components/Products';
import { Units } from '../components/Units';
import { Liquigas } from '../components/Liquigas';
import { Differentials } from '../components/Differentials';
import { Social } from '../components/Social';
import { Footer } from '../components/Footer';
import { WhatsAppPicker } from '../components/WhatsAppPicker';
import { Faq } from '../components/Faq';
import { schemaScript } from './schema';

const kebab = (s: string) => s.replace(/([a-z])([A-Z0-9])/g, '$1-$2').toLowerCase();

export const renderHead = (): string => {
  const { seo, colors } = business;
  const pageUrl = `${seo.siteUrl}/`;
  const ogImage = `${seo.siteUrl}${seo.ogImage.src}`;
  const vars = Object.entries(colors)
    .map(([k, v]) => `--c-${kebab(k)}:${v}`)
    .join(';');
  return `
    <title>${esc(seo.title)}</title>
    <meta name="description" content="${esc(seo.description)}" />
    ${
      business.demo
        ? '<!-- Versão de demonstração: fora do Google até a aprovação (mude demo: false em business.ts) --><meta name="robots" content="noindex, nofollow" />'
        : '<meta name="robots" content="index, follow, max-image-preview:large" />'
    }
    <link rel="canonical" href="${pageUrl}" />
    <meta name="application-name" content="${esc(business.name)}" />
    <meta name="apple-mobile-web-app-title" content="${esc(business.name)}" />
    <meta name="theme-color" content="${colors.green800}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="${esc(business.name)}" />
    <meta property="og:url" content="${pageUrl}" />
    <meta property="og:title" content="${esc(seo.title)}" />
    <meta property="og:description" content="${esc(seo.description)}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="${seo.ogImage.width}" />
    <meta property="og:image:height" content="${seo.ogImage.height}" />
    <meta property="og:image:alt" content="${esc(seo.ogImageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(seo.title)}" />
    <meta name="twitter:description" content="${esc(seo.description)}" />
    <meta name="twitter:image" content="${ogImage}" />
    <link rel="icon" type="image/png" sizes="64x64" href="/img/favicon-64.png" />
    <link rel="apple-touch-icon" href="/img/apple-touch-icon.png" />
    <link rel="preload" as="image" href="${business.hero.image.srcSmall}" media="(max-width: 720px)" />
    <link rel="preload" as="image" href="${business.hero.image.src}" media="(min-width: 721px)" />
    <style>:root{${vars}}</style>
    ${schemaScript()}`;
};

export const renderBody = (): string => `
${Header()}
<main id="conteudo">
  ${Hero()}
  ${Products()}
  ${Liquigas()}
  ${Units()}
  ${Differentials()}
  ${Faq()}
  ${Social()}
</main>
${Footer()}
${WhatsAppPicker()}`;
