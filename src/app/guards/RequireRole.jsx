import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../providers/AuthProvider";
import ErrorState from "../../components/ui/ErrorState";
import Button from "../../components/ui/Button";

export default function RequireRole({ allowedRoles = [] }) {
  const { role, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <p className="text-sm text-slate-500">Checking permissions...</p>
      </div>
    );
  }

  if (!role || !allowedRoles.includes(role)) {
    return (
      <div className="mx-auto max-w-xl py-8">
        <ErrorState
          error={{ status: 403 }}
          title="Access restricted"
          message="Your current account role does not have permission to view this page."
          action={
            <Link to="/dashboard">
              <Button variant="primary">Back to dashboard</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return <Outlet />;
}
