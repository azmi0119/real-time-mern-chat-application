import React from "react";
import useConversation from "../../statemanage/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";

function User({ user }) {
  const { selectedConversation, setSelectedConversation } = useConversation();
  const isSelected = selectedConversation?._id === user._id;
  const { socket, onlineUsers } = useSocketContext();
  const isOnline = onlineUsers.includes(user._id);
  return (
    <div
      className={`hover:bg-slate-800 duration-300 transition-colors mx-2 rounded-xl mb-1 ${
        isSelected ? "bg-slate-800 border-l-4 border-blue-500" : ""
      }`}
      onClick={() => setSelectedConversation(user)}
    >
      <div className="flex items-center space-x-4 px-4 py-3 cursor-pointer">
        <div className={`avatar ${isOnline ? "online" : ""}`}>
          <div className="w-12 rounded-full border-2 border-slate-700 shadow-sm">
             <img src={user.profilePic || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"} alt="user avatar" />
          </div>
        </div>
        <div className="flex flex-col">
          <h1 className="font-semibold text-gray-200">{user.fullname}</h1>
          <span className="text-xs text-gray-400 truncate">{user.email}</span>
        </div>
      </div>
    </div>
  );
}

export default User;
