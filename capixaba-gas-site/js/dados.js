/* =================================================================
   DADOS DA CAPIXABA GÁS — edite este arquivo para trocar telefones,
   mensagens, horários e endereço em todo o site.
   (Cores: css/tema.css · Imagens: img/ · Bairros: seção #bairros do index.html)
   ================================================================= */
window.CONFIG = {
  nome: 'Capixaba Gás',

  // WhatsApp: SOMENTE este número recebe pedidos.
  whatsapp: { numero: '5527999292671', exibicao: '(27) 99929-2671' },

  // Telefone fixo: SOMENTE ligações (não é WhatsApp).
  telefone: { e164: '+552732003363', exibicao: '(27) 3200-3363' },

  // Mensagens automáticas de cada botão de WhatsApp (data-wa="...")
  mensagens: {
    gas:    'Olá! Vim pelo site da Capixaba Gás e gostaria de fazer um pedido de gás Supergasbras.',
    agua:   'Olá! Vim pelo site da Capixaba Gás e gostaria de consultar a disponibilidade de água mineral.',
    combo:  'Olá! Vim pelo site da Capixaba Gás e gostaria de pedir gás Supergasbras e água mineral.',
    bairro: 'Olá! Vim pelo site da Capixaba Gás e gostaria de consultar se vocês atendem meu bairro.',
    geral:  'Olá! Conheci o site da Capixaba Gás e gostaria de mais informações.',
    flutuante: 'Olá! Vim pelo site da Capixaba Gás e gostaria de fazer um pedido.'  // botão verde fixo
  },

  // Formulário "Pedido rápido": início da mensagem enviada ao WhatsApp
  pedidoRapido: 'Olá! Vim pelo site da Capixaba Gás e gostaria de fazer um pedido.',

  endereco: {
    rua: 'Rodovia Serafim Derenzi, 10212',
    bairro: "Joana D'Arc",
    cidade: 'Vitória',
    uf: 'ES',
    cep: '29048-015'
  },

  // Texto usado para localizar a loja no Google Maps (mapa e "Como chegar")
  buscaMaps: "Capixaba Gás, Rodovia Serafim Derenzi, 10212 - Joana D'Arc, Vitória - ES, 29048-015",

  // Horários (0 = domingo ... 6 = sábado). Usados no selo "Aberto agora".
  horarios: {
    semana:  { dias: [1, 2, 3, 4, 5, 6], abre: '07:00', fecha: '21:00' },
    domingo: { dias: [0],                abre: '07:00', fecha: '17:00' }
  },
  fusoHorario: 'America/Sao_Paulo',

  instagram: 'https://www.instagram.com/capixabagass/'
};
