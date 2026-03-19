import React, { useState, useRef } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthProvider";
import toast from "react-hot-toast";

function ProfileModal() {
  const [authUser, setAuthUser] = useAuth();
  const [fullname, setFullname] = useState(authUser?.user?.fullname || "");
  const [profilePic, setProfilePic] = useState(authUser?.user?.profilePic || "");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:5002/api/user/update-profile",
        { fullname, profilePic },
        { withCredentials: true }
      );
      
      if (res.data.user) {
        toast.success(res.data.message);
        setAuthUser(res.data);
        localStorage.setItem("ChatApp", JSON.stringify(res.data));
        document.getElementById("profile_modal").close();
      }
    } catch (error) {
      console.log("Error updating profile", error);
      toast.error(error.response?.data?.error || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <dialog id="profile_modal" className="modal">
      <div className="modal-box border border-black p-6 rounded-md">
        <form method="dialog">
          <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
        </form>
        <h3 className="font-bold text-2xl text-blue-600 mb-4">Edit Profile</h3>
        
        <form onSubmit={handleUpdate} className="flex flex-col items-center space-y-4">
          <div className="avatar cursor-pointer" onClick={() => fileInputRef.current?.click()}>
            <div className="w-24 rounded-full border-2 border-slate-600 shadow-md hover:opacity-80 transition-opacity">
              <img src={profilePic || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"} alt="avatar" />
            </div>
          </div>
          <span className="text-sm text-gray-500 cursor-pointer" onClick={() => fileInputRef.current?.click()}>Click to change photo</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleImageChange}
          />

          <label className="input input-bordered flex items-center gap-2 w-full">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4 opacity-70">
              <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12.735 14c.618 0 1.093-.561.872-1.139a6.002 6.002 0 0 0-11.215 0c-.22.578.254 1.139.872 1.139h9.47Z" />
            </svg>
            <input
              type="text"
              className="grow"
              placeholder="Fullname"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              required
            />
          </label>

          <button type="submit" className="text-white bg-blue-600 cursor-pointer w-full rounded-lg py-2 mt-4 hover:bg-blue-700 disabled:bg-blue-300" disabled={loading}>
            {loading ? "Updating..." : "Save Changes"}
          </button>
        </form>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
}

export default ProfileModal;
