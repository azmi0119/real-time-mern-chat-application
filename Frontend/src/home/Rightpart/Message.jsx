import React from "react";

function Message({ message }) {
  const authUser = JSON.parse(localStorage.getItem("ChatApp"));
  const itsMe = message.senderId === authUser.user._id;

  const chatName = itsMe ? " chat-end" : "chat-start";
  const chatBubbleClass = itsMe ? "chat-bubble-info shadow-md" : "bg-slate-800 text-gray-200 border border-slate-700 shadow-sm";

  const createdAt = new Date(message.createdAt);
  const formattedTime = createdAt.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  return (
    <div>
      <div className="p-1">
        <div className={`chat ${chatName} mb-1`}>
          <div className={`chat-bubble ${chatBubbleClass} ${message.messageType === 'image' ? 'p-1' : 'px-5 py-2.5 text-sm'}`}>
            {message.messageType === "image" && message.attachment && (
              <img src={message.attachment} alt="attachment" className="rounded-xl w-64 md:w-80 object-cover mb-1 border border-slate-600" />
            )}
            
            {message.messageType === "location" && message.location && (
              <a href={`https://www.google.com/maps/search/?api=1&query=${message.location.lat},${message.location.lng}`} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-blue-300 hover:text-blue-100 font-semibold mb-1">
                <span>📍 View Location on Map</span>
              </a>
            )}
            
            {message.messageType === "contact" && message.contact && (
              <div className="flex items-center space-x-3 bg-opacity-30 bg-black p-3 rounded-xl mb-1 min-w-[200px] border border-slate-600">
                <div className="avatar">
                  <div className="w-10 rounded-full border border-slate-500">
                    <img src={message.contact.profilePic || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"} alt="contact" />
                  </div>
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-semibold text-sm leading-tight text-gray-100">{message.contact.fullname}</span>
                  <span className="text-xs text-gray-300 truncate w-32">{message.contact.email}</span>
                </div>
              </div>
            )}
            
            {(message.message && message.message.trim() !== "") && (
              <div className={message.messageType !== 'text' ? 'text-xs text-gray-300 italic pt-1' : ''}>
                {message.message}
              </div>
            )}
          </div>
          <div className="chat-footer opacity-70 text-xs mt-1 text-gray-400">{formattedTime}</div>
        </div>
      </div>
    </div>
  );
}

export default Message;
