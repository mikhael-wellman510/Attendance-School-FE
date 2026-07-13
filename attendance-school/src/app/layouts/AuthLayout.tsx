import PageLoader from "@/modules/loader/PageLoader";
import { Suspense } from "react";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div>
      <p>Auth Layout</p>
      <div>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </div>
    </div>
  );
};

export default AuthLayout;
