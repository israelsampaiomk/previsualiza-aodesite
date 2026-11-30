# Maracanã Gases — site de demonstração

Site de uma página da **Maracanã Gases** (revendedora Liquigás), com três unidades em Cariacica e Vila Velha (ES) e pedidos pelo WhatsApp de cada unidade.

> **Demonstração comercial.** A página tem `noindex` (fica fora do Google) e um aviso no rodapé. Para virar o site oficial, mude `demo: false` em `src/config/business.ts`.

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

### Quando o domínio definitivo for aprovado

1. Em `src/config/business.ts`, troque `seo.siteUrl` pelo domínio oficial (ex.: `https://www.dominio.com.br`, sem barra no final).
2. Mude `demo: true` para `demo: false`. Isso troca o `noindex` por `index, follow` e tira o aviso de demonstração do rodapé.
3. Publique. Canonical, Open Graph, sitemap, robots e JSON-LD passam a usar o novo domínio sozinhos.
4. No Google Search Console, cadastre o domínio e envie `/sitemap.xml`.
5. Recomendado: um Perfil da Empresa no Google para **cada** unidade, com o mesmo nome, endereço e telefone do site.

## Como rodar

```bash
npm install
npm run dev       # http://localhost:5580 (atualiza ao salvar)
npm run build     # gera a pasta dist/ (site pronto)
npm run preview   # testa a versão de produção em http://localhost:5580
```

## Publicar no EasyPanel (serviço novo e separado)

O projeto já tem `Dockerfile` e `nginx.conf` próprios. Nada é compartilhado com outros sites.

1. No EasyPanel, crie um **projeto novo** (ex.: `maracana-gases-demo`). Não use o projeto de outro site.
2. Dentro dele, **+ Service → App**.
3. Em **Source**, aponte para o repositório e defina o **Build Path** como `/maracana-gases`.
4. Em **Build**, escolha **Dockerfile** (arquivo `Dockerfile`).
5. Em **Domains**, use só o domínio de teste que o EasyPanel gera (ou um subdomínio de demonstração). **Não** use o domínio oficial da empresa. Porta interna: **80**.
6. Clique em **Deploy**.

Não é preciso variável de ambiente, banco de dados nem volume.

**Alternativa (como os outros sites de prévia):** um projeto Vercel próprio com Root Directory `maracana-gases`, framework Vite, comando `npm run build` e saída em `dist`.

## Precisa de confirmação do proprietário

- **Horário das unidades.** O horário da Gaivotas (seg–sex 8h–19h, sáb 8h–18h, dom 8h–12h) foi publicado no Instagram da unidade e já está no arquivo, mas escondido (`confirmed: false`). Faltam os horários da Maracanã e da Aribiri.
- **Segundo telefone da Aribiri, (27) 9995-5747.** Tem só 8 dígitos. Celular no ES costuma ter 9 (talvez seja (27) 99995-5747). Por enquanto aparece só como telefone, sem botão de WhatsApp.
- **Produtos.** Estão no site: gás de cozinha P13, gás P45 e água mineral. Outras marcas de água (o Instagram da Gaivotas mostra Pedra Azul), acessórios e vale-gás só entram depois de confirmados. Confirmar se **as três unidades** vendem o P45.
- **Entrega.** A ilustração mostra uma entrega, mas o texto não promete entrega, prazo nem área de atendimento.
- **Fotos.** As fotos dos produtos e a imagem do entregador com os botijões foram enviadas pelo cliente. A foto do P13 é pequena (129 px) e mostra a marca antiga "Liquigás Petrobras"; uma foto maior com a marca atual deixaria o card mais nítido. Só existe foto real da fachada da Maracanã (Cariacica); fotos da Gaivotas e da Aribiri melhorariam o site.
- **Uso da marca Liquigás.** O logotipo e a imagem do entregador da Liquigás aparecem no selo da primeira dobra e na faixa "Gás Liquigás nas três unidades". Antes de virar o site oficial, confirmar que a revenda pode usar esse material (normalmente vem do kit de comunicação da distribuidora).
- O site não traz preços, promoções, avaliações nem anos de experiência. O FAQ e o JSON-LD também não trazem horários, formas de pagamento, prazos, áreas de entrega nem coordenadas.
