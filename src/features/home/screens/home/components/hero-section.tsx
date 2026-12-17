import { ActionLink } from "@/shared/components/ui/action-link";
import { site } from "@/shared/config/site";

import { hero } from "@/features/home/config/content";

/** Primeira tela: uma frase, uma ação e a luz da marca em movimento. O resto fica nas seções. */
export function HeroSection() {
  return (
    <section aria-labelledby="inicio-titulo" className="hero">
      <div data-glow aria-hidden="true" className="hero-glow"><i /><i /><i /><b /><b /></div>
      <div className="wrap">
        <h1 id="inicio-titulo">
          {hero.title.split(" ").map((word, index) => [index > 0 && " ", <span key={word}>{word}</span>])}
        </h1>
        <p>{hero.lead}</p>
        <div className="hero-actions">
          <ActionLink href={site.contact.whatsappUrl}>{hero.action}</ActionLink>
          <a href="#servicos" className="nav-link inline-flex min-h-11 items-center font-semibold">{hero.secondaryAction}</a>
        </div>
      </div>
    </section>
  );
}
