import Image from "next/image";

import { navigation, site } from "@/shared/config/site";

/** Rodapé: logo, assinatura, menu (alvo do "Menu" do celular) e canais. */
export function SiteFooter() {
  return (
    <footer className="relative z-1 border-t border-border px-(--margin) pt-12 pb-10 text-sm text-muted-foreground">
      <div className="flex flex-wrap items-start justify-between gap-x-16 gap-y-10">
        <div>
          <Image
            src="/marca/onne-lab_horizontal_fundo-escuro_v1.svg"
            alt={site.name}
            width={150}
            height={40}
            className="h-10 w-auto"
          />
          <p className="mt-4 text-foreground" lang="en">
            {site.signature}
          </p>
        </div>
        <nav id="menu" aria-label="Rodapé" className="scroll-mt-6">
          <ul className="grid gap-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link inline-flex min-h-11 items-center text-base text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="grid gap-1">
          <li>
            <a href={site.contact.whatsappUrl} className="nav-link inline-flex min-h-11 items-center text-base text-foreground">
              WhatsApp
            </a>
          </li>
          <li>
            <a href={`mailto:${site.contact.email}`} className="nav-link inline-flex min-h-11 items-center text-base [overflow-wrap:anywhere] text-foreground">
              {site.contact.email}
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
      <p className="mt-12">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
