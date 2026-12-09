import { highlights } from "@/features/home/config/content";

/** Faixa de fatos logo depois da primeira tela. */
export function HighlightsSection() {
  return (
    <section aria-label="A ONNE LAB em números" className="relative z-1 border-y border-border bg-background">
      <dl className="grid px-(--margin) sm:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.label} className="border-border py-8 max-sm:border-b max-sm:last:border-b-0 sm:border-l sm:pl-8 sm:first:border-l-0 sm:first:pl-0">
            <dt className="sr-only">{item.label}</dt>
            <dd className="flex flex-col gap-2">
              <span className="text-highlight font-semibold text-foreground" aria-hidden="true">
                {item.value}
              </span>
              <span className="max-w-[28ch] text-base leading-normal text-muted-foreground">
                <span className="sr-only">{item.value} </span>
                {item.label}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
