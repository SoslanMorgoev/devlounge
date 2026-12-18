import { useEffect, useRef, useState } from "react";
import { useComments } from "../hooks/commentHooks/useComments";
import { CommentItem } from "./CommentItem";
import { useAddComment } from "../hooks/commentHooks/useAddComment";


export function CommentsList({ postId }: { postId: string }) {
  const { data: comments, isPending, isError } = useComments(postId);
  const [isOpen, setIsOpen] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("");
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const addComment = useAddComment();
  useEffect(() => {
    inputRef.current?.focus();
  }, [replyTo]);
  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Ops,something went wrong!</p>;
  const mainComments = comments.filter((c) => c.reply_to === null);
  const reply = mainComments.map((c) => {
    const answers = comments.filter((i) => i.reply_to === c.id);
    return { ...c, replies: answers };
  });
  const commentInfo = comments.find((c) => c.id === replyTo);

  return (
    <article className="comments">
      {mainComments.length > 0 ? (
        <ul className="commentsList">
          {reply.map((comment) => (
            <li key={comment.id}>
              <CommentItem
                comment={comment}
                replyTo={setReplyTo}
                isOpen={setIsOpen}
                setText={setText}
              />
              {comment.replies.length > 0 && (
                <div>
                  {isOpen === comment.id && (
                    <ul className="commentsList replies">
                      {comment.replies.map((r) => (
                        <li key={r.id}>
                          <CommentItem
                            comment={r}
                            replyTo={() => setReplyTo(comment.id)}
                            isOpen={() => setIsOpen(comment.id)}
                            setText={setText}
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                  <button
                    className="seeMore"
                    onClick={() => {
                      setIsOpen(isOpen === comment.id ? null : comment.id);
                    }}
                  >
                    {isOpen === comment.id
                      ? "see less"
                      : `see more (${comment.replies.length})`}
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>Add first comment...</p>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const body = text.startsWith("@")
            ? text.slice(text.indexOf(":") + 2)
            : text;
          if (!body.trim()) return;
          addComment.mutate(
            {
              reply_to: replyTo,
              post_id: postId,
              text,
            },
            {
              onSuccess: () => {
                setText("");
                setReplyTo(null);
              },
            },
          );
        }}
      >
        {replyTo && (
          <div className="replyingTo">
            <div className="replyClose">
              <p>Reply to: {commentInfo?.profiles.name}</p>

              <button
                id="closeButton"
                type="button"
                onClick={() => {
                  setReplyTo(null);
                  setText("");
                }}
              >
                X
              </button>
            </div>
            <p>{commentInfo?.text}</p>
          </div>
        )}
        <div className="conversationForm">
          <input
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment..."
          />
          <button className="sendButton" type="submit">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5" />
              <path d="M5 12l7-7 7 7" />
            </svg>
          </button>
        </div>
      </form>
    </article>
  );
}
