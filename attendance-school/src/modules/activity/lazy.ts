import { lazyPage } from "@/shared/router/lazy-import";

export const ActivityPageLazy = lazyPage(() => import("./pages/ActivityPages"));
