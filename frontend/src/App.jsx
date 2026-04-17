import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { SocketContextProvider } from "./context/SocketContext";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <AuthProvider>
      <SocketContextProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </SocketContextProvider>
    </AuthProvider>
  );
}

export default App;