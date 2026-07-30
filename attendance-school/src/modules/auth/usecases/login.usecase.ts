import { authRepository } from "../repository/auth.repository";

import type {
  LoginRequest,
  LoginResponse,
  RefreshTokenRequest,
  RefreshTokenResponse,
  User,
  UserProfile,
} from "../types/auth.types";

import { sessionService } from "@/modules/auth/services/session-service";

export const loginUseCase = async (
  req: LoginRequest,
): Promise<LoginResponse> => {
  const session = await authRepository.login(req);

  console.log("session : ", session);

  // Set data access token dan refresh token ke state
  sessionService.create(session);

  return session;
};

export const refreshTokenUseCase = async (
  req: RefreshTokenRequest,
): Promise<RefreshTokenResponse> => {
  const refreshToken = await authRepository.refreshToken(req);

  return refreshToken;
};

export const getMeUseCase = async (): Promise<UserProfile> => {
  const getMe = await authRepository.getMe();
  console.log("-- call get me use Case ---");

  return getMe;
};

export const logoutUseCase = () => {
  sessionService.clear();
};
