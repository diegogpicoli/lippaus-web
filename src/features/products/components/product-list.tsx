import Link from "next/link";
import { Package, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import type { Product } from "../schemas/product.schema";
import { ProductCard } from "./product-card";
import { ProductCardSkeleton } from "./product-card-skeleton";

const GRID = "grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3";

export function ProductList({
  products,
  isLoading,
  isError,
  onRetry,
}: {
  products: Product[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}) {
  if (isLoading) {
    return (
      <div className={GRID}>
        {Array.from({ length: 6 }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-12 text-center">
        <p className="text-sm text-muted-foreground">
          Não foi possível carregar o catálogo.
        </p>
        <Button variant="secondary" onClick={onRetry}>
          Tentar novamente
        </Button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-12 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
          <Package className="size-7" />
        </div>
        <p className="text-base font-semibold">Nenhum produto encontrado</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          Ajuste a busca e os filtros ou cadastre o primeiro produto do
          catálogo.
        </p>
        <Button nativeButton={false} render={<Link href="/produtos/novo" />}>
          <Plus />
          Novo produto
        </Button>
      </div>
    );
  }

  return (
    <div className={GRID}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
