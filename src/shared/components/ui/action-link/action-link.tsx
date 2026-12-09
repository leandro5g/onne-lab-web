import { cn } from "@/shared/lib/utils";

import { actionLinkVariants } from "./primitive";
import type { ActionLinkProps } from "./types";

/** Link que se apresenta como botão. Links externos abrem na mesma aba (WhatsApp e e-mail). */
export function ActionLink({ className, variant, ...props }: ActionLinkProps) {
  return <a data-slot="action-link" className={cn(actionLinkVariants({ variant }), className)} {...props} />;
}
