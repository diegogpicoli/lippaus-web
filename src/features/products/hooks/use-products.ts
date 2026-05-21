import { useEffect, useMemo, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { productService } from "../services/product.service";
import type { ProductStatus } from "../schemas/product.schema";

export type StatusFilter = ProductStatus | "TODOS";

const PAGE_SIZE = 12;
const SEARCH_DEBOUNCE_MS = 300;

export function useProducts() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>("TODOS");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(
      () => setDebouncedSearch(search.trim()),
      SEARCH_DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [search]);

  const params = useMemo(
    () => ({
      page,
      limit: PAGE_SIZE,
      status: status === "TODOS" ? undefined : status,
      search: debouncedSearch || undefined,
    }),
    [page, status, debouncedSearch],
  );

  const query = useQuery({
    queryKey: ["products", params],
    queryFn: () => productService.list(params),
    placeholderData: keepPreviousData,
  });

  const total = query.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  function changeSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  function changeStatus(value: StatusFilter) {
    setStatus(value);
    setPage(1);
  }

  return {
    products: query.data?.data ?? [],
    total,
    page,
    totalPages,
    setPage,
    search,
    changeSearch,
    status,
    changeStatus,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    refetch: query.refetch,
  };
}
