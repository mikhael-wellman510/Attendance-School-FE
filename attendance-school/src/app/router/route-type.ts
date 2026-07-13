import type { Role } from "@/shared/constants/roles";
import type { RouteObject } from "react-router";

export interface AppRoute {
  id: string;
  path: string;
  label: string;
  icon: string;
  roles: Role[];
  showInSidebar: boolean;
  order: number;
  children: RouteObject[];
}
