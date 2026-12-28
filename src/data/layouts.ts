import {
  PROJECT_IMAGES,
  type Lang,
  type SegmentKey,
  type SiteTypeKey,
} from './translations';

export type LayoutPresetId = 'tattoo' | 'clinic' | 'restaurant' | 'store';
export type PreviewTheme = 'dark' | 'light';
export type PreviewDevice = 'desktop' | 'mobile';
export type PreviewFontId = 'modern' | 'clean' | 'editorial';

export interface AccentSwatch {
  id: string;
  hex: string;
  inkHex: string;
  labelPt: string;
  labelEn: string;
}

export const ACCENT_SWATCHES: AccentSwatch[] = [
  { id: 'neon', hex: '#3BFF7A', inkHex: '#06130A', labelPt: 'Verde Neon', labelEn: 'Neon Green' },
  { id: 'blue', hex: '#3B82F6', inkHex: '#FFFFFF', labelPt: 'Azul Elétrico', labelEn: 'Electric Blue' },
  { id: 'amber', hex: '#F59E0B', inkHex: '#181002', labelPt: 'Âmbar', labelEn: 'Amber' },
  { id: 'coral', hex: '#F97316', inkHex: '#FFFFFF', labelPt: 'Terracota', labelEn: 'Coral' },
  { id: 'mono', hex: '#F5F5F7', inkHex: '#0B0B0D', labelPt: 'Monocromático', labelEn: 'Monochrome' },
];

export interface FontOption {
  id: PreviewFontId;
  className: string;
  labelPt: string;
  labelEn: string;
}

export const FONT_OPTIONS: FontOption[] = [
  { id: 'modern', className: 'font-display', labelPt: 'Moderna', labelEn: 'Modern' },
  { id: 'clean', className: 'font-sans', labelPt: 'Limpa', labelEn: 'Clean' },
  { id: 'editorial', className: 'font-serif', labelPt: 'Editorial', labelEn: 'Editorial' },
];

export interface LayoutSectionToggles {
  heroImage: boolean;
  services: boolean;
  reviews: boolean;
  location: boolean;
  floatingWhatsapp: boolean;
}

export interface PresetServiceItem {
  title: string;
  detail: string;
  price: string;
}

export interface PresetReviewItem {
  author: string;
  text: string;
}

export interface LayoutPresetContent {
  id: LayoutPresetId;
  tabLabel: string;
  categoryLabel: string;
  defaultTheme: PreviewTheme;
  defaultAccentId: string;
  defaultFont: PreviewFontId;
  image: string;
  businessName: string;
  tagline: string;
  headline: string;
  subtitle: string;
  ctaText: string;
  secondaryText: string;
  navItems: string[];
  servicesHeading: string;
  services: PresetServiceItem[];
  reviewsHeading: string;
  reviews: PresetReviewItem[];
  address: string;
  hours: string;
  recommendedSegment: SegmentKey;
  recommendedSiteType: SiteTypeKey;
  whatsappGreeting: string;
}

export interface LayoutPlaygroundCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  controlsTitle: string;
  presetLabel: string;
  deviceLabel: string;
  desktopLabel: string;
  mobileLabel: string;
  themeLabel: string;
  darkLabel: string;
  lightLabel: string;
  accentLabel: string;
  fontLabel: string;
  contentLabel: string;
  businessNameLabel: string;
  businessNamePlaceholder: string;
  headlineLabel: string;
  subtitleLabel: string;
  ctaLabel: string;
  sectionsLabel: string;
  toggles: {
    heroImage: string;
    services: string;
    reviews: string;
    location: string;
    floatingWhatsapp: string;
  };
  resetBtn: string;
  previewBadge: string;
  previewFeedbackTitle: string;
  previewFeedbackClose: string;
  previewClickHint: string;
  useLayoutBtn: string;
  sendWhatsappBtn: string;
  summaryPrefix: string;
  themeSummaryLabel: string;
  accentSummaryLabel: string;
  fontSummaryLabel: string;
  deviceSummaryNote: string;
  presets: LayoutPresetContent[];
}

