import { sessionService } from "@/modules/auth/services/session-service";
import type { Role } from "@/shared/constants/roles";
import { redirect } from "react-router";

export function roleLoader(roles: Role[]) {
  console.log("role loader", roles);

  return () => {
    console.log("d");

    const user = sessionService.getUser();

    console.log("user : ");

    if (!user) {
      throw redirect("/login");
    }

    console.log("hasil role : ", !roles.includes(user.role));

    if (!roles.includes(user.role)) {
      console.log("masuk sini");

      throw redirect("/403");
    }

    return null;
  };
}
