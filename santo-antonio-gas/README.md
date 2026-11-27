# Santo Antônio Gás — prévia do site

Revenda de gás de cozinha em Santo Antônio, Vitória - ES. Visual no modelo do site do Ernando Gás. Página única com três arquivos:

| Arquivo | O que tem |
| --- | --- |
| `index.html` | estrutura, layout e funcionamento do site |
| `dados.js` | informações da empresa: telefone/WhatsApp, horários, nota no Google, links, produtos, mensagens |
| `tema.css` | cores e fontes |

Itens marcados com `PENDENTE` em `dados.js` aguardam confirmação do cliente (WhatsApp, bairros atendidos, P45 e acessórios).
A prévia tem `noindex` (o Google não indexa). Retire a linha `<meta name="robots" ...>` do `index.html` quando o site for para o domínio definitivo.

## Trocar imagens

Substitua o arquivo em `img/` mantendo **o mesmo nome**. Cada imagem aparece uma única vez no site. O nome da loja no cabeçalho e no rodapé é texto (sem arquivo de logo).

| Arquivo | Onde aparece |
| --- | --- |
| `img/fachada.webp` | cartão de foto do topo |
| `img/entregador.webp` | seção "Gás do Povo" |
| `img/equipe.webp` | seção "Sobre nós" |
| `img/favicon.svg`, `img/apple-touch-icon.png` | ícone da aba / atalho no celular |

Fotos de produtos: hoje aparecem como espaço reservado ("Foto em breve"). Salve a foto em `img/` (ex.: `img/produto-p13.webp`) e troque `image: null` pelo caminho no produto correspondente em `dados.js`.

Publicação automática: cada push na branch `main` que altera esta pasta gera um novo deploy em https://santo-antonio-gas.vercel.app.
