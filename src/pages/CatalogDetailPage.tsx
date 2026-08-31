import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Plus } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import * as catalogService from "@/services/catalog";
import * as productService from "@/services/product";
import { Navbar } from "@/components/Navbar";
import { ProductGrid } from "@/components/ProductGrid";
import { PdfGeneratorButton } from "@/components/PdfGeneratorButton";
import { LoadingState } from "@/components/LoadingState";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Button } from "@/components/ui/button";
import { getErrorMessage } from "@/services/api";

export function CatalogDetailPage() {
  const { catalogId } = useParams();
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");
  const [error, setError] = useState("");

  const catalogQuery = useQuery({
    queryKey: ["catalog", catalogId],
    queryFn: () => catalogService.getCatalog(catalogId!),
    enabled: !!catalogId,
  });

  const productsQuery = useQuery({
    queryKey: ["products", catalogId],
    queryFn: () => productService.listProducts(catalogId!),
    enabled: !!catalogId,
  });

  const deleteMutation = useMutation({
    mutationFn: productService.deleteProduct,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products", catalogId] }),
    onError: (err) => setError(getErrorMessage(err)),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, active }: { id: string; active: boolean }) =>
      productService.toggleProductStatus(id, active),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products", catalogId] }),
    onError: (err) => setError(getErrorMessage(err)),
  });

  const products = productsQuery.data ?? [];
  const filtered =
    filter === "all"
      ? products
      : products.filter((p) => (filter === "active" ? p.active : !p.active));

  const tabs = [
    { key: "all", label: "Todos" },
    { key: "active", label: "Activos" },
    { key: "inactive", label: "Inactivos" },
  ] as const;

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl p-6">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link to="/dashboard">
            <ArrowLeft />
            Volver
          </Link>
        </Button>

        {catalogQuery.data && (
          <div className="mt-2 mb-6">
            <h1 className="text-2xl font-semibold">{catalogQuery.data.name}</h1>
            {catalogQuery.data.description && (
              <p className="mt-1 text-muted-foreground">
                {catalogQuery.data.description}
              </p>
            )}
          </div>
        )}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-1">
            {tabs.map((tab) => (
              <Button
                key={tab.key}
                variant={filter === tab.key ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setFilter(tab.key)}
              >
                {tab.label}
              </Button>
            ))}
          </div>
          <div className="flex gap-2">
            <PdfGeneratorButton catalogId={catalogId!} />
            <Button asChild>
              <Link to={`/catalogs/${catalogId}/products/new`}>
                <Plus />
                Nuevo producto
              </Link>
            </Button>
          </div>
        </div>

        {error && <p className="mb-4 text-sm text-destructive">{error}</p>}

        {productsQuery.isLoading && <LoadingState />}
        {productsQuery.isError && (
          <ErrorState
            error={productsQuery.error}
            onRetry={() => productsQuery.refetch()}
          />
        )}

        {productsQuery.isSuccess && filtered.length === 0 && (
          <EmptyState
            title="No hay productos"
            description={
              filter === "all"
                ? "Crea tu primer producto."
                : "No hay productos en este estado."
            }
            action={
              filter === "all" ? (
                <Button asChild>
                  <Link to={`/catalogs/${catalogId}/products/new`}>
                    <Plus />
                    Nuevo producto
                  </Link>
                </Button>
              ) : undefined
            }
          />
        )}

        {filtered.length > 0 && (
          <ProductGrid
            products={filtered}
            catalogId={catalogId!}
            onDelete={(p) => deleteMutation.mutate(p.id)}
            onToggle={(p, active) => toggleMutation.mutate({ id: p.id, active })}
          />
        )}
      </main>
    </div>
  );
}
