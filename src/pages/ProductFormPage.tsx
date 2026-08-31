import { useEffect, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";

import * as productService from "@/services/product";
import type { ProductImage } from "@/types";
import { getErrorMessage } from "@/services/api";
import { Navbar } from "@/components/Navbar";
import { ImageUploader } from "@/components/ImageUploader";
import { ImageGallery } from "@/components/ImageGallery";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

export function ProductFormPage({ mode }: { mode: "new" | "edit" }) {
  const { catalogId, productId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [active, setActive] = useState(true);
  const [images, setImages] = useState<ProductImage[]>([]);
  const [error, setError] = useState("");

  const existing = useQuery({
    queryKey: ["product", productId],
    queryFn: () => productService.getProduct(productId!),
    enabled: mode === "edit" && !!productId,
  });

  useEffect(() => {
    if (existing.data) {
      setName(existing.data.name);
      setDescription(existing.data.description ?? "");
      setPrice(existing.data.price != null ? String(existing.data.price) : "");
      setActive(existing.data.active);
      setImages(existing.data.images);
    }
  }, [existing.data]);

  const saveMutation = useMutation({
    mutationFn: () => {
      const input = {
        name,
        description: description || undefined,
        price: price === "" ? undefined : Number(price),
        active,
        images: images.map((img) => ({ url: img.url, publicId: img.publicId })),
      };
      return mode === "new"
        ? productService.createProduct(catalogId!, input)
        : productService.updateProduct(productId!, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products", catalogId] });
      navigate(`/catalogs/${catalogId}`);
    },
    onError: (err) => setError(getErrorMessage(err)),
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (images.length === 0) {
      setError("Se requiere al menos una imagen");
      return;
    }
    if (price !== "" && Number.isNaN(Number(price))) {
      setError("El precio debe ser un número");
      return;
    }
    saveMutation.mutate();
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-2xl p-6">
        <Card>
          <CardHeader>
            <CardTitle>
              {mode === "new" ? "Nuevo producto" : "Editar producto"}
            </CardTitle>
            <CardDescription>
              Completa la información del producto
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Nombre *</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="price">Precio (opcional)</Label>
                <Input
                  id="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label>Imágenes *</Label>
                <ImageUploader
                  catalogId={catalogId!}
                  existing={images}
                  onAdd={(newImages) =>
                    setImages((prev) => [
                      ...prev,
                      ...newImages.map((img, idx) => ({
                        ...img,
                        order: prev.length + idx,
                      })),
                    ])
                  }
                  onError={setError}
                />
                <ImageGallery images={images} onChange={setImages} />
              </div>

              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="active">Producto activo</Label>
                <Switch
                  id="active"
                  checked={active}
                  onCheckedChange={setActive}
                />
              </div>

              {error && <p className="text-sm text-destructive">{error}</p>}

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate(`/catalogs/${catalogId}`)}
                >
                  Cancelar
                </Button>
                <Button type="submit" disabled={saveMutation.isPending}>
                  {saveMutation.isPending ? "Guardando..." : "Guardar"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
