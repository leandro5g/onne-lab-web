// Serve `out/` em http://localhost:3000 com os mesmos cabeçalhos do vercel.json, para testar CSP e 404 localmente.
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { resolve } from "node:path";
import handler from "serve-handler";

const root = resolve(import.meta.dirname, "..");
const vercel = JSON.parse(readFileSync(resolve(root, "vercel.json"), "utf8"));
const port = Number(process.env.PORT ?? 3000);

createServer((req, res) =>
  handler(req, res, {
    public: resolve(root, "out"),
    cleanUrls: true,
    trailingSlash: false,
    headers: vercel.headers.map((rule) => ({ source: "**", headers: rule.headers })),
  }),
).listen(port, () => console.log(`http://localhost:${port}`));
