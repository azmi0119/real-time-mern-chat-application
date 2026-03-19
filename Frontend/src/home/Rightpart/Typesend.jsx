import React, { useState, useRef } from "react";
import { IoSend } from "react-icons/io5";
import { FaPlus, FaImage, FaMapMarkerAlt, FaUser } from "react-icons/fa";
import useSendMessage from "../../context/useSendMessage.js";
import toast from "react-hot-toast";
import useGetAllUsers from "../../context/useGetAllUsers.jsx";

function Typesend() {
  const [message, setMessage] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const { loading, sendMessages } = useSendMessage();
  const fileInputRef = useRef();
  const [allUsers] = useGetAllUsers();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    await sendMessages({ message, messageType: "text" });
    setMessage("");
  };

  const handleImageSend = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        await sendMessages({ message: "Shared a photo", messageType: "image", attachment: reader.result });
      };
      reader.readAsDataURL(file);
      setShowMenu(false);
    }
  };

  const handleLocationSend = () => {
    setShowMenu(false);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        await sendMessages({ message: "Shared a location", messageType: "location", location: { lat: latitude, lng: longitude } });
      }, (error) => {
        toast.error("Failed to get location. Please allow location access.");
      });
    } else {
      toast.error("Geolocation is not supported by this browser.");
    }
  };

  const handleContactSend = async (user) => {
    document.getElementById('contact_share_modal').close();
    await sendMessages({
      message: "Shared a contact",
      messageType: "contact",
      contact: {
        fullname: user.fullname,
        email: user.email,
        profilePic: user.profilePic
      }
    });
  };

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="p-4 bg-slate-900 border-t border-slate-800 shrink-0">
        <div className="flex space-x-3 items-center">
          <div className="relative">
            <button 
              type="button"
              onClick={() => setShowMenu(!showMenu)}
              className="p-3 text-gray-400 hover:text-gray-200 transition-colors bg-slate-800 rounded-full shadow-sm border border-slate-700"
            >
              <FaPlus className="text-xl" />
            </button>
            {showMenu && (
              <div className="absolute bottom-14 left-0 bg-slate-800 border border-slate-700 rounded-lg shadow-xl p-2 flex flex-col space-y-2 w-48 z-50">
                <button type="button" onClick={() => fileInputRef.current.click()} className="flex items-center space-x-3 p-2 hover:bg-slate-700 rounded-md text-gray-200 text-sm transition-colors cursor-pointer">
                  <FaImage className="text-blue-500 text-lg" /> <span>Photo</span>
                </button>
                <button type="button" onClick={handleLocationSend} className="flex items-center space-x-3 p-2 hover:bg-slate-700 rounded-md text-gray-200 text-sm transition-colors cursor-pointer">
                  <FaMapMarkerAlt className="text-green-500 text-lg" /> <span>Location</span>
                </button>
                <button type="button" onClick={() => { setShowMenu(false); document.getElementById('contact_share_modal').showModal(); }} className="flex items-center space-x-3 p-2 hover:bg-slate-700 rounded-md text-gray-200 text-sm transition-colors cursor-pointer">
                  <FaUser className="text-purple-500 text-lg" /> <span>Contact</span>
                </button>
              </div>
            )}
          </div>
          <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleImageSend} />
          
          <div className="flex-grow relative">
            <input
              type="text"
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full py-3 px-5 rounded-full outline-none bg-slate-800 text-gray-200 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm shadow-inner"
            />
          </div>
          <button type="submit" disabled={!message.trim() && loading} className="bg-blue-600 hover:bg-blue-700 p-3 rounded-full text-white shadow-lg transition-transform active:scale-95 flex items-center justify-center disabled:opacity-50 cursor-pointer">
            <IoSend className="text-xl" />
          </button>
        </div>
      </form>

      <dialog id="contact_share_modal" className="modal">
        <div className="modal-box bg-slate-800 text-gray-200 border border-slate-700">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>
          <h3 className="font-bold text-lg mb-4 text-gray-100">Select Contact to Share</h3>
          <div className="flex flex-col space-y-2 max-h-60 overflow-y-auto no-scrollbar">
            {allUsers && allUsers.map((user) => (
              <div key={user._id} onClick={() => handleContactSend(user)} className="flex items-center space-x-4 p-3 hover:bg-slate-700 rounded-xl cursor-pointer transition-colors border border-transparent hover:border-slate-600">
                <div className="avatar">
                  <div className="w-12 rounded-full border border-slate-600">
                    <img src={user.profilePic || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"} alt="avatar" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-sm text-gray-200">{user.fullname}</span>
                  <span className="text-xs text-gray-400">{user.email}</span>
                </div>
              </div>
            ))}
            {(!allUsers || allUsers.length === 0) && (
              <p className="text-sm border border-slate-700 p-4 text-center rounded-lg text-gray-400">No contacts available to share.</p>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}

export default Typesend;
