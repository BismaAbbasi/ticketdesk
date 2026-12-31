import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function TicketCard({ ticket }) {
  return (
    <div className="card">
      <div className="card-header">
        <h3>
          <Link to={`/tickets/${ticket.id}`}>{ticket.title}</Link>
        </h3>
        <StatusBadge status={ticket.status} />
      </div> 
      <p>{ticket.description}</p>
      <div className="card-footer">
        <span>Priority: {ticket.priority}</span>
        <span>{ticket.createdAt}</span>
      </div>
    </div>
  );
}