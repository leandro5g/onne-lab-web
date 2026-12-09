import { services } from "@/features/home/config/content";

/** Serviços: quatro frentes, cada uma pelo problema e pela entrega. */
export function ServicesSection() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="section">
      <div className="column">
        <h2 id="servicos-titulo" className="section-title">
          {services.title}
        </h2>
        <ul className="mt-14">
          {services.items.map((item) => (
            <li key={item.name} className="border-t border-border pt-6.5 pb-7">
              <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{item.name}</h3>
              <p className="mt-2 text-[17px] leading-normal text-muted-foreground">
                {item.problem} {item.delivery}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
