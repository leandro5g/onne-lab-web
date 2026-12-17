import { ActionLink } from "@/shared/components/ui/action-link";
import { site } from "@/shared/config/site";

import { contact } from "@/features/home/config/content";

import { LeadForm } from "./lead-form";

/** Contato: WhatsApp direto ou o formulário curto. */
export function ContactSection() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" data-scene className="contact">
      <div className="wrap">
        <div data-reveal={2}>
          <h2 id="contato-titulo">{contact.title}</h2>
          <p>{contact.lead}</p>
          <ActionLink href={site.contact.whatsappUrl} className="ml-4.25">{contact.action}</ActionLink>
        </div>
        <LeadForm />
      </div>
    </section>
  );
}
