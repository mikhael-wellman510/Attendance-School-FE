import type { AppRoute } from "@/app/router/route-type";
import {
  DashboardDetailPageLazy,
  DashboardEditPageLazy,
  DashboardPageLazy,
} from "@/modules/dashboard/dashboard-lazy";

import { Role } from "@/shared/constants/roles";

export const dashboardRoutes: AppRoute = {
  id: "dashboard",

  path: "dashboard",

  label: "Dashboard",

  icon: "dashboard-icon",

  roles: [Role.ADMIN, Role.TEACHER, Role.PARENT],

  showInSidebar: true,

  order: 1,

  children: [
    {
      index: true,
      Component: DashboardPageLazy,
    },
    {
      path: ":id",
      Component: DashboardDetailPageLazy,
    },
    {
      path: ":id/edit",
      Component: DashboardEditPageLazy,
    },
  ],
};
