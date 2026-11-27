# Ernando Gás — prévia do site

Revenda de gás Consigaz e água mineral em São José, Vitória - ES. Página única: `index.html` (HTML, CSS e JavaScript) + imagens na pasta `img/`.
Dados comerciais (telefone, WhatsApp, horários, produtos, links) ficam no bloco `CONFIG` no fim do `index.html`.

## Pendências (dados ainda não informados)

- Horário de funcionamento (`hours` e `hoursSummary` no `CONFIG`). Enquanto estiver vazio, o site mostra "Consulte o horário pelo WhatsApp" e não exibe "aberto/fechado agora".
- Lista de bairros atendidos (`serviceAreas`). Vazia = o site orienta consultar pelo WhatsApp.
- Outro telefone, se houver (`phones.secondary`).

## Trocar imagens

Substitua o arquivo em `img/` mantendo **o mesmo nome** — não é preciso mexer no código.

| Arquivo | Onde aparece | Sugestão |
| --- | --- | --- |
| `img/botijao-p13.webp` | primeira dobra e vitrine (botijão P13) | foto com fundo transparente, de preferência com mais de 1000 px de altura |
| `img/mascote-ernando.webp` | primeira dobra (mascotes) | PNG/WebP com fundo transparente |
| `img/produto-cilindro-p20-consigaz.webp`, `img/produto-cilindro-p45.webp` | vitrine (P20 e P45) | fundo transparente |
| `img/produto-galao-destaque.webp`, `img/produto-mangueira-regulador.webp` | vitrine (água mineral e kit regulador, imagens ilustrativas) | fundo transparente |
| `img/favicon.png`, `img/apple-touch-icon.png` | ícone da aba / atalho no celular | quadrado, 64 px e 180 px |

A marca "Ernando Gás" do cabeçalho e do rodapé é feita em HTML/CSS (não usa arquivo de logo).
