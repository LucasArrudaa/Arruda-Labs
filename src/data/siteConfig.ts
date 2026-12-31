export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  description: string;
  highlights: string[];
  url?: string;
  image?: string;
  displayUrl: string;
  featured?: boolean;
  isCustomConcept?: boolean;
}

export interface ServiceItem {
  id: "sites" | "sistemas" | "sob-demanda";
  title: string;
  description: string;
}

export interface ProcessStep {
  phase: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteConfig = {
  brand: {
    prefix: "ARRUDA",
    suffix: "LABS",
    fullName: "Arruda Labs",
    tagline: "Sites, sistemas sob medida e projetos digitais sem enrolação.",
    year: new Date().getFullYear(),
  },
  owner: {
    name: "Lucas Arruda",
    location: "Campina Grande, PB · Atendimento para todo o Brasil",
    shortLocation: "Paraíba · Brasil",
  },
  contact: {
    whatsappRaw: "5583996063342",
    whatsappDisplay: "(83) 99606-3342",
    instagramHandle: "@lucasarrudaa7",
    instagramUrl: "https://www.instagram.com/lucasarrudaa7/",
    defaultWhatsAppMessage:
      "Olá Lucas! Vi o site da Arruda Labs e gostaria de conversar sobre um projeto.",
    heading: "Vamos tirar seu projeto do papel?",
    subtitle:
      "Me conte o que você precisa e vamos conversar sobre a melhor forma de construir.",
    directCta: "Chamar no WhatsApp",
    projectTypes: [
      "Site ou landing page",
      "Sistema sob medida",
      "Loja / catálogo com WhatsApp",
      "Automação ou ideia específica",
      "Ainda quero conversar para definir",
    ],
  },
  navLinks: [
    { label: "Serviços", href: "#servicos" },
    { label: "Projetos", href: "#projetos" },
    { label: "Como funciona", href: "#como" },
    { label: "Dúvidas", href: "#duvidas" },
  ],
  hero: {
    badge: "Projetos digitais sob medida",
    headline: "Sua ideia em código, do jeito certo.",
    subtitle:
      "Sites, catálogos e qualquer tipo de sistema sob medida. A gente conversa primeiro, define o melhor caminho e coloca seu projeto no ar.",
    primaryCta: "Pedir orçamento",
    secondaryCta: "Ver projetos",
  },
  services: {
    heading: "O que a Arruda Labs faz por você",
    subtitle:
      "Do site que apresenta seu negócio ao sistema completo que organiza sua rotina — sempre desenhado depois de ouvir o que você realmente precisa.",
    items: [
      {
        id: "sites",
        title: "Sites e landing pages",
        description:
          "Páginas rápidas, modernas e pensadas para celular e computador, feitas para passar confiança e transformar visitantes em conversas no WhatsApp.",
      },
      {
        id: "sistemas",
        title: "Sistemas sob medida",
        description:
          "Controle financeiro, gestão de loja, catálogo com pedidos, agendamentos ou qualquer sistema específico para o seu dia a dia — sem planilha perdida.",
      },
      {
        id: "sob-demanda",
        title: "Projetos sob demanda e suporte",
        description:
          "Tem uma ideia fora do padrão? A gente conversa, alinha escopo e tecnologia antes de começar e eu sigo por perto depois que o projeto vai ao ar.",
      },
    ] as ServiceItem[],
  },
  projects: {
    heading: "Projetos que já estão no ar",
    subtitle:
      "Soluções reais desenvolvidas para organizar finanças, vender melhor e resolver problemas práticos.",
    items: [
      {
        id: "mstore",
        name: "M.store",
        category: "Loja & Assistência Técnica",
        description:
          "Vitrine digital completa para loja de eletrônicos e acessórios em Campina Grande, com catálogo por categorias, carrinho com finalização direta no WhatsApp e fluxo de orçamento para assistência técnica.",
        highlights: [
          "Catálogo com busca e filtros por categoria",
          "Pedido rápido integrado ao WhatsApp",
          "Orçamento guiado de assistência técnica",
        ],
        url: "https://mstorecg.vercel.app/",
        image: "/projects/mstore-cg.png",
        displayUrl: "mstorecg.vercel.app",
        featured: true,
      },
      {
        id: "planilha-arruda",
        name: "Planilha Arruda",
        category: "Sistema Web Financeiro",
        description:
          "Aplicação web de controle financeiro pessoal na nuvem ou local, com acompanhamento mensal de entradas, gastos essenciais, não essenciais, gráficos de comprometimento de renda e reserva de emergência.",
        highlights: [
          "Painel mensal com gráficos e metas",
          "Controle contínuo de reserva e investimentos",
          "Conta na nuvem com Google ou modo local",
        ],
        url: "https://controle-financeiro-ten-roan.vercel.app/",
        image: "/projects/planilha-arruda.png",
        displayUrl: "controle-financeiro-ten-roan.vercel.app",
      },
      {
        id: "air-strings",
        name: "Air Strings",
        category: "Experimento Interativo · IA & Áudio",
        description:
          "Instrumento musical de cordas virtuais no ar rodando 100% no navegador, usando rastreamento de mãos pela câmera (MediaPipe), síntese física de áudio Karplus-Strong sem samples e Canvas 2D.",
        highlights: [
          "Rastreamento de mãos em tempo real pela câmera ou mouse",
          "Síntese física de cordas com timbres e escalas musicais",
          "Processamento 100% local no navegador com baixa latência",
        ],
        url: "https://lucasarrudaa.github.io/air-strings/",
        image: "/projects/air-strings.png",
        displayUrl: "lucasarrudaa.github.io/air-strings",
      },
    ] as ProjectItem[],
  },
  process: {
    heading: "Do primeiro contato ao projeto no ar",
    subtitle:
      "Qualquer tipo de sistema é bem-vindo — o segredo está em alinhar tudo com clareza antes de escrever a primeira linha de código.",
    steps: [
      {
        phase: "FASE 01",
        title: "Conversa",
        description:
          "Você conta o que precisa no WhatsApp. Entendemos seu objetivo, sua rotina e definimos juntos se faz sentido e qual o melhor caminho.",
      },
      {
        phase: "FASE 02",
        title: "Proposta",
        description:
          "Envio um plano direto ao ponto: o que vai ser feito, prazo estimado e valor fechado, sem letra miúda e sem compromisso.",
      },
      {
        phase: "FASE 03",
        title: "Construção",
        description:
          "Desenvolvo o projeto em etapas claras e vou te mostrando a evolução para ajustar detalhes enquanto tudo ganha forma.",
      },
      {
        phase: "FASE 04",
        title: "No ar",
        description:
          "Publico tudo configurado no seu domínio, testo no celular e no computador e fico disponível para suporte e novas melhorias.",
        highlight: true,
      },
    ] as ProcessStep[],
  },
  about: {
    heading: "Você fala direto com quem constrói",
    paragraphs: [
      "Eu sou Lucas Arruda, desenvolvedor web e criador da Arruda Labs. Aqui não existe intermediário, fila de atendimento nem termo técnico complicado só para parecer difícil.",
      "Eu topo desenvolver desde uma landing page enxuta até sistemas sob medida bem específicos — contanto que a gente sente antes para alinhar o problema, o escopo e a melhor forma de prosseguir.",
      "Meu foco é entregar software bonito, rápido e que realmente funcione na prática, no celular e no computador.",
    ],
  },
  faq: {
    heading: "Dúvidas",
    subtitle: "Respostas diretas para as perguntas mais comuns antes de começar.",
    items: [
      {
        question: "Que tipo de sistema você desenvolve?",
        answer:
          "Qualquer sistema web que faça sentido para o seu negócio ou ideia: sites institucionais, landing pages, catálogos com pedido no WhatsApp, painéis financeiros, gestão de clientes/estoque, agendamentos e ferramentas internas. Sempre conversamos antes para definir como vamos prosseguir.",
      },
      {
        question: "Quanto custa um projeto?",
        answer:
          "Depende do tamanho e do que o projeto precisa fazer. Depois de uma conversa rápida para entender a sua necessidade, eu te passo uma proposta por escrito com valor fechado e prazo definido, sem surpresas.",
      },
      {
        question: "Quanto tempo demora para ficar pronto?",
        answer:
          "Uma landing page ou site enxuto costuma ficar pronto em poucos dias. Sistemas sob medida variam conforme as funcionalidades, mas você acompanha o progresso desde a primeira semana.",
      },
      {
        question: "Preciso já ter tudo planejado, textos e fotos prontos?",
        answer:
          "Não precisa. Se você já tiver material, ótimo; se tiver só a ideia na cabeça, eu te ajudo a organizar a estrutura, os textos e o fluxo das telas durante a nossa conversa inicial.",
      },
      {
        question: "O site ou sistema funciona bem no celular?",
        answer:
          "Sim. Todo projeto já nasce responsivo, pensado para abrir rápido e ser fácil de usar tanto no celular quanto no computador.",
      },
      {
        question: "E depois que o projeto estiver no ar?",
        answer:
          "O domínio e o controle ficam com você. Depois da entrega, continuo disponível no WhatsApp para tirar dúvidas, fazer ajustes ou adicionar novas funções conforme o seu negócio evoluir.",
      },
    ] as FaqItem[],
  },
};

export function getWhatsAppUrl(message?: string) {
  const text = encodeURIComponent(
    message || siteConfig.contact.defaultWhatsAppMessage
  );
  return `https://wa.me/${siteConfig.contact.whatsappRaw}?text=${text}`;
}
