import Sidebar from "@/app/layouts/Sidebar";
import PageLoader from "@/modules/loader/PageLoader";
import React, { Suspense } from "react";
import { Outlet } from "react-router";

const DashboardLayout = () => {
  return (
    <div>
      <div>
        <Sidebar />
      </div>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>

      <div>
        <p>BUtton</p>
      </div>
    </div>
  );
};

export default DashboardLayout;
