import ActivityPages from "@/modules/activity/pages/ActivityPages";
import AttendancePages from "@/modules/attendance/pages/AttendancePages";
import BackupPages from "@/modules/backup/pages/BackupPages";
import DashboardPages from "@/modules/dashboard/pages/DashboardPages";
import DevicePages from "@/modules/Device/pages/DevicePages";
import NotificationPages from "@/modules/notification/NotificationPages";
import ReportPages from "@/modules/reports/pages/ReportPages";
import SettingPages from "@/modules/setting/pages/SettingPages";
import StudentPages from "@/modules/student/pages/StudentPages";
import TeacherPages from "@/modules/teacher/pages/TeacherPages";
import UserRole from "@/modules/user-role/pages/UserRole";
import { Role } from "@/shared/constants/roles";

export interface AppRoute {
  path: string;

  label: string;

  element: React.ReactNode;

  roles: Role[];
}

export const appRoutes: AppRoute[] = [
  {
    path: "",

    label: "Dashboard",

    element: <DashboardPages />,

    roles: [Role.ADMIN, Role.TEACHER, Role.PARENT],
  },

  {
    path: "students",

    label: "Students",

    element: <StudentPages />,

    roles: [Role.ADMIN, Role.TEACHER],
  },

  {
    path: "teachers",

    label: "Teachers",

    element: <TeacherPages />,

    roles: [Role.ADMIN],
  },

  {
    path: "attendance",

    label: "Attendance",

    element: <AttendancePages />,

    roles: [Role.ADMIN, Role.TEACHER],
  },
  {
    path: "devices",

    label: "Devices",

    element: <DevicePages />,

    roles: [Role.ADMIN],
  },
  {
    path: "reports",

    label: "Reports",

    element: <ReportPages />,

    roles: [Role.ADMIN, Role.TEACHER],
  },

  {
    path: "notification",

    label: "Notification",

    element: <NotificationPages />,

    roles: [Role.PARENT],
  },

  {
    path: "setting",

    label: "Setting",

    element: <SettingPages />,

    roles: [Role.ADMIN, Role.TEACHER],
  },

  {
    path: "user-role",

    label: "User & Role",

    element: <UserRole />,

    roles: [Role.ADMIN],
  },

  {
    path: "activity",

    label: "Activity",

    element: <ActivityPages />,

    roles: [Role.ADMIN, Role.TEACHER],
  },
  {
    path: "backup",

    label: "Backup",

    element: <BackupPages />,

    roles: [Role.ADMIN],
  },
];
