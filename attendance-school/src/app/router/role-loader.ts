import { sessionService } from "@/modules/auth/services/session-service";
import type { Role } from "@/shared/constants/roles";
import { redirect } from "react-router";

/*
 ini akan ada pengecekan roles,
 jika dia masuk ke path yg bukan roles nya , 
 maka dia akan redirect ke login , 
 yg mana di login , nnti dia akan cek auth loader, 
 yg mana jika di auth loader token masih ada , 
 dia akan redirect ke Dashboard
*/
export function roleLoader(roles: Role[]) {
  return () => {
    const user = sessionService.getUser();

    if (!user) {
      console.log("xx-- user not found --xx");

      throw redirect("/login");
    }

    if (!roles.includes(user.role)) {
      console.log("--- forbidden --");

      throw redirect("/403");
    }

    return null;
  };
}
