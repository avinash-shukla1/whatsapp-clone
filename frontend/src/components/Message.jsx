const Message = ({ text, own, timestamp }) => {
  return (
    <div className={`flex mb-3 ${own ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl shadow-sm transition-all ${
        own 
          ? 'bg-gradient-to-r from-whatsapp-green to-emerald-400 text-black rounded-br-none' 
          : 'bg-slate-700 bg-opacity-50 text-slate-100 rounded-bl-none'
      }`}>
        <p className="text-sm leading-relaxed">{text}</p>
        {timestamp && (
          <p className={`text-xs mt-1 opacity-70 ${own ? 'text-black' : 'text-slate-300'}`}>
            {timestamp}
          </p>
        )}
      </div>
    </div>
  );
};

export default Message;