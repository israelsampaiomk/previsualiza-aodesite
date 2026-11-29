# Clis Gás e Água — site

Revendedora autorizada Consigaz (gás P13 e água mineral) em Vila Velha - ES.
Site estático, sem build: basta servir esta pasta.

| Arquivo | O que tem |
| --- | --- |
| `index.html` | todo o conteúdo (textos, telefones, links, bairros, endereços, horários) |
| `css/estilo.css` | visual (cores Consigaz no topo do arquivo: azul `#053462`, vermelho `#DC3E31`, branco) |
| `js/site.js` | menu do celular, "aberto agora", animações e o botão flutuante de WhatsApp |
| `img/` | imagens (trocar mantendo o mesmo nome) |

## Edições comuns

- **Bairros**: no `index.html`, procure `LOCALIDADES` e acrescente/remova linhas `<li>` em cada região.
- **Horário**: textos no `index.html` (barra do topo, menu, card "Horário de atendimento", rodapé) e o cálculo de "aberto agora" em `HORARIO`, no início do `js/site.js`.
- **Avaliações**: só manter se forem avaliações reais e autorizadas. Para esconder a seção, acrescente `hidden` na tag `<section ... id="avaliacoes">`.
- **Publicação no domínio oficial**: remover a linha `<meta name="robots" content="noindex, nofollow">` do `index.html` e trocar a URL da imagem `og:image` para o domínio final.

## Imagens

| Arquivo | Origem |
| --- | --- |
| `img/mascote-clis.webp` | mascote original do site atual da Clis (apenas reduzido) |
| `img/logo-clis.webp`, `favicon.png`, `apple-touch-icon.png` | logotipo enviado pela empresa |
| `img/botijao-p13-consigaz.webp` | botijão P13 Consigaz |
| `img/agua-mineral-20l.webp` | garrafão ilustrativo, sem marca |
| `img/og-clis.jpg` | imagem de compartilhamento (WhatsApp/redes), 1200×630 |

## Conferir com a empresa

- Avaliações de clientes: confirmar que são reais e autorizadas.
- Formas de pagamento (o site diz só "Pix e Cartão — consulte").
- Lista de bairros (é uma relação inicial, não garantia de entrega).
