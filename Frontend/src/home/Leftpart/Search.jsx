import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import useGetAllUsers from "../../context/useGetAllUsers";
import useConversation from "../../statemanage/useConversation";
import toast from "react-hot-toast";
function Search() {
  const [search, setSearch] = useState("");
  const [allUsers] = useGetAllUsers();
  const { setSelectedConversation } = useConversation();
  console.log(allUsers);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!search) return;
    const conversation = allUsers.find((user) =>
      user.fullname?.toLowerCase().includes(search.toLowerCase())
    );
    if (conversation) {
      setSelectedConversation(conversation);
      setSearch("");
    } else {
      toast.error("User not found");
    }
  };
  return (
    <div className="px-6 py-2">
      <form onSubmit={handleSubmit}>
        <div className="flex space-x-3 items-center">
          <label className="border border-slate-700 bg-slate-800 flex items-center gap-2 w-full p-3 rounded-xl focus-within:ring-2 focus-within:ring-blue-500 transition-all shadow-inner">
            <input
              type="text"
              className="grow outline-none bg-transparent text-sm text-gray-200 placeholder-gray-500"
              placeholder="Search contacts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <button className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl shadow-lg transition-transform active:scale-95 flex items-center justify-center h-full">
            <FaSearch className="text-xl" />
          </button>
        </div>
      </form>
    </div>
  );
}

export default Search;
