
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addComment } from "../../api/ticketsApi";

export function useAddComment(ticketId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", ticketId] });
    },
  });
}