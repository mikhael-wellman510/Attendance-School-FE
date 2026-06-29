import { createBrowserRouter } from "react-router";
import GuestRoute from "./guest-route";
import AuthLayout from "../layout/AuthLayout";

import ProtectedRoute from "./protected-route";
import { authRoutes } from "./routes/auth-routes";
import { RoleRoute } from "./role-route";
import { ROLES } from "../../shared/constant/role";
import { adminRoutes } from "./routes/admin-routes";
import { teacherRoutes } from "./routes/teacher-routes";
import { parentRoutes } from "./routes/parent-routes";
import ForbiddenPage from "../../pages/ForbiddenPage";
import NotFoundPages from "../../pages/NotFoundPages";

export const router = createBrowserRouter([
  /*
    Guest  Router
    */

  {
    element: <GuestRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: authRoutes,
      },
    ],
  },

  /*
   Protected routes
  */

  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <RoleRoute roles={[ROLES.ADMIN]} />,
        children: adminRoutes,
      },
      {
        element: <RoleRoute roles={[ROLES.TEACHER]} />,
        children: teacherRoutes,
      },
      {
        element: <RoleRoute roles={[ROLES.PARENT]} />,
        children: parentRoutes,
      },
    ],
  },
  {
    path: "/403",
    element: <ForbiddenPage />,
  },
  {
    path: "*",
    element: <NotFoundPages />,
  },
]);
