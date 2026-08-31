import { Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

import type { Catalog } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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

interface CatalogCardProps {
  catalog: Catalog;
  onEdit: (catalog: Catalog) => void;
  onDelete: (catalog: Catalog) => void;
}

export function CatalogCard({ catalog, onEdit, onDelete }: CatalogCardProps) {
  return (
    <Card className="gap-4">
      <CardHeader className="gap-2">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="truncate">{catalog.name}</CardTitle>
          <Badge variant={catalog.active ? "default" : "secondary"}>
            {catalog.active ? "Activo" : "Inactivo"}
          </Badge>
        </div>
        {catalog.description && (
          <CardDescription className="line-clamp-2">
            {catalog.description}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex items-center justify-between gap-2">
        <span className="text-sm text-muted-foreground">
          {catalog.productCount} producto(s)
        </span>
        <div className="flex gap-1">
          <Button asChild variant="outline" size="sm">
            <Link to={`/catalogs/${catalog.id}`}>Ver</Link>
          </Button>
          <Button variant="outline" size="icon" onClick={() => onEdit(catalog)}>
            <Pencil />
            <span className="sr-only">Editar</span>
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
                <AlertDialogTitle>¿Eliminar catálogo?</AlertDialogTitle>
                <AlertDialogDescription>
                  Se eliminarán el catálogo y todos sus productos. Esta acción no
                  se puede deshacer.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => onDelete(catalog)}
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
