import { useQuery } from "@tanstack/react-query";
import { getTicketById } from "../../api/ticketsApi";
export function useTicket(id) {
  return useQuery({
    queryKey: ["ticket", id],
    queryFn: () => getTicketById(id),
  });
}