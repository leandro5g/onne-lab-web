import { process } from "@/features/home/config/content";

/** Como trabalhamos: quatro etapas em ordem, da primeira conversa ao software no ar. */
export function ProcessSection() {
  return (
    <section id="como-trabalhamos" aria-labelledby="como-titulo" className="section pt-0">
      <div className="wrap split">
        <div data-reveal className="split-head">
          <h2 id="como-titulo" className="section-title">{process.title}</h2>
          <p className="section-lead mt-5.5">{process.lead}</p>
        </div>
        <ol className="steps">
          {process.steps.map((step) => (
            <li key={step.name} data-reveal>
              <div>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
