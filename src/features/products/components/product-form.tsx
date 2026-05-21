"use client";

import Link from "next/link";
import { ChevronLeft, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

import { useProductForm } from "../hooks/use-product-form";
import type { Product } from "../schemas/product.schema";
import { ProductImageUpload } from "./product-image-upload";

export function ProductForm({ product }: { product?: Product }) {
  const { form, onSubmit, isEdit, isPending } = useProductForm({ product });
  const { register, watch, setValue, formState } = form;
  const { errors } = formState;

  const status = watch("status");
  const foto = watch("foto");

  return (
    <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
      <div>
        <Link
          href="/produtos"
          className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="size-3.5" /> Voltar para o catálogo
        </Link>
        <h1 className="text-2xl font-bold tracking-tight">
          {isEdit ? "Editar produto" : "Novo produto"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {isEdit
            ? "Atualize os dados, o status e a imagem do produto."
            : "Cadastre um novo produto no catálogo da equipe."}
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="flex max-w-2xl flex-col gap-5 rounded-lg border bg-card p-6"
        noValidate
      >
        <Field
          label="Código do produto"
          htmlFor="code"
          error={errors.code?.message}
          hint="Identificador único do produto."
        >
          <Input
            id="code"
            placeholder="Ex.: CERV-001"
            aria-invalid={!!errors.code}
            {...register("code")}
          />
        </Field>

        <Field
          label="Descrição"
          htmlFor="description"
          error={errors.description?.message}
        >
          <Input
            id="description"
            placeholder="Ex.: Heineken Long Neck 330ml"
            aria-invalid={!!errors.description}
            {...register("description")}
          />
        </Field>

        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium">Imagem</span>
          <ProductImageUpload
            value={foto}
            existingUrl={product?.thumbnail ?? product?.image ?? null}
            error={errors.foto?.message}
            onChange={(file) =>
              setValue("foto", file, { shouldValidate: true })
            }
          />
        </div>

        <div className="flex items-center justify-between rounded-lg border bg-secondary/50 p-4">
          <div>
            <p className="text-sm font-medium">Produto ativo</p>
            <p className="text-xs text-muted-foreground">
              Produtos inativos ficam marcados como indisponíveis no catálogo.
            </p>
          </div>
          <Switch
            checked={status === "ATIVO"}
            onCheckedChange={(checked) =>
              setValue("status", checked ? "ATIVO" : "INATIVO")
            }
            aria-label="Produto ativo"
          />
        </div>

        <div className="flex justify-end gap-2 border-t pt-4">
          <Button
            type="button"
            variant="secondary"
            nativeButton={false}
            render={<Link href="/produtos" />}
          >
            Cancelar
          </Button>
          <Button type="submit" disabled={isPending} className="min-w-32">
            {isPending ? (
              <>
                <LoaderCircle className="animate-spin" />
                Salvando...
              </>
            ) : (
              <>Salvar</>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
