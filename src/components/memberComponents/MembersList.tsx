import type { User, SelectedUser } from "../../types";
import MemberCard from "./MemberCard";
import MemberProfile from "./MemberProfile";

function MembersList({
  members,
  selectedUser,
  onSelect,
}: {
  members: User[];
  selectedUser: SelectedUser;
  onSelect: (user: SelectedUser) => void;
}) {
  return (
    <>
      <ul className="membersList">
        {members.map((user) => (
          <li key={user.id}>
            <MemberCard user={user} onSelect={onSelect} />
          </li>
        ))}
      </ul>
      {!members.length && <p>User not found!</p>}
      {selectedUser && (
        <MemberProfile user={selectedUser} onClose={() => onSelect(null)} />
      )}
    </>
  );
}
export default MembersList;
