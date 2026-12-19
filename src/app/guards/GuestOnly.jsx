import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../providers/AuthProvider";
import { getSafePostLoginPath } from "../../features/auth/utils/redirect";
import { FullScreenLoader } from "../../components/ui/Loader";

export default function GuestOnly() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <FullScreenLoader label="Checking your session" />;
  }

  if (isAuthenticated) {
    return (
      <Navigate to={getSafePostLoginPath(location.state)} replace />
    );
  }

  return <Outlet />;
}
