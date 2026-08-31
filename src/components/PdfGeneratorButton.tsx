import { useState } from "react";
import { FileDown, Loader2 } from "lucide-react";

import { api } from "@/services/api";
import { getErrorMessage } from "@/services/api";
import { Button } from "@/components/ui/button";

interface PdfGeneratorButtonProps {
  catalogId: string;
}

export function PdfGeneratorButton({ catalogId }: PdfGeneratorButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    setLoading(true);
    setError("");
    try {
      const response = await api.post(
        `/api/catalogs/${catalogId}/generate-pdf`,
        {},
        { responseType: "blob" }
      );

      const blob = response.data as Blob;

      const disposition = response.headers["content-disposition"] ?? "";
      const match = disposition.match(/filename="?([^"]+)"?/);
      const filename = match?.[1] ?? "catalogo.pdf";

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <Button onClick={handleGenerate} disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Generando PDF...
          </>
        ) : (
          <>
            <FileDown />
            Generar PDF
          </>
        )}
      </Button>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
