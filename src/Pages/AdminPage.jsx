import { useTickets } from "../features/tickets/useTickets";
import { useUsers } from "../features/admin/useUsers";

export default function AdminPage() {
  const { data: tickets = [], isLoading: loadingTickets } = useTickets();
  const { data: users = [], isLoading: loadingUsers } = useUsers();

if (loadingTickets || loadingUsers) return <div className="container">Loading...</div>;

const countBy = (status) => tickets.filter((t) => t.status === status).length;

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>

      <div className="stats">
     <div className="stat"><span>{tickets.length}</span>Total</div>
        <div className="stat"><span>{countBy("open")}</span>Open</div>
    <div className="stat"><span>{countBy("in-progress")}</span>In progress</div>
        <div className="stat"><span>{countBy("closed")}</span>Closed</div>
      </div>

      <h2>Users</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Name</th><th>Email</th><th>Role</th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
           <td>{u.email}</td>
                <td>{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}