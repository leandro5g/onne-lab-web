/**
 * Textos da página inicial. Só fatos confirmados: nada de números, resultados ou clientes inventados.
 * Cada parte existe para a pessoa entender o que a empresa faz e entrar em contato.
 */
export const hero = {
  /** Título definitivo. Não acrescentar nada a ele. */
  title: "Transformamos ideias em soluções digitais.",
  lead: "Criamos aplicativos, sistemas e automações com inteligência artificial para empresas e startups.",
  action: "Conversar no WhatsApp",
  secondaryAction: "Conhecer os serviços",
} as const;

/** O foco é criar software. A alocação é um dos serviços, por isso vem por último. */
export const services = {
  title: "Serviços",
  lead: "Escolha o que você precisa e fale com a gente sobre o seu projeto.",
  items: [
    {
      id: "app",
      name: "Aplicativos",
      text: "Criamos aplicativos para iPhone e Android, do desenho das telas até a publicação na App Store e no Google Play. Se você já tem um aplicativo, podemos melhorar ou refazer o que existe.",
      action: "Falar sobre um aplicativo",
      message: "Olá! Vim pelo site da ONNE LAB. Quero criar um aplicativo para ",
    },
    {
      id: "system",
      name: "Sistemas sob medida",
      text: "Desenvolvemos sistemas web, painéis de gestão e portais de acordo com a rotina da sua empresa. Se você já usa outras ferramentas, fazemos a integração para que ninguém precise digitar a mesma informação duas vezes.",
      action: "Falar sobre um sistema",
      message: "Olá! Vim pelo site da ONNE LAB. Quero desenvolver um sistema para ",
    },
    {
      id: "assistant",
      name: "Inteligência artificial e automação",
      text: "Automatizamos tarefas repetitivas e criamos assistentes com inteligência artificial. Um assistente pode, por exemplo, responder às dúvidas dos seus clientes com base nos documentos da própria empresa.",
      action: "Falar sobre automação",
      message: "Olá! Vim pelo site da ONNE LAB. Quero automatizar ",
    },
    {
      id: "team",
      name: "Alocação de desenvolvedores",
      text: "Se a sua empresa já tem um time de tecnologia e precisa de mais gente, nossos desenvolvedores trabalham junto com ele pelo período combinado, com as ferramentas que vocês já usam.",
      action: "Falar sobre alocação",
      message: "Olá! Vim pelo site da ONNE LAB. Preciso de desenvolvedores no meu time para ",
    },
  ],
} as const;

export type ServiceId = (typeof services.items)[number]["id"];

export interface CompanyLogo {
  src: string;
  width: number;
  height: number;
  /** Altura exibida, em px, para equilibrar o peso visual entre logos de proporções diferentes. */
  displayHeight: number;
  /** false mantém as cores oficiais (versão da marca para fundo escuro). */
  mono?: boolean;
}

export interface Company {
  name: string;
  /** O que é o produto e do que a equipe participou. Sem texto, a empresa entra só com a logo. */
  text?: string;
  url: string;
  logo: CompanyLogo;
}

/**
 * Empresas em que a equipe trabalhou. Não são clientes da ONNE LAB, e o aviso é obrigatório.
 */
export const companies = {
  title: "Empresas em que nossa equipe já trabalhou",
  lead: "Participamos da criação e da evolução de produtos digitais em crédito, varejo, saúde, jogos e logística.",
  note: "Trabalhos de integrantes da equipe, antes ou fora da ONNE LAB. As empresas não são clientes da ONNE LAB.",
  items: [
    {
      name: "Creditas",
      text: "Aplicativo de uma das maiores fintechs de crédito do Brasil. Participamos da mudança da marca no app e criamos ferramentas de inteligência artificial para o time.",
      url: "https://www.creditas.com",
      logo: { src: "/experiencia/creditas.svg", width: 122, height: 26, displayHeight: 31, mono: false },
    },
    {
      name: "Renner",
      text: "Aplicativo das Lojas Renner. Trabalhamos na evolução visual do app e na acessibilidade para quem usa leitor de tela.",
      url: "https://www.lojasrenner.com.br",
      logo: { src: "/experiencia/renner.svg", width: 168, height: 50, displayHeight: 38 },
    },
    {
      name: "RD Saúde (Raia e Drogasil)",
      text: "Aplicativos da Droga Raia e da Drogasil. Desenvolvemos as telas em que o cliente cancela, troca ou devolve um pedido.",
      url: "https://rdsaude.com.br",
      logo: { src: "/experiencia/rd-saude.svg", width: 500, height: 94, displayHeight: 29 },
    },
    {
      name: "Medaclic",
      text: "Plataforma de formação médica para profissionais de saúde em países da África. Participamos desde a ideia até o desenvolvimento.",
      url: "https://medaclic.com",
      logo: { src: "/experiencia/medaclic.svg", width: 305, height: 60, displayHeight: 30 },
    },
    {
      name: "ExitLag",
      text: "Aplicativo que melhora a conexão de quem joga online. Criamos a entrada com a conta Google e trabalhamos no desempenho do app.",
      url: "https://www.exitlag.com",
      logo: { src: "/experiencia/exitlag.svg", width: 128, height: 30, displayHeight: 30 },
    },
    {
      name: "Frete Pass",
      text: "Plataforma que aproxima empresas, transportadoras e motoristas. Desenvolvemos o aplicativo e o painel web.",
      url: "https://fretepass.com.br",
      logo: { src: "/experiencia/fretepass.svg", width: 200, height: 45, displayHeight: 38 },
    },
    {
      name: "Systêxtil",
      url: "https://www.systextil.com.br",
      logo: { src: "/experiencia/systextil.png", width: 246, height: 70, displayHeight: 38 },
    },
    {
      name: "Metroll",
      url: "https://metroll.com.br",
      logo: { src: "/experiencia/metroll.webp", width: 270, height: 71, displayHeight: 30 },
    },
    {
      name: "Fido",
      url: "https://www.fido.com.vc/quero-emprestimo",
      logo: { src: "/experiencia/fido.png", width: 152, height: 56, displayHeight: 29 },
    },
    {
      name: "BK Bank",
      url: "https://bkbank.com.br",
      logo: { src: "/experiencia/bk-bank.svg", width: 167, height: 40, displayHeight: 20 },
    },
  ] satisfies Company[] as Company[],
} as const;

