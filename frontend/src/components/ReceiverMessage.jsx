import React from "react";
import { useRef } from "react";
import { useEffect } from "react";
import dp from "../assets/dp.jpeg";
import { useSelector } from "react-redux";


function ReceiverMessage({ file, message }) {
  const isVideo = file?.includes(".mp4");
  const isAudio = file?.includes(".mp3") || file?.includes(".wav");
  const scroll = useRef();
   let {userData} = useSelector(state=>state.user)

  useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" });
  }, [message, file]);

  return (
    <div className="w-full flex justify-start px-2 sm:px-4 mt-2">
       <div className="w-[32px] h-[32px] rounded-full border-2 border-white overflow-hidden">
                             <img
                               src={userData.image || dp}
                               className="w-full h-full object-cover"
                             />
                           </div>
      <div className="max-w-[85%] sm:max-w-[70%] md:max-w-[60%] lg:max-w-[55%] px-3 sm:px-4 py-2 bg-white text-gray-800 text-[14px] sm:text-[15px] md:text-[16px] rounded-2xl rounded-tl-sm shadow-md break-words leading-relaxed">
        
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

        {message && <span>{message}</span>}

        
      </div>
    </div>
  );
}


export default ReceiverMessage;
