import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import ChatList from '../components/ChatList';
import ProfileDrawer from '../components/ProfileDrawer';
import InputBox from '../components/InputBox';
import Message from '../components/Message';
import useListenMessages from '../hooks/useListenMessages';
import { AuthContext } from '../context/AuthContext';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);
  const { user } = useContext(AuthContext);

  // Hook to listen to socket incoming messages
  useListenMessages(setMessages);

  useEffect(() => {
    const getMessages = async () => {
      if (!selectedChat) return;
      try {
        const res = await axios.get(`https://whatsapp-clone-2fxv.onrender.com/api/messages/${selectedChat._id || selectedChat.id}`, {
          headers: { Authorization: `Bearer ${user?.token}` }
        });
        setMessages(res.data);
      } catch (error) {
        console.error("Failed to fetch messages", error);
      }
    };
    getMessages();
  }, [selectedChat, user?.token]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    try {
      const res = await axios.post(`https://whatsapp-clone-2fxv.onrender.com/api/messages/send/${selectedChat._id || selectedChat.id}`, {
        message: text
      }, {
        headers: { Authorization: `Bearer ${user?.token}` }
      });
      
      const newMessage = res.data;
      setMessages([...messages, newMessage]);
    } catch (error) {
      console.error("Failed to send message", error);
    }
  };

  return (
    <div className="flex h-screen bg-whatsapp-dark overflow-hidden">
      
      {/* Sidebar Nav Rail */}
      <div className="w-[68px] min-w-[68px] h-full flex flex-col items-center py-4 bg-[#111a20] justify-between border-r border-slate-700 z-10 shadow-lg">
        {/* Top Icons */}
        <div className="flex flex-col gap-7 w-full items-center">
          <div className="relative cursor-pointer opacity-100 mb-2">
            <div className="text-2xl text-slate-300 hover:text-white transition">💬</div>
            <span className="absolute -top-1.5 -right-2 bg-whatsapp-green text-black text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center border-2 border-[#111a20] px-1">
              61
            </span>
          </div>
          <button className="text-xl text-slate-400 hover:text-white transition cursor-pointer">📞</button>
          <button className="text-xl text-slate-400 hover:text-white transition cursor-pointer mt-1">⭕</button>
          <button className="text-xl text-slate-400 hover:text-white transition cursor-pointer mt-1">👥</button>
          
          <div className="w-10 border-b border-slate-700/60 my-2"></div>
          
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 p-[2px] cursor-pointer cursor-pulse mt-1 hover:scale-105 transition-transform shadow-[0_0_15px_rgba(45,212,191,0.4)]">
            <div className="w-full h-full bg-[#111a20] rounded-full"></div>
          </div>
        </div>

        {/* Bottom Icons */}
        <div className="flex flex-col gap-5 w-full items-center mb-2">
          <button className="text-xl text-slate-400 hover:text-white transition cursor-pointer">🗃️</button>
          <div className="w-8 border-b border-slate-700/60 my-2"></div>
          
          <div 
            onClick={() => setShowProfileDrawer(true)}
            title={user?.name || "Profile"}
            className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-sm shadow-md cursor-pointer hover:ring-2 hover:ring-whatsapp-green transition-all mb-1 overflow-hidden"
          >
            {user?.avatar || '👤'}
          </div>
        </div>
      </div>

      {showProfileDrawer ? (
        <ProfileDrawer onClose={() => setShowProfileDrawer(false)} />
      ) : (
        <ChatList selectedChat={selectedChat} onSelectChat={setSelectedChat} />
      )}
      
      <div className="flex-1 flex flex-col bg-gradient-to-b from-slate-900 via-whatsapp-dark to-whatsapp-darker overflow-hidden">
        {selectedChat ? (
          <>
            {/* Header */}
            <div className="px-6 py-4 bg-slate-800 bg-opacity-40 border-b border-slate-700 flex justify-between items-center gap-5 backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-whatsapp-green to-emerald-500 rounded-full flex items-center justify-center text-2xl shadow-lg">
                  {selectedChat.avatar}
                </div>
                <div>
                  <h2 className="text-lg font-medium text-white">{selectedChat.name}</h2>
                  <p className="text-xs text-emerald-400">● Online</p>
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <button className="bg-white bg-opacity-10 border border-slate-600 border-opacity-40 rounded-full p-2.5 text-lg cursor-pointer opacity-70 hover:opacity-100 transition-all hover:bg-opacity-20">📞</button>
                <button className="bg-white bg-opacity-10 border border-slate-600 border-opacity-40 rounded-full p-2.5 text-lg cursor-pointer opacity-70 hover:opacity-100 transition-all hover:bg-opacity-20">📹</button>
                <button className="bg-white bg-opacity-10 border border-slate-600 border-opacity-40 rounded-full p-2.5 text-lg cursor-pointer opacity-70 hover:opacity-100 transition-all hover:bg-opacity-20">⋮</button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-3 scroll-smooth">
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-slate-500">
                  <div className="text-8xl opacity-40 animate-bounce">{selectedChat.avatar}</div>
                  <p className="text-base font-light">Start a conversation with {selectedChat.name.split('-')[0]}</p>
                </div>
              ) : (
                messages.map((msg, idx) => {
                  const isOwn = msg.senderId === (user?._id || user?.id);
                  const formattedTime = msg.createdAt ? new Date(msg.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
                  return (
                    <Message 
                      key={msg._id || idx} 
                      text={msg.message || msg.text} 
                      own={isOwn} 
                      timestamp={formattedTime} 
                    />
                  );
                })
              )}
            </div>

            {/* Input Box */}
            <InputBox sendMessage={sendMessage} />
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-6 text-slate-500">
            <div className="text-9xl opacity-20">💬</div>
            <h2 className="text-2xl font-light">Select a chat to start messaging</h2>
            <p className="text-sm">Choose from your chats or start a new conversation</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;