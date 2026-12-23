import type { User } from "../../types";
import { Avatar } from "../Avatar";

function MemberCard({
  user,
  onSelect,
}: {
  user: User;
  onSelect: (user: User) => void;
}) {
  return (
    <>
      <div className="memberCard chat">
        <button className="memberCart" onClick={() => onSelect(user)}>
          <Avatar user={user} />
          <p>{user.name}</p>
          <p>{user.status}</p>
        </button>
      </div>
    </>
  );
}
export default MemberCard;
