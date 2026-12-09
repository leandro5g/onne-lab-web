import { stack } from "@/features/home/config/content";

/** Tecnologias agrupadas pelo que resolvem. */
export function StackSection() {
  return (
    <section id="tecnologias" aria-labelledby="tecnologias-titulo" className="section">
      <div className="column">
        <h2 id="tecnologias-titulo" className="section-title">
          {stack.title}
        </h2>
        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {stack.groups.map((group) => (
            <div key={group.name}>
              <h3 className="text-step font-semibold">{group.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="border border-border px-3 py-1.5 text-sm text-muted-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
