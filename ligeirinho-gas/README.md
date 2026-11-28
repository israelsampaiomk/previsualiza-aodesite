# Ligeirinho Gás e Água Mineral — site

Prévia: https://ligeirinhogas.vercel.app (também https://ligeirinho-gas-ten.vercel.app; o nome `ligeirinho-gas.vercel.app` já pertence a outra conta. projeto Vercel `ligeirinho-gas`, time `sites-e-testes`; publica sozinho a cada push na `main` que mude esta pasta).

Site estático (HTML + CSS + JS, sem build). Independente dos outros sites deste repositório.

## Onde mexer

| O que | Arquivo |
|---|---|
| WhatsApp, telefone, mensagens automáticas, endereço, horários | `js/dados.js` |
| Cores e fontes | `css/tema.css` |
| Layout, componentes e animações | `css/estilo.css` |
| Textos e seções | `index.html` |
| Comportamento (links, mapa, "Aberto agora", menu, mascote corredor) | `js/site.js` |
| Imagens | `img/` |

Os números também aparecem escritos no `index.html` (textos visíveis e dados para o Google). Ao trocar um número, procure-o nos dois arquivos.

## Mascote e motoboy

Embaixo da tela corre o motoboy da Ligeirinho (`img/motoboy.webp`, ilustração enviada pela empresa, fundo removido), no bloco `.corredor` do `index.html`: ele anda conforme a página rola, trepida e solta linhas de vento. O ratinho (`img/mascote.svg`) não aparece mais na página; é usado só no ícone da aba e na imagem de compartilhamento.

`img/mascote.svg` é um mascote **original** do Ligeirinho (ratinho de boné laranja com botijão e galão). O mesmo desenho está embutido no fim do `index.html` (bloco `.corredor`) para as pernas se mexerem: ele corre na parte de baixo da tela enquanto a página rola, vira para o lado em que está indo e para quando a rolagem para. Com "reduzir movimento" ativado no aparelho, fica parado.

O adesivo/logotipo atual da loja usa o personagem Speedy Gonzales (Warner Bros.), que não foi usado no site.

## Imagens

- `botijao-supergasbras.webp`, `agua-mineral.webp`: imagens ilustrativas de produto (fundo transparente).
- `estoque.webp` / `estoque-sm.webp`: foto do pátio com botijões, enviada pela empresa.
- `favicon.png`, `apple-touch-icon.png`, `og-ligeirinho.jpg`: ícones e imagem de compartilhamento.

## Antes de publicar no domínio definitivo

- Remover `<meta name="robots" content="noindex, nofollow">` do `index.html`.
- Adicionar `<link rel="canonical">`, `og:url` e `og:image` com endereço absoluto.

## Pendente de confirmação com a empresa

- Marcas/tamanhos de água mineral, tamanhos de botijão, preços e formas de pagamento (o site orienta consultar pelo WhatsApp).
- Se o (27) 3052-4668 também é WhatsApp (no site está só como ligação).
