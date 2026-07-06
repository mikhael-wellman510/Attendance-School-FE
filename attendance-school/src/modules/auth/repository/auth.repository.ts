import { loginApi } from "../api/auth.api";

import type { LoginRequest, LoginResponse } from "../types/auth.types";

export const authRepository = {
  login(payload: LoginRequest): Promise<LoginResponse> {
    return loginApi(payload);
  },
};
