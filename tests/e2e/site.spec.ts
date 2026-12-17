import { expect, test, type Page } from "@playwright/test";

const WHATSAPP = /^https:\/\/wa\.me\/5516993983255\?text=/;

function collectProblems(page: Page) {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(message.text());
  });
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("requestfailed", (request) => problems.push(`falhou: ${request.url()} ${request.failure()?.errorText} ${request.resourceType()}`));
  return problems;
}

test("a página inicial abre sem erro de console nem violação de CSP", async ({ page }) => {
  const problems = collectProblems(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Transformamos ideias em soluções digitais.");
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(500);
  expect(problems).toEqual([]);
});

test("as seções e os contatos estão no lugar", async ({ page }) => {
  await page.goto("/");
  for (const id of ["servicos", "experiencia", "como-trabalhamos", "empresa", "duvidas", "contato", "menu"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  const whatsapp = page.getByRole("link", { name: "Conversar no WhatsApp" });
  await expect(whatsapp).toHaveCount(2);
  for (const link of await whatsapp.all()) await expect(link).toHaveAttribute("href", WHATSAPP);
  await expect(page.getByRole("link", { name: /Instagram/ })).toHaveAttribute("rel", "noopener noreferrer");
  await expect(page.locator("#como-trabalhamos ol li")).toHaveCount(4);
  await expect(page.locator("#empresa .chapter")).toHaveCount(4);
  // cada serviço abre o WhatsApp com a sua própria mensagem
  for (const [name, text] of [
    ["Falar sobre um aplicativo", "Quero criar um aplicativo"],
    ["Falar sobre um sistema", "Quero desenvolver um sistema"],
    ["Falar sobre automação", "Quero automatizar"],
    ["Falar sobre alocação", "Preciso de desenvolvedores"],
    ["Falar com o Paulo", "Olá, Paulo!"],
  ]) {
    const href = await page.getByRole("link", { name }).getAttribute("href");
    expect(href).toMatch(WHATSAPP);
    expect(decodeURIComponent(href ?? "")).toContain(text);
  }
  await expect(page.locator("#duvidas details")).toHaveCount(4);
});

test("o link para pular ao conteúdo é o primeiro foco do teclado", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "O Safari só move o foco por links com Option+Tab.");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toBeFocused();
});

test("pular ao conteúdo leva direto ao botão principal, sem passar pelo menu", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "O Safari só move o foco por links com Option+Tab.");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Conversar no WhatsApp" }).first()).toBeFocused();
  await expect(page.getByRole("banner")).toHaveCount(1);
  await expect(page.locator("main header")).toHaveCount(0);
});

test("o formulário aponta o que falta e depois abre o WhatsApp com os dados", async ({ page }) => {
  await page.route("https://wa.me/**", (route) => route.fulfill({ contentType: "text/html", body: "<title>WhatsApp</title>" }));
  await page.goto("/");
  const form = page.getByRole("form", { name: "Prefere que a gente chame?" });
  const send = form.getByRole("button", { name: "Quero receber um contato" });
  await send.click();
  await expect(form.getByLabel("Nome")).toBeFocused();
  await expect(form.getByText("Escreva o seu nome.")).toBeVisible();
  await expect(form.getByText("Escreva o número com DDD", { exact: false })).toBeVisible();

  await form.getByLabel("Nome").fill("Ana");
  await expect(form.getByText("Escreva o seu nome.")).toHaveCount(0);
  await form.getByLabel("WhatsApp com DDD").fill("11 91234-5678");
  await form.getByLabel("O que você precisa?").selectOption("Aplicativo");
  await send.click();
  await page.waitForURL(WHATSAPP);
  const text = new URL(page.url()).searchParams.get("text");
  expect(text).toContain("Meu nome é Ana");
  expect(text).toContain("Preciso de: Aplicativo.");
  expect(text).toContain("11 91234-5678");
});

