import { sessionService } from "@/modules/auth/services/session-service";
import { redirect } from "react-router";

export async function authLoader() {
  const isLogin = sessionService.isAuthenticated();

  if (!isLogin) {
    throw redirect("/login");
  }

  return null;
}
