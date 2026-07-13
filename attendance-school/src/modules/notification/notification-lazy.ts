import { lazyPage } from "@/shared/router/lazy-import";

export const NotificationDetailPageLazy = lazyPage(
  () => import("./pages/NotificationDetailPages"),
);

export const NotificationEditPageLazy = lazyPage(
  () => import("./pages/NotificationEditPages"),
);

export const NotificationListPageLazy = lazyPage(
  () => import("./pages/NotificationListPages"),
);

export const NotificationPageLazy = lazyPage(
  () => import("./pages/NotificationPages"),
);
