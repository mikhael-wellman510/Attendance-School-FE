import env from "@/config/env";
import { requestInterceptor } from "@/core/interceptors/request.interceptors";
import {
  responseError,
  responseSuccess,
} from "@/core/interceptors/response.interceptors";
import axios from "axios";

export const apiClient = axios.create({
  baseURL: env.API_URL,

  timeout: env.TIMEOUT,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export const refreshClient = axios.create({
  baseURL: env.API_URL,
});

apiClient.interceptors.request.use(requestInterceptor);

apiClient.interceptors.response.use(responseSuccess, responseError);
