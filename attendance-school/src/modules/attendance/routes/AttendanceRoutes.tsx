import type { AppRoute } from "@/app/router/route-type";
import {
  AttendanceDetailPageLazy,
  AttendanceEditPageLazy,
  AttendancePageLazy,
} from "@/modules/attendance/attendance-lazy";
import { Role } from "@/shared/constants/roles";

export const attendanceRoutes: AppRoute = {
  id: "attendance",

  path: "attendance",

  label: "Attendance",

  icon: "attendance-icon",

  roles: [Role.ADMIN, Role.TEACHER],

  showInSidebar: true,

  order: 4,

  children: [
    {
      index: true,
      Component: AttendancePageLazy,
    },
    {
      path: "id/edit",
      Component: AttendanceEditPageLazy,
    },
    {
      path: ":id",
      Component: AttendanceDetailPageLazy,
    },
  ],
};
