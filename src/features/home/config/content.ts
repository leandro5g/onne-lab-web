/**
 * Textos da página inicial. Só fatos confirmados: currículo do fundador, pesquisa em fontes
 * oficiais (06/12/2026) e decisões do dono. Nada de números, resultados ou clientes inventados.
 */
export const hero = {
  title: "Transformamos ideias em soluções digitais.",
  lead: "Aplicativos, sistemas enterprise e inteligência artificial para empresas que precisam tirar um projeto do papel.",
  action: "Conversar no WhatsApp",
  secondaryAction: "Ver o que já construímos",
  areas: ["Apps iOS e Android", "Sistemas enterprise", "IA e agentes", "Automações", "Sites", "Outsourcing"],
} as const;

/** Faixa de fatos logo abaixo da primeira tela. */
export const highlights = [
  { value: "10+", label: "anos de experiência da equipe em produtos digitais" },
  { value: "15", label: "empresas na trajetória da equipe, de fintechs a varejo, saúde e indústria" },
  { value: "6", label: "serviços, de apps e sistemas enterprise a IA e outsourcing" },
] as const;

export type ProjectTag = "App" | "Web" | "Enterprise" | "IA";

export interface ProjectLogo {
  src: string;
  width: number;
  height: number;
  /** Altura exibida, em px, para equilibrar o peso visual entre logos de proporções diferentes. */
  displayHeight: number;
  /** false mantém as cores oficiais (versão da marca feita para fundo escuro). */
  mono?: boolean;
}

export interface Project {
  name: string;
  segment?: string;
  /** O que é o produto, segundo a própria empresa. */
  product?: string;
  /** O que a equipe fez. Só entra quando confirmado (currículo ou o dono). */
  work?: string;
  period?: string;
  tags?: ProjectTag[];
  url?: string;
  logo?: ProjectLogo;
  /** Destaque: aparece com o texto completo. Os outros entram só no mural de logos. */
  featured?: boolean;
}

/**
 * Vitrine de projetos (decisões de 08/12/2026): todas as empresas da lista do dono, com o aviso de que é
 * experiência da equipe. Nenhuma contratou a ONNE LAB diretamente até agora.
 * Sem `work`: Riachuelo, Sem Parar e Brasil Bitcoin. Chamleo e Wize Vinhos só com o nome: sem site nem fonte oficial encontrada.
 */
