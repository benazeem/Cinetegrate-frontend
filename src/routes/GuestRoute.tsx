import { Navigate, useLocation } from "react-router";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";

type GuestRouteLocationState = {
  from?: {
    pathname?: string;
  };
};

export function GuestRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const location = useLocation();

  const redirectTo =
    (location.state as GuestRouteLocationState | undefined)?.from?.pathname ||
    "/app/dashboard";

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  return children;
}
