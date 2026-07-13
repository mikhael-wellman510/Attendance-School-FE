import { tokenStorage } from "@/core/storage/token-storage";

import { useAuthStore } from "../store/auth.store";

import type { Session } from "../types/auth.types";

// Ini zustand

export const sessionService = {
  create(session: Session) {
    tokenStorage.set(session.accessToken);

    useAuthStore.getState().login(session.accessToken, session.user);
  },

  clear() {
    tokenStorage.remove();

    useAuthStore.getState().logout();
  },

  getUser() {
    return useAuthStore.getState().user;
  },

  getToken() {
    return tokenStorage.get();
  },

  isAuthenticated() {
    return Boolean(tokenStorage.get());
  },
};
