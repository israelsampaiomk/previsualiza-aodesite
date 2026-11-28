# Capixaba Gás — site
nPrévia publicada em https://capixaba-gas.vercel.app (projeto Vercel `capixaba-gas`, time `sites-e-testes`; publica sozinho a cada push na `main` que mude esta pasta).

Site estático (HTML + CSS + JS, sem build). Independente dos outros sites deste repositório.

## Onde mexer

| O que | Arquivo |
|---|---|
| WhatsApp, telefone, mensagens automáticas, endereço, horários | `js/dados.js` |
| Cores e fonte | `css/tema.css` |
| Layout e componentes | `css/estilo.css` |
| Textos e seções | `index.html` |
| Comportamento (links, mapa, "Aberto agora", menu) | `js/site.js` |
| Imagens | `img/` |

Os números também aparecem escritos no `index.html` (textos visíveis e dados para o Google). Ao trocar um número, procure-o nos dois arquivos.

## Imagens

- `botijao-supergasbras.webp`: botijão da primeira dobra (imagem ilustrativa, fundo transparente).
- `mascote.webp`, `logo-texto.webp`: mascote e nome, recortados do logotipo enviado pela empresa.
- `fachada.webp`, `frota.webp`, `estoque.webp` (+ versões `-sm`): fotos reais enviadas pela empresa.
- `agua-mineral.webp`: galão ilustrativo (sem marca).
- `favicon.png`, `apple-touch-icon.png`, `og-capixaba-gas.jpg`: ícones e imagem de compartilhamento.

## Antes de publicar no domínio definitivo

- Remover `<meta name="robots" content="noindex, nofollow">` do `index.html`.
- Adicionar `<link rel="canonical">`, `og:url` e `og:image` com endereço absoluto.

## Pendente de confirmação com a empresa

- Marcas de água mineral, tamanhos, preços, formas de pagamento e área de entrega (o site orienta consultar pelo WhatsApp).
- Nota e avaliações do Google (não incluídas).
