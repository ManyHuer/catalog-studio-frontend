import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";

import * as catalogService from "@/services/catalog";
import type { Catalog } from "@/types";
import { Navbar } from "@/components/Navbar";
import { CatalogCard } from "@/components/CatalogCard";
import { CatalogDialog } from "@/components/CatalogDialog";
import { LoadingState } from "@/components/LoadingState";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Button } from "@/components/ui/button";
import { getErrorMessage } from "@/services/api";

export function DashboardPage() {
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Catalog | null>(null);
  const [error, setError] = useState("");

  const catalogsQuery = useQuery({
    queryKey: ["catalogs"],
    queryFn: catalogService.listCatalogs,
  });

  const saveMutation = useMutation({
    mutationFn: (input: { name: string; description?: string }) =>
      editing
        ? catalogService.updateCatalog(editing.id, input)
        : catalogService.createCatalog(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["catalogs"] });
      setEditing(null);
    },
    onError: (err) => setError(getErrorMessage(err)),
  });

  const deleteMutation = useMutation({
    mutationFn: (catalogId: string) => catalogService.deleteCatalog(catalogId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["catalogs"] }),
    onError: (err) => setError(getErrorMessage(err)),
  });

  function openNew() {
    setEditing(null);
    setError("");
    setDialogOpen(true);
  }

  function openEdit(catalog: Catalog) {
    setEditing(catalog);
    setError("");
    setDialogOpen(true);
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl p-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Tus catálogos</h1>
          <Button onClick={openNew}>
            <Plus />
            Nuevo catálogo
          </Button>
        </div>

        {error && <p className="mb-4 text-sm text-destructive">{error}</p>}

        {catalogsQuery.isLoading && <LoadingState />}
        {catalogsQuery.isError && (
          <ErrorState
            error={catalogsQuery.error}
            onRetry={() => catalogsQuery.refetch()}
          />
        )}

        {catalogsQuery.isSuccess && catalogsQuery.data.length === 0 && (
          <EmptyState
            title="No tienes catálogos"
            description="Crea tu primer catálogo para empezar."
            action={<Button onClick={openNew}><Plus />Nuevo catálogo</Button>}
          />
        )}

        {catalogsQuery.isSuccess && catalogsQuery.data.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {catalogsQuery.data.map((catalog) => (
              <CatalogCard
                key={catalog.id}
                catalog={catalog}
                onEdit={openEdit}
                onDelete={(c) => deleteMutation.mutate(c.id)}
              />
            ))}
          </div>
        )}

        <CatalogDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          catalog={editing}
          onSubmit={saveMutation.mutateAsync}
        />
      </main>
    </div>
  );
}
