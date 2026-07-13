import type { AppRoute } from "@/app/router/route-type";
import {
  DeviceDetailPageLazy,
  DeviceEditPageLazy,
  DevicePageLazy,
} from "@/modules/Device/device-lazy";

import { Role } from "@/shared/constants/roles";

export const deviceRoutes: AppRoute = {
  id: "device",

  path: "device",

  label: "Device",

  icon: "device-icon",

  roles: [Role.ADMIN],

  showInSidebar: true,

  order: 5,

  children: [
    {
      index: true,
      Component: DevicePageLazy,
    },
    // {
    //   path: "create",
    //   element: <StudentCreatePage />,
    // },
    {
      path: ":id",
      Component: DeviceDetailPageLazy,
    },
    {
      path: ":id/edit",
      Component: DeviceEditPageLazy,
    },
  ],
};
