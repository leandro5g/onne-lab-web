import { ai } from "@/features/home/config/content";

/** IA na prática: o que a equipe já fez em produção. */
export function AiSection() {
  return (
    <section id="ia" aria-labelledby="ia-titulo" className="section">
      <div className="column">
        <h2 id="ia-titulo" className="section-title">
          {ai.title}
        </h2>
        <p className="mt-5 max-w-[46ch] text-lg leading-[1.55] text-muted-foreground">{ai.lead}</p>
        <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {ai.items.map((item) => (
            <li key={item.name} className="border-l-2 border-primary pl-5">
              <h3 className="text-step font-semibold">{item.name}</h3>
              <p className="mt-2 text-base leading-normal text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
