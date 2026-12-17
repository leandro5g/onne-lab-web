// Gera as imagens derivadas da marca (ícones, imagem de compartilhamento e foto) a partir dos SVGs aprovados.
// Uso: npm run assets -- <caminho da foto original do fundador>
// Roda o Chromium do Playwright localmente; nada é enviado para fora.
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";

const root = resolve(import.meta.dirname, "..");
const svg = (name) => readFile(resolve(root, "public/marca", name), "utf8");
const font = (await readFile(resolve(root, "app/fonts/sora-latin-wght-normal.woff2"))).toString("base64");
const BLACK = "#09050f";

const browser = await chromium.launch();
const page = await browser.newPage();

async function shot(html, width, height, out) {
  await page.setViewportSize({ width, height });
  await page.setContent(
    `<!doctype html><style>@font-face{font-family:Sora;src:url(data:font/woff2;base64,${font})}
     *{margin:0;box-sizing:border-box}html,body{width:${width}px;height:${height}px;overflow:hidden}</style>${html}`,
  );
  await page.evaluate(() => document.fonts.ready);
  const buffer = await page.screenshot({ type: "png", omitBackground: html.includes("data-transparent") });
  await writeFile(resolve(root, out), buffer);
  return buffer;
}

// Ícone da Apple e do manifest: símbolo colorido sobre Deep Black.
const symbol = await svg("onne-lab_simbolo_cor_v1.svg");
for (const [size, out] of [[180, "app/apple-icon.png"], [192, "public/icone-192.png"], [512, "public/icone-512.png"]]) {
  await shot(`<div style="width:${size}px;height:${size}px;background:${BLACK};display:grid;place-items:center">
    <div style="width:${Math.round(size * 0.72)}px">${symbol.replace("<svg ", '<svg width="100%" ')}</div></div>`, size, size, out);
}

// favicon.ico com PNGs de 16, 32 e 48 px do símbolo simplificado (sem dobra), fundo transparente.
const favicon = await svg("onne-lab_simbolo_simplificado_favicon_v1.svg");
const pngs = [];
for (const size of [16, 32, 48]) {
  pngs.push([size, await shot(`<div data-transparent style="width:${size}px;height:${size}px">${favicon.replace("<svg ", `<svg width="${size}" height="${size}" `)}</div>`, size, size, `/private/tmp/onne-favicon-${size}.png`)]);
}
const header = Buffer.alloc(6 + 16 * pngs.length);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
let offset = header.length;
pngs.forEach(([size, png], i) => {
  const e = 6 + i * 16;
  header.writeUInt8(size, e); header.writeUInt8(size, e + 1); header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(png.length, e + 8); header.writeUInt32LE(offset, e + 12);
  offset += png.length;
});
await writeFile(resolve(root, "app/favicon.ico"), Buffer.concat([header, ...pngs.map(([, png]) => png)]));

// Imagem de compartilhamento 1200 × 630: logo, título e a luz roxa da primeira tela.
const horizontal = await svg("onne-lab_horizontal_fundo-escuro_roxo-suave_v1.svg");
await shot(`<div style="position:relative;width:1200px;height:630px;background:radial-gradient(closest-side,#463069,transparent) -380px -420px/1100px 900px no-repeat,radial-gradient(closest-side,#463069,transparent) 560px 160px/1000px 760px no-repeat,#08060e;overflow:hidden;font-family:Sora;color:#f5f3f8">
  <div style="position:absolute;left:84px;top:76px;width:300px">${horizontal.replace("<svg ", '<svg width="100%" ')}</div>
  <p style="position:absolute;left:84px;bottom:84px;width:900px;font-size:76px;font-weight:600;line-height:1.08;letter-spacing:-0.035em">Transformamos ideias em soluções digitais.</p>
</div>`, 1200, 630, "app/opengraph-image.png");

// Foto do fundador: recorte quadrado em WebP, 320 px (o dobro do tamanho exibido).
const photoPath = process.argv[2];
if (photoPath) {
  const data = (await readFile(resolve(photoPath))).toString("base64");
  await page.setContent(`<img id="f" src="data:image/jpeg;base64,${data}">`);
  const webp = await page.evaluate(async () => {
    const img = document.getElementById("f");
    await img.decode();
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    const canvas = Object.assign(document.createElement("canvas"), { width: 320, height: 320 });
    canvas.getContext("2d").drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, 320, 320);
    return canvas.toDataURL("image/webp", 0.82).split(",")[1];
  });
  await writeFile(resolve(root, "public/fundador.webp"), Buffer.from(webp, "base64"));
}

await browser.close();
