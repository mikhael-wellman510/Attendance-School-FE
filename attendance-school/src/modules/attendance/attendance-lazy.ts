import { lazyPage } from "@/shared/router/lazy-import";

export const AttendanceDetailPageLazy = lazyPage(
  () => import("./pages/AttendanceDetailPages"),
);

export const AttendanceEditPageLazy = lazyPage(
  () => import("./pages/AttendanceEditPages"),
);

export const AttendanceListPageLazy = lazyPage(
  () => import("./pages/AttendanceListPages"),
);

export const AttendancePageLazy = lazyPage(
  () => import("./pages/AttendancePages"),
);
