import { lazyPage } from "@/shared/router/lazy-import";

export const StudentDetailPageLazy = lazyPage(
  () => import("./pages/StudentDetailPages"),
);

export const StudentEditPageLazy = lazyPage(
  () => import("./pages/StudentEditPages"),
);

export const StudentListPageLazy = lazyPage(
  () => import("./pages/StudentListPages"),
);

export const StudentPageLazy = lazyPage(() => import("./pages/StudentPages"));
