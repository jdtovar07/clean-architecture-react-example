import "@/index.css";
import { Routes, Route, Navigate } from "react-router-dom";
import { LoginPage } from "@/features/auth/presentation/pages/LoginPage";
import { WelcomePage } from "@/features/auth/presentation/pages/WelcomePage";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/welcome" element={<WelcomePage />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
