import { useParams } from "react-router";
import { PostCard } from "../../components/PostCard";
import { usePost } from "../../hooks/postHooks/usePost";
import { CommentsList } from "../../components/CommentsList";

export function PostPage() {
  const { postId } = useParams();
  const Id = postId ?? "";
  const { data: post, isPending, isError } = usePost(Id);

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Ops, something went wrong!</p>;
  return (
    <div>
      <PostCard post={post} postId={Id} />
      <CommentsList postId={Id} />
    </div>
  );
}
