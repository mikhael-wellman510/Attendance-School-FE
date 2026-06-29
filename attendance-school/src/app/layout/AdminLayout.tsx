import React from "react";
import { Outlet } from "react-router";
import Sidebar from "./Sidebar";

const AdminLayout = () => {
  return (
    <div>
      <Sidebar />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
