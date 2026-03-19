import React from "react";
import Search from "./Search";
import Users from "./Users";
 

function Left() {
  return (
    <div className="w-[30%] bg-slate-950 text-white flex flex-col border-r border-slate-800 z-10 w-full sm:w-[30%]">
      <h1 className="font-bold text-3xl p-5 px-6 text-blue-500 tracking-wider">Chats</h1>
      <Search />
      <div className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">
        <Users />
      </div>
    </div>
  );
}

export default Left;
