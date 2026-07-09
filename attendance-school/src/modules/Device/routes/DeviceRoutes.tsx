import type { AppRoute } from "@/app/router/route-type";

import DeviceDetailPages from "@/modules/Device/pages/DeviceDetailPages";
import DeviceEditPages from "@/modules/Device/pages/DeviceEditPages";
import DeviceListPages from "@/modules/Device/pages/DeviceListPages";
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
      element: <DeviceListPages />,
    },
    // {
    //   path: "create",
    //   element: <StudentCreatePage />,
    // },
    {
      path: ":id",
      element: <DeviceDetailPages />,
    },
    {
      path: ":id/edit",
      element: <DeviceEditPages />,
    },
  ],
};
