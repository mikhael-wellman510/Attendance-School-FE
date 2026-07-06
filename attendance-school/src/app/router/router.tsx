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
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/login",

    element: <AuthLayout />,

    loader: guestLoader,

    children: [
      {
        index: true,

        element: <LoginPage />,

        action: loginAction,
      },
    ],
  },

  {
    path: "/",

    loader: authLoader,

    element: <DashboardLayout />,

    children: appRoutes.map((route) => ({
      path: route.path,

      loader: roleLoader(route.roles),

      element: route.element,
    })),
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
