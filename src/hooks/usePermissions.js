import { useAuthStore } from "../store/authstore";

export function usePermissions() {
  const role = useAuthStore((state) => state.user?.role);
  const isStaff = role === "agent" || role === "admin";

  return {
    role,
    isStaff,
    canChangeStatus: isStaff,
    canViewAdmin: role === "admin",
  };
}