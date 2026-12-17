# onne-lab.com

Site institucional da ONNE LAB. Next.js (App Router) exportado como site estático, Tailwind v4 e TypeScript.

## Rodar

Node 20.9 ou mais novo (o projeto usa 24, veja `.nvmrc`).

```bash
npm ci
npm run dev        # desenvolvimento em http://localhost:3000
npm run build      # gera out/ e escreve a CSP com hashes em cada página
npm start          # serve out/ com os mesmos cabeçalhos do vercel.json
```

## Verificar

```bash
npm run lint
npm run typecheck
npm test           # testes unitários (formulário e botão)
npm run build && npm run test:e2e   # Chromium, Firefox, WebKit e celular
```

## Estrutura

```
app/                      rotas, metadados, ícones, robots, sitemap, manifest e 404
src/shared/config/site.ts contatos, links e dados públicos (edite aqui)
src/shared/components/    topo, rodapé e o primitivo de botão (ui/action-link)
src/features/home/
  config/content.ts       textos da página inicial
  screens/home/           seções; home.css (estilos e movimento), model.ts (formulário) e use-home-motion.ts
public/marca/             SVGs aprovados da logo, sem alteração
scripts/csp.mjs           escreve a CSP com hashes depois do build
scripts/generate-images.mjs gera ícones, imagem de compartilhamento e foto a partir dos SVGs
vercel.json               cabeçalhos de segurança
```

## Editar conteúdo

- Contatos, Instagram e dados do fundador: `src/shared/config/site.ts`.
- Títulos, serviços, etapas, história e perguntas: `src/features/home/config/content.ts`.
- Depois de trocar a logo ou a foto: `npm run assets -- <caminho da foto original>`.

## Segurança

- A página é estática; não há cookies, analytics nem chamadas a terceiros.
- O formulário de contato não guarda nem envia dados: ele monta a mensagem e abre o WhatsApp. Para receber os contatos por outro canal, é preciso definir o destino e liberar o endereço em `connect-src` (`scripts/csp.mjs`).
- A CSP fica em dois lugares: uma `<meta>` por página, com o hash de cada script e estilo inline (gerada por `scripts/csp.mjs`), e o cabeçalho do `vercel.json`, com as diretivas que só valem em cabeçalho (`frame-ancestors`).
- Nenhuma regra usa `unsafe-inline` ou `unsafe-eval` em scripts.

## Publicação

A Vercel publica cada push na `main`. O build roda `npm run build` e serve a pasta `out/`.
Para voltar, promova o deploy anterior no painel da Vercel (Deployments → ⋯ → Promote).
