import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import PhoneLogin from "../components/PhoneLogin";
import ProfileSetup from "../components/ProfileSetup";
import OTP from "./OTP";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [showProfileSetup, setShowProfileSetup] = useState(false);
  const [tempUserToken, setTempUserToken] = useState(null);

  const handleLoginSuccess = (userData, token) => {
    if (userData && (!userData.name || userData.name === "User" || userData.name === userData.phone)) {
      setTempUserToken(token);
      setShowProfileSetup(true);
      setShowOTP(false);
    } else {
      login({ ...userData, token });
      localStorage.setItem("token", token);
      navigate("/chat");
    }
  };

  const handleProfileSetupComplete = (updatedUserData) => {
    login({ ...updatedUserData, token: tempUserToken });
    localStorage.setItem("token", tempUserToken);
    navigate("/chat");
  };

  const handlePhoneNext = (fullPhone) => {
    setPhoneNumber(fullPhone);
    setShowOTP(true);
  };

  const handleOTPBack = () => {
    setShowOTP(false);
    setPhoneNumber('');
  };

  if (showProfileSetup) {
    return <ProfileSetup token={tempUserToken} onComplete={handleProfileSetupComplete} />;
  }

  if (showOTP) {
    // We modify OTP.jsx internally to pass userData back, but for now we just handle it here
    return <OTP phoneNumber={phoneNumber} onBack={handleOTPBack} onLoginSuccess={(u, t) => handleLoginSuccess(u, t)} />;
  }

  // Enforce Phone Login directly
  return <PhoneLogin onBack={() => {}} onNext={handlePhoneNext} />;
};

export default Login;