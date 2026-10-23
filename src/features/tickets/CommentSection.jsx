import { useState } from "react";
import { useComments } from "./useComments";
import { useAddComment } from "./useAddComment";
import { useAuthStore } from "../../store/authstore";

export default function CommentSection({ ticketId }) {
  const [text, setText] = useState("");
  const user = useAuthStore((state) => state.user);
  const { data: comments, isLoading, isError } = useComments(ticketId);
  const { mutate, isPending } = useAddComment(ticketId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    mutate(
      {authorRole: user.role,
        ticketId: Number(ticketId),
        text: text.trim(),
        authorId: user.id,
        authorName: user.name,
        createdAt: new Date().toISOString().slice(0, 10),
      },
      { onSuccess: () => setText("") }
    );
  };

  return (
    <section className="panel">
      <h2>Comments</h2>

      {isLoading && <p>Loading comments...</p>}
      {isError && <p className="error">Could not load comments.</p>}
      {comments?.length === 0 && <p className="muted">No comments yet.</p>}

      {comments?.map((comment) => (
        <div key={comment.id} className="comment">
          <strong>{comment.authorName}</strong>
          <strong>{comment.authorName}</strong>
<span className="muted"> ({comment.authorRole}) · {comment.createdAt}</span>
          <span className="muted"> · {comment.createdAt}</span>
          <p>{comment.text}</p>
        </div>
      ))}

      <form className="form" onSubmit={handleSubmit}>
        <textarea
          rows={3}
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn" type="submit" disabled={isPending}>
          {isPending ? "Posting..." : "Add Comment"}
        </button>
      </form>
    </section>
  );
}