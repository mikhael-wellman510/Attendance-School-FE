import { lazyPage } from "@/shared/router/lazy-import";

export const SettingPageLazy = lazyPage(() => import("./pages/SettingPages"));
