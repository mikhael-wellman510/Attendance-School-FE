import type { Role } from "@/shared/constants/roles";

export interface User {
  id: number;

  name: string;

  role: Role;
}
