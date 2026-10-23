import CreateTicketForm from "../features/tickets/CreateTicketForm";

export default function CreateTicketPage() {
  return (
    <div className="container narrow">
    <h1>New Ticket</h1>
<div className="panel">
        <CreateTicketForm />
      </div>
    </div>
  );
}