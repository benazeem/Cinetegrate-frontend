import { Navigate } from "react-router";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
