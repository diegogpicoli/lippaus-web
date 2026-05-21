import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { productService, type ProductInput } from "../services/product.service";

interface UpdateProductArgs {
  id: string;
  input: Partial<ProductInput>;
}

export function useUpdateProduct() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: UpdateProductArgs) =>
      productService.update(id, input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Produto atualizado");
      router.push("/produtos");
    },
  });
}
