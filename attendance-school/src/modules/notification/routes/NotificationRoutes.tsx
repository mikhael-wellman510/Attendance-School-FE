import type { AppRoute } from "@/app/router/route-type";

import {
  NotificationDetailPageLazy,
  NotificationEditPageLazy,
  NotificationPageLazy,
} from "@/modules/notification/notification-lazy";
import { Role } from "@/shared/constants/roles";

export const notificationRoutes: AppRoute = {
  id: "notification",

  path: "notification",

  label: "Notification",

  icon: "notification-icon",

  roles: [Role.PARENT],

  showInSidebar: true,

  order: 7,

  children: [
    {
      index: true,
      Component: NotificationPageLazy,
    },
    // {
    //   path: "create",
    //   element: <StudentCreatePage />,
    // },
    {
      path: ":id",
      Component: NotificationDetailPageLazy,
    },
    {
      path: ":id/edit",
      Component: NotificationEditPageLazy,
    },
  ],
};
