// import { useForm } from "react-hook-form";

// import { zodResolver } from "@hookform/resolvers/zod";

// import { loginSchema, type LoginFormValues } from "../schemas/login.schema";

// import { useLogin } from "../hooks/use-login";

// import { Input } from "@/shared/ui/Input/Input";
// import { Button } from "@/shared/ui/button/Button";

// export function LoginForm() {
//   const { mutate, isPending } = useLogin();

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<LoginFormValues>({
//     resolver: zodResolver(loginSchema),
//   });

//   const onSubmit = (values: LoginFormValues) => {
//     mutate(values);
//   };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//       <Input
//         placeholder="Email"
//         {...register("email")}
//         error={errors.email?.message}
//       />

//       <Input
//         type="password"
//         placeholder="Password"
//         {...register("password")}
//         error={errors.password?.message}
//       />

//       <Button type="submit" loading={isPending}>
//         Logins
//       </Button>
//     </form>
//   );
// }
