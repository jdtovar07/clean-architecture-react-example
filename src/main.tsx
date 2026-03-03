import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { AuthRepositoryProvider } from "./features/auth/presentation/providers/AuthRepositoryProvider";
import { AuthProvider } from "./features/auth/presentation/context/AuthContext";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthRepositoryProvider>
          <AuthProvider>
            <Toaster />
            <App />
          </AuthProvider>
        </AuthRepositoryProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
);
