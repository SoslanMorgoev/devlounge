import { NavLink, useNavigate } from "react-router";
import type { Post } from "../types";
import { useDeletePost } from "../hooks/useDeletePost";
import { useState } from "react";
import { useAuthStore } from "../store/authStore";

export function PostCard({ post }: { post: Post }) {
  const deletePost = useDeletePost();
  const navigate = useNavigate();
  const me = useAuthStore((state) => state.user);
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <NavLink to={`/profile/${post.user_id}`}>{post.profiles.name}</NavLink>
      <NavLink to={`/posts/${post.id}`}>
        <p>{post.text}</p>
        <p>
          {new Date(post.created_at).toLocaleString("en-US", {
            dateStyle: "medium",
            timeStyle: "short",
          })}
        </p>
      </NavLink>
      {post.user_id === me?.id && (
        <button onClick={() => setIsOpen((p) => !p)}>x</button>
      )}
      {isOpen && (
        <div>
          <button
            onClick={() =>
              deletePost.mutate(post.id, {
                onSuccess: () => {
                  navigate("/posts");
                },
              })
            }
          >
            Delete
          </button>
          <button onClick={() => setIsOpen(false)}>Cancel</button>
        </div>
      )}
    </div>
  );
}
