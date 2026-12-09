import type { ComponentPropsWithoutRef } from "react";
import type { VariantProps } from "@/shared/adapters/variants";

import type { actionLinkVariants } from "./primitive";

export interface ActionLinkProps extends ComponentPropsWithoutRef<"a">, VariantProps<typeof actionLinkVariants> {
  href: string;
}
