import React, { useRef, useState } from 'react'
import dp from '../assets/dp.jpeg'
import { RiCameraAiLine } from "react-icons/ri";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { FaArrowLeftLong } from "react-icons/fa6";
import axios from 'axios';
import { serverUrl } from '../main';
import { setUserData } from '../redux/userSlice';
function Profile() {
    const { userData } = useSelector(state => state.user);
    const navigate = useNavigate();
  const dispatch = useDispatch()
  const [saving,setSaving] = useState(false)
    const [name,setName] = useState(userData.name || "")
    const [frontendImage , setFrontendImage] = useState(userData.image || dp)
    let [backendImage , setBackendImage] = useState(null)

    let image =useRef();

    const handleImage = (e)=>{
        let file  = e.target.files[0]
        setBackendImage(file)
        setFrontendImage(URL.createObjectURL(file))
    }

 const handleProfile=async(e)=>{
    setSaving(true);
   e.preventDefault();
   try {
     let formData = new FormData()
     formData.append("name",name)
     if(backendImage){
        formData.append("image", backendImage)
     } 

     let result = await axios.post(`${serverUrl}/api/user/profile`,formData ,  {withCredentials:true})
     setSaving(false);
     dispatch(setUserData(result.data))
     navigate("/")
    } catch (error) {
    console.log(error)
    setSaving(false)
   }
 
 


 }
    return (
        <div className='w-full min-h-screen bg-[#9aa7b8] flex flex-col items-center justify-center gap-8 px-4'>
            <div
                onClick={() => navigate('/')}
                className='
                 fixed top-4 left-4
                 w-[46px] h-[46px]
                 bg-white
                 rounded-full
                 flex items-center justify-center
                 shadow-md
                 cursor-pointer
                 hover:scale-110
                 active:scale-95
                 transition
                 z-50
               '
            >
                <FaArrowLeftLong className='text-[20px] text-gray-700' />
            </div>
            {/* DP */}
            <div className='relative' onClick={()=>image.current.click()}>
                <div
                    className='
            w-[140px] h-[140px]
            sm:w-[160px] sm:h-[160px]
            md:w-[180px] md:h-[180px]
            rounded-full border-[3px] border-[#25c7ff]
            overflow-hidden shadow-xl bg-white flex justify-center items-center
          '
                >
                    <img
                        src={frontendImage}
                        alt="profile"
                        className='w-full h-full object-cover rounded-full'
                    />
                </div>

                <div
                    className='
            absolute bottom-1 right-1
            sm:bottom-2 sm:right-2
            w-[36px] h-[36px]
            sm:w-[40px] sm:h-[40px]
            bg-[#25c7ff] rounded-full
            flex items-center justify-center
            cursor-pointer shadow-lg
            hover:scale-110 transition-all
          '
                >
                    <RiCameraAiLine className='text-white text-[18px] sm:text-[20px]' />
                </div>
            </div>

            {/* FORM CARD */}
            <form
                className='
          w-full max-w-[360px]
          sm:max-w-[380px]
          bg-white/90 backdrop-blur-md
          px-5 sm:px-7
          py-6 sm:py-8
          rounded-2xl shadow-2xl
          flex flex-col gap-4 sm:gap-5
        ' 
        onSubmit={handleProfile}
            >
                <input type="file" accept='image/*' ref={image} hidden onChange={handleImage} />

                <input
                    type="text"
                    placeholder='Enter your name'
                    className='
            w-full h-[48px] sm:h-[52px]
            px-4 rounded-xl
            border border-gray-300
            text-gray-700 text-[15px] sm:text-[16px]
            focus:outline-none
            focus:border-[#25c7ff]
            focus:ring-2 focus:ring-[#25c7ff]/40
            transition
          ' 
          onChange={(e)=>setName(e.target.value)} value={name}
                />

                <input
                    type="text"
                    readOnly
                    placeholder='Username'
                    className='
            w-full h-[48px] sm:h-[52px]
            px-4 rounded-xl
            bg-gray-100 border border-gray-200
            text-gray-400 text-[15px] sm:text-[16px]
            focus:outline-none
            focus:border-[#25c7ff]
            focus:ring-2 focus:ring-[#25c7ff]/40
            transition' value={userData?.userName}
                />

                <input
                    type="email"
                    readOnly
                    placeholder='Email'
                    className='
            w-full h-[48px] sm:h-[52px]
            px-4 rounded-xl
            bg-gray-100 border border-gray-200
            text-gray-400 text-[15px] sm:text-[16px]
          focus:outline-none
            focus:border-[#25c7ff]
            focus:ring-2 focus:ring-[#25c7ff]/40
            transition ' value={userData?.email}
                />

                <button
                    className='
            mt-2 w-full
            h-[48px] sm:h-[52px]
            bg-[#25c7ff]
            text-white text-[16px] sm:text-[17px]
            font-semibold rounded-xl
            hover:bg-[#1bb8ee]
            transition-all active:scale-95
            shadow-lg
          '
          disabled={saving}
                >
                    {saving?"saving...":"Save Profile"}
                </button>

            </form>

        </div>
    )
}

export default Profile
