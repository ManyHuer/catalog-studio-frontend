import { api } from "./api";
import type { ApiResponse, Product, ProductInput } from "@/types";

export async function listProducts(catalogId: string): Promise<Product[]> {
  const { data } = await api.get<ApiResponse<Product[]>>(
    `/api/catalogs/${catalogId}/products`
  );
  return data.data;
}

export async function getProduct(productId: string): Promise<Product> {
  const { data } = await api.get<ApiResponse<Product>>(`/api/products/${productId}`);
  return data.data;
}

export async function createProduct(
  catalogId: string,
  input: ProductInput
): Promise<Product> {
  const { data } = await api.post<ApiResponse<Product>>(
    `/api/catalogs/${catalogId}/products`,
    input
  );
  return data.data;
}

export async function updateProduct(
  productId: string,
  input: Partial<ProductInput>
): Promise<Product> {
  const { data } = await api.put<ApiResponse<Product>>(
    `/api/products/${productId}`,
    input
  );
  return data.data;
}

export async function deleteProduct(productId: string): Promise<void> {
  await api.delete(`/api/products/${productId}`);
}

export async function toggleProductStatus(
  productId: string,
  active: boolean
): Promise<Product> {
  const { data } = await api.patch<ApiResponse<Product>>(
    `/api/products/${productId}/status`,
    { active }
  );
  return data.data;
}

export async function reorderImages(
  productId: string,
  orderedPublicIds: string[]
): Promise<Product> {
  const { data } = await api.patch<ApiResponse<Product>>(
    `/api/products/${productId}/images/order`,
    { orderedPublicIds }
  );
  return data.data;
}
