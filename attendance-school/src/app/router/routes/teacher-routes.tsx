import type { RouteObject } from "react-router";
import DashboardPages from "../../../features/dashboard/pages/DashboardPages";
import AttendancePages from "../../../features/attendance/pages/AttendancePages";
import StudentPages from "../../../features/students/pages/StudentPages";
import TeacherPages from "../../../features/teacher/pages/TeacherPages";
import ClassesPages from "../../../features/classes/pages/ClassesPages";

export const teacherRoutes: RouteObject[] = [
  {
    path: "/dashboard",
    element: <DashboardPages />,
  },
  {
    path: "/attendance",
    element: <AttendancePages />,
  },
  {
    path: "/students",
    element: <StudentPages />,
  },
  {
    path: "/teacher",
    element: <TeacherPages />,
  },
  {
    path: "/class",
    element: <ClassesPages />,
  },
];
