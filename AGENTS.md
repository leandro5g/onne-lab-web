# Regras do projeto

Next.js 16: as APIs mudam entre versões. Antes de mexer em configuração, metadados, CSP ou cache, leia o guia em `node_modules/next/dist/docs/`.

1. `app/` só roteia: `page.tsx` importa a tela e devolve.
2. Lib de terceiro entra por `src/shared/adapters/` (cva) ou `src/shared/lib/utils.ts` (clsx e tailwind-merge).
3. Tela com comportamento é MVVM: `model.ts` puro, hook `use-*.ts` sem JSX, componentes só compõem.
4. `src/shared/components/ui/` é primitivo e não conhece domínio.
5. Cor só por token de `app/globals.css`. A logo vem dos SVGs de `public/marca/`, nunca refeita.
6. Rotas em pt-BR, código em inglês.

Específico deste site:
- Exceção ao padrão: `src/shared/config/site.ts` guarda os dados públicos (contatos, links). Não é lib nem componente.
- Exportação estática (`output: "export"`). Não use recurso que precise de servidor.
- Todo conteúdo precisa estar visível sem JavaScript; estados animados só valem sob `:root[data-motion]`.
- Movimento só com `transform`/`opacity`, sempre com versão para `prefers-reduced-motion`.
- Nada de clientes, números ou depoimentos sem autorização do dono.
- Não commitar documentos internos (`PRODUCT.md`, auditorias, relatórios).
