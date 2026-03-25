import type { User } from "../types";

interface ActiveUsersProps {
  users: User[];
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

const colors = [
  "bg-blue-500",
  "bg-green-500",
  "bg-purple-500",
  "bg-orange-500",
  "bg-pink-500",
];

function ActiveUsers({ users }: ActiveUsersProps) {
  const displayUsers = users.slice(0, 5);
  const remaining = users.length - 5;

  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-2">
        {displayUsers.map((user, index) => (
          <div
            key={user.id}
            className={`w-8 h-8 rounded-full ${colors[index % colors.length]} flex items-center justify-center text-white text-xs font-medium border-2 border-white`}
            title={user.name}
          >
            {getInitials(user.name)}
          </div>
        ))}
        {remaining > 0 && (
          <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 text-xs font-medium border-2 border-white">
            +{remaining}
          </div>
        )}
      </div>
      <span className="text-sm text-gray-600">
        {users.length} {users.length === 1 ? "person" : "people"} viewing this
        board
      </span>
    </div>
  );
}

export default ActiveUsers;
