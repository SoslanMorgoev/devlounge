import { Link, NavLink, useParams } from "react-router";
import { useProfile } from "../hooks/useProfile";
import { useUserPosts } from "../hooks/postHooks/useUserPosts";
import { useAuthStore } from "../store/authStore";
import { useState } from "react";
import { AccountDraft } from "../components/AccountDraft";
import { Avatar } from "../components/Avatar";

function ProfilePage() {
  const { id } = useParams();
  const userId = id ?? "";
  const me = useAuthStore((state) => state.user);
  const { data: user, isPending, isError } = useProfile(id);
  const [isEditing, setIsEditing] = useState(false);
  const {
    data: userPosts,
    isPending: postsPending,
    isError: postsError,
  } = useUserPosts(userId);
  function handleClose() {
    setIsEditing(false);
  }

  if (isPending || postsPending) return <p>Loading...</p>;
  if (isError)
    return (
      <div>
        <p>User not found</p>
        <Link to={"/"}>Back</Link>
      </div>
    );
  if (postsError)
    return (
      <div>
        <p>User posts not found</p>
        <Link to={"/"}>Back</Link>
      </div>
    );

  return (
    <div className="profile">
      <Avatar user={user} />
      <ul className="profileInfo">
        <li>Name: {user.name}</li>
        <li>category: {user.category}</li>
        <li>status: {user.status}</li>
      </ul>
      {userPosts.length > 0 ? (
        <ul className="profilePosts">
          {userPosts.map((p) => (
            <li key={p.id}>
              <NavLink to={`/posts/${p.id}`}>
                {p.image_url ? (
                  <div>
                    <img src={p.image_url} alt={p.text} />
                    <p>{p.text}</p>
                  </div>
                ) : (
                  <p>{p.text}</p>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      ) : (
        <p>No post yet</p>
      )}
      <div className="userProfileButtons">
        {user.id === me?.id ? (
          <div>
            <button onClick={() => setIsEditing(true)}>Edit</button>
            {isEditing && <AccountDraft profile={user} onClose={handleClose} />}
          </div>
        ) : (
          <Link to={`/chat/${user.id}`}>Send message</Link>
        )}
        <Link to={"/"}>Back</Link>
      </div>
    </div>
  );
}
export default ProfilePage;