export const projects = {
  title: "O que nossa equipe já construiu.",
  lead: "Apps usados por milhões de pessoas, sistemas enterprise e IA em produção, em fintech, varejo, saúde, logística e indústria.",
  note: "Experiência profissional de integrantes da equipe, antes ou fora da ONNE LAB. As empresas não são clientes da ONNE LAB.",
  linkLabel: "Conhecer o produto",
  wallTitle: "Outras empresas na trajetória da equipe",
  items: [
    {
      name: "Creditas",
      featured: true,
      segment: "Fintech de crédito",
      product: "App de uma das maiores fintechs de crédito do Brasil.",
      work: "Servidor MCP que permite a agentes de IA criar telas do app; subagentes que analisam dados no Mixpanel e investigam logs no Datadog; Design System no rebranding; feature flags e testes A/B.",
      period: "2024 – hoje",
      tags: ["App", "IA", "Enterprise"],
      url: "https://www.creditas.com",
      logo: { src: "/experiencia/creditas.svg", width: 122, height: 26, displayHeight: 26, mono: false },
    },
    {
      name: "Renner",
      featured: true,
      segment: "Varejo de moda",
      product: "App das Lojas Renner.",
      work: "Acessibilidade para leitores de tela, evolução do Design System, CI/CD com AppCenter e 100% de cobertura em testes unitários.",
      period: "2022 – 2024",
      tags: ["App", "Enterprise"],
      url: "https://www.lojasrenner.com.br",
      logo: { src: "/experiencia/renner.svg", width: 168, height: 50, displayHeight: 30 },
    },
    {
      name: "RD Saúde (Raia e Drogasil)",
      segment: "Farmácias e saúde",
      product: "Apps da Droga Raia e da Drogasil, para Android e iOS.",
      work: "Fluxos de cancelamento, troca e devolução de pedidos, novas funcionalidades e correção de bugs críticos.",
      period: "2021",
      tags: ["App", "Enterprise"],
      url: "https://rdsaude.com.br",
      logo: { src: "/experiencia/rd-saude.svg", width: 500, height: 94, displayHeight: 24 },
    },
    {
      name: "Riachuelo",
      segment: "Varejo de moda",
      product: "Moda, casa e serviços financeiros, com loja online e app.",
      tags: ["App", "Enterprise"],
      url: "https://www.riachuelo.com.br",
      logo: { src: "/experiencia/riachuelo.svg", width: 500, height: 77, displayHeight: 22 },
    },
    {
      name: "Sem Parar",
      segment: "Mobilidade e pagamentos",
      product: "Pagamento automático de pedágio, estacionamento e combustível.",
      tags: ["App", "Enterprise"],
      url: "https://www.semparar.com.br",
      logo: { src: "/experiencia/sem-parar.svg", width: 80, height: 67, displayHeight: 40 },
    },
    {
      name: "Systêxtil",
      segment: "ERP para a indústria têxtil",
      product: "Sistema de gestão (ERP) para a indústria têxtil e de confecção.",
      work: "App mobile integrado ao ERP.",
      period: "2026",
      tags: ["Enterprise", "App"],
      url: "https://www.systextil.com.br",
      logo: { src: "/experiencia/systextil.png", width: 246, height: 70, displayHeight: 38 },
    },
    {
      name: "Metroll",
      segment: "Projetos, suprimentos e obras",
      product: "Consultoria e gerenciamento de projetos, suprimentos e obras.",
      work: "Plataforma web e API para obras, com implantação em produção na nuvem do cliente.",
      period: "2026",
      tags: ["Web", "Enterprise"],
      url: "https://metroll.com.br",
      logo: { src: "/experiencia/metroll.webp", width: 270, height: 71, displayHeight: 30 },
    },
    {
      name: "Frete Pass",
      segment: "Logística",
      product: "Marketplace de fretes que liga empresas, transportadoras e motoristas.",
      work: "App para motoristas e empresas, painel web e API.",
      period: "2026",
      tags: ["App", "Web"],
      url: "https://fretepass.com.br",
      logo: { src: "/experiencia/fretepass.svg", width: 200, height: 45, displayHeight: 32 },
    },
    {
      name: "Medaclic",
      featured: true,
      segment: "Saúde e educação",
      product: "Plataforma de formação médica continuada para profissionais de saúde em países da África.",
      work: "Idealização e desenvolvimento da plataforma e do app, com capacitação e comunicação segura.",
      period: "2021 – 2022",
      tags: ["App", "Web"],
      url: "https://medaclic.com",
      logo: { src: "/experiencia/medaclic.svg", width: 305, height: 60, displayHeight: 24 },
    },
    {
      name: "ExitLag",
      segment: "Games",
      product: "App que otimiza a conexão de jogos online.",
      work: "Login com Google, melhorias de performance e Firebase, Mixpanel e Clarity para decisões de produto.",
      period: "2023 – 2024",
      tags: ["App"],
      url: "https://www.exitlag.com",
      logo: { src: "/experiencia/exitlag.svg", width: 128, height: 30, displayHeight: 24 },
    },
    {
      name: "Fido",
      segment: "Fintech de crédito",
      product: "Plataforma de empréstimos e operações financeiras.",
      work: "Refatoração dos apps, com ganhos de performance e estabilidade, e liderança técnica do time.",
      period: "2020 – 2021",
      tags: ["App"],
      url: "https://www.fido.com.vc/quero-emprestimo",
      logo: { src: "/experiencia/fido.png", width: 152, height: 56, displayHeight: 28 },
    },
    {
      name: "BK Bank",
      segment: "Meios de pagamento",
      product: "Conta digital e meios de pagamento para empresas.",
      work: "App em React Native, da concepção à publicação na App Store e no Google Play.",
      period: "2019 – 2020",
      tags: ["App"],
      url: "https://bkbank.com.br",
      logo: { src: "/experiencia/bk-bank.svg", width: 167, height: 40, displayHeight: 20 },
    },
    {
      name: "Brasil Bitcoin",
      segment: "Criptoativos",
      product: "Corretora de criptoativos, com app e plataforma de negociação.",
      tags: ["App", "Web"],
      url: "https://brasilbitcoin.com.br",
      logo: { src: "/experiencia/brasil-bitcoin.svg", width: 337, height: 56, displayHeight: 24 },
    },
    { name: "Chamleo" },
    { name: "Wize Vinhos" },
  ] satisfies Project[],
} as const;

