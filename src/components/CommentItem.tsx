import { NavLink } from "react-router";
import type { Comment } from "../types";
import { useDeleteComment } from "../hooks/commentHooks/useDeleteComment";
import { useUpdateComments } from "../hooks/commentHooks/useUpdateComments";
import { useAuthStore } from "../store/authStore";
import { useState } from "react";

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
  const deleteComment = useDeleteComment();
  const editComment = useUpdateComments();
  const [menu, setMenu] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editDraft, setEditDraft] = useState("");
  const [isDelete, setIsDelete] = useState(false);
  const me = useAuthStore((state) => state.user);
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
      {isEditing ? (
        <div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!editDraft.trim()) return;
              editComment.mutate(
                { id: comment.id, text: editDraft.trim() },
                {
                  onSuccess: () => {
                    setIsEditing(false);
                    setEditDraft("");
                  },
                },
              );
            }}
          >
            <input
              value={editDraft}
              onChange={(e) => setEditDraft(e.target.value)}
            />

            <button type="submit">Save</button>
            <button
              type="button"
              onClick={() => {
                setIsEditing(false);
                setEditDraft("");
              }}
            >
              Cancel
            </button>
          </form>
        </div>
      ) : (
        <p className="commentText">{comment.text}</p>
      )}
      <button className="replyButton" onClick={() => setMenu((p) => !p)}>
        {menu ? "X" : "•••"}
      </button>
      {menu && (
        <div>
          <button
            onClick={() => {
              replyTo(comment.id);
              isOpen(comment.id);
              setText(`@${comment.profiles.name}: `);
              setMenu(false);
            }}
          >
            ↩ reply
          </button>
          {comment.user_id === me?.id && (
            <div>
              <button
                onClick={() => {
                  setIsDelete((p) => !p);
                  setMenu(false);
                }}
              >
                🗑️delete
              </button>
              <button
                onClick={() => {
                  setEditDraft(comment.text);
                  setIsEditing(true);
                  setMenu(false);
                }}
              >
                🖋️edit
              </button>
            </div>
          )}
        </div>
      )}

      {isDelete && (
        <div>
          {comment.reply_to === null && (
            <div>
              <span>You sure!?</span>
              <span>
                If you delete this comment, it's delete all this block!!
              </span>
            </div>
          )}
          <button onClick={() => deleteComment.mutate(comment.id)}>
            Delete
          </button>
          <button onClick={() => setIsDelete(false)} id="closeButton">
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
