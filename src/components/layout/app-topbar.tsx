"use client";

import { usePathname } from "next/navigation";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { allNav } from "@/lib/navigation";

function sectionLabel(pathname: string): string {
  return (
    allNav.find((item) => pathname.startsWith(item.href))?.label ?? "Início"
  );
}

export function AppTopbar() {
  const pathname = usePathname();

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b bg-card px-4 sm:px-6">
      <SidebarTrigger />
      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <span>Operação</span>
        <span className="text-border">/</span>
        <span className="font-medium text-foreground">
          {sectionLabel(pathname)}
        </span>
      </div>
    </header>
  );
}
