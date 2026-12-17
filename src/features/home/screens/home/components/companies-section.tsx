import { companies, type Company } from "@/features/home/config/content";

import { CompanyLogo } from "./company-logo";
import { SectionHead } from "./section-head";

function LogoLink({ company }: { company: Company }) {
  return (
    <a href={company.url} target="_blank" rel="noopener noreferrer" aria-label={`${company.name} (abre em nova aba)`} className="logo-link">
      <CompanyLogo logo={company.logo} name={company.name} />
    </a>
  );
}

/** Empresas em que a equipe trabalhou: seis com uma explicação curta do produto e as outras só com a logo. */
export function CompaniesSection() {
  const described = companies.items.filter((company) => company.text);
  const others = companies.items.filter((company) => !company.text);

  return (
    <section id="experiencia" aria-labelledby="empresas-titulo" className="section pt-0">
      {/* âncora antiga do site anterior */}
      <span id="projetos" aria-hidden="true" />
      <div className="wrap">
        <SectionHead id="empresas-titulo" title={companies.title} lead={companies.lead} />
        <ul className="companies">
          {described.map((company) => (
            <li key={company.name} data-reveal={3}>
              <LogoLink company={company} />
              <p>{company.text}</p>
            </li>
          ))}
        </ul>
        <ul aria-label="Outras empresas" className="other-companies">
          {others.map((company) => (
            <li key={company.name} data-reveal={4}>
              <LogoLink company={company} />
            </li>
          ))}
        </ul>
        <p data-reveal className="mt-9 text-sm text-pretty text-muted-foreground">{companies.note}</p>
      </div>
    </section>
  );
}
