import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const ChatList = ({ selectedChat, onSelectChat }) => {
  const [chats, setChats] = useState([]);
  const { user } = useContext(AuthContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = user?.token || localStorage.getItem('token');
        const res = await axios.get('https://whatsapp-clone-2fxv.onrender.com/api/users', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        // Map backend User schema to the UI mock shape
        const formattedUsers = res.data.map(u => ({
          _id: u._id,
          id: u._id,
          name: u.name || u.phone, // fallback to phone if no name
          phone: u.phone,
          avatar: u.avatar || '👤',
          message: 'Tap to chat',
          time: '',
          unread: 0
        }));
        setChats(formattedUsers);
      } catch (error) {
        console.error("Failed to fetch users", error);
      }
    };
    if (user?.token) fetchUsers();
  }, [user?.token]);

  const filteredChats = chats.filter(chat => 
    chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (chat.phone && chat.phone.includes(searchQuery))
  );

  return (
    <div className="w-96 bg-gradient-to-b from-slate-900 to-whatsapp-dark border-r border-slate-700 flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-slate-700 bg-gradient-to-b from-whatsapp-dark to-slate-900 backdrop-blur-sm">
        <div className="flex justify-between items-center mb-5">
          <h1 className="text-3xl font-semibold text-white">Chats</h1>
          <div className="flex gap-2">
            <button className="bg-white bg-opacity-10 border border-slate-600 border-opacity-40 rounded-full p-2.5 text-lg cursor-pointer opacity-70 hover:opacity-100 transition-all hover:bg-opacity-20">➕</button>
            <button className="bg-white bg-opacity-10 border border-slate-600 border-opacity-40 rounded-full p-2.5 text-lg cursor-pointer opacity-70 hover:opacity-100 transition-all hover:bg-opacity-20">⋮</button>
          </div>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search or start a new chat"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-5 py-2.5 bg-slate-700 bg-opacity-40 border border-slate-600 border-opacity-30 rounded-full text-white text-sm focus:outline-none focus:bg-opacity-60 focus:border-whatsapp-green placeholder-slate-400 transition-all shadow-md"
        />

        {/* Tabs */}
        <div className="flex gap-2 mt-4 overflow-x-auto scrollbar-hide">
          {[
            { label: 'All', value: 'All' },
            { label: 'Unread 61', value: 'Unread' },
            { label: 'Groups', value: 'Groups' },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                activeTab === tab.value
                  ? 'bg-gradient-to-r from-whatsapp-green to-emerald-500 text-black shadow-lg'
                  : 'bg-slate-700 bg-opacity-40 text-slate-300 hover:bg-opacity-60'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <button className="bg-transparent border-none text-slate-400 text-lg cursor-pointer opacity-70 hover:opacity-100 px-2 transition-opacity">⊕</button>
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-transparent">
        {filteredChats.map((chat) => (
          <div
            key={chat.id}
            className={`flex gap-4 px-4 py-3.5 cursor-pointer transition-all border-l-4 hover:bg-slate-800 hover:bg-opacity-40 ${
              selectedChat?.id === chat.id
                ? 'bg-whatsapp-green bg-opacity-15 border-whatsapp-green'
                : 'border-transparent'
            }`}
            onClick={() => onSelectChat(chat)}
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-whatsapp-green to-emerald-600 flex items-center justify-center text-4xl flex-shrink-0 shadow-lg">
              {chat.avatar}
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-between py-1.5">
              <div className="flex justify-between items-center gap-2 mb-2">
                <h3 className="text-base font-semibold text-white truncate">{chat.name}</h3>
                <span className="text-sm text-slate-500 whitespace-nowrap flex-shrink-0">{chat.time}</span>
              </div>
              <div className="flex justify-between items-center gap-2">
                <p className="text-sm text-slate-300 truncate">{chat.message}</p>
                {chat.unread > 0 && (
                  <span className="bg-gradient-to-r from-whatsapp-green to-emerald-500 text-black text-xs font-bold min-w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                    {chat.unread}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatList;
