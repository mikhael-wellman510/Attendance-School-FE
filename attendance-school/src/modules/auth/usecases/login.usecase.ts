import { authRepository } from "../repository/auth.repository";

import type { LoginRequest, LoginResponse } from "../types/auth.types";

import { sessionService } from "@/modules/auth/services/session-service";

export const loginUseCase = async (
  payload: LoginRequest,
): Promise<LoginResponse> => {
  const session = await authRepository.login(payload);

  sessionService.create(session);

  return session;
};

export const logoutUseCase = () => {
  sessionService.clear();
};
