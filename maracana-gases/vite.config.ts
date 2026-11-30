import { defineConfig, type Plugin } from 'vite';
import * as page from './src/render/page';
import { business } from './src/config/business';

/** robots.txt e sitemap.xml gerados a partir de business.seo.siteUrl */
const site = business.seo.siteUrl;
const robotsTxt = () =>
  [
    business.demo
      ? '# Versão de demonstração: a página tem <meta name="robots" content="noindex">.\n# O rastreamento fica liberado para os buscadores conseguirem ler essa instrução.'
      : '# Maracanã Gases',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${site}/sitemap.xml`,
    '',
  ].join('\n');
const sitemapXml = () =>
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site}/</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
  </url>
</urlset>
`;

function seoFiles(): Plugin {
  return {
    name: 'maracana-seo-files',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt() });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml() });
    },
    configureServer(server) {
      // Também no servidor de desenvolvimento, para testar
      server.middlewares.use((req, res, next) => {
        const url = (req as { url?: string }).url;
        const file =
          url === '/robots.txt'
            ? { type: 'text/plain', body: robotsTxt() }
            : url === '/sitemap.xml'
              ? { type: 'application/xml', body: sitemapXml() }
              : null;
        if (!file) return next();
        res.setHeader('Content-Type', `${file.type}; charset=utf-8`);
        res.end(file.body);
      });
    },
  };
}

/**
 * Gera o HTML da página a partir de src/config/business.ts.
 * No desenvolvimento recarrega o módulo a cada requisição, então
 * qualquer alteração nos dados aparece ao salvar.
 */
function prerender(): Plugin {
  return {
    name: 'maracana-prerender',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, ctx) {
        const mod: typeof page = ctx.server
          ? ((await ctx.server.ssrLoadModule('/src/render/page.ts')) as typeof page)
          : page;
        return html.replace('<!--app-head-->', mod.renderHead()).replace('<!--app-body-->', mod.renderBody());
      },
    },
    handleHotUpdate({ file, server }) {
      if (/\/src\/(config|components|render|lib)\//.test(file.replace(/\\/g, '/'))) {
        server.ws.send({ type: 'full-reload' });
        return [];
      }
    },
  };
}

export default defineConfig({
  plugins: [prerender(), seoFiles()],
  server: { port: 5580, strictPort: true },
  preview: { port: 5580, strictPort: true },
  build: { target: 'es2019', cssMinify: true },
});
