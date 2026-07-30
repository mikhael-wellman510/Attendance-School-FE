import { apiClient, refreshClient } from "@/core/network/api-client";
import type {
  LoginRequest,
  LoginResponse,
  RefreshTokenRequest,
  RefreshTokenResponse,
  User,
} from "../types/auth.types";
import type { ApiResponse } from "@/shared/types/api-response";

export const loginApi = async (req: LoginRequest): Promise<LoginResponse> => {
  const { data } = await apiClient.post<ApiResponse<LoginResponse>>(
    "/auth/login",
    req,
  );

  return data.data;
};

export const refreshTokenApi = async (
  req: RefreshTokenRequest,
): Promise<RefreshTokenResponse> => {
  const { data } = await refreshClient.post<ApiResponse<RefreshTokenResponse>>(
    "/auth/refreshToken",
    req,
  );

  console.log("--- success refresh token -- : ", data);

  return data.data;
};

export const getMeApi = async (): Promise<User> => {
  const { data } = await apiClient.get<ApiResponse<User>>("/auth/getMe");

  return data.data;
};

// export const forgotPassword = async (email: string) => {
//   const { data } = await apiClient.post("/auth/forgot-password", {
//     email,
//   });

//   console.log("data : ", data);
// };
