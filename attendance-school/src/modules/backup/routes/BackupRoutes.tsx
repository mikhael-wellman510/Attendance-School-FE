import type { AppRoute } from "@/app/router/route-type";
import BackupPages from "@/modules/backup/pages/BackupPages";

import { Role } from "@/shared/constants/roles";

export const backupRoutes: AppRoute = {
  id: "backup",

  path: "backup",

  label: "backup",

  icon: "backup-icon",

  roles: [Role.ADMIN],

  showInSidebar: true,

  order: 11,

  children: [
    {
      index: true,
      element: <BackupPages />,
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
