import { NavLink } from "react-router";
import type { Comment } from "../types";

export function CommentItem({
  comment,
  replyTo,
  isOpen,
  setText,
}: {
  comment: Comment;
  replyTo: (id: string) => void;
  isOpen: (id: string) => void;
  setText: (text: string) => void;
}) {
  return (
    <div>
      <NavLink to={`/profile/${comment.user_id}`}>
        <p>{comment.profiles.name}</p>
      </NavLink>
      <p>{comment.text}</p>
      <p>
        {new Date(comment.created_at).toLocaleString("en-US", {
          dateStyle: "medium",
          timeStyle: "short",
        })}
      </p>
      <button
        onClick={() => {
          replyTo(comment.id);
          isOpen(comment.id);
          setText(`@${comment.profiles.name}: `);
        }}
      >
        ↩
      </button>
    </div>
  );
}
