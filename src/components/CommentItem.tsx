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
    <div className="comment">
      <div className="commentHead">
        <NavLink to={`/profile/${comment.user_id}`}>
          {comment.profiles.name}
        </NavLink>

        <span className="commentTime">
          {new Date(comment.created_at).toLocaleString("en-US", {
            dateStyle: "medium",
            timeStyle: "short",
          })}
        </span>
      </div>
      <p className="commentText">{comment.text}</p>
      <button
        className="replyButton"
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
