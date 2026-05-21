import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { toApiError } from "@/lib/http/api-error";

import {
  productFormSchema,
  type Product,
  type ProductFormValues,
} from "../schemas/product.schema";
import { useCreateProduct } from "./use-create-product";
import { useUpdateProduct } from "./use-update-product";

interface UseProductFormOptions {
  product?: Product;
}

export function useProductForm({ product }: UseProductFormOptions = {}) {
  const isEdit = Boolean(product);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      code: product?.code ?? "",
      description: product?.description ?? "",
      status: product?.status ?? "ATIVO",
      foto: undefined,
    },
  });

  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();

  const onSubmit = form.handleSubmit((values) => {
    const onError = (error: unknown) => {
      const apiError = toApiError(error);
      if (apiError.status === 409) {
        form.setError("code", {
          message: "Já existe um produto com este código",
        });
      }
      toast.error(apiError.message);
    };

    if (product) {
      updateProduct.mutate({ id: product.id, input: values }, { onError });
    } else {
      createProduct.mutate(values, { onError });
    }
  });

  return {
    form,
    onSubmit,
    isEdit,
    isPending: createProduct.isPending || updateProduct.isPending,
  };
}
