import type { AppRoute } from "@/app/router/route-type";
import AttendanceDetailPages from "@/modules/attendance/pages/AttendanceDetailPages";
import AttendanceEditPages from "@/modules/attendance/pages/AttendanceEditPages";
import AttendanceListPages from "@/modules/attendance/pages/AttendanceListPages";
import StudentListPages from "@/modules/student/pages/StudentListPages";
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
      element: <AttendanceListPages />,
    },
    {
      path: "id/edit",
      element: <AttendanceEditPages />,
    },
    {
      path: ":id",
      element: <AttendanceDetailPages />,
    },
  ],
};
