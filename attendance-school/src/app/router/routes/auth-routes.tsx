import type { RouteObject } from "react-router";
import LoginPages from "../../../features/auth/pages/LoginPages";

export const authRoutes: RouteObject[] = [
  {
    path: "/",
    element: <LoginPages />,
  },
];
