import { lazyPage } from "@/shared/router/lazy-import";

export const DashboardDetailPageLazy = lazyPage(
  () => import("./pages/DashboardDetailPages"),
);

export const DashboardEditPageLazy = lazyPage(
  () => import("./pages/DashboardEditPages"),
);

export const DashboardListPageLazy = lazyPage(
  () => import("./pages/DashboardListPages"),
);

export const DashboardPageLazy = lazyPage(() => {
  console.log("Dashboard Page Lazy");

  return import("./pages/DashboardPages");
});
