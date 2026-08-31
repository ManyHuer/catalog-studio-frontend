import { ArrowDown, ArrowUp, Star, Trash2 } from "lucide-react";

import type { ProductImage } from "@/types";
import { Button } from "@/components/ui/button";

interface ImageGalleryProps {
  images: ProductImage[];
  onChange: (images: ProductImage[]) => void;
}

export function ImageGallery({ images, onChange }: ImageGalleryProps) {
  function move(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    [next[index], next[target]] = [next[target], next[index]];
    next.forEach((img, i) => {
      img.order = i;
    });
    onChange(next);
  }

  function remove(index: number) {
    const next = images.filter((_, i) => i !== index);
    next.forEach((img, i) => {
      img.order = i;
    });
    onChange(next);
  }

  if (images.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Aún no hay imágenes. Sube al menos una.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {images.map((img, index) => (
        <div
          key={img.publicId}
          className="flex items-center gap-3 rounded-lg border p-2"
        >
          <img
            src={img.url}
            alt={`Imagen ${index + 1}`}
            className="h-14 w-14 rounded-md object-cover"
          />
          {index === 0 ? (
            <span className="flex items-center gap-1 text-xs text-primary">
              <Star className="size-3" />
              Principal
            </span>
          ) : (
            <span className="text-xs text-muted-foreground">
              Imagen {index + 1}
            </span>
          )}
          <div className="ml-auto flex gap-1">
            <Button
              variant="outline"
              size="icon"
              disabled={index === 0}
              onClick={() => move(index, -1)}
            >
              <ArrowUp />
              <span className="sr-only">Subir</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              disabled={index === images.length - 1}
              onClick={() => move(index, 1)}
            >
              <ArrowDown />
              <span className="sr-only">Bajar</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="text-destructive"
              onClick={() => remove(index)}
            >
              <Trash2 />
              <span className="sr-only">Eliminar</span>
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
