import React from 'react';

const Loader = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0a0e27]">
      <div className="flex flex-col items-center gap-6" style={{animation: 'fadeIn 0.5s ease-in'}}>
        <div className="w-20 h-20 flex items-center justify-center text-whatsapp-green" style={{animation: 'pulse 2s ease-in-out infinite'}}>
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path d="M17.452 10.369c-.307-1.535-1.217-2.768-2.698-3.451-1.48-.683-3.19-.683-4.67 0-1.481.683-2.391 1.916-2.698 3.451M12 2C6.477 2 2 6.477 2 12c0 1.89.528 3.735 1.528 5.324L2.582 22l5.905-1.904A9.954 9.954 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 7v5m0 4v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <h1 className="text-4xl font-light text-white tracking-widest" style={{animation: 'slideDown 0.6s ease-out'}}>WhatsApp</h1>
        <div className="w-44 h-1 bg-slate-700 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-whatsapp-green to-teal-500 rounded-full" style={{animation: 'progress 2s ease-in-out infinite'}}></div>
        </div>
        <p className="text-sm text-slate-400 font-light tracking-wider" style={{animation: 'fadeInText 0.8s ease-out 0.3s both'}}>End-to-end encrypted</p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInText {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes pulse {
          0%, 100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.05);
          }
        }
        @keyframes progress {
          0% {
            width: 0;
            box-shadow: 0 0 10px rgba(37, 211, 102, 0.5);
          }
          50% {
            width: 100%;
            box-shadow: 0 0 20px rgba(37, 211, 102, 0.8);
          }
          100% {
            width: 100%;
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default Loader;


