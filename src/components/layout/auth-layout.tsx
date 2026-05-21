import type { ReactNode } from "react";

interface AuthLayoutProps {
  brand: ReactNode;
  children: ReactNode;
}

export function AuthLayout({ brand, children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-dvh bg-background">
      <main className="flex w-full flex-col items-center justify-center p-6 sm:p-10 lg:w-[40%]">
        <div className="w-full max-w-100">{children}</div>
      </main>
      {brand}
    </div>
  );
}
