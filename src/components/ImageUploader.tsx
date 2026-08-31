import { useRef, useState } from "react";
import { Loader2, Upload } from "lucide-react";

import { buildImageFolder, uploadToCloudinary } from "@/services/cloudinary";
import { Button } from "@/components/ui/button";

const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_IMAGES = 10;
const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/gif"];

interface UploadedImage {
  url: string;
  publicId: string;
}

interface ImageUploaderProps {
  catalogId: string;
  existing: UploadedImage[];
  onAdd: (images: UploadedImage[]) => void;
  onError: (message: string) => void;
}

export function ImageUploader({
  catalogId,
  existing,
  onAdd,
  onError,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;

    const remaining = MAX_IMAGES - existing.length;
    if (remaining <= 0) {
      onError(`Máximo de ${MAX_IMAGES} imágenes por producto`);
      return;
    }

    const selected = Array.from(files).slice(0, remaining);

    for (const file of selected) {
      if (!ACCEPTED.includes(file.type)) {
        onError(`Tipo de archivo no permitido: ${file.name}`);
        continue;
      }
      if (file.size > MAX_SIZE) {
        onError(`Imagen demasiado grande (máx 5MB): ${file.name}`);
        continue;
      }
    }

    setUploading(true);
    try {
      const results: UploadedImage[] = [];
      for (const file of selected) {
        const folder = buildImageFolder(catalogId, "nuevo");
        const uploaded = await uploadToCloudinary(file, folder);
        results.push(uploaded);
      }
      onAdd(results);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Error al subir imágenes");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED.join(",")}
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      <Button
        type="button"
        variant="outline"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
      >
        {uploading ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Subiendo...
          </>
        ) : (
          <>
            <Upload />
            Subir imágenes
          </>
        )}
      </Button>
    </div>
  );
}
