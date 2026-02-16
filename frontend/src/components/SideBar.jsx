import React, { useState, useEffect } from "react";
import logo from "../assets/chat.png";
import dp from "../assets/dp.jpeg";
import { useDispatch, useSelector } from "react-redux";
import { FcSearch } from "react-icons/fc";
import { ImCross } from "react-icons/im";
import { BiLogOutCircle } from "react-icons/bi";
import axios from "axios";
import { serverUrl } from "../main";
import {
  setotherUsers,
  setSearchData,
  setSelectedUser,
  setUserData,
} from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

function SideBar() {
  const { userData, otherUsers, selectedUser, onlineUsers, searchData } =
    useSelector((state) => state.user);

  const [input, setInput] = useState("");
  const [search, setSearch] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isOnline = (id) => onlineUsers?.includes(String(id));

  const handleLogout = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });

      dispatch(setUserData(null));
      dispatch(setotherUsers(null));
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = async (value) => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/user/search?query=${value}`,
        { withCredentials: true }
      );
      dispatch(setSearchData(result.data));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (input.trim()) handleSearch(input);
  }, [input]);

  return (
    <div
      className={`
        w-full lg:w-[30%] h-[100dvh]
        bg-slate-200 flex flex-col overflow-hidden
        ${selectedUser ? "hidden lg:flex" : "flex"}
      `}
    >
      {/* ================= HEADER ================= */}
      <div className="relative w-full h-[280px] bg-[#0aaee4] rounded-b-[30%] shadow-2xl px-6 pt-6">

        {/* Logout */}
        <div
          className="absolute top-6 right-6 z-20 cursor-pointer"
          onClick={handleLogout}
        >
          <div className="w-[45px] h-[45px] rounded-full bg-[#0aaee4] flex items-center justify-center border border-white/40 shadow-lg hover:scale-110 hover:bg-white hover:text-black transition">
            <BiLogOutCircle className="w-6 h-6" />
          </div>
        </div>

        {/* Logo */}
        <div className="flex items-center gap-3 mt-6">
          <img src={logo} alt="logo" className="w-9 h-9" />
          <h1 className="text-white font-bold text-lg">ChatNova</h1>
        </div>

        {/* Greeting */}
        <div className="mt-6 flex items-center justify-between">
          <h1 className="text-gray-800 font-extrabold text-[22px] italic">
            Hii, {userData?.name}
          </h1>

          <div
            className="w-[70px] h-[70px] rounded-full border-[3px] border-white overflow-hidden bg-white hover:scale-110 transition cursor-pointer"
            onClick={() => navigate("/profile")}
          >
            <img
              src={userData?.image || dp}
              alt="profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* SEARCH AREA */}
        <div className="px-12 mt-12 relative">

          {/* input */}
          {search && (
            <div className="w-full h-[55px] bg-white rounded-xl shadow-xl flex items-center px-4 gap-3">
              <FcSearch className="w-5 h-5 opacity-70" />

              <input
                type="text"
                placeholder="Search users..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full h-full outline-none border-0 text-sm bg-transparent"
              />

              <ImCross
                className="w-4 h-4 cursor-pointer opacity-70"
                onClick={() => {
                  setSearch(false);
                  setInput("");
                }}
              />
            </div>
          )}

          {/* floating results */}
          {search && input && (
            <div className="absolute top-[65px] left-0 w-full max-h-[220px] bg-white rounded-xl shadow-2xl overflow-y-auto p-2 space-y-2 z-50">
              {searchData?.length === 0 && (
                <p className="text-center text-gray-400 text-sm py-2">
                  No user found
                </p>
              )}

              {searchData?.map((user) => (
                <div
                  key={user._id}
                  onClick={() => {
                    dispatch(setSelectedUser(user));
                    setSearch(false);
                    setInput("");
                  }}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-100 cursor-pointer transition"
                >
                  <div className="w-[38px] h-[38px] rounded-full overflow-hidden border">
                    <img
                      src={user.image || dp}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex flex-col">
                    <h1 className="text-sm font-medium">
                      {user.name || user.userName}
                    </h1>
                    <p className="text-xs text-gray-400">Tap to chat</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SEARCH BUTTON FIXED POSITION */}
          {!search && (
            <div
              onClick={() => setSearch(true)}
              className="absolute bottom-[-25px] left-6 w-[50px] h-[50px] rounded-full bg-white flex items-center justify-center shadow-xl border cursor-pointer hover:scale-105 transition"
            >
              <FcSearch className="w-5 h-5" />
            </div>
          )}
        </div>
      </div>

      {/* ================= ONLINE USERS ================= */}
      <div className="mt-12 px-6 flex items-center gap-4 pb-3">
        {otherUsers?.map(
          (user) =>
            isOnline(user._id) && (
              <div
                key={user._id}
                className="relative"
                onClick={() => dispatch(setSelectedUser(user))}
              >
                <div className="min-w-[55px] h-[55px] rounded-full border-[3px] border-white bg-white overflow-hidden shadow-md hover:scale-110 transition cursor-pointer">
                  <img
                    src={user.image || dp}
                    alt="user"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
              </div>
            )
        )}
      </div>

      {/* ================= CHAT LIST ================= */}
      <div className="w-full h-[60vh] overflow-y-auto hide-scrollbar mt-2 px-4 pb-6 space-y-3">
        {otherUsers?.map((user) => (
          <div
            key={user._id}
            className="w-full flex items-center gap-4 p-3 rounded-xl cursor-pointer hover:bg-white transition"
            onClick={() => dispatch(setSelectedUser(user))}
          >
            <div className="relative shrink-0">
              <div className="w-[55px] h-[55px] rounded-full overflow-hidden border-2 border-white shadow">
                <img
                  src={user.image || dp}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>

              {isOnline(user._id) && (
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full" />
              )}
            </div>

            <div className="flex flex-col">
              <h1 className="font-semibold text-gray-800 text-[17px]">
                {user.name || user.userName}
              </h1>
              <p className="text-sm text-gray-500">
                {isOnline(user._id)
                  ? "Online"
                  : "Tap to start chatting"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SideBar;
