import { defineConfig, type Plugin } from 'vite';
import * as page from './src/render/page';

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
  plugins: [prerender()],
  server: { port: 5580, strictPort: true },
  preview: { port: 5580, strictPort: true },
  build: { target: 'es2019', cssMinify: true },
});
