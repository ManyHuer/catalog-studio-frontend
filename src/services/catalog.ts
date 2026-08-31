import { api } from "./api";
import type { ApiResponse, Catalog, CatalogInput } from "@/types";

export async function listCatalogs(): Promise<Catalog[]> {
  const { data } = await api.get<ApiResponse<Catalog[]>>("/api/catalogs");
  return data.data;
}

export async function getCatalog(catalogId: string): Promise<Catalog> {
  const { data } = await api.get<ApiResponse<Catalog>>(`/api/catalogs/${catalogId}`);
  return data.data;
}

export async function createCatalog(input: CatalogInput): Promise<Catalog> {
  const { data } = await api.post<ApiResponse<Catalog>>("/api/catalogs", input);
  return data.data;
}

export async function updateCatalog(
  catalogId: string,
  input: Partial<CatalogInput>
): Promise<Catalog> {
  const { data } = await api.put<ApiResponse<Catalog>>(
    `/api/catalogs/${catalogId}`,
    input
  );
  return data.data;
}

export async function deleteCatalog(catalogId: string): Promise<void> {
  await api.delete(`/api/catalogs/${catalogId}?force=true`);
}

export async function toggleCatalogStatus(
  catalogId: string,
  active: boolean
): Promise<Catalog> {
  const { data } = await api.patch<ApiResponse<Catalog>>(
    `/api/catalogs/${catalogId}/status`,
    { active }
  );
  return data.data;
}
