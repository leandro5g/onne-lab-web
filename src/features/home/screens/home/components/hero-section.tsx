import { ActionLink } from "@/shared/components/ui/action-link";
import { SiteHeader } from "@/shared/components/site-header";
import { site } from "@/shared/config/site";

import { hero } from "@/features/home/config/content";

import { PauseButton } from "./pause-button";

/** Primeira tela: título, uma frase, uma ação e a fita. */
export function HeroSection() {
  return (
    <div data-first-screen className="relative z-1 flex min-h-svh flex-col overflow-hidden">
      <SiteHeader />
      <div className="flex flex-1 flex-col justify-center px-(--margin) pb-[clamp(84px,14vh,132px)] max-md:justify-start max-md:pt-11 max-md:pb-0">
        <h1 className="relative z-1 max-w-[13em] text-[clamp(33px,4.7vw,68px)] leading-[1.06] font-semibold tracking-[-0.035em] text-balance max-md:max-w-none max-md:text-[clamp(28px,8.4vw,33px)]">
          {hero.title}
        </h1>
        <p className="relative z-1 mt-6.5 max-w-[44ch] text-[clamp(17px,1.4vw,20px)] leading-normal text-muted-foreground max-md:mt-4.5 max-md:text-[17px]">
          {hero.lead}
        </p>
        <div className="relative z-1 mt-9.5 max-md:mt-7">
          <ActionLink href={site.contact.whatsappUrl}>{hero.action}</ActionLink>
        </div>
        <div
          aria-hidden="true"
          className="ribbon-area max-md:relative max-md:inset-auto max-md:-mx-(--margin) max-md:mt-5 max-md:min-h-57.5 max-md:flex-1"
        >
          <i data-ribbon className="ribbon max-md:left-[86%]">
            <b className="ribbon-fold" />
          </i>
        </div>
      </div>
      <PauseButton />
    </div>
  );
}
