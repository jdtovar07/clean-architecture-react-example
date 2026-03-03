import type { Result } from "@/common/domain/errors/Result";

export type LoginCredentials = {
  usernameOrEmail: string;
  password: string;
};

export type AuthSession = {
  token: string;
  user?: {
    username?: string;
    email?: string;
  };
};

export interface AuthRepository {
  login(credentials: LoginCredentials): Promise<Result<AuthSession, Error>>;
}
