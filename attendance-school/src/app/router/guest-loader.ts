import { sessionService } from "@/modules/auth/services/session-service";
import { redirect } from "react-router";

//
export async function guestLoader() {
  if (sessionService.isAuthenticated()) {
    throw redirect("/");
  }

  return null;
}
