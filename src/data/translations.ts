export type Lang = 'pt' | 'en';

export type SegmentKey =
  | 'studio_clinic'
  | 'restaurant_cafe'
  | 'store'
  | 'services'
  | 'other';

export type SiteTypeKey =
  | 'landing_page'
  | 'institutional'
  | 'portfolio_menu'
  | 'ads_social'
  | 'custom_images'
  | 'brand_design'
  | 'site_support'
  | 'custom_solutions'
  | 'other';

export type ProjectCategory = 'all' | 'tattoo' | 'barbershop' | 'restaurant' | 'clinic';

export interface ProjectItem {
  id: Exclude<ProjectCategory, 'all'>;
  image: string;
  title: string;
  segment: string;
  deliveryTag: string;
  summary: string;
  highlights: string[];
  recommendedSegment: SegmentKey;
  recommendedSiteType: SiteTypeKey;
  demoDomain: string;
  metric: string;
}

export interface TranslationContent {
  metaTitle: string;
  nav: {
    services: string;
    projects: string;
    howItWorks: string;
    quote: string;
    faq: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    langLabel: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    metaPoints: string[];
    imageAlt: string;
    imageCaption: string;
  };
  niches: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      title: string;
      examples: string;
      description: string;
    }>;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      number: string;
      title: string;
      description: string;
      detail: string;
    }>;
    catalogEyebrow: string;
    catalogTitle: string;
    catalogSubtitle: string;
    catalogCta: string;
    catalog: Array<{
      id: string;
      title: string;
      description: string;
      siteType: SiteTypeKey;
    }>;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filters: Array<{ key: ProjectCategory; label: string }>;
    inspectLabel: string;
    modalClose: string;
    modalHighlightsTitle: string;
    modalCta: string;
    modalSampleNote: string;
    items: ProjectItem[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
      duration: string;
    }>;
  };
  comparison: {
    eyebrow: string;
    title: string;
    subtitle: string;
    withoutTitle: string;
    withTitle: string;
    rows: Array<{
      aspect: string;
      without: string;
      withSite: string;
    }>;
  };
  quote: {
    eyebrow: string;
    title: string;
    subtitle: string;
    benefitsTitle: string;
    benefits: string[];
    directContactLabel: string;
    directWhatsappText: string;
    fields: {
      name: string;
      namePlaceholder: string;
      business: string;
      businessPlaceholder: string;
      segment: string;
      segmentPlaceholder: string;
      contact: string;
      contactPlaceholder: string;
      siteType: string;
      siteTypePlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    segments: Array<{ value: SegmentKey; label: string }>;
    siteTypes: Array<{ value: SiteTypeKey; label: string }>;
    submitBtn: string;
    whatsappBtn: string;
    helperNote: string;
    errors: {
      name: string;
      business: string;
      segment: string;
      contact: string;
      contactInvalid: string;
      siteType: string;
    };
    success: {
      title: string;
      message: string;
      summaryLabel: string;
      whatsappFollowUp: string;
      newRequestBtn: string;
    };
    whatsappIntro: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  finalCta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryBtn: string;
    secondaryBtn: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    servicesTitle: string;
    socialTitle: string;
    languageTitle: string;
    rights: string;
  };
}

export const WHATSAPP_NUMBER = '5511993258005';

export const PROJECT_IMAGES = {
  hero: '/src/assets/images/hero_studio_showcase_1798478013869.jpg',
  tattoo: '/src/assets/images/mockup_tattoo_studio_1798478014068.jpg',
  barbershop: '/src/assets/images/mockup_barbershop_1798478013415.jpg',
  restaurant: '/src/assets/images/mockup_restaurant_1798478014627.jpg',
  clinic: '/src/assets/images/mockup_clinic_1798478014487.jpg',
} as const;

