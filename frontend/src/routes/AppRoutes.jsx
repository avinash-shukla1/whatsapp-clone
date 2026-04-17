import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Chat from "../pages/Chat";
import Loader from "../components/Loader";
import useAuth from "../hooks/useAuth";

const AppRoutes = () => {
  const { isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return <Loader />;
  }

  return (
    <Routes>
      <Route path="/" element={isAuthenticated ? <Navigate to="/chat" /> : <Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/chat" element={isAuthenticated ? <Chat /> : <Navigate to="/login" />} />
    </Routes>
  );
};

export default AppRoutes;