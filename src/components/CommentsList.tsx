import { useEffect, useRef, useState } from "react";
import { useComments } from "../hooks/useComments";
import { CommentItem } from "./CommentItem";
import { useAddComment } from "../hooks/useAddComment";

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
    <article>
      {mainComments.length > 0 ? (
        <ul>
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
                    <ul>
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
          if (!text.trim()) return;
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
          <div>
            <p>Reply to: {commentInfo?.profiles.name}</p>
            <p>{commentInfo?.text}</p>
            <button
              type="button"
              onClick={() => {
                setReplyTo(null);
                setText("");
              }}
            >
              x
            </button>
          </div>
        )}
        <input
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">⬆</button>
      </form>
    </article>
  );
}
