import type { Role } from "@/shared/constants/roles";
import type { IconType } from "react-icons/lib";
import type { RouteObject } from "react-router";

export interface AppRoute {
  id: string;
  path: string;
  label: string;
  icon: IconType;
  roles: Role[];
  showInSidebar: boolean;
  order: number;
  children: RouteObject[];
}
