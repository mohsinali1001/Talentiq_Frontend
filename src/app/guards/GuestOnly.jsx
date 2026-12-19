
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../providers/AuthProvider";
import { getSafePostLoginPath } from "../../features/auth/utils/redirect";

export default function GuestOnly() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f8fa]">
        <p className="text-sm text-slate-500">Loading...</p>
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <Navigate to={getSafePostLoginPath(location.state)} replace />
    );
  }

  return <Outlet />;
}
