import { apiClient } from "@/core/network/api-client";
import type { LoginRequest, LoginResponse } from "../types/auth.types";
import type { ApiResponse } from "@/shared/types/api-response";

export const loginApi = async (
  payload: LoginRequest,
): Promise<LoginResponse> => {
  const { data } = await apiClient.post<ApiResponse<LoginResponse>>(
    "/auth/login",
    payload,
  );

  return data.data;
};

export const forgotPassword = async (email: string) => {
  const { data } = await apiClient.post("/auth/forgot-password", {
    email,
  });

  console.log("data : ", data);
};
