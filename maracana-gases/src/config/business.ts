/**
 * ============================================================
 *  MARACANÃ GASES — DADOS DO SITE
 * ============================================================
 *  Este é o ÚNICO arquivo que precisa ser editado para trocar
 *  textos comerciais, telefones, WhatsApps, endereços, produtos,
 *  redes sociais e cores.
 *
 *  Itens marcados com `confirmed: false` ainda precisam ser
 *  aprovados pelo proprietário e NÃO aparecem no site até que
 *  sejam marcados como `confirmed: true`.
 * ============================================================
 */

export type Phone = {
  /** Como o número aparece na tela */
  display: string;
  /** Número completo para o link tel: (com +55) */
  tel: string;
  /**
   * `false` = número ainda não confirmado pelo proprietário.
   * Continua aparecendo no card, mas fica fora dos dados estruturados
   * (JSON-LD) e não ganha novos links.
   */
  confirmed?: boolean;
};

/** Link mostrado abaixo de uma resposta do FAQ */
export type FaqLink =
  | { kind: 'whatsapp'; unit: string; label: string }
  | { kind: 'map'; unit: string; label: string }
  | { kind: 'picker'; label: string; product?: string }
  | { kind: 'anchor'; href: string; label: string };

export type Faq = {
  id: string;
  question: string;
  /** Parágrafos da resposta (texto puro; também vai para o JSON-LD) */
  answer: string[];
  links?: FaqLink[];
};

export type Hours = {
  /** Ex.: "Segunda a sexta" */
  days: string;
  /** Ex.: "8h às 19h" */
  time: string;
};

export type Unit = {
  id: string;
  /** Nome completo da unidade */
  name: string;
  /** Nome curto usado no botão flutuante */
  shortName: string;
  city: string;
  neighborhood: string;
  street: string;
  state: string;
  phones: Phone[];
  /** Número do WhatsApp no formato internacional, só dígitos */
  whatsapp: string;
  /** Mensagem automática que já aparece digitada no WhatsApp */
  whatsappMessage: string;
  instagram?: string;
  hours?: { confirmed: boolean; source: string; items: Hours[] };
};

export type Product = {
  id: string;
  name: string;
  description: string;
  /** Foto do produto (em public/img). Se não houver, usa a ilustração. */
  image?: { src: string; alt: string; width: number; height: number };
  /** Ilustração (ver src/components/illustrations.ts) */
  illustration: 'stove' | 'cylinder' | 'water';
  /** Selo curto no canto da foto (ex.: "13 kg") */
  tag?: string;
  /** Texto usado na mensagem do WhatsApp ao pedir este produto */
  orderLabel: string;
  confirmed: boolean;
};

/**
 * ------------------------------------------------------------
 *  ENDEREÇO DO SITE E INDEXAÇÃO (definidos na hora do build)
 * ------------------------------------------------------------
 *  SITE_URL       Domínio oficial, ex.: https://www.seudominio.com.br
 *                 Sem ele, o site usa o endereço atual (CURRENT_URL).
 *  SITE_INDEXING  "true" ou "false". Padrão: liberada quando SITE_URL
 *                 está definido; bloqueada (noindex) no endereço atual,
 *                 para o Google não guardar um endereço provisório.
 *  Canonical, Open Graph, sitemap.xml, robots.txt e JSON-LD usam
 *  esse endereço automaticamente. Nada mais precisa ser editado.
 */
const CURRENT_URL = 'https://maracana-gases.vercel.app';
const buildEnv = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};
const officialUrl = (buildEnv.SITE_URL ?? '').trim().replace(/\/+$/, '');
const indexing = buildEnv.SITE_INDEXING ? buildEnv.SITE_INDEXING === 'true' : officialUrl !== '';

