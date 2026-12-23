/**
 * IONEXT Site Configuration
 * Central source of truth for text copy, contact information, navigation, and links.
 */

export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  highlight: string;
  description: string;
  whatsappMessage: string;
}

export interface CustomSolutionStep {
  title: string;
  description: string;
}

export interface CustomSolutionItem {
  id: string;
  name: string;
  stepNumber: string;
  category: string;
  badge: string;
  description: string;
  detailedTitle: string;
  detailedDescription: string;
  howItWorks: CustomSolutionStep[];
  deliverables: string[];
  benefits: string[];
  integrations: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  tagline: string;
  duration: string;
  deliverable: string;
  summary: string;
  details: string[];
}

export interface NeoChatMessage {
  sender: 'neo' | 'client';
  text: string;
  time?: string;
}

export interface HeroStatItem {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

/** Prazo do plano: muda a mensalidade e a fidelidade, não o que o agente faz. */
export interface PlanTerm {
  id: 'mensal' | 'semestral' | 'anual';
  label: string;
  /** mensalidade do agente base, em reais */
  base: number;
  /** cada serviço a mais, em reais por mês */
  service: number;
  /** completa "Primeiro mês grátis. Depois, …" */
  commitment: string;
  summary: string;
}

export interface PlanItem {
  id: string;
  name: string;
  target: string;
  description: string;
  /** 'base' e 'services' seguem o prazo escolhido; sem isso, vale o texto de `price` */
  pricing?: 'base' | 'services';
  /** valor em destaque quando não depende do prazo */
  price?: string;
  priceNote?: string;
  /** selo do plano em destaque */
  badge?: string;
  featured?: boolean;
  features: string[];
  ctaText: string;
  ctaHref: string;
}

/**
 * Número comercial oficial da IONEXT para WhatsApp (DDI + DDD + Número sem formatação)
 * Formato internacional: +55 61 99814-5516 -> 5561998145516
 */
export const IONEXT_WHATSAPP_NUMBER = '5561998145516';
export const IONEXT_WHATSAPP_DISPLAY = '+55 61 99814-5516';
export const IONEXT_WHATSAPP_MESSAGE = 'Olá! Gostaria de falar com a Ionext.';
export const IONEXT_WHATSAPP_URL =
  `https://wa.me/${IONEXT_WHATSAPP_NUMBER}?text=${encodeURIComponent(IONEXT_WHATSAPP_MESSAGE)}`;

/** Link do WhatsApp com mensagem pré-preenchida pelo contexto do CTA. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${IONEXT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Mensagens pré-preenchidas por CTA (cada botão abre o WhatsApp com o contexto certo). */
export const WHATSAPP_MESSAGES = {
  floating: 'Olá! Vim pelo site da Ionext e quero tirar uma dúvida.',
  heroDiagnosis: 'Olá! Vi o site da Ionext e quero um diagnóstico gratuito do meu funil de vendas.',
  neoDemo: 'Olá! Vi o Neo no site e quero um agente de IA atendendo os clientes da minha empresa.',
  finalCta: 'Olá! Quero conversar sobre automatizar o atendimento e as vendas da minha empresa com IA.',
} as const;

export const SITE_CONFIG = {
  brand: {
    name: 'Ionext',
    tagline: 'IA em todo o funil de vendas.',
    domain: 'https://ionext.com.br', // TODO: Atualizar para o domínio de produção definitivo
    copyright: '© 2026 Ionext. Todos os direitos reservados.',
  },

  navigation: {
    links: [
      { label: 'Home', href: '/' },
      { label: 'Serviços', href: '/servicos' },
      { label: 'Processo', href: '/processo' },
      { label: 'Planos', href: '/planos' },
      { label: 'Portfólio', href: '/portfolio' },
    ],
    cta: {
      label: 'Falar com a Ionext',
      href: '/contato',
    },
  },

  hero: {
    title: 'IA no seu funil de',
    titlePrefix: 'IA no seu funil de',
    rotatingWords: ['vendas', 'atendimento', 'agendamento', 'conversão'],
    subtitle:
      'Do primeiro contato ao fechamento, nossos agentes inteligentes aceleram respostas, qualificam clientes e destravam o crescimento da sua empresa.',
    ctaPrimary: {
      label: 'Receber Diagnóstico do Funil',
      href: '/contato',
    },
    ctaSecondary: {
      label: 'Conhecer os planos',
      href: '#planos',
    },
    stats: [
      {
        value: 24,
        suffix: '/7',
        label: 'Atendimento ativo em tempo real',
      },
      {
        value: 10,
        prefix: '< ',
        suffix: 's',
        label: 'Tempo de primeira resposta',
      },
      {
        value: 35,
        prefix: '+',
        suffix: '%',
        label: 'Conversão média de clientes',
      },
      {
        value: 100,
        suffix: '%',
        label: 'Contatos e oportunidades registrados',
      },
    ] as HeroStatItem[],
    neoChat: {
      botName: 'Neo',
      botRole: 'Especialista em IA · Ionext',
      status: 'online',
      messages: [
        {
          sender: 'neo',
          text: 'Olá! Sou o Neo, especialista em IA da Ionext. Como sua equipe lida hoje com o volume de clientes que chegam?',
          time: '14:20',
        },
        {
          sender: 'client',
          text: 'Temos dificuldade em responder rápido no WhatsApp e muitos clientes esfriam antes de agendarmos.',
          time: '14:21',
        },
        {
          sender: 'neo',
          text: 'Entendi perfeitamente. Nossos agentes qualificam em segundos e agendam reuniões 24/7 direto na sua agenda.',
          time: '14:21',
        },
        {
          sender: 'neo',
          text: 'Que tal fazermos uma sessão de diagnóstico gratuita de 30 min para mapear o seu funil?',
          time: '14:22',
        },
      ] as NeoChatMessage[],
    },
  },

  manifesto: {
    sentence: 'Cada contato respondido. Cada cliente acompanhado. Cada decisão com dados.',
  },

  /** Cabeçalhos e faixas finais das páginas internas. */
  pages: {
    servicos: {
      index: '02',
      label: 'Serviços & soluções',
      lead: 'Tudo o que a IA faz',
      em: 'pelo seu funil.',
      subtitle:
        'Produtos prontos com preço fechado para começar rápido, e projetos sob medida para operações que exigem personalização total.',
      cta: {
        lead: 'Não sabe por onde',
        em: 'começar?',
        text: 'Conte como funciona o seu atendimento hoje. A gente indica o produto certo — ou desenha um projeto sob medida.',
        message: 'Olá! Vi os serviços no site da Ionext e quero ajuda para escolher a solução certa para o meu funil.',
        secondaryLabel: 'Ver planos',
        secondaryLink: '/planos',
      },
    },
    processo: {
      index: '03',
      label: 'Metodologia',
      lead: 'Da análise à escala',
      em: 'em três fases.',
      subtitle: 'Cada projeto segue o mesmo método: diagnóstico, implementação e operação, com entregas claras em cada etapa.',
      cta: {
        lead: 'Tudo começa no',
        em: 'diagnóstico.',
        text: 'Na primeira semana você recebe o mapa dos gargalos do seu funil e a arquitetura recomendada. Peça o seu pelo WhatsApp.',
        message: 'Olá! Vi o processo da Ionext e quero começar pelo diagnóstico do meu funil.',
        secondaryLabel: 'Ver planos',
        secondaryLink: '/planos',
      },
    },
    planos: {
      index: '04',
      label: 'Planos e preços',
      lead: 'Pague só pelo que',
      em: 'o seu agente faz.',
      subtitle:
        'Escolha o prazo e some só os serviços que fazem sentido. No semestral, o agente base custa R$ 400 por mês e cada serviço a mais, R$ 200. O primeiro mês é grátis em todos os planos.',
      cta: {
        lead: 'Não sabe quais serviços',
        em: 'escolher?',
        text: 'Conte como é o seu atendimento hoje. Em 15 minutos de conversa a gente indica o que faz sentido para a sua empresa.',
        message: 'Olá! Vi os preços no site da Ionext e quero ajuda para escolher os serviços do meu agente.',
        secondaryLabel: 'Ver serviços',
        secondaryLink: '/servicos',
      },
    },
    portfolio: {
      index: '05',
      label: 'Portfólio de sites',
      lead: 'Sites para o seu negócio',
      em: 'com cara de marca grande.',
      subtitle:
        'Modelos de demonstração para clínicas, barbearias, salões, restaurantes, lojas de celular, assistência técnica, academias, lojas de roupa e agropecuárias, sem marca real e com dados de exemplo. Escolha o seu ramo: o design, a experiência no celular e os botões de WhatsApp são o padrão que a Ionext entrega.',
      note:
        'Estes são modelos criados pela Ionext para mostrar o padrão de trabalho, não sites de clientes. Cada site real é feito do zero com a marca, as fotos, os serviços e os profissionais do seu negócio.',
      filterLabel: 'Ramo de atuação',
      filterAll: 'Todos os ramos',
      cta: {
        lead: 'O seu negócio pode ser',
        em: 'o próximo.',
        text: 'Conte como você atende hoje. A gente mostra como ficaria o seu site, com WhatsApp em cada botão e pronto para aparecer no Google.',
        message: 'Olá! Vi o portfólio de sites da Ionext e quero um site assim para o meu negócio.',
        secondaryLabel: 'Ver serviços',
        secondaryLink: '/servicos',
      },
    },
    contato: {
      index: '06',
      label: 'Próximo passo',
      lead: 'Fale com a',
      em: 'Ionext.',
      subtitle:
        'Preencha o formulário para receber um diagnóstico preliminar gratuito do seu funil — ou chame direto no WhatsApp.',
      whatsappMessage: 'Olá! Estou na página de contato da Ionext e prefiro conversar direto pelo WhatsApp.',
    },
    notFound: {
      index: '404',
      label: 'Página não encontrada',
      lead: 'Esta página',
      em: 'saiu do funil.',
      subtitle: 'O endereço pode ter mudado ou não existe mais. Volte ao início — ou fale com a gente.',
    },
  },

  /** Textos das seções novas da home (hero imersivo, letreiro, demo do Neo e CTA final). */
  home: {
    kicker: 'Agência de IA · Brasília — DF · Atende o Brasil todo',
    heroCtaPrimary: 'Receber diagnóstico grátis',
    heroCtaSecondary: 'Ver soluções',
    scrollHint: 'Role para ver o funil',
    marqueeLabel: 'Conecta com o que o seu time já usa',
    // Integrações citadas em customSolutions — confirme antes de exibir logos oficiais
    marquee: [
      'WhatsApp Oficial',
      'Google Agenda',
      'Outlook 365',
      'TOTVS',
      'SAP',
      'Zendesk',
      'Meta Ads',
      'Stripe',
    ],
    neo: {
      label: 'Demonstração',
      titleLead: 'Conheça o',
      titleEm: 'Neo,',
      titleTail: 'seu novo atendente.',
      text:
        'O Neo é treinado com o jeito da sua empresa: preços, regras, tom de voz. Responde em segundos, tira dúvidas, qualifica e marca a reunião — e só passa para o seu time quem está pronto para comprar.',
      bullets: [
        'Responde no WhatsApp em segundos, 24/7',
        'Agenda direto no Google Agenda ou Outlook',
        'Entrega ao seu time o resumo de cada conversa',
      ],
      cta: 'Quero um Neo na minha empresa',
      /** Ficha que o Neo monta durante a conversa de demonstração (mesmo conteúdo do chat, nada além). */
      lead: {
        title: 'Ficha do contato',
        note: 'Gerada pelo Neo durante a conversa · demonstração',
        steps: ['Chegou', 'Entendido', 'Qualificado', 'Registrado'],
        fields: [
          { label: 'Origem', value: 'WhatsApp · 14:20' },
          { label: 'Desafio', value: 'Demora para responder; clientes esfriam antes do agendamento' },
          { label: 'Próximo passo', value: 'Diagnóstico gratuito de 30 min' },
        ],
        done: 'Ficha registrada',
      },
    },
    finalCta: {
      lead: 'Seu próximo cliente',
      em: 'já está',
      tail: 'chamando.',
      text: 'Fale com a gente no WhatsApp. Em até 24h você recebe um diagnóstico do seu funil, sem compromisso.',
      cta: 'Chamar no WhatsApp',
      secondary: 'Ver planos',
      meta: ['Análise em até 24h', 'Sessão de diagnóstico de 30 min', 'Sem compromisso'],
    },
  },

  entryProducts: {
    title: 'Comece por aqui.',
    subtitle: 'Produtos prontos, com preço fechado.',
    items: [
      {
        id: 'atender',
        name: 'Atendimento',
        subtitle: 'Agente de IA no WhatsApp, 24 horas por dia, 7 dias na semana, que qualifica cada cliente.',
        highlight: 'Nenhum contato fica sem resposta.',
        whatsappMessage: 'Olá! Gostaria de mais informações e um orçamento da Ionext.\n\n*Serviço de interesse:* Atendimento\n*Finalidade:* Agente de IA no WhatsApp, 24 horas por dia, 7 dias na semana, que qualifica cada cliente.\n\nPoderiam me passar uma proposta e detalhes de orçamento para essa solução?',
        description:
          'Responde em segundos, entende o contexto da mensagem, esclarece dúvidas com a base de conhecimento da sua empresa e encaminha contatos quentes.',
      },
      {
        id: 'agendar',
        name: 'Agendamento',
        subtitle: 'Reuniões e demonstrações marcadas direto na agenda do time.',
        highlight: 'Mais reuniões, sem troca de mensagens.',
        whatsappMessage: 'Olá! Gostaria de mais informações e um orçamento da Ionext.\n\n*Serviço de interesse:* Agendamento\n*Finalidade:* Reuniões e demonstrações marcadas direto na agenda do time.\n\nPoderiam me passar uma proposta e detalhes de orçamento para essa solução?',
        description:
          'Cruza horários disponíveis, envia confirmação, sincroniza com Google Agenda ou Outlook e reduz no-show com lembretes automáticos.',
      },
      {
        id: 'acompanhar',
        name: 'Acompanhamento',
        subtitle: 'Follow-up e reativação que se adaptam a cada cliente.',
        highlight: 'Ninguém esquecido no funil.',
        whatsappMessage: 'Olá! Gostaria de mais informações e um orçamento da Ionext.\n\n*Serviço de interesse:* Acompanhamento\n*Finalidade:* Follow-up e reativação que se adaptam a cada cliente.\n\nPoderiam me passar uma proposta e detalhes de orçamento para essa solução?',
        description:
          'Retoma propostas paradas, cadencia contatos no momento certo e reativa clientes dormentes com mensagens personalizadas.',
      },
      {
        id: 'enxergar',
        name: 'Dashboards',
        subtitle: 'Painel completo com as métricas do funil.',
        highlight: 'Decisões com dados, em uma tela.',
        whatsappMessage: 'Olá! Gostaria de mais informações e um orçamento da Ionext.\n\n*Serviço de interesse:* Dashboards\n*Finalidade:* Painel completo com as métricas do funil em tempo real.\n\nPoderiam me passar uma proposta e detalhes de orçamento para essa solução?',
        description:
          'Acompanhe métricas do funil em tempo real: taxa de conversão, tempo de resposta, gargalos por etapa e custo por oportunidade.',
      },
      {
        id: 'sites',
        name: 'Sites & Landing Pages',
        subtitle: 'Criação de sites e landing pages de alta conversão, responsivos e velozes.',
        highlight: 'Presença digital que converte visitantes em clientes.',
        whatsappMessage: 'Olá! Gostaria de mais informações e um orçamento da Ionext.\n\n*Serviço de interesse:* Sites & Landing Pages\n*Finalidade:* Criação de sites e landing pages de alta conversão, responsivos e velozes.\n\nPoderiam me passar uma proposta e detalhes de orçamento para essa solução?',
        description:
          'Desenvolvimento de páginas ultra-rápidas, design moderno e persuasivo, copywriting orientado a conversão e integração nativa com seus canais de atendimento e automação.',
      },
    ] as ProductItem[],
  },

  customSolutions: {
    title: 'Sob medida.',
    subtitle: 'Projetos desenhados a partir de um diagnóstico do seu funil.',
    items: [
      {
        id: 'vender',
        name: 'Vender',
        stepNumber: '01',
        category: 'Funil Comercial',
        badge: 'Vendas & Fechamento',
        description: 'Agente de vendas completo, do pitch ao fechamento assistido.',
        detailedTitle: 'Agente de vendas completo, do pitch ao fechamento assistido',
        detailedDescription:
          'Um agente de IA consultivo que conduz o comprador do diagnóstico inicial até a assinatura e pagamento. Diferente de bots com respostas estáticas, ele interpreta a maturidade de compra, adapta a argumentação ao perfil do decisor, neutraliza objeções comerciais complexas com base no histórico da empresa, gera propostas personalizadas e facilita o fechamento — acionando closers humanos apenas quando estratégico.',
        howItWorks: [
          {
            title: 'Diagnóstico Consultivo e Escuta Ativa',
            description:
              'Mapeia dores, autoridade de decisão, prazo de compra e capacidade de investimento do cliente em tempo real.',
          },
          {
            title: 'Pitch de Valor Dinâmico',
            description:
              'Apresenta argumentos, simulações de retorno e casos de sucesso pertinentes ao segmento específico do comprador.',
          },
          {
            title: 'Quebra Ativa de Objeções',
            description:
              'Neutraliza hesitações de preço, concorrência e implementação com dados precisos e referências reais da sua operação.',
          },
          {
            title: 'Fechamento & Transbordo Assistido',
            description:
              'Gera propostas contratuais, links de pagamento ou transfere o cliente pronto para assinatura final com resumo executivo.',
          },
        ],
        deliverables: [
          'Agente de IA calibrado com as técnicas e melhores práticas dos seus vendedores de alta performance',
          'Simulações avançadas de negociação e catálogo completo de respostas para objeções',
          'Geração automatizada de propostas personalizadas e links de checkout/pagamento',
          'Transbordo imediato para closers humanos com sumário executivo da negociação',
        ],
        benefits: [
          'Capacidade de negociação e fechamento ativa 24/7, inclusive fins de semana e madrugadas',
          'Aumento médio de até 35% na conversão de clientes que demandam venda consultiva',
          'Ciclo médio de vendas encurtado de semanas para horas',
        ],
        integrations: ['WhatsApp Oficial', 'Stripe / Asaas', 'DocuSign'],
      },
      {
        id: 'prospectar',
        name: 'Prospectar',
        stepNumber: '02',
        category: 'Outbound',
        badge: 'Inteligência de Mercado',
        description: 'Outbound com IA, pesquisa de dados e personalização de abordagem.',
        detailedTitle: 'Prospecção Ativa com IA Hiperpersonalizada',
        detailedDescription:
          'Estrutura autônoma de prospecção B2B que identifica empresas e decisores dentro do Perfil de Cliente Ideal (ICP), analisa sinais recentes de intenção de compra (novas vagas abertas, notícias, tecnologias em uso) e constrói abordagens hiperpersonalizadas. Sem mensagens genéricas ou spam: cada contato recebe um gancho exclusivo e relevante, multiplicando as taxas de resposta e reuniões agendadas.',
        howItWorks: [
          {
            title: 'Varredura e Enriquecimento de ICP',
            description:
              'Localiza decisores (CEOs, Diretores e Gerentes) com contatos corporativos verificados e sem risco de bounce.',
          },
          {
            title: 'Leitura de Sinais de Compra',
            description:
              'Analisa notícias, contratações e postagens recentes para formular ganchos contextuais de abordagem.',
          },
          {
            title: 'Cadências Multicanal Adaptativas',
            description:
              'Executa sequências por e-mail corporativo e LinkedIn com pausas automáticas ao receber qualquer resposta.',
          },
          {
            title: 'Qualificação & Handoff Direto',
            description:
              'Responde às primeiras interações e insere reuniões diretamente na agenda do executivo comercial.',
          },
        ],
        deliverables: [
          'Mecanismo contínuo de mineração e qualificação de listas B2B sob medida',
          'Gerador de copys individuais orientadas pelo momento da empresa prospectada',
          'Setup de infraestrutura de envio com aquecimento de domínios e proteção anti-spam',
          'Dashboard de performance com métricas de entrega, abertura, resposta e reuniões geradas',
        ],
        benefits: [
          'Taxas de resposta até 5 vezes superiores a disparos tradicionais de e-mail frio',
          'Eliminação de tarefas manuais de garimpo e pesquisa para o time de pré-vendas (SDRs)',
          'Pipeline previsível com reuniões de decisores qualificadas entrando continuamente',
        ],
        integrations: ['LinkedIn Sales Navigator', 'Apollo.io', 'Clearbit', 'Google Workspace', 'Outlook 365'],
      },
      {
        id: 'conectar',
        name: 'Conectar',
        stepNumber: '03',
        category: 'Integração',
        badge: 'Sistemas & Legados',
        description: 'Integrações com ERP, ferramentas legadas e bancos de dados.',
        detailedTitle: 'Orquestração de Dados e Integração com Sistemas Legados',
        detailedDescription:
          'A infraestrutura que liga o cérebro da IA ao coração operacional da sua empresa. Sem exigir a substituição de softwares antigos ou mudanças bruscas no fluxo de trabalho existente, criamos middlewares e pontes seguras para que os agentes de IA consultem estoques, verifiquem tabelas de preço, atualizem cadastros e registrem cada contato no ERP em tempo real.',
        howItWorks: [
          {
            title: 'Mapeamento da Arquitetura de Dados',
            description:
              'Identificação de bancos de dados relacionais, sistemas legados e fluxos de informação críticos.',
          },
          {
            title: 'Engenharia de Conectores & APIs',
            description:
              'Desenvolvimento de middlewares de alta performance e webhooks seguros, tolerantes a falhas.',
          },
          {
            title: 'Sincronização Bidirecional Contínua',
            description:
              'Garantia de consistência em tempo real entre ERP, bancos de dados e canais de atendimento.',
          },
          {
            title: 'Governança & Segurança LGPD',
            description:
              'Criptografia ponta a ponta, isolamento de dados sensíveis e trilhas de auditoria completas.',
          },
        ],
        deliverables: [
          'Middlewares e conectores customizados para ERPs e bancos relacionais',
          'Camada de cache inteligente e proteção para preservar a estabilidade de sistemas legados',
          'Documentação técnica completa de arquitetura, dicionário de dados e endpoints',
          'Relatórios de monitoramento e auditoria de tráfego em conformidade com a LGPD',
        ],
        benefits: [
          'Fim definitivo do retrabalho de digitação manual de informações entre sistemas',
          'Dados comerciais e operacionais unificados em tempo real sem silos departamentais',
          'Aproveitamento máximo dos investimentos já realizados em softwares corporativos',
        ],
        integrations: ['SAP', 'TOTVS', 'PostgreSQL', 'Oracle', 'Webhooks REST/GraphQL'],
      },
      {
        id: 'criar',
        name: 'Criar',
        stepNumber: '04',
        category: 'Engenharia Criativa',
        badge: 'Conteúdo & Anúncios',
        description: 'Conteúdo e anúncios em escala, alinhados à identidade da marca.',
        detailedTitle: 'Produção de conteúdo e anúncios em escala com IA',
        detailedDescription:
          'Escale a produção criativa de marketing e vendas sem perder a identidade da sua marca. A IA trabalha a partir das diretrizes de comunicação da empresa e produz variações de anúncios para mídia paga, roteiros de vendas, sequências de e-mail e posts, sempre com revisão do seu time antes de publicar.',
        howItWorks: [
          {
            title: 'Diretrizes da Marca',
            description:
              'Leitura do manual de identidade, das diretrizes de comunicação e das campanhas que já deram resultado.',
          },
          {
            title: 'Produção de Criativos em Escala',
            description:
              'Dezenas de variações de texto, headlines e ângulos de venda para testar em cada campanha.',
          },
          {
            title: 'Testes A/B e Otimização',
            description:
              'Os criativos entram em testes estruturados e as versões que vendem mais orientam a próxima rodada.',
          },
          {
            title: 'Reaproveitamento de Conteúdo',
            description:
              'Palestras, estudos de caso e reuniões viram posts, e-mails e materiais para o funil.',
          },
        ],
        deliverables: [
          'Gerador de textos configurado com as diretrizes de comunicação da empresa',
          'Acervo de criativos e testes A/B estruturados para Meta Ads e Google Ads',
          'Calendário de conteúdo com roteiros para posts, Reels e anúncios',
          'Esteira de produção de roteiros comerciais e sequências de nutrição de clientes',
        ],
        benefits: [
          'Redução de até 80% nos prazos e custos de desenvolvimento criativo',
          'Capacidade de testar novas hipóteses de mercado e posicionamento no mesmo dia',
          'Mais testes de anúncio por mês sem aumentar a equipe',
        ],
        integrations: ['Meta Ads', 'Google Ads', 'Canva', 'Notion', 'RD Station', 'WordPress / Webflow'],
      },
      {
        id: 'cuidar',
        name: 'Cuidar',
        stepNumber: '05',
        category: 'Pós-Venda',
        badge: 'Retenção & CS',
        description: 'Onboarding, suporte, upsell contínuo e alerta proativo de cancelamento.',
        detailedTitle: 'Retenção Preditiva, Onboarding Ativo e Suporte Autônomo',
        detailedDescription:
          'Garante que a jornada do cliente após o fechamento seja impecável, impulsionando a retenção e o crescimento de receita na base. O agente conduz o novo cliente pelo processo de ativação (onboarding), esclarece dúvidas técnicas e operacionais instantaneamente com base na sua documentação e analisa padrões de comportamento para disparar alertas preditivos antes que o cliente pense em cancelar, identificando também momentos ideais para expansão de contrato.',
        howItWorks: [
          {
            title: 'Onboarding Guiado e Interativo',
            description:
              'Conduz o novo cliente pelas configurações iniciais com checagem ativa de marcos de sucesso.',
          },
          {
            title: 'Suporte Resolutivo 24/7',
            description:
              'Soluciona dúvidas técnicas e operacionais consultando manuais internos em frações de segundo.',
          },
          {
            title: 'Detecção Preditiva de Churn',
            description:
              'Mapeia quedas de uso, frequência ou sentimentos em tickets para antecipar cancelamentos.',
          },
          {
            title: 'Gatilhos de Upsell & Cross-sell',
            description:
              'Identifica quando o cliente atinge limites de plano e sugere upgrades contextuais no momento certo.',
          },
        ],
        deliverables: [
          'Agente de suporte e CS integrado à documentação técnica e base de conhecimento',
          'Esteira interativa de onboarding com acompanhamento de progresso do usuário',
          'Painel preditivo de saúde da carteira de clientes com alertas de risco de cancelamento',
          'Automação de pesquisas de satisfação (NPS e CSAT) com tratativa automática',
        ],
        benefits: [
          'Aumento expressivo no Lifetime Value (LTV) e retenção líquida de receita',
          'Tempo de primeira resposta em suporte reduzido para menos de 10 segundos',
          'Equipe de CS desonerada de tarefas repetitivas para focar em relacionamento estratégico',
        ],
        integrations: ['Zendesk', 'Intercom', 'Freshdesk', 'Confluence', 'WhatsApp', 'Stripe'],
      },
      {
        id: 'diagnosticar',
        name: 'Diagnosticar',
        stepNumber: '06',
        category: 'Consultoria',
        badge: 'Auditoria & ROI',
        description: 'Mapa de gargalos, definição de prioridades e treinamento de equipes.',
        detailedTitle: 'Diagnóstico Estratégico de Funil e Consultoria em IA',
        detailedDescription:
          'Antes de automatizar, é essencial saber exatamente onde sua esteira comercial está perdendo dinheiro. Nossos especialistas realizam uma auditoria aprofundada na sua operação comercial, analisando métricas de conversão de ponta a ponta, gravações de chamadas e tempos de resposta para mapear os principais gargalos e desenhar um plano diretor de IA focado no maior retorno sobre investimento no menor prazo.',
        howItWorks: [
          {
            title: 'Auditoria de Funil e Métricas',
            description:
              'Coleta e análise minuciosa de dados reais de conversão, tempo de atendimento e perdas operacionais.',
          },
          {
            title: 'Análise de Conversas com IA',
            description:
              'Mineração de milhares de conversas para detectar objeções negligenciadas e falhas no pitch de vendas.',
          },
          {
            title: 'Desenho da Arquitetura de IA',
            description:
              'Especificação técnica sob medida da combinação de agentes e automações prioritárias.',
          },
          {
            title: 'Treinamento & Adoção de Equipes',
            description:
              'Capacitação prática das lideranças e do time comercial para operarem em sinergia com a IA.',
          },
        ],
        deliverables: [
          'Relatório executivo completo de diagnóstico comercial com mapa de atritos',
          'Blueprint arquitetural detalhando a especificação técnica de cada agente',
          'Estimativa fundamentada de ROI e cronograma de implementação priorizado',
          'Workshops e sessões de capacitação prática para o time de vendas e liderança',
        ],
        benefits: [
          'Total clareza de onde investir recursos de automação com respaldo em dados',
          'Eliminação de contratação de ferramentas redundantes ou ineficientes',
          'Plano de ação claro para destravar o crescimento e multiplicar a eficiência comercial',
        ],
        integrations: ['Gravações Google Meet/Zoom', 'Transcrições', 'Dashboards Executivos'],
      },
    ] as CustomSolutionItem[],
  },

  process: {
    title: 'Processo',
    subtitle: 'Da análise à escala, em três fases claras.',
    steps: [
      {
        number: '01',
        title: 'Diagnóstico',
        tagline: 'Mapeamento & Estratégia',
        duration: 'Semana 1',
        deliverable: 'Blueprint Arquitetural & Mapa de Gargalos',
        summary: 'Mapeamos o fluxo atual e identificamos os pontos de atrito.',
        details: [
          'Entrevistas de processo com liderança e time de vendas',
          'Mapeamento de perdas por tempo de resposta e falta de follow-up',
          'Desenho da arquitetura de IA e especificação de integrações',
        ],
      },
      {
        number: '02',
        title: 'Implementação',
        tagline: 'Construção & Integração',
        duration: 'Semanas 2 a 3',
        deliverable: 'Agentes Calibrados & Conectados em Produção',
        summary: 'Construímos, conectamos e validamos antes da liberação.',
        details: [
          'Treinamento da IA com regras de negócio e tom de voz exclusivo',
          'Integração com WhatsApp oficial e agendas',
          'Bateria de testes de edge cases e homologação assistida',
        ],
      },
      {
        number: '03',
        title: 'Operação',
        tagline: 'Otimização Contínua & ROI',
        duration: 'Contínuo',
        deliverable: 'Relatórios Semanais de Assertividade e Expansão',
        summary: 'Acompanhamos métricas e refinamos continuamente.',
        details: [
          'Monitoramento ativo de conversão e assertividade das respostas',
          'Ajustes semanais de scripts e prompts com dados reais',
          'Evolução contínua para novas etapas do funil de vendas',
        ],
      },
    ] as ProcessStep[],
  },

  /**
   * Preços oficiais. O semestral é a referência: os mesmos valores do Prospect (tabela
   * `servico`) e do que a Julia informa no WhatsApp. O app usa a tabela `app_plans` do Supabase
   * `ionext-agent-builder`. Ao mudar um valor, mude em todos.
   */
  plans: {
    label: 'Preço aberto',
    title: 'Planos',
    subtitle: 'O primeiro mês é grátis em todos. Depois, quanto maior o prazo, menor a mensalidade.',
    defaultTerm: 'semestral',
    terms: [
      { id: 'mensal', label: 'Mensal', base: 460, service: 230, commitment: 'sem fidelidade', summary: 'Sem fidelidade: cancele quando quiser.' },
      { id: 'semestral', label: 'Semestral', base: 400, service: 200, commitment: 'fidelidade de 6 meses', summary: '13% a menos que o mensal, com fidelidade de 6 meses.' },
      { id: 'anual', label: 'Anual', base: 360, service: 180, commitment: 'fidelidade de 12 meses', summary: '22% a menos que o mensal, com fidelidade de 12 meses.' },
    ] as PlanTerm[],
    note: 'Dashboards, sites e landing pages são projetos à parte, com orçamento próprio.',
    items: [
      {
        id: 'base',
        name: 'Agente base',
        target: 'Para começar',
        description: 'O agente de IA que atende o WhatsApp da sua empresa e qualifica cada cliente.',
        pricing: 'base',
        featured: false,
        features: [
          'Atende no WhatsApp 24 horas por dia',
          'Tira dúvidas com o seu catálogo e estoque',
          'Qualifica e separa quem quer comprar',
          'Entrega o resumo da conversa ao seu time',
          'Leva o cliente até a loja',
        ],
        ctaText: 'Quero o agente base',
        ctaHref: '/contato',
      },
      {
        id: 'base-servicos',
        name: 'Base + serviços',
        target: 'Do seu jeito',
        badge: 'Monte o seu',
        description: 'O agente base com os serviços que você escolher, para pagar só pelo que usa.',
        pricing: 'services',
        featured: true,
        features: [
          'Agendamento com confirmação e lembrete',
          'Follow-up de quem pediu orçamento e sumiu',
          'Pedidos e orçamentos prontos para a equipe',
          'Áudio e imagem: ouve e lê o que o cliente manda',
          'Cobrança por Pix ou link de pagamento',
          'Instagram e chat do site',
        ],
        ctaText: 'Montar meu agente',
        ctaHref: '/contato',
      },
      {
        id: 'sob-medida',
        name: 'Sob medida',
        target: 'Operações complexas',
        description: 'Projetos com integrações e regras próprias, desenhados a partir de um diagnóstico do seu funil.',
        price: 'Orçamento por projeto',
        priceNote: 'Depois do diagnóstico gratuito',
        featured: false,
        features: [
          'Agentes de vendas e suporte sob medida',
          'Integrações com ERP e legados',
          'Segurança avançada e conformidade LGPD',
          'Treinamento e capacitação do time',
        ],
        ctaText: 'Falar com a Ionext',
        ctaHref: '/contato',
      },
    ] as PlanItem[],
  },

  contact: {
    title: 'Vamos automatizar o seu funil.',
    subtitle:
      'Preencha as informações abaixo para receber um diagnóstico preliminar e entender o potencial de automação da sua empresa.',
    whatsappNumber: IONEXT_WHATSAPP_NUMBER,
    whatsappDisplay: IONEXT_WHATSAPP_DISPLAY,
    // TODO: Inserir e-mail corporativo oficial da Ionext
    email: 'contato@ionext.com.br',
    // TODO: Inserir endereço físico ou cidade sede
    location: 'Brasília, DF — Brasil',
    socials: {
      // TODO: Inserir perfil oficial do Instagram
      instagram: 'https://instagram.com/ionext_solutions',
      linkedin: 'https://www.linkedin.com/in/ionext-solutions-6887a944a/',
    },
    bottlenecks: [
      'Demora para qualificar clientes',
      'Clientes esquecidos no follow-up',
      'Perda de reuniões por no-show',
      'Integração com ERP / sistemas legados',
      'Outro gargalo operacional',
    ],
    expectationTimeline: [
      {
        step: '01',
        title: 'Análise do funil por especialista em até 24h',
        description: 'Mapeamento detalhado dos pontos de atrito e gargalos operacionais.',
      },
      {
        step: '02',
        title: 'Desenho do blueprint preliminar de IA',
        description: 'Estruturação da arquitetura recomendada de agentes e integrações.',
      },
      {
        step: '03',
        title: 'Sessão de diagnóstico de 30 min sem compromisso',
        description: 'Apresentação executiva e validação da viabilidade prática de ROI.',
      },
    ],
  },
} as const;

/** Sites-modelo do portfólio (sem marca real; arquivos em public/modelos/<slug>/). */
/** Ramos de atuação do portfólio. O id vai na URL: /portfolio?ramo=barbearias */
export type PortfolioSectorId = 'clinicas' | 'barbearias' | 'restaurantes' | 'celulares' | 'academias' | 'moda' | 'agro';

export interface PortfolioSector {
  id: PortfolioSectorId;
  label: string;
  /** Texto do CTA do fim da página quando o ramo está selecionado. */
  cta: { lead: string; em: string; text: string; message: string };
}

export const PORTFOLIO_SECTORS: readonly PortfolioSector[] = [
  {
    id: 'clinicas',
    label: 'Clínicas odontológicas',
    cta: {
      lead: 'A sua clínica pode ser',
      em: 'a próxima.',
      text: 'Conte como a clínica atende hoje. A gente mostra como ficaria o site dela, com WhatsApp em cada botão e pronto para aparecer no Google.',
      message: 'Olá! Vi o portfólio de sites da Ionext e quero um site assim para a minha clínica.',
    },
  },
  {
    id: 'barbearias',
    label: 'Barbearias & salões',
    cta: {
      lead: 'O seu espaço pode ser',
      em: 'o próximo.',
      text: 'Conte como a sua barbearia ou o seu salão marca horários hoje. A gente mostra como ficaria o site, com agendamento pelo WhatsApp em cada botão.',
      message: 'Olá! Vi o portfólio de sites da Ionext e quero um site assim para a minha barbearia ou salão.',
    },
  },
  {
    id: 'restaurantes',
    label: 'Lanchonetes & restaurantes',
    cta: {
      lead: 'A sua casa pode ser',
      em: 'a próxima.',
      text: 'Conte como você recebe pedidos e reservas hoje. A gente mostra como ficaria o site, com cardápio e pedido pelo WhatsApp em cada botão.',
      message: 'Olá! Vi o portfólio de sites da Ionext e quero um site assim para a minha lanchonete ou restaurante.',
    },
  },
  {
    id: 'celulares',
    label: 'Celulares & assistência',
    cta: {
      lead: 'A sua loja ou assistência pode ser',
      em: 'a próxima.',
      text: 'Conte como você recebe orçamentos e vende aparelhos hoje. A gente mostra como ficaria o seu site, com WhatsApp em cada aparelho e orçamento de reparo em um clique.',
      message: 'Olá! Vi o portfólio de sites da Ionext e quero um site assim para a minha loja de celulares ou assistência técnica.',
    },
  },
  {
    id: 'academias',
    label: 'Academias & studios',
    cta: {
      lead: 'A sua academia pode ser',
      em: 'a próxima.',
      text: 'Conte como você capta alunos hoje. A gente mostra como ficaria o seu site, com planos, horários e aula experimental pelo WhatsApp em cada botão.',
      message: 'Olá! Vi o portfólio de sites da Ionext e quero um site assim para a minha academia, box ou studio.',
    },
  },
  {
    id: 'moda',
    label: 'Lojas de roupa & moda',
    cta: {
      lead: 'A sua loja pode ser',
      em: 'a próxima.',
      text: 'Conte como você vende hoje. A gente mostra como ficaria o seu site, com coleção, looks, guia de medidas e a sacola que fecha o pedido no WhatsApp.',
      message: 'Olá! Vi o portfólio de sites da Ionext e quero um site assim para a minha loja de roupas.',
    },
  },
  {
    id: 'agro',
    label: 'Agropecuárias & casas de ração',
    cta: {
      lead: 'A sua loja pode ser',
      em: 'a próxima.',
      text: 'Conte como você recebe pedidos hoje. A gente mostra como ficaria o seu site, com os produtos da loja e a lista de compras que chega pronta no WhatsApp.',
      message: 'Olá! Vi o portfólio de sites da Ionext e quero um site assim para a minha agropecuária.',
    },
  },
];

export interface PortfolioItem {
  slug: string;
  sector: PortfolioSectorId;
  name: string;
  segment: string;
  concept: string;
  description: string;
  features: readonly string[];
  url: string;
  image: string;
  imageMobile: string;
  whatsappMessage: string;
}

export const PORTFOLIO_ITEMS: readonly PortfolioItem[] = [
  {
    slug: 'estetica',
    sector: 'clinicas',
    name: 'Odontologia estética',
    segment: 'Escuro e editorial',
    concept: 'Lentes de porcelana se alinhando no arco do sorriso.',
    description:
      'Visual escuro e editorial, tipografia clássica e um acento champanhe para quem vende lentes, clareamento e reabilitação.',
    features: ['Cena 3D própria', 'WhatsApp em cada tratamento', 'Equipe e CRO no rodapé', 'Feito para o celular'],
    url: '/modelos/estetica/index.html',
    image: '/assets/portfolio/estetica.jpg',
    imageMobile: '/assets/portfolio/estetica-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de odontologia estética no portfólio da Ionext e quero um site assim para a minha clínica.',
  },
  {
    slug: 'odontopediatria',
    sector: 'clinicas',
    name: 'Odontopediatria',
    segment: 'Claro e acolhedor',
    concept: 'Um dente que flutua num ninho de bolhas coloridas.',
    description:
      'Claro, acolhedor e direto para os pais: fases por idade, como é a primeira consulta e horários depois da escola.',
    features: ['Cena 3D própria', 'Conteúdo pensado para os pais', 'Perguntas frequentes', 'Feito para o celular'],
    url: '/modelos/odontopediatria/index.html',
    image: '/assets/portfolio/odontopediatria.jpg',
    imageMobile: '/assets/portfolio/odontopediatria-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de odontopediatria no portfólio da Ionext e quero um site assim para a minha clínica.',
  },
  {
    slug: 'ortodontia',
    sector: 'clinicas',
    name: 'Ortodontia',
    segment: 'Técnico e limpo',
    concept: 'Dentes que se alinham e um alinhador transparente que se encaixa.',
    description:
      'Técnico e limpo: comparação entre alinhador e aparelho, etapas do tratamento e convite para a avaliação.',
    features: ['Cena 3D própria', 'Comparativo de tratamentos', 'Etapas com progresso no scroll', 'Feito para o celular'],
    url: '/modelos/ortodontia/index.html',
    image: '/assets/portfolio/ortodontia.jpg',
    imageMobile: '/assets/portfolio/ortodontia-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de ortodontia no portfólio da Ionext e quero um site assim para a minha clínica.',
  },
  {
    slug: 'barbearia-classica',
    sector: 'barbearias',
    name: 'Barbearia clássica',
    segment: 'Escuro e tradicional',
    concept: 'Um poste de barbeiro de vidro com as listras girando.',
    description:
      'Tons escuros, latão e tipografia clássica para a barbearia de tesoura e navalha: cardápio de serviços com preço, barbeiros e agendamento.',
    features: ['Cena 3D própria', 'Cardápio de serviços com preço', 'Agendamento pelo WhatsApp', 'Feito para o celular'],
    url: '/modelos/barbearia-classica/index.html',
    image: '/assets/portfolio/barbearia-classica.jpg',
    imageMobile: '/assets/portfolio/barbearia-classica-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de barbearia clássica no portfólio da Ionext e quero um site assim para a minha barbearia.',
  },
  {
    slug: 'barbearia-urbana',
    sector: 'barbearias',
    name: 'Barbearia urbana',
    segment: 'Preto e neon',
    concept: 'Uma tesoura de aço que corta no ar enquanto os fios caem.',
    description:
      'Preto, verde-limão e letras grandes para a barbearia de degradê e freestyle: cortes em cartões, plano mensal e time com Instagram.',
    features: ['Cena 3D própria', 'Plano mensal em destaque', 'Time com Instagram', 'Feito para o celular'],
    url: '/modelos/barbearia-urbana/index.html',
    image: '/assets/portfolio/barbearia-urbana.jpg',
    imageMobile: '/assets/portfolio/barbearia-urbana-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de barbearia urbana no portfólio da Ionext e quero um site assim para a minha barbearia.',
  },
  {
    slug: 'salao-beleza',
    sector: 'barbearias',
    name: 'Salão de beleza',
    segment: 'Claro e sofisticado',
    concept: 'Mechas sedosas em tons de mel e rosé ondulando.',
    description:
      'Claro, elegante e feminino: serviços por área (cabelo, tratamentos, unhas e rosto), equipe e agendamento com foto de referência.',
    features: ['Cena 3D própria', 'Serviços por área com preço', 'Equipe em destaque', 'Feito para o celular'],
    url: '/modelos/salao-beleza/index.html',
    image: '/assets/portfolio/salao-beleza.jpg',
    imageMobile: '/assets/portfolio/salao-beleza-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de salão de beleza no portfólio da Ionext e quero um site assim para o meu salão.',
  },
  {
    slug: 'hamburgueria',
    sector: 'restaurantes',
    name: 'Hamburgueria',
    segment: 'Retrô e divertido',
    concept: 'Um hambúrguer que se monta camada por camada.',
    description:
      'Creme, vermelho-ketchup e letras gordas para a lanchonete de smash e delivery: cardápio em cartões com preço, combos e pedido pelo WhatsApp.',
    features: ['Cena 3D própria', 'Cardápio com preço', 'Pedido pelo WhatsApp', 'Feito para o celular'],
    url: '/modelos/hamburgueria/index.html',
    image: '/assets/portfolio/hamburgueria.jpg',
    imageMobile: '/assets/portfolio/hamburgueria-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de hamburgueria no portfólio da Ionext e quero um site assim para a minha lanchonete.',
  },
  {
    slug: 'restaurante',
    sector: 'restaurantes',
    name: 'Restaurante',
    segment: 'Escuro e elegante',
    concept: 'Uma taça de cristal com o vinho girando.',
    description:
      'Vinho, dourado e tipografia clássica para a casa à la carte: menu em três tempos, menu degustação, o chef e reserva de mesa pelo WhatsApp.',
    features: ['Cena 3D própria', 'Menu em tempos', 'Reserva pelo WhatsApp', 'Feito para o celular'],
    url: '/modelos/restaurante/index.html',
    image: '/assets/portfolio/restaurante.jpg',
    imageMobile: '/assets/portfolio/restaurante-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de restaurante no portfólio da Ionext e quero um site assim para o meu restaurante.',
  },
  {
    slug: 'pizzaria',
    sector: 'restaurantes',
    name: 'Pizzaria',
    segment: 'Claro e acolhedor',
    concept: 'Oito fatias que se encaixam numa pizza fumegante.',
    description:
      'Clima de cantina, com verde, branco e vermelho: sabores com preço por tamanho, promoção da semana e delivery pelo WhatsApp.',
    features: ['Cena 3D própria', 'Sabores por tamanho', 'Promoção em destaque', 'Feito para o celular'],
    url: '/modelos/pizzaria/index.html',
    image: '/assets/portfolio/pizzaria.jpg',
    imageMobile: '/assets/portfolio/pizzaria-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de pizzaria no portfólio da Ionext e quero um site assim para a minha pizzaria.',
  },
  {
    slug: 'assistencia-express',
    sector: 'celulares',
    name: 'Assistência express',
    segment: 'Técnico e ágil',
    concept: 'Um smartphone se abrindo em camadas técnicas com tela e peças alinhadas.',
    description:
      'Foco em agilidade, confiança e peças com garantia: orçamento rápido pelo WhatsApp, troca de tela e bateria em 30 min e consulta de ordem de serviço.',
    features: ['Cena 3D própria', 'Orçamento pelo WhatsApp', 'Garantia de 1 ano', 'Feito para o celular'],
    url: '/modelos/assistencia-express/index.html',
    image: '/assets/portfolio/assistencia-express.jpg',
    imageMobile: '/assets/portfolio/assistencia-express-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de assistência express no portfólio da Ionext e quero um site assim para a minha assistência.',
  },
  {
    slug: 'loja-smartphones',
    sector: 'celulares',
    name: 'Loja de celulares',
    segment: 'Dark e premium',
    concept: 'iPhone 17 interativo em 3D que alterna entre Xiaomi e Galaxy ao clicar.',
    description:
      'Vitrine interativa com iPhone 17, Xiaomi 15 Ultra e Galaxy S25 que trocam ao toque: seminovos com bateria 100%, avaliação de usados e parcelamento.',
    features: ['Cena 3D interativa', 'Alterna iPhone/Xiaomi/Galaxy', 'Avaliação de troca pelo WhatsApp', 'Feito para o celular'],
    url: '/modelos/loja-smartphones/index.html',
    image: '/assets/portfolio/loja-smartphones.jpg',
    imageMobile: '/assets/portfolio/loja-smartphones-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de loja de celulares no portfólio da Ionext e quero um site assim para a minha loja.',
  },
  {
    slug: 'reparo-placas',
    sector: 'celulares',
    name: 'Laboratório de placas',
    segment: 'Laboratório e precisão',
    concept: 'Um microprocessador com trilhas de circuito energizadas e componentes eletrônicos.',
    description:
      'Para quem resolve o que os outros condenam: reparo avançado de placas, Face ID, solda BGA, recuperação de molhados e atendimento para lojistas parceiros.',
    features: ['Cena 3D própria', 'Diagnóstico laboratorial e laudo', 'Envio por motoboy ou correios', 'Feito para o celular'],
    url: '/modelos/reparo-placas/index.html',
    image: '/assets/portfolio/reparo-placas.jpg',
    imageMobile: '/assets/portfolio/reparo-placas-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de laboratório de placas no portfólio da Ionext e quero um site assim para o meu laboratório.',
  },
  {
    slug: 'academia-musculacao',
    sector: 'academias',
    name: 'Academia de musculação',
    segment: 'Preto e laranja',
    concept: 'Uma barra olímpica carregada que faz repetições no ar.',
    description:
      'Preto, laranja-fogo e títulos condensados gigantes para a academia 24h: modalidades, planos sem pegadinha, estrutura em bento e aula grátis pelo WhatsApp.',
    features: ['Cena 3D própria', 'Planos com destaque', 'Aula experimental pelo WhatsApp', 'Feito para o celular'],
    url: '/modelos/academia-musculacao/index.html',
    image: '/assets/portfolio/academia-musculacao.jpg',
    imageMobile: '/assets/portfolio/academia-musculacao-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de academia de musculação no portfólio da Ionext e quero um site assim para a minha academia.',
  },
  {
    slug: 'box-cross',
    sector: 'academias',
    name: 'Box de cross training',
    segment: 'Concreto e vermelho',
    concept: 'Um kettlebell de ferro em swing, soltando giz no topo.',
    description:
      'Claro como concreto, vermelho e letras largas para o box: WOD do dia com 3 níveis, grade de turmas, planos por frequência e coaches.',
    features: ['Cena 3D própria', 'WOD do dia e níveis', 'Grade de horários', 'Feito para o celular'],
    url: '/modelos/box-cross/index.html',
    image: '/assets/portfolio/box-cross.jpg',
    imageMobile: '/assets/portfolio/box-cross-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de box de cross training no portfólio da Ionext e quero um site assim para o meu box.',
  },
  {
    slug: 'studio-pilates',
    sector: 'academias',
    name: 'Studio de pilates',
    segment: 'Claro e sereno',
    concept: 'Uma bola suíça e um anel de pilates no ritmo da respiração.',
    description:
      'Creme, sálvia e serifa leve para o studio: aulas por objetivo, primeira aula passo a passo, planos por vezes na semana e equipe com CREFITO.',
    features: ['Cena 3D própria', 'Aulas por objetivo', 'Planos por frequência', 'Feito para o celular'],
    url: '/modelos/studio-pilates/index.html',
    image: '/assets/portfolio/studio-pilates.jpg',
    imageMobile: '/assets/portfolio/studio-pilates-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de studio de pilates no portfólio da Ionext e quero um site assim para o meu studio.',
  },
  {
    slug: 'studio-funcional',
    sector: 'academias',
    name: 'Studio de treino funcional',
    segment: 'Preto e dourado',
    concept: 'Um halter dourado em 3D que acompanha a rolagem de página em página.',
    description:
      'Site completo com 5 páginas (início, método, desafio, quem somos e contato): desafio de 21 dias com contagem regressiva, equipe em crachás e inscrição pelo WhatsApp.',
    features: ['Cena 3D própria', '5 páginas', 'Desafio com contagem regressiva', 'Feito para o celular'],
    url: '/modelos/studio-funcional/index.html',
    image: '/assets/portfolio/studio-funcional.jpg',
    imageMobile: '/assets/portfolio/studio-funcional-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de studio de treino funcional no portfólio da Ionext e quero um site assim para o meu studio.',
  },
  {
    slug: 'loja-roupas',
    sector: 'moda',
    name: 'Loja de roupas autoral',
    segment: 'Escuro e editorial',
    concept: 'A camiseta da marca em fotos de produto que giram 360°: arraste para ver frente, lateral e costas.',
    description:
      'Loja que vende pelo WhatsApp: coleção com filtro, cor e tamanho, looks prontos com fotos de pessoas, guia de medidas e sacola que monta o pedido e envia pelo WhatsApp.',
    features: ['Giro 360° da peça', 'Sacola com pedido no WhatsApp', 'Looks e guia de medidas', 'Feito para o celular'],
    url: '/modelos/loja-roupas/index.html',
    image: '/assets/portfolio/loja-roupas.jpg',
    imageMobile: '/assets/portfolio/loja-roupas-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de loja de roupas no portfólio da Ionext e quero um site assim para a minha loja.',
  },
  {
    slug: 'agropecuaria',
    sector: 'agro',
    name: 'Agropecuária e casa de ração',
    segment: 'Amarelo-milho e vermelho',
    concept: 'Uma balança de balcão em 3D: o milho cai no prato e o ponteiro sobe até o peso.',
    description:
      'Colorido como saco de ração: produtos por tipo de bicho, horta e ferragem, kit para quem leva pintinho e uma caderneta em que o cliente monta a lista e manda pelo WhatsApp.',
    features: ['Cena 3D própria', 'Lista de compras no WhatsApp', 'Venda por quilo ou saco', 'Feito para o celular'],
    url: '/modelos/agropecuaria/index.html',
    image: '/assets/portfolio/agropecuaria.jpg',
    imageMobile: '/assets/portfolio/agropecuaria-mobile.jpg',
    whatsappMessage: 'Olá! Vi o modelo de site de agropecuária no portfólio da Ionext e quero um site assim para a minha loja.',
  },
];
