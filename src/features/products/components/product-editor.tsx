"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useProduct } from "../hooks/use-product";
import { ProductForm } from "./product-form";
import { ProductFormSkeleton } from "./product-form-skeleton";

export function ProductEditor({ id }: { id: string }) {
  const { data: product, isLoading, isError } = useProduct(id);

  if (isLoading) {
    return <ProductFormSkeleton />;
  }

  if (isError || !product) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center sm:p-8">
        <p className="text-base font-semibold">Produto não encontrado</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          O produto que você procura não existe ou foi removido.
        </p>
        <Button
          variant="secondary"
          nativeButton={false}
          render={<Link href="/produtos" />}
        >
          <ChevronLeft />
          Voltar para o catálogo
        </Button>
      </div>
    );
  }

  return <ProductForm product={product} />;
}
