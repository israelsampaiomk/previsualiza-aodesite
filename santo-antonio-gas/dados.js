/* =================================================================
   INFORMAÇÕES — SANTO ANTÔNIO GÁS
   Edite apenas este arquivo para alterar os dados do site.
   Cores e fontes ficam em tema.css (visual no modelo do Ernando Gás). Imagens na pasta img/ (veja o README.md).
   Itens "PENDENTE" aguardam confirmação da empresa.
   ================================================================= */
window.CONFIG = {
  name: 'Santo Antônio Gás',
  description: 'Revenda de gás de cozinha no bairro Santo Antônio, em Vitória - ES. Pedidos pelo WhatsApp ou telefone.',

  // Sem rua e número: a empresa informou só bairro, cidade e CEP.
  address: { street: null, neighborhood: 'Santo Antônio', city: 'Vitória', state: 'ES', postalCode: '29030-026' },

  maps: {
    shareUrl: 'https://share.google/hXZpjeCRsvmFVizUX',  // perfil no Google enviado pela empresa
    placeUrl: 'https://share.google/hXZpjeCRsvmFVizUX',
    lat: null, lng: null   // PENDENTE (opcional): coordenadas exatas; sem elas o mapa usa nome + bairro + CEP
  },

  phones: {
    main: { display: '(27) 99602-1102', e164: '+5527996021102' },
    secondary: null
  },
  // WhatsApp confirmado pelo cliente: wa.me/5527996021102
  // link: atalho próprio (ex.: wa.link). Com link: null, os botões usam wa.me com as mensagens abaixo.
  whatsapp: { number: '5527996021102', display: '(27) 99602-1102', link: null },

  // 0 = domingo ... 6 = sábado. O selo "Aberto agora" usa esta tabela.
  hours: [
    { day: 1, label: 'Segunda-feira', open: '07:00', close: '21:00' },
    { day: 2, label: 'Terça-feira',   open: '07:00', close: '21:00' },
    { day: 3, label: 'Quarta-feira',  open: '07:00', close: '21:00' },
    { day: 4, label: 'Quinta-feira',  open: '07:00', close: '21:00' },
    { day: 5, label: 'Sexta-feira',   open: '07:00', close: '21:00' },
    { day: 6, label: 'Sábado',        open: '07:00', close: '20:00' },
    { day: 0, label: 'Domingo',       open: '07:00', close: '20:00' }
  ],
  hoursSummary: ['Seg a Sex: 07h às 21h', 'Sáb e Dom: 07h às 20h'],
  timezone: 'America/Sao_Paulo',

  rating: { value: 4.3, count: 83 },

  social: {
    instagram: 'https://www.instagram.com/santoantonio.gas/',
    facebook: 'https://www.facebook.com/profile.php?id=100010329903008'
  },

  // Lista oficial de bairros atendidos. Vazia = o site orienta consultar pelo WhatsApp.
  serviceAreasTitle: 'Bairros atendidos',
  // Lista enviada pelo cliente.
  serviceAreas: ['Santo Antônio', 'Ariovaldo Favalessa', 'Alagoano', 'Bela Vista', 'Caratoíra', 'Do Cabral',
                 'Do Quadro', 'Estrelinha', 'Grande Vitória', 'Inhanguetá', 'Mário Cypreste', 'Santa Tereza',
                 'Universitário', 'Parque Moscoso', 'Do Moscoso', 'Fonte Grande', 'Ilha do Príncipe', 'Piedade',
                 'Santa Clara', 'Vila Rubim', 'Centro'],
  illustrativeAreas: false,
  serviceAreaFallback: 'Não achou seu bairro? Mande o endereço pelo WhatsApp e a equipe confirma.',

  // Depoimentos REAIS, com autorização do cliente. Vazio = mostra só a nota do Google.
  reviews: [],

  messages: {
    floating:    'Olá! Vim pelo site da Santo Antônio Gás e quero pedir gás.',
    header:      'Olá! Vim pelo site da Santo Antônio Gás e quero pedir gás.',
    hero:        'Olá! Vim pelo site da Santo Antônio Gás e quero pedir gás.',
    serviceArea: 'Olá! Vocês entregam no meu endereço? Meu bairro é:',
    howToOrder:  'Olá! Quero pedir gás. Produto e endereço:',
    gasDoPovo:   'Olá! Tenho o benefício Gás do Povo e queria tirar uma dúvida.',
    payment:     'Olá! Como posso pagar o pedido?',
    footer:      'Olá! Vim pelo site da Santo Antônio Gás e queria uma informação.',
    product:     'Olá! Quero encomendar pelo site: {produto}.',
    productInfo: 'Olá! Queria saber mais sobre: {produto}.'
  },

  // Vitrine. Sem preços: valores e disponibilidade são informados no atendimento.
  // Fotos em img/. illustrative: true mostra o selo "Imagem ilustrativa".
  // image: null mostra um espaço reservado ("Foto em breve").
  products: [
    {
      eyebrow: 'Mais pedido', name: 'Botijão P13', tag: 'GLP 13 kg',
      description: 'O botijão de gás de cozinha das casas e apartamentos, entregue cheio e conferido.',
      details: ['Uso residencial: fogão de casa ou apartamento.', 'Botijão de 13 kg de GLP, o gás de cozinha comum.', 'Troca do vazio pelo cheio na entrega.'],
      image: 'img/produto-botijao-p13.webp', illustrative: true
    },
    {
      eyebrow: 'Para empilhadeiras', name: 'Cilindro P20', tag: 'GLP 20 kg',
      description: 'Cilindro de 20 kg usado em empilhadeiras de depósitos, galpões e indústrias.',
      details: ['Feito para máquinas empilhadeiras a gás.', 'Cilindro de 20 kg de GLP.', 'Pergunte à equipe sobre entregas frequentes para a sua empresa.'],
      image: 'img/produto-cilindro-p20.webp', illustrative: true
    },
    {
      eyebrow: 'Para comércios', name: 'Cilindro P45', tag: 'GLP 45 kg',
      description: 'Cilindro maior para restaurantes, lanchonetes e condomínios que gastam mais gás.',
      details: ['Indicado para cozinhas comerciais e centrais de gás.', 'Cilindro de 45 kg de GLP.', 'Precisa de instalação feita conforme as normas técnicas.'],
      image: 'img/produto-cilindro-p45.webp', illustrative: true
    },
    {
      eyebrow: 'Água para beber', name: 'Água mineral 20 L', tag: 'Galão 20 L',
      description: 'Galão de 20 litros para o bebedouro de casa, do escritório ou do comércio.',
      details: ['Galão retornável de 20 litros.', 'Serve nos bebedouros e suportes comuns.', 'Dá para pedir junto com o gás, na mesma entrega.'],
      image: 'img/produto-agua-20l.webp', illustrative: true
    },
    {
      eyebrow: 'Instalação segura', name: 'Mangueira e regulador', tag: 'Acessórios',
      description: 'Peças para ligar o botijão ao fogão. Troque quando estiverem vencidas ou ressecadas.',
      details: ['Confira a validade impressa na mangueira.', 'Prefira peças com selo do Inmetro.', 'Pergunte à equipe qual modelo serve no seu fogão.'],
      image: 'img/produto-mangueira-regulador.webp', illustrative: true
    }
  ]
};;
