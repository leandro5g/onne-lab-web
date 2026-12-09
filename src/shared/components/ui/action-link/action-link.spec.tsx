import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ActionLink } from "./action-link";

// O primitivo é um <a> sem estado: renderizar no servidor basta para conferir o contrato.
const render = (element: React.ReactElement) => renderToStaticMarkup(element);

describe("ActionLink", () => {
  it("usa a variante ribbon por padrão", () => {
    const html = render(<ActionLink href="/x">Ir</ActionLink>);
    expect(html).toContain('href="/x"');
    expect(html).toContain("action-ribbon");
  });

  it("aplica a variante light", () => {
    const html = render(<ActionLink href="/x" variant="light">Ir</ActionLink>);
    expect(html).toContain("bg-foreground");
    expect(html).not.toContain("action-ribbon");
  });

  it("deixa a tela sobrescrever a classe", () => {
    const html = render(<ActionLink href="/x" variant="light" className="bg-primary">Ir</ActionLink>);
    expect(html).toContain("bg-primary");
    expect(html).not.toContain("bg-foreground");
  });

  it("repassa atributos ao link", () => {
    const html = render(<ActionLink href="/x" aria-label="Abrir">Ir</ActionLink>);
    expect(html).toContain('aria-label="Abrir"');
  });
});
