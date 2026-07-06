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
  id: string;

  path: string;

  label: string;

  element: React.ReactNode;

  roles: Role[];

  icon: string;

  showInSidebar: boolean;

  order: number;
}

export const appRoutes: AppRoute[] = [
  {
    id: "dashboard",

    path: "",

    label: "Dashboard",

    element: <DashboardPages />,

    roles: [Role.ADMIN, Role.TEACHER, Role.PARENT],
    icon: "dashboard-icon",
    showInSidebar: true,
    order: 1,
  },

  {
    id: "students",
    path: "students",

    label: "Students",

    element: <StudentPages />,

    roles: [Role.ADMIN, Role.TEACHER],
    icon: "students-icon",
    showInSidebar: true,
    order: 2,
  },

  {
    id: "teachers",
    path: "teachers",

    label: "Teachers",

    element: <TeacherPages />,

    roles: [Role.ADMIN],
    icon: "teachers-icon",
    showInSidebar: true,
    order: 3,
  },

  {
    id: "attendance",
    path: "attendance",

    label: "Attendance",

    element: <AttendancePages />,

    roles: [Role.ADMIN, Role.TEACHER],
    icon: "attendance-icon",
    showInSidebar: true,
    order: 4,
  },
  {
    id: "devices",
    path: "devices",

    label: "Devices",

    element: <DevicePages />,

    roles: [Role.ADMIN],
    icon: "device-icon",
    showInSidebar: true,
    order: 5,
  },
  {
    id: "reports",
    path: "reports",

    label: "Reports",

    element: <ReportPages />,

    roles: [Role.ADMIN, Role.TEACHER],
    icon: "reports-icon",
    showInSidebar: true,
    order: 6,
  },

  {
    id: "notification",
    path: "notification",

    label: "Notification",

    element: <NotificationPages />,

    roles: [Role.PARENT],
    icon: "notification-icon",
    showInSidebar: true,
    order: 7,
  },

  {
    id: "setting",
    path: "setting",

    label: "Setting",

    element: <SettingPages />,

    roles: [Role.ADMIN, Role.TEACHER],
    icon: "setting-icon",
    showInSidebar: true,
    order: 8,
  },

  {
    id: "user-role",
    path: "user-role",

    label: "User & Role",

    element: <UserRole />,

    roles: [Role.ADMIN],
    icon: "user-role-icon",
    showInSidebar: true,
    order: 9,
  },

  {
    id: "activity",
    path: "activity",

    label: "Activity",

    element: <ActivityPages />,

    roles: [Role.ADMIN, Role.TEACHER],
    icon: "activity-icon",
    showInSidebar: true,
    order: 10,
  },
  {
    id: "backup",
    path: "backup",

    label: "Backup",

    element: <BackupPages />,

    roles: [Role.ADMIN],
    icon: "backup-icon",
    showInSidebar: true,
    order: 11,
  },
];
