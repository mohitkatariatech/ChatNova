import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import useCurrentUser from "./hooks/useCurrentUser";
import Home from "./pages/Home";
import { useDispatch, useSelector } from "react-redux";
import Profile from "./pages/Profile";
import useOtherUsers from "./hooks/useOtherUsers";
import {io} from "socket.io-client"
import { useEffect } from "react";
import { serverUrl } from "./main";
import { setOnlineUsers, setSocket } from "./redux/userSlice";
import ForgotPassword from "./pages/ForgotPassword";
function App() {

  useCurrentUser();
  useOtherUsers();
  

  const { userData,socket ,onlineUsers } = useSelector(state => state.user);
  const dispatch = useDispatch();
  useEffect(()=>{
    if(userData){
 const socketio = io(`${serverUrl}`,{
    query:{
      userId:userData?._id
    }
    })
    dispatch(setSocket(socketio))

    socketio.on("getOnlineUsers",(users)=>{
      dispatch(setOnlineUsers(users))
    })

    return ()=>{
     socketio.close()
    }
    }else{
      if(socket){
        socket.close();
        dispatch(setSocket(null))
      }
    }
   
    

  },[userData])



  return (
    <Routes>

      {/* Public routes */}
      <Route
        path="/login"
        element={!userData ? <Login /> : <Navigate to="/" />}
      />

      <Route
        path="/signup"
        element={!userData ? <SignUp /> : <Navigate to="/profile" />}
      />

      {/* Protected routes */}
      <Route
        path="/"
        element={userData ? <Home /> : <Navigate to="/login" />}
      />

      <Route
        path="/profile"
        element={userData ? <Profile /> : <Navigate to="/signup" />}
      />

    <Route path="/forgot-password" element={!userData ? <ForgotPassword /> : <Navigate to="/" />} />


    </Routes>
  );
}

export default App;
