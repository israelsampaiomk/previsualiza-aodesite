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

const kebab = (s: string) => s.replace(/([a-z])([A-Z0-9])/g, '$1-$2').toLowerCase();

export const renderHead = (): string => {
  const { seo, colors } = business;
  const vars = Object.entries(colors)
    .map(([k, v]) => `--c-${kebab(k)}:${v}`)
    .join(';');
  return `
    <title>${esc(seo.title)}</title>
    <meta name="description" content="${esc(seo.description)}" />
    ${business.demo ? '<meta name="robots" content="noindex, nofollow" />' : ''}
    <meta name="theme-color" content="${colors.green800}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:title" content="${esc(seo.title)}" />
    <meta property="og:description" content="${esc(seo.description)}" />
    <meta property="og:image" content="${seo.ogImage}" />
    <link rel="icon" type="image/png" sizes="64x64" href="/img/favicon-64.png" />
    <link rel="apple-touch-icon" href="/img/apple-touch-icon.png" />
    <link rel="preload" as="image" href="${business.hero.image.srcSmall}" media="(max-width: 720px)" />
    <link rel="preload" as="image" href="${business.hero.image.src}" media="(min-width: 721px)" />
    <style>:root{${vars}}</style>`;
};

export const renderBody = (): string => `
${Header()}
<main id="conteudo">
  ${Hero()}
  ${Products()}
  ${Liquigas()}
  ${Units()}
  ${Differentials()}
  ${Social()}
</main>
${Footer()}
${WhatsAppPicker()}`;
