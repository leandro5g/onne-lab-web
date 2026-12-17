import Image from "next/image";

import { navigation, site } from "@/shared/config/site";

/** Rodapé: logo, menu (alvo do "Menu" do celular) e canais. */
export function SiteFooter() {
  return (
    <footer className="border-t border-border text-sm text-muted-foreground">
      <div className="wrap pt-14 pb-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <Image
            src="/marca/onne-lab_horizontal_fundo-escuro_roxo-suave_v1.svg"
            alt={site.name}
            width={158}
            height={42}
            className="h-10.5 w-auto"
          />
          <nav id="menu" aria-label="Rodapé" className="scroll-mt-24">
            <ul className="grid content-start gap-1">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="nav-link inline-flex min-h-11 items-center text-base text-foreground">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="grid content-start gap-1">
            <li>
              <a href={site.contact.whatsappUrl} className="nav-link inline-flex min-h-11 items-center text-base text-foreground">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={site.instagram.url} rel="noopener noreferrer" target="_blank" className="nav-link inline-flex min-h-11 items-center text-base text-foreground">
                Instagram {site.instagram.handle}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
          </ul>
        </div>
        <p className="mt-10">
          © {new Date().getFullYear()} {site.name}
          {site.cnpj && ` · CNPJ ${site.cnpj}`}
        </p>
      </div>
    </footer>
  );
}
