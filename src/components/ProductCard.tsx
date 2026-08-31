import { Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

import type { Product } from "@/types";
import { formatPrice } from "@/utils/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface ProductCardProps {
  product: Product;
  catalogId: string;
  onDelete: (product: Product) => void;
  onToggle: (product: Product, active: boolean) => void;
}

export function ProductCard({ product, catalogId, onDelete, onToggle }: ProductCardProps) {
  const mainImage = product.images[0];

  return (
    <Card className="gap-3 overflow-hidden py-0">
      <div className="relative aspect-square bg-muted">
        {mainImage ? (
          <img
            src={mainImage.url}
            alt={product.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            Sin imagen
          </div>
        )}
        <Badge
          className="absolute top-2 left-2"
          variant={product.active ? "default" : "secondary"}
        >
          {product.active ? "Activo" : "Inactivo"}
        </Badge>
      </div>
      <CardContent className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate font-medium">{product.name}</h3>
          {product.price != null && (
            <span className="shrink-0 font-semibold">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
        {product.description && (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {product.description}
          </p>
        )}
        <div className="mt-2 flex gap-1">
          <Button asChild variant="outline" size="sm" className="flex-1">
            <Link to={`/catalogs/${catalogId}/products/${product.id}/edit`}>
              <Pencil />
              Editar
            </Link>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onToggle(product, !product.active)}
          >
            {product.active ? "Desactivar" : "Activar"}
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" size="icon" className="text-destructive">
                <Trash2 />
                <span className="sr-only">Eliminar</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>¿Eliminar producto?</AlertDialogTitle>
                <AlertDialogDescription>
                  Se eliminará el producto y sus imágenes. Esta acción no se puede
                  deshacer.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => onDelete(product)}
                  className="bg-destructive hover:bg-destructive/90"
                >
                  Eliminar
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  );
}
