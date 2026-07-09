import { appRoutes } from "@/app/router/route-config";
import { useAuthStore } from "@/modules/auth/store/auth.store";

import { NavLink } from "react-router";

export default function Sidebar() {
  const user = useAuthStore((state) => state.user);

  if (!user) return null;

  const menus = appRoutes
    .filter((route) => route.showInSidebar && route.roles.includes(user.role))
    .sort((a, b) => a.order - b.order);

  return (
    <aside>
      {menus.map((route) => {
        const icon = route.icon;

        return (
          <NavLink key={route.id} to={`/${route.path}`}>
            <p>Img : {icon}</p>

            <span>{route.label}</span>
          </NavLink>
        );
      })}
    </aside>
  );
}
