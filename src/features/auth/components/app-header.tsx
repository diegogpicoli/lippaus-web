"use client";

import { LogOut } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";

import { useCurrentUser } from "../hooks/use-current-user";
import { useLogout } from "../hooks/use-logout";

export function AppHeader() {
  const { user } = useCurrentUser();
  const logout = useLogout();

  return (
    <header className="flex items-center justify-between border-b border-border bg-card px-6 py-3">
      <Logo className="h-8 w-auto" />
      <div className="flex items-center gap-3">
        {user ? (
          <span className="text-sm text-muted-foreground">{user.email}</span>
        ) : null}
        <Button variant="ghost" size="sm" onClick={logout}>
          <LogOut className="size-4" /> Sair
        </Button>
      </div>
    </header>
  );
}
