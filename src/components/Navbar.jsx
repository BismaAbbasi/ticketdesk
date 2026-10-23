import { Link, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../store/authstore";
import { usePermissions } from "../hooks/usePermissions";

export default function Navbar() {
  const { canViewAdmin } = usePermissions();
 const user = useAuthStore((state) => state.user);
 const logout = useAuthStore((state) => state.logout);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    queryClient.clear();
    navigate("/login");
  };
  return (
    <nav className="navbar">
      <div className="nav-left">
 {canViewAdmin && <Link to="/admin">Admin</Link>}
    <Link to="/tickets" className="brand">TicketDesk</Link>
  <Link to="/tickets">Tickets</Link>
    <Link to="/tickets/new">New Ticket</Link>
      </div>
      <div className="nav-right">
        <span>{user?.name} ({user?.role})</span>
     <button className="btn btn-small" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}