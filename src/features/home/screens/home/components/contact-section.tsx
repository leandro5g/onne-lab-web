import { ActionLink } from "@/shared/components/ui/action-link";
import { site } from "@/shared/config/site";

import { contact } from "@/features/home/config/content";

/** Contato: o fio pousa na barra roxa, que se abre a partir do ponto de pouso. */
export function ContactSection() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="section px-0 pb-[clamp(100px,16vh,160px)]">
      <div className="column ml-(--margin)">
        <h2 id="contato-titulo" className="section-title">
          {contact.title}
        </h2>
      </div>
      <div data-landing className="mt-16 ml-(--margin)">
        <i className="landing-rule" aria-hidden="true" />
        <div className="landing-bar my-5 flex min-h-[clamp(76px,10vh,92px)] items-center justify-between gap-8 py-0 pr-(--margin) pl-18 max-[1100px]:flex-col max-[1100px]:items-start max-[1100px]:justify-center max-[1100px]:gap-3.5 max-[1100px]:p-5 max-[1100px]:pl-10">
          <p className="text-[clamp(17px,1.6vw,22px)] leading-tight font-semibold tracking-[-0.012em] text-primary-foreground">
            {contact.bar}
          </p>
          <ActionLink variant="light" href={site.contact.whatsappUrl}>
            {contact.action}
          </ActionLink>
        </div>
        <i className="landing-rule" aria-hidden="true" />
      </div>
      <p className="mt-10 ml-(--margin) pr-(--margin) text-lg text-muted-foreground">
        {contact.emailLead}{" "}
        <a href={`mailto:${site.contact.email}`} className="inline-block [overflow-wrap:anywhere] text-foreground underline decoration-1 underline-offset-5">
          {site.contact.email}
        </a>
      </p>
    </section>
  );
}
