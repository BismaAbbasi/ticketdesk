
import TicketCard from "../../components/TicketCard";
import { useTickets } from "./useTickets";
import { usePermissions } from "../../hooks/usePermissions";
import { useAuthStore } from "../../store/authstore";
export default function TicketList({ status }) {
  const user = useAuthStore((state) => state.user);
  const { isStaff } = usePermissions();
  const {
    data: tickets,
    isLoading,
    isError,
    error,
  } = useTickets({
    status,
  
    createdBy: isStaff ? undefined : user?.id,
  });

  if (isLoading) return <p>Loading tickets...</p>;

  if (isError) {
    return <p>Something went wrong: {error.message}</p>;
  }

  if (!tickets || tickets.length === 0) {
    return <p>No tickets found.</p>;
  }

  return (
    <div className="ticket-list">
      {tickets.map((ticket) => (
        <TicketCard key={ticket.id} ticket={ticket} />
      ))}
    </div>
  );
}
