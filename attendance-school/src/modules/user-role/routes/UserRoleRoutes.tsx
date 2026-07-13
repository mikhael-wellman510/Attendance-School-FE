import type { AppRoute } from "@/app/router/route-type";

import UserRole from "@/modules/user-role/pages/UserRole";
import { UserRoleLazy } from "@/modules/user-role/user-role-lazy";
import { Role } from "@/shared/constants/roles";

export const userRoleRoutes: AppRoute = {
  id: "user-role",

  path: "user-role",

  label: "User & Role",

  icon: "user-role-icon",

  roles: [Role.ADMIN],

  showInSidebar: true,

  order: 9,

  children: [
    {
      index: true,
      Component: UserRoleLazy,
    },
    // // {
    // //   path: "create",
    // //   element: <StudentCreatePage />,
    // // },
    // {
    //   path: ":id",
    //   element: <DashboardDetailPages />,
    // },
    // {
    //   path: ":id/edit",
    //   element: <DashboardEditPages />,
    // },
  ],
};
