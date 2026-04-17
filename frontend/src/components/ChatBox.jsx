import { useState } from "react";
import Message from "./Message";
import InputBox from "./InputBox";

const ChatBox = () => {
  const [messages, setMessages] = useState([]);

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const newMessage = {
      id: Date.now(),
      text,
      own: true,
    };

    setMessages([...messages, newMessage]);
  };

  return (
    <div className="w-[70%] flex flex-col justify-between">
      
      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto">
        {messages.map((msg) => (
          <Message key={msg.id} text={msg.text} own={msg.own} />
        ))}
      </div>

      <InputBox sendMessage={sendMessage} />
    </div>
  );
};

export default ChatBox;