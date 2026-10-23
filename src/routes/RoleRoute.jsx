import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/authstore";

export default function RoleRoute({ allowedRoles }) {
  const role = useAuthStore((state) => state.user?.role);

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/tickets" replace />;
  }

  return <Outlet />;
}