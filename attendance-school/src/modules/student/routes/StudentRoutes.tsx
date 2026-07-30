import type { AppRoute } from "@/app/router/route-type";
import StudentDetailPages from "@/modules/student/pages/StudentDetailPages";
import StudentEditPages from "@/modules/student/pages/StudentEditPages";
import StudentListPages from "@/modules/student/pages/StudentListPages";
import { Role } from "@/shared/constants/roles";
import { PiStudentBold } from "react-icons/pi";

export const studentRoutes: AppRoute = {
  id: "student",

  path: "student",

  label: "Student",

  icon: PiStudentBold,

  roles: [Role.SUPER_ADMIN, Role.TEACHER],

  showInSidebar: true,

  order: 2,

  children: [
    {
      index: true,
      element: <StudentListPages />,
    },
    // {
    //   path: "create",
    //   element: <StudentCreatePage />,
    // },
    {
      path: ":id",
      element: <StudentDetailPages />,
    },
    {
      path: ":id/edit",
      element: <StudentEditPages />,
    },
  ],
};
