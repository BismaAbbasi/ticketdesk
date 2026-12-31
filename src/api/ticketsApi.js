import axiosClient from "./client";

export async function getTickets(params={}){
    const response=await axiosClient.get("/tickets",{
        params:{_sort:"id", _order:"desc",...params},
    })
    return response.data;
}
export async function getTicketById(id) {
  const response = await axiosClient.get(`/tickets/${id}`);
  return response.data;
}export async function createTicket(ticketData) {
  const response = await axiosClient.post("/tickets", ticketData);
  return response.data;
}
export async function updateTicket({ id, ...changes }) {
  const response = await axiosClient.patch(`/tickets/${id}`, changes);
  return response.data;
}
export async function getComments(ticketId) {
  const response = await axiosClient.get("/comments", {
    params: { ticketId, _sort: "id", _order: "asc" },
  });
  return response.data;
}export async function addComment(commentData) {
  const response = await axiosClient.post("/comments", commentData);
  return response.data;
}