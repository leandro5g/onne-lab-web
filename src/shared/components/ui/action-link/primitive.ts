import { cva } from "@/shared/adapters/variants";

/**
 * Link com cara de botão.
 * `ribbon`: fundo roxo inclinado na mesma inclinação da fita da logo (desenhado em `.action-ribbon`).
 * `light`: bloco claro, para usar sobre a barra roxa do contato.
 */
export const actionLinkVariants = cva(
  [
    "relative inline-flex min-h-13 items-center justify-center font-semibold whitespace-nowrap",
    "transition-transform duration-160 ease-out-strong active:scale-[0.97]",
  ],
  {
    variants: {
      variant: {
        ribbon: "action-ribbon ml-3 px-8.5 text-[17px] text-primary-foreground max-sm:px-6.5 max-sm:text-base",
        light: "bg-foreground px-6.5 text-base text-background",
      },
    },
    defaultVariants: { variant: "ribbon" },
  },
);
