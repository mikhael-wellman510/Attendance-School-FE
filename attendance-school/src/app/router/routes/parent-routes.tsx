import type { RouteObject } from "react-router";
import AttendancePages from "../../../features/attendance/pages/AttendancePages";
import ClassesPages from "../../../features/classes/pages/ClassesPages";

export const parentRoutes: RouteObject[] = [
  {
    path: "/attendance",
    element: <AttendancePages />,
  },
  {
    path: "/classes",
    element: <ClassesPages />,
  },
];
