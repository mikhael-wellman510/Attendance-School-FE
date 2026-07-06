import { sessionService } from "@/modules/auth/services/session-service";
import type { Role } from "@/shared/constants/roles";
import { redirect } from "react-router";

export function roleLoader(roles: Role[]) {
  return async () => {
    const user = sessionService.getUser();

    if (!user) {
      throw redirect("/login");
    }

    if (!roles.includes(user.role)) {
      throw redirect("/403");
    }

    return null;
  };
}
