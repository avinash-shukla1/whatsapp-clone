import { useState, useEffect, useContext, useRef } from 'react';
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
  const endOfMessages = useRef(null);
  const activeChatId = useRef(null);
  const selectedId = selectedChat?._id || selectedChat?.id;
  const visibleMessages = messages.filter((message) =>
    message.senderId === selectedId || message.receiverId === selectedId
  );
  const [requestError, setRequestError] = useState('');
  const [loadingMessages, setLoadingMessages] = useState(false);

  // Hook to listen to socket incoming messages
  useListenMessages(setMessages);

  useEffect(() => {
    if (!selectedChat) return;
    let active = true;
    const getMessages = async () => {
      setLoadingMessages(true);
      setRequestError('');
      try {
        const res = await axios.get(`https://whatsapp-clone-2fxv.onrender.com/api/messages/${selectedChat._id || selectedChat.id}`, {
          headers: { Authorization: `Bearer ${user?.token}` }
        });
        if (active) {
          const history = res.data;
          setMessages((previous) => {
            const received = new Set(history.map((message) => message._id));
            return [...history, ...previous.filter((message) => !received.has(message._id))];
          });
        }
      } catch (error) {
        if (active) setRequestError('Could not load this conversation.');
        console.error("Failed to fetch messages", error);
      } finally {
        if (active) setLoadingMessages(false);
      }
    };
    getMessages();
    return () => { active = false; };
  }, [selectedChat, user?.token]);

  useEffect(() => {
    endOfMessages.current?.scrollIntoView({ block: 'end' });
  }, [visibleMessages.length]);

  const selectChat = (chat) => {
    activeChatId.current = chat._id || chat.id;
    setMessages([]);
    setRequestError('');
    setLoadingMessages(true);
    setSelectedChat(chat);
  };

  const sendMessage = async (text) => {
    if (!text.trim() || !selectedChat) return false;
    setRequestError('');

    try {
      const res = await axios.post(`https://whatsapp-clone-2fxv.onrender.com/api/messages/send/${selectedChat._id || selectedChat.id}`, {
        message: text
      }, {
        headers: { Authorization: `Bearer ${user?.token}` }
      });
      
      const newMessage = res.data;
      if (activeChatId.current === selectedId) {
        setMessages((previous) => previous.some((message) => message._id === newMessage._id) ? previous : [...previous, newMessage]);
      }
      return true;
    } catch (error) {
      console.error("Failed to send message", error);
      if (activeChatId.current === selectedId) setRequestError("Message not sent. Please try again.");
      return false;
    }
  };

  return (
    <main className="chat-workspace">
      <aside className={`contacts-pane ${selectedChat ? 'contacts-pane-selected' : ''}`} aria-label="Contacts and profile">
        {showProfileDrawer ? (
          <ProfileDrawer onClose={() => setShowProfileDrawer(false)} />
        ) : (
          <ChatList selectedChat={selectedChat} onSelectChat={selectChat} onOpenProfile={() => setShowProfileDrawer(true)} />
        )}
      </aside>
      <section className={`conversation ${selectedChat ? 'conversation-selected' : ''}`} aria-label="Conversation">
        {selectedChat ? (
          <>
            <header className="conversation-header">
              <button type="button" className="mobile-back" onClick={() => { activeChatId.current = null; setSelectedChat(null); }}>
                <span aria-hidden="true">←</span> Chats
              </button>
              <span className="contact-avatar" aria-hidden="true">{selectedChat.avatar}</span>
              <div className="contact-heading">
                <h2>{selectedChat.name}</h2>
                <p>Direct message</p>
              </div>
            </header>
            <div className="conversation-scroll" role="log" aria-label="Messages" aria-busy={loadingMessages}>
              {loadingMessages ? (
                <p className="conversation-note" role="status">Loading messages…</p>
              ) : visibleMessages.length === 0 && !requestError ? (
                <div className="conversation-empty"><span aria-hidden="true">✦</span><h3>Start the conversation</h3><p>Say hello to {selectedChat.name}.</p></div>
              ) : visibleMessages.map((message, index) => {
                const own = message.senderId === (user?._id || user?.id);
                const timestamp = message.createdAt ? new Date(message.createdAt).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}) : '';
                return <Message key={message._id || index} text={message.message || message.text} own={own} timestamp={timestamp} />;
              })}
              <div ref={endOfMessages} />
            </div>
            {requestError && <p className="chat-error" role="alert">{requestError}</p>}
            <InputBox key={selectedChat.id} sendMessage={sendMessage} />
          </>
        ) : (
          <div className="conversation-empty conversation-welcome">
            <span aria-hidden="true">↗</span>
            <p className="chat-eyebrow">Messages</p>
            <h2>Start with a hello.</h2>
            <p>Pick a contact to open a conversation.</p>
          </div>
        )}
      </section>
    </main>
  );
};

export default Chat;
