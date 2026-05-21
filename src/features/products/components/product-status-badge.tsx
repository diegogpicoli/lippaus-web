import { cn } from "@/lib/utils";

import type { ProductStatus } from "../schemas/product.schema";

export function ProductStatusBadge({
  status,
  className,
}: {
  status: ProductStatus;
  className?: string;
}) {
  const active = status === "ATIVO";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium",
        active
          ? "bg-secondary text-secondary-foreground"
          : "bg-muted text-muted-foreground",
        className,
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          active ? "bg-primary" : "bg-muted-foreground/60",
        )}
      />
      {active ? "Ativo" : "Inativo"}
    </span>
  );
}
