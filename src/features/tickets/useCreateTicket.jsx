import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createTicket } from "../../api/ticketsApi";

export function useCreateTicket() {
const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
mutationFn: createTicket,
onSuccess: (newTicket) => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      navigate(`/tickets/${newTicket.id}`);
    },
  });
}