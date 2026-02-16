import { useEffect } from "react";
import { serverUrl } from "../main";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setMessages } from "../redux/messageSlice";

function useMessage() {
  const dispatch = useDispatch();
  const { selectedUser } = useSelector((state) => state.user);

  useEffect(() => {
    if (!selectedUser?._id) return; // 🔥 prevent crash

    const fetchMessages = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/message/get/${selectedUser._id}`,
          { withCredentials: true }
        );

        dispatch(setMessages(result.data));
      } catch (error) {
        console.log("fetch message error:", error);
      }
    };

    fetchMessages();
  }, [selectedUser]); // 🔥 re-run when user changes
}

export default useMessage;
