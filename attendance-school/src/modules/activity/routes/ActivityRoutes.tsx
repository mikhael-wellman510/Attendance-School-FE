import type { AppRoute } from "@/app/router/route-type";
import ActivityPages from "@/modules/activity/pages/ActivityPages";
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
      element: <ActivityPages />,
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
