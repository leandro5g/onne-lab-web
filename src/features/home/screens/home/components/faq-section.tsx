import { faq } from "@/features/home/config/content";

import { PlusIcon } from "./icons";

/** Perguntas: as dúvidas de quem vai contratar, abertas sem JavaScript (details/summary). */
export function FaqSection() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-titulo" className="section">
      <div className="wrap split">
        <div data-reveal className="split-head">
          <h2 id="duvidas-titulo" className="section-title">{faq.title}</h2>
        </div>
        <div className="questions">
          {faq.items.map((item, index) => (
            <details key={item.question} data-reveal open={index === 0}>
              <summary>{item.question}<PlusIcon /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
