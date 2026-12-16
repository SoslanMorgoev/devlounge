import { useState } from "react";
import { PostCard } from "../components/PostCard";
import { usePosts } from "../hooks/usePosts";
import { useCreatePost } from "../hooks/useCreatePost";

export function PostsPage() {
  const { data: posts, isPending, isError } = usePosts();
  const [isOpen, setIsOpen] = useState(false);
  const addPost = useCreatePost();
  const [postText, setPostText] = useState("");
  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Ops,something went wrong</p>;
  return (
    <article>
      <button className="addPost" onClick={() => setIsOpen((p) => !p)}>
        +
      </button>
      {isOpen && (
        <div className="overlay">
          <div className="popUp">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!postText.trim()) return;
                addPost.mutate(
                  { text: postText },
                  {
                    onSuccess: () => {
                      setPostText("");
                      setIsOpen(false);
                    },
                  },
                );
              }}
            >
              <input
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
              />
              <button type="submit">Post it</button>
            </form>
          </div>
        </div>
      )}
      {posts.length > 0 ? (
        <ul>
          {posts.map((p) => (
            <li key={p.id}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      ) : (
        <p>No posts yet</p>
      )}
    </article>
  );
}
