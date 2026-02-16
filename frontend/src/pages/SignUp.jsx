import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import { serverUrl } from '../main';
import axios from "axios"
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from '../redux/userSlice';

function SignUp(props) {
    const navigate = useNavigate()
    const [show, setShow] = useState(false);
const [loading, setLoading] = useState(false);
    const [error,setError] = useState("")
   
   

    let[userName,setUserName] = useState("");
    let[email,setEmail]= useState("");
    let[password,setPassword] = useState("")
    const dispatch = useDispatch();
  
    const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true); // 👈 start loading

    try {
        let result = await axios.post(
            `${serverUrl}/api/auth/signup`,
            { userName, email, password },
            { withCredentials: true }
        );
        dispatch(setUserData(result.data));
        navigate("/profile")
        setEmail("");
        setPassword("");
        setUserName("");
        setError("")
    } catch (error) {
        console.log(error);
            setError(error?.response.data.message)

    } finally {
        setLoading(false); // 👈 stop loading (always)
    }
};

    return (
        <div className='w-full h-[100vh] bg-slate-300 flex items-center justify-center '>
            <div className='w-full max-w-[500px] h-[600px] bg-white rounded-lg shadow-gray-400 shadow-lg '>
                <div className='w-full h-[200px] bg-[#0aaee4] rounded-b-[30%] shadow-gray-400 shadow-lg flex items-center justify-center '>
                    <h1 className='text-gray-600 font-bold text-[25px]'> <b> Welcome to <span className='text-white'> ChatNova</span></b> </h1>
                </div>

                <form className='w-full flex flex-col gap-[20px] items-center mt-10' onSubmit={handleSignUp}>
                    <input type="text" placeholder='username' className='w-[90%] h-[60px] outline-none border-2 border-[#20c7ff] px-[20px] py-[10px] bg-white rounded-lg text-gray-700  text-[18px]' onChange={(e)=>setUserName(e.target.value)} value={userName} />
                    <input type="text" placeholder='email' className='w-[90%] h-[60px] outline-none border-2 border-[#20c7ff] px-[20px] py-[10px] bg-white rounded-lg  text-gray-700  text-[18px] ' onChange={(e)=>setEmail(e.target.value)} value={email} />


                   <div className='w-[90%] h-[60px] border-2 border-[#20c7ff] rounded-lg shadow-gray-200 shadow-lg relative flex items-center'>
  <input
    type={show ? "text" : "password"}
    placeholder='password'
    className='w-full h-full outline-none px-[20px] bg-white text-gray-700 text-[18px] rounded-lg  '
    onChange={(e)=>setPassword(e.target.value)} value={password}
  />
  <span
    className='absolute right-[20px] text-[#20c7ff] text-[16px] font-semibold cursor-pointer select-none'
    onClick={() => setShow(prev => !prev)}
  >
    {show ? "Hide" : "Show"}
  </span>
</div>
{error && <p className='text-red-900'>{error}</p>}

<button
  disabled={loading}
  className={`px-[20px] py-[10px] rounded-2xl shadow-gray-400 shadow-lg text-[20px] w-[200px] font-semibold 
  ${loading ? "bg-[#20c7ff] cursor-not-allowed" : "bg-[#20c7ff] hover:shadow-inner"}`}
>
  {loading ? "Loading..." : "Sign Up"}
</button>
                    <p className='cursor-pointer' onClick={() => navigate("/login")}>Already Have An Account ? <b><span className='text-[#20c7ff]'>Login</span></b> </p>
                </form>
            </div>
        </div>
    )
}


export default SignUp