for (const viewport of [{ width: 390, height: 844 }, { width: 844, height: 390 }, { width: 1440, height: 900 }]) {
  test(`movimento: rolando até o fim, nada fica escondido em ${viewport.width} px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-motion", "");
    expect(await page.locator('[data-state="wait"]').count()).toBeGreaterThan(10);
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 2) {
        scrollTo({ top: y, behavior: "instant" });
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      }
    });
    await expect(page.locator('[data-state="wait"]')).toHaveCount(0);
    await expect.poll(() => page.locator("[data-reveal]").evaluateAll((list) => list.every((el) => getComputedStyle(el).opacity === "1"))).toBe(true);
  });
}

test("o botão fixo do celular sai da frente do formulário", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator("#como-trabalhamos").scrollIntoViewIfNeeded();
  await expect(page.locator("[data-fixed-action]")).toBeVisible();
  await page.getByLabel("WhatsApp com DDD").scrollIntoViewIfNeeded();
  await expect(page.locator("[data-fixed-action]")).toBeHidden();
});

test.describe("com movimento reduzido", () => {
  test.use({ reducedMotion: "reduce" });
  test("a página aparece inteira e parada", async ({ page }) => {
    await page.goto("/");
    await page.getByLabel("Nome").fill("Ana"); // espera a página ficar interativa
    await expect(page.locator("html")).not.toHaveAttribute("data-motion", "");
    await expect(page.locator("[data-state]")).toHaveCount(0);
    expect(await page.evaluate(() => document.getAnimations().filter((item) => item.timeline === document.timeline).length)).toBe(0);
  });
  test("o botão fixo do celular aparece sem depender da rolagem", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Chamar no WhatsApp" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Chamar no WhatsApp" })).toHaveAttribute("href", WHATSAPP);
  });
});

test.describe("sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("todo o conteúdo e os links continuam lá", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 2 })).toHaveCount(6);
    await expect(page.locator("#contato h2")).toBeVisible();
    await expect(page.locator("#como-trabalhamos ol li")).toHaveCount(4);
    for (const block of await page.locator("[data-reveal]").all()) await expect(block).toHaveCSS("opacity", "1");
    await expect(page.getByRole("link", { name: "Conversar no WhatsApp" }).first()).toHaveAttribute("href", WHATSAPP);
  });
});

test("endereço inexistente responde 404 com a página da marca", async ({ page }) => {
  const response = await page.goto("/pagina-que-nao-existe");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Esta página não existe, ou mudou de lugar.");
  await page.getByRole("link", { name: "Voltar para o início" }).click();
  await expect(page).toHaveURL("/");
});

test("cabeçalhos de segurança e CSP", async ({ request, page }) => {
  for (const path of ["/", "/pagina-que-nao-existe", "/marca/onne-lab_horizontal_fundo-escuro_v1.svg"]) {
    const headers = (await request.get(path)).headers();
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["x-powered-by"]).toBeUndefined();
  }
  await page.goto("/");
  const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute("content");
  expect(csp).toContain("default-src 'self'");
  expect(csp).not.toContain("unsafe-inline");
  expect(csp).not.toContain("unsafe-eval");
});

test("arquivos de SEO e compartilhamento", async ({ request, page }) => {
  for (const path of ["/robots.txt", "/sitemap.xml", "/manifest.webmanifest", "/favicon.ico", "/icon.svg", "/apple-icon.png", "/opengraph-image.png"]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://onne-lab.com");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /opengraph-image\.png/);
});

for (const width of [320, 375, 390, 721, 768, 961, 1024, 1440, 1920]) {
  test(`sem estouro lateral em ${width} px`, async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Larguras conferidas no Chromium.");
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("o menu leva a seções que existem", async ({ page }) => {
  await page.goto("/");
  const links = page.getByRole("navigation", { name: "Rodapé" }).getByRole("link");
  await expect(links).toHaveCount(5);
  for (const link of await links.all()) {
    const id = (await link.getAttribute("href"))?.split("#")[1];
    await expect(page.locator(`section#${id}`)).toHaveCount(1);
  }
});

test("empresas: logos, links oficiais e aviso de que não são clientes", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#experiencia");
  await expect(section.getByRole("heading", { level: 2 })).toHaveText("Empresas em que nossa equipe já trabalhou");
  await expect(section).toContainText("As empresas não são clientes da ONNE LAB.");
  const names = ["Creditas", "Renner", "RD Saúde (Raia e Drogasil)", "Medaclic", "ExitLag", "Frete Pass", "Systêxtil", "Metroll", "Fido", "BK Bank"];
  for (const name of names) await expect(section.getByRole("img", { name, exact: true })).toHaveCount(1);
  await expect(section.getByRole("img")).toHaveCount(names.length);
  for (const img of await section.getByRole("img").all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
  const external = section.locator("a[target=_blank]");
  await expect(external).toHaveCount(names.length);
  for (const link of await external.all()) {
    await expect(link).toHaveAttribute("href", /^https:\/\//);
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
  // Nada é chamado de cliente.
  await expect(page.getByRole("heading", { name: /clientes/i })).toHaveCount(0);
});
