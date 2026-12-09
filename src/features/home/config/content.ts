/**
 * Textos da página inicial. Serviços e etapas seguem o briefing da marca;
 * cada serviço é explicado pelo problema que resolve e pelo que é entregue.
 */
export const hero = {
  title: "Transformamos ideias em soluções digitais.",
  lead: "Aplicativos, sistemas e inteligência artificial para empresas que precisam tirar um projeto do papel.",
  action: "Conversar no WhatsApp",
} as const;

export const services = {
  title: "Do aplicativo à inteligência artificial.",
  items: [
    {
      name: "Aplicativos",
      problem: "Sua ideia precisa estar no celular de quem vai usar.",
      delivery: "Entregamos o app para iPhone e Android, do protótipo à publicação nas lojas.",
    },
    {
      name: "Sistemas e plataformas web",
      problem: "Planilhas e processos manuais travam a operação.",
      delivery: "Entregamos painéis, portais e plataformas feitos para o jeito que a sua empresa trabalha.",
    },
    {
      name: "Inteligência artificial e agentes",
      problem: "Tarefas repetitivas tomam o tempo do time.",
      delivery: "Entregamos assistentes e agentes ligados aos dados que a empresa já tem.",
    },
    {
      name: "Automações e integrações",
      problem: "Sistemas que não conversam entre si geram retrabalho.",
      delivery: "Entregamos integrações e automações entre as ferramentas que você já usa.",
    },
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

export const company = {
  title: "Uma empresa nova, com mais de dez anos de estrada.",
  body: (name: string, years: number) =>
    `A ONNE LAB foi criada por ${name}, desenvolvedor com mais de ${years} anos de experiência em aplicativos, sistemas web e integrações.`,
  photoAlt: (name: string) => `${name}, fundador da ONNE LAB`,
} as const;

export const contact = {
  title: "Tem uma ideia? Vamos construir juntos.",
  bar: "Conte em poucas linhas o que você precisa.",
  action: "Conversar no WhatsApp",
  emailLead: "Prefere e-mail? Escreva para",
} as const;

export interface CompanyLogo {
  name: string;
  src: string;
  width: number;
  height: number;
  /** Altura exibida, em px, para equilibrar o peso visual entre logos de proporções diferentes. */
  displayHeight: number;
}

/**
 * Clientes e experiência (decisão de 08/12/2026):
 * - `clients`: só quem contratou a ONNE LAB diretamente. Vazio por enquanto; o bloco só aparece com nomes.
 * - `teamExperience`: empresas onde integrantes da equipe trabalharam. Não são clientes da ONNE LAB.
 * Logos oficiais, sem alteração (no site aparecem em branco). De fora por decisão: BK Bank, Brasil Bitcoin,
 * Creditas, Systextil, FretePass e Metroll. Pendentes de logo oficial: Chamleo e Wize Vinhos.
 */
export const portfolio = {
  clientsTitle: "Clientes ONNE LAB",
  clients: [] as CompanyLogo[],
  experienceTitle: "Empresas onde a nossa equipe já trabalhou.",
  experienceNote:
    "Experiência profissional de integrantes da equipe, antes ou fora da ONNE LAB. Essas empresas não são clientes da ONNE LAB.",
  teamExperience: [
    { name: "Renner", src: "/experiencia/renner.svg", width: 168, height: 50, displayHeight: 30 },
    { name: "RD Saúde (Raia e Drogasil)", src: "/experiencia/rd-saude.svg", width: 500, height: 94, displayHeight: 24 },
    { name: "Riachuelo", src: "/experiencia/riachuelo.svg", width: 500, height: 77, displayHeight: 22 },
    { name: "ExitLag", src: "/experiencia/exitlag.svg", width: 128, height: 30, displayHeight: 26 },
    { name: "Sem Parar", src: "/experiencia/sem-parar.svg", width: 80, height: 67, displayHeight: 44 },
    { name: "Fido", src: "/experiencia/fido.png", width: 152, height: 56, displayHeight: 30 },
    { name: "Medaclic", src: "/experiencia/medaclic.svg", width: 305, height: 60, displayHeight: 26 },
  ] as CompanyLogo[],
} as const;
