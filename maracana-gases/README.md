# Maracanã Gases — site oficial

Site de uma página da **Maracanã Gases** (revendedora Liquigás), com três unidades em Cariacica e Vila Velha (ES) e pedidos pelo WhatsApp de cada unidade.

> O domínio oficial é informado **na hora do build** (variável `SITE_URL`). Não é preciso editar código para trocar de endereço ou de hospedagem. Veja "Domínio e indexação".

## Tecnologias

- **Vite 6 + TypeScript.** Os componentes geram o HTML **no build**, então o site publicado é HTML estático: carrega rápido e o Google consegue ler.
- CSS próprio, sem framework. JavaScript mínimo (~1,5 kB comprimido) só para o menu, a janela do WhatsApp e as animações.
- Fontes Montserrat (títulos, parecida com a do logotipo) e Inter (textos), via Google Fonts.
- Imagens em WebP otimizado, com versões menores para o celular.

## Onde mudar cada coisa

| O quê | Arquivo |
|---|---|
| Nome, cores, textos, produtos, unidades, endereços, telefones, WhatsApps, mensagens, redes sociais, horários | `src/config/business.ts` |
| Componentes (cabeçalho, primeira dobra, produtos, unidades…) | `src/components/*.ts` |
| Estilos | `src/styles/main.css` |
| Interações (menu, janela do WhatsApp, animações) | `src/main.ts` |
| Imagens | `public/img/` |
| Faixa "Revendedora Liquigás" (texto, logotipo, imagem) | `liquigas` em `src/config/business.ts` e `src/components/Liquigas.ts` |

Itens com `confirmed: false` no arquivo de configuração **não aparecem** no site até serem confirmados. Telefones com `confirmed: false` aparecem no card, mas ficam fora dos dados estruturados.

## SEO, AEO e GEO

| O quê | Onde |
|---|---|
| Title, description, imagem de compartilhamento, endereço do site | `seo` em `src/config/business.ts` |
| Meta tags (canonical, robots, Open Graph, Twitter) | `renderHead()` em `src/render/page.ts` |
| Dados estruturados Schema.org (JSON-LD): Organization, 3 LocalBusiness, WebSite, WebPage, FAQPage | `src/render/schema.ts` (gerado a partir de `business.ts`) |
| Perguntas frequentes (seção "Dúvidas" + FAQPage) | `faq` em `src/config/business.ts` |
| `robots.txt` e `sitemap.xml` | gerados no build pelo `vite.config.ts` |

## Domínio e indexação

Duas variáveis de build controlam o endereço e a indexação. Canonical, Open Graph, `sitemap.xml`, `robots.txt` e JSON-LD usam esse endereço automaticamente.

| Variável | Exemplo | Padrão (sem a variável) |
|---|---|---|
| `SITE_URL` | `https://www.seudominio.com.br` (sem barra no final) | endereço atual, `https://maracana-gases.vercel.app` |
| `SITE_INDEXING` | `true` ou `false` | `true` quando há `SITE_URL`; `false` no endereço atual |

**Hoje (sem `SITE_URL`):** o site fica no endereço atual, com canonical apontando para ele e `noindex`. Assim o Google não guarda um endereço provisório que depois viraria conteúdo duplicado.

**Quando o domínio for definido**, faça o build com `SITE_URL=https://www.seudominio.com.br` e depois revise:

1. Abra o site e confira o `<link rel="canonical">` e o `<meta name="robots" content="index, follow…">`.
2. Abra `/robots.txt` e `/sitemap.xml` e confira se mostram o domínio oficial.
3. Teste o endereço no validator.schema.org (JSON-LD).
4. No Google Search Console, cadastre o domínio e envie `/sitemap.xml`.
5. Recomendado: um Perfil da Empresa no Google para **cada** unidade, com o mesmo nome, endereço e telefone do site.
6. Se o endereço atual da Vercel continuar no ar, deixe-o sem `SITE_URL` (fica com `noindex`) ou redirecione para o domínio oficial.

