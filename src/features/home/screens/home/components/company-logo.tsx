import Image from "next/image";

import { cn } from "@/shared/lib/utils";

import type { CompanyLogo as Logo } from "@/features/home/config/content";

/** Logo de uma empresa, na cor do texto (ou nas cores oficiais quando `mono` é false). */
export function CompanyLogo({ logo, name }: { logo: Logo; name: string }) {
  return (
    <Image
      src={logo.src}
      alt={name}
      width={logo.width}
      height={logo.height}
      style={{ height: logo.displayHeight }}
      className={cn("w-auto max-w-[176px]", logo.mono !== false && "logo-mono")}
    />
  );
}
