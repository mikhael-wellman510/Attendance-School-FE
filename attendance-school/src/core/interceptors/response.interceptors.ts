import { apiClient } from "@/core/network/api-client";
import { tokenStorage } from "@/core/storage/token-storage";
import { sessionService } from "@/modules/auth/services/session-service";
import { refreshTokenUseCase } from "@/modules/auth/usecases/login.usecase";
import type { AxiosError } from "axios";

export const responseSuccess = (response: any) => {
  return response;
};

let isRefreshing = false;

let queue: Array<() => void> = [];

export const responseError = async (error: AxiosError) => {
  const originalRequest: any = error.config;

  if (error.response?.status !== 401 || originalRequest._retry) {
    return Promise.reject(error);
  }

  originalRequest._retry = true;

  if (isRefreshing) {
    return new Promise((resolve) => {
      queue.push(() => resolve(apiClient(originalRequest)));
    });
  }

  isRefreshing = true;

  try {
    const refreshToken = tokenStorage.getRefreshToken();
    const response = await refreshTokenUseCase({
      refreshToken: refreshToken,
    });

    console.log("000------ Call resfresh token -----000");

    tokenStorage.setToken(response.accessToken, response.refreshToken);

    originalRequest.headers.Authorization = `Bearer ${response.accessToken}`;

    queue.forEach((cb) => cb());
    queue = [];

    return apiClient(originalRequest);
  } catch (err) {
    tokenStorage.remove();

    sessionService.clear();

    return Promise.reject(err);
  } finally {
    isRefreshing = false;
  }
};
