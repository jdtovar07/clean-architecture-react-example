import { useState } from "react";
import { Button } from "@/common/presentation/components/ui/button";
import { Input } from "@/common/presentation/components/ui/input";
import { cn } from "@/common/presentation/lib/utils";
import { toast } from "sonner";
import { useLoginMutation } from "../mutations/useLoginMutation";

const TEST_USERS = [
  { email: "admin@sistema.com", role: "AdminSistema" },
  { email: "maria@empresa.com", role: "Evaluador" },
  { email: "juan@empresa.com", role: "Revisor" },
  { email: "carlos@empresa.com", role: "AdminInstrumento" },
];
const TEST_PASSWORD = "password123";

export function LoginForm() {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const loginMutation = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameOrEmail.trim() || !password) {
      toast.error("Completa usuario/correo y contraseña");
      return;
    }
    try {
      await loginMutation.mutateAsync({ usernameOrEmail: usernameOrEmail.trim(), password });
      toast.success("Sesión iniciada correctamente");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al iniciar sesión");
    }
  };

  return (
    <div
      className={cn(
        "w-full max-w-md mx-auto rounded-2xl bg-card text-card-foreground",
        "p-6 sm:p-8",
        "shadow-[0_24px_50px_rgba(30,58,138,0.20)]"
      )}
    >
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Iniciar sesión
      </h1>
      <p className="text-sm text-muted-foreground mt-1 mb-6">
        Ingresa tus credenciales para acceder al sistema.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="usernameOrEmail"
            className="text-sm font-medium text-foreground"
          >
            Usuario o correo electrónico
          </label>
          <Input
            id="usernameOrEmail"
            type="text"
            autoComplete="username email"
            placeholder="admin@sistema.com"
            value={usernameOrEmail}
            onChange={(e) => setUsernameOrEmail(e.target.value)}
            disabled={loginMutation.isPending}
            className="w-full rounded-md"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="password"
            className="text-sm font-medium text-foreground"
          >
            Contraseña
          </label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loginMutation.isPending}
            className="w-full rounded-md"
          />
        </div>
        <Button
          type="submit"
          className={cn(
            "w-full rounded-md font-medium",
            "bg-[#1E3A8A] hover:bg-[#1D4ED8] text-white"
          )}
          disabled={loginMutation.isPending}
        >
          {loginMutation.isPending ? "Iniciando sesión…" : "Iniciar sesión"}
        </Button>
      </form>

      <div className="mt-6 rounded-xl bg-[#EEF2FF]/70 px-4 py-4">
        <p className="text-sm font-medium text-foreground mb-2">
          Usuarios de prueba:
        </p>
        <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
          {TEST_USERS.map(({ email, role }) => (
            <li key={email}>
              <span className="font-mono">{email}</span> ({role})
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted-foreground mt-2">
          Contraseña: <span className="font-mono">{TEST_PASSWORD}</span>
        </p>
      </div>
    </div>
  );
}
