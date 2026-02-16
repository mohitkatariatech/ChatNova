import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import { serverUrl } from '../main';
import axios from "axios"
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';

function Login() {
  const navigate = useNavigate()
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("")
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("")
  const dispatch = useDispatch()

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let result = await axios.post(
        `${serverUrl}/api/auth/login`,
        { email, password },
        { withCredentials: true }
      );

      dispatch(setUserData(result.data))
      navigate("/")

      setEmail("");
      setPassword("");

    } catch (error) {
      console.log(error);
      setError("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='w-full h-[100vh] bg-slate-300 flex items-center justify-center'>
      <div className='w-full max-w-[500px] h-[600px] bg-white rounded-lg shadow-gray-400 shadow-lg'>

        <div className='w-full h-[200px] bg-[#0aaee4] rounded-b-[30%] shadow-gray-400 shadow-lg flex items-center justify-center'>
          <h1 className='text-gray-600 font-bold text-[25px]'>
            Login to <span className='text-white'>ChatNova</span>
          </h1>
        </div>

        <form className='w-full flex flex-col gap-[20px] items-center mt-10' onSubmit={handleLogin}>

          <input
            type="text"
            placeholder='email'
            className='w-[90%] h-[60px] outline-none border-2 border-[#20c7ff] px-[20px] py-[10px] bg-white rounded-lg'
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />

          <div className='w-[90%] h-[60px] border-2 border-[#20c7ff] rounded-lg shadow-gray-200 shadow-lg relative flex items-center'>
            <input
              type={show ? "text" : "password"}
              placeholder='password'
              className='w-full h-full outline-none px-[20px] bg-white text-gray-700 text-[16px] rounded-lg'
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
            <span
              className='absolute right-[20px] text-[#20c7ff] text-[16px] font-semibold cursor-pointer select-none'
              onClick={() => setShow(prev => !prev)}
            >
              {show ? "Hide" : "Show"}
            </span>
          </div>

          {/* 🔥 PREMIUM FORGOT PASSWORD */}
          <div className="w-[90%] flex justify-end">
            <p
              onClick={() => navigate("/forgot-password")}
              className="text-[13px] font-[30px] text-gray-400 cursor-pointer relative transition-all duration-300
              hover:text-[#20c7ff]
              after:absolute after:left-0 after:bottom-[-3px]
              after:h-[2px] after:w-0
              after:bg-[#20c7ff]
              after:transition-all after:duration-300
              hover:after:w-full"
            >
              <b>Forgot Password</b>
            </p>
          </div>

          {error && <p className='text-red-900'>{error}</p>}

          <button
            disabled={loading}
            className={`px-[20px] py-[10px] rounded-2xl shadow-gray-400 shadow-lg text-[20px] w-[200px] font-semibold 
            ${loading ? "bg-[#20c7ff] cursor-not-allowed" : "bg-[#20c7ff] hover:shadow-inner"}`}
          >
            {loading ? "Loading..." : "Login"}
          </button>

          <p className='cursor-pointer' onClick={() => navigate("/signup")}>
            Create a New Account ? <b><span className='text-[#20c7ff]'>SignUp</span></b>
          </p>

        </form>
      </div>
    </div>
  )
}

export default Login
