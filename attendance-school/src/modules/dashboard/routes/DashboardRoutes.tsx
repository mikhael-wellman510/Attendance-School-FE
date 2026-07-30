import type { AppRoute } from "@/app/router/route-type";
import {
  DashboardDetailPageLazy,
  DashboardEditPageLazy,
  DashboardPageLazy,
} from "@/modules/dashboard/dashboard-lazy";

import { Role } from "@/shared/constants/roles";
import { AiOutlineDashboard } from "react-icons/ai";

export const dashboardRoutes: AppRoute = {
  id: "dashboard",

  path: "dashboard",

  label: "Dashboard",

  icon: AiOutlineDashboard,

  roles: [Role.SUPER_ADMIN, Role.TEACHER, Role.PARENT],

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