export const business = {
  name: 'Maracanã Gases',
  tagline: 'Revendedora Liquigás',
  region: 'Cariacica e Vila Velha — ES',

  /**
   * Descrição institucional. Usada no rodapé e nos dados estruturados
   * (Schema.org), para o Google e as ferramentas de IA entenderem a empresa.
   */
  description:
    'A Maracanã Gases é revendedora Liquigás e comercializa gás GLP (botijão P13 e cilindro P45) e água mineral. Tem três unidades no Espírito Santo: Maracanã, em Cariacica, e Praia das Gaivotas e Aribiri, em Vila Velha. Os pedidos são feitos pelo WhatsApp de cada unidade.',

  seo: {
    /** Endereço do site, sem barra no final (ver SITE_URL acima) */
    siteUrl: officialUrl || CURRENT_URL,
    /** Se os buscadores podem indexar a página (ver SITE_INDEXING acima) */
    indexing,
    title: 'Maracanã Gases | Revenda Liquigás em Cariacica e Vila Velha',
    description:
      'Revendedora Liquigás no Maracanã (Cariacica), na Praia das Gaivotas e no Aribiri (Vila Velha). Gás de cozinha P13, gás P45 e água mineral: peça pelo WhatsApp.',
    ogImage: { src: '/img/og-maracana-gases.jpg', width: 1200, height: 630 },
    ogImageAlt: 'Ilustração de entregador da Maracanã Gases em uma moto com galões de água e botijão de gás',
  },

  logo: {
    src: '/img/logo-maracana-gases.webp',
    alt: 'Logotipo da Maracanã Gases',
  },

  /**
   * Paleta. Baseada no logotipo da empresa (verde-escuro + verde-limão),
   * no letreiro amarelo da fachada de Cariacica e nas artes publicadas
   * no Instagram (@maracanagases e @maracanagases.gaivotas).
   * O verde de referência da Liquigás (#006F4D) fica disponível para detalhes.
   * Estas cores viram variáveis CSS (--c-*) automaticamente.
   */
  colors: {
    green900: '#072A17',
    green800: '#0A3D21',
    green700: '#0F5A2E',
    green600: '#18733C',
    lime: '#8DC63F',
    limeSoft: '#EAF5DC',
    yellow: '#FFD21F',
    yellowDeep: '#F2B705',
    liquigas: '#006F4D',
    cream: '#F7F5EE',
    sand: '#EFEBDD',
    ink: '#14211A',
    muted: '#56635B',
    line: '#DCE3D9',
    whatsapp: '#25D366',
    whatsappDeep: '#12813F',
  },

  hero: {
    eyebrow: 'Revendedora Liquigás · Cariacica e Vila Velha',
    titleLead: 'Precisou de gás?',
    titleRest: 'A Maracanã Gases está pronta para atender você!',
    subtitle:
      'Gás e água com praticidade e atendimento próximo. Escolha uma de nossas unidades e faça seu pedido pelo WhatsApp.',
    image: {
      src: '/img/entrega-maracana-gases-1024.webp',
      srcSmall: '/img/entrega-maracana-gases-640.webp',
      alt: 'Ilustração de entregador da Maracanã Gases em uma moto com carretinha levando galões de água e botijão de gás por uma rua residencial',
      width: 1024,
      height: 1024,
    },
  },

  products: [
    {
      id: 'botijao-p13',
      name: 'Gás de cozinha P13',
      description:
        'O botijão de gás de cozinha (GLP) de 13 kg, o mais usado nas casas. Chame a unidade e peça a troca do seu botijão vazio ou a compra de um novo.',
      image: {
        src: '/img/produto-botijao-p13.webp',
        alt: 'Botijão de gás de cozinha P13, de 13 kg, da Liquigás',
        width: 129,
        height: 181,
      },
      illustration: 'cylinder',
      tag: '13 kg',
      orderLabel: 'gás de cozinha P13',
      confirmed: true,
    },
    {
      id: 'botijao-p45',
      name: 'Gás P45',
      description:
        'O cilindro de gás GLP de 45 kg, para quem usa mais gás: comércios, restaurantes, condomínios e casas com maior consumo.',
      image: {
        src: '/img/produto-botijao-p45.webp',
        alt: 'Cilindro de gás P45, de 45 kg, prateado',
        width: 115,
        height: 361,
      },
      illustration: 'cylinder',
      tag: '45 kg',
      orderLabel: 'gás P45',
      confirmed: true,
    },
    {
      id: 'agua-mineral',
      name: 'Água mineral',
      description:
        'Galão de água mineral para casa ou empresa. Marcas e tamanhos conforme a disponibilidade de cada unidade.',
      image: {
        src: '/img/produto-agua-mineral.webp',
        alt: 'Galão de água mineral de plástico azul com tampa',
        width: 279,
        height: 496,
      },
      illustration: 'water',
      orderLabel: 'água mineral',
      confirmed: true,
    },
  ] satisfies Product[],

  /**
   * Diferenciais — somente fatos confirmados.
   * Não incluir anos de experiência, prazos de entrega ou garantias
   * sem aprovação do proprietário.
   */
  differentials: [
    {
      icon: 'store',
      title: 'Três unidades de atendimento',
      text: 'Maracanã, em Cariacica, e Gaivotas e Aribiri, em Vila Velha.',
    },
    {
      icon: 'tap',
      title: 'Pedido sem complicação',
      text: 'Escolha a unidade, toque no botão e a mensagem já vai pronta.',
    },
    {
      icon: 'chat',
      title: 'Atendimento pelo WhatsApp',
      text: 'Cada unidade tem o seu próprio número para falar direto com você.',
    },
    {
      icon: 'drop',
      title: 'Gás e água',
      text: 'Opções de gás e água conforme a disponibilidade de cada unidade.',
    },
  ],

  units: [
    {
      id: 'maracana',
      name: 'Maracanã Gases — Cariacica',
      shortName: 'Maracanã',
      city: 'Cariacica',
      neighborhood: 'Maracanã',
      street: 'Av. Alice Coutinho, nº 1815',
      state: 'ES',
      phones: [
        { display: '(27) 99915-3434', tel: '+5527999153434' },
        { display: '(27) 3336-6052', tel: '+552733366052' },
      ],
      whatsapp: '5527999153434',
      whatsappMessage: 'Olá! Gostaria de fazer um pedido na unidade Maracanã, em Cariacica.',
    },
    {
      id: 'gaivotas',
      name: 'Maracanã Gases — Gaivotas',
      shortName: 'Gaivotas',
      city: 'Vila Velha',
      neighborhood: 'Praia das Gaivotas',
      street: 'Rua Trinta e Sete, nº 15',
      state: 'ES',
      phones: [{ display: '(27) 97400-1090', tel: '+5527974001090' }],
      whatsapp: '5527974001090',
      whatsappMessage: 'Olá! Gostaria de fazer um pedido na unidade Gaivotas, em Vila Velha.',
      instagram: 'https://www.instagram.com/maracanagases.gaivotas/',
      hours: {
        // Horário publicado no Instagram da unidade. Mude para `true`
        // depois que o proprietário confirmar, e ele aparecerá no card.
        confirmed: false,
        source: 'Post "Horário de funcionamento da semana" — @maracanagases.gaivotas',
        items: [
          { days: 'Segunda a sexta', time: '8h às 19h' },
          { days: 'Sábado', time: '8h às 18h' },
          { days: 'Domingo', time: '8h às 12h' },
        ],
      },
    },
    {
      id: 'aribiri',
      name: 'Maracanã Gases — Aribiri',
      shortName: 'Aribiri',
      city: 'Vila Velha',
      neighborhood: 'Aribiri',
      street: 'Av. Jerônimo Monteiro, nº 2528',
      state: 'ES',
      phones: [
        { display: '(27) 99577-4545', tel: '+5527995774545' },
        // Segundo número: só ligação, sem botão de WhatsApp até confirmação.
        { display: '(27) 9995-5747', tel: '+552799955747', confirmed: false },
      ],
      whatsapp: '5527995774545',
      whatsappMessage: 'Olá! Gostaria de fazer um pedido na unidade Aribiri, em Vila Velha.',
    },
  ] satisfies Unit[],

  social: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@maracanagases',
      url: 'https://www.instagram.com/maracanagases/',
      icon: 'instagram',
    },
    {
      id: 'instagram-gaivotas',
      label: 'Instagram Gaivotas',
      handle: '@maracanagases.gaivotas',
      url: 'https://www.instagram.com/maracanagases.gaivotas/',
      icon: 'instagram',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'maracanagas',
      url: 'https://www.facebook.com/maracanagas/',
      icon: 'facebook',
    },
  ],

  storePhoto: {
    src: '/img/fachada-maracana-cariacica-1365.webp',
    srcSmall: '/img/fachada-maracana-cariacica-760.webp',
    alt: 'Fachada da unidade Maracanã, em Cariacica, com o letreiro amarelo "Maracanã Gás" pintado na parede cinza e verde',
    width: 1365,
    height: 768,
    caption: 'Unidade Maracanã — Cariacica',
  },

  /** Faixa "Revendedora Liquigás" (imagens fornecidas pelo cliente) */
  liquigas: {
    logo: { src: '/img/logo-liquigas.webp', alt: 'Logotipo da Liquigás', width: 360, height: 110 },
    image: {
      src: '/img/revendedora-liquigas.webp',
      alt: 'Entregador com uniforme e boné da Liquigás ao lado de botijões de gás de vários tamanhos',
      width: 462,
      height: 435,
    },
    title: 'Gás Liquigás nas três unidades',
    text: 'A Maracanã Gases é revendedora Liquigás. Do botijão de cozinha ao cilindro P45, escolha a unidade mais perto de você e peça pelo WhatsApp.',
    points: ['Botijão P13 para a sua casa', 'Cilindro P45 para quem usa mais gás', 'Água mineral para casa ou empresa'],
  },

  /**
   * Perguntas frequentes (seção "Dúvidas" e JSON-LD FAQPage).
   * Só informações oficiais: sem preços, horários, formas de pagamento,
   * prazos ou áreas de entrega.
   */
  faq: [
    {
      id: 'como-pedir',
      question: 'Como pedir gás na Maracanã Gases?',
      answer: [
        'Escolha uma das três unidades e toque em "Pedir pelo WhatsApp". A conversa abre com uma mensagem pronta para a unidade escolhida.',
        'Você também pode tocar no botão verde do WhatsApp, no canto da tela, e escolher entre Maracanã (Cariacica), Gaivotas (Vila Velha) e Aribiri (Vila Velha).',
      ],
      links: [{ kind: 'picker', label: 'Escolher unidade no WhatsApp' }],
    },
    {
      id: 'produtos',
      question: 'Quais produtos a Maracanã Gases comercializa?',
      answer: [
        'A Maracanã Gases é revendedora Liquigás e comercializa gás GLP no botijão de cozinha P13 (13 kg) e no cilindro P45 (45 kg), além de água mineral.',
        'Para outros produtos, pergunte à unidade pelo WhatsApp.',
      ],
      links: [{ kind: 'anchor', href: '#produtos', label: 'Ver produtos' }],
    },
    {
      id: 'unidade-maracana',
      question: 'Onde fica a unidade Maracanã, em Cariacica?',
      answer: [
        'A unidade Maracanã fica na Av. Alice Coutinho, nº 1815, bairro Maracanã, Cariacica — ES. Atende pelo WhatsApp (27) 99915-3434 e pelo telefone (27) 3336-6052.',
      ],
      links: [
        { kind: 'whatsapp', unit: 'maracana', label: 'WhatsApp da unidade Maracanã' },
        { kind: 'map', unit: 'maracana', label: 'Ver no mapa' },
      ],
    },
    {
      id: 'unidade-gaivotas',
      question: 'Onde fica a unidade Gaivotas, em Vila Velha?',
      answer: [
        'A unidade Gaivotas fica na Rua Trinta e Sete, nº 15, Praia das Gaivotas, Vila Velha — ES. Atende pelo WhatsApp (27) 97400-1090.',
      ],
      links: [
        { kind: 'whatsapp', unit: 'gaivotas', label: 'WhatsApp da unidade Gaivotas' },
        { kind: 'map', unit: 'gaivotas', label: 'Ver no mapa' },
      ],
    },
    {
      id: 'unidade-aribiri',
      question: 'Onde fica a unidade Aribiri, em Vila Velha?',
      answer: [
        'A unidade Aribiri fica na Av. Jerônimo Monteiro, nº 2528, Aribiri, Vila Velha — ES. Atende pelo WhatsApp (27) 99577-4545.',
      ],
      links: [
        { kind: 'whatsapp', unit: 'aribiri', label: 'WhatsApp da unidade Aribiri' },
        { kind: 'map', unit: 'aribiri', label: 'Ver no mapa' },
      ],
    },
    {
      id: 'escolher-unidade',
      question: 'Como escolher a unidade para fazer meu pedido?',
      answer: [
        'Escolha a unidade que for mais prática para você: Maracanã, em Cariacica, ou Gaivotas e Aribiri, em Vila Velha. Cada uma tem o seu próprio WhatsApp.',
        'Se tiver dúvida, chame qualquer uma das unidades pelo WhatsApp e pergunte.',
      ],
      links: [{ kind: 'anchor', href: '#unidades', label: 'Ver as três unidades' }],
    },
    {
      id: 'botijao-p13',
      question: 'A Maracanã Gases trabalha com botijão P13?',
      answer: [
        'Sim. A Maracanã Gases comercializa o botijão de gás de cozinha P13, de 13 kg, da Liquigás. Fale com a unidade pelo WhatsApp para pedir a troca do botijão vazio ou a compra de um novo.',
      ],
      links: [{ kind: 'picker', label: 'Pedir P13 pelo WhatsApp', product: 'gás de cozinha P13' }],
    },
    {
      id: 'cilindro-p45',
      question: 'A Maracanã Gases comercializa cilindro P45?',
      answer: [
        'Sim. A Maracanã Gases comercializa o cilindro de gás P45, de 45 kg, indicado para quem usa mais gás. Fale com a unidade escolhida pelo WhatsApp para fazer o pedido.',
      ],
      links: [{ kind: 'picker', label: 'Pedir P45 pelo WhatsApp', product: 'gás P45' }],
    },
  ] satisfies Faq[],

  nav: [
    { label: 'Produtos', href: '#produtos' },
    { label: 'Unidades', href: '#unidades' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Dúvidas', href: '#perguntas' },
    { label: 'Contato', href: '#contato' },
  ],
};

export type Business = typeof business;
