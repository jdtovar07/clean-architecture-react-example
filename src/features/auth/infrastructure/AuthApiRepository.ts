import { Err, Ok, type Result } from "@/common/domain/errors/Result";
import type {
  AuthRepository,
  AuthSession,
  LoginCredentials,
} from "../domain/AuthRepository";

const AUTH_BASE_URL = "http://localhost:8082";

/** Respuesta esperada del endpoint POST /auth/login (ajustar según API real) */
type LoginApiResponse = {
  token?: string;
  accessToken?: string;
  user?: { username?: string; email?: string };
  username?: string;
  email?: string;
  [key: string]: unknown;
};

function toAuthSession(data: LoginApiResponse): AuthSession {
  // Si el backend no devuelve token todavía, generamos uno temporal
  // para poder considerar al usuario autenticado y mostrar la vista
  // de bienvenida (flujo temporal de confirmación de login).
  const token = data.token ?? data.accessToken ?? "dev-temp-token";

  const username = data.user?.username ?? data.username;
  const email = data.user?.email ?? data.email;

  return {
    token,
    user:
      username || email
        ? {
            username,
            email,
          }
        : undefined,
  };
}

export const AuthApiRepository: AuthRepository = {
  async login(
    credentials: LoginCredentials
  ): Promise<Result<AuthSession, Error>> {
    try {
      const response = await fetch(`${AUTH_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      const data: LoginApiResponse = await response.json().catch(() => ({}));

      if (!response.ok) {
        const message =
          (data as { message?: string }).message ??
          `Error ${response.status}: ${response.statusText}`;
        return Err(new Error(message));
      }

      return Ok(toAuthSession(data));
    } catch (error) {
      return Err(error instanceof Error ? error : new Error(String(error)));
    }
  },
};