export const services = {
  title: "Do aplicativo à inteligência artificial.",
  items: [
    {
      name: "Aplicativos mobile",
      problem: "Sua ideia precisa estar no celular de quem vai usar.",
      delivery: "Entregamos o app para iPhone e Android, do protótipo à publicação nas lojas.",
    },
    {
      name: "Sistemas e plataformas enterprise",
      problem: "Planilhas e processos manuais travam a operação.",
      delivery: "Entregamos ERPs, painéis, portais e plataformas feitos para o jeito que a sua empresa trabalha.",
    },
    {
      name: "Inteligência artificial e agentes",
      problem: "Tarefas repetitivas tomam o tempo do time.",
      delivery: "Entregamos assistentes e agentes de IA ligados aos dados e às ferramentas que a empresa já tem.",
    },
    {
      name: "Automações e integrações",
      problem: "Sistemas que não conversam entre si geram retrabalho.",
      delivery: "Entregamos integrações e automações entre as ferramentas que você já usa.",
    },
    {
      name: "Sites e desenvolvimento web",
      problem: "Quem procura sua empresa precisa entender o que ela faz.",
      delivery: "Entregamos sites rápidos, acessíveis e prontos para aparecer no Google.",
    },
    {
      name: "Outsourcing de desenvolvedores",
      problem: "Seu time precisa de mais gente experiente por um período.",
      delivery: "Alocamos desenvolvedores mobile, web e de IA que trabalham dentro do seu processo.",
    },
  ],
} as const;

/** IA na prática: o que a equipe já fez em produção (currículo), escrito como serviço. */
export const ai = {
  title: "IA que sai do protótipo e vai para a produção.",
  lead: "A equipe já usa agentes de IA em produção na engenharia de um app usado por milhões de pessoas, da criação de telas à investigação de incidentes.",
  items: [
    { name: "Agentes e subagentes", text: "Agentes especializados que prototipam telas, analisam dados de produto e investigam incidentes." },
    { name: "Servidores MCP", text: "Conectam modelos de IA às ferramentas e aos sistemas da empresa, com acesso controlado." },
    { name: "RAG e busca semântica", text: "Respostas baseadas nos documentos e dados da própria empresa, não em suposições do modelo." },
    { name: "Automação com LLMs", text: "Fluxos com OpenAI, Anthropic e Gemini, com revisão humana onde a decisão importa." },
  ],
} as const;

export const process = {
  title: "Cinco etapas, da ideia ao software no ar.",
  lead: "Você acompanha cada uma e sabe sempre o que vem depois.",
  steps: [
    { name: "Entendimento do problema", text: "Conversa sobre o problema, quem vai usar e o que precisa existir." },
    { name: "Estratégia e planejamento", text: "Escopo, prioridades e o caminho mais curto até a primeira entrega." },
    { name: "Design e experiência", text: "Telas e fluxos validados com você antes de escrever código." },
    { name: "Desenvolvimento", text: "Entregas curtas, que você vê funcionando ao longo do caminho." },
    { name: "Entrega e evolução", text: "Publicação, acompanhamento e melhorias depois que está no ar." },
  ],
} as const;

/** Tecnologias do currículo, agrupadas pelo que resolvem. */
export const stack = {
  title: "Tecnologias que usamos no dia a dia.",
  groups: [
    { name: "Mobile", items: ["React Native", "Expo", "Swift", "Kotlin"] },
    { name: "Web e backend", items: ["TypeScript", "React", "Next.js", "Node.js", "NestJS", "Microsserviços"] },
    { name: "Inteligência artificial", items: ["LLMs", "LangChain", "LangGraph", "RAG", "MCP", "Agentes de IA"] },
    { name: "Nuvem e qualidade", items: ["AWS", "Docker", "CI/CD", "Datadog", "Mixpanel", "Testes automatizados"] },
  ],
} as const;

export const company = {
  title: "Uma empresa nova, com mais de dez anos de estrada.",
  body: (name: string, years: number) =>
    `A ONNE LAB foi criada por ${name}, desenvolvedor com mais de ${years} anos de experiência em aplicativos, sistemas web, integrações e inteligência artificial.`,
  photoAlt: (name: string) => `${name}, fundador da ONNE LAB`,
} as const;

export const contact = {
  title: "Tem uma ideia? Vamos construir juntos.",
  bar: "Conte em poucas linhas o que você precisa.",
  action: "Conversar no WhatsApp",
  emailLead: "Prefere e-mail? Escreva para",
} as const;
