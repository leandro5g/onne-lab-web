import { SiteFooter } from "@/shared/components/site-footer";
import { SiteHeader } from "@/shared/components/site-header";

import { CompanySection } from "./components/company-section";
import { PortfolioSection } from "./components/portfolio-section";
import { ContactSection } from "./components/contact-section";
import { HeroSection } from "./components/hero-section";
import { ProcessSection } from "./components/process-section";
import { RibbonThread } from "./components/ribbon-thread";
import { ServicesSection } from "./components/services-section";

/** Página inicial. Tudo é renderizado no build; só o fio e o botão de pausa rodam no navegador. */
export function HomeScreen() {
  return (
    <>
      <a href="#conteudo" className="sr-only z-10 bg-foreground px-4 py-3 text-background focus:not-sr-only focus:absolute focus:top-3 focus:left-3">
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1} className="relative outline-none">
        <span id="inicio" aria-hidden="true" className="absolute top-0" />
        <RibbonThread />
        <HeroSection />
        <ServicesSection />
        <ProcessSection />
        <CompanySection />
        <PortfolioSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
