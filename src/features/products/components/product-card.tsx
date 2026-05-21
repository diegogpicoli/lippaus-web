import Link from "next/link";
import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type { Product } from "../schemas/product.schema";
import { DeleteProductDialog } from "./delete-product-dialog";
import { ProductStatusBadge } from "./product-status-badge";
import { ProductThumb } from "./product-thumb";

export function ProductCard({ product }: { product: Product }) {
  const inactive = product.status === "INATIVO";

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-lg border bg-card p-3.5",
        inactive && "border-dashed bg-muted/40",
      )}
    >
      <div className="flex items-start gap-3.5">
        <ProductThumb
          src={product.thumbnail}
          alt={product.description}
          className="size-16"
        />
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs font-semibold tracking-wide text-primary">
            {product.code}
          </p>
          <p
            className={cn(
              "mt-0.5 line-clamp-2 text-sm font-semibold",
              inactive && "text-muted-foreground line-through",
            )}
          >
            {product.description}
          </p>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between">
        <ProductStatusBadge status={product.status} />
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Editar produto"
            nativeButton={false}
            render={<Link href={`/produtos/${product.id}/editar`} />}
          >
            <Pencil />
          </Button>
          <DeleteProductDialog product={product} />
        </div>
      </div>
    </div>
  );
}
