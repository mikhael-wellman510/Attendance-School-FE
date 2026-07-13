import { loginUseCase } from "@/modules/auth/usecases/login.usecase";
import { redirect } from "react-router";

export async function loginAction({ request }: { request: Request }) {
  console.log("Login Action");
  const formData = await request.formData();

  const email = String(formData.get("email"));

  const password = String(formData.get("password"));

  await loginUseCase({
    email,
    password,
  });
  console.log("Login Action");

  return redirect("/");
}
