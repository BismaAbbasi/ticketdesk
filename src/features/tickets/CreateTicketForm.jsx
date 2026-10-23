import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ticketSchema } from "./ticketSchema";
import { useCreateTicket } from "./useCreateTicket";
import { useAuthStore } from "../../store/authstore";

export default function CreateTicketForm() {
  const user = useAuthStore((state) => state.user);
  const { mutate, isPending, error } = useCreateTicket();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ticketSchema),
    defaultValues: { title: "", description: "", priority: "medium" },
  });

  const onSubmit = (formData) => {
    mutate({
      ...formData,
      status: "open",
    createdBy: user.id,
      createdAt: new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <div className="field">
        <label htmlFor="title">Title</label>
        <input id="title" {...register("title")} />
        {errors.title && <p className="error">{errors.title.message}</p>}
 </div>

      <div className="field">
     <label htmlFor="description">Description</label>
        <textarea id="description" rows={5} {...register("description")} />
        {errors.description && (
          <p className="error">{errors.description.message}</p>
        )}
      </div>

      <div className="field">
     <label htmlFor="priority">Priority</label>
<select id="priority" {...register("priority")}>
  <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {error && <p className="error">Could not create ticket: {error.message}</p>}

      <button className="btn" type="submit" disabled={isPending}>
        {isPending ? "Creating..." : "Create Ticket"}
      </button>
    </form>
  );
}