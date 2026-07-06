import type { User } from "@/modules/auth/types/auth.types";
import { create } from "zustand";

// ini zutand
interface AuthState {
  user: User | null;

  accessToken: string | null;

  isAuthenticated: boolean;

  login: (token: string, user: User) => void;

  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,

  accessToken: null,

  isAuthenticated: false,

  login: (token, user) =>
    set({
      user,

      accessToken: token,

      isAuthenticated: true,
    }),

  logout: () =>
    set({
      user: null,

      accessToken: null,

      isAuthenticated: false,
    }),
}));
