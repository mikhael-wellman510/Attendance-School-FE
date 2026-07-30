import { sessionService } from "@/modules/auth/services/session-service";
import { redirect } from "react-router";

//Ini cek apakah sudah login atau belum
// jika sudah , direct ke dashboard "/"
export async function guestLoader() {
  console.log("-- Guest Loader --");

  if (sessionService.isAuthenticated()) {
    console.log("Autentikasi berhasil");

    throw redirect("/dashboard");
  }

  return null;
}
