import type { RouteObject } from "react-router";
import DashboardPages from "../../../features/dashboard/pages/DashboardPages";

import CreatePages from "../../../features/students/pages/CreateStudentPages";
import DetailPages from "../../../features/students/pages/DetailStudentPages";
import StudentPages from "../../../features/students/pages/StudentPages";
import AttendancePages from "../../../features/attendance/pages/AttendancePages";
import AttendanceListPages from "../../../features/attendance/pages/AttendanceListPages";
import ReportPages from "../../../features/report/pages/ReportPages";
import TeacherPages from "../../../features/teacher/pages/TeacherPages";
import ClassesPages from "../../../features/classes/pages/ClassesPages";

export const adminRoutes: RouteObject[] = [
  {
    path: "/dashboard",
    element: <DashboardPages />,
  },
  {
    path: "/students",
    children: [
      {
        index: true,
        element: <StudentPages />,
      },
      {
        path: "create",
        element: <CreatePages />,
      },
      {
        path: "id",
        element: <DetailPages />,
      },
    ],
  },
  {
    path: "/attendance",
    children: [
      {
        index: true,
        element: <AttendancePages />,
      },
      {
        path: "attendanceListPage",
        element: <AttendanceListPages />,
      },
    ],
  },
  {
    path: "/report",
    element: <ReportPages />,
  },
  {
    path: "teacher",
    element: <TeacherPages />,
  },
  {
    path: "classes",
    element: <ClassesPages />,
  },
];
