import { useEffect } from "react";
import { useSocketContext } from "../context/SocketContext";

const useListenMessages = (setMessages) => {
  const { socket } = useSocketContext();

  useEffect(() => {
    socket?.on("newMessage", (newMessage) => {
      // Format it slightly to match the expected UI structure if needed
      // but in MongoDB it returns Document schema natively.
      setMessages((prev) => [...prev, newMessage]);
    });

    return () => socket?.off("newMessage");
  }, [socket, setMessages]);
};

export default useListenMessages;
