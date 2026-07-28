import Header from "@/app/layouts/Header";
import Sidebar from "@/app/layouts/Sidebar";
import PageLoader from "@/modules/loader/PageLoader";
import React, { Suspense } from "react";
import { Outlet } from "react-router";

const DashboardLayout = () => {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex flex-col flex-1 ">
        <Header />

        <div className="bg-gray-100">
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
