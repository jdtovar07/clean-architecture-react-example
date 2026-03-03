import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useAuthRepository } from "../providers/AuthRepositoryProvider";
import { useAuth } from "../context/AuthContext";
import { Login } from "../../application/use-cases/Login";
import type { LoginCredentials } from "../../domain/AuthRepository";

export function useLoginMutation() {
  const navigate = useNavigate();
  const authRepository = useAuthRepository();
  const { setSession } = useAuth();

  const loginUseCase = Login(authRepository);

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => loginUseCase(credentials),
    onSuccess: (session) => {
      setSession(session);
      navigate("/welcome", { replace: true });
    },
  });
}
