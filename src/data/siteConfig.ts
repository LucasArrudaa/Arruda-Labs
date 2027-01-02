export interface ProjectHowItWorksStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  tagline: string;
  status: string;
  year: string;
  description: string;
  problemSolved: string;
  architecture: string;
  stack: string[];
  howItWorks: ProjectHowItWorksStep[];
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
    osName: "Arruda OS",
    osVersion: "2.0 Gold",
    tagline: "Sites, sistemas sob medida e projetos digitais sem enrolação.",
    year: new Date().getFullYear(),
  },
  owner: {
    firstName: "LUCAS",
    lastName: "ARRUDA",
    name: "Lucas Arruda",
    role: "Desenvolvedor Full-Stack · Sistemas sob medida",
    photo: "/lucas-arruda.webp",
    location: "Campina Grande, PB · Atendimento para todo o Brasil",
    shortLocation: "Paraíba · Brasil",
  },
  contact: {
    whatsappRaw: "5583996063342",
    whatsappDisplay: "(83) 99606-3342",
    email: "devlucasarruda7@gmail.com",
    instagramHandle: "@lucasarrudaa7",
    instagramUrl: "https://www.instagram.com/lucasarrudaa7/",
    githubHandle: "LucasArrudaa",
    githubUrl: "https://github.com/LucasArrudaa",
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
      "Sites, catálogos e qualquer tipo de sistema sob medida. Role a página para transformar a ideia em sistema e explorar o Arruda OS.",
    primaryCta: "Explorar Arruda OS",
    secondaryCta: "Falar comigo",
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
        tagline: "Vitrine digital, carrinho inteligente e orçamento técnico no WhatsApp",
        status: "Em produção",
        year: "2025",
        description:
          "Vitrine digital completa para loja de eletrônicos e acessórios em Campina Grande, com catálogo por categorias, carrinho com finalização direta no WhatsApp e fluxo de orçamento para assistência técnica.",
        problemSolved:
          "A loja perdia vendas respondendo preços e disponibilidade manualmente no direct. O sistema organiza o catálogo e já entrega o pedido estruturado no WhatsApp pronto para fechamento.",
        architecture:
          "SPA responsiva focada em carregamento instantâneo no 4G, com estado persistente de carrinho, filtragem client-side sem latência e gerador dinâmico de mensagem formatada para a API do WhatsApp.",
        stack: ["React", "TypeScript", "Tailwind CSS", "WhatsApp API", "Vercel"],
        howItWorks: [
          {
            step: "01",
            title: "Exploração e filtros rápidos",
            detail:
              "O cliente navega por categorias (acessórios, smartphones, áudio) ou busca direto pelo modelo desejado com resposta imediata.",
          },
          {
            step: "02",
            title: "Carrinho ou assistência guiada",
            detail:
              "Ele adiciona produtos ao carrinho com cálculo automático de subtotal ou escolhe o fluxo guiado de reparo informando aparelho e defeito.",
          },
          {
            step: "03",
            title: "Fechamento estruturado no WhatsApp",
            detail:
              "Com um clique, o sistema monta um resumo completo do pedido ou orçamento e abre a conversa direta com a equipe da loja.",
          },
        ],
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
        tagline: "Controle financeiro pessoal com gráficos, metas e sincronização em nuvem",
        status: "Em produção",
        year: "2025",
        description:
          "Aplicação web de controle financeiro pessoal na nuvem ou local, com acompanhamento mensal de entradas, gastos essenciais, não essenciais, gráficos de comprometimento de renda e reserva de emergência.",
        problemSolved:
          "Planilhas tradicionais são difíceis de usar no celular e fáceis de quebrar fórmulas. O sistema entrega uma experiência visual simples para enxergar para onde o dinheiro vai em segundos.",
        architecture:
          "Aplicação web híbrida que funciona tanto 100% offline/local quanto sincronizada na nuvem com login Google, separando lançamentos mensais, metas e cálculos de reserva em tempo real.",
        stack: ["React", "TypeScript", "Autenticação Google", "Cloud Sync", "Charts"],
        howItWorks: [
          {
            step: "01",
            title: "Acesso instantâneo (Nuvem ou Local)",
            detail:
              "O usuário pode entrar com a conta Google para sincronizar entre celular e PC, ou usar no modo local sem precisar criar conta.",
          },
          {
            step: "02",
            title: "Classificação inteligente de gastos",
            detail:
              "Entradas e saídas são separadas entre gastos essenciais, estilo de vida e reserva, atualizando os indicadores mensais automaticamente.",
          },
          {
            step: "03",
            title: "Visão clara de comprometimento e metas",
            detail:
              "Gráficos mostram o percentual da renda comprometido, evolução da reserva de emergência e quanto ainda pode ser gasto no mês.",
          },
        ],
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
        tagline: "Instrumento de cordas virtuais tocado no ar com visão computacional",
        status: "No ar · Open Demo",
        year: "2026",
        description:
          "Instrumento musical de cordas virtuais no ar rodando 100% no navegador, usando rastreamento de mãos pela câmera (MediaPipe), síntese física de áudio Karplus-Strong sem samples e Canvas 2D.",
        problemSolved:
          "Demonstra o poder da web moderna para unir visão computacional e síntese de áudio em tempo real sem precisar instalar aplicativos ou depender de servidores pesados.",
        architecture:
          "Pipeline 100% client-side: MediaPipe detecta 21 pontos da mão por frame, um motor de física detecta o cruzamento da ponta dos dedos com as cordas no Canvas 2D e dispara o sintetizador Karplus-Strong na Web Audio API.",
        stack: ["MediaPipe Hands", "Web Audio API", "Karplus-Strong", "Canvas 2D", "JavaScript"],
        howItWorks: [
          {
            step: "01",
            title: "Rastreamento das mãos pela câmera",
            detail:
              "O modelo de IA identifica a posição exata dos dedos em tempo real direto no navegador, com fallback completo para mouse ou toque.",
          },
          {
            step: "02",
            title: "Detecção de toque e vibração física",
            detail:
              "Quando o dedo atravessa uma corda virtual, o sistema calcula a velocidade do gesto para definir volume e intensidade da vibração visual.",
          },
          {
            step: "03",
            title: "Síntese sonora sem samples gravados",
            detail:
              "O algoritmo Karplus-Strong gera o som matematicamente em tempo real, permitindo trocar escalas musicais e timbres instantaneamente.",
          },
        ],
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
          "Você conta o que precisa no WhatsApp ou por e-mail. Entendemos seu objetivo, sua rotina e definimos juntos o melhor caminho.",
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
          "O domínio e o controle ficam com você. Depois da entrega, continuo disponível no WhatsApp ou e-mail para tirar dúvidas, fazer ajustes ou adicionar novas funções conforme o seu negócio evoluir.",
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

export function getMailtoUrl(subject?: string, body?: string) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${siteConfig.contact.email}${query ? `?${query}` : ""}`;
}
