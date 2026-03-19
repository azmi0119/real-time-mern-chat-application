import React from "react";
import useConversation from "../../statemanage/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";
import { CiMenuFries } from "react-icons/ci";

function Chatuser() {
  const { selectedConversation } = useConversation();
  const { onlineUsers } = useSocketContext();
  const getOnlineUsersStatus = (userId) => {
    return onlineUsers.includes(userId) ? "Online" : "Offline";
  };

  return (
    <div className="px-6 py-4 flex items-center space-x-4 bg-slate-900 border-b border-slate-800 shrink-0">
      <div className={`avatar ${getOnlineUsersStatus(selectedConversation._id) === "Online" ? "online" : ""}`}>
        <div className="w-12 rounded-full border-2 border-slate-700 shadow-sm">
          <img src={selectedConversation.profilePic || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"} alt="avatar" />
        </div>
      </div>
      <div className="flex flex-col">
        <h1 className="text-lg font-bold text-gray-100">{selectedConversation.fullname}</h1>
        <span className={`text-sm ${getOnlineUsersStatus(selectedConversation._id) === "Online" ? "text-blue-500" : "text-gray-500"}`}>
          {getOnlineUsersStatus(selectedConversation._id)}
        </span>
      </div>
    </div>
  );
}

export default Chatuser;
