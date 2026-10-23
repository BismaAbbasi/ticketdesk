
import { Link, useParams } from "react-router-dom";
import { useTicket } from "../features/tickets/useTicket";
import { useUpdateTicket } from "../features/tickets/useUpdateTicket";
import CommentSection from "../features/tickets/CommentSection";
import StatusBadge from "../components/StatusBadge";
import { usePermissions } from "../hooks/usePermissions";
import { useAuthStore } from "../store/authstore";

export default function TicketDetailsPage() {
  const user = useAuthStore((state) => state.user);
  const { isStaff, canChangeStatus } = usePermissions();
  const { id } = useParams();

  const {
    data: ticket,
    isLoading,
    isError,
    error,
  } = useTicket(id);

  const {
    mutate: updateStatus,
    isPending,
  } = useUpdateTicket(id);

  if (isLoading) {
    return <div className="container">Loading ticket...</div>;
  }

  if (isError) {
    return (
      <div className="container error">
        Ticket not found: {error.message}
      </div>
    );
  }

  if (!ticket) {
    return <div className="container">Ticket not found.</div>;
  }

  if (!isStaff && ticket.createdBy !== user?.id) {
    return (
      <div className="container narrow">
        <p className="error">
          You don't have access to this ticket.
        </p>
        <Link to="/tickets">← Back to tickets</Link>
      </div>
    );
  }

  return (
    <div className="container narrow">
      <Link to="/tickets">← Back to tickets</Link>

      <div className="panel">
        <div className="card-header">
          <h1>{ticket.title}</h1>
          <StatusBadge status={ticket.status} />
        </div>

        <p>{ticket.description}</p>

        <p className="muted">
          Priority: {ticket.priority} · Created: {ticket.createdAt}
        </p>

        {canChangeStatus && (
          <>
            <label htmlFor="status">Change status: </label>

            <select
              id="status"
              value={ticket.status}
              disabled={isPending}
              onChange={(e) =>
                updateStatus({ status: e.target.value })
              }
            >
              <option value="open">Open</option>
              <option value="in-progress">In progress</option>
              <option value="closed">Closed</option>
            </select>
          </>
        )}
      </div>

      <CommentSection ticketId={id} />
    </div>
  );
}
