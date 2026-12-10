import { postJson } from '../../shared/api/httpClient';
import type { User } from '../../shared/types/auth';

export type AuthResponse = {
  token: string;
  user: User;
};

export type LoginInput = { email: string; password: string };

export type RegisterInput = { name: string; email: string; password: string };

export function login(input: LoginInput): Promise<AuthResponse> {
  return postJson<AuthResponse>('/api/auth/login', input);
}

export function registerAccount(input: RegisterInput): Promise<AuthResponse> {
  return postJson<AuthResponse>('/api/auth/register', input);
}

export function logout(): Promise<void> {
  return postJson<void>('/api/auth/logout');
}
