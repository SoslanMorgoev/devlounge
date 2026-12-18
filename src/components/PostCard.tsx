import { NavLink, useNavigate } from "react-router";
import type { Post } from "../types";
import { useDeletePost } from "../hooks/postHooks/useDeletePost";
import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useComments } from "../hooks/commentHooks/useComments";

export function PostCard({ post, postId }: { post: Post; postId: string }) {
  const deletePost = useDeletePost();
  const navigate = useNavigate();
  const { data: comment } = useComments(postId);
  const me = useAuthStore((state) => state.user);
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="postCard">
      <div className="postHead">
        <NavLink to={`/profile/${post.user_id}`}>{post.profiles.name}</NavLink>
        {post.user_id === me?.id && (
          <button className="postMenu" onClick={() => setIsOpen((p) => !p)}>
            x
          </button>
        )}
      </div>
      {isOpen && (
        <div className="postConfirm">
          <span>Delete this post?</span>
          <button
            id="deleteButton"
            onClick={() =>
              deletePost.mutate(post, {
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
      <NavLink to={`/posts/${post.id}`} className="postBody">
        {post.image_url && (
          <img className="photo" src={post.image_url} alt={post.text} />
        )}
        <span className="postComments">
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
            <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z" />
          </svg>
          {comment?.length ?? 0}
        </span>
        <p className="postText">{post.text}</p>
        <span className="postTime">
          {new Date(post.created_at).toLocaleString("en-US", {
            dateStyle: "medium",
            timeStyle: "short",
          })}
        </span>
      </NavLink>
    </div>
  );
}
