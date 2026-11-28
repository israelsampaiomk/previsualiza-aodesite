/* =================================================================
   DADOS DA LIGEIRINHO GÁS E ÁGUA MINERAL
   Edite aqui para trocar WhatsApp, telefone, mensagens, endereço e
   horários em todo o site.  (Cores: css/tema.css · Imagens: img/)
   ================================================================= */
window.CONFIG = {
  nome: 'Ligeirinho Gás e Água Mineral',

  whatsapp: { numero: '5527999014065', exibicao: '(27) 99901-4065' },
  telefone: { e164: '+552730524668', exibicao: '(27) 3052-4668' },

  // Mensagem de cada botão de WhatsApp (atributo data-wa="...")
  mensagens: {
    gas:   'Olá! Vim pelo site da Ligeirinho e gostaria de pedir gás Supergasbras.',
    agua:  'Olá! Vim pelo site da Ligeirinho e gostaria de pedir água mineral.',
    combo: 'Olá! Vim pelo site da Ligeirinho e gostaria de pedir gás Supergasbras e água mineral.',
    geral: 'Olá! Vim pelo site da Ligeirinho Gás e Água Mineral e gostaria de fazer um pedido.'
  },

  endereco: {
    rua: 'Av. Mal. Campos, 607',
    bairro: 'Nazareth',
    cidade: 'Vitória',
    uf: 'ES',
    cep: '29042-763'
  },

  // Texto usado para localizar a loja no Google Maps
  buscaMaps: 'Ligeirinho Gás, Av. Mal. Campos, 607 - Nazareth, Vitória - ES, 29042-763',

  // Horários (0 = domingo ... 6 = sábado) — usados no selo "Aberto agora"
  horarios: [
    { dias: [1, 2, 3, 4, 5, 6], abre: '07:00', fecha: '21:00' },
    { dias: [0],                abre: '08:00', fecha: '16:00' }
  ],
  fusoHorario: 'America/Sao_Paulo'
};
