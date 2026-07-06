import { sessionService } from "@/modules/auth/services/session-service";
import { redirect } from "react-router";

//
export async function guestLoader() {
  console.log("guest loader");

  console.log("session is auth : ", sessionService.isAuthenticated());

  if (sessionService.isAuthenticated()) {
    throw redirect("/");
  }

  return null;
}
