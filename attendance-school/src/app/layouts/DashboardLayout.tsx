import Sidebar from "@/app/layouts/Sidebar";
import React from "react";
import { Outlet } from "react-router";

const DashboardLayout = () => {
  return (
    <div>
      <div>
        <Sidebar />
      </div>
      <Outlet />
      <div>
        <p>BUtton</p>
      </div>
    </div>
  );
};

export default DashboardLayout;
