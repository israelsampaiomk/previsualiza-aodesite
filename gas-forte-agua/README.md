# Gás Forte e Água — site

Prévia: https://gas-forte-agua.vercel.app (projeto Vercel `gas-forte-agua`, time `sites-e-testes`; publica sozinho a cada push na `main` que mude esta pasta).

Site estático (HTML + CSS + JS, sem build). Independente dos outros sites deste repositório.

## Onde mexer

| O que | Arquivo |
|---|---|
| Textos, seções, links, horários e dados para o Google | `index.html` |
| Cores, fontes, layout e animações | `css/estilo.css` (cores no topo, em `:root`: laranja #F47721, grafite #202A35, branco, azul claro #EAF4FA só na água, cinza claro #F5F5F3) |
| Menu do celular, entrada das seções, mapa, dia de hoje nos horários | `js/site.js` |
| Imagens | `img/` |

Todos os botões de pedido abrem `https://api.whatsapp.com/send?phone=5527999945420`.

## Imagens

- `logo-gas-forte.webp`: logotipo enviado pela empresa (fundo escuro removido), usado no rodapé escuro.
- `logo-gas-forte-claro.webp`: mesmo logotipo com "GÁS E ÁGUA" em grafite, para o cabeçalho branco.
- `fachada-gas-forte.webp` / `-sm.webp`: foto da loja enviada pela empresa (seção Sobre).
- `botijao-supergasbras.webp`: botijão Supergasbras enviado pelo usuário (fundo branco removido).
- `agua-mineral.webp`: imagem ilustrativa de garrafão, sem marca (fundo transparente).
- `og-gas-forte.jpg`: imagem de compartilhamento (WhatsApp/redes).
- `favicon.svg`, `favicon.png`, `apple-touch-icon.png`: ícones da aba.

## Antes de ir para o domínio oficial

Remover a linha `<meta name="robots" content="noindex, nofollow">` do `index.html` (está ali só porque esta é uma prévia).
