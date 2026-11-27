# Santo Antônio Gás — prévia do site

Revenda de gás de cozinha em Santo Antônio, Vitória - ES. Visual no modelo do site do Ernando Gás. Página única com três arquivos:

| Arquivo | O que tem |
| --- | --- |
| `index.html` | estrutura, layout e funcionamento do site |
| `dados.js` | informações da empresa: telefone/WhatsApp, horários, nota no Google, links, produtos, mensagens |
| `tema.css` | cores e fontes |

A prévia tem `noindex` (o Google não indexa). Retire a linha `<meta name="robots" ...>` do `index.html` quando o site for para o domínio definitivo.

## Trocar imagens

Substitua o arquivo em `img/` mantendo **o mesmo nome**. Cada imagem aparece uma única vez no site. No rodapé o nome da loja é escrito em texto.

| Arquivo | Onde aparece |
| --- | --- |
| `img/logo.webp` | cabeçalho (logo sem fundo, ~300 px de largura) |
| `img/fachada.webp` | cartão de foto do topo |
| `img/gas-do-povo.webp` | seção "Gás do Povo" |
| `img/entregador.webp` | seção "Como pedir" |
| `img/equipe.webp` | seção "Sobre nós" |
| `img/favicon.svg`, `img/apple-touch-icon.png` | ícone da aba / atalho no celular |

Fotos de produtos (fundo transparente): `img/produto-botijao-p13.webp`, `img/produto-cilindro-p20.webp`, `img/produto-cilindro-p45.webp`, `img/produto-agua-20l.webp`, `img/produto-mangueira-regulador.webp`. Para tirar uma foto, use `image: null` no produto em `dados.js` (aparece "Foto em breve").

Publicação automática: cada push na branch `main` que altera esta pasta gera um novo deploy em https://santo-antonio-gas.vercel.app.
