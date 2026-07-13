import { useMutation } from "@tanstack/react-query";

import { loginUseCase, logoutUseCase } from "../usecases/login.usecase";

export const useLogin = () =>
  useMutation({
    mutationFn: loginUseCase,
  });

export const useLogout = () => {
  return {
    logout: logoutUseCase,
  };
};
