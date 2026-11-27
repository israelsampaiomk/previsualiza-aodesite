# Ilha Gás — prévia do site

Distribuidora de gás e água em Monte Belo, Vitória - ES. Página única: `index.html` (HTML, CSS e JavaScript) + imagens na pasta `img/`.
Dados comerciais (telefones, WhatsApp, horários, produtos, links) ficam no bloco `CONFIG` no fim do `index.html`.

## Trocar imagens

Substitua o arquivo em `img/` mantendo **o mesmo nome** — não é preciso mexer no código.

| Arquivo | Onde aparece | Sugestão |
| --- | --- | --- |
| `img/logo.png` | cabeçalho e rodapé | PNG com fundo transparente ou branco, ~700 px de largura |
| `img/fachada.webp` | topo do site | foto horizontal, ~1600 px de largura |
| `img/produto-botijao-destaque.webp` | topo do site (botijão laranja) | fundo transparente |
| `img/produto-galao-destaque.webp` | topo do site e vitrine de produtos (galão) | fundo transparente |
| `img/produto-botijao-p13.webp`, `img/produto-cilindro-p20.webp`, `img/produto-cilindro-p45.webp`, `img/produto-mangueira-regulador.webp` | vitrine de produtos | fundo transparente |
| `img/favicon.png`, `img/apple-touch-icon.png` | ícone da aba / atalho no celular | quadrado, 64 px e 180 px |

Se o novo arquivo tiver outra extensão (por exemplo `logo.webp`), troque o nome também no `index.html` (procure por `img/logo.png`).

Publicação automática: cada push na branch `main` que altera esta pasta gera um novo deploy em https://ilha-gas.vercel.app.
