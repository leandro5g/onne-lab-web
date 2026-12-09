import Image from "next/image";
import Link from "next/link";

import { navigation, site } from "@/shared/config/site";

/** Topo: fica fora do <main> e sobre a primeira tela. Logo horizontal e menu de quatro itens. No celular, "Menu" leva à lista do rodapé (funciona sem JavaScript). */
export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-3 flex items-center justify-between px-(--margin) pt-6.5 max-md:pt-4">
      <Link href="/" prefetch={false} aria-label={`${site.name}, início`} className="-ml-1.5 block">
        <Image
          src="/marca/onne-lab_horizontal_fundo-escuro_v1.svg"
          alt=""
          width={195}
          height={52}
          preload
          className="h-13 w-auto max-md:h-10"
        />
      </Link>
      <nav aria-label="Principal" className="flex gap-9.5 text-base font-medium max-md:hidden">
        {navigation.map((item) => (
          <a key={item.href} href={item.href} className="nav-link py-3">
            {item.label}
          </a>
        ))}
      </nav>
      <a href="#menu" className="hidden min-h-11 min-w-16 items-center justify-center font-semibold max-md:inline-flex">
        Menu
      </a>
    </header>
  );
}
