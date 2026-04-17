import { useState } from "react";

const InputBox = ({ sendMessage }) => {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (text.trim()) {
      sendMessage(text);
      setText("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-4 border-t border-slate-700 flex gap-3 items-end bg-gradient-to-t from-slate-900 via-whatsapp-dark to-transparent backdrop-blur-sm">
      <div className="flex gap-2.5">
        <button className="bg-white bg-opacity-10 border border-slate-600 border-opacity-40 rounded-full p-2.5 text-lg cursor-pointer opacity-70 hover:opacity-100 transition-all hover:bg-opacity-20" title="Attach">📎</button>
        <button className="bg-white bg-opacity-10 border border-slate-600 border-opacity-40 rounded-full p-2.5 text-lg cursor-pointer opacity-70 hover:opacity-100 transition-all hover:bg-opacity-20" title="Emoji">😊</button>
      </div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyPress={handleKeyPress}
        type="text"
        placeholder="Type a message..."
        className="flex-1 px-5 py-3 bg-slate-700 bg-opacity-30 border border-slate-600 border-opacity-40 rounded-full text-white text-sm focus:outline-none focus:bg-opacity-50 focus:border-whatsapp-green placeholder-slate-400 transition-all shadow-lg"
      />
      <button
        onClick={handleSend}
        disabled={!text.trim()}
        className="bg-white bg-opacity-10 border border-slate-600 border-opacity-40 rounded-full p-2.5 text-lg cursor-pointer transition-all hover:opacity-100 hover:bg-opacity-20 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
        title="Send"
      >
        {text.trim() ? (
          <span className="text-whatsapp-green">✓</span>
        ) : (
          <span>🎤</span>
        )}
      </button>
    </div>
  );
};

export default InputBox;