import { getMeApi, loginApi, refreshTokenApi } from "../api/auth.api";

import type {
  LoginRequest,
  LoginResponse,
  RefreshTokenRequest,
  RefreshTokenResponse,
  User,
} from "../types/auth.types";

export const authRepository = {
  login(req: LoginRequest): Promise<LoginResponse> {
    return loginApi(req);
  },

  refreshToken(req: RefreshTokenRequest): Promise<RefreshTokenResponse> {
    return refreshTokenApi(req);
  },

  getMe(): Promise<User> {
    return getMeApi();
  },
};
