import { NavLink } from "react-router";
import type { Post } from "../types";

export function PostCard({ post }: { post: Post }) {
  return (
    <div>
      <NavLink to={`/profile/${post.user_id}`}>{post.profiles.name}</NavLink>
      <p>{post.text}</p>
      <p>
        {new Date(post.created_at).toLocaleString("en-US", {
          dateStyle: "medium",
          timeStyle: "short",
        })}
      </p>
    </div>
  );
}
