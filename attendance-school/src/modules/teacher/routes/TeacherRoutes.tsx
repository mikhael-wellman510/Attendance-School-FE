import type { AppRoute } from "@/app/router/route-type";
import DashboardDetailPages from "@/modules/dashboard/pages/DashboardDetailPages";
import DashboardEditPages from "@/modules/dashboard/pages/DashboardEditPages";
import DashboardListPages from "@/modules/dashboard/pages/DashboardListPages";
import TeacherDetailPages from "@/modules/teacher/pages/TeacherDetailPages";
import TeacherEditPages from "@/modules/teacher/pages/TeacherEditPages";
import TeacherListPages from "@/modules/teacher/pages/TeacherListPages";
import { Role } from "@/shared/constants/roles";

export const teacherRoutes: AppRoute = {
  id: "teacher",

  path: "teacher",

  label: "Teacher",

  icon: "teacher-icon",

  roles: [Role.ADMIN],

  showInSidebar: true,

  order: 3,

  children: [
    {
      index: true,
      element: <TeacherListPages />,
    },
    // {
    //   path: "create",
    //   element: <StudentCreatePage />,
    // },
    {
      path: ":id",
      element: <TeacherDetailPages />,
    },
    {
      path: ":id/edit",
      element: <TeacherEditPages />,
    },
  ],
};
