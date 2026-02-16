import React from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { useSelector } from "react-redux";
import dp from "../assets/dp.jpeg";

function SenderMessage({ file, message }) {
  const isVideo = file?.includes(".mp4");
  const isAudio = file?.includes(".mp3") || file?.includes(".wav");
  let scroll = useRef();
   let {userData} = useSelector(state=>state.user)
useEffect(() => {
  scroll.current?.scrollIntoView({ behavior: "smooth" });
}, [message, file]);

   return (
    <div className="w-full flex justify-end px-2 sm:px-4 mt-2">
    
      <div
        className="
          max-w-[85%]
          sm:max-w-[70%]
          md:max-w-[60%]
          lg:max-w-[55%]
          px-3 sm:px-4 py-2
          bg-[#1797c2] text-white
          text-[14px] sm:text-[15px] md:text-[16px]
          rounded-2xl rounded-tr-sm
          shadow-md break-words leading-relaxed
        "
      >
           
        {/* MEDIA */}
        {file && (
          <div className="mb-1">
            {isVideo ? (
              <video src={file} controls className="w-[160px] rounded-lg" />
            ) : isAudio ? (
              <audio src={file} controls />
            ) : (
              <img src={file} className="w-[160px] rounded-lg" />
            )}
          </div>
        )}

        {/* TEXT */}
        {message && <span>{message}</span>}

        {/* scroll anchor – ALWAYS present */}
        <div ref={scroll} />
      </div>

         <div className="w-[32px] h-[32px]  rounded-full border-2 border-white overflow-hidden">
                    <img
                      src={userData.image || dp}
                      className="w-full h-full object-cover"
                    />
                  </div>
    </div>
  );
}

export default SenderMessage;
