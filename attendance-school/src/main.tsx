import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./styles/index.css";
import App from "@/app/App";
import { QueryProvider } from "@/app/providers/QueryProviders";
import AppProvider from "@/app/providers/AppProviders";
import { RouterProvider } from "react-router";
import { router } from "@/app/router/Router";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  </StrictMode>,
);
