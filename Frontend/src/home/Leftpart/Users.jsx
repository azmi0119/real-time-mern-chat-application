import React from "react";
import User from "./User";
import useGetAllUsers from "../../context/useGetAllUsers";

function Users() {
  const [allUsers, loading] = useGetAllUsers();
  console.log(allUsers);
  return (
    <div>
      <h1 className="px-6 py-2 text-gray-400 font-semibold text-sm uppercase tracking-wider mt-2 mb-2">
        Messages
      </h1>
      <div
        className="py-2 flex-1 overflow-y-auto no-scrollbar"
        style={{ maxHeight: "calc(84vh - 10vh)" }}
      >
        {allUsers.map((user, index) => (
          <User key={index} user={user} />
        ))}
      </div>
    </div>
  );
}

export default Users;
