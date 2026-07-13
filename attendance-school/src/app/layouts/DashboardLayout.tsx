import Header from "@/app/layouts/Header";
import Sidebar from "@/app/layouts/Sidebar";
import PageLoader from "@/modules/loader/PageLoader";
import React, { Suspense } from "react";
import { Outlet } from "react-router";

const DashboardLayout = () => {
  return (
    <div className="flex h-screen">
      <div className="">
        <Sidebar />
      </div>

      <div className="flex bg-orange-100 flex-1 flex-col  overflow-hidden">
        <Header />

        <div className="flex bg-gray-100">
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
