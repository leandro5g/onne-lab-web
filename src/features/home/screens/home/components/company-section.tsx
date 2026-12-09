import Image from "next/image";

import { site } from "@/shared/config/site";

import { company } from "@/features/home/config/content";

/** Empresa: curta e factual, com o que o dono confirmou (nome, foto e anos de experiência). */
export function CompanySection() {
  return (
    <section id="empresa" aria-labelledby="empresa-titulo" className="section">
      {/* âncora antiga do site anterior */}
      <span id="sobre" aria-hidden="true" />
      <div className="column">
        <Image
          src="/fundador.webp"
          alt={company.photoAlt(site.founder.name)}
          width={112}
          height={112}
          className="size-28 rounded-full object-cover"
        />
        <div className="mt-8">
          <h2 id="empresa-titulo" className="section-title">
            {company.title}
          </h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-[1.55] text-muted-foreground">
            {company.body(site.founder.name, site.founder.yearsOfExperience)}
          </p>
        </div>
      </div>
    </section>
  );
}
