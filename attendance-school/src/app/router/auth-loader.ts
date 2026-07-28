import { getMe } from "@/modules/auth/api/auth.api";
import { sessionService } from "@/modules/auth/services/session-service";
import { useAuthStore } from "@/modules/auth/store/auth.store";
import { redirect } from "react-router";

/*
1. Ini untuk cek apakah ada token di local storage
sebelum masuk ke bagian dashboard
kalau tidak ada , redirect ke login

2. Dia hanya cek token
untuk mendapatkan data user , dia getMe lagi , dan simpan di store
kenapa data user ga d simpen d local storage ? 
karena nnti dia kalau ganti lagi data nya ga bisa berubah langsung
*/
export async function authLoader() {
  console.log("--- auth loader --");

  const token = sessionService.getToken();

  if (!token) {
    throw redirect("/login");
  }

  const store = useAuthStore.getState();

  if (!store.user) {
    try {
      const user = await getMe();

      store.login(token, user);
    } catch {
      sessionService.clear();

      throw redirect("/login");
    }
  }

  return null;
}
