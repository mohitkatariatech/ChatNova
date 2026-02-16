import React, { useRef, useState, useEffect } from "react";
import { FaImage, FaMicrophone, FaSmile } from "react-icons/fa";
import { FaArrowLeftLong } from "react-icons/fa6";
import { IoSend } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../redux/userSlice";
import EmojiPicker from "emoji-picker-react";
import axios from "axios";
import { serverUrl } from "../main";
import dp from "../assets/dp.jpeg";
import logo from "../assets/chat.png";
import { setMessages } from "../redux/messageSlice";
import SenderMessage from "../components/SenderMessage";
import ReceiverMessage from "../components/ReceiverMessage";

function MessageArea() {
  const { selectedUser, userData, socket, onlineUsers } = useSelector(
    (state) => state.user
  );
  const { messages } = useSelector((state) => state.message);
  const dispatch = useDispatch();

  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [showEmoji, setShowEmoji] = useState(false);

  const fileRef = useRef();
  const audioRef = useRef();

  // ===== CHECK ONLINE =====
  const isOnline = (id) => onlineUsers?.includes(String(id));

  // ===== SOCKET LISTENER =====
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (mess) => {
      dispatch(setMessages((prev) => [...prev, mess]));
    };

    socket.on("newMessage", handleNewMessage);

    return () => socket.off("newMessage", handleNewMessage);
  }, [socket, dispatch]);

  // ===== FILE PICK =====
  const handleFile = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  // ===== SEND MESSAGE =====
  const handleSendMessage = async () => {
    if (!message && !file) return;

    try {
      const formData = new FormData();
      formData.append("message", message);

      if (file) formData.append("media", file);

      const res = await axios.post(
        `${serverUrl}/api/message/send/${selectedUser._id}`,
        formData,
        { withCredentials: true }
      );

      dispatch(setMessages([...messages, res.data]));

      setMessage("");
      setFile(null);
      setPreview(null);
    } catch (err) {
      console.log("send message error", err);
    }
  };

  return (
    <div
      className={`
        w-full lg:w-[70%] h-[100dvh]
        flex flex-col bg-slate-200 border-l
        ${selectedUser ? "flex" : "hidden lg:flex"}
      `}
    >
      {/* HEADER */}
      {selectedUser && (
        <div className="h-[90px] bg-[#018ab8] rounded-b-[25px] flex items-center px-5 gap-4 shrink-0">
          <div
            className="w-[42px] h-[42px] bg-white rounded-full flex items-center justify-center cursor-pointer"
            onClick={() => dispatch(setSelectedUser(null))}
          >
            <FaArrowLeftLong />
          </div>

          <div className="w-[52px] h-[52px] rounded-full border-2 border-white overflow-hidden">
            <img
              src={selectedUser?.image || dp}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>

          {/* NAME + ONLINE STATUS */}
          <div className="flex flex-col">
            <h1 className="text-white font-semibold">
              {selectedUser?.name}
            </h1>

            <span
              className={`text-xs font-medium ${
                isOnline(selectedUser?._id)
                  ? "text-green-300"
                  : "text-gray-200"
              }`}
            >
              {isOnline(selectedUser?._id) ? "Online" : "Offline"}
            </span>
          </div>
        </div>
      )}

      {/* EMPTY STATE */}
      {!selectedUser && (
        <div className="flex-1 flex items-center justify-center flex-col">
          <img src={logo} className="w-24" alt="" />
          <h1 className="text-2xl font-bold mt-3">ChatNova</h1>
        </div>
      )}

      {/* MESSAGES */}
      {selectedUser && (
        <div className="flex-1 overflow-y-auto hide-scrollbar px-3 py-3">
          {messages?.map((mess) =>
            mess.sender === userData._id ? (
              <SenderMessage
                key={mess._id}
                file={mess.media}
                message={mess.text}
              />
            ) : (
              <ReceiverMessage
                key={mess._id}
                file={mess.media}
                message={mess.text}
              />
            )
          )}
        </div>
      )}

      {/* INPUT AREA */}
      {selectedUser && (
        <div className="relative shrink-0">
          {showEmoji && (
            <div className="absolute bottom-[85px] left-4 z-50">
              <EmojiPicker
                onEmojiClick={(e) => {
                  setMessage((p) => p + e.emoji);
                  setShowEmoji(false);
                }}
              />
            </div>
          )}

          {/* PREVIEW */}
          {preview && (
            <div className="absolute bottom-[90px] left-5">
              {file.type.startsWith("video") ? (
                <video
                  src={preview}
                  controls
                  className="w-[120px] rounded-lg"
                />
              ) : (
                <img src={preview} className="w-[120px] rounded-lg" alt="" />
              )}
            </div>
          )}

          <div className="h-[75px] bg-white border-t flex items-center gap-3 px-3">
            <button
              onClick={() => setShowEmoji((p) => !p)}
              className="w-[42px] h-[42px] rounded-full bg-gray-100 flex items-center justify-center"
            >
              <FaSmile />
            </button>

            <button
              onClick={() => fileRef.current.click()}
              className="w-[42px] h-[42px] rounded-full bg-gray-100 flex items-center justify-center"
            >
              <FaImage />
            </button>

            <button
              onClick={() => audioRef.current.click()}
              className="w-[42px] h-[42px] rounded-full bg-gray-100 flex items-center justify-center"
            >
              <FaMicrophone />
            </button>

            <input
              ref={fileRef}
              type="file"
              hidden
              accept="image/*,video/*"
              onChange={handleFile}
            />

            <input
              ref={audioRef}
              type="file"
              hidden
              accept="audio/*"
              onChange={handleFile}
            />

            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 h-[42px] px-4 rounded-full border outline-none"
            />

            <button
              onClick={handleSendMessage}
              className="w-[45px] h-[45px] rounded-full bg-[#018ab8] text-white flex items-center justify-center"
            >
              <IoSend />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MessageArea;
