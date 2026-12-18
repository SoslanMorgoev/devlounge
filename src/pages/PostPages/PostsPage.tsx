import { useState } from "react";
import { PostCard } from "../../components/PostCard";
import { usePosts } from "../../hooks/postHooks/usePosts";
import { useCreatePost } from "../../hooks/postHooks/useCreatePost";

export function PostsPage() {
  const { data: posts, isPending, isError } = usePosts();
  const [isOpen, setIsOpen] = useState(false);
  const addPost = useCreatePost();
  const [postText, setPostText] = useState("");
  const [file, setFile] = useState<File | null>(null);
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
              className="newPostForm"
              onSubmit={(e) => {
                e.preventDefault();
                if (!postText.trim() || !file) return;
                addPost.mutate(
                  { text: postText.trim(), file },
                  {
                    onSuccess: () => {
                      setPostText("");
                      setIsOpen(false);
                      setFile(null);
                    },
                  },
                );
              }}
            >
              <input
                className="inputFile"
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
              <input
                value={postText}
                placeholder="Add your description..."
                onChange={(e) => setPostText(e.target.value)}
              />
              <button type="submit">Post it</button>
              <button type="button" onClick={() => setIsOpen(false)}>
                x
              </button>
            </form>
          </div>
        </div>
      )}
      {posts.length > 0 ? (
        <ul className="postList">
          {posts.map((p) => (
            <li key={p.id}>
              <PostCard post={p} postId={p.id} />
            </li>
          ))}
        </ul>
      ) : (
        <p>No posts yet</p>
      )}
    </article>
  );
}
