import type { AppRoute } from "@/app/router/route-type";
import { activityRoutes } from "@/modules/activity/routes/ActivityRoutes";

import { attendanceRoutes } from "@/modules/attendance/routes/AttendanceRoutes";

import { backupRoutes } from "@/modules/backup/routes/BackupRoutes";

import { dashboardRoutes } from "@/modules/dashboard/routes/DashboardRoutes";

import { deviceRoutes } from "@/modules/Device/routes/DeviceRoutes";

import { notificationRoutes } from "@/modules/notification/routes/NotificationRoutes";

import { reportRoutes } from "@/modules/reports/routes/ReportRoutes";

import { settingRoutes } from "@/modules/setting/routes/SettingRoutes";

import { studentRoutes } from "@/modules/student/routes/StudentRoutes";

import { teacherRoutes } from "@/modules/teacher/routes/TeacherRoutes";

import { userRoleRoutes } from "@/modules/user-role/routes/UserRoleRoutes";

export const appRoutes: AppRoute[] = [
  dashboardRoutes,
  studentRoutes,
  teacherRoutes,
  // attendanceRoutes,
  // deviceRoutes,
  // reportRoutes,
  // notificationRoutes,
  settingRoutes,
  // userRoleRoutes,
  // activityRoutes,
  // backupRoutes,
];
