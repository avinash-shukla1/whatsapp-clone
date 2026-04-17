import React, { useState } from 'react';

const ProfileSetup = ({ token, onComplete }) => {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [avatar, setAvatar] = useState('👤');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const avatars = ['👤', '👨', '👩', '🤖', '👻', '👽', '👾', '🤡'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your first name');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch("https://whatsapp-clone-2fxv.onrender.com/api/auth/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ name, surname, avatar }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to update profile");
        setLoading(false);
        return;
      }

      onComplete(data.user);
    } catch (err) {
      console.error(err);
      setError("Connection error.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-900 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-gradient-to-b from-slate-700 to-slate-800 rounded-3xl shadow-2xl border border-slate-500 overflow-hidden backdrop-blur-xl p-16">
        
        <h1 className="text-5xl font-bold text-white text-center mb-4">
          Profile info
        </h1>
        <p className="text-slate-300 text-center text-lg mb-10">
          Please provide your name and an optional profile photo
        </p>

        <form onSubmit={handleSubmit}>
          {/* Avatar Selector */}
          <div className="flex flex-col items-center mb-10">
            <div className="w-32 h-32 bg-slate-600 rounded-full flex items-center justify-center text-6xl mb-4 shadow-inner overflow-hidden border-4 border-whatsapp-green">
              {avatar}
            </div>
            <div className="flex gap-2 justify-center flex-wrap">
              {avatars.map((a, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAvatar(a)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xl transition-all ${
                    avatar === a ? 'bg-whatsapp-green border border-white' : 'bg-slate-600 hover:bg-slate-500'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          {/* Name Inputs */}
          <div className="flex gap-4 mb-6">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="First name (required)"
              className="flex-1 bg-white rounded-full px-6 py-4 text-gray-900 outline-none text-xl placeholder-gray-500 font-medium shadow-md"
            />
          </div>
          <div className="flex gap-4 mb-10">
            <input
              type="text"
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
              placeholder="Surname (optional)"
              className="flex-1 bg-white rounded-full px-6 py-4 text-gray-900 outline-none text-xl placeholder-gray-500 font-medium shadow-md"
            />
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-3 rounded-lg mb-6 text-sm text-center">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !name.trim()}
            className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-bold py-5 rounded-full transition active:scale-95 text-xl shadow-lg disabled:cursor-not-allowed"
          >
            {loading ? "Saving..." : "Done"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileSetup;
