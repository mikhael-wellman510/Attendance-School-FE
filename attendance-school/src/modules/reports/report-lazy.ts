import { lazyPage } from "@/shared/router/lazy-import";

export const ReportDetailPageLazy = lazyPage(
  () => import("./pages/ReportDetailPages"),
);

export const ReportEditPageLazy = lazyPage(
  () => import("./pages/ReportEditPages"),
);

export const ReportListPageLazy = lazyPage(
  () => import("./pages/ReportListPages"),
);

export const ReportPageLazy = lazyPage(() => import("./pages/ReportPages"));
