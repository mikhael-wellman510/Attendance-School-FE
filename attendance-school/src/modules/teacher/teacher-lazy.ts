import { lazyPage } from "@/shared/router/lazy-import";

export const TeacherDetailPageLazy = lazyPage(
  () => import("./pages/TeacherDetailPages"),
);

export const TeacherEditPageLazy = lazyPage(
  () => import("./pages/TeacherEditPages"),
);

export const TeacherListPageLazy = lazyPage(
  () => import("./pages/TeacherListPages"),
);

export const TeacherPageLazy = lazyPage(() => import("./pages/TeacherPages"));
