import { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const ProfileDrawer = ({ onClose }) => {
  const { user, login } = useContext(AuthContext);

  const [isEditingName, setIsEditingName] = useState(false);
  const [editName, setEditName] = useState(user?.name || "");
  const [editSurname, setEditSurname] = useState(user?.surname || "");

  const [isEditingAbout, setIsEditingAbout] = useState(false);
  const [editAbout, setEditAbout] = useState(user?.about || "Hey there! I am using WhatsApp.");
  
  const [loading, setLoading] = useState(false);

  const fullName = [user?.name, user?.surname].filter(Boolean).join(" ");
  const currentAbout = user?.about || "Hey there! I am using WhatsApp.";

  const saveProfile = async (updates) => {
    setLoading(true);
    try {
      const res = await axios.put('https://whatsapp-clone-2fxv.onrender.com/api/auth/profile', updates, {
        headers: { Authorization: `Bearer ${user?.token || localStorage.getItem('token')}` }
      });
      // Merge updated fields back into our context map
      const newTokenInfo = user?.token || localStorage.getItem('token');
      login({ ...res.data.user, token: newTokenInfo });
    } catch (error) {
      console.error("Failed to update profile", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveName = async () => {
    await saveProfile({ name: editName, surname: editSurname });
    setIsEditingName(false);
  };

  const handleSaveAbout = async () => {
    await saveProfile({ about: editAbout });
    setIsEditingAbout(false);
  };

  const handleCopyPhone = () => {
    if (user?.phone) {
      navigator.clipboard.writeText(user.phone);
    }
  };

  return (
    <div className="w-96 bg-[#111b21] h-screen flex flex-col border-r border-[#222d34] overflow-y-auto overflow-x-hidden relative shadow-2xl z-20 transition-all duration-300">
      
      {/* Header */}
      <div className="bg-[#202c33] h-28 px-6 pb-4 flex items-end sticky top-0 z-10 shadow-sm border-b border-[#222d34]">
        <div className="flex items-center gap-6 text-[#d1d7db] hover:text-white cursor-pointer w-full" onClick={onClose}>
          <button className="text-2xl font-bold mb-1 transition-transform active:scale-95 leading-none">←</button>
          <span className="text-xl font-medium tracking-wide">Edit profile</span>
        </div>
      </div>

      {/* Profile Picture */}
      <div className="flex justify-center items-center py-10 bg-[#111b21]">
        <div className="relative group cursor-pointer">
          {/* Avatar Ring */}
          <div className="w-52 h-52 rounded-full bg-gradient-to-br from-[#00A884] to-emerald-800 flex items-center justify-center text-7xl shadow-2xl ring-4 ring-[#111b21] overflow-hidden">
             {user?.avatar || '👤'}
          </div>
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/60 rounded-full flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-3xl mb-1">📷</span>
            <span className="text-[#d1d7db] text-xs font-medium tracking-wider uppercase text-center px-4 leading-tight mt-2">Change Profile Photo</span>
          </div>
        </div>
      </div>

      <div className="w-full h-2 bg-[#0b141a]"></div>

      {/* Your Name Section */}
      <div className="py-5 px-8 shadow-sm">
        <label className="text-[#00A884] text-sm font-medium tracking-wide mb-4 block">Your name</label>
        
        {isEditingName ? (
           <div className="flex flex-col gap-3 relative mt-4">
               {/* Underlines & Focus borders matching WA */}
               <input 
                 value={editName}
                 onChange={(e) => setEditName(e.target.value)}
                 className="bg-transparent border-b-2 border-[#00A884] text-[#d1d7db] outline-none text-lg py-1 transition-all"
                 placeholder="First name"
                 autoFocus
               />
               <input 
                 value={editSurname}
                 onChange={(e) => setEditSurname(e.target.value)}
                 className="bg-transparent border-b-2 border-[#00A884] text-[#d1d7db] outline-none text-lg py-1 transition-all"
                 placeholder="Surname (optional)"
               />
               <button 
                 onClick={handleSaveName} 
                 disabled={loading}
                 className="absolute right-0 top-1/2 -translate-y-1/2 text-[#8696a0] hover:text-[#00A884] transition-colors p-2"
               >
                 {loading ? '...' : '✔️'}
               </button>
           </div>
        ) : (
           <div className="flex justify-between items-center group relative mt-3">
             <span className="text-[#d1d7db] text-lg font-normal truncate pr-8">{fullName}</span>
             <button 
                onClick={() => setIsEditingName(true)}
                className="text-[#8696a0] opacity-0 group-hover:opacity-100 hover:text-[#00A884] transition-all"
              >
                ✏️
             </button>
           </div>
        )}
      </div>
      
      <div className="px-8 pb-5">
        <p className="text-[#8696a0] text-sm leading-relaxed">
           This is not your username or pin. This name will be visible to your WhatsApp contacts.
        </p>
      </div>

      <div className="w-full h-2 bg-[#0b141a]"></div>

      {/* About Section */}
      <div className="py-5 px-8 shadow-sm">
        <label className="text-[#00A884] text-sm font-medium tracking-wide mb-4 block">About</label>
        
        {isEditingAbout ? (
           <div className="flex items-center justify-between border-b-2 border-[#00A884] py-1 mt-4">
             <input 
               value={editAbout}
               onChange={(e) => setEditAbout(e.target.value)}
               className="bg-transparent text-[#d1d7db] outline-none text-lg w-full pr-4"
               autoFocus
             />
             <button 
               onClick={handleSaveAbout}
               disabled={loading}
               className="text-[#8696a0] hover:text-[#00A884] transition-colors py-1 pl-2"
             >
               ✔️
             </button>
           </div>
        ) : (
           <div className="flex justify-between items-center group relative mt-3">
             <span className="text-[#d1d7db] text-lg font-normal truncate pr-8">{currentAbout}</span>
             <button 
                onClick={() => setIsEditingAbout(true)}
                className="text-[#8696a0] opacity-0 group-hover:opacity-100 hover:text-[#00A884] transition-all"
              >
                ✏️
             </button>
           </div>
        )}
      </div>

      <div className="w-full h-2 bg-[#0b141a]"></div>

      {/* Phone Section (Read-only) */}
      <div className="py-5 px-8 shadow-sm">
        <label className="text-[#8696a0] text-sm font-medium tracking-wide mb-4 block">Phone</label>
        <div className="flex justify-between items-center mt-3 group">
            <div className="flex gap-4 items-center">
                <span className="text-xl text-[#d1d7db]">📞</span>
                <span className="text-[#d1d7db] text-lg tracking-wide font-normal">{user?.phone}</span>
            </div>
            <button 
              onClick={handleCopyPhone}
              className="text-[#8696a0] hover:text-[#00A884] active:scale-95 transition-all opacity-0 group-hover:opacity-100"
              title="Copy link"
            >
              📋
            </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileDrawer;
