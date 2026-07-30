import type { Role } from "@/shared/constants/roles";

export interface User {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: Role;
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
  refreshToken: string;
  tokenType: string;
  userProfile: UserProfile;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: Role;
}

export interface RefreshTokenRequest {
  refreshToken: string | null;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
}
