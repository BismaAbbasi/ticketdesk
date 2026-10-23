import { useState } from "react";
import TicketList from "../features/tickets/TicketList";

export default function TicketsPage() {
    // throw new Error("test crash");
  const [status, setStatus] = useState("");

  return (
    <div className="container">
<div className="page-header">
 <h1>Tickets</h1>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
    <option value="">All</option>
      <option value="open">Open</option>
          <option value="in-progress">In progress</option>
     <option value="closed">Closed</option>
        </select>
      </div>

      <TicketList status={status} />
    </div>
  );
}