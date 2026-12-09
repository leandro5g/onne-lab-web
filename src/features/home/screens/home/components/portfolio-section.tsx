import Image from "next/image";

import { portfolio, type CompanyLogo } from "@/features/home/config/content";

function LogoList({ logos, label }: { logos: readonly CompanyLogo[]; label: string }) {
  return (
    <ul aria-label={label} className="mt-12 flex flex-wrap items-center gap-x-12 gap-y-10 max-sm:gap-x-9 max-sm:gap-y-6">
      {logos.map((logo) => (
        <li key={logo.name} className="flex h-12 items-center">
          <Image
            src={logo.src}
            alt={logo.name}
            width={logo.width}
            height={logo.height}
            style={{ height: logo.displayHeight }}
            className="logo-mono w-auto max-w-full"
          />
        </li>
      ))}
    </ul>
  );
}

/**
 * Clientes e experiência da equipe, separados de propósito:
 * clientes só entram quando houver contratação direta; a experiência da equipe diz que não são clientes.
 */
export function PortfolioSection() {
  return (
    <section id="experiencia" aria-labelledby="experiencia-titulo" className="section">
      <div className="column">
        {portfolio.clients.length > 0 && (
          <div className="mb-24">
            <h2 className="section-title">{portfolio.clientsTitle}</h2>
            <LogoList logos={portfolio.clients} label={portfolio.clientsTitle} />
          </div>
        )}
        <h2 id="experiencia-titulo" className="section-title">
          {portfolio.experienceTitle}
        </h2>
        <p className="mt-5 max-w-[46ch] text-base leading-normal text-muted-foreground">{portfolio.experienceNote}</p>
        <LogoList logos={portfolio.teamExperience} label="Empresas onde a equipe já trabalhou" />
      </div>
    </section>
  );
}
