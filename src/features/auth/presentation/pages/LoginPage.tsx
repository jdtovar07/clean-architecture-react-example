import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LoginForm } from "../components/LoginForm";
import { cn } from "@/common/presentation/lib/utils";

export function LoginPage() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/welcome" replace />;
  }

  return (
    <main
      className={cn(
        "min-h-screen flex items-center justify-center p-4 sm:p-6",
        "bg-[#E5EDF9]"
      )}
    >
      <LoginForm />
    </main>
  );
}
