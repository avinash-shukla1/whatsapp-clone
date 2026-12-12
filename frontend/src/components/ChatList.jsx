import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const ChatList = ({ selectedChat, onSelectChat, onOpenProfile }) => {
  const [chats, setChats] = useState([]);
  const { user } = useContext(AuthContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [directoryState, setDirectoryState] = useState('loading');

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
        setDirectoryState('ready');
      } catch (error) {
        console.error("Failed to fetch users", error);
        setDirectoryState("error");
      }
    };
    if (user?.token) fetchUsers();
  }, [user?.token]);

  const filteredChats = chats.filter(chat => 
    String(chat.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (chat.phone && chat.phone.includes(searchQuery))
  );

  return (
    <div className="contact-directory">
      <header className="directory-header">
        <div className="directory-brand">
          <span className="chat-mark" aria-hidden="true">↗</span>
          <span>WhatsApp Clone</span>
          <button type="button" className="profile-button" onClick={onOpenProfile} aria-label="Edit profile">{user?.avatar || '👤'}</button>
        </div>
        <h1>Chats</h1>
        <label className="sr-only" htmlFor="search-contacts">Search contacts</label>
        <input id="search-contacts" className="contact-search" type="search" placeholder="Search contacts" value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)} />
      </header>
      {directoryState === 'loading' && <p className="directory-note" role="status">Loading contacts…</p>}
      {directoryState === 'error' && <p className="directory-note" role="alert">Could not load contacts. Refresh the page to try again.</p>}
      {directoryState === 'ready' && !filteredChats.length && (
        <p className="directory-note">{searchQuery ? 'No contacts match your search.' : 'No contacts available yet.'}</p>
      )}
      <ul className="directory-list">
        {filteredChats.map((chat) => (
          <li key={chat.id}>
            <button className="contact-row" type="button" aria-pressed={selectedChat?.id === chat.id}
              onClick={() => selectedChat?.id !== chat.id && onSelectChat(chat)}>
              <span className="contact-avatar" aria-hidden="true">{chat.avatar}</span>
              <span className="contact-heading"><strong>{chat.name}</strong><small>Direct message</small></span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChatList;
