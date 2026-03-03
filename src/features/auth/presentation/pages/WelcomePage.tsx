import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "@/common/presentation/components/ui/button";
import { cn } from "@/common/presentation/lib/utils";

export function WelcomePage() {
  const { session, isAuthenticated, setSession } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const displayName =
    session?.user?.username ??
    session?.user?.email ??
    "Usuario";

  return (
    <main
      className={cn(
        "min-h-screen flex flex-col items-center justify-center bg-background p-4",
        "sm:p-6"
      )}
    >
      <div
        className={cn(
          "w-full max-w-md rounded-xl bg-card text-card-foreground shadow-lg border border-border",
          "p-6 sm:p-8 text-center",
          "shadow-[0_20px_40px_rgba(30,58,138,0.16)]"
        )}
      >
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Bienvenido
        </h1>
        <p className="text-muted-foreground mt-2">
          Has iniciado sesión correctamente.
          {displayName && (
            <span className="block mt-1 font-medium text-foreground">
              {displayName}
            </span>
          )}
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setSession(null)}
        >
          Cerrar sesión
        </Button>
      </div>
    </main>
  );
}
