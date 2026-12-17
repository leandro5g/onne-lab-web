import { whatsappLink } from "@/shared/config/site";

import { services } from "@/features/home/config/content";

import { ArrowIcon } from "./icons";
import { SectionHead } from "./section-head";
import { serviceScenes } from "./service-scenes";

/** Serviços: cada um mostra uma cena do software funcionando e abre o WhatsApp com a sua mensagem. */
export function ServicesSection() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="section">
      <div className="wrap">
        <SectionHead id="servicos-titulo" title={services.title} lead={services.lead} />
        <ul className="services">
          {services.items.map((item) => (
            <li key={item.id} data-reveal={2} className="service">
              <figure data-scene aria-hidden="true">{serviceScenes[item.id]}</figure>
              <div className="service-text">
                <h3>{item.name}</h3>
                <p>{item.text}</p>
                <a href={whatsappLink(item.message)} className="arrow-link">{item.action}<ArrowIcon /></a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
