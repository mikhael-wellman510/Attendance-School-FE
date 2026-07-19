import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./styles/index.css";
import "@fontsource/inter";

import AppProvider from "@/app/providers/AppProviders";
import { RouterProvider } from "react-router";
import { router } from "@/app/router/router";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  </StrictMode>,
);
