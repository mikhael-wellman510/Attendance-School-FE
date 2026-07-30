import { tokenStorage } from "@/core/storage/token-storage";

import { useAuthStore } from "../store/auth.store";

import type { LoginResponse, Session } from "../types/auth.types";
import { getMeUseCase } from "@/modules/auth/usecases/login.usecase";

// Ini zustand

export const sessionService = {
  create(res: LoginResponse) {
    // Set Ke Local storage
    tokenStorage.setAccessToken(res.accessToken);
    tokenStorage.setRefreshToken(res.refreshToken);

    console.log("Res session service create : ", res);

    // Set ke State Management
    useAuthStore
      .getState()
      .login(res.accessToken, res.refreshToken, res.userProfile);
  },

  async initialize() {
    const authStore = useAuthStore.getState();

    if (authStore.user) {
      console.log("User Available");
      return;
    }

    // Call api get me
    const profile = await getMeUseCase();
    console.log("Call api get Me");

    authStore.setUser(profile);
  },

  clear() {
    tokenStorage.remove();
    useAuthStore.getState().logout();
  },

  getUser() {
    return useAuthStore.getState().user;
  },

  getToken() {
    return tokenStorage.getAccessToken();
  },

  isAuthenticated() {
    return Boolean(tokenStorage.getAccessToken());
  },
};
