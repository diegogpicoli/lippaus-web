"use client";

import type { ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";

import { getQueryClient } from "@/lib/query/query-client";
import { setupAuthInterceptor } from "@/lib/http/interceptors/auth.interceptor";
import { setupErrorInterceptor } from "@/lib/http/interceptors/error.interceptor";

setupAuthInterceptor();
setupErrorInterceptor();

export function Providers({ children }: { children: ReactNode }) {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster position="top-right" richColors />
    </QueryClientProvider>
  );
}
