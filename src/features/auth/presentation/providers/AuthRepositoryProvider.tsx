import React from "react";
import type { AuthRepository } from "../../domain/AuthRepository";
import { AuthApiRepository } from "../../infrastructure/AuthApiRepository";

type ContextType = AuthRepository | null;

type Props = { children: React.ReactNode };

const AuthRepositoryContext = React.createContext<ContextType>(null);

const authRepository = AuthApiRepository;

export function AuthRepositoryProvider({ children }: Props) {
  return (
    <AuthRepositoryContext.Provider value={authRepository}>
      {children}
    </AuthRepositoryContext.Provider>
  );
}

export function useAuthRepository() {
  const repo = React.useContext(AuthRepositoryContext);
  if (!repo) {
    throw new Error(
      "useAuthRepository must be used within AuthRepositoryProvider"
    );
  }
  return repo;
}
