import { api } from "./api";
import type { ApiResponse, User } from "@/types";

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export async function register(input: RegisterInput): Promise<User> {
  const { data } = await api.post<ApiResponse<User>>("/api/auth/register", input);
  return data.data;
}

export async function login(input: LoginInput): Promise<User> {
  const { data } = await api.post<ApiResponse<User>>("/api/auth/login", input);
  return data.data;
}

export async function logout(): Promise<void> {
  await api.post("/api/auth/logout");
}

export async function getMe(): Promise<User> {
  const { data } = await api.get<ApiResponse<User>>("/api/auth/me");
  return data.data;
}
