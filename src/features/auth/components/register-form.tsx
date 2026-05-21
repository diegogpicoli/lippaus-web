"use client";

import Link from "next/link";
import { ChevronLeft, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";

import { useRegisterForm } from "../hooks/use-register-form";

export function RegisterForm() {
  const { form, onSubmit, isPending } = useRegisterForm();
  const { register, formState } = form;
  const { errors } = formState;

  return (
    <div>
      <Link
        href="/login"
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="size-3.5" /> Voltar para login
      </Link>
      <h1 className="mb-2 text-2xl font-bold tracking-tight">Criar conta</h1>
      <p className="mb-6 text-sm text-muted-foreground">
        Cadastre-se para acessar o catálogo interno.
      </p>

      <form onSubmit={onSubmit} className="flex flex-col gap-3.5" noValidate>
        <Field label="Nome" htmlFor="name" error={errors.name?.message}>
          <Input
            id="name"
            placeholder="Seu nome"
            autoComplete="name"
            {...register("name")}
          />
        </Field>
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
          hint="Mínimo 8 caracteres."
        >
          <PasswordInput
            id="password"
            placeholder="Crie uma senha"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
        </Field>
        <Field
          label="Confirmar senha"
          htmlFor="confirmPassword"
          error={errors.confirmPassword?.message}
        >
          <PasswordInput
            id="confirmPassword"
            placeholder="Repita a senha"
            autoComplete="new-password"
            aria-invalid={!!errors.confirmPassword}
            {...register("confirmPassword")}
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
              Criando...
            </>
          ) : (
            "Criar conta"
          )}
        </Button>
      </form>
    </div>
  );
}
