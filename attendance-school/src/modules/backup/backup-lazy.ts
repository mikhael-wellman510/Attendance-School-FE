import { lazyPage } from "@/shared/router/lazy-import";

export const BackupPageLazy = lazyPage(() => import("./pages/BackupPages"));
