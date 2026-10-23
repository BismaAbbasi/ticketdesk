import { renderHook } from "@testing-library/react";
import { usePermissions } from "./usePermissions";
import { useAuthStore } from "../store/authstore";
function permissionsFor(role) {
  useAuthStore.setState({ user: { id: 1, role }, token: "t" });
  const { result } = renderHook(() => usePermissions());
  return result.current;
}
describe("usePermissions", () => {
  it("user cannot change status or view admin", () => {
 const p = permissionsFor("user");
 expect(p.canChangeStatus).toBe(false);
    expect(p.canViewAdmin).toBe(false);
  });
  it("agent can change status but not view admin", () => {
  const p = permissionsFor("agent");
 expect(p.canChangeStatus).toBe(true);
    expect(p.canViewAdmin).toBe(false);
  });
  it("admin can do both", () => {
    const p = permissionsFor("admin");
    expect(p.canChangeStatus).toBe(true);
    expect(p.canViewAdmin).toBe(true);
  });
});