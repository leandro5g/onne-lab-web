import { SiteFooter } from "@/shared/components/site-footer";
import { SiteHeader } from "@/shared/components/site-header";
import { site } from "@/shared/config/site";

import { CompaniesSection } from "./components/companies-section";
import { ContactSection } from "./components/contact-section";
import { FaqSection } from "./components/faq-section";
import { HeroSection } from "./components/hero-section";
import { HomeMotion } from "./components/home-motion";
import { ProcessSection } from "./components/process-section";
import { ServicesSection } from "./components/services-section";
import { StorySection } from "./components/story-section";

/** Página inicial, renderizada no build. No navegador só rodam o movimento e o formulário. */
export function HomeScreen() {
  return (
    <>
      <a href="#conteudo" className="sr-only z-30 bg-foreground px-4 py-3 text-background focus:not-sr-only focus:absolute focus:top-3 focus:left-3">
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <span id="inicio" aria-hidden="true" />
        <HeroSection />
        <ServicesSection />
        <CompaniesSection />
        <ProcessSection />
        <StorySection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <HomeMotion />
      {/* Celular: o WhatsApp fica a um toque em qualquer ponto da página (aparece depois da primeira tela). */}
      <a href={site.contact.whatsappUrl} data-fixed-action className="whatsapp-fixo md:hidden">
        Chamar no WhatsApp
      </a>
      <div aria-hidden="true" className="h-18 md:hidden" />
    </>
  );
}
