import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTicket } from "../../api/ticketsApi";

export function useUpdateTicket(id) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (changes) => updateTicket({ id, ...changes }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ticket", id] });
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
    },
  });
}