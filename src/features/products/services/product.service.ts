import { httpClient } from "@/lib/http/http-client";

import type {
  Paginated,
  Product,
  ProductStatus,
} from "../schemas/product.schema";

export interface ListProductsParams {
  page?: number;
  limit?: number;
  status?: ProductStatus;
  search?: string;
}

export interface ProductInput {
  code: string;
  description: string;
  status?: ProductStatus;
  foto?: File;
}

const multipartConfig = {
  headers: { "Content-Type": "multipart/form-data" },
};

function toFormData(input: Partial<ProductInput>): FormData {
  const formData = new FormData();
  if (input.code !== undefined) {
    formData.append("code", input.code);
  }
  if (input.description !== undefined) {
    formData.append("description", input.description);
  }
  if (input.status !== undefined) {
    formData.append("status", input.status);
  }
  if (input.foto) {
    formData.append("foto", input.foto);
  }
  return formData;
}

export const productService = {
  async list(params: ListProductsParams = {}): Promise<Paginated<Product>> {
    const { data } = await httpClient.get<Paginated<Product>>("/products", {
      params,
    });
    return data;
  },

  async get(id: string): Promise<Product> {
    const { data } = await httpClient.get<Product>(`/products/${id}`);
    return data;
  },

  async create(input: ProductInput): Promise<Product> {
    const { data } = await httpClient.post<Product>(
      "/products",
      toFormData(input),
      multipartConfig,
    );
    return data;
  },

  async update(id: string, input: Partial<ProductInput>): Promise<Product> {
    const { data } = await httpClient.patch<Product>(
      `/products/${id}`,
      toFormData(input),
      multipartConfig,
    );
    return data;
  },

  async remove(id: string): Promise<void> {
    await httpClient.delete(`/products/${id}`);
  },
};
