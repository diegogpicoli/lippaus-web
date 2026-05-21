"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import { useProducts } from "../hooks/use-products";
import { ProductFilters } from "./product-filters";
import { ProductList } from "./product-list";

export function ProductCatalog() {
  const {
    products,
    total,
    page,
    totalPages,
    setPage,
    search,
    changeSearch,
    status,
    changeStatus,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useProducts();

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-5 p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Catálogo de Produtos
          </h1>
          {isLoading ? (
            <Skeleton className="mt-1 h-4 w-36" />
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">
              {total}{" "}
              {total === 1 ? "produto cadastrado" : "produtos cadastrados"}
            </p>
          )}
        </div>
        <Button nativeButton={false} render={<Link href="/produtos/novo" />}>
          <Plus />
          Novo produto
        </Button>
      </div>

      <ProductFilters
        search={search}
        onSearchChange={changeSearch}
        status={status}
        onStatusChange={changeStatus}
      />

      <div className="min-h-0 flex-1 overflow-y-auto">
        <ProductList
          products={products}
          isLoading={isLoading}
          isError={isError}
          onRetry={refetch}
        />
      </div>

      {totalPages > 1 && (
        <div className="flex shrink-0 items-center justify-center gap-3">
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Página anterior"
            className="bg-card"
            disabled={page <= 1 || isFetching}
            onClick={() => setPage(page - 1)}
          >
            <ChevronLeft />
          </Button>
          <p className="text-sm text-muted-foreground tabular-nums">
            Página <span className="font-semibold text-foreground">{page}</span>{" "}
            de {totalPages}
          </p>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Próxima página"
            className="bg-card"
            disabled={page >= totalPages || isFetching}
            onClick={() => setPage(page + 1)}
          >
            <ChevronRight />
          </Button>
        </div>
      )}
    </div>
  );
}