export const translations: Record<Lang, TranslationContent> = {
  pt: {
    metaTitle: 'Kweb — Sites profissionais que geram clientes no WhatsApp',
    nav: {
      services: 'Serviços',
      projects: 'Projetos',
      howItWorks: 'Como Funciona',
      quote: 'Orçamento',
      faq: 'FAQ',
      cta: 'Pedir Prévia Gratuita',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      langLabel: 'Selecionar idioma',
    },
    hero: {
      kicker: 'Estúdio digital para negócios locais',
      title: 'Sites profissionais que transformam visitantes em clientes no WhatsApp.',
      subtitle:
        'Criação de sites rápidos, modernos e sob medida para empresas e comércios locais que ainda não têm uma presença própria na internet.',
      primaryCta: 'Quero uma prévia gratuita',
      secondaryCta: 'Ver projetos',
      metaPoints: [
        'Prévia sem compromisso',
        'Entrega em 2 dias úteis',
        'Foco em mobile e Google',
      ],
      imageAlt: 'Notebook e smartphone exibindo site moderno desenvolvido pela Kweb em fundo escuro',
      imageCaption: 'Desktop e mobile projetados juntos para conversão rápida',
    },
    niches: {
      eyebrow: 'Para quem é',
      title: 'Feito para quem precisa passar confiança logo no primeiro clique.',
      subtitle:
        'Trabalhamos com empresas locais que vendem pelo atendimento próximo e querem parar de depender apenas do algoritmo das redes sociais.',
      items: [
        {
          id: 'studios',
          title: 'Estúdios e Clínicas',
          examples: 'Tatuagem · Barbearia · Odontologia · Estética',
          description:
            'Mostre portfólio, ambiente, especialidades e facilite agendamentos diretos pelo WhatsApp.',
        },
        {
          id: 'food',
          title: 'Restaurantes e Cafés',
          examples: 'Bistrôs · Pizzarias · Cafeterias · Docerias',
          description:
            'Cardápio digital leve, fotos apetitosas, horários, localização no mapa e reservas em um toque.',
        },
        {
          id: 'retail',
          title: 'Lojas Locais',
          examples: 'Moda · Óticas · Decor · Pet shops',
          description:
            'Vitrine organizada por categorias para o cliente conferir produtos e chamar no WhatsApp antes de visitar.',
        },
        {
          id: 'services',
          title: 'Prestadores de Serviço',
          examples: 'Arquitetos · Advogados · Oficinas · Consultores',
          description:
            'Apresente seus serviços com clareza, gere autoridade no Google e receba pedidos de orçamento qualificados.',
        },
      ],
    },
    services: {
      eyebrow: 'O que está incluso',
      title: 'Tudo o que seu site precisa para vender desde o primeiro dia.',
      subtitle:
        'Sem pacotes confusos nem mensalidades escondidas. Entregamos uma página enxuta, veloz e pensada para gerar contatos reais.',
      items: [
        {
          number: '01',
          title: 'Design Exclusivo e Responsivo',
          description:
            'Visual desenhado para a identidade da sua marca, com leitura confortável e navegação fluida no celular, tablet e desktop.',
          detail: 'Adaptado ao seu nicho',
        },
        {
          number: '02',
          title: 'Botão Direto para WhatsApp',
          description:
            'Chamadas estratégicas ao longo da página com mensagem já preenchida para encurtar o caminho entre dúvida e orçamento.',
          detail: 'Conversão em um toque',
        },
        {
          number: '03',
          title: 'Otimizado para Google e Velocidade',
          description:
            'Estrutura limpa, títulos semânticos e imagens leves para carregar instantaneamente no 4G e melhorar sua presença nas buscas.',
          detail: 'SEO local configurado',
        },
        {
          number: '04',
          title: 'Portfólio e Localização Integrados',
          description:
            'Galeria organizada de trabalhos, serviços ou cardápio, além de mapa interativo, horários de funcionamento e redes sociais.',
          detail: 'Tudo em um só lugar',
        },
      ],
      catalogEyebrow: 'Serviços completos',
      catalogTitle: 'Outras soluções digitais para fazer sua marca crescer.',
      catalogSubtitle:
        'Além da criação do site, você pode contar com a Kweb para cuidar do visual, divulgação e suporte contínuo.',
      catalogCta: 'Pedir orçamento',
      catalog: [
        {
          id: 'web_creation',
          title: 'Criação de sites profissionais',
          description:
            'Landing pages, sites institucionais e vitrines digitais rápidos e prontos para gerar contatos.',
          siteType: 'institutional',
        },
        {
          id: 'ads_social',
          title: 'Publis e publicidade digital',
          description:
            'Peças e criativos estratégicos para campanhas no Instagram, Facebook e Google focados em conversão.',
          siteType: 'ads_social',
        },
        {
          id: 'custom_images',
          title: 'Criação de imagens personalizadas',
          description:
            'Imagens sob medida para banners, catálogos, cardápios e divulgação sem depender de fotos genéricas.',
          siteType: 'custom_images',
        },
        {
          id: 'graphic_design',
          title: 'Design gráfico',
          description:
            'Artes para redes sociais, apresentações, materiais promocionais, cartões e cardápios digitais.',
          siteType: 'brand_design',
        },
        {
          id: 'visual_identity',
          title: 'Identidade visual',
          description:
            'Criação de logotipo, paleta de cores e tipografia para deixar sua empresa reconhecível em todo lugar.',
          siteType: 'brand_design',
        },
        {
          id: 'site_maintenance',
          title: 'Manutenção de sites',
          description:
            'Correção de erros, otimização de velocidade, troca de fotos/textos e atualização de páginas já existentes.',
          siteType: 'site_support',
        },
        {
          id: 'site_support',
          title: 'Suporte técnico contínuo',
          description:
            'Acompanhamento com domínio, hospedagem, SSL, backups e atendimento rápido sempre que precisar ajustar algo.',
          siteType: 'site_support',
        },
        {
          id: 'custom_solutions',
          title: 'Soluções personalizadas',
          description:
            'Páginas especiais, integrações com WhatsApp, catálogos filtráveis e projetos sob medida para o seu fluxo.',
          siteType: 'custom_solutions',
        },
      ],
    },
    projects: {
      eyebrow: 'Projetos e exemplos',
      title: 'Modelos sob medida para diferentes segmentos locais.',
      subtitle:
        'Cada layout abaixo demonstra como organizamos fotos, serviços e contato direto para transformar visitas em agendamentos.',
      filterAll: 'Todos',
      filters: [
        { key: 'all', label: 'Todos' },
        { key: 'tattoo', label: 'Tatuagem' },
        { key: 'barbershop', label: 'Barbearia' },
        { key: 'restaurant', label: 'Restaurante' },
        { key: 'clinic', label: 'Clínica' },
      ],
      inspectLabel: 'Ver detalhes',
      modalClose: 'Fechar',
      modalHighlightsTitle: 'O que este projeto inclui',
      modalCta: 'Quero um site nesse estilo',
      modalSampleNote: 'Projeto demonstrativo Kweb',
      items: [
        {
          id: 'tattoo',
          image: PROJECT_IMAGES.tattoo,
          title: 'Traço Fino Studio',
          segment: 'Estúdio de Tatuagem',
          deliveryTag: 'Entregue em 2 dias úteis',
          summary:
            'Site em tema escuro com galeria de trabalhos fine line, apresentação dos artistas e botão direto para orçamentos de tatuagem no WhatsApp.',
          highlights: [
            'Galeria filtrável por estilo (fine line, botânico, geométrico)',
            'Botão de orçamento já com tamanho e local do corpo',
            'Seção de cuidados pré e pós-sessão para reduzir dúvidas',
            'Integração com localização e horários do estúdio',
          ],
          recommendedSegment: 'studio_clinic',
          recommendedSiteType: 'portfolio_menu',
          demoDomain: 'tracofino.studio',
          metric: 'Foco em agendamento rápido',
        },
        {
          id: 'barbershop',
          image: PROJECT_IMAGES.barbershop,
          title: 'Blackstone Barbearia',
          segment: 'Barbearia',
          deliveryTag: 'Entregue em 2 dias úteis',
          summary:
            'Presença sóbria e marcante para barbearia premium, reunindo tabela de serviços, ambiente, equipe e agendamento simplificado no celular.',
          highlights: [
            'Lista clara de cortes, barba e pacotes com duração estimada',
            'Botão de agendamento fixo para mobile e desktop',
            'Galeria editorial do espaço e avaliações de clientes',
            'Mapa integrado para quem busca barbearia no bairro',
          ],
          recommendedSegment: 'studio_clinic',
          recommendedSiteType: 'landing_page',
          demoDomain: 'blackstonebarbers.com.br',
          metric: 'Experiência mobile-first',
        },
        {
          id: 'restaurant',
          image: PROJECT_IMAGES.restaurant,
          title: 'Aurora Bistrô',
          segment: 'Restaurante',
          deliveryTag: 'Entregue em 2 dias úteis',
          summary:
            'Página gastronômica minimalista que valoriza a fotografia dos pratos, organiza o cardápio digital e facilita reservas de mesa pelo WhatsApp.',
          highlights: [
            'Destaque para pratos sazonais e menu de bebidas',
            'Botão de reserva rápida com data e número de pessoas',
            'Horários de atendimento e rota direta no Google Maps',
            'Carregamento ultrarrápido via QR Code na mesa',
          ],
          recommendedSegment: 'restaurant_cafe',
          recommendedSiteType: 'portfolio_menu',
          demoDomain: 'aurorabistro.com.br',
          metric: 'Cardápio leve no 4G',
        },
        {
          id: 'clinic',
          image: PROJECT_IMAGES.clinic,
          title: 'Clínica Elevate',
          segment: 'Clínica e Estética',
          deliveryTag: 'Entregue em 2 dias úteis',
          summary:
            'Visual limpo e acolhedor para clínica odontológica e estética, transmitindo credibilidade com apresentação da equipe e agendamento de avaliação.',
          highlights: [
            'Páginas e blocos organizados por tratamento',
            'Apresentação da equipe com registro profissional',
            'Formulário simples e WhatsApp direto para triagem',
            'Otimização para buscas locais no Google',
          ],
          recommendedSegment: 'studio_clinic',
          recommendedSiteType: 'institutional',
          demoDomain: 'clinicaelevate.com.br',
          metric: 'Credibilidade imediata',
        },
      ],
    },
    process: {
      eyebrow: 'Como funciona',
      title: 'Do primeiro contato ao site no ar em quatro passos simples.',
      subtitle:
        'Sem burocracia técnica. Você explica o básico sobre seu negócio e nós cuidamos da estrutura, do visual e da publicação.',
      steps: [
        {
          number: '01',
          title: 'Análise rápida do seu negócio',
          description:
            'Conversamos por 5 minutos sobre seu segmento, serviços principais, público e referências visuais.',
          duration: 'Início imediato',
        },
        {
          number: '02',
          title: 'Prévia gratuita sem compromisso',
          description:
            'Montamos uma proposta visual inicial para você ver na prática como o site da sua empresa pode ficar antes de fechar.',
          duration: 'Dia 1',
        },
        {
          number: '03',
          title: 'Ajustes e aprovação',
          description:
            'Refinamos textos, fotos, cores e botões de WhatsApp juntos até tudo ficar exatamente do seu jeito.',
          duration: 'Dia 1–2',
        },
        {
          number: '04',
          title: 'Site no ar em poucos dias',
          description:
            'Publicamos seu site com velocidade otimizada, domínio configurado e certificado de segurança pronto para receber clientes.',
          duration: '2 dias úteis',
        },
      ],
    },
    comparison: {
      eyebrow: 'Por que ter um site próprio?',
      title: 'Redes sociais atraem curiosos. Um site próprio fecha clientes.',
      subtitle:
        'O Instagram continua sendo ótimo para divulgar o dia a dia — mas um site próprio organiza sua empresa e passa muito mais segurança na hora de comprar.',
      withoutTitle: 'Só redes sociais',
      withTitle: 'Com um site da Kweb',
      rows: [
        {
          aspect: 'Credibilidade',
          without: 'Parece mais um perfil entre milhares, sujeito a dúvidas de clientes novos.',
          withSite: 'Endereço próprio (.com.br) com visual profissional que transmite autoridade.',
        },
        {
          aspect: 'Aparecer no Google',
          without: 'Quem pesquisa pelo seu serviço na região dificilmente encontra seu perfil.',
          withSite: 'Estrutura pensada para ranquear nas buscas locais e conectar ao Google Maps.',
        },
        {
          aspect: 'Organização',
          without: 'Preços, serviços, endereço e fotos ficam espalhados em destaques e posts antigos.',
          withSite: 'Tudo organizado em seções claras para o cliente entender em segundos o que você faz.',
        },
        {
          aspect: 'Facilidade de contato',
          without: 'Mensagens perdidas no direct e várias idas e vindas até agendar.',
          withSite: 'Botões diretos para WhatsApp já com o serviço desejado, agilizando o fechamento.',
        },
      ],
    },
    quote: {
      eyebrow: 'Solicite seu orçamento',
      title: 'Conte sobre o seu negócio e receba uma prévia gratuita.',
      subtitle:
        'Preencha os dados ao lado em menos de um minuto. Retornamos com uma proposta clara e sem compromisso.',
      benefitsTitle: 'O que você recebe ao enviar',
      benefits: [
        'Sugestão de estrutura ideal para o seu segmento',
        'Prévia visual gratuita antes de qualquer pagamento',
        'Estimativa transparente de prazo e investimento',
      ],
      directContactLabel: 'Prefere falar agora?',
      directWhatsappText: 'Chamar direto no WhatsApp',
      fields: {
        name: 'Nome completo',
        namePlaceholder: 'Ex.: Lucas Almeida',
        business: 'Nome da empresa ou negócio',
        businessPlaceholder: 'Ex.: Barbearia Central',
        segment: 'Segmento',
        segmentPlaceholder: 'Selecione seu segmento',
        contact: 'WhatsApp ou E-mail',
        contactPlaceholder: 'Ex.: (11) 99999-9999 ou voce@empresa.com',
        siteType: 'Serviço ou tipo de site desejado',
        siteTypePlaceholder: 'Selecione uma opção',
        message: 'Mensagem / Detalhes do projeto',
        messagePlaceholder:
          'Conte brevemente o que sua empresa oferece, se já tem Instagram ou alguma referência...',
      },
      segments: [
        { value: 'studio_clinic', label: 'Estúdio / Clínica' },
        { value: 'restaurant_cafe', label: 'Restaurante / Café' },
        { value: 'store', label: 'Loja' },
        { value: 'services', label: 'Serviços' },
        { value: 'other', label: 'Outro' },
      ],
      siteTypes: [
        { value: 'landing_page', label: 'Landing Page' },
        { value: 'institutional', label: 'Site Institucional' },
        { value: 'portfolio_menu', label: 'Portfólio / Cardápio' },
        { value: 'ads_social', label: 'Publis e publicidade digital' },
        { value: 'custom_images', label: 'Criação de imagens personalizadas' },
        { value: 'brand_design', label: 'Design gráfico / Identidade visual' },
        { value: 'site_support', label: 'Manutenção e suporte de sites' },
        { value: 'custom_solutions', label: 'Soluções personalizadas' },
        { value: 'other', label: 'Outro' },
      ],
      submitBtn: 'Enviar pedido de orçamento',
      whatsappBtn: 'Enviar pelo WhatsApp',
      helperNote: 'Resposta normalmente em até poucas horas em horário comercial.',
      errors: {
        name: 'Por favor, informe seu nome completo.',
        business: 'Por favor, informe o nome da sua empresa ou negócio.',
        segment: 'Selecione o segmento do seu negócio.',
        contact: 'Informe um WhatsApp ou e-mail para retorno.',
        contactInvalid: 'Digite um e-mail válido ou telefone com pelo menos 8 números.',
        siteType: 'Escolha o tipo de site desejado.',
      },
      success: {
        title: 'Pedido recebido com sucesso!',
        message:
          'Obrigado por entrar em contato com a Kweb. Vamos analisar as informações do seu negócio e retornar com sua prévia gratuita em breve.',
        summaryLabel: 'Resumo enviado',
        whatsappFollowUp: 'Agilizar atendimento no WhatsApp',
        newRequestBtn: 'Enviar outro pedido',
      },
      whatsappIntro: 'Olá, Kweb! Gostaria de solicitar uma prévia gratuita e orçamento:',
    },
    faq: {
      eyebrow: 'Perguntas frequentes',
      title: 'Dúvidas comuns antes de começar.',
      subtitle:
        'Respostas diretas para você saber exatamente como funciona o processo da Kweb.',
      items: [
        {
          question: 'Quanto tempo leva para o site ficar pronto?',
          answer:
            'A maioria dos sites fica pronta em até 2 dias úteis após a aprovação da prévia inicial e envio das fotos e informações do seu negócio.',
        },
        {
          question: 'Preciso pagar domínio e hospedagem?',
          answer:
            'Sim, o domínio (como suaempresa.com.br) é registrado no seu nome para garantir que o endereço seja 100% seu. Nós orientamos todo o processo e indicamos opções acessíveis de hospedagem rápida e segura.',
        },
        {
          question: 'A prévia é mesmo gratuita?',
          answer:
            'Sim. Preparamos uma prévia visual inicial sem compromisso para que você avalie o estilo e a estrutura antes de decidir fechar o projeto.',
        },
        {
          question: 'O site funciona bem no celular?',
          answer:
            'Com certeza. Mais de 80% dos clientes locais acessam pelo smartphone, por isso cada site da Kweb é projetado primeiro para telas menores, com botões confortáveis e carregamento rápido no 4G.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'Próximo passo',
      title: 'Quer ver como o site da sua empresa ficaria?',
      subtitle:
        'Peça sua prévia gratuita agora mesmo e dê ao seu negócio uma presença profissional à altura do serviço que você entrega.',
      primaryBtn: 'Solicitar prévia gratuita',
      secondaryBtn: 'Falar no WhatsApp',
    },
    footer: {
      tagline: 'Sites rápidos, minimalistas e sob medida para empresas locais.',
      navTitle: 'Navegação',
      servicesTitle: 'Serviços',
      socialTitle: 'Contato e redes',
      languageTitle: 'Idioma',
      rights: '© 2026 Kweb. Todos os direitos reservados.',
    },
  },
  en: {
    metaTitle: 'Kweb — Professional websites that turn visitors into WhatsApp clients',
    nav: {
      services: 'Services',
      projects: 'Projects',
      howItWorks: 'How It Works',
      quote: 'Get a Quote',
      faq: 'FAQ',
      cta: 'Request Free Preview',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      langLabel: 'Select language',
    },
    hero: {
      kicker: 'Digital studio for local businesses',
      title: 'Professional websites that turn visitors into WhatsApp clients.',
      subtitle:
        "Fast, modern, custom-built websites for local businesses that don't have their own online presence yet.",
      primaryCta: 'Get a free preview',
      secondaryCta: 'View projects',
      metaPoints: [
        'No-commitment preview',
        'Delivered in 2 business days',
        'Built for mobile & Google',
      ],
      imageAlt: 'Laptop and smartphone displaying a modern website built by Kweb on dark slate',
      imageCaption: 'Desktop and mobile crafted together for faster conversions',
    },
    niches: {
      eyebrow: 'Who it is for',
      title: 'Built for businesses that need to earn trust on the first click.',
      subtitle:
        'We partner with local businesses that win through personal service and want to stop relying solely on social media algorithms.',
      items: [
        {
          id: 'studios',
          title: 'Studios & Clinics',
          examples: 'Tattoo · Barbershop · Dental · Aesthetics',
          description:
            'Showcase your portfolio, space, and specialties while making direct WhatsApp bookings effortless.',
        },
        {
          id: 'food',
          title: 'Restaurants & Cafés',
          examples: 'Bistros · Pizzerias · Coffee Shops · Bakeries',
          description:
            'A fast digital menu with crisp food photography, opening hours, directions, and one-tap reservations.',
        },
        {
          id: 'retail',
          title: 'Local Shops',
          examples: 'Apparel · Eyewear · Decor · Pet Stores',
          description:
            'An organized showcase by category so customers browse products and message you before stopping by.',
        },
        {
          id: 'services',
          title: 'Service Providers',
          examples: 'Architects · Lawyers · Workshops · Consultants',
          description:
            'Present your services clearly, build authority on Google, and receive better-qualified inquiries.',
        },
      ],
    },
    services: {
      eyebrow: "What's included",
      title: 'Everything your website needs to bring in clients from day one.',
      subtitle:
        'No confusing bundles or hidden fees. We deliver a lean, fast page designed around real customer inquiries.',
      items: [
        {
          number: '01',
          title: 'Custom Responsive Design',
          description:
            'Tailored to your brand identity with comfortable readability and smooth navigation across phone, tablet, and desktop.',
          detail: 'Matched to your niche',
        },
        {
          number: '02',
          title: 'Direct WhatsApp Button',
          description:
            'Well-placed calls to action with prefilled messages that shorten the path from question to booked appointment.',
          detail: 'One-tap inquiries',
        },
        {
          number: '03',
          title: 'Google & Speed Optimized',
          description:
            'Clean code structure, semantic headings, and compressed visuals for instant loading on mobile data and stronger local search.',
          detail: 'Local SEO foundations',
        },
        {
          number: '04',
          title: 'Integrated Portfolio & Location',
          description:
            'An organized gallery of work, services, or menu items paired with interactive maps, business hours, and social links.',
          detail: 'All in one place',
        },
      ],
      catalogEyebrow: 'Full services',
      catalogTitle: 'More digital services to keep your brand moving.',
      catalogSubtitle:
        'Beyond building your website, Kweb supports your visuals, campaigns, and ongoing site care.',
      catalogCta: 'Request quote',
      catalog: [
        {
          id: 'web_creation',
          title: 'Professional website creation',
          description:
            'Landing pages, company websites, and digital showcases built to load fast and convert visitors.',
          siteType: 'institutional',
        },
        {
          id: 'ads_social',
          title: 'Digital ads & promos',
          description:
            'Targeted promotional creatives for Instagram, Facebook, and Google campaigns focused on inquiries.',
          siteType: 'ads_social',
        },
        {
          id: 'custom_images',
          title: 'Custom image creation',
          description:
            'Tailored visuals for hero banners, menus, catalogs, and social launches without stock-photo clichés.',
          siteType: 'custom_images',
        },
        {
          id: 'graphic_design',
          title: 'Graphic design',
          description:
            'Polished assets for social media, pitch decks, digital menus, promos, and print-ready flyers.',
          siteType: 'brand_design',
        },
        {
          id: 'visual_identity',
          title: 'Visual identity',
          description:
            'Logo systems, color palettes, and typography guidelines that keep your business recognizable.',
          siteType: 'brand_design',
        },
        {
          id: 'site_maintenance',
          title: 'Website maintenance',
          description:
            'Bug fixes, speed tuning, text/photo updates, and refinements for existing websites.',
          siteType: 'site_support',
        },
        {
          id: 'site_support',
          title: 'Ongoing technical support',
          description:
            'Hands-on help with domains, hosting, SSL certificates, backups, and quick adjustments.',
          siteType: 'site_support',
        },
        {
          id: 'custom_solutions',
          title: 'Custom solutions',
          description:
            'Special pages, WhatsApp workflows, filterable catalogs, and tailored setups for your business.',
          siteType: 'custom_solutions',
        },
      ],
    },
    projects: {
      eyebrow: 'Projects & examples',
      title: 'Custom concepts across different local industries.',
      subtitle:
        'Each showcase below illustrates how we structure photos, services, and direct messaging to turn visits into bookings.',
      filterAll: 'All',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'tattoo', label: 'Tattoo' },
        { key: 'barbershop', label: 'Barbershop' },
        { key: 'restaurant', label: 'Restaurant' },
        { key: 'clinic', label: 'Clinic' },
      ],
      inspectLabel: 'View details',
      modalClose: 'Close',
      modalHighlightsTitle: 'What this project includes',
      modalCta: 'I want a site in this style',
      modalSampleNote: 'Kweb showcase concept',
      items: [
        {
          id: 'tattoo',
          image: PROJECT_IMAGES.tattoo,
          title: 'Traço Fino Studio',
          segment: 'Tattoo Studio',
          deliveryTag: 'Delivered in 2 business days',
          summary:
            'Dark-mode portfolio for a fine-line tattoo studio featuring artist galleries and instant WhatsApp quote requests.',
          highlights: [
            'Filterable gallery by style (fine line, botanical, geometric)',
            'Quote button prefilled with piece size and placement',
            'Pre- and post-session care guide to answer common questions',
            'Integrated studio hours and map directions',
          ],
          recommendedSegment: 'studio_clinic',
          recommendedSiteType: 'portfolio_menu',
          demoDomain: 'tracofino.studio',
          metric: 'Built for fast bookings',
        },
        {
          id: 'barbershop',
          image: PROJECT_IMAGES.barbershop,
          title: 'Blackstone Barbers',
          segment: 'Barbershop',
          deliveryTag: 'Delivered in 2 business days',
          summary:
            'Sharp, grounded web presence for a modern barbershop with service pricing, studio atmosphere, and simple mobile scheduling.',
          highlights: [
            'Clear service list with haircuts, beard care, and session length',
            'Direct booking trigger across mobile and desktop',
            'Editorial studio gallery and client highlights',
            'Embedded map for neighborhood discovery',
          ],
          recommendedSegment: 'studio_clinic',
          recommendedSiteType: 'landing_page',
          demoDomain: 'blackstonebarbers.com',
          metric: 'Mobile-first flow',
        },
        {
          id: 'restaurant',
          image: PROJECT_IMAGES.restaurant,
          title: 'Aurora Bistro',
          segment: 'Restaurant',
          deliveryTag: 'Delivered in 2 business days',
          summary:
            'Minimalist dining website that highlights plated photography, streamlines the digital menu, and speeds up table reservations.',
          highlights: [
            'Seasonal dish spotlight and curated drinks menu',
            'Quick reservation flow with date and party size',
            'Opening hours and one-tap Google Maps directions',
            'Lightweight loading for table QR code scans',
          ],
          recommendedSegment: 'restaurant_cafe',
          recommendedSiteType: 'portfolio_menu',
          demoDomain: 'aurorabistro.com',
          metric: 'Fast QR menu load',
        },
        {
          id: 'clinic',
          image: PROJECT_IMAGES.clinic,
          title: 'Elevate Clinic',
          segment: 'Clinic & Aesthetics',
          deliveryTag: 'Delivered in 2 business days',
          summary:
            'Calm, trustworthy design for a dental and aesthetic clinic presenting treatments, specialists, and consultation booking.',
          highlights: [
            'Clear breakdown of treatments and specialties',
            'Doctor profiles displaying credentials and experience',
            'Short intake form paired with direct WhatsApp chat',
            'Structured for local Google search visibility',
          ],
          recommendedSegment: 'studio_clinic',
          recommendedSiteType: 'institutional',
          demoDomain: 'elevateclinic.com',
          metric: 'Instant patient trust',
        },
      ],
    },
    process: {
      eyebrow: 'How it works',
      title: 'From first message to live website in four simple steps.',
      subtitle:
        'Zero technical hassle. Tell us about your business and we handle structure, design, and launch.',
      steps: [
        {
          number: '01',
          title: 'Quick business review',
          description:
            'We take 5 minutes to understand your niche, core services, audience, and visual preferences.',
          duration: 'Instant start',
        },
        {
          number: '02',
          title: 'Free no-commitment preview',
          description:
            'We craft an initial visual preview so you can see how your business website will look before committing.',
          duration: 'Day 1',
        },
        {
          number: '03',
          title: 'Refinements and approval',
          description:
            'We fine-tune copy, photos, colors, and WhatsApp buttons together until every detail feels right.',
          duration: 'Day 1–2',
        },
        {
          number: '04',
          title: 'Live in just a few days',
          description:
            'We launch your site with fast performance, domain setup, and SSL security ready for real visitors.',
          duration: '2 business days',
        },
      ],
    },
    comparison: {
      eyebrow: 'Why own your website?',
      title: 'Social media attracts browsers. Your own site closes clients.',
      subtitle:
        'Instagram stays great for daily updates—but a dedicated website organizes your business and builds real trust before someone messages you.',
      withoutTitle: 'Social media only',
      withTitle: 'With a Kweb website',
      rows: [
        {
          aspect: 'Credibility',
          without: 'Looks like one profile among thousands, leaving new clients hesitant.',
          withSite: 'Your own domain with a clean design that immediately signals professionalism.',
        },
        {
          aspect: 'Google visibility',
          without: 'People searching for your service nearby rarely discover a social profile.',
          withSite: 'Built to appear in local Google searches and connect cleanly with Maps.',
        },
        {
          aspect: 'Organization',
          without: 'Services, prices, hours, and photos sit scattered across highlights and old posts.',
          withSite: 'Everything structured clearly so visitors understand your offer in seconds.',
        },
        {
          aspect: 'Ease of contact',
          without: 'Lost DMs and back-and-forth messages just to share basic details.',
          withSite: 'Direct WhatsApp buttons prefilled with the selected service for faster booking.',
        },
      ],
    },
    quote: {
      eyebrow: 'Request your quote',
      title: 'Tell us about your business and get a free preview.',
      subtitle:
        'Fill in the form in under a minute. We will reply with a clear proposal and zero obligation.',
      benefitsTitle: 'What you get after submitting',
      benefits: [
        'A recommended layout tailored to your industry',
        'A free visual preview before making any payment',
        'A transparent timeline and investment estimate',
      ],
      directContactLabel: 'Prefer to chat now?',
      directWhatsappText: 'Message us on WhatsApp',
      fields: {
        name: 'Full name',
        namePlaceholder: 'e.g., Alex Morgan',
        business: 'Company or business name',
        businessPlaceholder: 'e.g., Blackstone Barbers',
        segment: 'Industry',
        segmentPlaceholder: 'Select your industry',
        contact: 'WhatsApp or Email',
        contactPlaceholder: 'e.g., +1 (555) 234-5678 or you@business.com',
        siteType: 'Service or website type',
        siteTypePlaceholder: 'Select an option',
        message: 'Message / Project details',
        messagePlaceholder:
          'Briefly describe what your business offers, your Instagram handle, or any references...',
      },
      segments: [
        { value: 'studio_clinic', label: 'Studio / Clinic' },
        { value: 'restaurant_cafe', label: 'Restaurant / Café' },
        { value: 'store', label: 'Store / Retail' },
        { value: 'services', label: 'Services' },
        { value: 'other', label: 'Other' },
      ],
      siteTypes: [
        { value: 'landing_page', label: 'Landing Page' },
        { value: 'institutional', label: 'Institutional / Company' },
        { value: 'portfolio_menu', label: 'Portfolio / Menu' },
        { value: 'ads_social', label: 'Digital ads & promos' },
        { value: 'custom_images', label: 'Custom image creation' },
        { value: 'brand_design', label: 'Graphic design / Visual identity' },
        { value: 'site_support', label: 'Website maintenance & support' },
        { value: 'custom_solutions', label: 'Custom solutions' },
        { value: 'other', label: 'Other' },
      ],
      submitBtn: 'Submit quote request',
      whatsappBtn: 'Send via WhatsApp',
      helperNote: 'Typical reply within a few hours during business days.',
      errors: {
        name: 'Please enter your full name.',
        business: 'Please enter your business name.',
        segment: 'Please select your business industry.',
        contact: 'Please enter a WhatsApp number or email address.',
        contactInvalid: 'Enter a valid email or phone number with at least 8 digits.',
        siteType: 'Please select the website type you need.',
      },
      success: {
        title: 'Quote request received!',
        message:
          'Thanks for reaching out to Kweb. We will review your business details and get back to you with your free preview shortly.',
        summaryLabel: 'Submitted summary',
        whatsappFollowUp: 'Speed it up on WhatsApp',
        newRequestBtn: 'Send another request',
      },
      whatsappIntro: 'Hi Kweb! I would like to request a free preview and quote:',
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: 'Common questions before we start.',
      subtitle:
        'Straightforward answers so you know exactly how working with Kweb feels.',
      items: [
        {
          question: 'How long does it take to build the website?',
          answer:
            'Most websites go live within 2 business days after you approve the initial preview and share your photos and business details.',
        },
        {
          question: 'Do I need to pay for domain and hosting?',
          answer:
            'Yes—your domain (such as yourbusiness.com) is registered in your own name so you retain full ownership. We guide the setup and recommend reliable, affordable hosting options.',
        },
        {
          question: 'Is the preview really free?',
          answer:
            'Yes. We put together an initial visual preview with zero obligation so you can judge the design direction and layout before deciding to move forward.',
        },
        {
          question: 'Does it work well on mobile phones?',
          answer:
            'Absolutely. Over 80% of local customers visit from their phones, so every Kweb website is designed mobile-first with comfortable tap targets and fast 4G load speeds.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'Next step',
      title: 'Want to see what your business website could look like?',
      subtitle:
        'Request your free preview today and give your company an online presence that matches the quality of your work.',
      primaryBtn: 'Request free preview',
      secondaryBtn: 'Chat on WhatsApp',
    },
    footer: {
      tagline: 'Fast, minimalist, custom-built websites for local businesses.',
      navTitle: 'Navigation',
      servicesTitle: 'Services',
      socialTitle: 'Contact & social',
      languageTitle: 'Language',
      rights: '© 2026 Kweb. All rights reserved.',
    },
  },
};
