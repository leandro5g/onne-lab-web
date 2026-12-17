/**
 * Dados públicos do site, confirmados pelo dono em 08/12/2026.
 * Para trocar um contato, edite só este arquivo.
 */
const whatsappNumber = "5516993983255";
const whatsappGreeting = "Olá! Vim pelo site da ONNE LAB.";

/** Link do WhatsApp com a mensagem já escrita. Cada serviço manda a sua. */
export function whatsappLink(message: string = whatsappGreeting): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const site = {
  name: "ONNE LAB",
  institutionalName: "Onne Lab | Inovação Digital",
  url: "https://onne-lab.com",
  title: "ONNE LAB | Desenvolvimento de aplicativos e sistemas",
  description:
    "A ONNE LAB desenvolve aplicativos, sistemas sob medida e automações com inteligência artificial para empresas e startups.",
  contact: {
    whatsappUrl: whatsappLink(),
  },
  instagram: { handle: "@onnelab.tech", url: "https://www.instagram.com/onnelab.tech/" },
  founder: { name: "Paulo Leandro" },
  /** Aparece no rodapé quando estiver preenchido. */
  cnpj: undefined as string | undefined,
  /** Fundo escuro do site: cor do navegador e do manifest (o CSS usa o token --background). */
  themeColor: "#08060e",
} as const;

export const navigation = [
  { label: "Serviços", href: "/#servicos" },
  { label: "Experiência", href: "/#experiencia" },
  { label: "Como trabalhamos", href: "/#como-trabalhamos" },
  { label: "Nossa história", href: "/#empresa" },
  { label: "Contato", href: "/#contato" },
] as const;
