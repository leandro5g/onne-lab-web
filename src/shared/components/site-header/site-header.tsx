import Image from "next/image";
import Link from "next/link";

import { navigation, site } from "@/shared/config/site";

/**
 * Topo preso na tela, fora do <main>: logo, menu e o WhatsApp sempre à mão.
 * No celular, "Menu" leva à lista do rodapé (funciona sem JavaScript).
 */
export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-20">
      <div className="wrap flex h-(--header-height) items-center justify-between gap-5 xl:gap-8">
        <Link href="/" prefetch={false} aria-label={`${site.name}, início`} className="-ml-1 block shrink-0">
          <Image
            src="/marca/onne-lab_horizontal_fundo-escuro_roxo-suave_v1.svg"
            alt=""
            width={180}
            height={48}
            preload
            className="h-11 w-auto max-md:h-9"
          />
        </Link>
        <nav aria-label="Principal" className="flex items-center gap-4 text-[15px] font-medium whitespace-nowrap max-lg:hidden xl:gap-8.5">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="nav-link py-3 text-muted-foreground hover:text-foreground">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={site.contact.whatsappUrl}
          className="inline-flex min-h-11 items-center rounded-full border border-accent/45 px-5 text-[15px] font-semibold transition-colors duration-150 hover:bg-foreground hover:text-background max-lg:ml-auto max-md:hidden"
        >
          WhatsApp
        </a>
        <a href="#menu" className="hidden min-h-11 min-w-16 items-center justify-end font-semibold max-lg:inline-flex">
          Menu
        </a>
      </div>
    </header>
  );
}
