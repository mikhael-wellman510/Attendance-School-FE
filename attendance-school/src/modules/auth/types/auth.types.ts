import type { Role } from "@/shared/constants/roles";

export interface User {
  id: string;

  fullName: string;

  email: string;

  role: Role;

  avatar?: string;
}

export interface Session {
  accessToken: string;

  user: User;
}

export interface LoginRequest {
  email: string;

  password: string;
}

export interface LoginResponse {
  accessToken: string;

  user: User;
}
