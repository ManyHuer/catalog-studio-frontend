import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "@/hooks/useAuth";
import { LoadingState } from "@/components/LoadingState";

export function AuthGuard() {
  const { user, isLoading } = useAuth();

  if (isLoading) return <LoadingState />;

  if (!user) return <Navigate to="/login" replace />;

  return <Outlet />;
}
