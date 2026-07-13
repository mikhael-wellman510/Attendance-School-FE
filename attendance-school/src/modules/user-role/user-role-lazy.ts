import { lazyPage } from "@/shared/router/lazy-import";

export const UserRoleLazy = lazyPage(() => import("./pages/UserRole"));
