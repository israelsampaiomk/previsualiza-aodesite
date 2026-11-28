# Capixaba Gás — site

Prévia publicada em https://capixaba-gas.vercel.app (projeto Vercel `capixaba-gas`, time `sites-e-testes`; publica sozinho a cada push na `main` que mude esta pasta).

Site estático (HTML + CSS + JS, sem build). Independente dos outros sites deste repositório.

## Onde mexer

| O que | Arquivo |
|---|---|
| WhatsApp, telefone, mensagens automáticas, endereço, horários | `js/dados.js` |
| Cores e fonte | `css/tema.css` |
| Layout e componentes | `css/estilo.css` |
| Textos e seções | `index.html` |
| Comportamento (links, mapa, "Aberto agora", menu, pedido rápido) | `js/site.js` |
| Bairros atendidos | lista `data-bairros` no `index.html` (e `areaServed` nos dados para o Google) |
| Imagens | `img/` |

Os números também aparecem escritos no `index.html` (textos visíveis e dados para o Google). Ao trocar um número, procure-o nos dois arquivos.

O formulário "Pedido rápido" não salva nada: monta a mensagem (produto, bairro e observações) e abre o WhatsApp. As sugestões do campo Bairro vêm da própria lista de bairros.

## Imagens

- `botijao-supergasbras.webp`, `cilindro-supergasbras.webp`: botijões da primeira dobra (imagens ilustrativas, fundo transparente).
- `mascote.webp`, `logo-texto.webp`: mascote e nome, recortados do logotipo enviado pela empresa.
- `fachada.webp`, `frota.webp`, `estoque.webp` (+ versões `-sm`): fotos reais enviadas pela empresa.
- `agua-mineral.webp`: galão ilustrativo (sem marca).
- `favicon.png`, `apple-touch-icon.png`, `og-capixaba-gas.jpg`: ícones e imagem de compartilhamento.

## Antes de publicar no domínio definitivo

- Remover `<meta name="robots" content="noindex, nofollow">` do `index.html`.
- Adicionar `<link rel="canonical">`, `og:url` e `og:image` com endereço absoluto.

## Pendente de confirmação com a empresa

- Marcas de água mineral, tamanhos, preços e formas de pagamento (o site orienta consultar pelo WhatsApp).
- Os 21 bairros são "alguns dos bairros atendidos"; outras regiões são consultadas pelo WhatsApp.
- Nota e avaliações do Google (não incluídas).
