"use client";

import Link from "next/link";
import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";

import { useLoginForm } from "../hooks/use-login-form";

export function LoginForm() {
  const { form, onSubmit, isPending } = useLoginForm();
  const { register, formState } = form;
  const { errors } = formState;

  return (
    <div>
      <p className="mb-2.5 text-[11px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
        Acesse o sistema
      </p>
      <h1 className="mb-2 text-2xl font-bold tracking-tight">Entrar</h1>
      <p className="mb-7 text-sm text-muted-foreground">
        Use seu e-mail corporativo Lippaus.
      </p>

      <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
        <Field label="E-mail" htmlFor="email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            placeholder="nome@lippaus.com.br"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </Field>
        <Field
          label="Senha"
          htmlFor="password"
          error={errors.password?.message}
        >
          <PasswordInput
            id="password"
            placeholder="Sua senha"
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
        </Field>

        <Button
          type="submit"
          size="lg"
          className="mt-2 w-full"
          disabled={isPending}
        >
          {isPending ? (
            <>
              <LoaderCircle className="animate-spin" />
              Entrando...
            </>
          ) : (
            "Entrar"
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Novo por aqui?{" "}
        <Link
          href="/register"
          className="font-semibold text-primary hover:underline"
        >
          Criar conta
        </Link>
      </p>
    </div>
  );
}
