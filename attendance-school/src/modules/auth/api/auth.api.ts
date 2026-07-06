import { apiClient } from "@/core/network/api-client";
import type { LoginRequest, LoginResponse, User } from "../types/auth.types";
import type { ApiResponse } from "@/shared/types/api-response";

export const loginApi = async (
  payload: LoginRequest,
): Promise<LoginResponse> => {
  const { data } = await apiClient.post<ApiResponse<LoginResponse>>(
    "/auth/login",
    payload,
  );

  console.log("data : ", data);

  return data.data;
};

export const getMe = async (): Promise<User> => {
  const { data } = await apiClient.get<ApiResponse<User>>("/auth/me");

  return data.data;
};

export const forgotPassword = async (email: string) => {
  const { data } = await apiClient.post("/auth/forgot-password", {
    email,
  });

  console.log("data : ", data);
};
