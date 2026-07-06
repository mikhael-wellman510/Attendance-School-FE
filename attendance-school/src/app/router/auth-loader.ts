import { getMe } from "@/modules/auth/api/auth.api";
import { sessionService } from "@/modules/auth/services/session-service";
import { useAuthStore } from "@/modules/auth/store/auth.store";
import { redirect } from "react-router";

export async function authLoader() {
  console.log("auth loader");

  const token = sessionService.getToken();

  console.log("token", token);

  if (!token) {
    throw redirect("/login");
  }

  const store = useAuthStore.getState();

  console.log("store : ", store);

  if (!store.user) {
    try {
      console.log("Auht Get Me ---");

      const user = await getMe();

      console.log("user : ", user);

      store.login(token, user);
    } catch {
      sessionService.clear();

      throw redirect("/login");
    }
  }

  return null;
}
