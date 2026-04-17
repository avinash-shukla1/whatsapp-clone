import React, { useState, useEffect } from 'react';
import useAuth from '../hooks/useAuth';

const OTP = ({ phoneNumber, onBack, onLoginSuccess }) => {
  const { login } = useAuth();
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  // Timer for OTP resend
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(t => t - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (otp.trim() === '' || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch("https://whatsapp-clone-2fxv.onrender.com/api/auth/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phone: phoneNumber, otp }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "OTP verification failed. Please try again.");
        return;
      }

      console.log("✅ OTP Verified Successfully:", data);
      onLoginSuccess?.(data.user, data.token);
    } catch (err) {
      console.error("❌ OTP Verification Error:", err);
      setError("Connection error. Please check if backend is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch("https://whatsapp-clone-2fxv.onrender.com/api/auth/resend-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phone: phoneNumber }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to resend OTP");
        return;
      }

      setTimer(60);
      setCanResend(false);
      setOtp('');
      console.log("✅ OTP Resent Successfully");
    } catch (err) {
      console.error("❌ Resend OTP Error:", err);
      setError("Failed to resend OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-900 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-gradient-to-b from-slate-700 to-slate-800 rounded-3xl shadow-2xl border border-slate-500 overflow-hidden backdrop-blur-xl">
        
        {/* Back Button */}
        <div className="p-8 border-b border-slate-500 bg-slate-700/50">
          <button 
            onClick={onBack}
            className="text-white text-3xl hover:text-slate-100 transition"
          >
            ←
          </button>
        </div>

        {/* Main Content */}
        <div className="p-16">
          <h1 className="text-5xl font-bold text-white text-center mb-4">
            Verify OTP
          </h1>
          <p className="text-slate-300 text-center text-lg mb-2">
            Enter the 6-digit code sent to
          </p>
          <p className="text-green-400 text-center text-lg font-semibold mb-14">
            {phoneNumber}
          </p>

          {/* OTP Input */}
          <form onSubmit={handleSubmit}>
            <div className="bg-white rounded-full px-8 py-6 mb-8 shadow-lg">
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="000000"
                maxLength="6"
                disabled={loading}
                className="w-full bg-transparent text-center text-gray-900 outline-none text-4xl placeholder-gray-300 font-bold tracking-widest disabled:opacity-50 font-mono"
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-3 rounded-lg mb-6 text-sm">
                {error}
              </div>
            )}

            {/* Verify Button */}
            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-bold py-6 rounded-full transition active:scale-95 mb-6 text-xl shadow-lg disabled:cursor-not-allowed"
            >
              {loading ? "Verifying..." : "Next"}
            </button>
          </form>

          {/* Resend OTP Section */}
          <div className="text-center">
            {canResend ? (
              <button
                onClick={handleResendOTP}
                disabled={loading}
                className="text-green-500 hover:text-green-400 text-base font-semibold transition bg-transparent border-none cursor-pointer disabled:opacity-50"
              >
                Resend OTP
              </button>
            ) : (
              <p className="text-slate-400 text-sm">
                Resend OTP in <span className="text-green-500 font-bold">{timer}s</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTP;
