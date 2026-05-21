"use client";

import { useState } from "react";
import { LoaderCircle, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { useDeleteProduct } from "../hooks/use-delete-product";
import type { Product } from "../schemas/product.schema";

export function DeleteProductDialog({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const deleteProduct = useDeleteProduct();

  function handleConfirm() {
    deleteProduct.mutate(product.id, { onSuccess: () => setOpen(false) });
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
          <Button variant="ghost" size="icon-sm" aria-label="Remover produto" />
        }
      >
        <Trash2 />
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Remover produto</AlertDialogTitle>
          <AlertDialogDescription>
            Esta ação remove “{product.description}” e a imagem associada. Não
            pode ser desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="secondary" />}>
            Cancelar
          </AlertDialogClose>
          <Button
            variant="destructive"
            onClick={handleConfirm}
            disabled={deleteProduct.isPending}
          >
            {deleteProduct.isPending ? (
              <>
                <LoaderCircle className="animate-spin" />
                Removendo...
              </>
            ) : (
              "Remover"
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
