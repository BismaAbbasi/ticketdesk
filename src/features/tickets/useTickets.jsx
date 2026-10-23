import { useQuery } from "@tanstack/react-query";
import { getTickets } from "../../api/ticketsApi";
export function useTickets({ status, createdBy } = {}) {
  return useQuery({
    queryKey: ["tickets", { status, createdBy}],
    queryFn: () =>
      getTickets({
        ...(status && { status }),
        ...(createdBy && { createdBy }),
        
      }),
  });
}