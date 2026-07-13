import type { AppRoute } from "@/app/router/route-type";
import { ActivityPageLazy } from "@/modules/activity/lazy";

import { Role } from "@/shared/constants/roles";

export const activityRoutes: AppRoute = {
  id: "activity",

  path: "activity",

  label: "Activity",

  icon: "activity-icon",

  roles: [Role.ADMIN, Role.TEACHER],

  showInSidebar: true,

  order: 10,

  children: [
    {
      index: true,
      // ini ambil dari lazy
      Component: ActivityPageLazy,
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
