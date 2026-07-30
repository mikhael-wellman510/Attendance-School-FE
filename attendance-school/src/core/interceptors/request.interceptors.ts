import { tokenStorage } from "@/core/storage/token-storage";
import type { InternalAxiosRequestConfig } from "axios";

export const requestInterceptor = (config: InternalAxiosRequestConfig) => {
  const token = tokenStorage.getAccessToken();
  console.log("token interceptors : ", token);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
};
