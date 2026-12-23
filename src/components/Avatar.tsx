import type { User } from "../types";

export function Avatar({ user }: { user: User }) {
  return user.avatar_url ? (
    <img className="avatar" src={user.avatar_url} alt={user.name} />
  ) : (
    <div className="avatar">{user.name[0].toUpperCase()}</div>
  );
}
