import type { User } from "../../types";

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
          <h3 className="avatar">{user.name[0].toUpperCase()}</h3>
          <p>{user.name}</p>
          <p>{user.status}</p>
        </button>
      </div>
    </>
  );
}
export default MemberCard;
