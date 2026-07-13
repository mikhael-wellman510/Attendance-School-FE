import type { AppRoute } from "@/app/router/route-type";
import ReportDetailPages from "@/modules/reports/pages/ReportDetailPages";
import ReportEditPages from "@/modules/reports/pages/ReportEditPages";
import ReportListPages from "@/modules/reports/pages/ReportListPages";
import {
  ReportDetailPageLazy,
  ReportEditPageLazy,
  ReportPageLazy,
} from "@/modules/reports/report-lazy";
import { Role } from "@/shared/constants/roles";

export const reportRoutes: AppRoute = {
  id: "report",

  path: "report",

  label: "Report",

  icon: "report-icon",

  roles: [Role.ADMIN, Role.TEACHER],

  showInSidebar: true,

  order: 6,

  children: [
    {
      index: true,
      Component: ReportPageLazy,
    },
    // {
    //   path: "create",
    //   element: <StudentCreatePage />,
    // },
    {
      path: ":id",
      Component: ReportDetailPageLazy,
    },
    {
      path: ":id/edit",
      Component: ReportEditPageLazy,
    },
  ],
};
