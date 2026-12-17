import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { useProfile } from "../hooks/useProfile";
import { useAuthStore } from "../store/authStore";
import { useSendMessage } from "../hooks/useSendMessage";
import { useConversation } from "../hooks/useConversation";
import { useDeleteMessage } from "../hooks/useDeleteMessage";
import { formatTime } from "../utils/formatTime";
import { useResetUnread } from "../hooks/useResetUnread";

function ChatPage() {
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useResetUnread();
  const { id } = useParams();
  const sendMessage = useSendMessage();
  const me = useAuthStore((state) => state.user);
  const { data: messages } = useConversation(id);
  const userId = id ?? "";
  const [messageInput, setMessageInput] = useState("");
  const lastMessage = messages?.at(-1);
  const { data: user, isPending, isError } = useProfile(id);
  const deleteMessage = useDeleteMessage();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const messageInfo = messages?.find((i) => i.id === replyTo);

  useEffect(() => {
    inputRef.current?.focus();
  }, [replyTo]);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lastMessage?.id]);

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>User not found!</p>;

  return (
    <div className="conversation">
      <div className="conversationHead">
        <Link to={"/"}>⬅️</Link>
        <span>
          <Link to={`/profile/${userId}`}>{user.name}</Link>
        </span>
      </div>
      <div className="conversationMain">
        <ul className="chat">
          {messages?.map((message) => (
            <li
              className={message.sender_id === me?.id ? "msgme" : "msgthem"}
              key={message.id}
            >
              {message.reply_to && (
                <div className="quote">
                  {messages.find((m) => m.id === message.reply_to)?.text}
                </div>
              )}
              {message.sender_id === me?.id ? (
                <div className="messageText">
                  <button
                    className="textButton"
                    onClick={() =>
                      setSelectedId(
                        selectedId === message.id ? null : message.id,
                      )
                    }
                  >
                    {message.text}
                  </button>
                  <span className="messageTime">
                    {formatTime(message.created_at)}
                  </span>
                </div>
              ) : (
                <div className="messageText">
                  <button
                    className="textButton"
                    onClick={() =>
                      setSelectedId(
                        selectedId === message.id ? null : message.id,
                      )
                    }
                  >
                    {message.text}
                  </button>
                  <span className="messageTime">
                    {formatTime(message.created_at)}
                  </span>
                </div>
              )}
              {selectedId === message.id && (
                <div className="deleteMessage">
                  <button
                    onClick={() => {
                      setReplyTo(message.id);
                      setSelectedId(null);
                    }}
                  >
                    Reply
                  </button>
                  {message.sender_id === me?.id && (
                    <button
                      onClick={() => {
                        deleteMessage.mutate(message.id);
                        new Audio("/deleteSms.mp3").play();
                      }}
                    >
                      Delete
                    </button>
                  )}
                  <button onClick={() => setSelectedId(null)}>Cancel</button>
                </div>
              )}
            </li>
          ))}
          <div ref={bottomRef}></div>
        </ul>
      </div>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const text = messageInput.trim();
          if (!text || !me || !id) return;
          sendMessage.mutate(
            {
              sender_id: me.id,
              reply_to: replyTo,
              receiver_id: userId,
              text: messageInput.trim(),
            },
            {
              onSuccess: () => {
                setMessageInput("");
                setReplyTo(null);
              },
            },
          );
        }}
      >
        {replyTo !== null && (
          <div className="replyingTo">
            <div className="replyClose">
              <p>
                {messageInfo?.sender_id === me?.id
                  ? "You"
                  : `Reply to ${user.name}`}
              </p>
              <button
                type="button"
                id="closeButton"
                onClick={() => setReplyTo(null)}
              >
                ✕
              </button>
            </div>

            <p>{messageInfo?.text}</p>
          </div>
        )}
        <div className="conversationForm">
          <input
            ref={inputRef}
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
          />
          <button className="sendButton" type="submit">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
export default ChatPage;