export const process = {
  title: "Como trabalhamos",
  lead: "O projeto começa com uma conversa, e você aprova a proposta e o mockup antes da programação.",
  steps: [
    { name: "Conversa", text: "Você conta a sua ideia ou o que precisa melhorar na empresa. Perguntamos quem vai usar o software e o que ele precisa fazer." },
    { name: "Proposta", text: "Enviamos uma proposta com o que será feito, o prazo e o preço." },
    { name: "Mockup", text: "Montamos um mockup, que é o desenho das telas do seu software. Você vê como ele vai ficar e pede mudanças antes da programação." },
    { name: "Desenvolvimento", text: "Você testa cada parte que fica pronta até a publicação. Depois, podemos continuar com melhorias e novas funções." },
  ],
} as const;

/** História da empresa. Os 10 anos são a experiência do fundador, não a idade da empresa. */
export const story = {
  title: "Nossa história",
  lead: "A ONNE LAB é uma empresa brasileira de software com foco em inovação, criada por quem desenvolve aplicativos e sistemas há 10 anos.",
  chapters: [
    {
      id: "code",
      name: "Começou com código",
      text: "Paulo Leandro, fundador da empresa, começou como desenvolvedor. Um dos primeiros aplicativos que ajudou a lançar foi de serviços financeiros, da ideia à publicação nas lojas.",
    },
    {
      id: "products",
      name: "Cresceu em produtos do dia a dia",
      text: "Depois vieram aplicativos de crédito, lojas, farmácias e jogos. A equipe também participou da criação de uma plataforma de formação médica presente em mais de 19 países.",
    },
    {
      id: "intelligence",
      name: "Ganhou inteligência artificial",
      text: "Passamos a criar assistentes que consultam informações, executam tarefas e entregam o resultado para uma pessoa revisar.",
    },
    {
      id: "brand",
      name: "Virou a ONNE LAB",
      text: "Reunimos essa experiência em uma empresa para criar o software de outras empresas, da primeira ideia às melhorias depois da publicação.",
    },
  ],
  founder: (name: string) => `${name} lidera a equipe e responde pessoalmente no WhatsApp.`,
  photoAlt: (name: string) => `Foto de ${name}, fundador da ONNE LAB`,
  action: "Falar com o Paulo",
  message: "Olá, Paulo! Vim pelo site da ONNE LAB. Quero conversar sobre ",
} as const;

export type ChapterId = (typeof story.chapters)[number]["id"];

/** Perguntas de quem vai contratar. Sem números de preço ou prazo. */
export const faq = {
  title: "Dúvidas frequentes",
  items: [
    {
      question: "Quanto custa desenvolver um aplicativo ou sistema?",
      answer: "Depende do que o software precisa fazer. Depois de entender o seu projeto, enviamos uma proposta com o valor.",
    },
    {
      question: "Quanto tempo leva?",
      answer: "O prazo varia com o tamanho do projeto e vem na proposta. Um projeto grande pode ser dividido, para a primeira versão ir ao ar antes do restante.",
    },
    {
      question: "Só tenho a ideia. Já posso entrar em contato?",
      answer: "Pode. Você não precisa ter nada escrito nem entender de tecnologia. Conte quem vai usar e qual problema quer resolver.",
    },
    {
      question: "Já tenho um aplicativo ou sistema. Vocês podem continuar?",
      answer: "Podemos. Primeiro avaliamos o que já existe para dizer se vale a pena melhorar ou refazer.",
    },
  ],
} as const;

export const contact = {
  title: "Conte o que você precisa.",
  lead: "Chame no WhatsApp ou deixe seu contato para a equipe falar com você. A primeira conversa não tem custo.",
  action: "Conversar no WhatsApp",
  form: {
    title: "Prefere que a gente chame?",
    name: { label: "Nome", error: "Escreva o seu nome." },
    phone: { label: "WhatsApp com DDD", error: "Escreva o número com DDD, por exemplo 11 91234-5678." },
    need: {
      label: "O que você precisa?",
      placeholder: "Escolha uma opção",
      options: ["Aplicativo", "Sistema sob medida", "Inteligência artificial e automação", "Desenvolvedores para o meu time", "Ainda não sei"],
    },
    submit: "Quero receber um contato",
    /** O site é estático e ainda não tem para onde mandar os dados: o formulário monta a mensagem do WhatsApp. */
    hint: "O WhatsApp abre com os seus dados preenchidos. É só enviar.",
  },
} as const;
