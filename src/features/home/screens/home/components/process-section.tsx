import { process } from "@/features/home/config/content";

/** Como trabalhamos: as cinco paradas ficam em cima do fio, que as acende ao passar. */
export function ProcessSection() {
  return (
    <section
      id="como-trabalhamos"
      aria-labelledby="como-titulo"
      className="section grid grid-cols-[calc(var(--line-x)-var(--margin))_1fr] items-start max-[1100px]:block"
    >
      <div className="column sticky top-30 max-[1100px]:static">
        <h2 id="como-titulo" className="section-title">
          {process.title}
        </h2>
        <p className="mt-5 max-w-[40ch] text-lg leading-[1.55] text-muted-foreground">{process.lead}</p>
      </div>
      <ol className="steps relative pt-3 max-[1100px]:mt-12 max-[1100px]:pt-0">
        {process.steps.map((step, index) => (
          <li key={step.name} data-step className="min-h-33 pl-10 max-[1100px]:min-h-0 max-[1100px]:pb-9">
            <h3 className="text-[19px] font-semibold">
              {index + 1}. {step.name}
            </h3>
            <p className="mt-2 max-w-[32ch] text-base leading-normal text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
