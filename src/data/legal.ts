import type { Lang } from './translations';

export type LegalTabId = 'terms' | 'privacy' | 'cookies' | 'disclaimer';

export interface LegalSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocument {
  id: LegalTabId;
  tabLabel: string;
  title: string;
  updatedAt: string;
  intro: string;
  sections: LegalSectionBlock[];
}

export interface LegalBundle {
  modalClose: string;
  lawyerNote: string;
  footerLabels: Record<LegalTabId, string>;
  footerDisclaimer: string;
  consentPrefix: string;
  consentTerms: string;
  consentAnd: string;
  consentPrivacy: string;
  consentSuffix: string;
  consentError: string;
  cookieBanner: {
    text: string;
    learnMore: string;
    essentialOnly: string;
    accept: string;
  };
  docs: Record<LegalTabId, LegalDocument>;
}

export const legalCopy: Record<Lang, LegalBundle> = {
  pt: {
    modalClose: 'Fechar documento',
    lawyerNote:
      'Este texto foi estruturado com base na legislação brasileira vigente (LGPD, Marco Civil da Internet e CDC). Recomenda-se revisão por um advogado de confiança antes do uso comercial em larga escala.',
    footerLabels: {
      terms: 'Termos de Uso',
      privacy: 'Privacidade (LGPD)',
      cookies: 'Cookies',
      disclaimer: 'Aviso Legal',
    },
    footerDisclaimer:
      'Os projetos, nomes, depoimentos e métricas exibidos nos exemplos e no Laboratório de Layouts têm caráter meramente ilustrativo e demonstrativo.',
    consentPrefix: 'Li e concordo com os ',
    consentTerms: 'Termos de Uso',
    consentAnd: ' e com a ',
    consentPrivacy: 'Política de Privacidade',
    consentSuffix: ' para receber meu orçamento e prévia.',
    consentError: 'Confirme que concorda com os Termos e a Política de Privacidade para enviar.',
    cookieBanner: {
      text: 'Usamos armazenamento local essencial apenas para salvar sua preferência de idioma (PT/EN) e melhorar sua navegação.',
      learnMore: 'Saiba mais',
      essentialOnly: 'Apenas essenciais',
      accept: 'Entendi',
    },
    docs: {
      terms: {
        id: 'terms',
        tabLabel: 'Termos de Uso',
        title: 'Termos de Uso — Kweb',
        updatedAt: 'Última atualização: 28 de dezembro de 2026',
        intro:
          'Ao acessar este site, testar o Laboratório de Layouts ou solicitar um orçamento junto à Kweb, você concorda com os termos e condições descritos abaixo.',
        sections: [
          {
            heading: '1. Objeto e natureza dos serviços',
            paragraphs: [
              'A Kweb presta serviços digitais sob demanda, incluindo criação de sites profissionais, landing pages, design gráfico, identidade visual, criação de imagens personalizadas, publicidade digital, manutenção e suporte técnico.',
              'Todas as condições comerciais definitivas — como escopo, valor, forma de pagamento, número de revisões e entregáveis — são formalizadas em proposta individual enviada antes do início da execução.',
            ],
          },
          {
            heading: '2. Prévia gratuita e ausência de vínculo automático',
            paragraphs: [
              'A prévia visual gratuita oferecida pela Kweb tem caráter exclusivamente demonstrativo e não gera obrigação de compra para o visitante, nem transfere direitos de uso comercial, código-fonte ou propriedade intelectual antes da contratação e quitação acordada.',
              'O envio do formulário de orçamento não configura contratação imediata nem reserva de agenda garantida.',
            ],
          },
          {
            heading: '3. Prazos de entrega e responsabilidades do cliente',
            paragraphs: [
              'O prazo estimado de entrega de 2 dias úteis refere-se a projetos de página única / landing page padrão e passa a contar somente após a aprovação da prévia, confirmação do pagamento inicial (quando aplicável) e envio completo de textos, logotipo, fotos, endereço e contatos pelo cliente.',
            ],
            bullets: [
              'Atrasos no envio de materiais ou na aprovação de etapas pausam automaticamente o prazo estimado.',
              'O cliente declara possuir direitos de uso sobre todas as fotos, marcas, logotipos, cardápios e textos enviados para publicação, isentando a Kweb de reclamações de terceiros sobre direitos autorais ou uso de imagem.',
              'Projetos mais complexos, lojas completas ou integrações personalizadas possuem cronograma próprio informado na proposta.',
            ],
          },
          {
            heading: '4. Domínio, hospedagem e serviços de terceiros',
            paragraphs: [
              'O registro e a renovação de domínio (como .com.br ou .com) e a contratação de hospedagem são de titularidade e custo do cliente, garantindo total autonomia sobre o endereço digital da empresa.',
              'A Kweb não se responsabiliza por instabilidades, alterações de política, bloqueios ou quedas de plataformas de terceiros, tais como WhatsApp (Meta), Google, registradores de domínio, servidores de hospedagem ou redes sociais.',
            ],
          },
          {
            heading: '5. Propriedade intelectual',
            paragraphs: [
              'O layout, textos, imagens e código-fonte deste site institucional pertencem à Kweb e não podem ser copiados, revendidos ou reproduzidos sem autorização expressa.',
              'Após a quitação integral do projeto contratado, o cliente recebe o direito de uso do site entregue conforme descrito na proposta comercial. A Kweb poderá exibir o projeto finalizado em seu portfólio, salvo solicitação expressa em contrário.',
            ],
          },
          {
            heading: '6. Limitação de responsabilidade e ausência de garantia de faturamento',
            paragraphs: [
              'A Kweb emprega boas práticas de design, performance e SEO técnico básico para facilitar a conversão e o contato com clientes. Entretanto, não garante volume específico de acessos, posicionamento fixo em buscadores ou faturamento, pois tais resultados dependem de mercado, preço, atendimento do cliente e investimento em divulgação.',
              'Em nenhuma hipótese a responsabilidade total da Kweb excederá o valor efetivamente pago pelo cliente pelo serviço específico objeto da reclamação.',
            ],
          },
          {
            heading: '7. Cancelamento, alterações e legislação aplicável',
            paragraphs: [
              'Eventuais pedidos de cancelamento ou reembolso respeitarão o Código de Defesa do Consumidor (quando aplicável) e o estágio de execução do serviço descrito na proposta comercial.',
              'Estes Termos são regidos pela legislação brasileira. Eventuais conflitos serão preferencialmente resolvidos de forma amigável pelo canal oficial contato@kweb.studio ou WhatsApp (11) 99325-8005, ficando eleito o foro da comarca do domicílio da prestadora ou do consumidor conforme previsto em lei.',
            ],
          },
        ],
      },
      privacy: {
        id: 'privacy',
        tabLabel: 'Privacidade (LGPD)',
        title: 'Política de Privacidade — LGPD',
        updatedAt: 'Última atualização: 28 de dezembro de 2026',
        intro:
          'A Kweb respeita a sua privacidade e trata dados pessoais em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD) e o Marco Civil da Internet (Lei nº 12.965/2014).',
        sections: [
          {
            heading: '1. Quais dados coletamos',
            paragraphs: [
              'Coletamos apenas os dados fornecidos voluntariamente por você ao preencher o formulário de orçamento ou iniciar uma conversa no WhatsApp:',
            ],
            bullets: [
              'Nome completo e nome da empresa ou negócio;',
              'Segmento de atuação e tipo de serviço desejado;',
              'WhatsApp ou e-mail para retorno;',
              'Informações opcionais enviadas na mensagem ou no Laboratório de Layouts.',
            ],
          },
          {
            heading: '2. Finalidade e base legal do tratamento',
            paragraphs: [
              'Seus dados são usados exclusivamente para elaborar sua prévia gratuita, enviar orçamento personalizado, responder dúvidas e prestar os serviços solicitados (execução de procedimentos preliminares relacionados a contrato e legítimo interesse, conforme art. 7º da LGPD).',
              'Não vendemos, alugamos ou cedemos seus dados pessoais a terceiros para fins de marketing.',
            ],
          },
          {
            heading: '3. Uso do formulário e redirecionamento ao WhatsApp',
            paragraphs: [
              'Ao preencher o formulário neste site, o resumo é exibido na própria tela para sua conferência. Quando você opta por clicar em "Enviar pelo WhatsApp" ou em links de contato, você é redirecionado voluntariamente ao aplicativo/serviço WhatsApp (Meta Platforms, Inc.), cujo tratamento de dados também segue a política de privacidade própria da plataforma.',
            ],
          },
          {
            heading: '4. Armazenamento e prazo de retenção',
            paragraphs: [
              'Adotamos medidas técnicas e organizacionais compatíveis com o porte da operação para proteger seus dados contra acessos não autorizados. As informações de contato são mantidas apenas pelo tempo necessário para atendimento do orçamento, execução do projeto ou cumprimento de obrigação legal.',
            ],
          },
          {
            heading: '5. Seus direitos como titular (art. 18 da LGPD)',
            paragraphs: [
              'A qualquer momento, você pode solicitar:',
            ],
            bullets: [
              'Confirmação da existência de tratamento e acesso aos seus dados;',
              'Correção de dados incompletos, inexatos ou desatualizados;',
              'Anonimização, bloqueio ou eliminação de dados desnecessários;',
              'Revogação do consentimento quando aplicável.',
            ],
          },
          {
            heading: '6. Canal de contato do responsável pelos dados',
            paragraphs: [
              'Para exercer qualquer direito previsto na LGPD ou esclarecer dúvidas sobre esta política, entre em contato pelo e-mail contato@kweb.studio ou pelo WhatsApp (11) 99325-8005.',
            ],
          },
        ],
      },
      cookies: {
        id: 'cookies',
        tabLabel: 'Cookies',
        title: 'Política de Cookies e Armazenamento Local',
        updatedAt: 'Última atualização: 28 de dezembro de 2026',
        intro:
          'Este site prioriza a privacidade e utiliza apenas armazenamento local estritamente necessário no seu navegador.',
        sections: [
          {
            heading: '1. O que armazenamos no seu dispositivo',
            paragraphs: [
              'Utilizamos o recurso localStorage do navegador exclusivamente para lembrar preferências básicas de funcionamento:',
            ],
            bullets: [
              'Idioma selecionado (Português ou Inglês) para manter sua experiência consistente;',
              'Registro da sua escolha no aviso de cookies para não exibir o banner repetidamente.',
            ],
          },
          {
            heading: '2. Rastreamento e publicidade',
            paragraphs: [
              'Atualmente este site não utiliza cookies invasivos de rastreamento entre sites nem vende histórico de navegação para redes de anúncios.',
            ],
          },
          {
            heading: '3. Como gerenciar ou apagar',
            paragraphs: [
              'Você pode bloquear ou limpar os dados locais e cookies a qualquer momento nas configurações de privacidade do seu navegador (Chrome, Safari, Firefox, Edge ou navegador do celular).',
            ],
          },
        ],
      },
      disclaimer: {
        id: 'disclaimer',
        tabLabel: 'Aviso Legal',
        title: 'Aviso Legal e Projetos Demonstrativos',
        updatedAt: 'Última atualização: 28 de dezembro de 2026',
        intro:
          'Para total transparência com visitantes, clientes e terceiros, esclarecemos a natureza dos conteúdos exibidos nesta página.',
        sections: [
          {
            heading: '1. Projetos e exemplos meramente ilustrativos',
            paragraphs: [
              'Todos os nomes de empresas, domínios fictícios, valores de cardápio/serviços, endereços, depoimentos de clientes e telas exibidas nas seções "Projetos e exemplos" e "Laboratório de Layouts" são conceitos demonstrativos criados para ilustrar possibilidades de design.',
              'Eles não representam vínculo comercial, endosso ou garantia de resultados de empresas reais eventualmente homônimas.',
            ],
          },
          {
            heading: '2. Imagens, marcas e responsabilidade por materiais enviados',
            paragraphs: [
              'Ao contratar a Kweb e enviar fotografias, logotipos, avaliações de clientes ou textos para inclusão em seu próprio site, o cliente declara possuir todas as autorizações necessárias, inclusive direito de imagem de pessoas fotografadas e direitos sobre marcas registradas.',
            ],
          },
          {
            heading: '3. Contato para notificações ou remoção de conteúdo',
            paragraphs: [
              'Caso identifique qualquer conteúdo que julgue indevido, impreciso ou conflitante com direitos de terceiros, envie uma mensagem para contato@kweb.studio ou WhatsApp (11) 99325-8005 para análise e pronta correção.',
            ],
          },
        ],
      },
    },
  },
  en: {
    modalClose: 'Close document',
    lawyerNote:
      'This copy provides a structured baseline aligned with Brazilian privacy and consumer rules (LGPD, Marco Civil da Internet, and CDC). We recommend a review by legal counsel before scaling commercial operations.',
    footerLabels: {
      terms: 'Terms of Use',
      privacy: 'Privacy (LGPD)',
      cookies: 'Cookies',
      disclaimer: 'Legal Notice',
    },
    footerDisclaimer:
      'Projects, brand names, testimonials, and sample figures shown in the Projects section and Layout Playground are illustrative concepts only.',
    consentPrefix: 'I have read and agree to the ',
    consentTerms: 'Terms of Use',
    consentAnd: ' and ',
    consentPrivacy: 'Privacy Policy',
    consentSuffix: ' to receive my quote and preview.',
    consentError: 'Please confirm that you accept the Terms and Privacy Policy before submitting.',
    cookieBanner: {
      text: 'We use essential local storage strictly to remember your language choice (PT/EN) and improve browsing.',
      learnMore: 'Learn more',
      essentialOnly: 'Essential only',
      accept: 'Got it',
    },
    docs: {
      terms: {
        id: 'terms',
        tabLabel: 'Terms of Use',
        title: 'Terms of Use — Kweb',
        updatedAt: 'Last updated: December 28, 2026',
        intro:
          'By accessing this website, testing the Layout Playground, or requesting a quote from Kweb, you agree to the terms below.',
        sections: [
          {
            heading: '1. Scope of services',
            paragraphs: [
              'Kweb delivers custom digital services including professional websites, landing pages, graphic design, visual identity, custom image creation, digital ad assets, website maintenance, and technical support.',
              'Final commercial terms—scope, pricing, payment schedule, revision rounds, and deliverables—are confirmed in an individual proposal before production begins.',
            ],
          },
          {
            heading: '2. Free preview and no automatic commitment',
            paragraphs: [
              'The free visual preview offered by Kweb is strictly illustrative and creates no obligation to purchase, nor does it grant commercial usage rights, source code, or intellectual property transfer prior to agreement and payment.',
              'Submitting the quote form does not constitute a binding contract or guaranteed production slot.',
            ],
          },
          {
            heading: '3. Delivery timelines and client responsibilities',
            paragraphs: [
              'The estimated 2-business-day turnaround applies to standard single-page / landing page projects and begins only after preview approval, initial payment confirmation (when applicable), and delivery of complete text, logo, photos, address, and contact details by the client.',
            ],
            bullets: [
              'Delays in providing assets or feedback automatically pause the estimated timeline.',
              'The client confirms legal ownership or permission to use all submitted photos, logos, menus, and copy, indemnifying Kweb from third-party copyright or image-rights claims.',
              'Larger websites, full stores, or custom integrations carry a dedicated schedule specified in the proposal.',
            ],
          },
          {
            heading: '4. Domain, hosting, and third-party services',
            paragraphs: [
              'Domain registration/renewal and hosting subscriptions are owned and paid directly by the client so the business retains full control over its digital address.',
              'Kweb is not liable for outages, policy changes, account restrictions, or interruptions caused by third-party platforms such as WhatsApp (Meta), Google, domain registrars, hosting providers, or social networks.',
            ],
          },
          {
            heading: '5. Intellectual property',
            paragraphs: [
              'The design, copy, visuals, and source code of this website belong to Kweb and may not be copied, resold, or reproduced without written permission.',
              'Upon full payment of a commissioned project, the client receives usage rights as stated in the proposal. Kweb may showcase the finished work in its portfolio unless agreed otherwise.',
            ],
          },
          {
            heading: '6. Limitation of liability',
            paragraphs: [
              'Kweb applies clean design, performance, and foundational technical SEO practices, but does not guarantee specific traffic volumes, search rankings, or revenue—outcomes depend on market conditions, pricing, client follow-up, and marketing spend.',
              'Under no circumstances shall Kweb’s total liability exceed the amount actually paid by the client for the specific service in question.',
            ],
          },
          {
            heading: '7. Cancellations and governing law',
            paragraphs: [
              'Cancellation or refund requests follow applicable consumer-protection laws and the project stage outlined in the proposal.',
              'These Terms are governed by Brazilian law. Disputes should first be addressed amicably via contato@kweb.studio or WhatsApp +55 11 99325-8005.',
            ],
          },
        ],
      },
      privacy: {
        id: 'privacy',
        tabLabel: 'Privacy (LGPD)',
        title: 'Privacy Policy — LGPD',
        updatedAt: 'Last updated: December 28, 2026',
        intro:
          'Kweb respects your privacy and handles personal data in line with Brazil’s General Data Protection Law (LGPD — Law No. 13.709/2018).',
        sections: [
          {
            heading: '1. Data we collect',
            paragraphs: [
              'We collect only information you voluntarily share when filling out the quote form or reaching out on WhatsApp:',
            ],
            bullets: [
              'Full name and business/company name;',
              'Industry and requested service type;',
              'WhatsApp number or email for reply;',
              'Optional project notes or Layout Playground preferences.',
            ],
          },
          {
            heading: '2. Purpose and legal basis',
            paragraphs: [
              'Your data is used solely to prepare your free preview, send a tailored quote, answer inquiries, and deliver requested services. We never sell or rent personal data to third parties for marketing.',
            ],
          },
          {
            heading: '3. Quote form and WhatsApp redirection',
            paragraphs: [
              'When you submit the form, a summary is displayed on screen for review. Clicking "Send via WhatsApp" voluntarily redirects you to WhatsApp (Meta Platforms, Inc.), which processes data under its own privacy policy.',
            ],
          },
          {
            heading: '4. Storage and retention',
            paragraphs: [
              'We keep data only as long as necessary to reply to your inquiry, perform contracted services, or comply with legal obligations.',
            ],
          },
          {
            heading: '5. Your rights',
            paragraphs: ['At any time you may request:'],
            bullets: [
              'Confirmation and access to your personal data;',
              'Correction of incomplete or inaccurate records;',
              'Deletion or anonymization of unnecessary data;',
              'Withdrawal of consent where applicable.',
            ],
          },
          {
            heading: '6. Privacy contact',
            paragraphs: [
              'To exercise your privacy rights or ask questions, contact contato@kweb.studio or WhatsApp +55 11 99325-8005.',
            ],
          },
        ],
      },
      cookies: {
        id: 'cookies',
        tabLabel: 'Cookies',
        title: 'Cookies & Local Storage Policy',
        updatedAt: 'Last updated: December 28, 2026',
        intro:
          'This website respects visitor privacy and uses only strictly necessary browser storage.',
        sections: [
          {
            heading: '1. What we store',
            paragraphs: [
              'We use browser localStorage strictly to preserve essential preferences:',
            ],
            bullets: [
              'Selected language (Portuguese or English);',
              'Your cookie-banner preference so the notice does not reappear unnecessarily.',
            ],
          },
          {
            heading: '2. Tracking and ads',
            paragraphs: [
              'This website does not deploy invasive cross-site tracking cookies or sell browsing history to ad networks.',
            ],
          },
          {
            heading: '3. Managing storage',
            paragraphs: [
              'You can clear or block local storage and cookies at any time inside your browser privacy settings.',
            ],
          },
        ],
      },
      disclaimer: {
        id: 'disclaimer',
        tabLabel: 'Legal Notice',
        title: 'Legal Notice & Illustrative Demos',
        updatedAt: 'Last updated: December 28, 2026',
        intro:
          'To ensure clarity and transparency for visitors and clients, please note the following about sample content on this website.',
        sections: [
          {
            heading: '1. Illustrative projects and mockups',
            paragraphs: [
              'Business names, sample domains, menu prices, addresses, testimonials, and layouts displayed in "Projects & examples" and the "Layout Playground" are illustrative design concepts only.',
              'They do not indicate commercial affiliation, endorsement, or guaranteed results for any similarly named real business.',
            ],
          },
          {
            heading: '2. Client-supplied materials',
            paragraphs: [
              'When hiring Kweb and providing photos, logos, reviews, or text for a live website, the client confirms holding all required rights and permissions, including image releases and trademark rights.',
            ],
          },
          {
            heading: '3. Takedown or notice contact',
            paragraphs: [
              'If you believe any content conflicts with third-party rights or requires correction, contact contato@kweb.studio or WhatsApp +55 11 99325-8005 for prompt review.',
            ],
          },
        ],
      },
    },
  },
};
