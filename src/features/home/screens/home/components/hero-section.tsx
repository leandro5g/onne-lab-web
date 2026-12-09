import { ActionLink } from "@/shared/components/ui/action-link";
import { site } from "@/shared/config/site";

import { hero } from "@/features/home/config/content";

import { PauseButton } from "./pause-button";

/** Primeira tela: título, uma frase, uma ação e a fita. */
export function HeroSection() {
  return (
    <div data-first-screen className="relative z-1 flex min-h-svh flex-col overflow-hidden pt-(--header-height)">
      <div className="flex flex-1 flex-col justify-center px-(--margin) pb-[clamp(84px,14vh,132px)] max-md:justify-start max-md:pt-11 max-md:pb-0">
        <h1 className="relative z-1 max-w-[13em] text-display font-semibold text-balance max-md:max-w-none max-md:text-display-sm">
          {hero.title}
        </h1>
        <p className="relative z-1 mt-6.5 max-w-[44ch] text-lead text-muted-foreground max-md:mt-4.5 max-md:text-body">
          {hero.lead}
        </p>
        <div className="relative z-1 mt-9.5 flex flex-wrap items-center gap-x-9 gap-y-4 max-md:mt-7">
          <ActionLink href={site.contact.whatsappUrl}>{hero.action}</ActionLink>
          <a href="#experiencia" className="nav-link inline-flex min-h-11 items-center font-semibold">
            {hero.secondaryAction}
          </a>
        </div>
        <ul aria-label="O que fazemos" className="relative z-1 mt-10 flex max-w-[44rem] flex-wrap gap-2 max-md:mt-8">
          {hero.areas.map((area) => (
            <li key={area} className="border border-border bg-background px-3 py-1.5 text-sm text-muted-foreground">
              {area}
            </li>
          ))}
        </ul>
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
