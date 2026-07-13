import { lazyPage } from "@/shared/router/lazy-import";

export const DeviceDetailPageLazy = lazyPage(
  () => import("./pages/DeviceDetailPages"),
);

export const DeviceEditPageLazy = lazyPage(
  () => import("./pages/DeviceEditPages"),
);

export const DeviceListPageLazy = lazyPage(
  () => import("./pages/DeviceListPages"),
);

export const DevicePageLazy = lazyPage(() => import("./pages/DevicePages"));
