export type ProjectCategory = 'todos' | 'web-apps' | 'sites' | 'apis' | 'academicos';

export interface ProjectItem {
  id: string;
  slug: string;
  index: string; // Ex: "01 / 06"
  order: string; // Ex: "ORDEM DÓRICA", "ORDEM CORÍNTIA", "ORDEM JÔNICA"
  title: string;
  category: ProjectCategory;
  categoryLabel: string; // Ex: "WEB APP"
  summary: string;
  problem: string;
  solution: string;
  stack: string[];
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
  year: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "cronostudy",
    slug: "cronostudy",
    index: "01 / 06",
    order: "ORDEM DÓRICA",
    title: "CronoStudy",
    category: "web-apps",
    categoryLabel: "WEB APP",
    summary: "EdTech SaaS para gerenciar cronogramas de estudo com distribuição inteligente de disciplinas.",
    problem: "Estudantes pré-vestibulares e universitários perdem horas organizando cronogramas estáticos em planilhas que se desatualizam no primeiro imprevisto.",
    solution: "Desenvolvi uma plataforma SaaS que recalcula rotinas dinamicamente, monitora ciclos de estudo e oferece métricas de retenção baseadas em repetição espaçada.",
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Zustand"],
    highlights: [
      "Algoritmo de redistribuição automática de horas vagas",
      "Painel com métricas de desempenho em tempo real",
      "Arquitetura escalável com autenticação robusta"
    ],
    liveUrl: "https://cronostudy.vercel.app",
    githubUrl: "https://github.com/pedrosantosdev08/cronostudy",
    year: "2025"
  },
  {
    id: "physiomonitoring",
    slug: "physiomonitoring",
    index: "02 / 06",
    order: "ORDEM CORÍNTIA",
    title: "PhysioMonitoring",
    category: "web-apps",
    categoryLabel: "WEB APP",
    summary: "SaaS de fisioterapia digital para gestão clínica de pacientes e acompanhamento de evolução motora.",
    problem: "Fisioterapeutas dependem de anotações físicas ou prontuários desarticulados, sem histórico visual de amplitude de movimento e adesão a exercícios caseiros.",
    solution: "Criei um ecossistema digital onde profissionais prescrevem sessões guiadas em vídeo e acompanham em gráficos a evolução angular das articulações.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Firebase"],
    highlights: [
      "Prontuário eletrônico em conformidade com LGPD",
      "Módulo de tele-avaliação e acompanhamento assíncrono",
      "Fluxo de agendamento e alertas automáticos aos pacientes"
    ],
    liveUrl: "https://physiomonitoring.vercel.app",
    githubUrl: "https://github.com/pedrosantosdev08/physiomonitoring",
    year: "2025"
  },
  {
    id: "futurinhos-fc",
    slug: "futurinhos-fc",
    index: "03 / 06",
    order: "ORDEM JÔNICA",
    title: "Futurinhos FC",
    category: "sites",
    categoryLabel: "SITE INSTITUCIONAL",
    summary: "Site institucional de alto impacto para escolinha e equipe de futebol society juvenil.",
    problem: "A agremiação precisava profissionalizar sua captação de novos atletas e centralizar tabelas de torneios que antes circulavam apenas em grupos de mensagens.",
    solution: "Construí um portal responsivo com estética esportiva moderna, integração com formulário direto para matrículas e agenda atualizada de jogos.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    highlights: [
      "Design responsivo com microinterações esportivas fluidas",
      "Painel administrativo simplificado para postagem de placares",
      "100% de pontuação em Core Web Vitals e SEO local"
    ],
    liveUrl: "https://futurinhosfc.com.br",
    githubUrl: "https://github.com/pedrosantosdev08/futurinhos-fc",
    year: "2024"
  },
  {
    id: "smart-city-sensor",
    slug: "smart-city-sensor",
    index: "04 / 06",
    order: "ORDEM TUSCANA",
    title: "Smart City Sensor API",
    category: "apis",
    categoryLabel: "API / BACK-END",
    summary: "API de alta vazão para telemetria de sensores urbanos inteligentes e observabilidade distribuída.",
    problem: "Processamento de picos massivos de leituras de temperatura, umidade e tráfego urbano exigiam uma arquitetura tolerante a falhas e instrumentada.",
    solution: "Arquitetei uma API em Node.js com ingestão orientada a eventos, pipeline de métricas Prometheus/Grafana e tracing distribuído para seminário técnico.",
    stack: ["Node.js", "TypeScript", "Express", "Docker", "Prometheus"],
    highlights: [
      "Taxa de ingestão superior a 15k requisições/minuto em testes de estresse",
      "Dashboards Grafana para monitoramento de latência P99",
      "Documentação OpenAPI/Swagger interativa e conteinerizada"
    ],
    githubUrl: "https://github.com/pedrosantosdev08/smart-city-sensor-api",
    year: "2024"
  },
  {
    id: "agora-design-system",
    slug: "agora-design-system",
    index: "05 / 06",
    order: "ORDEM COMPOSTA",
    title: "Ágora Component Lab",
    category: "academicos",
    categoryLabel: "ACADÊMICO",
    summary: "Laboratório de componentes com estética arqueológica e acessibilidade estrita WCAG 2.2 AA.",
    problem: "Falta de referências práticas de sistemas de design com forte identidade visual clássica que cumprissem padrões estritos de tecnologia assistiva.",
    solution: "Desenvolvimento de um catálogo de primitivas React documentadas com Storybook, navegação total por teclado e temas de alto contraste.",
    stack: ["React 19", "TypeScript", "Tailwind CSS v4", "Radix UI"],
    highlights: [
      "100% de cobertura nos testes de contraste e leitores de tela",
      "Suporte nativo a 'prefers-reduced-motion'",
      "Tokens de design expostos via CSS Variables nativas"
    ],
    githubUrl: "https://github.com/pedrosantosdev08/agora-component-lab",
    year: "2026"
  },
  {
    id: "olinda-transit-core",
    slug: "olinda-transit-core",
    index: "06 / 06",
    order: "ORDEM MONUMENTAL",
    title: "Olinda Transit Core",
    category: "apis",
    categoryLabel: "API / BACK-END",
    summary: "Microsserviço de roteirização e estimativa de chegadas para o transporte público regional de Olinda/Recife.",
    problem: "Dados de linhas municipais fragmentados e difícil integração para desenvolvedores de aplicativos locais.",
    solution: "Criação de um agregador open-source com cache Redis em borda que normaliza itinerários em padrões GTFS para fácil consumo comunitário.",
    stack: ["Node.js", "TypeScript", "Redis", "Fastify"],
    highlights: [
      "Cache em memória reduzindo tempo de resposta médio para < 12ms",
      "Padronização aberta de paradas e horários em formato JSON",
      "Projeto de extensão acadêmica UNINASSAU"
    ],
    githubUrl: "https://github.com/pedrosantosdev08/olinda-transit-core",
    year: "2025"
  }
];
