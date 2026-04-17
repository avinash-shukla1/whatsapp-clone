import React, { useState } from 'react';

const PhoneLogin = ({ onBack, onNext }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [country, setCountry] = useState('India');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const countries = ['India', 'United States', 'United Kingdom', 'Canada', 'Australia'];
  
  const countryPhones = {
    'India': '+91',
    'United States': '+1',
    'United Kingdom': '+44',
    'Canada': '+1',
    'Australia': '+61'
  };

  const handleNext = async () => {
    if (phoneNumber.trim() === '') {
      setError('Please enter your phone number');
      return;
    }

    const fullPhone = countryPhones[country] + phoneNumber;
    setError('');
    setLoading(true);

    try {
      const res = await fetch("https://whatsapp-clone-2fxv.onrender.com/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phone: fullPhone }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to send OTP");
        setLoading(false);
        return;
      }

      console.log("✅ OTP sent successfully:", data);
      onNext?.(fullPhone);
    } catch (err) {
      console.error("❌ Error:", err);
      setError("Connection error. Please check if backend is running on port 5000.");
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
            Enter phone number
          </h1>
          <p className="text-slate-300 text-center text-lg mb-14">
            Select a country and enter your phone number.
          </p>

          {/* Country Selector */}
          <select 
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full bg-white text-gray-900 px-8 py-6 rounded-full mb-8 font-semibold cursor-pointer border-none focus:outline-none hover:bg-gray-50 transition text-lg shadow-lg"
          >
            {countries.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {/* Phone Number Input */}
          <div className="bg-white rounded-full px-8 py-6 flex items-center mb-14 gap-3 shadow-lg">
            <span className="text-gray-900 font-bold text-xl min-w-fit">{countryPhones[country]}</span>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
              placeholder="Phone number"
              maxLength="15"
              className="flex-1 bg-transparent text-gray-900 outline-none text-xl placeholder-gray-400 font-medium"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-3 rounded-lg mb-6 text-sm">
              {error}
            </div>
          )}

          {/* Next Button */}
          <button
            onClick={handleNext}
            disabled={!phoneNumber || loading}
            className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-bold py-6 rounded-full transition active:scale-95 mb-12 text-xl shadow-lg disabled:cursor-not-allowed"
          >
            {loading ? "Sending OTP..." : "Next"}
          </button>

          {/* QR Code Link */}
          <div className="text-center">
            <button
              onClick={onBack}
              className="text-green-500 hover:text-green-400 text-base font-semibold transition bg-transparent border-none cursor-pointer flex items-center justify-center gap-1 w-full"
            >
              Log in with QR code ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneLogin;