import type { User, UserProfile } from "@/modules/auth/types/auth.types";
import { create } from "zustand";

// ini zutand
interface AuthState {
  user: UserProfile | null;

  accessToken: string | null;

  refreshToken: string | null;

  isAuthenticated: boolean;
  setUser: (user: User) => void;

  login: (accessToken: string, refreshToken: string, user: UserProfile) => void;

  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,

  accessToken: null,

  refreshToken: null,

  isAuthenticated: false,

  setUser: (user: UserProfile) =>
    set({
      user,
    }),

  login: (accessToken: string, refreshToken: string, user: UserProfile) =>
    set({
      user,

      accessToken: accessToken,

      refreshToken: refreshToken,

      isAuthenticated: true,
    }),

  logout: () =>
    set({
      user: null,

      accessToken: null,

      refreshToken: null,

      isAuthenticated: false,
    }),
}));
