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
  for (const id of ["experiencia", "servicos", "ia", "como-trabalhamos", "tecnologias", "empresa", "contato", "menu"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  const whatsapp = page.getByRole("link", { name: "Conversar no WhatsApp" });
  await expect(whatsapp).toHaveCount(2);
  for (const link of await whatsapp.all()) await expect(link).toHaveAttribute("href", WHATSAPP);
  await expect(page.getByRole("link", { name: "leandromoraes.developer@gmail.com" }).first()).toHaveAttribute(
    "href",
    "mailto:leandromoraes.developer@gmail.com",
  );
  await expect(page.getByRole("link", { name: /Instagram/ })).toHaveAttribute("rel", "noopener noreferrer");
  await expect(page.locator("ol li")).toHaveCount(5);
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

test("o fio termina na barra do contato depois de redimensionar a janela", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Geometria conferida no Chromium.");
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto("/");
  for (const width of [1200, 1500, 1150]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.waitForTimeout(400);
    const gap = await page.evaluate(() => {
      const d = document.querySelector("[data-line]")!.getAttribute("d")!;
      const end = Number(d.split(" V ")[1]);
      const bar = document.querySelector("[data-landing]")!.getBoundingClientRect().top + scrollY;
      return Math.abs(end - bar);
    });
    expect(gap, `largura ${width}`).toBeLessThanOrEqual(2);
  }
});

test("a rolagem acende as paradas e abre a barra do contato", async ({ page }) => {
  await page.goto("/");
  const steps = page.locator("[data-step]");
  await expect(steps.first()).not.toHaveAttribute("data-lit");
  await page.locator("#contato").scrollIntoViewIfNeeded();
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await expect(steps.last()).toHaveAttribute("data-lit", "");
  await expect(page.locator("[data-landing]")).toHaveAttribute("data-landed", "");
});

test("o botão de pausa para e retoma o movimento", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "Pausar animação" });
  await button.click();
  await expect(page.locator("html")).toHaveAttribute("data-paused", "");
  await page.getByRole("button", { name: "Retomar animação" }).click();
  await expect(page.locator("html")).not.toHaveAttribute("data-paused");
});

test.describe("com movimento reduzido", () => {
  test.use({ reducedMotion: "reduce" });
  test("tudo aparece aceso e parado, sem botão de pausa", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Pausar animação" })).toBeHidden();
    await expect(page.locator("[data-step]").last().locator("h3")).toHaveCSS("opacity", "1");
    await expect(page.locator(".landing-bar p")).toHaveCSS("opacity", "1");
  });
});

test.describe("sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("todo o conteúdo e os links continuam lá", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 2 })).toHaveCount(7);
    await expect(page.locator(".landing-bar p")).toBeVisible();
    await expect(page.locator("[data-step]").first().locator("h3")).toHaveCSS("opacity", "1");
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

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test(`sem estouro lateral em ${width} px`, async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Larguras conferidas no Chromium.");
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("vitrine de projetos: todas as empresas, links oficiais e aviso de que não são clientes", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#experiencia");
  await expect(section.getByRole("heading", { level: 2 })).toHaveText("O que nossa equipe já construiu.");
  await expect(section).toContainText("As empresas não são clientes da ONNE LAB.");
  const names = [
    "Creditas", "Renner", "RD Saúde (Raia e Drogasil)", "Riachuelo", "Sem Parar", "Systêxtil", "Metroll", "Frete Pass",
    "Medaclic", "ExitLag", "Fido", "BK Bank", "Brasil Bitcoin", "Chamleo", "Wize Vinhos",
  ];
  for (const name of ["Creditas", "Renner", "Medaclic"]) {
    await expect(section.getByRole("heading", { level: 3, name, exact: true })).toHaveCount(1);
  }
  for (const name of names) {
    await expect(section.getByRole("img", { name, exact: true }).or(section.getByText(name, { exact: true })).first()).toBeAttached();
  }
  await expect(section.getByRole("img")).toHaveCount(13);
  for (const img of await section.getByRole("img").all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
  await expect(section.getByRole("link", { name: /Conhecer o produto/ })).toHaveCount(3);
  const external = section.locator("a[target=_blank]");
  await expect(external).toHaveCount(13);
  for (const link of await external.all()) {
    await expect(link).toHaveAttribute("href", /^https:\/\//);
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
  // Sem contratação direta ainda: nada é chamado de cliente da ONNE LAB.
  await expect(page.getByRole("heading", { name: "Clientes ONNE LAB" })).toHaveCount(0);
});
