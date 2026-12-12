import { useState, useEffect } from 'react';
import AuthFrame from '../components/AuthFrame';

const OTP = ({ phoneNumber, onBack, onLoginSuccess }) => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [timer, setTimer] = useState(60);
  const canResend = timer === 0;

  // Timer for OTP resend
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(t => t - 1);
      }, 1000);
      return () => clearInterval(interval);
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

      onLoginSuccess?.(data.user, data.token);
    } catch (err) {
      console.error("❌ OTP Verification Error:", err);
      setError("Could not connect. Check your internet connection and try again.");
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
      setOtp('');
    } catch (err) {
      console.error("❌ Resend OTP Error:", err);
      setError("Failed to resend OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthFrame step="Sign in · 02" title="Enter your code" description={<>Enter the six-digit verification code for <strong>{phoneNumber}</strong>.</>}>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label htmlFor="otp">Verification code</label>
        <input id="otp" className="otp-field" inputMode="numeric" autoComplete="one-time-code" value={otp}
          onChange={(event) => setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))}
          placeholder="000000" maxLength={6} disabled={loading} required />
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="primary-button" type="submit" disabled={loading || otp.length !== 6}>
          {loading ? 'Verifying…' : 'Verify and continue'}
        </button>
        <div className="auth-actions">
          <button type="button" onClick={onBack} disabled={loading}>Change number</button>
          {canResend
            ? <button type="button" onClick={handleResendOTP} disabled={loading}>Resend code</button>
            : <span>Resend in {timer}s</span>}
        </div>
      </form>
    </AuthFrame>
  );
};

export default OTP;
