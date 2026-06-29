import { ROLES } from "../constant/role";

export const menus = [
  {
    label: "Dashboard",
    path: "/dashboard",
    roles: [ROLES.ADMIN, ROLES.PARENT, ROLES.TEACHER],
  },
  {
    label: "Students",
    path: "/students",
    roles: [ROLES.ADMIN, ROLES.TEACHER],
  },
  {
    label: "Attendance",
    path: "attendance",
    roles: [ROLES.ADMIN, ROLES.TEACHER],
  },
  {
    label: "Report",
    path: "/report",
    roles: [ROLES.ADMIN],
  },
  {
    label: "Teacher",
    path: "/teacher",
    roles: [ROLES.ADMIN, ROLES.TEACHER],
  },
  {
    label: "Classes",
    path: "/classes",
    ROLES: [ROLES.ADMIN, ROLES.TEACHER, ROLES.PARENT],
  },
];
