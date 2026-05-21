import { z } from "zod";

export const PRODUCT_STATUSES = ["ATIVO", "INATIVO"] as const;
export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

export interface Product {
  id: string;
  code: string;
  description: string;
  status: ProductStatus;
  image: string | null;
  thumbnail: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Paginated<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export const MAX_FOTO_SIZE = 5 * 1024 * 1024;

export function validateFotoFile(file: File): string | null {
  if (!file.type.startsWith("image/")) {
    return "Selecione um arquivo de imagem";
  }
  if (file.size > MAX_FOTO_SIZE) {
    return "A imagem deve ter no máximo 5 MB";
  }
  return null;
}

export const productFormSchema = z.object({
  code: z.string().min(1, "Informe o código"),
  description: z.string().min(1, "Informe a descrição"),
  status: z.enum(PRODUCT_STATUSES),
  foto: z
    .instanceof(File)
    .refine((file) => file.type.startsWith("image/"), {
      message: "Selecione um arquivo de imagem",
    })
    .refine((file) => file.size <= MAX_FOTO_SIZE, {
      message: "A imagem deve ter no máximo 5 MB",
    })
    .optional(),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;
