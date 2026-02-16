import { useEffect } from "react";
import { serverUrl } from "../main";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setotherUsers } from "../redux/userSlice";

function useOtherUsers() {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  useEffect(() => {
    if (!userData) return; // 👈 important safety

    const fetchUser = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/user/others`,
          { withCredentials: true }
        );

        dispatch(setotherUsers(result.data));
      } catch (error) {
        console.log(error);
      }
    };

    fetchUser();
  }, [userData]); // 👈 trigger when login/signup happens
}

export default useOtherUsers;
