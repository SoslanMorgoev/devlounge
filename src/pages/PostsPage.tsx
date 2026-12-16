import { PostCard } from "../components/PostCard";
import { usePosts } from "../hooks/usePosts";

export function PostsPage() {
  const { data: posts, isPending, isError } = usePosts();

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Ops,something went wrong</p>;
  return (
    <article>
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
