import { useState } from 'react';
import useAuth from '../hooks/useAuth';
import PhoneLogin from './PhoneLogin';

const QRLogin = ({ onLoginSuccess }) => {
  const { login } = useAuth();
  const [showPhoneLogin, setShowPhoneLogin] = useState(false);

  const handlePhoneAuth = () => {
    setShowPhoneLogin(true);
  };

  const handlePhoneLoginSuccess = () => {
    const userData = {
      id: 1,
      name: "User",
      email: "user@example.com",
    };
    login(userData);
    onLoginSuccess?.(); // Safe call
  };

  if (showPhoneLogin) {
    return (
      <PhoneLogin 
        onBack={() => setShowPhoneLogin(false)} 
        onLoginSuccess={handlePhoneLoginSuccess}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-900 to-black flex flex-col p-8 relative overflow-hidden">
      
      {/* Back Button */}
      <button 
        className="absolute top-10 left-10 w-14 h-14 bg-slate-700/50 border border-slate-500 rounded-full text-white text-3xl flex items-center justify-center hover:bg-slate-600 transition-all active:scale-95"
      >
        ←
      </button>

      <div className="flex-1 flex items-center justify-center max-w-7xl mx-auto w-full gap-20 pt-12">
        
        {/* Left Side - Instructions */}
        <div className="flex-1 max-w-xl">
          <h1 className="text-6xl font-bold text-white mb-16 tracking-wide">
            Log in to WhatsApp
          </h1>

          <div className="space-y-14 mb-16">
            {[
              { num: '1', text: "Scan the QR code with your phone's camera" },
              { num: '2', text: 'Tap the link to open WhatsApp' },
              { num: '3', text: 'Scan the QR code again to link to your account' },
            ].map((step) => (
              <div key={step.num} className="flex gap-7">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 text-white font-bold text-xl rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                  {step.num}
                </div>
                <p className="text-slate-200 text-xl leading-relaxed pt-2">
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          <a 
            href="#" 
            className="text-green-500 text-lg font-medium hover:text-green-400 transition flex items-center gap-1"
          >
            Need help? <span className="text-xl">↗</span>
          </a>
        </div>

        {/* Right Side - QR Code */}
        <div className="flex-1 flex justify-center">
          <div className="bg-white p-10 rounded-3xl shadow-2xl border-8 border-white w-96 h-96 flex items-center justify-center">
            <div className="w-full h-full bg-white rounded-2xl overflow-hidden border border-gray-300 flex items-center justify-center relative">
              {/* WhatsApp QR Code Placeholder */}
              <div className="text-center">
                <div className="w-48 h-48 mx-auto bg-zinc-900 rounded-2xl flex items-center justify-center">
                  <svg 
                    viewBox="0 0 200 200" 
                    className="w-40 h-40 text-[#25D366]"
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="200" height="200" fill="#111827"/>
                    <rect x="20" y="20" width="40" height="40" fill="white"/>
                    <rect x="140" y="20" width="40" height="40" fill="white"/>
                    <rect x="20" y="140" width="40" height="40" fill="white"/>
                    <circle cx="100" cy="100" r="45" fill="none" stroke="#25D366" strokeWidth="12"/>
                    <path d="M80 100 L92 112 L120 85" stroke="#25D366" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <p className="text-xs text-gray-500 mt-6 font-medium">WhatsApp QR Code</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Phone Login Button */}
      <button 
        onClick={handlePhoneAuth}
        className="absolute bottom-10 right-10 bg-transparent text-[#25D366] text-base font-medium flex items-center gap-2 hover:text-[#22c55e] transition-all active:scale-95"
      >
        Log in with phone number 
        <span className="text-xl">→</span>
      </button>
    </div>
  );
};

export default QRLogin;