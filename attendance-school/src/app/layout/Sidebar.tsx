import { NavLink } from "react-router";

import { useAuth } from "../context/AuthContext";
import { menus } from "../../shared/config/menu.config";

const Sidebar = () => {
  const { role } = useAuth();

  const filterMenu = menus.filter((menu) => role && menu.roles?.includes(role));
  console.log("filter menu : ", filterMenu);

  return (
    <>
      <div>
        {filterMenu.map((menu) => (
          <NavLink key={menu.path} to={menu.path}>
            {menu.label}
          </NavLink>
        ))}
      </div>
    </>
  );
};

export default Sidebar;
