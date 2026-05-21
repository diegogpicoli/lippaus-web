import Image from "next/image";

import { Logo } from "@/components/brand/logo";

interface AuthBrandPanelProps {
  variant?: "login" | "register";
}

export function AuthBrandPanel({ variant = "login" }: AuthBrandPanelProps) {
  return (
    <aside className="relative hidden w-[60%] shrink-0 flex-col gap-8 overflow-hidden p-10 text-white lg:flex">
      <div className="absolute inset-0 bg-[linear-gradient(150deg,#00a14b_0%,#00813c_38%,#005c2a_70%,#00280c_100%)]" />
      <div className="absolute -top-24 -right-20 size-120 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-28 -left-24 size-104 rounded-full bg-[#00d15e]/15 blur-3xl" />
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full opacity-[0.08]"
      >
        <defs>
          <pattern
            id="auth-hex"
            width="44"
            height="38"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M22 0 L44 12 L44 26 L22 38 L0 26 L0 12 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#auth-hex)" />
      </svg>

      <Logo white className="relative shrink-0 self-center text-5xl" />

      <div className="relative min-h-0 flex-1 overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/15">
        <Image
          src="/auth-cover.jpg"
          alt="Portfólio de bebidas distribuídas pela Lippaus"
          fill
          priority
          sizes="60vw"
          className="object-contain object-bottom"
        />
        <div className="absolute inset-0 ring-1 ring-white/10 ring-inset" />
      </div>

      <div className="relative shrink-0">
        <p className="mb-3.5 text-[11px] font-semibold tracking-[0.22em] text-white/70 uppercase">
          Catálogo Interno
        </p>
        <h2 className="text-[32px] leading-[1.1] font-bold tracking-tight">
          {variant === "register" ? (
            <>
              Crie sua conta
              <br />e gerencie o portfólio.
            </>
          ) : (
            <>
              Gerencie o portfólio
              <br />
              com agilidade.
            </>
          )}
        </h2>
        <p className="mt-3 max-w-md text-sm/relaxed text-white/80">
          Cadastro, edição e ativação de bebidas em um único painel, usado pela
          equipe Lippaus em campo e no centro de distribuição.
        </p>
      </div>

      <div className="relative flex shrink-0 items-center gap-2.5 text-xs text-white/60">
        <span className="size-1.5 rounded-full bg-white" />
        <span>v0.1 · Espírito Santo</span>
      </div>
    </aside>
  );
}
