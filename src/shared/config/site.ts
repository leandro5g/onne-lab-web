/**
 * Dados públicos do site, confirmados pelo dono em 08/12/2026.
 * Para trocar um contato, edite só este arquivo.
 */
const whatsappNumber = "5516993983255";
const whatsappGreeting = "Olá! Vim pelo site da ONNE LAB.";

export const site = {
  name: "ONNE LAB",
  institutionalName: "Onne Lab | Inovação Digital",
  url: "https://onne-lab.com",
  signature: "Technology without limits.",
  title: "ONNE LAB | Aplicativos, sistemas e inteligência artificial",
  description:
    "A ONNE LAB desenvolve aplicativos, sistemas web, inteligência artificial e automações para empresas que precisam tirar um projeto do papel.",
  contact: {
    whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappGreeting)}`,
    email: "leandromoraes.developer@gmail.com",
  },
  instagram: { handle: "@onnelab.tech", url: "https://www.instagram.com/onnelab.tech/" },
  founder: { name: "Paulo Leandro", yearsOfExperience: 10 },
  /** Deep Black da paleta: cor do navegador e do manifest (o CSS usa o token --deep-black). */
  themeColor: "#09050f",
} as const;

export const navigation = [
  { label: "Projetos", href: "/#experiencia" },
  { label: "Serviços", href: "/#servicos" },
  { label: "IA", href: "/#ia" },
  { label: "Empresa", href: "/#empresa" },
  { label: "Contato", href: "/#contato" },
] as const;
