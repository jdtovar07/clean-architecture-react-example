import type {
  AuthRepository,
  AuthSession,
  LoginCredentials,
} from "../../domain/AuthRepository";

export function Login(authRepository: AuthRepository) {
  return async (credentials: LoginCredentials): Promise<AuthSession> => {
    const result = await authRepository.login(credentials);
    if (!result.ok) throw result.error;
    return result.value;
  };
}
