import AuthLayout from "@/app/layouts/AuthLayout";
import DashboardLayout from "@/app/layouts/DashboardLayout";
import { authLoader } from "@/app/router/auth-loader";
import { guestLoader } from "@/app/router/guest-loader";
import { roleLoader } from "@/app/router/role-loader";

import { appRoutes } from "@/app/router/route-config";
import { loginAction } from "@/modules/auth/action/login-action";
import LoginPage from "@/modules/auth/pages/LoginPage";
import ForbiddenPages from "@/modules/forbidden/pages/ForbiddenPages";
import NotFoundPages from "@/modules/forbidden/pages/NotFoundPages";
import { createBrowserRouter, redirect } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/login",

    Component: AuthLayout,

    loader: guestLoader,

    children: [
      {
        index: true,

        Component: LoginPage,

        action: loginAction,
      },
    ],
  },

  {
    path: "/",

    loader: authLoader,

    Component: DashboardLayout,

    children: [
      {
        index: true,
        loader: () => redirect("/dashboard"),
      },

      ...appRoutes.map(({ roles, ...route }) => ({
        ...route,
        loader: roleLoader(roles),
      })),
    ],
  },

  {
    path: "/403",

    element: <ForbiddenPages />,
  },

  {
    path: "*",

    element: <NotFoundPages />,
  },
]);
