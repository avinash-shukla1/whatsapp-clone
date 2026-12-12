import { useState } from 'react';
import AuthFrame from './AuthFrame';

const PhoneLogin = ({ onNext }) => {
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

  const handleNext = async (event) => {
    event.preventDefault();
    if (loading) return;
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

      onNext?.(fullPhone);
    } catch (err) {
      console.error("❌ Error:", err);
      setError("Could not connect. Check your internet connection and try again.");
      setLoading(false);
    }
  };

  return (
    <AuthFrame step="Sign in · 01" title="Your phone number" description="Choose your country and enter your number to receive a verification code.">
      <form className="auth-form" onSubmit={handleNext}>
        <label htmlFor="country">Country or region</label>
        <select id="country" value={country} onChange={(event) => setCountry(event.target.value)}>
          {countries.map((name) => <option key={name} value={name}>{name} ({countryPhones[name]})</option>)}
        </select>
        <label htmlFor="phone">Phone number</label>
        <div className="phone-field">
          <span>{countryPhones[country]}</span>
          <input id="phone" type="tel" inputMode="numeric" autoComplete="tel-national" value={phoneNumber}
            onChange={(event) => setPhoneNumber(event.target.value.replace(/\D/g, ''))}
            placeholder="Enter phone number" maxLength={15} required />
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="primary-button" type="submit" disabled={!phoneNumber || loading}>
          {loading ? 'Sending code…' : 'Continue'}
        </button>
      </form>
    </AuthFrame>
  );
};

export default PhoneLogin;
