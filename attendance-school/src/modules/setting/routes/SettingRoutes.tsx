import type { AppRoute } from "@/app/router/route-type";
import DashboardDetailPages from "@/modules/dashboard/pages/DashboardDetailPages";
import DashboardEditPages from "@/modules/dashboard/pages/DashboardEditPages";
import DashboardListPages from "@/modules/dashboard/pages/DashboardListPages";
import SettingPages from "@/modules/setting/pages/SettingPages";
import { SettingPageLazy } from "@/modules/setting/setting-lazy";
import { Role } from "@/shared/constants/roles";
import { RiFolderSettingsFill } from "react-icons/ri";

export const settingRoutes: AppRoute = {
  id: "setting",

  path: "setting",

  label: "Setting",

  icon: RiFolderSettingsFill,

  roles: [Role.SUPER_ADMIN, Role.TEACHER],

  showInSidebar: true,

  order: 4,

  children: [
    {
      index: true,
      Component: SettingPageLazy,
    },
    // // {
    // //   path: "create",
    // //   element: <StudentCreatePage />,
    // // },
    // {
    //   path: ":id",
    //   element: <DashboardDetailPages />,
    // },
    // {
    //   path: ":id/edit",
    //   element: <DashboardEditPages />,
    // },
  ],
};