## Como rodar

```bash
npm install
npm run dev       # http://localhost:5580 (atualiza ao salvar)
npm run build     # gera a pasta dist/ (site pronto)
npm run preview   # testa a versão de produção em http://localhost:5580
```

## Hospedagem

O resultado do build é a pasta `dist/`: só arquivos estáticos (HTML, CSS, JS, imagens, `robots.txt`, `sitemap.xml`). Funciona em qualquer hospedagem e não precisa de banco de dados, volume nem servidor Node.

### VPS Hostinger com EasyPanel (serviço novo e separado)

O projeto tem `Dockerfile` e `nginx.conf` próprios. Nada é compartilhado com outros sites.

1. No EasyPanel, crie um **projeto novo** (ex.: `maracana-gases`). Não use o projeto de outro site.
2. Dentro dele, **+ Service → App**.
3. Em **Source**, aponte para o repositório e defina o **Build Path** como `/maracana-gases`.
4. Em **Build**, escolha **Dockerfile** e, em **Build Arguments**, adicione `SITE_URL=https://www.seudominio.com.br`.
5. Em **Domains**, adicione o domínio oficial apontando para a porta interna **80** (o EasyPanel emite o HTTPS).
6. Clique em **Deploy**.

O DNS do domínio (registro A apontando para o IP da VPS) só deve ser alterado com autorização.

### Hostinger (hospedagem compartilhada) ou qualquer servidor Apache

1. No computador: `SITE_URL=https://www.seudominio.com.br npm run build` (no PowerShell: `$env:SITE_URL="https://www.seudominio.com.br"; npm run build`).
2. Envie **o conteúdo** da pasta `dist/` para `public_html` (inclui o `.htaccess` com cache e cabeçalhos de segurança).

### Vercel (endereço atual)

Projeto Vercel próprio com Root Directory `maracana-gases`, framework Vite, comando `npm run build` e saída em `dist`. Para usar um domínio na Vercel, adicione a variável `SITE_URL` em Settings → Environment Variables e publique de novo.

## Precisa de confirmação do proprietário

- **Horário das unidades.** O horário da Gaivotas (seg–sex 8h–19h, sáb 8h–18h, dom 8h–12h) foi publicado no Instagram da unidade e já está no arquivo, mas escondido (`confirmed: false`). Faltam os horários da Maracanã e da Aribiri.
- **Segundo telefone da Aribiri, (27) 9995-5747.** Tem só 8 dígitos. Celular no ES costuma ter 9 (talvez seja (27) 99995-5747). Por enquanto aparece só como telefone, sem botão de WhatsApp.
- **Produtos.** Estão no site: gás de cozinha P13, gás P45 e água mineral. Outras marcas de água (o Instagram da Gaivotas mostra Pedra Azul), acessórios e vale-gás só entram depois de confirmados. Confirmar se **as três unidades** vendem o P45.
- **Entrega.** A ilustração mostra uma entrega, mas o texto não promete entrega, prazo nem área de atendimento.
- **Fotos.** As fotos dos produtos e a imagem do entregador com os botijões foram enviadas pelo cliente. A foto do P13 é pequena (129 px) e mostra a marca antiga "Liquigás Petrobras"; uma foto maior com a marca atual deixaria o card mais nítido. Só existe foto real da fachada da Maracanã (Cariacica); fotos da Gaivotas e da Aribiri melhorariam o site.
- **Uso da marca Liquigás.** O logotipo e a imagem do entregador da Liquigás aparecem no selo da primeira dobra e na faixa "Gás Liquigás nas três unidades". Confirmar que a revenda pode usar esse material (normalmente vem do kit de comunicação da distribuidora).
- O site não traz preços, promoções, avaliações nem anos de experiência. O FAQ e o JSON-LD também não trazem horários, formas de pagamento, prazos, áreas de entrega nem coordenadas.
