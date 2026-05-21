import Image from "next/image";

import { Logo } from "@/components/brand/logo";

interface AuthBrandPanelProps {
  variant?: "login" | "register";
}

export function AuthBrandPanel({ variant = "login" }: AuthBrandPanelProps) {
  return (
    <aside className="relative hidden w-[60%] shrink-0 flex-col justify-between overflow-hidden p-10 text-white lg:flex">
      <Image
        src="/auth-cover.jpg"
        alt=""
        fill
        priority
        sizes="60vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-[#003e1c]/95 via-[#005c2a]/75 to-[#00813c]/65" />

      <Logo white className="relative z-10 h-14 w-auto" />

      <div className="relative z-10">
        <p className="mb-3.5 text-[11px] font-semibold tracking-[0.2em] text-white/80 uppercase">
          Catálogo Interno
        </p>
        <h2 className="text-[34px] leading-[1.1] font-bold tracking-tight">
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
        <p className="mt-3.5 max-w-md text-sm/relaxed text-white/85">
          Cadastro, edição e ativação de bebidas em um único painel — usado pela
          equipe Lippaus em campo e no centro de distribuição.
        </p>
      </div>

      <div className="relative z-10 flex items-center gap-2.5 text-xs text-white/75">
        <span className="size-1.5 rounded-full bg-white" />
        <span>v0.1 · Espírito Santo</span>
      </div>
    </aside>
  );
}
