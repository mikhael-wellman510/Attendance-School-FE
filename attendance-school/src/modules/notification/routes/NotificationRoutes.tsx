import type { AppRoute } from "@/app/router/route-type";
import DashboardDetailPages from "@/modules/dashboard/pages/DashboardDetailPages";
import DashboardEditPages from "@/modules/dashboard/pages/DashboardEditPages";
import DashboardListPages from "@/modules/dashboard/pages/DashboardListPages";
import { Role } from "@/shared/constants/roles";

export const notificationRoutes: AppRoute = {
  id: "notification",

  path: "notification",

  label: "Notification",

  icon: "notification-icon",

  roles: [Role.PARENT],

  showInSidebar: true,

  order: 7,

  children: [
    {
      index: true,
      element: <DashboardListPages />,
    },
    // {
    //   path: "create",
    //   element: <StudentCreatePage />,
    // },
    {
      path: ":id",
      element: <DashboardDetailPages />,
    },
    {
      path: ":id/edit",
      element: <DashboardEditPages />,
    },
  ],
};