export const layoutPlaygroundCopy: Record<Lang, LayoutPlaygroundCopy> = {
  pt: {
    eyebrow: 'Laboratório de layouts',
    title: 'Teste um modelo pronto e personalize ao vivo.',
    subtitle:
      'Escolha um layout predefinido, troque cores, tema escuro ou claro, edite o nome da sua empresa e ligue ou desligue seções para ver exatamente como seu site pode funcionar.',
    controlsTitle: 'Personalize a prévia',
    presetLabel: 'Modelo base',
    deviceLabel: 'Visualização',
    desktopLabel: 'Desktop',
    mobileLabel: 'Mobile',
    themeLabel: 'Tema',
    darkLabel: 'Escuro',
    lightLabel: 'Claro',
    accentLabel: 'Cor de destaque',
    fontLabel: 'Estilo de fonte',
    contentLabel: 'Textos do seu negócio',
    businessNameLabel: 'Nome da empresa',
    businessNamePlaceholder: 'Digite o nome da sua empresa',
    headlineLabel: 'Título principal',
    subtitleLabel: 'Subtítulo curto',
    ctaLabel: 'Texto do botão',
    sectionsLabel: 'Blocos visíveis na página',
    toggles: {
      heroImage: 'Imagem de destaque',
      services: 'Serviços / Cardápio',
      reviews: 'Depoimentos de clientes',
      location: 'Endereço e horário',
      floatingWhatsapp: 'Botão flutuante do WhatsApp',
    },
    resetBtn: 'Restaurar modelo',
    previewBadge: 'Prévia interativa',
    previewFeedbackTitle: 'Simulação de clique',
    previewFeedbackClose: 'Fechar aviso',
    previewClickHint: 'Clique nos botões ou serviços dentro da prévia para testar a experiência do cliente.',
    useLayoutBtn: 'Usar este layout no orçamento',
    sendWhatsappBtn: 'Enviar configuração no WhatsApp',
    summaryPrefix: 'Layout personalizado no simulador',
    themeSummaryLabel: 'Tema',
    accentSummaryLabel: 'Cor',
    fontSummaryLabel: 'Fonte',
    deviceSummaryNote: 'No site real, o design se adapta automaticamente ao celular e ao computador.',
    presets: [
      {
        id: 'tattoo',
        tabLabel: 'Estúdio / Barbearia',
        categoryLabel: 'Editorial Escuro',
        defaultTheme: 'dark',
        defaultAccentId: 'neon',
        defaultFont: 'modern',
        image: PROJECT_IMAGES.tattoo,
        businessName: 'Traço Fino Studio',
        tagline: 'Tatuagem autoral & piercing',
        headline: 'Arte na pele com traço preciso e atendimento reservado.',
        subtitle:
          'Conheça nosso portfólio, tire dúvidas sobre tamanho e orçamento e agende sua sessão direto pelo WhatsApp.',
        ctaText: 'Agendar no WhatsApp',
        secondaryText: 'Ver portfólio',
        navItems: ['Início', 'Trabalhos', 'Estúdio', 'Contato'],
        servicesHeading: 'Estilos e serviços',
        services: [
          { title: 'Fine Line & Botânico', detail: 'Traços delicados e exclusivos', price: 'A partir de R$ 250' },
          { title: 'Blackwork & Geométrico', detail: 'Projetos sob medida no seu estilo', price: 'Sob consulta' },
          { title: 'Reforma & Cobertura', detail: 'Avaliação presencial ou por foto', price: 'Orçamento grátis' },
        ],
        reviewsHeading: 'Quem já tatuou',
        reviews: [
          { author: 'Camila R.', text: 'Ambiente super limpo e atendimento rápido pelo WhatsApp. Amei o resultado.' },
          { author: 'Rafael M.', text: 'Consegui ver os estilos no site e já cheguei com a ideia pronta.' },
        ],
        address: 'Rua Augusta, 1420 · Jardins, São Paulo',
        hours: 'Ter a Sáb · 10h às 20h',
        recommendedSegment: 'studio_clinic',
        recommendedSiteType: 'portfolio_menu',
        whatsappGreeting: 'Olá! Vi o site e quero fazer um orçamento de tatuagem.',
      },
      {
        id: 'clinic',
        tabLabel: 'Clínica / Estética',
        categoryLabel: 'Claro & Confiança',
        defaultTheme: 'light',
        defaultAccentId: 'blue',
        defaultFont: 'clean',
        image: PROJECT_IMAGES.clinic,
        businessName: 'Clínica Elevate',
        tagline: 'Odontologia & estética facial',
        headline: 'Cuidado especializado para o seu sorriso e bem-estar.',
        subtitle:
          'Agende sua avaliação com nossa equipe em poucos segundos e conheça cada tratamento com transparência.',
        ctaText: 'Marcar avaliação',
        secondaryText: 'Tratamentos',
        navItems: ['Início', 'Tratamentos', 'Equipe', 'Agendar'],
        servicesHeading: 'Principais tratamentos',
        services: [
          { title: 'Avaliação & Limpeza', detail: 'Diagnóstico completo e preventivo', price: 'Agende online' },
          { title: 'Lentes & Clareamento', detail: 'Resultados naturais e planejados', price: 'Sob avaliação' },
          { title: 'Harmonização Facial', detail: 'Protocolos sutis e seguros', price: 'Consulta prévia' },
        ],
        reviewsHeading: 'Pacientes recomendam',
        reviews: [
          { author: 'Fernanda S.', text: 'Site passa muita segurança. Consegui agendar minha consulta sem esperar retorno.' },
          { author: 'Gustavo L.', text: 'Equipe atenciosa e clínica impecável do início ao fim.' },
        ],
        address: 'Av. Paulista, 980 · Bela Vista, São Paulo',
        hours: 'Seg a Sex · 08h às 19h',
        recommendedSegment: 'studio_clinic',
        recommendedSiteType: 'institutional',
        whatsappGreeting: 'Olá! Gostaria de agendar uma avaliação na clínica.',
      },
      {
        id: 'restaurant',
        tabLabel: 'Restaurante / Café',
        categoryLabel: 'Cardápio & Reserva',
        defaultTheme: 'dark',
        defaultAccentId: 'amber',
        defaultFont: 'editorial',
        image: PROJECT_IMAGES.restaurant,
        businessName: 'Aurora Bistrô',
        tagline: 'Cozinha autoral & vinhos',
        headline: 'Ingredientes frescos, forno a lenha e mesa reservada.',
        subtitle:
          'Explore os destaques da temporada e garanta sua mesa para o almoço ou jantar direto pelo WhatsApp.',
        ctaText: 'Reservar mesa',
        secondaryText: 'Ver cardápio',
        navItems: ['Menu', 'Reservas', 'História', 'Como chegar'],
        servicesHeading: 'Destaques do cardápio',
        services: [
          { title: 'Magret ao Molho de Frutas', detail: 'Purê cremoso e redução artesanal', price: 'R$ 89' },
          { title: 'Risoto de Cogumelos', detail: 'Azeite trufado e parmesão 18 meses', price: 'R$ 74' },
          { title: 'Tarte de Chocolate 70%', detail: 'Cacau brasileiro e flor de sal', price: 'R$ 38' },
        ],
        reviewsHeading: 'Opinião dos clientes',
        reviews: [
          { author: 'Mariana T.', text: 'Cardápio fácil de abrir no celular e reserva confirmada em minutos.' },
          { author: 'Henrique P.', text: 'Pratos lindos e ambiente acolhedor para comemorar datas especiais.' },
        ],
        address: 'Rua Harmonia, 315 · Vila Madalena, São Paulo',
        hours: 'Ter a Dom · 12h às 23h',
        recommendedSegment: 'restaurant_cafe',
        recommendedSiteType: 'portfolio_menu',
        whatsappGreeting: 'Olá! Gostaria de reservar uma mesa no restaurante.',
      },
      {
        id: 'store',
        tabLabel: 'Loja / Serviços',
        categoryLabel: 'Vitrine Rápida',
        defaultTheme: 'dark',
        defaultAccentId: 'coral',
        defaultFont: 'modern',
        image: PROJECT_IMAGES.barbershop,
        businessName: 'Blackstone Store',
        tagline: 'Curadoria local & atendimento direto',
        headline: 'Qualidade no detalhe, pronta para retirada ou entrega hoje.',
        subtitle:
          'Confira nossas linhas mais procuradas e finalize seu pedido ou orçamento com atendimento humano no WhatsApp.',
        ctaText: 'Pedir pelo WhatsApp',
        secondaryText: 'Ver catálogo',
        navItems: ['Início', 'Produtos', 'Sobre', 'Contato'],
        servicesHeading: 'Mais procurados',
        services: [
          { title: 'Linha Essencial', detail: 'Itens selecionados para o dia a dia', price: 'A partir de R$ 90' },
          { title: 'Pacotes & Presentes', detail: 'Opções prontas com embalagem especial', price: 'R$ 165' },
          { title: 'Atendimento Sob Medida', detail: 'Recomendação rápida pelo WhatsApp', price: 'Sem custo' },
        ],
        reviewsHeading: 'Quem compra volta',
        reviews: [
          { author: 'Bruno C.', text: 'Muito prático escolher pelo site e já finalizar direto no WhatsApp.' },
          { author: 'Patrícia O.', text: 'Entrega rápida no mesmo dia e atendimento excelente.' },
        ],
        address: 'Rua Oscar Freire, 640 · Pinheiros, São Paulo',
        hours: 'Seg a Sáb · 09h às 19h',
        recommendedSegment: 'store',
        recommendedSiteType: 'landing_page',
        whatsappGreeting: 'Olá! Vi o catálogo no site e quero saber mais detalhes.',
      },
    ],
  },
  en: {
    eyebrow: 'Layout playground',
    title: 'Try a predefined layout and customize it live.',
    subtitle:
      'Pick a starting template, switch colors and dark or light theme, edit your business name, and toggle page blocks to see exactly how your site will work.',
    controlsTitle: 'Customize preview',
    presetLabel: 'Starting template',
    deviceLabel: 'Viewport',
    desktopLabel: 'Desktop',
    mobileLabel: 'Mobile',
    themeLabel: 'Theme',
    darkLabel: 'Dark',
    lightLabel: 'Light',
    accentLabel: 'Accent color',
    fontLabel: 'Font style',
    contentLabel: 'Your business copy',
    businessNameLabel: 'Business name',
    businessNamePlaceholder: 'Enter your business name',
    headlineLabel: 'Main headline',
    subtitleLabel: 'Short subtitle',
    ctaLabel: 'Button label',
    sectionsLabel: 'Visible page sections',
    toggles: {
      heroImage: 'Hero photo',
      services: 'Services / Menu',
      reviews: 'Client reviews',
      location: 'Address & hours',
      floatingWhatsapp: 'Floating WhatsApp button',
    },
    resetBtn: 'Reset template',
    previewBadge: 'Interactive preview',
    previewFeedbackTitle: 'Click simulation',
    previewFeedbackClose: 'Dismiss',
    previewClickHint: 'Click buttons or services inside the preview to test the visitor flow.',
    useLayoutBtn: 'Use this layout in my quote',
    sendWhatsappBtn: 'Send setup on WhatsApp',
    summaryPrefix: 'Custom layout from playground',
    themeSummaryLabel: 'Theme',
    accentSummaryLabel: 'Accent',
    fontSummaryLabel: 'Font',
    deviceSummaryNote: 'On the real website, the layout adapts smoothly to both phone and desktop.',
    presets: [
      {
        id: 'tattoo',
        tabLabel: 'Studio / Barber',
        categoryLabel: 'Dark Editorial',
        defaultTheme: 'dark',
        defaultAccentId: 'neon',
        defaultFont: 'modern',
        image: PROJECT_IMAGES.tattoo,
        businessName: 'Traço Fino Studio',
        tagline: 'Custom tattoo & piercing',
        headline: 'Precision skin art with private, one-on-one booking.',
        subtitle:
          'Browse our portfolio, ask about sizing and pricing, and book your session directly via WhatsApp.',
        ctaText: 'Book on WhatsApp',
        secondaryText: 'View portfolio',
        navItems: ['Home', 'Work', 'Studio', 'Contact'],
        servicesHeading: 'Styles & services',
        services: [
          { title: 'Fine Line & Botanical', detail: 'Delicate custom linework pieces', price: 'From $90' },
          { title: 'Blackwork & Geometric', detail: 'Tailored projects built for you', price: 'Custom quote' },
          { title: 'Cover-up & Touch-up', detail: 'Quick photo or in-person review', price: 'Free estimate' },
        ],
        reviewsHeading: 'Client feedback',
        reviews: [
          { author: 'Camila R.', text: 'Spotless studio and super quick booking through WhatsApp. Loved the piece.' },
          { author: 'Rafael M.', text: 'Browsing styles on the site made it easy to arrive with my idea ready.' },
        ],
        address: '1420 Augusta St · Midtown',
        hours: 'Tue–Sat · 10am to 8pm',
        recommendedSegment: 'studio_clinic',
        recommendedSiteType: 'portfolio_menu',
        whatsappGreeting: 'Hi! I saw your website and would like a tattoo quote.',
      },
      {
        id: 'clinic',
        tabLabel: 'Clinic / Aesthetics',
        categoryLabel: 'Clean & Trust',
        defaultTheme: 'light',
        defaultAccentId: 'blue',
        defaultFont: 'clean',
        image: PROJECT_IMAGES.clinic,
        businessName: 'Elevate Clinic',
        tagline: 'Dental & aesthetic care',
        headline: 'Specialized care designed around your comfort and smile.',
        subtitle:
          'Schedule an initial evaluation in seconds and explore every treatment clearly before visiting.',
        ctaText: 'Book evaluation',
        secondaryText: 'Treatments',
        navItems: ['Home', 'Treatments', 'Team', 'Book'],
        servicesHeading: 'Core treatments',
        services: [
          { title: 'Check-up & Cleaning', detail: 'Complete preventive assessment', price: 'Book online' },
          { title: 'Veneers & Whitening', detail: 'Natural, carefully planned results', price: 'By consult' },
          { title: 'Facial Aesthetics', detail: 'Subtle, certified protocols', price: 'Initial visit' },
        ],
        reviewsHeading: 'Patient reviews',
        reviews: [
          { author: 'Hannah S.', text: 'Clean site that inspires trust. Booking my appointment took under a minute.' },
          { author: 'Daniel L.', text: 'Thoughtful specialists and calm environment from start to finish.' },
        ],
        address: '980 Paulista Ave · Downtown',
        hours: 'Mon–Fri · 8am to 7pm',
        recommendedSegment: 'studio_clinic',
        recommendedSiteType: 'institutional',
        whatsappGreeting: 'Hi! I would like to book an evaluation at the clinic.',
      },
      {
        id: 'restaurant',
        tabLabel: 'Restaurant / Café',
        categoryLabel: 'Menu & Booking',
        defaultTheme: 'dark',
        defaultAccentId: 'amber',
        defaultFont: 'editorial',
        image: PROJECT_IMAGES.restaurant,
        businessName: 'Aurora Bistro',
        tagline: 'Seasonal kitchen & wine',
        headline: 'Fresh local ingredients, wood fire, and your table ready.',
        subtitle:
          'Explore seasonal highlights and reserve your table for lunch or dinner directly on WhatsApp.',
        ctaText: 'Reserve a table',
        secondaryText: 'See menu',
        navItems: ['Menu', 'Reserve', 'Story', 'Directions'],
        servicesHeading: 'Menu highlights',
        services: [
          { title: 'Wood-Fired Duck Breast', detail: 'Silky purée and berry reduction', price: '$34' },
          { title: 'Wild Mushroom Risotto', detail: 'Truffle oil and aged parmesan', price: '$26' },
          { title: '70% Chocolate Tart', detail: 'Single-origin cocoa and sea salt', price: '$14' },
        ],
        reviewsHeading: 'Guest impressions',
        reviews: [
          { author: 'Rachel T.', text: 'Menu loads instantly on mobile and our reservation was confirmed in minutes.' },
          { author: 'Mark P.', text: 'Thoughtful plates and warm atmosphere for evening gatherings.' },
        ],
        address: '315 Harmony St · Westside',
        hours: 'Tue–Sun · 12pm to 11pm',
        recommendedSegment: 'restaurant_cafe',
        recommendedSiteType: 'portfolio_menu',
        whatsappGreeting: 'Hi! I would like to reserve a table at the restaurant.',
      },
      {
        id: 'store',
        tabLabel: 'Shop / Services',
        categoryLabel: 'Quick Showcase',
        defaultTheme: 'dark',
        defaultAccentId: 'coral',
        defaultFont: 'modern',
        image: PROJECT_IMAGES.barbershop,
        businessName: 'Blackstone Store',
        tagline: 'Local curation & direct service',
        headline: 'Crafted essentials ready for pickup or same-day delivery.',
        subtitle:
          'Browse our most requested lines and place your order or inquiry directly on WhatsApp.',
        ctaText: 'Order on WhatsApp',
        secondaryText: 'Browse catalog',
        navItems: ['Home', 'Catalog', 'About', 'Contact'],
        servicesHeading: 'Most requested',
        services: [
          { title: 'Essential Line', detail: 'Selected staples for everyday use', price: 'From $28' },
          { title: 'Gift Sets & Bundles', detail: 'Curated options ready to wrap', price: '$54' },
          { title: 'Personal Assistance', detail: 'Fast recommendation via WhatsApp', price: 'Complimentary' },
        ],
        reviewsHeading: 'Repeat buyers',
        reviews: [
          { author: 'Brian C.', text: 'Super easy to browse items on the site and finish the order on WhatsApp.' },
          { author: 'Olivia R.', text: 'Fast local delivery and friendly communication.' },
        ],
        address: '640 Oakwood Ave · Central',
        hours: 'Mon–Sat · 9am to 7pm',
        recommendedSegment: 'store',
        recommendedSiteType: 'landing_page',
        whatsappGreeting: 'Hi! I saw your catalog on the website and want more details.',
      },
    ],
  },
};
