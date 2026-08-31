import { AlertTriangle } from "lucide-react";

import { getErrorMessage } from "@/services/api";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  error: unknown;
  onRetry?: () => void;
}

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-destructive/30 bg-destructive/5 py-16 text-center">
      <AlertTriangle className="size-10 text-destructive" />
      <p className="font-medium">Algo salió mal</p>
      <p className="max-w-md text-sm text-muted-foreground">
        {getErrorMessage(error)}
      </p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry}>
          Reintentar
        </Button>
      )}
    </div>
  );
}
