import type { AppRoute } from "@/app/router/route-type";
import DashboardDetailPages from "@/modules/dashboard/pages/DashboardDetailPages";
import DashboardEditPages from "@/modules/dashboard/pages/DashboardEditPages";
import DashboardListPages from "@/modules/dashboard/pages/DashboardListPages";
import TeacherDetailPages from "@/modules/teacher/pages/TeacherDetailPages";
import TeacherEditPages from "@/modules/teacher/pages/TeacherEditPages";
import TeacherListPages from "@/modules/teacher/pages/TeacherListPages";
import {
  TeacherDetailPageLazy,
  TeacherEditPageLazy,
  TeacherPageLazy,
} from "@/modules/teacher/teacher-lazy";
import { Role } from "@/shared/constants/roles";
import { GiTeacher } from "react-icons/gi";

export const teacherRoutes: AppRoute = {
  id: "teacher",

  path: "teacher",

  label: "Teacher",

  icon: GiTeacher,

  roles: [Role.SUPER_ADMIN],

  showInSidebar: true,

  order: 3,

  children: [
    {
      index: true,
      Component: TeacherPageLazy,
    },
    // {
    //   path: "create",
    //   element: <StudentCreatePage />,
    // },
    {
      path: ":id",
      Component: TeacherDetailPageLazy,
    },
    {
      path: ":id/edit",
      Component: TeacherEditPageLazy,
    },
  ],
};
