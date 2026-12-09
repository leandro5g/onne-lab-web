// Depois do `next build`: escreve em cada HTML de `out/` uma CSP com os hashes exatos dos scripts
// e estilos inline daquela página. Assim o site continua estático e a CSP não usa 'unsafe-inline'.
// As diretivas que só valem em cabeçalho (frame-ancestors) ficam em vercel.json.
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const outDir = resolve(import.meta.dirname, "..", "out");
const hash = (text) => `'sha256-${createHash("sha256").update(text, "utf8").digest("base64")}'`;
const unique = (list) => [...new Set(list)];

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith(".html")) yield path;
  }
}

export function buildPolicy(html) {
  const scripts = unique([...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => hash(m[1])));
  const styles = unique([...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => hash(m[1])));
  const styleAttrs = unique([...html.matchAll(/\sstyle="([^"]*)"/g)].map((m) => hash(m[1].replaceAll("&quot;", '"').replaceAll("&amp;", "&"))));
  return [
    "default-src 'self'",
    `script-src 'self' ${scripts.join(" ")}`.trim(),
    `style-src-elem 'self' ${styles.join(" ")}`.trim(),
    styleAttrs.length ? `style-src-attr 'unsafe-hashes' ${styleAttrs.join(" ")}` : "style-src-attr 'none'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "manifest-src 'self'",
    "media-src 'none'",
    "worker-src 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join("; ");
}

let count = 0;
for await (const file of htmlFiles(outDir)) {
  const html = await readFile(file, "utf8");
  if (html.includes('http-equiv="Content-Security-Policy"')) throw new Error(`CSP já presente em ${file}`);
  const meta = `<meta http-equiv="Content-Security-Policy" content="${buildPolicy(html)}"/>`;
  const charset = html.match(/<meta charSet="utf-8"\/>/);
  if (!charset) throw new Error(`Sem <meta charset> em ${file}`);
  await writeFile(file, html.replace(charset[0], `${charset[0]}${meta}`));
  count += 1;
}
console.log(`CSP escrita em ${count} página(s).`);
