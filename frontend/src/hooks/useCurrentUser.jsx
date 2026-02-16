import { useEffect } from "react";
import { serverUrl } from '../main';
import axios from "axios"
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice";

function useCurrentUser (){
 const dispatch = useDispatch();
 const {userData} = useSelector(state=>state.user)

 
useEffect(() => {
  const fetchUser = async () => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/user/current`,
        { withCredentials: true }
      );

      dispatch(setUserData(result.data));
    } catch (error) {
      console.log(error);
    }
  };

  if (!userData) fetchUser(); // 👈 avoid loop
}, []);

};

export default useCurrentUser;
